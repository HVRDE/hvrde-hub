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
  // Config-driven public links and schedule, ready for the Planner publishing integration.
  const links = {
    "#donateButton": cfg.donateUrl,
    ".tiktok-link": cfg.tiktokUrl,
    ".youtube-link": cfg.youtubeUrl,
    ".twitch-link": cfg.twitchUrl
  };
  Object.entries(links).forEach(([selector, url]) => {
    if (url) document.querySelectorAll(selector).forEach(el => el.href = url);
  });
  const schedule = $("#scheduleList");
  if (schedule && Array.isArray(cfg.schedule)) {
    schedule.innerHTML = cfg.schedule.map(item =>
      `<div class="schedule-row"><span class="day">${item.short}</span><b>${item.game}</b><span>${item.time}</span></div>`
    ).join("");
  }
})();