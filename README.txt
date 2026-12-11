HVRDE HUB — public static website
================================

Deploy:
- GitHub repository: HVRDE/hvrde-hub
- Cloudflare Pages
- Production branch: main
- Framework preset: None
- Build command: leave empty
- Build output directory: /

Files:
- index.html
- styles.css
- app.js
- config.js
- assets/

Current features:
- Responsive black/red HVRDE branded public hub
- TikTok-first hero and social follow links
- Schedule (Tue CS2, Thu Warface, Sat Story Game; 20:30–23:00 Kazakhstan time)
- Three content cards: YouTube Shorts / best moments, stream recordings, YouTube playlists
- DonationAlerts donation link (no embedded statistics widget)
- About section and mobile navigation

Important:
- DonationAlerts statistics iframe has been removed because the provider blocks embedding. The direct donation link remains available.
- TikTok LIVE status cannot be truthfully auto-detected without an authorized TikTok API integration.
- Planner-to-HUB publishing sync is NOT enabled in this static build yet. The next integration step is to add a separate public HUB settings table in Supabase, publish fields from the private Planner, and have this site read only those public fields. Do not expose the Planner table or service-role keys.

LIVE SUPABASE SYNC:
- HUB reads public row hvrde_hub (id=main) from the existing Supabase project.
- Schedule is rendered from the published JSON data and refreshed every 15 seconds.
- If Supabase is unavailable, the built-in static schedule remains as a fallback.

Telegram community card: https://t.me/hvrdeon. Its destination is loaded from the public Supabase setting telegramUrl and can be changed in Planner > Publication HUB.
