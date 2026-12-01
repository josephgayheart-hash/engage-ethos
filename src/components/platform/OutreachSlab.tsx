import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { formatDistanceToNow } from "date-fns";
import { Link } from "@/lib/router-compat";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Send, ExternalLink } from "lucide-react";
import { getOutreachOverview } from "@/lib/outreach.functions";

const pct = (n: number, d: number) => (d ? `${Math.round((n / d) * 100)}%` : "—");

export function OutreachSlab() {
  const fetchOverview = useServerFn(getOutreachOverview);
  const { data, isLoading } = useQuery({
    queryKey: ["outreach-overview"], queryFn: () => fetchOverview(), refetchInterval: 5 * 60_000, refetchOnWindowFocus: false,
  });
  const c = data?.contacts ?? [];
  const sent = c.filter((x) => x.sent > 0).length;
  const stats = [
    { label: "Contacts", value: c.length, sub: `${data?.campaigns.length ?? 0} campaigns` },
    { label: "Emailed", value: sent, sub: "" },
    { label: "Opened", value: c.filter((x) => x.opens > 0).length, sub: "" },
    { label: "Clicked", value: c.filter((x) => x.clicks > 0).length, sub: "" },
    { label: "Replied", value: c.filter((x) => x.replied).length, sub: "" },
    { label: "Bounced", value: c.filter((x) => x.bounced).length, sub: "" },
    { label: "Signed up", value: c.filter((x) => x.signedUp).length, sub: "accounts" },
  ].map((s, i) => (i >= 2 && i <= 5 ? { ...s, sub: pct(s.value, sent) } : s));
  const recent = (data?.events ?? []).slice(0, 5);

  return (
    <Card className="mb-6">
      <CardHeader className="pb-2 flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base flex items-center gap-2"><Send className="w-4 h-4 text-primary" /> Outreach — lemlist</CardTitle>
        <Button variant="ghost" size="sm" asChild className="h-7 text-xs"><Link to="/admin/outreach">Open <ExternalLink className="w-3 h-3 ml-1" /></Link></Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLoading ? <Skeleton className="h-20" /> : data?.error ? (
          <p className="text-sm text-destructive">{data.error}</p>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {stats.map((s) => (
                <div key={s.label} className="rounded-md border p-2">
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                  <div className="text-xl font-semibold">{s.value}</div>
                  <div className="text-[11px] text-muted-foreground">{s.sub || "\u00a0"}</div>
                </div>
              ))}
            </div>
            {recent.length === 0 ? (
              <p className="text-xs text-muted-foreground">No outreach activity yet. Sends, opens, clicks and replies will show here.</p>
            ) : (
              <ul className="divide-y text-sm">
                {recent.map((e) => (
                  <li key={e.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 py-1.5">
                    <span className="min-w-0 truncate"><span className="font-medium capitalize">{e.type}</span> · {e.name || e.email}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{e.at && formatDistanceToNow(new Date(e.at), { addSuffix: true })}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
