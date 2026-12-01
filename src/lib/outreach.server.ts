const GATEWAY_URL = "https://connector-gateway.lovable.dev/udc_lemlist_2";

export type OutreachEventType =
  | "sent" | "opened" | "clicked" | "replied" | "bounced" | "unsubscribed" | "interested" | "notInterested" | "other";

export interface OutreachEvent {
  id: string;
  type: OutreachEventType;
  rawType: string;
  email: string;
  name: string;
  company: string;
  campaignId: string;
  campaignName: string;
  step: number | null;
  link: string | null;
  at: string;
}

export interface OutreachContact {
  email: string;
  name: string;
  company: string;
  campaignName: string;
  status: OutreachEventType | "waiting";
  sent: number;
  opens: number;
  clicks: number;
  replied: boolean;
  bounced: boolean;
  unsubscribed: boolean;
  lastActivityAt: string | null;
  signedUp: boolean;
  signedUpAt: string | null;
}

export interface OutreachCampaign {
  id: string;
  name: string;
  status: string;
  createdAt: string | null;
  contacts: number;
  sent: number;
  opened: number;
  clicked: number;
  replied: number;
  bounced: number;
  unsubscribed: number;
  signups: number;
}

async function lemlistGet(path: string): Promise<unknown> {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const connKey = process.env["UDC_LEMLIST_2_API_KEY"];
  if (!lovableKey || !connKey) throw new Error("lemlist is not connected");
  const res = await fetch(`${GATEWAY_URL}/${path}`, {
    headers: { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": connKey },
  });
  if (!res.ok) {
    const body = await res.text();
    console.error(`lemlist request failed [${res.status}] ${path}: ${body.slice(0, 300)}`);
    throw new Error(`lemlist request failed [${res.status}]`);
  }
  return res.json();
}

export function mapActivityType(raw: string): OutreachEventType {
  const t = raw.toLowerCase();
  if (t.includes("bounce")) return "bounced";
  if (t.includes("unsubscribe")) return "unsubscribed";
  if (t.includes("notinterested")) return "notInterested";
  if (t.includes("interested")) return "interested";
  if (t.includes("replied")) return "replied";
  if (t.includes("clicked")) return "clicked";
  if (t.includes("opened")) return "opened";
  if (t.includes("sent")) return "sent";
  return "other";
}

const RANK: Record<string, number> = {
  waiting: 0, other: 0, sent: 1, opened: 2, clicked: 3, notInterested: 4, interested: 5, replied: 6, unsubscribed: 7, bounced: 8,
};

type Rec = Record<string, unknown>;
const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));

export async function loadOutreach(signupByEmail: (emails: string[]) => Promise<Map<string, string>>) {
  const campaignsRaw = (await lemlistGet("campaigns?version=v2&limit=100")) as { campaigns?: Rec[] } | Rec[];
  const campaignList: Rec[] = Array.isArray(campaignsRaw) ? campaignsRaw : campaignsRaw.campaigns ?? [];

  const activities: Rec[] = [];
  for (let offset = 0; offset < 2000; offset += 100) {
    const page = (await lemlistGet(`activities?version=v2&limit=100&offset=${offset}`)) as Rec[];
    if (!Array.isArray(page) || page.length === 0) break;
    activities.push(...page);
    if (page.length < 100) break;
  }

  const events: OutreachEvent[] = activities.map((a, i) => ({
    id: str(a["_id"]) || String(i),
    type: mapActivityType(str(a["type"])),
    rawType: str(a["type"]),
    email: str(a["leadEmail"] ?? a["email"]).toLowerCase(),
    name: [str(a["leadFirstName"] ?? a["firstName"]), str(a["leadLastName"] ?? a["lastName"])].join(" ").trim(),
    company: str(a["companyName"] ?? a["leadCompanyName"]),
    campaignId: str(a["campaignId"]),
    campaignName: str(a["campaignName"]),
    step: typeof a["sequenceStep"] === "number" ? (a["sequenceStep"] as number) + 1 : null,
    link: a["url"] ? str(a["url"]) : a["link"] ? str(a["link"]) : null,
    at: str(a["createdAt"] ?? a["date"]),
  }));
  events.sort((a, b) => b.at.localeCompare(a.at));

  // Contacts per campaign from lemlist's lead list, plus anyone seen in activity.
  const contactMap = new Map<string, OutreachContact>();
  const key = (campaignId: string, email: string) => `${campaignId}|${email}`;
  for (const c of campaignList) {
    const id = str(c["_id"]);
    try {
      const leads = (await lemlistGet(`campaigns/${id}/export/leads?state=all&format=json`)) as Rec[];
      if (Array.isArray(leads)) {
        for (const l of leads) {
          const email = str(l["email"]).toLowerCase();
          if (!email) continue;
          contactMap.set(key(id, email), blankContact(email,
            [str(l["firstName"]), str(l["lastName"])].join(" ").trim(), str(l["companyName"]), str(c["name"])));
        }
      }
    } catch { /* lead export unavailable: fall back to activity-only contacts */ }
  }
  for (const e of [...events].reverse()) {
    if (!e.email) continue;
    const k = key(e.campaignId, e.email);
    const c = contactMap.get(k) ?? blankContact(e.email, e.name, e.company, e.campaignName);
    if (!c.name && e.name) c.name = e.name;
    if (!c.company && e.company) c.company = e.company;
    if (e.type === "sent") c.sent++;
    if (e.type === "opened") c.opens++;
    if (e.type === "clicked") c.clicks++;
    if (e.type === "replied") c.replied = true;
    if (e.type === "bounced") c.bounced = true;
    if (e.type === "unsubscribed") c.unsubscribed = true;
    if ((RANK[e.type] ?? 0) >= (RANK[c.status] ?? 0)) c.status = e.type === "other" ? c.status : e.type;
    c.lastActivityAt = e.at;
    contactMap.set(k, c);
  }
  const contacts = [...contactMap.entries()];
  const signups = await signupByEmail([...new Set(contacts.map(([, c]) => c.email))]);
  for (const [, c] of contacts) {
    const at = signups.get(c.email);
    if (at) { c.signedUp = true; c.signedUpAt = at; }
  }

  const campaigns: OutreachCampaign[] = campaignList.map((c) => {
    const id = str(c["_id"]);
    const mine = contacts.filter(([k]) => k.startsWith(`${id}|`)).map(([, v]) => v);
    return {
      id, name: str(c["name"]), status: str(c["status"]) || "unknown",
      createdAt: c["createdAt"] ? str(c["createdAt"]) : null,
      contacts: mine.length,
      sent: mine.filter((m) => m.sent > 0).length,
      opened: mine.filter((m) => m.opens > 0).length,
      clicked: mine.filter((m) => m.clicks > 0).length,
      replied: mine.filter((m) => m.replied).length,
      bounced: mine.filter((m) => m.bounced).length,
      unsubscribed: mine.filter((m) => m.unsubscribed).length,
      signups: mine.filter((m) => m.signedUp).length,
    };
  });

  return {
    campaigns,
    contacts: contacts.map(([, c]) => c).sort((a, b) => (b.lastActivityAt ?? "").localeCompare(a.lastActivityAt ?? "")),
    events: events.slice(0, 300),
    fetchedAt: new Date().toISOString(),
  };
}

function blankContact(email: string, name: string, company: string, campaignName: string): OutreachContact {
  return { email, name, company, campaignName, status: "waiting", sent: 0, opens: 0, clicks: 0,
    replied: false, bounced: false, unsubscribed: false, lastActivityAt: null, signedUp: false, signedUpAt: null };
}
