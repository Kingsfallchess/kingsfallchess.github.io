/* Authenticate before the game modules can recover or join a match. */
window.kfTelegramAuthenticate=async function(){
  const status=document.getElementById("kfTelegramStatus"), section=document.querySelector("#kfTelegramLobby section");
  if(!status||!section||!sb)throw Error("Telegram login unavailable");
  const box=document.createElement("div");box.dir="rtl";section.appendChild(box);
  function btn(label,click){const b=document.createElement("button");b.className="btn";b.type="button";b.textContent=label;b.addEventListener("click",click);box.appendChild(b);return b;}
  function message(value){status.textContent=value;}
  function clear(){box.replaceChildren();}
  function reopen(value){clear();message(value);btn("بستن و باز کردن دوباره بازی",()=>{try{window.Telegram.WebApp.close();}catch{location.href="https://t.me/KingsfallChessBot?startapp=play";}});}
  let raw="";
  for(let i=0;i<50;i++){
    raw=window.Telegram?.WebApp?.initData||"";
    if(raw)break;
    await new Promise(r=>setTimeout(r,100));
  }
  if(!raw){clear();message("برای ورود با تلگرام، بازی را از دکمه ربات باز کنید.");btn("باز کردن در تلگرام",()=>{location.href="https://t.me/KingsfallChessBot?startapp=play";});return false;}
  try{window.Telegram.WebApp.ready();window.Telegram.WebApp.expand();}catch{}
  async function call(mode,token){
    const r=await fetch(SUPABASE_URL+"/functions/v1/kf-telegram-login",{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json",apikey:SUPABASE_KEY,...(token?{Authorization:"Bearer "+token}:{})},body:JSON.stringify({mode,initData:raw}),signal:AbortSignal.timeout(20000)});
    let d;try{d=await r.json();}catch{d={};}
    if(!r.ok||d.ok!==true)throw Object.assign(Error("Telegram login failed"),{code:d.code||"try_again"});
    return d;
  }
  async function exchange(d){
    const v=await sb.auth.verifyOtp({token_hash:d.token_hash,type:"email"});
    if(v.error||!v.data.session||v.data.user?.id!==d.user_id||v.data.user?.is_anonymous){
      await sb.auth.signOut({scope:"local"}).catch(()=>{});
      throw Error("Invalid session");
    }
  }
  const errors={telegram_proof:"اعتبار ورود تلگرام منقضی شده است. بازی را دوباره از تلگرام باز کنید.",reopen_telegram:"برای ادامه، بازی را دوباره از تلگرام باز کنید.",already_linked:"این تلگرام قبلاً به یک حساب وصل شده است.",account_already_linked:"این حساب قبلاً به تلگرام دیگری وصل شده است.",account_not_eligible:"این حساب برای اتصال خودکار واجد شرایط نیست. از ورود عادی سایت استفاده کنید.",account_auth:"ایمیل و رمز عبور را دوباره وارد کنید.",try_again:"اتصال برقرار نشد. بازی را دوباره باز کنید."};
  function errorText(e){return errors[e?.code]||errors.try_again;}
  try{
    message("در حال بررسی حساب تلگرام…");
    const {data:local}=await sb.auth.getSession();
    const info=await call("status",local?.session?.access_token);
    if(info.linked&&info.sessionMatches){clear();return true;}
    if(local?.session){const out=await sb.auth.signOut({scope:"local"});if(out.error)throw Error("session clear");}
    if(info.linked){message("در حال ورود به حساب کینگزفال…");await exchange(await call("login"));clear();return true;}
    return await new Promise(resolve=>{
      let busy=false;
      function choose(){
        clear();message("برای اولین ورود، یکی از گزینه‌ها را انتخاب کنید.");
        btn("حساب کینگزفال دارم",linkForm);
        btn("کاربر جدید هستم",async()=>{
          if(busy)return;busy=true;clear();message("در حال ساخت حساب دائمی…");
          try{await exchange(await call("create"));clear();resolve(true);}
          catch(e){reopen(errorText(e));resolve(false);}
          finally{busy=false;}
        });
      }
      function linkForm(){
        if(busy)return;clear();message("فقط یک بار با حساب قبلی خود وارد شوید.");
        const form=document.createElement("form");form.style.cssText="display:grid;gap:8px";
        function field(label,type,autocomplete){
          const l=document.createElement("label");l.textContent=label;
          const input=document.createElement("input");input.type=type;input.autocomplete=autocomplete;input.required=true;input.dir="ltr";input.setAttribute("aria-label",label);input.style.cssText="width:100%;min-height:44px;box-sizing:border-box;background:#1b0b12;color:#fff;border:1px solid #a77b42;border-radius:8px;padding:8px";
          l.appendChild(input);form.appendChild(l);return input;
        }
        const email=field("ایمیل کینگزفال","email","username"),password=field("رمز عبور کینگزفال","password","current-password");
        const submit=document.createElement("button");submit.type="submit";submit.className="btn";submit.textContent="اتصال حساب قبلی";form.appendChild(submit);box.appendChild(form);
        const back=btn("بازگشت",()=>{if(!busy)choose();});
        form.addEventListener("submit",async e=>{
          e.preventDefault();if(busy)return;busy=true;submit.disabled=true;back.disabled=true;
          message("در حال تأیید مالکیت حساب…");
          try{
            const auth=await sb.auth.signInWithPassword({email:email.value.trim(),password:password.value});password.value="";
            if(auth.error||!auth.data.session||auth.data.user?.is_anonymous){message("ایمیل یا رمز عبور صحیح نیست، یا حساب تأیید نشده است.");return;}
            const linked=await call("link",auth.data.session.access_token);
            if(linked.user_id!==auth.data.user.id)throw Error("identity mismatch");
            clear();resolve(true);
          }catch(err){
            await sb.auth.signOut({scope:"local"}).catch(()=>{});
            if(["telegram_proof","reopen_telegram","already_linked"].includes(err?.code)){reopen(errorText(err));resolve(false);}
            else message(errorText(err));
          }finally{password.value="";busy=false;submit.disabled=false;back.disabled=false;}
        });
      }
      choose();
    });
  }catch(e){reopen(errorText(e));return false;}
};