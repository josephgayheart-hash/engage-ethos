import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { format, formatDistanceToNow } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, RefreshCw, Send, Eye, MousePointerClick, Reply, AlertTriangle, UserCheck, UserX } from "lucide-react";
import { getOutreachOverview } from "@/lib/outreach.functions";

const STATUS_LABEL: Record<string, string> = {
  waiting: "Waiting", sent: "Emailed", opened: "Opened", clicked: "Clicked", replied: "Replied",
  interested: "Interested", notInterested: "Not interested", bounced: "Bounced", unsubscribed: "Unsubscribed", other: "Activity",
};
const STATUS_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  replied: "default", interested: "default", clicked: "default", opened: "secondary", sent: "secondary",
  bounced: "destructive", unsubscribed: "destructive", notInterested: "outline", waiting: "outline", other: "outline",
};

const pct = (n: number, d: number) => (d ? `${Math.round((n / d) * 100)}%` : "—");
const when = (iso: string | null) => (iso ? formatDistanceToNow(new Date(iso), { addSuffix: true }) : "—");

export default function OutreachPage() {
  const fetchOverview = useServerFn(getOutreachOverview);
  const q = useQuery({ queryKey: ["outreach-overview"], queryFn: () => fetchOverview(), refetchInterval: 5 * 60_000 });
  const [search, setSearch] = useState("");
  const data = q.data;

  const totals = useMemo(() => {
    const c = data?.contacts ?? [];
    return {
      contacts: c.length,
      sent: c.filter((x) => x.sent > 0).length,
      opened: c.filter((x) => x.opens > 0).length,
      clicked: c.filter((x) => x.clicks > 0).length,
      replied: c.filter((x) => x.replied).length,
      bounced: c.filter((x) => x.bounced).length,
      unsub: c.filter((x) => x.unsubscribed).length,
      signups: c.filter((x) => x.signedUp).length,
    };
  }, [data]);

  const contacts = useMemo(() => {
    const s = search.trim().toLowerCase();
    return (data?.contacts ?? []).filter((c) => !s || `${c.name} ${c.email} ${c.company} ${c.campaignName}`.toLowerCase().includes(s));
  }, [data, search]);

  const stats = [
    { label: "Emailed", value: totals.sent, sub: `of ${totals.contacts} contacts`, icon: Send },
    { label: "Opened", value: totals.opened, sub: pct(totals.opened, totals.sent), icon: Eye },
    { label: "Clicked", value: totals.clicked, sub: pct(totals.clicked, totals.sent), icon: MousePointerClick },
    { label: "Replied", value: totals.replied, sub: pct(totals.replied, totals.sent), icon: Reply },
    { label: "Bounced", value: totals.bounced, sub: pct(totals.bounced, totals.sent), icon: AlertTriangle },
    { label: "Unsubscribed", value: totals.unsub, sub: pct(totals.unsub, totals.sent), icon: UserX },
    { label: "Signed up", value: totals.signups, sub: "created an account", icon: UserCheck },
  ];

  return (
    <div className="p-4 space-y-4 max-w-7xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold">Outreach</h1>
          <p className="text-sm text-muted-foreground">
            Live from lemlist. Replies are read in Gmail. {data && `Updated ${when(data.fetchedAt)}.`}
          </p>
        </div>
        <Button variant="outline" size="sm" className="h-9" onClick={() => q.refetch()} disabled={q.isFetching}>
          {q.isFetching ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <RefreshCw className="w-4 h-4 mr-2" />}Refresh
        </Button>
      </div>

      {q.isLoading && <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="w-4 h-4 animate-spin" />Loading outreach…</div>}
      {q.error && <Card><CardContent className="p-4 text-sm text-destructive">Couldn't load outreach. {q.error instanceof Error ? q.error.message : ""}</CardContent></Card>}
      {data?.error && <Card><CardContent className="p-4 text-sm text-destructive">{data.error}</CardContent></Card>}

      {data && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {stats.map((s) => (
              <Card key={s.label}><CardContent className="p-3">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><s.icon className="w-3.5 h-3.5" />{s.label}</div>
                <div className="text-2xl font-semibold mt-1">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.sub}</div>
              </CardContent></Card>
            ))}
          </div>

          <Tabs defaultValue="contacts">
            <TabsList>
              <TabsTrigger value="contacts">Contacts ({data.contacts.length})</TabsTrigger>
              <TabsTrigger value="activity">Activity ({data.events.length})</TabsTrigger>
              <TabsTrigger value="campaigns">Campaigns ({data.campaigns.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="contacts">
              <Card><CardContent className="p-0">
                <div className="p-3 border-b"><Input className="h-9 max-w-sm" placeholder="Search name, email, company…" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
                {contacts.length === 0 ? <Empty text="No contacts yet. They'll appear here once the campaign is loaded in lemlist." /> : (
                  <Table>
                    <TableHeader><TableRow>
                      <TableHead>Contact</TableHead><TableHead>Company / Institution</TableHead><TableHead>Campaign</TableHead><TableHead>Status</TableHead>
                      <TableHead className="text-right">Emails</TableHead><TableHead className="text-right">Opens</TableHead>
                      <TableHead className="text-right">Clicks</TableHead><TableHead>Last activity</TableHead><TableHead>Account</TableHead>
                    </TableRow></TableHeader>
                    <TableBody>
                      {contacts.map((c) => (
                        <TableRow key={`${c.campaignName}-${c.email}`}>
                          <TableCell><div className="font-medium">{c.name || c.email}</div><div className="text-xs text-muted-foreground">{c.email}</div></TableCell>
                          <TableCell className="text-sm min-w-40">{c.company || "—"}</TableCell>
                          <TableCell className="text-sm">{c.campaignName}</TableCell>
                          <TableCell><Badge variant={STATUS_VARIANT[c.status] ?? "outline"}>{STATUS_LABEL[c.status] ?? c.status}</Badge></TableCell>
                          <TableCell className="text-right">{c.sent}</TableCell>
                          <TableCell className="text-right">{c.opens}</TableCell>
                          <TableCell className="text-right">{c.clicks}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{when(c.lastActivityAt)}</TableCell>
                          <TableCell>{c.signedUp ? <Badge>Signed up {c.signedUpAt && format(new Date(c.signedUpAt), "MMM d")}</Badge> : <span className="text-xs text-muted-foreground">—</span>}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent></Card>
            </TabsContent>

            <TabsContent value="activity">
              <Card><CardContent className="p-0">
                {data.events.length === 0 ? <Empty text="No activity yet. Sends, opens, clicks and replies will show here, newest first." /> : (
                  <ul className="divide-y">
                    {data.events.map((e) => (
                      <li key={e.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 p-3 text-sm">
                        <div className="min-w-0">
                          <Badge variant={STATUS_VARIANT[e.type] ?? "outline"} className="mr-2">{STATUS_LABEL[e.type] ?? e.rawType}</Badge>
                          <span className="font-medium">{e.name || e.email}</span>
                          {e.company && <span className="text-muted-foreground"> · {e.company}</span>}
                          <span className="text-muted-foreground"> · {e.campaignName}{e.step && ` · email ${e.step}`}</span>
                          {e.link && <div className="text-xs text-muted-foreground truncate">Clicked: {e.link}</div>}
                        </div>
                        <span className="shrink-0 text-xs text-muted-foreground" title={e.at}>{e.at ? format(new Date(e.at), "MMM d, h:mm a") : ""}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent></Card>
            </TabsContent>

            <TabsContent value="campaigns">
              <div className="grid gap-2 md:grid-cols-2">
                {data.campaigns.length === 0 && <Card className="md:col-span-2"><Empty text="No campaigns in lemlist yet." /></Card>}
                {data.campaigns.map((c) => (
                  <Card key={c.id}>
                    <CardHeader className="p-4 pb-2"><CardTitle className="text-base flex items-center justify-between gap-2"><span className="truncate">{c.name}</span><Badge variant="outline">{c.status}</Badge></CardTitle></CardHeader>
                    <CardContent className="p-4 pt-0 grid grid-cols-4 gap-2 text-sm">
                      {[["Contacts", c.contacts, ""], ["Emailed", c.sent, ""], ["Opened", c.opened, pct(c.opened, c.sent)], ["Clicked", c.clicked, pct(c.clicked, c.sent)],
                        ["Replied", c.replied, pct(c.replied, c.sent)], ["Bounced", c.bounced, pct(c.bounced, c.sent)], ["Unsubscribed", c.unsubscribed, ""], ["Signed up", c.signups, ""]]
                        .map(([l, v, p]) => (<div key={String(l)}><div className="text-xs text-muted-foreground">{l}</div><div className="font-semibold">{v} <span className="text-xs font-normal text-muted-foreground">{p}</span></div></div>))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <div className="p-8 text-center text-sm text-muted-foreground">{text}</div>;
}
