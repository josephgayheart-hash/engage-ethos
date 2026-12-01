
- Outreach page (/admin/outreach) reads lemlist live through the connector gateway in src/lib/outreach.server.ts; nothing is copied into the database, so lemlist stays the single source of truth and outbound contacts never mix with inbound leads.
- Server functions that need the signed-in user use attachSupabaseAuth + requireSupabaseAuth middleware; the browser client keeps the session, so the token must be attached explicitly.
- Homepage workflow uses one responsive step grid and CSS animation completion to advance highlights; pause offscreen, during interaction, and for reduced motion so progress stays synchronized.
- Normalize the login route's signup search flag to numeric 1; TanStack serializes string "1" with quotes, while the legacy signup view expects the URL value 1.
- Keep signup validation in the existing signup function's schema module and decode its HTTP error responses in the client so optional organization input and actionable errors stay testable.
- Keep CRM contact statuses in src/lib/crm-statuses.ts aligned with the database constraint so filters and editors support every saved lead status.
- Dashboard CRM totals and recent leads use loadCrmLeadSummary with an exact count across all statuses; signup qualification must not hide leads, and failed reads must not appear as zero.

- Keep Universities, Industry, and Agencies marketing openings in CampusHero with audience-specific artwork and active navigation; separate the image scene from solid text bands and scope tokens to preserve workspace styling.
