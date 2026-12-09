"use strict";
$("navVip").onclick = function(){ showPage("vip"); window.scrollTo(0,0); };

/* ===== THEME STUDIO (preview free, apply with verified monthly access) ===== */
var vipBoardThemes = [
  {id:"default",name:"Classic",light:"#f0dfc6",dark:"#7a5745"},
  {id:"emerald",name:"Emerald",light:"#d9edcc",dark:"#34836c"},
  {id:"amethyst",name:"Amethyst",light:"#eae0fa",dark:"#77519f"},
  {id:"midnight",name:"Midnight",light:"#adc1d9",dark:"#243d60"},
  {id:"rose",name:"Rose Gold",light:"#f4dacb",dark:"#af6e78"},
  {id:"sapphire",name:"Sapphire",light:"#dce8ff",dark:"#3f5fa8"},
  {id:"bluepomegranate",name:"Gray & Gold",light:"#dec48a",dark:"#68717d"},
  {id:"skylemon",name:"Sky Blue & Lemon",light:"#71cdf5",dark:"#f5e84b"},
  {id:"forest",name:"Forest",light:"#dce8d1",dark:"#4a6b3f"},
  {id:"lava",name:"Lava",light:"#f2d0c2",dark:"#8b3a2f"},
  {id:"ivory",name:"Ivory",light:"#f6f1e3",dark:"#8a7a63"},
  {id:"sunset",name:"Sunset",light:"#ffd9c8",dark:"#c96a4a"}
];
var vipPieceStyles = [
  {id:"classic",name:"Classic"},
  {id:"outline",name:"Outline"},
  {id:"dualclassic",name:"Royal Heritage"},
  {id:"rosevector",name:"Velvet Rose"},
  {id:"storybook",name:"Storybook 2D"},
  {id:"crownroyal",name:"Crown Royal"}
];
var vipPieceColors = [
  {id:"standard",name:"Classic",white:"#fffdf7",black:"#20100d"},
  {id:"royal",name:"Royal Gold",white:"#fff0b2",black:"#9b6825"},
  {id:"neon",name:"Neon",white:"#d7ffff",black:"#421349"},
  {id:"obsidian",name:"Obsidian",white:"#e6eef5",black:"#172333"},
  {id:"silver",name:"Silver",white:"#f5f7fa",black:"#6e7b8a"},
  {id:"crimson",name:"Crimson",white:"#ffe7e7",black:"#7a1f2b"},
  {id:"bluepomegranate",name:"Gray & Gold",white:"#ffda78",black:"#434a54"},
  {id:"skylemon",name:"Sky Blue & Lemon",white:"#71cdf5",black:"#f5e84b"},
  {id:"jade",name:"Jade",white:"#eafff2",black:"#1f6b57"},
  {id:"frost",name:"Frost",white:"#eefbff",black:"#4f6d7a"}
];
var vipSelectedBoard = "default", vipSelectedPiece = "crownroyal",vipSelectedColor="standard";
function vipGetSaved(key,allowed,fallback){
  try {var val=localStorage.getItem(key);return allowed.some(function(a){return a.id===val;})?val:fallback;}catch(e){return fallback;}
}
function vipColors(colorId,white){
  var id=colorId||window.kfVipPieceColor||"standard";
  var palette={
    standard:{white:["#fffdf7","#2a1810"],black:["#20100d","#f0d8a8"]},
    royal:{white:["#fff0b2","#80531b"],black:["#9b6825","#f6d889"]},
    neon:{white:["#d7ffff","#20f5e2"],black:["#421349","#ff66da"]},
    obsidian:{white:["#e6eef5","#526779"],black:["#172333","#aec5d6"]},
    silver:{white:["#f5f7fa","#7d8794"],black:["#6e7b8a","#d8dee6"]},
    crimson:{white:["#ffe7e7","#9a4450"],black:["#7a1f2b","#f0b7bf"]},
    bluepomegranate:{white:["#ffda78","#614719"],black:["#434a54","#e0e5eb"]},
    skylemon:{white:["#71cdf5","#165c8c"],black:["#f5e84b","#887700"]},
    jade:{white:["#eafff2","#4d8e73"],black:["#1f6b57","#b8ecd7"]},
    frost:{white:["#eefbff","#7aa2b5"],black:["#4f6d7a","#d7eef7"]}
  };
  return (palette[id]||palette.standard)[white?"white":"black"];
}
function vipApplyAppearance(board,piece,color){
  board=vipBoardThemes.some(function(t){return t.id===board;})?board:"default";
  piece=vipPieceStyles.some(function(t){return t.id===piece;})?piece:"crownroyal";
  color=vipPieceColors.some(function(t){return t.id===color;})?color:"standard";
  vipBoardThemes.forEach(function(t){document.body.classList.remove("vip-board-"+t.id);});
  if(board!=="default")document.body.classList.add("vip-board-"+board);
  window.kfVipPieceStyle=piece;
  window.kfVipPieceColor=color;
  if(typeof _svgCache!=="undefined")_svgCache={};
  if(typeof game!=="undefined"&&game&&typeof draw==="function")draw();
}
function vipRenderStudio(){
  var boards=$("vipBoardChoices"),pieces=$("vipPieceChoices"),colors=$("vipColorChoices"),preview=$("vipPreviewBoard");
  if(!boards||!pieces||!colors||!preview)return;
  boards.innerHTML="";
  vipBoardThemes.forEach(function(t){
    var b=document.createElement("button");b.type="button";b.className="vip-choice"+(t.id===vipSelectedBoard?" selected":"");
    b.setAttribute("aria-pressed",String(t.id===vipSelectedBoard));
    b.innerHTML='<span class="vip-swatch" style="--swatch-light:'+t.light+';--swatch-dark:'+t.dark+'"></span><strong>'+t.name+'</strong>';
    b.onclick=function(){vipSelectedBoard=t.id;vipRenderStudio();};boards.appendChild(b);
  });
  pieces.innerHTML="";
  vipPieceStyles.forEach(function(t){
    var b=document.createElement("button");b.type="button";b.className="vip-choice"+(t.id===vipSelectedPiece?" selected":"");
    b.setAttribute("aria-pressed",String(t.id===vipSelectedPiece));
    b.innerHTML='<span class="vip-piece-sample">'+svg({color:"w",type:"n"},t.id,vipSelectedColor)+svg({color:"b",type:"k"},t.id,vipSelectedColor)+'</span><strong>'+t.name+'</strong>';
    b.onclick=function(){vipSelectedPiece=t.id;vipRenderStudio();};pieces.appendChild(b);
  });
  colors.innerHTML="";
  vipPieceColors.forEach(function(t){
    var b=document.createElement("button");b.type="button";b.className="vip-choice"+(t.id===vipSelectedColor?" selected":"");
    b.setAttribute("aria-pressed",String(t.id===vipSelectedColor));
    b.innerHTML='<span class="vip-piece-sample">'+svg({color:"w",type:"q"},vipSelectedPiece,t.id)+svg({color:"b",type:"q"},vipSelectedPiece,t.id)+'</span><strong>'+t.name+'</strong>';
    b.onclick=function(){vipSelectedColor=t.id;vipRenderStudio();};colors.appendChild(b);
  });
  var chosen=vipBoardThemes.find(function(t){return t.id===vipSelectedBoard;})||vipBoardThemes[0];
  preview.innerHTML="";
  var samples=["br","bn","bb","bq","bp",null,"wp","wk","wr","wn",null,"wp",null,"wb","wq","wr"];
  for(var i=0;i<16;i++){
    var cell=document.createElement("div");cell.className="vip-preview-square";
    cell.style.background=(((Math.floor(i/4)+i%4)%2)===0?chosen.light:chosen.dark);
    if(samples[i])cell.innerHTML=svg({color:samples[i][0],type:samples[i][1]},vipSelectedPiece,vipSelectedColor);
    preview.appendChild(cell);
  }
}
function vipInit(){
  vipSelectedBoard=vipGetSaved("kf_vip_board",vipBoardThemes,"default");
  var oldPiece="";
  try{oldPiece=localStorage.getItem("kf_vip_piece")||"";}catch(e){}
  vipSelectedPiece=vipPieceStyles.some(function(t){return t.id===oldPiece;})?oldPiece:"crownroyal";
  var priorColor=(oldPiece==="royal"||oldPiece==="neon")?oldPiece:"standard";
  vipSelectedColor=vipGetSaved("kf_vip_piece_color",vipPieceColors,priorColor);
  vipApplyAppearance('default','crownroyal','standard');
  vipRenderStudio();
}

