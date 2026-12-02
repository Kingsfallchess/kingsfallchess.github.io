/* World Championship UI. Safe to load before server migration: missing RPC hides panel. */
(function(){
"use strict";
if(!window.supabase||typeof sb==="undefined"||!sb)return;
const host=document.getElementById("pageHome"), admin=document.getElementById("adminOverviewView");
if(!host||!admin)return;
const style=document.createElement("style");
style.textContent=`
#kfWc[hidden],#kfWcAdmin[hidden],#kfWcDialog[hidden],.kf-wc-hidden{display:none!important}
#kfWc{background:linear-gradient(145deg,#535b65,#343b44);border:1px solid #d5b674;border-radius:16px;margin:12px 0;padding:16px;text-align:center;color:#f6ead3;box-shadow:0 6px 24px #0005}
/* Only replace Home content while the authoritative event is live. Keep the
   normal DOM mounted, so its listeners and state survive automatic restoration. */
body:not(.game-focus) #pageHome.kf-wc-event-home > :not(#kfChampionPair){display:none!important}
#kfChampionPair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:stretch}
#kfChampionPair > #kfWc{grid-column:1;min-width:0;box-sizing:border-box}
#kfChampionPair > #championBanner{grid-column:2;min-width:0;box-sizing:border-box}
body.game-focus #kfChampionPair{display:none!important}
#pageHome.kf-wc-event-home #kfChampionPair{display:block}
#pageHome.kf-wc-event-home #championBanner{display:none!important}
#pageHome:not(.kf-wc-event-home) #kfChampionPair > #kfWc:not([hidden]),
#pageHome:not(.kf-wc-event-home) #kfChampionPair > #championBanner.show{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;margin:8px 0;padding:9px 5px;gap:4px;min-height:132px;border-radius:12px}
/* Compact Home showcase only: preserve the full-screen live championship design. */
#pageHome:not(.kf-wc-event-home) #kfChampionPair > #kfWc{background:none;border:0;box-shadow:none;border-radius:0;color:var(--text,#f6ead3)}
#pageHome:not(.kf-wc-event-home) #kfWc.wc-idle .wc-player small{display:none}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-kicker{display:none}
#pageHome:not(.kf-wc-event-home) #kfWc h2{font-size:clamp(11px,3vw,16px);line-height:1.2;letter-spacing:0;margin:0;overflow-wrap:anywhere}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-belt{width:min(106px,76%);margin:2px auto}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-players{width:100%;margin:0;gap:3px}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-player img{width:36px;height:36px}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-player strong{font-size:clamp(10px,2.7vw,13px);line-height:1.2}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-player small{font-size:9px}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-vs{font-size:11px}
#pageHome:not(.kf-wc-event-home) #kfWc p{margin:0;font-size:11px;overflow-wrap:anywhere}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-clock{width:100%;gap:2px;margin:2px 0}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-clock div{min-width:0;padding:4px 1px}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-clock strong{font-size:14px}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-clock small{font-size:7px}
#pageHome:not(.kf-wc-event-home) #kfWc .wc-btn{max-width:100%;font-size:11px;line-height:1.2;padding:7px 5px;margin:2px 0;white-space:normal;overflow-wrap:anywhere}
#pageHome:not(.kf-wc-event-home) #championBanner .champion-trophy{font-size:27px}
#pageHome:not(.kf-wc-event-home) #championBanner img{width:36px;height:36px}
#pageHome:not(.kf-wc-event-home) #championBanner .champion-info{flex:0 1 auto;width:100%}
#pageHome:not(.kf-wc-event-home) #championBanner .champion-label{font-size:10px;line-height:1.2;letter-spacing:.3px}
#pageHome:not(.kf-wc-event-home) #championBanner .champion-name{font-size:clamp(10px,2.7vw,13px);line-height:1.2;white-space:normal;overflow-wrap:anywhere}
#pageHome:not(.kf-wc-event-home) #championBanner .champion-sub{font-size:10px;line-height:1.2}
#pageHome.kf-wc-event-home.active{min-height:calc(100vh - 150px);min-height:calc(100dvh - 150px)}
#pageHome.kf-wc-event-home #kfWc{box-sizing:border-box;min-height:calc(100vh - 150px);min-height:calc(100dvh - 150px);width:100%;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:clamp(16px,4vw,36px);background:radial-gradient(ellipse at 50% 20%,#68717d 0%,#454e59 46%,#343b44 100%)}
#pageHome.kf-wc-event-home #kfWc .wc-players{width:min(100%,680px);direction:ltr;gap:clamp(10px,4vw,42px)}
#pageHome.kf-wc-event-home #kfWc .wc-player img{width:clamp(72px,17vw,124px);height:clamp(72px,17vw,124px)}
#pageHome.kf-wc-event-home #kfWc .wc-player strong{font-size:clamp(15px,3vw,23px)}
#pageHome.kf-wc-event-home #kfWc .wc-belt{width:min(250px,65%)}
#pageHome.kf-wc-event-home #kfWc h2{font-size:clamp(23px,5vw,42px)}
#pageHome.kf-wc-event-home #kfWc p{margin:0}
#pageHome.kf-wc-event-home .wc-series-score{width:min(100%,420px);box-sizing:border-box;margin:0}
#pageHome.kf-wc-event-home .wc-series-figures{font-size:clamp(38px,8vw,64px)}
#pageHome.kf-wc-event-home .wc-break-clock{width:min(100%,320px);margin:0}
#pageHome.kf-wc-event-home .wc-break-clock div{max-width:130px;padding:12px}
#pageHome.kf-wc-event-home .wc-break-clock strong{font-size:clamp(34px,8vw,54px)}
#pageHome.kf-wc-event-home .wc-watch-main{width:min(100%,420px);min-height:48px;margin:6px 0;font-size:clamp(15px,3vw,20px)}
#pageHome.kf-wc-event-home .wc-live-label{color:#ffe0a2;font-weight:800;letter-spacing:1px}
#kfWc .wc-kicker{font-size:11px;letter-spacing:2px;color:#dab76a;font-weight:800}
#kfWc h2{color:#f4d28c;font-size:clamp(19px,4vw,30px);margin:5px 0;letter-spacing:.5px}
#kfWc .wc-belt{width:min(270px,75%);display:block;margin:9px auto}
.wc-players{display:flex;justify-content:center;align-items:center;gap:12px;margin:12px 0}.wc-player{flex:1;min-width:0;text-align:center}.wc-player img{width:70px;height:70px;object-fit:cover;border-radius:50%;border:2px solid #a87d35;background:#626b76}.wc-player strong{display:block;overflow-wrap:anywhere}.wc-player small{color:#e4bf70;font-weight:800}.wc-vs{font-size:22px;color:#f4d28c;font-weight:900}
.wc-clock{display:flex;justify-content:center;gap:6px;direction:ltr;margin:10px auto}.wc-clock div{flex:1;max-width:90px;background:#454e59;border-radius:8px;padding:8px 3px}.wc-clock strong{display:block;font-size:24px;color:#efce87;font-variant-numeric:tabular-nums}.wc-clock small{font-size:10px;color:#c3b9a6}
.wc-series-score{margin:12px auto 8px;padding:8px 12px;border:1px solid #d5b674;border-radius:10px;background:#454e59;max-width:320px}.wc-series-score small,.wc-break-label{color:#f4d28c;font-size:11px;font-weight:800;letter-spacing:1px}.wc-series-figures{display:flex;justify-content:center;align-items:center;gap:24px;direction:ltr;font-size:30px;font-variant-numeric:tabular-nums;color:#ffe0a2}.wc-series-figures span{font-size:20px}.wc-game-number{font-weight:700;margin:5px 0;color:#f6ead3;direction:ltr}.wc-break-clock strong{font-size:30px}
.wc-btn{font:inherit;font-weight:800;color:#16120b;background:linear-gradient(120deg,#f9df9e,#b88a35);border:0;border-radius:9px;padding:10px 14px;cursor:pointer;margin:4px}.wc-btn:disabled{opacity:.5;cursor:default}
#kfWcDialog{position:fixed;inset:0;z-index:12000;background:#424a54d9;display:grid;place-items:center;padding:12px}
.wc-shell{width:min(620px,100%);max-height:90vh;overflow:auto;background:linear-gradient(145deg,#535b65,#343b44);border:1px solid #d5b674;border-radius:14px;padding:16px;color:#f6ead3}
.wc-head{display:flex;justify-content:space-between;align-items:center;gap:10px}.wc-head h2{margin:0;color:#f4d28c}.wc-round{margin:12px 0}.wc-match{display:flex;gap:10px;justify-content:space-between;align-items:center;padding:10px;border:1px solid #9a8b70;border-radius:8px;margin:5px 0}.wc-match .wc-winner{color:#f4d28c;font-weight:800}.wc-match .wc-score{font-variant-numeric:tabular-nums;white-space:nowrap}.wc-badge{width:34px!important;height:14px!important;object-fit:contain!important;display:inline-block;vertical-align:middle;border:0!important;margin-inline-start:5px}
#kfWcAdmin{margin:12px 0;padding:12px;background:linear-gradient(145deg,#535b65,#343b44);color:#f6ead3;border:1px solid #d5b674;border-radius:10px}#kfWcAdmin input{color:#f6ead3;background:#454e59;border:1px solid #d5b674;padding:8px;border-radius:6px;max-width:100%}
.wc-audit-card{border:1px solid #9a8b70;border-radius:8px;padding:10px;margin:8px 0;overflow-wrap:anywhere}.wc-audit-card p{margin:6px 0}.wc-dq{display:block;color:#ffb5ab;font-weight:800;font-size:12px}.wc-audit-wait{color:#efce87;font-size:12px;font-weight:700}
`;
document.head.appendChild(style);
const pair=document.createElement("div");pair.id="kfChampionPair";host.prepend(pair);
const panel=document.createElement("section");panel.id="kfWc";panel.hidden=true;pair.append(panel);
const regularChampion=document.getElementById("championBanner");
if(regularChampion)pair.append(regularChampion);
const dialog=document.createElement("div");dialog.id="kfWcDialog";dialog.hidden=true;dialog.setAttribute("role","dialog");dialog.setAttribute("aria-modal","true");dialog.setAttribute("aria-label","Championship contenders");document.body.appendChild(dialog);
const adminCard=document.createElement("details");adminCard.id="kfWcAdmin";adminCard.hidden=true;admin.appendChild(adminCard);
let state=null,offset=0,busy=false,failures=0,timer=null,lastFetch=0,requestUser=null;
let auditRows=[],auditLoading=false,auditError='',auditUser=null,auditLoaded=false,auditLast=0;
const belt="assets/world-championship-belt.svg";
const fa=()=>document.documentElement.lang==="fa"||document.body.dir==="rtl"||localStorage.getItem("kf_android_ui_language_v1")==="fa";
const tr=(a,b)=>fa()?b:a;
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const button=(txt,fn,disabled=false)=>{const b=el("button","wc-btn",txt);b.type="button";b.disabled=disabled;b.onclick=async()=>{if(b.disabled)return;b.disabled=true;try{await fn()}catch(e){const message=e.message||String(e);if(typeof say==="function")say(message,{error:true});else alert(message)}finally{b.disabled=disabled}};return b};
const userId=()=>typeof currentUser!=="undefined"&&currentUser?currentUser.id:null;
const event=()=>state&&state.event;
const serverNow=()=>Date.now()+offset;
const owner=()=>!window.kfIsNativeApp&&typeof adminOwnerId!=="undefined"&&userId()===adminOwnerId;
const image=(src,cls,alt)=>{const img=el("img",cls);img.alt=alt||"";img.src=src;return img};
function safeAvatar(p){return p&&typeof p.avatar==="string"&&/^https:\/\//i.test(p.avatar)?p.avatar:(typeof defaultAvatar==="function"?defaultAvatar():belt)}
function player(p,label){const d=el("div","wc-player");d.append(image(safeAvatar(p),"",""),el("small","",label),el("strong","",p?.name||"—"));return d}
async function rpc(name,args){const r=await sb.rpc(name,args||{});if(r.error)throw r.error;return r.data}
function publicTitle(){return event()?.series?.find(s=>s.stage==="title")}
function myTitle(){const s=publicTitle();return s&&userId()&&[s.a?.id,s.b?.id].includes(userId())?s:null}
function titleParticipant(){const e=event();return !!(userId()&&e&&[e.champion?.id,e.challenger?.id].includes(userId())&&["live","scheduled"].includes(e.status))}
async function refresh(force=false){
 const uid=userId(),title=myTitle(),e=event(),urgent=titleParticipant()&&((e.status==="scheduled"&&Date.parse(e.starts_at)-serverNow()<10000)||(e.status==="live"&&(!title||title.status==="ready"&&Date.parse(title.ready_at)-serverNow()<10000||title.status==="active"&&(!onlineGameId||onlineGame?.status!=="active"))));
 const publicMatch=publicTitle();
 const nearStart=e?.status==="scheduled"&&Date.parse(e.starts_at)-serverNow()<10000;
 const nearBreakEnd=e?.status==="live"&&publicMatch?.status==="ready"&&Date.parse(publicMatch.ready_at)-serverNow()<10000;
 const delay=urgent?1000:nearStart||nearBreakEnd?3000:e?.status==="live"?5000:15000;
 if(busy||(!force&&uid===requestUser&&Date.now()-lastFetch<delay))return;
 busy=true;lastFetch=Date.now();requestUser=uid;
 try{const data=await rpc("kf_wc_state");if(!data||uid!==userId())return;
 offset=Date.parse(data.server_now)-Date.now();state=data;failures=0;render();if(!dialog.hidden)renderBracket();
 const match=myTitle();
 if(match?.status==="active"&&match.active_game_id){dialog.hidden=true;await kfEnterTitleGame(match.active_game_id);}
 }catch(e){failures++;if(!state)panel.hidden=true;}finally{busy=false}
}
function registrationRemaining(e){return Math.max(0,Math.ceil((Date.parse(e?.registration_closes_at)-serverNow())/1000))||0}
function registrationClock(e){const n=registrationRemaining(e);return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,"0")).join(":")}
function countdown(){const reg=panel.querySelector(".wc-registration-clock"),re=event();if(reg&&re?.status==="registration"){reg.textContent=registrationClock(re);if(registrationRemaining(re)===0){panel.querySelector(".wc-register-button")?.setAttribute("disabled","");refresh()}}const next=panel.querySelector(".wc-break-clock"),s0=publicTitle();if(next&&s0?.ready_at){const n=Math.max(0,Math.ceil((Date.parse(s0.ready_at)-serverNow())/1000));const vals=[Math.floor(n/60),n%60];next.querySelectorAll("strong").forEach((el,i)=>el.textContent=String(vals[i]).padStart(2,"0"));}const e=event(),clock=panel.querySelector(".wc-start-clock");if(!clock||!e?.starts_at)return;const s=Math.max(0,Math.ceil((Date.parse(e.starts_at)-serverNow())/1000));const vals=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];clock.querySelectorAll("strong").forEach((n,i)=>n.textContent=String(vals[i]).padStart(2,"0"));if(s===0&&e.status==="scheduled")refresh()}
function render(){
 host.classList.toggle("kf-wc-event-home",event()?.status==="live");
 panel.replaceChildren();if(!state||!state.holder&&!event()){panel.hidden=true;return}panel.hidden=false;
 const e=event(),live=e?.status==="live",scheduled=e?.status==="scheduled";
 panel.classList.toggle("wc-idle",!e);
 panel.append(el("div","wc-kicker",live?"CHAMPIONSHIP NIGHT":"KINGSFALL MAIN EVENT"),el("h2","",tr("WORLD CHAMPIONSHIP","قهرمانی جهان کینگزفال")),image(belt,"wc-belt","Kingsfall championship belt"));
 const players=el("div","wc-players");players.append(player(e?.champion||state.holder,tr("CHAMPION","قهرمان")));
 if(e?.challenger){players.append(el("strong","wc-vs","VS"),player(e.challenger,tr("CHALLENGER","مدعی")))}panel.append(players);
 if(scheduled||live){panel.append(el("p","","BEST OF 5 · 5+0 BLITZ"));if(scheduled){panel.append(el("div","",new Date(e.starts_at).toLocaleString()));const clock=el("div","wc-clock wc-start-clock");for(const label of ["DAYS","HOURS","MIN","SEC"]){const d=el("div");d.append(el("strong","","00"),el("small","",label));clock.append(d)}panel.append(clock);countdown()}else{panel.append(el("p","",tr("All other matches are temporarily suspended.","سایر مسابقات موقتاً متوقف هستند.")),el("strong","",tr("Tonight, only one King will reign.","امشب فقط یک پادشاه فرمانروایی خواهد کرد.")))}}
 const title=publicTitle();
 if(live&&title){
  const tally=el("div","wc-series-score");tally.setAttribute("aria-label",tr("Current series score","نتیجه فعلی سری"));
  tally.append(el("small","",tr("SERIES SCORE","نتیجه تا این لحظه")));
  const figures=el("div","wc-series-figures");
  figures.append(el("strong","",String(score(title,e.champion?.id))),el("span","","–"),el("strong","",String(score(title,e.challenger?.id))));
  tally.append(figures);panel.append(tally);
  const finished=(title.games||[]).filter(g=>g.result!=null).length;
  if(title.status==="ready"&&title.ready_at){
   panel.append(el("div","wc-break-label",tr(finished?"INTERMISSION":"STARTING SOON",finished?"استراحت":"در آستانه شروع")));
   panel.append(el("div","wc-game-number",tr("NEXT GAME","بازی بعدی")+" · "+Math.min(finished+1,5)+" / 5"));
   const clock=el("div","wc-clock wc-break-clock");for(const labels of [["MIN","دقیقه"],["SEC","ثانیه"]]){const d=el("div");d.append(el("strong","","00"),el("small","",tr(...labels)));clock.append(d)}panel.append(clock);
  }else if(title.awaiting_audit||title.status==="tie_pending")panel.append(el("div","wc-audit-wait",tr("Finalizing result","در حال ثبت نتیجه")));
  else if(title.status==="active")panel.append(el("div","wc-game-number wc-live-label",tr("LIVE GAME","بازی در حال برگزاری")+" · "+Math.min(finished+1,5)+" / 5"));
 }
 countdown();
 if(e?.status==="registration"){panel.append(el("p","",tr("Contenders Tournament · Top 50 eligible","تورنمنت مدعیان · ۵۰ نفر برتر")),el("p","",String(e.registered_count)+" / 50"),el("small","",tr("REGISTRATION CLOSES IN","زمان باقی‌مانده ثبت‌نام")),el("strong","wc-registration-clock",registrationClock(e)));if(e.eligible){const register=button(e.registered?tr("Cancel registration","لغو ثبت‌نام"):tr("Register","ثبت‌نام"),async()=>{await rpc("kf_wc_register",{p_join:!e.registered});await refresh(true)},registrationRemaining(e)===0);register.classList.add("wc-register-button");panel.append(register)}}
 if(live&&typeof window.kfWcWatchOpen==="function"){const watch=button(tr("Watch championship live","تماشای زنده قهرمانی"),()=>window.kfWcWatchOpen());watch.classList.add("wc-watch-main");panel.append(watch);}
 if(!e&&state.last_result?.disqualified){panel.append(el("p","wc-dq",tr("Last final: series forfeited by ","فینال اخیر: محرومیت کل سری برای ")+(state.last_result.disqualified.name||"—")));}
 if(e)panel.append(button(tr("Championship bracket","جدول قهرمانی"),()=>{dialog.hidden=false;renderBracket()}));
 renderAdmin();badges();
}
function score(s,id){return (s.games||[]).reduce((sum,g)=>sum+(g.result==="draw"?.5:g.result==="white"&&g.white===id||g.result==="black"&&g.black===id?1:0),0)}
function renderBracket(){const e=event();dialog.replaceChildren();const shell=el("div","wc-shell"),head=el("div","wc-head");head.append(el("h2","",tr("Championship","قهرمانی")),button("×",()=>{dialog.hidden=true}));shell.append(head);dialog.append(shell);if(!e){shell.append(el("p","",tr("No active event","رویداد فعالی وجود ندارد")));return}const rounds=new Map();for(const s of e.series||[]){const key=s.stage==="title"?"Final · Best of 5":"Round "+s.round+" · Best of 3";if(!rounds.has(key))rounds.set(key,[]);rounds.get(key).push(s)}
 for(const [label,series] of rounds){const section=el("div","wc-round");section.append(el("h3","",label));for(const s of series){const row=el("div","wc-match"),names=el("div");const a=el("div",s.winner===s.a?.id?"wc-winner":"",s.a?.name||"—"),b=el("div",s.winner===s.b?.id?"wc-winner":"",s.b?.name||"BYE");names.append(a,b);if(s.disqualified_player){const target=s.disqualified_player===s.a?.id?a:b;target.append(el("small","wc-dq",tr("Disqualified · cheating","محروم از کل سری · تقلب")));}row.append(names,el("strong","wc-score",score(s,s.a?.id)+" – "+score(s,s.b?.id)));if(s.awaiting_audit||s.status==="tie_pending"){row.append(el("small","wc-audit-wait",tr("Finalizing result","در حال ثبت نتیجه")));}else if(s.b&&[s.a?.id,s.b?.id].includes(userId())&&(s.stage==="title"?s.status==="active":["ready","active"].includes(s.status))){row.append(button(tr("Play","بازی"),async()=>{const gid=await rpc("kf_wc_join_series",{p_series:s.id});dialog.hidden=true;currentGameIsRoulette=false;if(s.stage==="title")await kfEnterTitleGame(gid);else await loadOnlineGame(gid,false)}))}else row.append(el("small","",s.status));section.append(row)}shell.append(section)}
 if(!rounds.size)shell.append(el("p","",tr("Awaiting tournament start","در انتظار آغاز تورنمنت")));
}
async function loadAudits(){
 if(!owner()||auditLoading)return;
 const uid=userId();auditLoading=true;auditLast=Date.now();auditError='';
 try{const rows=await rpc("kf_wc_review_queue");if(uid!==userId()||!owner())return;auditRows=Array.isArray(rows)?rows:[];auditUser=uid;auditLoaded=true;}
 catch(e){auditError=e.message||String(e);}
 finally{auditLoading=false;if(owner()&&!adminCard.contains(document.activeElement))renderAdmin(true);}
}
function renderAuditPanel(){
 const section=el("section","wc-audit-card");section.append(el("strong","",tr("Championship audit review","بررسی گزارش‌های قهرمانی")));
 section.append(button(auditLoading?tr("Loading…","در حال دریافت…"):tr("Refresh reports","دریافت گزارش‌ها"),loadAudits,auditLoading));
 if(auditError)section.append(el("p","wc-audit-wait",auditError));
 if(auditLoaded&&!auditRows.length)section.append(el("p","",tr("No unresolved reports","گزارش بررسی‌نشده وجود ندارد")));
 const ongoing=(event()?.series||[]).filter(s=>s.b&&["active","ready"].includes(s.status));
 for(const s of ongoing){
  const card=el("div","wc-audit-card");card.append(el("strong","",(s.a?.name||"—")+" vs "+(s.b?.name||"—")));
  for(const p of [s.a,s.b]){card.append(button(tr("Disqualify: ","محرومیت: ")+(p?.name||"—"),async()=>{
   const reason=prompt(tr("Enter the confirmed cheating reason (max 500 characters)","دلیل قطعی تقلب را وارد کنید (حداکثر ۵۰۰ کاراکتر)"));
   if(!reason?.trim()||!confirm(tr("End the entire series immediately?","کل سری همین حالا به نفع حریف پایان یابد؟")))return;
   await rpc("kf_wc_disqualify",{p_series:s.id,p_player:p.id,p_reason:reason.trim()});await refresh(true);await loadAudits();
  }));}section.append(card);
 }
 for(const r of auditRows){
  const card=el("div","wc-audit-card");card.append(el("strong","",r.player?.name||"—"),el("p","",tr("Move status: ","وضعیت حرکت: ")+r.move_status+" · "+tr("Clock: ","ساعت: ")+r.clock_status),el("p","",r.detail||tr("Review the existing audit evidence.","گزارش اصلی ضدتقلب را بررسی کنید.")),el("small","","#"+r.job_id));
  const decide=async(confirmed)=>{if(!confirm(confirmed?tr("Disqualify this player from the entire series?","بازیکن از کل سری محروم شود؟"):tr("Clear this report?","این گزارش رد شود؟")))return;await rpc("kf_wc_decide_audit",{p_job_id:r.job_id,p_confirm:confirmed});await loadAudits();await refresh(true);};
  card.append(button(tr("Confirm cheating","تأیید تقلب"),()=>decide(true)),button(tr("Clear report","رد گزارش"),()=>decide(false)));section.append(card);
 }
 adminCard.append(section);
}
function renderAdmin(force=false){adminCard.hidden=!owner();if(adminCard.hidden){auditRows=[];auditLoaded=false;auditUser=null;return;}if(auditUser!==null&&auditUser!==userId()){auditRows=[];auditLoaded=false;auditUser=null;}const e=event();if(!force&&adminCard.contains(document.activeElement))return;const wasOpen=adminCard.open;adminCard.replaceChildren(el("summary","","World Championship"));adminCard.open=wasOpen;
 if(!e)adminCard.append(button("Open contenders registration",async()=>{await rpc("kf_wc_open_registration");await refresh(true)}));
 if(e?.status==="registration")adminCard.append(el("p","","Registration closes automatically: "+new Date(e.registration_closes_at).toLocaleString()));
 if(e&&["challenger_ready","scheduled"].includes(e.status)){const dt=el("input");dt.type="datetime-local";dt.setAttribute("aria-label","Local championship start time");if(e.starts_at){const d=new Date(e.starts_at);dt.value=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}adminCard.append(el("p","","Coordinate by email; choose local date and time."),dt,button("Save championship date",async()=>{if(!dt.value)throw Error("Choose date and time");await rpc("kf_wc_schedule",{p_starts_at:new Date(dt.value).toISOString()});await refresh(true)}))}
 if(e&&["registration","challenger_ready","scheduled"].includes(e.status))adminCard.append(button("Cancel event",async()=>{if(!confirm("Cancel championship event?"))return;await rpc("kf_wc_cancel");await refresh(true)}));
 renderAuditPanel();
}
function badges(){const id=state?.holder?.id;document.querySelectorAll(".wc-badge").forEach(n=>{if(n.dataset.holder!==id)n.remove()});if(!id)return;document.querySelectorAll("[data-wc-player]").forEach(n=>{if(n.dataset.wcPlayer===id&&!n.querySelector(".wc-badge")){const badge=image(belt,"wc-badge","World Champion");badge.dataset.holder=id;n.append(badge)}else if(n.dataset.wcPlayer!==id)n.querySelector(".wc-badge")?.remove()})}
window.kfWcRefresh=()=>refresh(true);window.kfWcBadgeRefresh=badges;
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh(true)});
sb.auth.onAuthStateChange(()=>{setTimeout(()=>refresh(true),0)});
window.addEventListener("online",()=>refresh(true));
window.addEventListener("pageshow",()=>refresh(true));
timer=setInterval(()=>{if(document.hidden)return;countdown();if(!onlineGameId||event()?.status==="live"||titleParticipant())refresh();if(owner()&&adminCard.open&&["contenders","live"].includes(event()?.status)&&Date.now()-auditLast>=5000)loadAudits();},1000);
refresh(true);
})();