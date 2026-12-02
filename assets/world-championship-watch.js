/* Read-only title viewer; independent of the player's board and clock. */
(function(){
"use strict";
let root,board,topName,bottomName,topClock,bottomClock,score,caption,connection,flipBtn;
let data=null,position=null,channel=null,poll=null,clock=null,generation=0,pending=false,refreshAgain=false,flipped=false,connected=false,lastRpc=0,offset=0;
const t=(en,fa)=>window.kfGetLanguage?.()==="fa"||document.documentElement.lang==="fa"?fa:en;
const node=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=txt;return x;};
const makeButton=(txt,fn)=>{const b=node("button","wc-btn",txt);b.type="button";b.onclick=fn;return b;};
function mount(){
 if(root)return;
 const css=node("style");css.textContent=`
 #kfWcWatch[hidden]{display:none!important}
 #kfWcWatch{position:fixed;inset:0;z-index:12010;display:grid;place-items:center;background:#424a54e8;padding:10px;color:#f6ead3;overflow:auto}
 #kfWcWatch .wc-watch-shell{box-sizing:border-box;width:min(100%,520px);max-height:100%;overflow:auto;background:linear-gradient(145deg,#535b65,#343b44);border:1px solid #d5b674;border-radius:14px;padding:12px}
 #kfWcWatch .wc-watch-head,#kfWcWatch .wc-watch-player{display:flex;align-items:center;justify-content:space-between;gap:8px}
 #kfWcWatch .wc-watch-head h2{color:#f4d28c;font-size:18px;margin:0}
 #kfWcWatch .wc-watch-score{text-align:center;background:#454e59;border:1px solid #d5b674;border-radius:8px;padding:10px;margin:8px 0;font-weight:bold;overflow-wrap:anywhere}
 #kfWcWatch .wc-watch-player{padding:8px 0;font-weight:bold;overflow-wrap:anywhere}
 #kfWcWatch .wc-watch-clock{flex:none;padding:6px 12px;border-radius:6px;background:#454e59;border:1px solid #9a8b70;font-size:20px;font-variant-numeric:tabular-nums;direction:ltr}
 #kfWcWatch .wc-watch-clock.running{background:#dec48a;color:#343b44;border-color:#ffe0a2}
 #kfWcWatch .wc-watch-board{box-sizing:border-box;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(8,minmax(0,1fr));width:100%;height:auto;aspect-ratio:1 / 1;min-width:0;min-height:0;gap:0;direction:ltr;border:3px solid #404650;border-radius:5px;overflow:hidden}
 #kfWcWatch .wc-watch-cell{box-sizing:border-box;position:relative;display:block;width:100%;height:100%;min-width:0;min-height:0;margin:0;padding:0;overflow:hidden;pointer-events:none}
 #kfWcWatch .wc-watch-cell.light{background:linear-gradient(135deg,#dec48a,#cfaf70)}
 #kfWcWatch .wc-watch-cell.dark{background:linear-gradient(135deg,#68717d,#58616d)}
 #kfWcWatch .wc-watch-cell>svg.piece{position:absolute;inset:3%;width:94%;height:94%;max-width:94%;max-height:94%;min-width:0;min-height:0;display:block;margin:0;object-fit:contain;pointer-events:none}
 #kfWcWatch .wc-watch-cell small{position:absolute;z-index:1;margin:0;padding:0;font-size:clamp(7px,2vw,9px);line-height:1;font-weight:bold;color:#343b44;pointer-events:none}
 #kfWcWatch .wc-watch-cell.dark small{color:#f5dc9a}
 #kfWcWatch .wc-watch-caption{text-align:center;margin:8px 0;color:#ffe0a2;font-weight:bold}
 #kfWcWatch .wc-watch-status{font-size:11px;color:#d0d4da;text-align:center}
 `;document.head.append(css);
 root=node("div");root.id="kfWcWatch";root.hidden=true;root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label","Watch championship live");
 const shell=node("section","wc-watch-shell"),head=node("div","wc-watch-head");head.append(node("h2","",t("WORLD CHAMPIONSHIP","قهرمانی جهان")),makeButton("×",close));score=node("div","wc-watch-score");caption=node("div","wc-watch-caption");
 const top=node("div","wc-watch-player");topName=node("span");topClock=node("strong","wc-watch-clock","—");top.append(topName,topClock);
 board=node("div","wc-watch-board");board.setAttribute("role","img");board.setAttribute("aria-label","Read-only chess position");
 const bottom=node("div","wc-watch-player");bottomName=node("span");bottomClock=node("strong","wc-watch-clock","—");bottom.append(bottomName,bottomClock);
 const controls=node("div","wc-watch-head");flipBtn=makeButton(t("Flip board","چرخاندن تخته"),()=>{flipped=!flipped;paintBoard()});connection=node("span","wc-watch-status");controls.append(flipBtn,connection);
 shell.append(head,score,caption,top,board,bottom,controls);root.append(shell);document.body.append(root);
}
function decode(fen){
 const rows=String(fen||"").split(" ")[0].split("/");if(rows.length!==8)return null;const result=[];
 for(const row of rows){let cells=[];for(const ch of row){if(/^[1-8]$/.test(ch))cells.push(...Array(Number(ch)).fill(null));else if(/^[prnbqkPRNBQK]$/.test(ch))cells.push({type:ch.toLowerCase(),color:ch===ch.toUpperCase()?"w":"b"});else return null;}if(cells.length!==8)return null;result.push(cells);}return result;
}
function paintBoard(){
 const b=position,rows=decode(b?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");if(!rows)return;
 const fragment=document.createDocumentFragment();
 for(let i=0;i<64;i++){const rr=Math.floor(i/8),cc=i%8,r=flipped?7-rr:rr,c=flipped?7-cc:cc,p=rows[r][c],cell=node("div","wc-watch-cell "+((r+c)%2?"dark":"light"));if(p)cell.innerHTML=svg(p,"classic","standard");if(cc===0){const n=node("small","",String(8-r));n.style.cssText="top:2px;left:2px";cell.append(n)}if(rr===7){const n=node("small","","abcdefgh"[c]);n.style.cssText="bottom:2px;right:2px";cell.append(n)}fragment.append(cell);}
 board.replaceChildren(fragment);topName.textContent=(flipped?b?.white_name:b?.black_name)||"—";bottomName.textContent=(flipped?b?.black_name:b?.white_name)||"—";paintClock();
}
function format(s){if(!Number.isFinite(s))return "—";s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function paintClock(){
 const b=position;if(!b){topClock.textContent=bottomClock.textContent="—";topClock.classList.remove("running");bottomClock.classList.remove("running");return;}
 let w=Number(b.white_time),k=Number(b.black_time);const active=b.status==="active",anchor=Date.parse(b.anchor);
 if(active&&Number.isFinite(anchor)){const elapsed=Math.max(0,(Date.now()+offset-anchor)/1000);if(b.turn==="w")w-=elapsed;else k-=elapsed;}
 topClock.textContent=format(flipped?w:k);bottomClock.textContent=format(flipped?k:w);topClock.classList.toggle("running",active&&b.turn===(flipped?"w":"b"));bottomClock.classList.toggle("running",active&&b.turn===(flipped?"b":"w"));
 if(data?.series_status==="ready"&&data.ready_at){const n=Math.max(0,Math.ceil((Date.parse(data.ready_at)-Date.now()-offset)/1000));caption.textContent=n?t("Next game in ","بازی بعدی تا ")+format(n):t("Starting next game…","در حال آغاز بازی بعدی…");}
}
function paintMeta(){
 if(!data){score.textContent="—";caption.textContent=t("Waiting for championship","در انتظار مسابقه قهرمانی");return;}
 score.textContent=(data.champion?.name||"—")+"  "+data.champion_score+" – "+data.challenger_score+"  "+(data.challenger?.name||"—");
 caption.textContent=data.series_status==="completed"?t("Champion: ","قهرمان: ")+(data.winner?.name||"—"):data.series_status==="tie_pending"?t("Awaiting official review","در انتظار بررسی رسمی"):data.game_number?t("Game ","بازی ")+data.game_number+" / 5":t("Waiting for first game","در انتظار بازی اول");
}
async function refresh(force=false){
 if(!root||root.hidden)return;
 if(pending){if(force)refreshAgain=true;return;}
 const nearBreak=data?.series_status==="ready"&&Date.parse(data.ready_at)-Date.now()-offset<10000;
 const delay=nearBreak?1000:!position||position.status!=="active"||data?.series_status==="ready"?3000:connected?15000:3000;
 if(!force&&Date.now()-lastRpc<delay)return;
 pending=true;lastRpc=Date.now();const g=generation,start=Date.now();try{const r=await sb.rpc("kf_wc_watch");if(g!==generation)return;if(r.error)throw r.error;const next=r.data;if(!next){data=null;position=null;paintMeta();paintBoard();return;}const dt=Date.parse(next.server_now);if(Number.isFinite(dt))offset=dt-(start+Date.now())/2;
 const incoming=next.board;data=next;
 if(!incoming||!position||incoming.id!==position.id||Date.parse(incoming.updated_at)>=Date.parse(position.updated_at)){position=incoming;paintBoard();}
 paintMeta();paintClock();connection.textContent=connected?t("LIVE · Broadcast","زنده · Broadcast"):t("Live · fallback","زنده · اتصال جایگزین");
 }catch(e){if(g===generation)connection.textContent=t("Reconnecting…","در حال اتصال مجدد…");}finally{if(g===generation){pending=false;if(refreshAgain){refreshAgain=false;refresh(true);}}}
}
function receive(message){
 if(root.hidden)return;const b=message?.payload;if(!b||!b.id||!decode(b.fen))return;
 if(!position||b.id!==position.id||b.status!=="active"){refresh(true);return;}
 if(Date.parse(b.updated_at)<Date.parse(position.updated_at))return;
 position=b;paintBoard();
}
async function open(){
 mount();if(!root.hidden)return;generation++;const g=generation;root.hidden=false;data=null;position=null;pending=false;refreshAgain=false;connected=false;lastRpc=0;flipped=false;paintMeta();paintBoard();connection.textContent=t("Connecting…","در حال اتصال…");refresh(true);
 poll=setInterval(()=>{if(!document.hidden)refresh()},1000);clock=setInterval(paintClock,150);
 try{const session=await sb.auth.getSession();if(g!==generation)return;const token=session.data?.session?.access_token;if(token)await sb.realtime.setAuth(token);if(g!==generation)return;
 channel=sb.channel("kf-wc-spectator-v1",{config:{private:true}}).on("broadcast",{event:"board"},receive).subscribe(status=>{if(g!==generation)return;connected=status==="SUBSCRIBED";refresh(true);});
 }catch(e){connected=false;}
}
function close(){generation++;if(root)root.hidden=true;clearInterval(poll);clearInterval(clock);poll=clock=null;pending=false;refreshAgain=false;connected=false;if(channel){const old=channel;channel=null;sb.removeChannel(old)}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&root&&!root.hidden)refresh(true)});
window.kfWcWatchOpen=open;window.kfWcWatchClose=close;
})();