let leagueModule;
function loadLeagueModule(){
  if(leagueModule) return;
  leagueModule=document.createElement("script");
  leagueModule.src="assets/league.js?v=second-chance-slots-20261203";
  leagueModule.onerror=()=>{leagueModule.remove();leagueModule=null;};
  document.head.appendChild(leagueModule);
}
window.addEventListener("load",loadLeagueModule,{once:true});
if(document.readyState==="complete")loadLeagueModule();
const leagueHomeButton = $("leagueBtn");
const leagueHomePanel = $("vipPanelLeague");
const leagueDialog = $("leagueDialog");
function setLeagueOpen(open){
  if(open && !leagueDialog.open){
    leagueHomePanel.hidden = false;
    leagueDialog.showModal();
    leagueHomeButton.setAttribute("aria-expanded", "true");
  } else if(!open && leagueDialog.open){
    leagueDialog.close();
  }
}
leagueDialog.addEventListener("close", function(){
  if(leagueDialog.open) return;
  leagueHomePanel.hidden = true;
  leagueHomeButton.setAttribute("aria-expanded", "false");
});
$("leagueClose").onclick = function(){ setLeagueOpen(false); };
leagueHomeButton.onclick = function(){
  loadLeagueModule();
  setLeagueOpen(true);
};
const closeLeagueWhenAway = new MutationObserver(function(){
  if (!$("pageHome").classList.contains("active") || document.body.classList.contains("game-focus")) setLeagueOpen(false);
});
closeLeagueWhenAway.observe($("pageHome"), {attributes:true, attributeFilter:["class"]});
closeLeagueWhenAway.observe(document.body, {attributes:true, attributeFilter:["class"]});

