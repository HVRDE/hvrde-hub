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
- Playlist links, stream recordings and Shorts
- DonationAlerts donation link and stream-stats widget embed
- About section and mobile navigation

Important:
- The DonationAlerts widget may refuse iframe embedding due to provider-side security headers. The direct donation link remains available.
- TikTok LIVE status cannot be truthfully auto-detected without an authorized TikTok API integration.
- Planner-to-HUB publishing sync is NOT enabled in this static build yet. The next integration step is to add a separate public HUB settings table in Supabase, publish fields from the private Planner, and have this site read only those public fields. Do not expose the Planner table or service-role keys.
