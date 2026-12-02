/* World Championship UI. Safe to load before server migration: missing RPC hides panel. */
(function(){
"use strict";
if(!window.supabase||typeof sb==="undefined"||!sb)return;
const host=document.getElementById("pageHome"), honors=document.querySelector("#pageHonors .honors-container"), admin=document.getElementById("adminOverviewView");
if(!host||!honors||!admin)return;
const style=document.createElement("style");
style.textContent=`
.wc-availability{max-width:min(94vw,620px);max-height:85vh;overflow:auto;background:#18191b;color:#f6ead3;border:1px solid #d5b674;border-radius:12px;padding:1rem}.wc-availability::backdrop{background:#000a}.wc-slot-grid,.wc-proposals{display:flex;flex-wrap:wrap;gap:.45rem;margin:.75rem 0}.wc-slot-grid label,.wc-proposals span{padding:.35rem;border:1px solid #777;border-radius:.3rem}.wc-common{background:#195236!important;color:white!important}.wc-slot-grid input{width:auto}.wc-invite-notice[hidden]{display:none}

#wcScheduledDialog{box-sizing:border-box;width:min(410px,calc(100% - 28px));max-height:88dvh;overflow:auto;margin:auto;padding:24px 20px 20px;text-align:center;background:radial-gradient(ellipse at 50% 0%,#343023 0%,#171c26 45%,#10141c 100%);color:#f3e8d1;border:1px solid #d5b674;border-radius:20px;box-shadow:0 20px 70px #000b}
#wcScheduledDialog::backdrop{background:#05080dd9;backdrop-filter:blur(5px)}
#wcScheduledDialog .wc-confirm-belt{display:block;width:min(200px,70%);height:auto;margin:8px auto 16px}
#wcScheduledDialog .wc-confirm-kicker{display:block;color:#d5b674;font:700 10px/1.5 system-ui,sans-serif;letter-spacing:2px;text-transform:uppercase}
#wcScheduledDialog h2{color:#f4d28c;font:700 clamp(20px,5vw,26px)/1.2 Georgia,serif;margin:8px 0 12px}
#wcScheduledDialog .wc-confirm-copy{font-size:14px;line-height:1.55;color:#d7d4ca;margin:0 auto 18px}
#wcScheduledDialog .wc-confirm-date{border:1px solid #8e754a;border-radius:12px;background:#d5b6740c;padding:15px 10px;margin:0 0 20px;display:grid;gap:7px}
#wcScheduledDialog .wc-confirm-date small{font-size:11px;letter-spacing:.6px;color:#c7af78}
#wcScheduledDialog .wc-confirm-date strong{font-size:20px;line-height:1.5;color:#f8da97;font-variant-numeric:tabular-nums}
#wcScheduledDialog .wc-confirm-actions{display:grid;gap:9px}
#wcScheduledDialog .wc-confirm-actions button{margin:0;width:100%;min-height:44px;border-radius:9px;font-size:13px}
#wcScheduledDialog .wc-confirm-secondary{background:transparent;color:#e4c78c;border:1px solid #77674a}
.wc-availability .wc-day-select{display:block;width:100%;box-sizing:border-box;padding:12px;border:1px solid #a68b57;border-radius:8px;background:#282c32;color:#f6ead3;font:inherit;min-height:44px}
.wc-availability .wc-slot-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;max-height:42dvh;overflow-y:auto;padding:3px}
.wc-availability .wc-time-slot{display:block;width:100%;min-height:44px;box-sizing:border-box;background:#292d34;color:#f6ead3;border:1px solid #71674e;border-radius:7px;padding:8px 3px;font:600 14px/1.2 inherit;font-family:inherit;font-size:14px;cursor:pointer;touch-action:manipulation;pointer-events:auto;-webkit-tap-highlight-color:transparent;font-variant-numeric:tabular-nums}
.wc-availability .wc-time-slot.selected{background:#d5b674;color:#16120b;border-color:#ffe0a2;box-shadow:inset 0 0 0 1px #ffe0a2}
.wc-availability .wc-time-slot.opponent{background:#7c2834;color:#fff;border-color:#e48087;box-shadow:none}
.wc-availability .wc-time-slot.common{background:#176442;color:#fff;border-color:#78d5a2;box-shadow:inset 0 0 0 1px #78d5a2}
.wc-slot-legend{display:flex;flex-wrap:wrap;gap:8px 14px;font-size:12px;margin:12px 0;color:#e5ddcd}.wc-slot-legend span{display:inline-flex;align-items:center;gap:5px}.wc-slot-legend i{width:12px;height:12px;border-radius:3px;display:inline-block}.wc-slot-legend .mine{background:#d5b674}.wc-slot-legend .theirs{background:#b84350}.wc-slot-legend .both{background:#208953}.wc-save-message{color:#8ce4a6}
.wc-availability .wc-time-slot:focus-visible{outline:2px solid #ffe0a2;outline-offset:2px}
#kfWc[hidden],#kfWcHonors[hidden],#kfWcAdmin[hidden],#kfWcDialog[hidden],.kf-wc-hidden{display:none!important}
#kfWc{box-sizing:border-box;background:linear-gradient(145deg,#535b65,#343b44);border:1px solid #d5b674;border-radius:16px;margin:12px 0;padding:16px;text-align:center;color:#f6ead3;box-shadow:0 6px 24px #0005}
/* Only replace Home content while the authoritative event is live. Keep the
   normal DOM mounted, so its listeners and state survive automatic restoration. */
body:not(.game-focus) #pageHome.kf-wc-event-home > :not(#kfChampionPair){display:none!important}
#kfChampionPair{display:block}
body.game-focus #kfChampionPair{display:none!important}
#pageHome.kf-wc-event-home #championBanner,#pageHome.kf-wc-scheduled #championBanner{display:none!important}
/* Full-width shorter countdown card; live championship layout is unchanged. */
#pageHome.kf-wc-scheduled #kfWc{width:100%;max-width:none;min-width:0;margin:8px 0;padding:7px 10px;border-radius:12px}
#pageHome.kf-wc-scheduled #kfWc .wc-kicker{display:none}
#pageHome.kf-wc-scheduled #kfWc h2{font-size:clamp(16px,4.4vw,25px);line-height:1.15;margin:1px 0 5px}
#pageHome.kf-wc-scheduled #kfWc .wc-players{gap:7px;margin:3px 0;align-items:center}
#pageHome.kf-wc-scheduled #kfWc .wc-player img{width:clamp(32px,9vw,46px);height:clamp(32px,9vw,46px);display:block;margin:0 auto 1px}
#pageHome.kf-wc-scheduled #kfWc .wc-player small{display:block;font-size:8px;line-height:1.1}
#pageHome.kf-wc-scheduled #kfWc .wc-player strong{font-size:11px;line-height:1.2}
#pageHome.kf-wc-scheduled #kfWc .wc-center-belt{flex:0 0 30%;min-width:0;display:grid;justify-items:center;gap:1px}
#pageHome.kf-wc-scheduled #kfWc .wc-belt{width:100%;max-width:145px;margin:0 auto}
#pageHome.kf-wc-scheduled #kfWc .wc-vs{font-size:11px;line-height:1}
#pageHome.kf-wc-scheduled #kfWc .wc-scheduled-meta{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:3px 10px;margin:5px 0;font-size:10px;line-height:1.3}
#pageHome.kf-wc-scheduled #kfWc .wc-scheduled-meta time{color:#f6ead3}
#kfWc .wc-persian-match-date{display:inline-flex;align-items:center;gap:5px;direction:ltr;white-space:nowrap;unicode-bidi:isolate}
#pageHome.kf-wc-scheduled #kfWc .wc-clock{gap:5px;margin:4px auto}
#pageHome.kf-wc-scheduled #kfWc .wc-clock div{min-width:0;padding:5px 2px;border-radius:6px;display:flex;align-items:baseline;justify-content:center;gap:3px}
#pageHome.kf-wc-scheduled #kfWc .wc-clock strong{font-size:17px;line-height:1.1}
#pageHome.kf-wc-scheduled #kfWc .wc-clock small{font-size:7px;line-height:1.1}
#pageHome.kf-wc-scheduled #kfWc>.wc-btn{max-width:100%;min-height:0;margin:3px 0 0;padding:5px 12px;font-size:11px;line-height:1.3}
#kfWcHonors{box-sizing:border-box;margin:0 0 16px;padding:4px 0 14px;text-align:center;color:var(--text);border-bottom:1px solid var(--line2);background:none;box-shadow:none}
#kfWcHonors .wc-players{display:flex;justify-content:center;align-items:center;gap:14px;margin:6px 0 0}
#kfWcHonors .wc-player{flex:0 1 auto;min-width:0}
#kfWcHonors .wc-player img{width:48px;height:48px;display:block;margin:auto}
#kfWcHonors .wc-player strong{font-size:13px}
#kfWcHonors .wc-player small{display:none}
#kfWcHonors .wc-held-days{flex:0 0 auto;border-inline-start:1px solid var(--line2);padding-inline-start:14px;color:var(--muted);font-size:11px}
#kfWcHonors .wc-held-days strong{display:block;color:var(--gold2);font-size:25px;font-variant-numeric:tabular-nums}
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
#pageHome.kf-wc-pre-final.active,#pageHome.kf-wc-pre-final #kfWc{min-height:calc(100vh - 82px);min-height:calc(100dvh - 82px)}
#pageHome.kf-wc-pre-final #kfWc{gap:clamp(8px,2.1dvh,18px);padding:clamp(12px,4vw,30px)}
#pageHome.kf-wc-pre-final #kfWc h2{margin:0;text-align:center}
#pageHome.kf-wc-pre-final #kfWc .wc-kicker{display:block;color:#f4d28c}
#pageHome.kf-wc-pre-final #kfWc .wc-belt{margin:0 auto;width:min(280px,78%)}
#pageHome.kf-wc-pre-final #kfWc .wc-players{margin:0;gap:12px}
#pageHome.kf-wc-pre-final #kfWc .wc-player img{display:block;margin:0 auto 5px}
#pageHome.kf-wc-pre-final #kfWc .wc-player small{display:block}
#pageHome.kf-wc-pre-final #kfWc .wc-scheduled-meta{display:grid;justify-items:center;gap:6px;color:#f6ead3;font-size:14px}
#pageHome.kf-wc-pre-final #kfWc .wc-pre-message{font-size:12px;color:#e5d7b6;text-align:center}
#pageHome.kf-wc-pre-final #kfWc .wc-start-clock{width:min(100%,520px);margin:0 auto;gap:6px}
#pageHome.kf-wc-pre-final #kfWc .wc-start-clock div{max-width:none;min-width:0;padding:12px 3px;text-align:center}
#pageHome.kf-wc-pre-final #kfWc .wc-start-clock strong{font-size:clamp(26px,8vw,48px);line-height:1.15}
#pageHome.kf-wc-pre-final #kfWc .wc-start-clock small{font-size:10px}
#pageHome.kf-wc-pre-final #kfWc>.wc-btn{margin:0;min-height:44px}

#kfWc.wc-compact{background:none;border:0;padding:0;box-shadow:none;margin:0 0 14px;text-align:start}
.wc-contender-card{box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;padding:13px 15px;border:1px solid #d5b674;border-radius:12px;color:#f6ead3;background:linear-gradient(120deg,#4d4330,#283341);font:inherit;text-align:start;cursor:pointer;min-height:82px}
.wc-contender-card img{width:59px;height:auto;flex:none}.wc-contender-copy{flex:1;min-width:0}.wc-contender-copy strong{display:block;color:#f4d28c;font:600 clamp(16px,4vw,23px)/1.15 Georgia,serif}.wc-contender-copy small{display:block;margin-top:5px;font-size:11px;color:#e3ddcf;line-height:1.35}.wc-contender-meta{display:flex;flex-direction:column;align-items:center;gap:5px;flex:none}.wc-contender-meta .wc-registration-clock{direction:ltr;font-size:13px;padding:5px;border:1px solid #a48b56;border-radius:6px;color:#ffe0a2;font-variant-numeric:tabular-nums}.wc-contender-meta small{font-size:11px}.wc-reg-details{margin:12px 0;padding:12px;border:1px solid #9a8b70;border-radius:9px}.wc-reg-details p{margin:6px 0}
#kfWc .wc-kicker,#kfWcHonors .wc-kicker{font-size:11px;letter-spacing:2px;color:#dab76a;font-weight:800}
#kfWc h2{color:#f4d28c;font-size:clamp(19px,4vw,30px);margin:5px 0;letter-spacing:.5px}
#kfWc .wc-belt{width:min(270px,75%);display:block;margin:9px auto}
#kfWcHonors h2{color:var(--gold2);font-size:clamp(14px,3.8vw,19px);margin:0 0 5px}
#kfWcHonors .wc-belt{width:min(150px,65%);display:block;margin:4px auto}
.wc-players{display:flex;justify-content:center;align-items:center;gap:12px;margin:12px 0}.wc-player{flex:1;min-width:0;text-align:center}.wc-player img{width:70px;height:70px;object-fit:cover;border-radius:50%;border:2px solid #a87d35;background:#626b76}.wc-player strong{display:block;overflow-wrap:anywhere}.wc-player small{color:#e4bf70;font-weight:800}.wc-vs{font-size:22px;color:#f4d28c;font-weight:900}
.wc-clock{display:flex;justify-content:center;gap:6px;direction:ltr;margin:10px auto}.wc-clock div{flex:1;max-width:90px;background:#454e59;border-radius:8px;padding:8px 3px}.wc-clock strong{display:block;font-size:24px;color:#efce87;font-variant-numeric:tabular-nums}.wc-clock small{font-size:10px;color:#c3b9a6}
.wc-series-score{margin:12px auto 8px;padding:8px 12px;border:1px solid #d5b674;border-radius:10px;background:#454e59;max-width:320px}.wc-series-score small,.wc-break-label{color:#f4d28c;font-size:11px;font-weight:800;letter-spacing:1px}.wc-series-figures{display:flex;justify-content:center;align-items:center;gap:24px;direction:ltr;font-size:30px;font-variant-numeric:tabular-nums;color:#ffe0a2}.wc-series-figures span{font-size:20px}.wc-game-number{font-weight:700;margin:5px 0;color:#f6ead3;direction:ltr}.wc-break-clock strong{font-size:30px}
.wc-btn{font:inherit;font-weight:800;color:#16120b;background:linear-gradient(120deg,#f9df9e,#b88a35);border:0;border-radius:9px;padding:10px 14px;cursor:pointer;margin:4px}.wc-btn:disabled{opacity:.5;cursor:default}
#kfWcDialog{position:fixed;inset:0;z-index:12000;background:#424a54d9;display:grid;place-items:center;padding:12px}
.wc-shell{width:min(620px,100%);max-height:90vh;overflow:auto;background:linear-gradient(145deg,#535b65,#343b44);border:1px solid #d5b674;border-radius:14px;padding:16px;color:#f6ead3}
.wc-head{display:flex;justify-content:space-between;align-items:center;gap:10px}.wc-head h2{margin:0;color:#f4d28c}.wc-round{margin:12px 0}.wc-match{display:flex;gap:10px;justify-content:space-between;align-items:center;padding:10px;border:1px solid #9a8b70;border-radius:8px;margin:5px 0}.wc-match .wc-winner{color:#f4d28c;font-weight:800}.wc-match .wc-score{font-variant-numeric:tabular-nums;white-space:nowrap}.wc-badge{width:34px!important;height:14px!important;object-fit:contain!important;display:inline-block;vertical-align:middle;border:0!important;margin-inline-start:5px}
#kfWcAdmin{margin:12px 0;padding:12px;background:linear-gradient(145deg,#535b65,#343b44);color:#f6ead3;border:1px solid #d5b674;border-radius:10px}#kfWcAdmin input{color:#f6ead3;background:#454e59;border:1px solid #d5b674;padding:8px;border-radius:6px;max-width:100%}
#kfWcDialog:has(.wc-bracket-shell){background:#090d16e8;padding:8px}
.wc-shell.wc-bracket-shell{box-sizing:border-box;width:min(1120px,100%);max-height:92dvh;overflow:hidden;padding:15px 12px;background:linear-gradient(145deg,#191f29,#10151e);border:1px solid #92774a;box-shadow:0 12px 50px #0009}
.wc-bracket-shell .wc-head h2{font:700 clamp(20px,5vw,30px)/1.2 Georgia,serif;color:#f3d28b}.wc-bracket-shell .wc-head .wc-btn{margin:0;padding:7px 12px;background:#282c35;color:#e8c77d;border:1px solid #8e754a;border-radius:8px}
.wc-bracket-sub{display:flex;justify-content:space-between;align-items:center;gap:8px;color:#aca99f;font-size:10px;letter-spacing:.5px;padding:12px 0;border-bottom:1px solid #44404a}
.wc-bracket-viewport{overflow:auto;max-height:calc(92dvh - 124px);overscroll-behavior:contain;touch-action:pan-x pan-y;scrollbar-color:#b5965b #1d222d;padding:8px 0 12px;direction:ltr}
.wc-bracket-stage{position:relative;display:flex;align-items:stretch;gap:30px;width:max-content;min-width:100%;padding:0 5px 8px;box-sizing:border-box}
.wc-bracket-round{width:216px;flex:none;position:relative;z-index:1}.wc-bracket-heading{text-align:center;height:52px;box-sizing:border-box;padding:8px 4px;color:#e8c77d;letter-spacing:.8px}.wc-bracket-heading strong,.wc-bracket-heading small{display:block}.wc-bracket-heading strong{font-size:12px}.wc-bracket-heading small{font-size:9px;color:#9da3b0;margin-top:3px}
.wc-bracket-track{min-height:var(--wc-track-height);display:flex;flex-direction:column;justify-content:space-around;gap:12px;padding:4px 0}.wc-bracket-match{box-sizing:border-box;background:#242c39;border:1px solid #64583f;border-radius:9px;padding:7px 8px;box-shadow:0 4px 12px #0003}.wc-own-match{border-color:#e1c276;box-shadow:0 0 10px #d5b67422}.wc-match-top{display:flex;justify-content:space-between;align-items:center;color:#8f9aac;padding:0 1px 5px;font-size:10px}.wc-match-state{font-size:9px;letter-spacing:.5px;color:#bdc5d1}.wc-state-live{color:#8ce4a6}.wc-state-done{color:#d8b86d}
.wc-bracket-player{display:flex;align-items:center;gap:7px;min-height:30px;padding:4px;border-radius:5px;color:#e6e9ef}.wc-bracket-player+.wc-bracket-player{border-top:1px solid #ffffff0f}.wc-bracket-avatar,.wc-bracket-empty{width:25px;height:25px;flex:none;object-fit:cover;border-radius:50%;border:1px solid #7d755f;box-sizing:border-box}.wc-bracket-empty{display:grid;place-items:center;color:#9199a5}.wc-bracket-name{flex:1;min-width:0;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wc-bracket-points{font-size:15px;font-variant-numeric:tabular-nums;color:#f4d28c}.wc-bracket-winner{background:#3a3425;color:#ffdfa0;font-weight:700}.wc-bracket-check{color:#e6c478;font-size:11px}.wc-bracket-dq{opacity:.6;text-decoration:line-through}.wc-bracket-play{display:block;width:100%;box-sizing:border-box;margin:5px 0 0;padding:6px;font-size:12px}
.wc-bracket-pending,.wc-bracket-prize{background:#1d2430;border:1px dashed #7e704f;border-radius:10px;padding:18px 10px;text-align:center;color:#acb2be}.wc-bracket-pending strong,.wc-bracket-pending small,.wc-bracket-prize strong{display:block}.wc-bracket-pending strong{font-size:24px;color:#b49861}.wc-bracket-prize{border-style:solid;border-color:#bc9b60;color:#eac67e}.wc-bracket-prize>img:not(.wc-bracket-avatar){display:block;width:120px;max-width:100%;margin:0 auto 8px}.wc-bracket-prize .wc-bracket-avatar{margin:8px auto 0;width:38px;height:38px}.wc-bracket-lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}.wc-bracket-lines path{stroke:#c5a564;stroke-width:1.6;fill:none;stroke-linejoin:round}
@media(max-width:500px){.wc-bracket-round{width:198px}.wc-bracket-stage{gap:24px}.wc-bracket-shell .wc-bracket-sub{font-size:9px}}
.wc-audit-card{border:1px solid #9a8b70;border-radius:8px;padding:10px;margin:8px 0;overflow-wrap:anywhere}.wc-audit-card p{margin:6px 0}.wc-dq{display:block;color:#ffb5ab;font-weight:800;font-size:12px}.wc-audit-wait{color:#efce87;font-size:12px;font-weight:700}
`;
document.head.appendChild(style);
const pair=document.createElement("div");pair.id="kfChampionPair";host.prepend(pair);
const panel=document.createElement("section");panel.id="kfWc";panel.hidden=true;pair.append(panel);
const honorsPanel=document.createElement("section");honorsPanel.id="kfWcHonors";honorsPanel.hidden=true;honors.prepend(honorsPanel);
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
 const contenderUrgent=!!uid&&((e?.status==="registration"&&e.registered&&Date.parse(e.registration_closes_at)-serverNow()<30000)||(e?.status==="contenders"&&(e.series||[]).some(s=>s.stage==="contender"&&[s.a?.id,s.b?.id].includes(uid)&&["ready","active"].includes(s.status))));
 const delay=urgent||contenderUrgent?1000:nearStart||nearBreakEnd?3000:e?.status==="live"?5000:15000;
 if(busy||(!force&&uid===requestUser&&Date.now()-lastFetch<delay))return;
 busy=true;lastFetch=Date.now();requestUser=uid;
 try{const data=await rpc("kf_wc_state");if(!data||uid!==userId())return;
 offset=Date.parse(data.server_now)-Date.now();state=data;failures=0;render();if(!dialog.hidden)renderBracket();
 const match=myTitle();
 if(match?.status==="active"&&match.active_game_id){dialog.hidden=true;await kfEnterTitleGame(match.active_game_id);}
 const contender=event()?.status==="contenders"&&(event().series||[]).find(s=>s.stage==="contender"&&s.status==="active"&&s.active_game_id&&[s.a?.id,s.b?.id].includes(uid));
 if(contender&&contender.active_game_id!==onlineGameId&&(!onlineGameId||onlineGame?.status!=="active")&&uid===userId()){
  dialog.hidden=true;currentGameIsRoulette=false;hideCelebration();await loadOnlineGame(contender.active_game_id,true);
 }
 }catch(e){failures++;if(!state)panel.hidden=true;}finally{busy=false}
}
function registrationRemaining(e){return Math.max(0,Math.ceil((Date.parse(e?.registration_closes_at)-serverNow())/1000))||0}
function registrationClock(e){const n=registrationRemaining(e);return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,"0")).join(":")}
function wcPreFinal(e){return e?.status==="scheduled"&&Number.isFinite(Date.parse(e.starts_at))&&Date.parse(e.starts_at)-serverNow()<=900000;}
let breakClockBusy=false,breakClockAt=-Infinity,breakClockData=null;
async function syncBreakClock(){
 if(breakClockBusy||performance.now()-breakClockAt<900)return;
 breakClockAt=performance.now();breakClockBusy=true;
 try{breakClockData=await rpc("kf_wc_break_clock");}catch{breakClockData=null;}finally{breakClockBusy=false;}
 const title=publicTitle();if(event()?.status==="live"&&title?.status==="ready")paintServerBreakClock(panel.querySelector(".wc-break-clock"),title);
}
function paintServerBreakClock(clock,title){
 if(!clock)return;
 const valid=breakClockData?.series_id===title.id&&Date.parse(breakClockData.ready_at)===Date.parse(title.ready_at)&&Number.isFinite(breakClockData.remaining_seconds);
 const n=valid?breakClockData.remaining_seconds:null;
 clock.querySelectorAll("strong").forEach((el,i)=>el.textContent=n===null?"—":String(i===0?Math.floor(n/60):n%60).padStart(2,"0"));
}
function countdown(){const current=event();if(current?.status==="scheduled"&&wcPreFinal(current)!==host.classList.contains("kf-wc-pre-final")){render();return;}const reg=panel.querySelector(".wc-registration-clock"),re=event();if(reg&&re?.status==="registration"){reg.textContent=registrationClock(re);if(!dialog.hidden){const dialogClock=dialog.querySelector(".wc-registration-clock");if(dialogClock)dialogClock.textContent=registrationClock(re);}if(registrationRemaining(re)===0){dialog.querySelector(".wc-register-button")?.setAttribute("disabled","");refresh()}}const next=panel.querySelector(".wc-break-clock"),s0=publicTitle();if(next&&s0?.ready_at&&re?.status==="live"&&s0.status==="ready"){paintServerBreakClock(next,s0);syncBreakClock();}else breakClockData=null;const e=event(),clock=panel.querySelector(".wc-start-clock");if(!clock||!e?.starts_at)return;const s=Math.max(0,Math.ceil((Date.parse(e.starts_at)-serverNow())/1000));const vals=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];clock.querySelectorAll("strong").forEach((n,i)=>n.textContent=String(vals[i]).padStart(2,"0"));if(s===0&&e.status==="scheduled")refresh()}
const slotStep = 30 * 60000;
const inviteLink = new URL(location.href).searchParams.get("wc_availability") === "1";
let openedFor = "", formRequest = 0;
const inviteNotice = el("p", "wc-invite-notice");
inviteNotice.hidden = true;
host.prepend(inviteNotice);
const picker = el("dialog", "wc-availability");
picker.setAttribute("aria-label", "Championship availability");
document.body.append(picker);
picker.addEventListener("close", () => { formRequest++; });
const wcLocalZone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone;
const wcDateLocale=()=>wcLocalZone()==="Asia/Tehran"?"fa-IR-u-ca-persian":fa()?"fa-IR-u-ca-gregory":"en-GB-u-ca-gregory";
const slotLabel=t=>new Date(t).toLocaleString(wcDateLocale(),{dateStyle:"medium",timeStyle:"short",hour12:false,timeZone:wcLocalZone()});
function scheduledDateNode(value){
 const t=el("time");t.dateTime=value;
 if(wcLocalZone()!=="Asia/Tehran"){t.textContent=slotLabel(value);return t;}
 const d=new Date(value),zone=wcLocalZone();
 const parts=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{day:"numeric",month:"long",timeZone:zone}).formatToParts(d);
 const day=parts.find(p=>p.type==="day")?.value||"",month=parts.find(p=>p.type==="month")?.value||"";
 const date=el("bdi","",day+" "+month);date.dir="rtl";
 const hour=el("bdi","",new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"2-digit",hourCycle:"h23",timeZone:zone}).format(d).replace(/^0(?=\d:)/,""));hour.dir="ltr";
 t.classList.add("wc-persian-match-date");t.dir="ltr";t.append(date,el("span","","·"),hour);return t;
}
const timeLabel = t => new Date(t).toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit",timeZoneName:"short"});
function invitation(e) {
 const uid = userId();
 const eligible = !!uid && e?.status === "challenger_ready" && [e.champion?.id,e.challenger?.id].includes(uid);
 if (picker.open && (!eligible || picker.dataset.player !== uid || picker.dataset.cycle !== e?.id)) picker.close();
 inviteNotice.hidden = !inviteLink || eligible || e?.status === "scheduled" || e?.status === "live";
 if (!inviteNotice.hidden) inviteNotice.textContent = uid ? tr("No open championship invitation for this account.","برای این حساب دعوت‌نامهٔ فعالی وجود ندارد.") : tr("Sign in with your championship account to select dates and times.","برای انتخاب زمان با حساب قهرمانی خود وارد شوید.");
 if (!eligible) { openedFor=""; return; }
 panel.append(button(tr("Select dates & times","انتخاب روز و ساعت"),openAvailability));
 const key = e.id + uid;
 if (inviteLink && openedFor !== key) {openedFor = key;openAvailability();}
}
function showScheduledConfirmation(startsAt){
 let modal=document.getElementById("wcScheduledDialog");
 if(!modal){
  modal=el("dialog");modal.id="wcScheduledDialog";modal.setAttribute("aria-labelledby","wcScheduledTitle");document.body.append(modal);
  modal.addEventListener("click",ev=>{if(ev.target!==modal)return;const r=modal.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)modal.close();});
 }
 const title=el("h2","",tr("WORLD CHAMPIONSHIP SCHEDULED","زمان قهرمانی جهان قطعی شد"));title.id="wcScheduledTitle";
 const when=el("div","wc-confirm-date");when.append(el("small","",tr("MATCH START · LOCAL TIME","شروع مسابقه · ساعت محلی")),el("strong","",slotLabel(startsAt)),el("small","",wcLocalZone()));
 const actions=el("div","wc-confirm-actions");
 const view=button(tr("VIEW EVENT","مشاهده رویداد"),async()=>{modal.close();if(typeof showPage==="function")showPage("home");await refresh(true);panel.scrollIntoView({behavior:"smooth",block:"start"});});
 const close=button(tr("CLOSE","بستن"),()=>modal.close());close.classList.add("wc-confirm-secondary");actions.append(view,close);
 modal.replaceChildren(image(belt,"wc-confirm-belt","Kingsfall championship belt"),el("small","wc-confirm-kicker",tr("KINGSFALL MAIN EVENT","رویداد اصلی کینگزفال")),title,el("p","wc-confirm-copy",tr("The championship match has been officially scheduled.","زمان مسابقه قهرمانی جهان به‌صورت رسمی تعیین شد.")),when,actions);
 if(!modal.open)modal.showModal();
}
async function openAvailability() {
 const uid=userId(), cycle=event()?.id, request=++formRequest;
 picker.dataset.player=uid;picker.dataset.cycle=cycle;
 const close=button(tr("Close","بستن"),()=>picker.close());
 const content=el("div");
 picker.replaceChildren(close,content);
 if(!picker.open)picker.showModal();
 content.textContent=tr("Loading…","در حال دریافت…");
 try {
  const a=await rpc("kf_wc_my_availability");
  if(request!==formRequest || uid!==userId())return;
  if(!a || a.cycle_id!==cycle)throw Error(tr("Invitation closed.","مهلت دعوت پایان یافت."));
  const first=Math.ceil(Date.parse(a.earliest)/slotStep)*slotStep, last=Date.parse(a.deadline)-75*60000;
  const selected=new Set((a.slots||[]).map(Date.parse).filter(t=>t>=first && t<=last && t%slotStep===0));
  let opponent=new Set((a.opponent_slots||[]).map(Date.parse));
  const days=new Map();
  for(let t=first;t<=last;t+=slotStep){
   const day=new Date(t).toLocaleDateString(wcDateLocale(),{weekday:"long",month:"long",day:"numeric",timeZone:wcLocalZone()});
   if(!days.has(day))days.set(day,[]);days.get(day).push(t);
  }
  content.replaceChildren(el("h2","",a.role==="champion"?tr("Champion availability","زمان‌های قهرمان"):tr("Challenger availability","زمان‌های چلنجر")),el("p","",tr("Time zone","منطقهٔ زمانی")+" · "+Intl.DateTimeFormat().resolvedOptions().timeZone),el("p","",tr("Deadline","پایان مهلت")+" · "+slotLabel(a.deadline)),el("p","",tr("Each match reserves 15 minutes before and 75 minutes after the selected start.","هر مسابقه از ۱۵ دقیقه قبل تا ۷۵ دقیقه بعد از ساعت انتخابی رزرو می‌شود.")));
  if(!days.size){content.append(el("p","",tr("No selectable times remain.","زمان قابل انتخابی باقی نمانده است.")));return;}
  const daySelect=el("select","wc-day-select");daySelect.setAttribute("aria-label",tr("Day","روز"));
  for(const d of days.keys()){const opt=el("option","",d);opt.value=d;daySelect.append(opt);}
  const grid=el("div","wc-slot-grid"), summary=el("p");
  const count=()=>summary.textContent=tr("Selected times","زمان‌های انتخابی")+" · "+selected.size+" | "+tr("Common times","زمان‌های مشترک")+" · "+[...selected].filter(t=>opponent.has(t)).length;
  const legend=el("div","wc-slot-legend");
  for(const [cls,label] of [["mine",tr("Your selection","انتخاب شما")],["theirs",tr("Opponent","انتخاب حریف")],["both",tr("Common","زمان مشترک")]]){const item=el("span");item.append(el("i",cls),document.createTextNode(label));legend.append(item);}
  let refreshing=false, submitting=false;
  async function submitTimes(preferred=null){
   if(submitting)return;
   if(!selected.size)throw Error(tr("Select at least one time.","حداقل یک زمان انتخاب کنید."));
   submitting=true;grid.querySelectorAll("button").forEach(b=>b.disabled=true);
   try{const result=await rpc("kf_wc_submit_availability_auto",{p_slots:[...selected].map(t=>new Date(t).toISOString()),p_preferred:preferred===null?null:new Date(preferred).toISOString()});
    if(request!==formRequest)return;
    if(result?.scheduled){picker.close();showScheduledConfirmation(result.starts_at);await refresh(true);return;}
    await refreshOpponent();if(request===formRequest)saved.textContent=tr("Your availability is saved.","زمان‌های شما ثبت شد.");
   }finally{submitting=false;grid.querySelectorAll("button").forEach(b=>b.disabled=false);}
  }
  async function refreshOpponent(){
   if(refreshing||request!==formRequest||uid!==userId()||!picker.open)return;
   refreshing=true;
   try{const data=await rpc("kf_wc_opponent_availability");if(request!==formRequest||uid!==userId()||!picker.open)return;
    if(data?.cycle_id!==cycle)return;
    opponent=new Set((data.opponent_slots||[]).map(Date.parse));showDay();count();
   }finally{refreshing=false;}
  }
  function showDay(){
   grid.replaceChildren();
   for(const t of (days.get(daySelect.value)||[])){
    const slot=el("button","wc-time-slot",new Date(t).toLocaleTimeString(fa()?"fa-IR":"en-GB",{hour:"2-digit",minute:"2-digit",hour12:false}));
    slot.type="button";
    const paint=()=>{slot.classList.toggle("selected",selected.has(t));slot.classList.toggle("opponent",opponent.has(t));slot.classList.toggle("common",selected.has(t)&&opponent.has(t));slot.setAttribute("aria-pressed",String(selected.has(t)));};
    slot.addEventListener("click",async ev=>{ev.preventDefault();if(submitting)return;if(selected.has(t)){selected.delete(t);paint();count();return;}selected.add(t);paint();count();if(opponent.has(t)){try{await submitTimes(t);}catch(err){selected.delete(t);showDay();count();saved.textContent=err.message||String(err);try{await refreshOpponent();}catch{}}}});
    paint();grid.append(slot);
   }
  }
  daySelect.onchange=showDay;showDay();count();
  content.append(el("p","",tr("Selecting a red time immediately confirms the championship. No further approval is required.","با انتخاب یک ساعت قرمز، زمان فینال فوراً قطعی می‌شود و نیازی به تأیید ادمین نیست.")),legend,daySelect,grid,summary,button(tr("Refresh opponent times","به‌روزرسانی زمان‌های حریف"),refreshOpponent),button(tr("Save availability","ثبت زمان‌ها"),()=>submitTimes()));
  const saved=el("p","wc-save-message");saved.setAttribute("role","status");content.append(saved);
  grid.addEventListener("click",()=>{saved.textContent="";});
 } catch(err){if(request===formRequest)content.textContent=err.message||String(err);}
}
const proposals=el("section");
let proposalCycle="";
function showAdminChoices(e){
 if(proposalCycle!==e.id){proposalCycle=e.id;proposals.replaceChildren();}
 const load=button(tr("View proposed times","نمایش زمان‌های پیشنهادی"),async()=>{
  const a=await rpc("kf_wc_admin_availability");
  proposals.replaceChildren();
  if(!a || a.cycle_id!==e.id)return;
  const common=new Set(a.common.map(Date.parse));
  for(const [role,title] of [["champion",tr("Champion","قهرمان")],["challenger",tr("Challenger","چلنجر")]]){
   proposals.append(el("h4","",title));
   const list=el("div","wc-proposals");proposals.append(list);
   if(!a[role].length)list.append(el("span","",tr("No times submitted","زمانی ثبت نشده")));
   for(const t of a[role]){const n=el("span",common.has(Date.parse(t))?"wc-common":"",slotLabel(t));list.append(n);}
  }
  proposals.append(el("h4","",tr("Shared times · automatic scheduling","زمان‌های مشترک · تعیین خودکار")));
  if(!common.size)proposals.append(el("p","",tr("No shared future times yet.","هنوز زمان مشترکی در آینده وجود ندارد.")));
  for(const t of a.common){proposals.append(el("p","wc-common",slotLabel(t)));}
 });
 adminCard.append(load,proposals);
}

