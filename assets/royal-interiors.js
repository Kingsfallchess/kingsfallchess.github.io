// Web labels only. The Android app already supplies its own translated controls.
(() => {
  if (window.kfIsNativeApp) return;
  try { if (localStorage.getItem('kf_android_ui_language_v1') === 'en') return; } catch {}
  const labels = {
    "Sign Up": "ثبت‌نام",
    "Buy Tokens": "خرید توکن",
    "Token purchases are coming soon. Payments are not available yet.": "خرید توکن به‌زودی فعال می‌شود. در حال حاضر امکان پرداخت وجود ندارد.",
    "WELCOME TO KINGSFALL": "به کینگزفال خوش آمدید",
    "Create your account": "ساخت حساب کاربری",
    "Create account": "ساخت حساب",
    "Create an account": "ساخت حساب",
    "Choose a username": "یک نام کاربری انتخاب کنید",
    "Show my country flag on my profile": "پرچم کشورم در پروفایل نمایش داده شود",
    "Choose your country": "کشور خود را انتخاب کنید",
    "Email address": "آدرس ایمیل",
    "Password": "رمز عبور",
    "New password": "رمز عبور جدید",
    "At least 6 characters": "حداقل ۶ کاراکتر",
    "New to Kingsfall?": "تازه به کینگزفال آمدید؟",
    "Already have an account?": "قبلاً حساب ساخته‌اید؟",
    "Forgot password?": "رمز عبور را فراموش کرده‌اید؟",
    "Choose a new password": "رمز عبور جدید انتخاب کنید",
    "Reset your password": "بازیابی رمز عبور",
    "Save new password": "ذخیره رمز جدید",
    "Email reset link": "ارسال لینک بازیابی",
    "Please wait…": "کمی صبر کنید…",
    "Signed in successfully.": "با موفقیت وارد شدید.",
    "Account created and signed in.": "حساب ساخته شد و وارد شدید.",
    "Account created. Check your email to confirm.": "حساب ساخته شد؛ ایمیلتان را برای تأیید بررسی کنید.",
    "Signing in or creating a new account will replace this guest profile. Guest results may not transfer.": "با ورود یا ثبت‌نام، حساب مهمان جایگزین می‌شود و ممکن است نتایج آن منتقل نشود.",
    "YOUR KINGSFALL ID": "حساب کینگزفال شما",
    "Username / Profile": "نام کاربری / پروفایل",
    "Profile photo": "عکس پروفایل",
    "Choose a JPG, PNG or WebP image up to 5 MB.": "تصویری با فرمت JPG، PNG یا WebP تا حجم ۵ مگابایت انتخاب کنید.",
    "Upload photo": "بارگذاری عکس",
    "Username": "نام کاربری",
    "Use 3–20 letters, numbers, spaces, underscores or hyphens.": "از ۳ تا ۲۰ حرف، عدد، فاصله، زیرخط یا خط تیره استفاده کنید.",
    "Save profile": "ذخیره پروفایل",
    "🏆 Kingsfall Leaderboard": "جدول رده‌بندی کینگزفال",
    "Overall = Crowns + (Tournament wins × 20)": "امتیاز کل = تاج‌ها + (برد تورنمنت × ۲۰)",
    "Player": "بازیکن",
    "Players": "بازیکنان",
    "Overall": "امتیاز کل",
    "Crowns": "تاج‌ها",
    "Tournament wins": "برد تورنمنت",
    "Humiliation": "تحقیر",
    "Blood Tributes": "خراج خون",
    "🔄 Refresh": "به‌روزرسانی",
    "↻ Refresh": "↻ به‌روزرسانی",
    "Registration": "ثبت‌نام",
    "Register": "ثبت‌نام",
    "Registered Players": "بازیکنان ثبت‌نام‌شده",
    "Next Tournament": "تورنمنت بعدی",
    "Last Tournament": "تورنمنت قبلی",
    "KNOCKOUT CUP": "جام حذفی",
    "Starts in": "شروع تا",
    "KINGSFALL CHAT": "چت کینگزفال",
    "Global lobby · Everyone together": "گفت‌وگوی عمومی بازیکنان",
    "Welcome to the Kingsfall lobby.": "به گفت‌وگوی عمومی کینگزفال خوش آمدید.",
    "Send": "ارسال",
    "Sign in to send messages.": "برای ارسال پیام وارد شوید.",
    "Sign in": "ورود",
    "← Back": "بازگشت →",
    "Sign In":"ورود", "Sign Out":"خروج", "Back":"بازگشت", "Close":"بستن",
    "League":"لیگ", "Level":"سطح", "League Level":"سطح لیگ",
    "Overall = Crowns + (Tournament wins × 20) + (League Level × 50)":"امتیاز کل = تاج‌ها + (بردهای تورنمنت × ۲۰) + (سطح لیگ × ۵۰)",
    "Loading leaderboard…":"در حال دریافت رتبه‌ها…", "Load more players":"بازیکنان بیشتر",
    "No players yet.":"هنوز بازیکنی ثبت نشده است.", "Retry loading players":"تلاش دوباره",
    "Could not load leaderboard.":"بارگذاری جدول ممکن نشد.",
    "🏅 Kingsfall Honors":"تالار افتخارات", "50 most recent tournament champions":"۵۰ قهرمان اخیر تورنمنت‌ها",
    "Loading champions…":"در حال دریافت قهرمانان…", "No tournament champions yet.":"هنوز قهرمانی ثبت نشده است.",
    "Unable to connect to the champions archive.":"ارتباط با آرشیو قهرمانان برقرار نشد.",
    "Could not load tournament champions. Tap Refresh to retry.":"برای دریافت دوبارهٔ فهرست قهرمانان، به‌روزرسانی را بزنید.",
    "Registration open":"ثبت‌نام باز است", "No players registered yet.":"هنوز کسی ثبت‌نام نکرده است.",
    "Be the first!":"اولین نفر باشید!", "Cancel":"لغو",
    "Exclusive chessboard themes":"طرح صفحهٔ شطرنج", "Piece shapes":"شکل مهره‌ها",
    "Piece colors":"رنگ مهره‌ها", "Live preview":"پیش‌نمایش زنده", "Apply my style":"اعمال تغییرات",
    "Reset to default":"بازگشت به پیش‌فرض",
    "Choices are saved on this device only. They affect appearance, not moves, clocks, or match results.":"این تنظیمات فقط روی همین دستگاه ذخیره می‌شوند و ظاهر بازی را تغییر می‌دهند. حرکت‌ها، ساعت و نتیجهٔ بازی ثابت می‌مانند.",
    "Classic":"کلاسیک","Emerald":"زمردی","Amethyst":"آمیتیست","Midnight":"نیمه‌شب","Rose Gold":"رزگلد",
    "Sapphire":"یاقوت کبود","Gray & Gold":"طوسی و طلایی","Sky Blue & Lemon":"آبی و لیمویی",
    "Forest":"جنگلی","Lava":"گدازه","Ivory":"عاجی","Sunset":"غروب","Outline":"خطی",
    "Royal Heritage":"میراث سلطنتی","Velvet Rose":"رز مخملی","Storybook 2D":"داستانی دوبعدی",
    "Crown Royal":"تاج سلطنتی","Royal Gold":"طلایی سلطنتی","Neon":"نئون","Obsidian":"ابسیدین",
    "Silver":"نقره‌ای","Crimson":"زرشکی","Jade":"یشمی","Frost":"یخی",
    "Please turn off your VPN.":"لطفاً VPN را خاموش کنید.",
    "Your connection region will be used to select the appropriate currency and payment method.":"واحد پول و روش پرداخت براساس منطقهٔ اتصال شما انتخاب می‌شوند.",
    "Continue":"ادامه","Selected package":"بستهٔ انتخابی","Total":"مجموع","Pay now":"پرداخت","Back to packages":"بازگشت به بسته‌ها",
    "🛡️ Admin Panel":"مدیریت کینگزفال","Private administration · Owner access only":"دسترسی ویژهٔ مالک",
    "Registered users":"کاربران ثبت‌شده","Player reports":"گزارش بازیکنان","Rejected moves":"حرکات ردشده",
    "Suspicious players":"بازیکنان مشکوک","Refresh":"به‌روزرسانی"
  };

  // Only watch interface labels. Never visit player names, messages, reports or board nodes.
  const surfaces = '#signIn,#signUp,#buyTokensBtn,#pageTable,#pageHonors,#pageVip,#pageVipOffer,#pageAdmin,#profileDialog,#authDialog,#tournDialog,#leagueDialog,#vipThemeDialog,#tokenShopDialog,#kfChatPage';
  const targets = '#signIn,#signUp,#buyTokensBtn,.lb-head,.lb-table-head,.lb-empty,.lb-loading,#pageTable button,.honors-head,#honorsStatus,#pageVip,#pageVipOffer,#profileForm,#authForm,.tourn-head,.tourn-countdown-big,.tourn-actions,.tourn-players-title,.tourn-empty,#vipThemeDialog,#tokenShopDialog,.kf-chat-title,.kf-chat-bottom,#kfChatSend,#kfChatMessages>.kf-chat-notice,.admin-heading,.admin-stat span';
  const changes = new Map();
  function translate(node) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.matches('svg,input,textarea,script,style,option')) return;
      node.childNodes.forEach(translate);
      return;
    }
    if (node.nodeType !== Node.TEXT_NODE) return;
    const raw = node.data, key = raw.trim();
    const sort = /^⇅ Sort: (.+) ▾$/.exec(key);
    const value = sort && Object.hasOwn(labels, sort[1]) ? '⇅ مرتب‌سازی بر اساس ' + labels[sort[1]] + ' ▾'
      : Object.hasOwn(labels,key) ? labels[key] : '';
    if (!value) return;
    const translated = raw.replace(key, value);
    changes.set(node, [raw, translated]);
    node.data = translated;
  }
  const observer = new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        const parent = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
        if (parent?.closest?.(targets)) translate(node);
        else parent?.querySelectorAll?.(targets).forEach(translate);
      }
    }
    for (const node of changes.keys()) if (!node.isConnected) changes.delete(node);
  });
  const root = document.documentElement;
  const previous = new Map();
  const hints = new Map();
  labels['Message to everyone…'] = 'پیام برای همه…';
  function sync() {
    if (!root.hasAttribute('data-royal')) {
      observer.disconnect();
      for (const [node,[raw, translated]] of changes) if (node.data === translated) node.data = raw;
      for (const [el,[lang,dir]] of previous) {
        if (lang === null) el.removeAttribute('lang'); else el.lang = lang;
        if (dir === null) el.removeAttribute('dir'); else el.dir = dir;
      }
      for (const [field,hint] of hints) if (field.placeholder === labels[hint]) field.placeholder = hint;
      hints.clear();
      previous.clear();
      changes.clear();
      return;
    }
    if (previous.size) return;
    document.querySelectorAll(surfaces).forEach(el => {
      previous.set(el,[el.getAttribute('lang'),el.getAttribute('dir')]);
      el.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(field => {
        if (!Object.hasOwn(labels,field.placeholder)) return;
        hints.set(field,field.placeholder);
        field.placeholder = labels[field.placeholder];
      });
      el.lang = 'fa';
      el.dir = 'rtl';
      el.querySelectorAll(targets).forEach(translate);
      if (el.matches(targets)) translate(el);
      observer.observe(el,{childList:true,subtree:true});
    });
  }
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-royal']});
  sync();
})();