$("vipBack").onclick=function(){showPage("honors");};
var vipPurchaseBusy=false, vipPendingPurchase=null;
function vipPaintSubscription(data){
  var status=$("vipSubscriptionStatus");
  if(!status)return;
  status.textContent=data?.active
    ? (data.remaining_ms===null
      ? vipText("Your themes subscription is active.","اشتراک تم‌های شما فعال است.")
      : vipText("Themes subscription: "+Math.max(1,Math.ceil(data.remaining_ms/86400000))+" days remaining.","اشتراک تم‌ها: "+Math.max(1,Math.ceil(data.remaining_ms/86400000))+" روز باقی مانده"))
    : vipText("Unlock all themes for one month · 5 Tokens","فعال‌سازی تمام تم‌ها برای یک ماه · ۵ توکن");
}
function vipSaveAppearance(choice){
  vipApplyAppearance(choice.board,choice.piece,choice.color);
  try{
    localStorage.setItem("kf_vip_board",choice.board);
    localStorage.setItem("kf_vip_piece",choice.piece);
    localStorage.setItem("kf_vip_piece_color",choice.color);
  }catch(e){}
  toast(vipText("Your style has been updated.","تم و ظاهر مهره‌ها ذخیره شد."),"info");
}
function vipSetPurchaseBusy(busy){
  vipPurchaseBusy=busy;
  $("vipApply").disabled=busy;
  $("vipThemePay").disabled=busy;
  $("vipThemeCancel").disabled=busy;
}
function vipOpenPurchase(data,choice,userId){
  vipPendingPurchase={choice:choice,userId:userId,request:crypto.randomUUID()};
  $("vipThemeTitle").textContent=vipText("Unlock all themes","فعال‌سازی تمام تم‌ها");
  $("vipThemeMessage").textContent=vipText("To apply your style, pay 5 Tokens for one month of access to all themes, piece shapes and colors.","برای تأیید تم انتخابی، باید ۵ توکن برای اشتراک یک‌ماهه تمام تم‌ها، شکل و رنگ مهره‌ها پرداخت کنید.");
  $("vipThemeBalance").textContent=vipText("Your balance: "+data.balance+" Tokens","موجودی شما: "+data.balance+" توکن");
  $("vipThemeError").textContent="";
  $("vipThemePay").textContent=vipText("Pay 5 Tokens","پرداخت ۵ توکن");
  $("vipThemeCancel").textContent=vipText("Cancel","انصراف");
  if(!$("vipThemeDialog").open)$("vipThemeDialog").showModal();
}
$("vipApply").onclick=async function(){
  if(vipPurchaseBusy)return;
  var user=currentUser;
  if(!user||user.is_anonymous){
    toast(vipText("Sign in to unlock all themes for one month for 5 Tokens.","برای خرید اشتراک یک‌ماهه تم‌ها با ۵ توکن وارد حساب شوید."),"info");
    openAuth("signin");return;
  }
  var choice={board:vipSelectedBoard,piece:vipSelectedPiece,color:vipSelectedColor};
  vipSetPurchaseBusy(true);
  try{
    var r=await sb.rpc("kf_monthly_vip",{activate:false});
    if(currentUser?.id!==user.id||!$("pageVip").classList.contains("active"))return;
    if(r.error||typeof r.data?.active!=="boolean")throw r.error||Error();
    vipPaintSubscription(r.data);
    if(r.data.active){vipSaveAppearance(choice);return;}
    vipOpenPurchase(r.data,choice,user.id);
  }catch(e){toast(vipText("Could not verify your subscription. Please try again.","بررسی اشتراک ممکن نشد. دوباره تلاش کنید."),"error");}
  finally{vipSetPurchaseBusy(false);}
};
$("vipThemePay").onclick=async function(){
  var pending=vipPendingPurchase;
  if(vipPurchaseBusy||!pending||currentUser?.id!==pending.userId)return;
  vipSetPurchaseBusy(true);
  $("vipThemeError").textContent="";
  try{
    var r=await sb.rpc("kf_buy_monthly_themes",{p_request:pending.request});
    if(currentUser?.id!==pending.userId||vipPendingPurchase!==pending)return;
    if(r.error)throw r.error;
    if(r.data?.active!==true)throw Error("Subscription not active");
    vipPaintSubscription(r.data);
    window.kfUpdateTokenBalance?.(pending.userId,r.data.balance);
    $("vipThemeDialog").close();
    vipSaveAppearance(pending.choice);
    vipScheduleExpiry(r.data,pending.userId);
  }catch(e){
    $("vipThemeError").textContent=/insufficient tokens/i.test(e?.message||"")
      ? vipText("Not enough Tokens. Buy Tokens and try again.","توکن کافی ندارید. توکن بخرید و دوباره تلاش کنید.")
      : vipText("Could not confirm payment. Please retry.","تأیید پرداخت ممکن نشد. دوباره تلاش کنید.");
  }finally{vipSetPurchaseBusy(false);}
};
$("vipThemeCancel").onclick=function(){if(!vipPurchaseBusy)$("vipThemeDialog").close();};
$("vipThemeDialog").addEventListener("cancel",function(e){if(vipPurchaseBusy)e.preventDefault();});
$("vipThemeDialog").addEventListener("close",function(){vipPendingPurchase=null;});
$("vipReset").onclick=function(){
  vipSelectedBoard="default";vipSelectedPiece="crownroyal";vipSelectedColor="standard";
  vipApplyAppearance(vipSelectedBoard,vipSelectedPiece,vipSelectedColor);
  try{
    localStorage.removeItem("kf_vip_board");
    localStorage.removeItem("kf_vip_piece");
    localStorage.removeItem("kf_vip_piece_color");
  }catch(e){}
  vipRenderStudio();toast("Default style restored.","info");
};