function render(){
 const e=event(),live=e?.status==="live",scheduled=e?.status==="scheduled",preFinal=wcPreFinal(e);
 host.classList.toggle("kf-wc-event-home",live||preFinal);
 host.classList.toggle("kf-wc-pre-final",preFinal);
 host.classList.toggle("kf-wc-scheduled",scheduled&&!preFinal);
 // Permanent title holder belongs in Honors, independent of temporary Home events.
 honorsPanel.replaceChildren();honorsPanel.hidden=!state?.holder;
 if(state?.holder){
  honorsPanel.append(el("h2","",tr("WORLD CHAMPIONSHIP","قهرمانی جهان کینگزفال")),image(belt,"wc-belt","Kingsfall championship belt"));
  const holder=el("div","wc-players");holder.append(player(state.holder,tr("WORLD CHAMPION","قهرمان جهان")));
  const since=Date.parse(state.holder_since);
  if(Number.isFinite(since)){
   const days=Math.max(0,Math.floor((serverNow()-since)/86400000));
   const tenure=el("div","wc-held-days");tenure.append(el("strong","",String(days)),el("span","",tr(days===1?"Day as champion":"Days as champion","روز قهرمانی")));holder.append(tenure);
  }
  honorsPanel.append(holder);
  if(!e&&state.last_result?.transfer_method==="admin_transfer")honorsPanel.append(el("p","",tr("Title awarded by administrative decision","انتقال عنوان با تصمیم ادمین")));
  else if(!e&&state.last_result?.disqualified)honorsPanel.append(el("p","wc-dq",tr("Last final: series forfeited by ","فینال اخیر: محرومیت کل سری برای ")+(state.last_result.disqualified.name||"—")));
 }
 panel.replaceChildren();panel.hidden=!e;panel.classList.toggle("wc-compact",!!e&&!scheduled&&!live);
 if(!e){invitation(e);renderAdmin();badges();return;}
 if(!scheduled&&!live){
  const card=el("button","wc-contender-card");card.type="button";card.onclick=()=>{dialog.hidden=false;renderBracket()};
  const copy=el("div","wc-contender-copy");
  copy.append(el("strong","",tr("CHAMPIONSHIP BELT CHALLENGE","تورنمنت مدعیان کمربند")));
  const registering=e.status==="registration";
  copy.append(el("small","",registering?tr("Only the top 50 leaderboard players may register","فقط ۵۰ بازیکن برتر جدول می‌توانند ثبت‌نام کنند"):e.status==="contenders"?tr("Contenders tournament · Best of 3","تورنمنت مدعیان · دو برد از سه بازی"):tr("Challenger selected · Awaiting final schedule","مدعی مشخص شد · در انتظار تعیین زمان فینال")));
  copy.append(el("small","",registering?(e.registered?tr("Registered · Tap to view or cancel","ثبت‌نام شده · مشاهده یا لغو"):e.eligible?tr("Tap to register","برای ثبت‌نام لمس کنید"):tr("Tap to view details","برای مشاهده جزئیات لمس کنید")):tr("Tap to view bracket","برای مشاهده جدول لمس کنید")));
  const meta=el("div","wc-contender-meta");
  if(registering)meta.append(el("strong","wc-registration-clock",registrationClock(e)),el("small","",String(e.registered_count)+" / 50"));else meta.append(el("strong","","›"));
  card.append(image(belt,"",""),copy,meta);panel.append(card);invitation(e);renderAdmin();badges();return;
 }
 invitation(e);

 panel.append(el("div","wc-kicker",live?"CHAMPIONSHIP NIGHT":preFinal?tr("CHAMPIONSHIP STARTING SOON","فینال به‌زودی آغاز می‌شود"):"KINGSFALL MAIN EVENT"),el("h2","",tr("WORLD CHAMPIONSHIP","قهرمانی جهان کینگزفال")),image(belt,"wc-belt","Kingsfall championship belt"));
 const players=el("div","wc-players");players.append(player(e?.champion||state.holder,tr("CHAMPION","قهرمان")));
 if(e?.challenger){players.append(el("strong","wc-vs","VS"),player(e.challenger,tr("CHALLENGER","مدعی")))}if(scheduled&&!preFinal){
 const beltImage=panel.querySelector(".wc-belt"),versus=players.querySelector(".wc-vs");
 if(beltImage&&versus){const center=el("div","wc-center-belt");versus.replaceWith(center);center.append(beltImage,versus);}
 }panel.append(players);
 if(scheduled||live){if(scheduled){const meta=el("div","wc-scheduled-meta");const date=scheduledDateNode(e.starts_at);meta.append(el("span","","BEST OF 5 · 5+0 BLITZ"),date);panel.append(meta);if(preFinal)panel.append(el("p","wc-pre-message",tr("All other games are temporarily suspended.","سایر بازی‌ها موقتاً متوقف هستند.")));const clock=el("div","wc-clock wc-start-clock");for(const label of ["DAYS","HOURS","MIN","SEC"]){const d=el("div");d.append(el("strong","","00"),el("small","",label));clock.append(d)}panel.append(clock);countdown()}else{panel.append(el("p","","BEST OF 5 · 5+0 BLITZ"));panel.append(el("p","",tr("All other matches are temporarily suspended.","سایر مسابقات موقتاً متوقف هستند.")),el("strong","",tr("Tonight, only one King will reign.","امشب فقط یک پادشاه فرمانروایی خواهد کرد.")))}}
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

 if(live&&typeof window.kfWcWatchOpen==="function"){const watch=button(tr("Watch championship live","تماشای زنده قهرمانی"),()=>window.kfWcWatchOpen());watch.classList.add("wc-watch-main");panel.append(watch);}
 if(e)panel.append(button(tr("Championship bracket","جدول قهرمانی"),()=>{dialog.hidden=false;renderBracket()}));
 renderAdmin();badges();
}
function score(s,id){return (s.games||[]).reduce((sum,g)=>sum+(g.result==="draw"?.5:g.result==="white"&&g.white===id||g.result==="black"&&g.black===id?1:0),0)}
function renderBracket(){const e=event();dialog.replaceChildren();const shell=el("div","wc-shell"),head=el("div","wc-head");head.append(el("h2","",["registration","contenders"].includes(e?.status)?tr("Belt challenge","تورنمنت مدعیان کمربند"):tr("Championship","قهرمانی")),button("×",()=>{dialog.hidden=true}));shell.append(head);dialog.append(shell);if(!e){shell.append(el("p","",tr("No active event","رویداد فعالی وجود ندارد")));return}if(e.status==="registration"){
 const details=el("div","wc-reg-details");
 details.append(el("p","",tr("Only the top 50 leaderboard players may register for the championship belt challenge.","فقط ۵۰ بازیکن برتر جدول می‌توانند در تورنمنت مدعیان کمربند ثبت‌نام کنند.")),el("p","",tr("Best of 3 · 5+0 Blitz","دو برد از سه بازی · شطرنج ۵ دقیقه‌ای")),el("p","",tr("Registered players","بازیکنان ثبت‌نام‌شده")+" · "+String(e.registered_count)+" / 50"),el("p","",tr("Registration closes in","زمان باقی‌مانده ثبت‌نام")),el("strong","wc-registration-clock",registrationClock(e)));
 if(e.eligible){const register=button(e.registered?tr("Cancel registration","لغو ثبت‌نام"):tr("Register","ثبت‌نام"),async()=>{await rpc("kf_wc_register",{p_join:!e.registered});await refresh(true)},registrationRemaining(e)===0);register.classList.add("wc-register-button");details.append(register)}
 else details.append(el("p","",userId()?tr("Your account is not eligible for this event.","حساب شما شرایط ثبت‌نام در این تورنمنت را ندارد."):tr("Sign in to check your eligibility.","برای بررسی شرایط ثبت‌نام وارد حساب شوید.")));
 shell.append(details);return;
 }
 renderKnockout(shell,e);
}
function renderKnockout(shell,e){
 const series=(e.series||[]).filter(s=>s.stage==="contender").sort((a,b)=>a.round-b.round||a.match-b.match);
 const title=(e.series||[]).find(s=>s.stage==="title");
 if(!series.length&&!title){shell.append(el("p","",tr("Awaiting tournament start","در انتظار آغاز تورنمنت")));return;}
 shell.classList.add("wc-bracket-shell");
 const subtitle=el("div","wc-bracket-sub");subtitle.append(el("span","",tr("KNOCKOUT · BEST OF 3","حذفی · بهترین از سه بازی")),el("span","",tr("Swipe to explore rounds →","برای دیدن دورها به طرفین بکشید")));shell.append(subtitle);
 const viewport=el("div","wc-bracket-viewport"),stage=el("div","wc-bracket-stage");viewport.append(stage);shell.append(viewport);
 const groups=new Map();
 for(const m of series){if(!groups.has(m.round))groups.set(m.round,[]);groups.get(m.round).push(m);}
 const first=groups.get(1)||[], entrants=first.reduce((n,m)=>n+(m.a?1:0)+(m.b?1:0),0);
 let count=entrants, total=0;while(count>1&&total<10){count=Math.ceil(count/2);total++;}
 total=Math.max(total,...groups.keys(),0);
 const maxCards=Math.max(1,...Array.from(groups.values(),v=>v.length));
 stage.style.setProperty("--wc-track-height",Math.max(240,maxCards*142)+"px");
 const map=new Map();
 const makeColumn=(label,sub)=>{const col=el("section","wc-bracket-round"),heading=el("header","wc-bracket-heading"),track=el("div","wc-bracket-track");heading.append(el("strong","",label),el("small","",sub));col.append(heading,track);stage.append(col);return track;};
 function matchCard(m){
  const card=el("article","wc-bracket-match"+([m.a?.id,m.b?.id].includes(userId())&&userId()?" wc-own-match":""));
  const top=el("div","wc-match-top");let status=m.status==="completed"?tr(m.b?"FINISHED":"BYE · ADVANCED",m.b?"پایان‌یافته":"صعود بدون بازی"):m.awaiting_audit||m.status==="tie_pending"?tr("REVIEW","در حال بررسی"):m.status==="active"?tr("LIVE","زنده"):m.status==="ready"?tr("READY","آماده"):tr("WAITING","در انتظار");
  top.append(el("small","","#"+m.match),el("small","wc-match-state"+(m.status==="active"?" wc-state-live":m.status==="completed"?" wc-state-done":""),status));card.append(top);
  for(const p of [m.a,m.b]){
   const winner=!!p&&m.winner===p.id, row=el("div","wc-bracket-player"+(winner?" wc-bracket-winner":"")+(p&&m.disqualified_player===p.id?" wc-bracket-dq":""));
   if(p)row.append(image(safeAvatar(p),"wc-bracket-avatar",""));else row.append(el("span","wc-bracket-empty","—"));
   const name=el("span","wc-bracket-name",p?.name||"BYE");name.title=p?.name||"BYE";row.append(name,el("strong","wc-bracket-points",p?String(score(m,p.id)):"—"));if(winner)row.append(el("span","wc-bracket-check","✓"));card.append(row);
  }
  if(m.disqualified_player)card.append(el("small","wc-dq",tr("Disqualified · cheating","محرومیت به دلیل تقلب")));
  if(m.b&&[m.a?.id,m.b?.id].includes(userId())&&!m.awaiting_audit&&(m.stage==="title"?m.status==="active":["ready","active"].includes(m.status))){
   const play=button(tr("Play match","ورود به بازی"),async()=>{const gid=await rpc("kf_wc_join_series",{p_series:m.id});dialog.hidden=true;currentGameIsRoulette=false;if(m.stage==="title")await kfEnterTitleGame(gid);else await loadOnlineGame(gid,false)});play.classList.add("wc-bracket-play");card.append(play);
  }
  map.set(m.id,{m,card});return card;
 }
 for(let r=1;r<=total;r++){
  const label=r===total?tr("CONTENDERS FINAL","فینال مدعیان"):r===total-1?tr("SEMIFINAL","نیمه‌نهایی"):tr("ROUND "+r,"دور "+r);
  const matches=groups.get(r)||[],track=makeColumn(label,tr("BEST OF 3","بهترین از سه بازی"));
  if(matches.length)for(const m of matches)track.append(matchCard(m));else{const pending=el("div","wc-bracket-pending");pending.append(el("strong","","◇"),el("small","",tr("Pairings pending","در انتظار مشخص شدن حریفان")));track.append(pending);}
 }
 const winnerTrack=makeColumn(tr("CHALLENGER","مدعی کمربند"),tr("TITLE SHOT","فرصت مبارزه برای کمربند"));
 const trophy=el("div","wc-bracket-prize");trophy.append(image(belt,"",""),el("strong","",e.challenger?.name||tr("To be decided","هنوز مشخص نشده")));if(e.challenger)trophy.append(image(safeAvatar(e.challenger),"wc-bracket-avatar",""));winnerTrack.append(trophy);
 if(title){const track=makeColumn(tr("WORLD TITLE","قهرمانی جهان"),tr("BEST OF 5","بهترین از پنج بازی"));track.append(matchCard(title));}
 const lines=document.createElementNS("http://www.w3.org/2000/svg","svg");lines.setAttribute("class","wc-bracket-lines");lines.setAttribute("aria-hidden","true");stage.prepend(lines);
 function drawLinks(){
  if(!stage.isConnected)return;lines.replaceChildren();const base=stage.getBoundingClientRect();lines.setAttribute("viewBox","0 0 "+stage.offsetWidth+" "+stage.offsetHeight);
  for(const {m,card} of map.values()){
   if(m.stage!=="contender"||!m.winner)continue;
   const dest=[...map.values()].find(x=>x.m.stage==="contender"&&x.m.round===m.round+1&&[x.m.a?.id,x.m.b?.id].includes(m.winner));
   const target=dest?.card||(m.round===total&&e.challenger?.id===m.winner?trophy:null);if(!target)continue;
   const x=card.getBoundingClientRect(),y=target.getBoundingClientRect(),x1=x.right-base.left,x2=y.left-base.left,y1=x.top+x.height/2-base.top,y2=y.top+y.height/2-base.top,mid=(x1+x2)/2;
   const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d","M "+x1+" "+y1+" H "+mid+" V "+y2+" H "+x2);lines.append(p);
  }
 }
 requestAnimationFrame(drawLinks);
 const previous=dialog.dataset.bracketScroll;if(previous){try{const pos=JSON.parse(previous);viewport.scrollLeft=pos[0];viewport.scrollTop=pos[1];}catch{}}
 viewport.addEventListener("scroll",()=>{dialog.dataset.bracketScroll=JSON.stringify([viewport.scrollLeft,viewport.scrollTop]);},{passive:true});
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
 if(e?.status==="registration")adminCard.append(el("p","","Registration closes automatically: "+slotLabel(e.registration_closes_at)));
 if(e&&["challenger_ready","scheduled"].includes(e.status)){
 showAdminChoices(e);
 const transfer=button(tr("Transfer belt without a match","انتقال کمربند بدون مسابقه"),async()=>{
  const reason=prompt(tr("Reason for transferring the belt to the official challenger (required):","دلیل انتقال کمربند به چلنجر رسمی (الزامی):"));
  if(!reason?.trim())return;
  if(reason.trim().length>500)throw Error(tr("Reason must be at most 500 characters.","دلیل حداکثر ۵۰۰ کاراکتر باشد."));
  if(!confirm(tr("Transfer the championship belt to ","کمربند قهرمانی منتقل شود به ")+(e.challenger?.name||"—")+tr("? No match will be played and the current event will end.","؟ مسابقه برگزار نمی‌شود و رویداد پایان می‌یابد.")))return;
  await rpc("kf_wc_transfer_belt",{p_cycle:e.id,p_reason:reason.trim()});await refresh(true);
 });
 transfer.style.cssText="background:#742c2c;color:#fff;border:1px solid #d5b674;";
 adminCard.append(transfer);
 }
 if(e&&["registration","challenger_ready","scheduled"].includes(e.status))adminCard.append(button("Cancel event",async()=>{if(!confirm("Cancel championship event?"))return;await rpc("kf_wc_cancel");await refresh(true)}));
 renderAuditPanel();
}
function badges(){const id=state?.holder?.id;document.querySelectorAll(".wc-badge").forEach(n=>{if(n.dataset.holder!==id)n.remove()});if(!id)return;document.querySelectorAll("[data-wc-player]").forEach(n=>{if(n.dataset.wcPlayer===id&&!n.querySelector(".wc-badge")){const badge=image(belt,"wc-badge","World Champion");badge.dataset.holder=id;n.append(badge)}else if(n.dataset.wcPlayer!==id)n.querySelector(".wc-badge")?.remove()})}
window.kfWcRefresh=()=>refresh(true);window.kfWcBadgeRefresh=badges;
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh(true)});
sb.auth.onAuthStateChange(()=>{setTimeout(()=>refresh(true),0)});
window.addEventListener("online",()=>refresh(true));
window.addEventListener("pageshow",()=>refresh(true));
timer=setInterval(()=>{if(document.hidden)return;countdown();if(!onlineGameId||onlineGame?.status!=="active"||event()?.status==="live"||event()?.status==="contenders"||titleParticipant())refresh();if(owner()&&adminCard.open&&["contenders","live"].includes(event()?.status)&&Date.now()-auditLast>=5000)loadAudits();},1000);
refresh(true);
})();