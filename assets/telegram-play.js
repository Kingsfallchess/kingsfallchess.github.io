/* Telegram entry only; reuse the existing authenticated Quick Play and game UI. */
(function(){
  if(!document.documentElement.classList.contains("kf-telegram-play"))return;
  const panel=document.getElementById("kfTelegramLobby"),status=document.getElementById("kfTelegramStatus"),again=document.getElementById("kfTelegramAgain"),cancel=document.getElementById("kfTelegramCancel");
  if(!panel||!status||!again||!cancel)return;
  let busy=false,attempted=false,stopped=false,sawGame=false;
  const focus=()=>document.body.classList.contains("game-focus");
  const intro=()=>document.getElementById("vsOverlay")?.classList.contains("show");
  function refresh(){
    if(focus()){sawGame=true;return;}
    if(intro()){status.textContent="حریف پیدا شد…";again.hidden=true;cancel.hidden=true;return;}
    if(busy){status.textContent="در حال آماده‌سازی بازی…";again.hidden=true;cancel.hidden=true;return;}
    if(typeof kfQueueSearching!=="undefined"&&kfQueueSearching){status.textContent="در حال پیدا کردن حریف · ۵ دقیقه";again.hidden=true;cancel.hidden=false;return;}
    if(typeof onlineGameId!=="undefined"&&onlineGameId&&onlineGame?.status==="active"){status.textContent="در حال باز کردن مسابقه…";again.hidden=true;cancel.hidden=true;return;}
    status.textContent=stopped?"جستجو متوقف شد.":sawGame?"آماده بازی بعدی هستید؟":attempted?"بازی آماده نشد. دوباره تلاش کنید.":"در حال اتصال به کینگزفال…";
    again.hidden=!attempted;cancel.hidden=true;
  }
  async function launch(){
    if(busy||focus()||intro()||kfQueueSearching)return;
    if(onlineGameId&&onlineGame?.status==="active")return;
    busy=true;attempted=true;stopped=false;refresh();
    try{
      const auth=await sb.auth.getSession();
      if(auth.error||!auth.data.session||auth.data.session.user.is_anonymous){say("برای ادامه بازی را دوباره از تلگرام باز کنید.",{error:true});return;}
      currentUser=auth.data.session.user;
      if(!onlineGameId&&!autoJoinChecked)await checkActiveGameAndJoin();
      if(!onlineGameId&&!focus()&&!kfQueueSearching)await startQuickPlay();
    }catch(err){console.warn("Telegram Quick Play failed",err?.message||"unknown");}
    finally{busy=false;refresh();}
  }
  again.addEventListener("click",launch);
  cancel.addEventListener("click",async()=>{if(busy||!kfQueueSearching)return;busy=true;refresh();try{await cancelQuickPlay();stopped=true;}finally{busy=false;refresh();}});
  const observer=new MutationObserver(refresh);
  observer.observe(document.body,{attributes:true,attributeFilter:["class"]});
  const vs=document.getElementById("vsOverlay");if(vs)observer.observe(vs,{attributes:true,attributeFilter:["class"]});
  const q=document.getElementById("quickState");if(q)observer.observe(q,{childList:true,characterData:true,subtree:true});
  const tick=setInterval(refresh,500);
  window.addEventListener("pagehide",()=>{observer.disconnect();clearInterval(tick);},{once:true});
  try{const app=window.Telegram?.WebApp;if(app){app.ready();app.expand();}}catch{}
  if(document.hidden){document.addEventListener("visibilitychange",function visible(){if(!document.hidden){document.removeEventListener("visibilitychange",visible);void launch();}});}else void launch();
})();