(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const cfg = window.HVRDE_CONFIG || {};
  const year = $("#year"); if (year) year.textContent = new Date().getFullYear();
  const toggle = $("#menuToggle"), nav = $("#nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); toggle?.setAttribute("aria-expanded", "false");
  }));

  const safeUrl = value => {
    try { const u = new URL(String(value || "")); return ["https:", "http:"].includes(u.protocol) ? u.href : "#"; }
    catch { return "#"; }
  };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function applyPublicData(data) {
    const links = {
      "#donateButton": data.donateUrl || cfg.donateUrl,
      ".tiktok-link": data.tiktokUrl || cfg.tiktokUrl,
      ".youtube-link": data.youtubeUrl || cfg.youtubeUrl,
      ".twitch-link": data.twitchUrl || cfg.twitchUrl,
      "#telegramLink": data.telegramUrl || cfg.telegramUrl
    };
    Object.entries(links).forEach(([selector, url]) => {
      if (url) document.querySelectorAll(selector).forEach(el => el.href = safeUrl(url));
    });
    const social = document.querySelectorAll(".socials .social");
    [data.tiktokUrl || cfg.tiktokUrl, data.youtubeUrl || cfg.youtubeUrl, data.twitchUrl || cfg.twitchUrl].forEach((url,i)=>{ if(social[i]&&url) social[i].href=safeUrl(url); });
    const donate = document.querySelector(".support-card .donate");
    if (donate && (data.donateUrl || cfg.donateUrl)) donate.href=safeUrl(data.donateUrl || cfg.donateUrl);
    const heroText = document.querySelector(".hero-text");
    if (heroText && data.description) heroText.textContent=data.description;
    const shorts = document.querySelector(".playlist.shorts"); if(shorts) shorts.href=safeUrl(data.shortsUrl || "https://www.youtube.com/@HVRDE/shorts");
    const recordings = document.querySelector(".playlist.recordings"); if(recordings) recordings.href=safeUrl(data.streamRecordingsUrl || cfg.streamRecordingsUrl);
    const playlists = document.querySelector(".playlist.playlists"); if(playlists) playlists.href=safeUrl(data.playlistsUrl || cfg.playlistsUrl);
    const schedule = $("#scheduleList");
    if (schedule && Array.isArray(data.schedule)) {
      const items=data.schedule.filter(item=>item && item.game && item.game !== "—");
      schedule.innerHTML = items.length ? items.map(item =>
        `<div class="schedule-row"><span class="day">${esc(item.short || "")}</span><b>${esc(item.game || "")}</b><span>${esc(item.time || "Время уточняется")}</span></div>`
      ).join("") : '<div class="schedule-row"><b>Расписание пока не опубликовано</b></div>';
    }
  }

  // Start with local defaults so the page remains useful if the API is unavailable.
  applyPublicData(cfg);
  async function loadPublishedHub() {
    if (!window.supabase || !cfg.supabaseUrl || !cfg.supabasePublishableKey) return;
    try {
      const client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey);
      const { data, error } = await client.from("hvrde_hub").select("data,updated_at").eq("id", "main").maybeSingle();
      if (error) throw error;
      if (data && data.data) applyPublicData({ ...cfg, ...data.data });
    } catch (error) {
      console.warn("HVRDE HUB: не удалось загрузить опубликованные настройки, показаны резервные данные.", error);
    }
  }
  loadPublishedHub();
  // Refresh public settings while the HUB page remains open.
  setInterval(loadPublishedHub, 15000);
})();
