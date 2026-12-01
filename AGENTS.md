
- Outreach page (/admin/outreach) reads lemlist live through the connector gateway in src/lib/outreach.server.ts; nothing is copied into the database, so lemlist stays the single source of truth and outbound contacts never mix with inbound leads.
- Server functions that need the signed-in user use attachSupabaseAuth + requireSupabaseAuth middleware; the browser client keeps the session, so the token must be attached explicitly.
- Homepage workflow uses one responsive step grid and CSS animation completion to advance highlights; pause offscreen, during interaction, and for reduced motion so progress stays synchronized.
