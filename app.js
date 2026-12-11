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
  function setLink(selector,url){if(url)document.querySelectorAll(selector).forEach(el=>el.href=url)}
  function applyPublic(data){
    if(!data || typeof data!=="object") return;
    setLink(".donate",data.donateUrl);
    setLink(".tiktok-link, .social[href*='tiktok.com']",data.tiktokUrl);
    setLink(".youtube-link, .social[href*='youtube.com']",data.youtubeUrl);
    setLink(".twitch-link, .social[href*='twitch.tv']",data.twitchUrl);
    const heroText=$(".hero-text"); if(heroText && data.description)heroText.textContent=data.description;
    const live=$(".hero-actions .btn.primary"); if(live&&data.tiktokUrl)live.href=data.tiktokUrl;
    const cards=document.querySelectorAll(".playlist-grid .playlist");
    if(cards[0]&&data.shortsUrl)cards[0].href=data.shortsUrl;
    if(cards[1]&&data.streamRecordingsUrl)cards[1].href=data.streamRecordingsUrl;
    if(cards[2]&&data.playlistsUrl)cards[2].href=data.playlistsUrl;
    const allPlaylists=$(".section-heading>a");if(allPlaylists&&data.playlistsUrl)allPlaylists.href=data.playlistsUrl;
    const schedule=$("#scheduleList") || $(".schedule-list");
    if(schedule&&Array.isArray(data.schedule)){
      schedule.replaceChildren();
      data.schedule.forEach(item=>{
        const row=document.createElement("div");row.className="schedule-row";
        const day=document.createElement("span");day.className="day";day.textContent=item.short||"";
        const game=document.createElement("b");game.textContent=item.game||"";
        const time=document.createElement("span");time.textContent=item.time||"";
        row.append(day,game,time);schedule.append(row);
      });
    }
  }
  // Static config remains the fallback if the public settings table is unavailable.
  setLink("#donateButton",cfg.donateUrl);
  setLink(".social[href*='tiktok']",cfg.tiktokUrl);
  setLink(".social[href*='youtube']",cfg.youtubeUrl);
  setLink(".social[href*='twitch']",cfg.twitchUrl);
  if(Array.isArray(cfg.schedule)) applyPublic({schedule:cfg.schedule});
  const SUPABASE_URL="https://fwkqrbrunwzcvlssmhbt.supabase.co";
  const SUPABASE_KEY="sb_publishable_-GVCBVhJkvgDlG7YS23l4g_0Si-PFXv";
  function loadSupabase(){return new Promise((resolve,reject)=>{
    if(window.supabase?.createClient)return resolve();
    const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    s.onload=resolve;s.onerror=()=>reject(new Error("Supabase SDK unavailable"));document.head.append(s);
  })}
  async function loadHubSettings(){
    try{
      await loadSupabase();
      const client=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
      const {data,error}=await client.from("hvrde_hub").select("data").eq("id","main").maybeSingle();
      if(error)throw error;
      if(data?.data)applyPublic(data.data);
    }catch(err){console.info("HVRDE HUB: using built-in public config",err.message)}
  }
  loadHubSettings();
})();