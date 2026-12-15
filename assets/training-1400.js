/* Kingsfall — independent opening trainer. No network, match or rating writes. */
(function(){
"use strict";
const home=document.getElementById("pageHome"), nav=document.querySelector(".nav-tabs"), themes=document.getElementById("navVip");
if(!home||!nav||!themes||window.kfTrainingReady||typeof window.Chess!=="function")return;
const lang=()=>{try{const p=localStorage.getItem("kf_android_ui_language_v1");if(p)return p==="fa";}catch(e){}return /^fa/i.test(navigator.language||"");};
let fa=lang();const tr=(en,ir)=>fa?ir:en;
const lessons=[
 {
  "id": "english-sym",
  "side": "w",
  "name": [
   "English • Mecking Variation (A39)",
   "انگلیسی متقارن • شاخه مکینگ (A39)"
  ],
  "line": "c4 c5 Nc3 Nc6 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O d4 cxd4 Nxd4 Nxd4 Qxd4 d6 Rd1 Be6 Be3 Qc7 Rac1 a6 Nd5 Bxd5 cxd5 Qd7 Qd2",
  "notes": [
   [
    "Control d5 without committing the d-pawn.",
    "کنترل d5 بدون حرکت پیاده d."
   ],
   [
    "Develop the knight and support d5.",
    "اسب را توسعه بده و d5 را کنترل کن."
   ],
   [
    "Develop and prepare to castle.",
    "توسعه و آماده‌سازی قلعه."
   ],
   [
    "Prepare the kingside fianchetto.",
    "آماده‌سازی فیل جناح شاه."
   ],
   [
    "Place the bishop on the long diagonal.",
    "فیل در قطر بلند."
   ],
   [
    "Secure the king before opening the center.",
    "قبل از باز کردن مرکز شاه را امن کن."
   ],
   [
    "Challenge the center now that the king is safe.",
    "حالا با d4 مرکز را باز کن."
   ],
   [
    "Recapture with a central knight.",
    "با اسب در مرکز پس بگیر."
   ],
   [
    "Recapture the knight; do not lose material.",
    "اسب را با وزیر پس بگیر."
   ],
   [
    "Place the f-rook on the semi-open d-file.",
    "رخ جناح شاه را به ستون نیمه‌باز d ببر."
   ],
   [
    "Develop the bishop; clear c1 for the other rook.",
    "فیل را توسعه بده تا c1 برای رخ آزاد شود."
   ],
   [
    "Bring the a-rook to c1 to support the c4-pawn and future activity.",
    "رخ a را به c1 ببر تا از پیاده c4 حمایت کند و برای فعالیت آینده آماده باشد."
   ],
   [
    "Nd5 attacks the queen on c7. If ...Bxd5, cxd5 opens the c-file with tempo.",
    "Nd5 وزیر c7 را تهدید می‌کند. اگر Bxd5 شد، cxd5 ستون c را با تمپو باز می‌کند."
   ],
   [
    "Recapture with the c-pawn: the rook on c1 now attacks the queen on c7.",
    "با پیاده c پس بگیر؛ اکنون رخ c1 وزیر c7 را تهدید می‌کند."
   ],
   [
    "Support the c1-rook and prepare pressure on c7/d6.",
    "رخ c1 را حمایت کن و فشار روی c7/d6 را آماده کن."
   ]
  ],
  "plan": [
   "After Rd1 and Rac1, ...a6 allows Nd5 with tempo. If ...Bxd5, cxd5 opens the c-file and attacks the queen. Target d6 and contest c7; check opposing rook activity before invading. This is pressure, not a forced win.",
   "بعد از Rd1 و Rac1، حرکت a6 به سفید فرصت Nd5 با تمپو می‌دهد. اگر Bxd5 شود، cxd5 ستون c را باز و وزیر را تهدید می‌کند. d6 را هدف بگیر و برای c7 بجنگ؛ قبل از نفوذ فعالیت رخ حریف را بررسی کن. این فشار است، نه برد اجباری."
  ],
  "attackFrom": 12,
  "targets": [
   "c7",
   "d6",
   "d5"
  ],
  "alternatives": {
   "13": [
    {
     "line": "d5 cxd5 Nxd5 Nxd5 Qxd5 Be3",
     "title": [
      "Black challenges the center with ...d5",
      "سیاه با d5 مرکز را به چالش می‌کشد"
     ],
     "note": [
      "Exchange with the c-pawn. The c-file becomes semi-open for White while Black's c5-pawn remains. Calculate Black's recapture or central exchanges before committing.",
      "با پیاده c تعویض کن. تا وقتی پیاده c5 سیاه باقی است ستون c برای سفید نیمه‌باز می‌شود. پیش از تصمیم، پس‌گیری یا تعویض مرکزی سیاه را حساب کن."
     ]
    }
   ],
   "25": [
    {
     "line": "Qd7 Nb6 Qd8 Nxa8 Qxa8 Qd2",
     "title": [
      "The queen retreats to d7 instead of exchanging",
      "وزیر به جای تعویض به d7 عقب می‌رود"
     ],
     "note": [
      "Nb6 forks the queen on d7 and rook on a8. The queen on d4 protects b6. Calculate the follow-up rather than assuming a forced win.",
      "Nb6 به وزیر d7 و رخ a8 چنگال می‌زند؛ وزیر d4 از b6 حمایت می‌کند. ادامه را حساب کن، نه اینکه برد را قطعی فرض کنی."
     ]
    }
   ]
  }
 },
 {
  "id": "english-sym-fork",
  "side": "w",
  "name": [
   "English • Mecking: knight fork on b6",
   "انگلیسی مکینگ • چنگال اسب در b6"
  ],
  "line": "c4 c5 Nc3 Nc6 Nf3 Nf6 g3 g6 Bg2 Bg7 O-O O-O d4 cxd4 Nxd4 Nxd4 Qxd4 d6 Rd1 Be6 Be3 Qc7 Rac1 a6 Nd5 Qd7 Nb6 Qd8 Nxa8 Qxa8",
  "notes": [
   [
    "Control d5 without committing the d-pawn.",
    "کنترل d5 بدون حرکت پیاده d."
   ],
   [
    "Develop the knight and support d5.",
    "اسب را توسعه بده و d5 را کنترل کن."
   ],
   [
    "Develop and prepare to castle.",
    "توسعه و آماده‌سازی قلعه."
   ],
   [
    "Prepare the kingside fianchetto.",
    "آماده‌سازی فیل جناح شاه."
   ],
   [
    "Place the bishop on the long diagonal.",
    "فیل در قطر بلند."
   ],
   [
    "Secure the king before opening the center.",
    "قبل از باز کردن مرکز شاه را امن کن."
   ],
   [
    "Challenge the center now that the king is safe.",
    "حالا با d4 مرکز را باز کن."
   ],
   [
    "Recapture with a central knight.",
    "با اسب در مرکز پس بگیر."
   ],
   [
    "Recapture the knight; do not lose material.",
    "اسب را با وزیر پس بگیر."
   ],
   [
    "Place the f-rook on the semi-open d-file.",
    "رخ جناح شاه را به ستون نیمه‌باز d ببر."
   ],
   [
    "Develop the bishop; clear c1 for the other rook.",
    "فیل را توسعه بده تا c1 برای رخ آزاد شود."
   ],
   [
    "Bring the a-rook to c1 to support the c4-pawn and future activity.",
    "رخ a را به c1 ببر تا از پیاده c4 حمایت کند و برای فعالیت آینده آماده باشد."
   ],
   [
    "Nd5 attacks the queen on c7. If ...Bxd5, cxd5 opens the c-file with tempo.",
    "Nd5 وزیر c7 را تهدید می‌کند. اگر Bxd5 شد، cxd5 ستون c را با تمپو باز می‌کند."
   ],
   [
    "Black retreats to d7: Nb6 forks the queen and rook a8, with the queen on d4 protecting b6.",
    "سیاه به d7 عقب می‌رود: Nb6 به وزیر و رخ a8 چنگال می‌زند؛ وزیر d4 از b6 حمایت می‌کند."
   ],
   [
    "After ...Qd8, capture the rook. Black can recapture the knight, but White wins the exchange (rook for knight).",
    "بعد از Qd8 رخ را بگیر. سیاه می‌تواند اسب را پس بگیرد اما سفید کیفیت می‌برد (رخ در برابر اسب)."
   ]
  ],
  "plan": [
   "A concrete example of punishing an inaccurate queen retreat: Nd5 Qd7 Nb6. The fork only works because the knight is protected and both targets are attacked. Calculate Black's alternatives; the example continuation is not forced.",
   "نمونه تنبیه عقب‌نشینی نامناسب وزیر: Nd5 Qd7 Nb6. چنگال به‌دلیل حمایت اسب و حمله هم‌زمان به دو هدف کار می‌کند. پاسخ‌های دیگر سیاه را حساب کن؛ ادامه نمونه اجباری نیست."
  ],
  "attackFrom": 12,
  "targets": [
   "b6",
   "d7",
   "a8"
  ],
  "alternatives": {
   "13": [
    {
     "line": "d5 cxd5 Nxd5 Nxd5 Qxd5 Be3",
     "title": [
      "Black plays ...d5 instead",
      "سیاه به جای گرفتن، d5 بازی می‌کند"
     ],
     "note": [
      "Use the c-pawn to challenge the center; this is an alternative to the main exchange sequence.",
      "با پیاده c مرکز را به چالش بکش؛ این ادامه جایگزین تعویض اصلی است."
     ]
    }
   ],
   "25": [
    {
     "line": "Bxd5 cxd5 Qd7 Qd2 Rac8 Rxc8",
     "title": [
      "Black exchanges the attacking knight",
      "سیاه اسب مهاجم را تعویض می‌کند"
     ],
     "note": [
      "Recapture with the c-pawn: the rook on c1 attacks the queen on c7 along the now-open c-file. The fork is no longer available.",
      "با پیاده c پس بگیر؛ رخ c1 از ستون باز c به وزیر c7 حمله می‌کند. دیگر چنگال اسب در دسترس نیست."
     ]
    }
   ]
  }
 },
 {
  "id": "english-e5",
  "side": "w",
  "name": [
   "English • King's English / reversed Sicilian",
   "انگلیسی • سیسیلی معکوس (مقابل e5)"
  ],
  "line": "c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 d3 O-O Be3 Be6 Rc1 f6 d4 exd4 Nxd4 Nxd4 Bxd4 c6 Qd2 Qd7 Rfd1 Rfd8 Qe3 Bf8 Ne4 Nd5 Qf3",
  "notes": [
   [
    "Start with c4.",
    "با c4 شروع کن."
   ],
   [
    "Develop and control d5.",
    "اسب را توسعه بده و d5 را کنترل کن."
   ],
   [
    "Prepare Bg2.",
    "فیل g2 را آماده کن."
   ],
   [
    "Challenge Black's central break.",
    "با پیشروی مرکزی سیاه مقابله کن."
   ],
   [
    "Activate the long diagonal.",
    "قطر بلند را فعال کن."
   ],
   [
    "Develop before attacking.",
    "قبل از حمله توسعه بده."
   ],
   [
    "Castle to safety.",
    "قلعه برو."
   ],
   [
    "Support e4 and develop the bishop next.",
    "e4 را کنترل کن و فیل را توسعه بده."
   ],
   [
    "Develop and clear c1.",
    "فیل را توسعه بده و c1 را آزاد کن."
   ],
   [
    "Use the open c-file; if Black later plays ...c6 it becomes semi-open.",
    "از ستون باز c استفاده کن؛ اگر سیاه بعداً c6 بازی کند نیمه‌باز می‌شود."
   ],
   [
    "Break with d4 when ready.",
    "وقتی آماده‌ای d4 را بازی کن."
   ],
   [
    "Recapture centrally.",
    "در مرکز پس بگیر."
   ],
   [
    "Recapture with the bishop.",
    "با فیل پس بگیر."
   ],
   [
    "Connect the rooks and clear d1.",
    "رخ‌ها را متصل و d1 را آزاد کن."
   ],
   [
    "Bring the other rook to d1.",
    "رخ دیگر را به d1 ببر."
   ],
   [
    "Place the queen centrally, supporting the bishop on d4.",
    "وزیر را در مرکز قرار بده و از فیل d4 حمایت کن."
   ],
   [
    "Centralize the remaining knight and prepare pressure on f6.",
    "اسب باقی‌مانده را مرکزی کن و فشار روی f6 را آماده کن."
   ],
   [
    "Keep the queen safe from the d5-knight and increase pressure toward f6.",
    "وزیر را از حمله اسب d5 دور کن و فشار روی f6 را بیشتر کن."
   ]
  ],
  "plan": [
   "With Rc1 and Rfd1, target c6 and use the open d-file. Ne4 and Qf3 can increase pressure on f6, but Black's ...Nd5 is active counterplay. Do not force a sacrifice; improve the pieces and look for a concrete weakness.",
   "با Rc1 و Rfd1 روی c6 فشار بیاور و از ستون باز d استفاده کن. Ne4 و Qf3 می‌توانند فشار روی f6 را بیشتر کنند، اما Nd5 سیاه ضدبازی فعالی است. قربانی اجباری نکن؛ مهره‌ها را بهتر کن و ضعف مشخص پیدا کن."
  ],
  "attackFrom": 11,
  "targets": [
   "c6",
   "f6",
   "d5"
  ],
  "alternatives": {
   "5": [
    {
     "line": "Bc5 Bg2 O-O Nf3 Re8 O-O",
     "title": [
      "Black develops the bishop early",
      "سیاه فیل را زود توسعه می‌دهد"
     ],
     "note": [
      "Continue the fianchetto. Develop Nf3 and castle when safe; do not push d4 blindly into pressure on the center.",
      "فینکتو را تکمیل کن. Nf3 و قلعه امن را آماده کن؛ d4 را زیر فشار مرکز کورکورانه بازی نکن."
     ]
    }
   ],
   "21": [
    {
     "line": "Bf7 dxe5 fxe5 Ng5 Bg6 Qb3+",
     "title": [
      "Black retreats the bishop instead of capturing",
      "سیاه به جای گرفتن، فیل را عقب می‌برد"
     ],
     "note": [
      "Exchange on e5 to challenge the center. Black can recapture, so calculate the resulting structure rather than treating this as a free pawn.",
      "در e5 تعویض کن تا مرکز را به چالش بکشی. سیاه می‌تواند پس بگیرد؛ ساختار بعدی را حساب کن."
     ]
    }
   ],
   "31": [
    {
     "line": "Bd5 Nxd5 cxd5 Qd2 Bf8 Bf3",
     "title": [
      "Black puts the bishop on d5",
      "سیاه فیل را در d5 می‌گذارد"
     ],
     "note": [
      "Trade the central bishop with your c3-knight if the resulting exchanges suit you. The bishop is defended, so this is an exchange, not a free piece.",
      "اگر تعویض‌ها مناسب‌اند با اسب c3 فیل مرکزی را تعویض کن. فیل دفاع دارد؛ مهره رایگان نیست."
     ]
    }
   ]
  }
 },
 {
  "id": "english-d5",
  "side": "w",
  "name": [
   "English • Transposition to Queen's Gambit Declined",
   "انگلیسی • تبدیل به گامبی وزیر پذیرفته‌نشده"
  ],
  "line": "c4 Nf6 Nc3 e6 Nf3 d5 d4 Be7 Bg5 O-O e3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 b5 Bd3 Bb7 O-O a6 e4 c5 e5 Nd5 Bxe7 Qxe7 Ne4",
  "notes": [
   [
    "Control the center from the flank.",
    "مرکز را از جناح کنترل کن."
   ],
   [
    "Develop a knight.",
    "اسب را توسعه بده."
   ],
   [
    "Develop the other knight.",
    "اسب دیگر را توسعه بده."
   ],
   [
    "Transpose into the Queen's Gambit structure.",
    "به ساختار گامبی وزیر تبدیل شو."
   ],
   [
    "Develop with pressure on f6.",
    "فیل را با فشار بر f6 توسعه بده."
   ],
   [
    "Support d4 and open the bishop.",
    "d4 را حمایت کن و راه فیل را باز کن."
   ],
   [
    "Use c1 when the bishop has left.",
    "با آزاد شدن c1 رخ را به آنجا ببر."
   ],
   [
    "Develop the bishop.",
    "فیل را توسعه بده."
   ],
   [
    "Recover the pawn.",
    "پیاده را پس بگیر."
   ],
   [
    "Retreat to d3, where the bishop eyes h7.",
    "به d3 برگرد؛ فیل h7 را هدف می‌گیرد."
   ],
   [
    "Castle before central expansion.",
    "قبل از پیشروی مرکزی قلعه برو."
   ],
   [
    "Build a central pawn duo and gain space.",
    "دو پیاده مرکزی بساز و فضا بگیر."
   ],
   [
    "Push e5 to gain space and attack Nf6.",
    "با e5 فضا بگیر و اسب f6 را تهدید کن."
   ],
   [
    "Exchange the bishop for Black's e7-bishop and clear g5.",
    "فیل e7 سیاه را تعویض کن و g5 را آزاد کن."
   ],
   [
    "Centralize the c3-knight; look toward f6 and g5 with your pieces.",
    "اسب c3 را مرکزی کن؛ با مهره‌ها به f6 و g5 توجه کن."
   ]
  ],
  "plan": [
   "The e5-pawn restricts Black and gives White room for a possible attack. Bd3 eyes h7, Ne4 improves coordination. Black has ...cxd4 and ...f5 possibilities; protect d4 and calculate before Ng5 or sacrifices.",
   "پیاده e5 سیاه را محدود و فضا برای حمله احتمالی سفید ایجاد می‌کند. Bd3 به h7 نگاه دارد و Ne4 هماهنگی را بهتر می‌کند. سیاه امکان cxd4 و f5 دارد؛ از d4 محافظت کن و قبل از Ng5 یا قربانی حساب کن."
  ],
  "attackFrom": 10,
  "targets": [
   "h7",
   "e5",
   "d4"
  ],
  "alternatives": {
   "7": [
    {
     "line": "dxc4 e3 a6 Bxc4 b5 Bd3",
     "title": [
      "Black accepts the Queen's Gambit",
      "سیاه گامبی وزیر را می‌پذیرد"
     ],
     "note": [
      "Open the f1-bishop's path to recover c4. If Black tries to hold the pawn, challenge the queenside rather than chasing blindly.",
      "راه فیل f1 را برای پس‌گیری c4 باز کن. اگر سیاه بخواهد پیاده را نگه دارد، جناح وزیر را به چالش بکش."
     ]
    }
   ],
   "25": [
    {
     "line": "Ne4 Nxe4 Bxe4 Bxe4 cxd4 Qxd4",
     "title": [
      "Black centralizes the knight on e4",
      "سیاه اسب را در e4 مرکزی می‌کند"
     ],
     "note": [
      "Exchange the knight with Nc3 if the resulting position suits you. Black's b7-bishop can recapture along the diagonal; this is not a free piece.",
      "اگر موقعیت حاصل مناسب است با اسب c3 تعویض کن. فیل b7 سیاه می‌تواند از قطر بلند پس بگیرد؛ مهره رایگان نیست."
     ]
    }
   ]
  }
 },
 {
  "id": "english-g6",
  "side": "w",
  "name": [
   "English • Against ...g6 / King's Indian",
   "انگلیسی • مقابل g6 و کینگز ایندین"
  ],
  "line": "c4 g6 Nc3 Bg7 g3 Nf6 Bg2 O-O Nf3 d6 O-O e5 d4 Nbd7 e4 c6 h3 Re8 Re1 Qc7 Be3 exd4 Nxd4 Nc5 Qc2 a5 Rad1",
  "attackFrom": 7,
  "notes": [
   [
    "Control d5.",
    "d5 را کنترل کن."
   ],
   [
    "Develop the knight.",
    "اسب را توسعه بده."
   ],
   [
    "Prepare Bg2.",
    "فیل g2 را آماده کن."
   ],
   [
    "Fight for the long diagonal.",
    "برای قطر بلند بجنگ."
   ],
   [
    "Develop and control e5.",
    "توسعه بده و e5 را کنترل کن."
   ],
   [
    "Castle before opening the center.",
    "قبل از باز کردن مرکز قلعه برو."
   ],
   [
    "Challenge Black's e5-pawn with d4.",
    "با d4 پیاده e5 سیاه را به چالش بکش."
   ],
   [
    "Build a broad center; e4 also supports d5.",
    "مرکز پهن بساز؛ e4 از d5 هم حمایت می‌کند."
   ],
   [
    "Prevent an easy ...Ng4 and give the bishop a safe route.",
    "از Ng4 آسان جلوگیری کن و مسیر امن فیل را حفظ کن."
   ],
   [
    "Support e4 with the rook.",
    "با رخ از e4 حمایت کن."
   ],
   [
    "Develop the bishop and defend d4.",
    "فیل را توسعه بده و d4 را حمایت کن."
   ],
   [
    "After ...exd4, occupy d4 with the knight.",
    "بعد از exd4 اسب را در d4 مستقر کن."
   ],
   [
    "Support e4 and connect the rooks.",
    "e4 را حمایت کن و رخ‌ها را متصل کن."
   ],
   [
    "Bring the a-rook to the semi-open d-file to target d6.",
    "رخ a را به ستون نیمه‌باز d ببر تا d6 را هدف بگیری."
   ]
  ],
  "plan": [
   "Target d6 with Rd1 and coordinate the knights around d4/d5. If Black's c6-pawn remains, d5 is not a permanent outpost. If the center closes, consider b4 on the queenside; check Black's ...f5 counterplay before expanding. No automatic kingside attack.",
   "با Rd1 پیاده d6 را هدف بگیر و اسب‌ها را در d4/d5 هماهنگ کن. تا وقتی پیاده c6 سیاه هست d5 پایگاه دائمی نیست. اگر مرکز بسته شد b4 را در جناح وزیر بررسی کن؛ پیش از پیشروی مراقب ضدحمله f5 باش. حمله به شاه اجباری نیست."
  ],
  "targets": [
   "d6",
   "d4",
   "d5"
  ],
  "alternatives": {
   "13": [
    {
     "line": "exd4 Nxd4 Re8 e4 Nc6 Be3",
     "title": [
      "Black immediately exchanges on d4",
      "سیاه فوراً در d4 تعویض می‌کند"
     ],
     "note": [
      "Recapture with the f3-knight, centralizing it. Watch the knight's exposure to ...c5 or other central challenges.",
      "با اسب f3 پس بگیر تا مرکزی شود. مراقب c5 و حمله‌های دیگر به اسب مرکزی باش."
     ]
    }
   ],
   "15": [
    {
     "line": "exd4 Nxd4 Re8 Be3 Nc5 Qc2",
     "title": [
      "Black exchanges after e4",
      "سیاه پس از e4 در d4 تعویض می‌کند"
     ],
     "note": [
      "Use the knight to recapture while retaining the e4-pawn. Prepare the rooks and watch the d6/d4 tension.",
      "با اسب پس بگیر و پیاده e4 را حفظ کن. رخ‌ها را آماده کن و تنش d6 و d4 را زیر نظر بگیر."
     ]
    }
   ]
  }
 },
 {
  "id": "english-c6",
  "side": "w",
  "name": [
   "English • Transposition to Slav Defense",
   "انگلیسی • تبدیل به دفاع اسلاو"
  ],
  "line": "c4 c6 Nf3 d5 d4 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 Nbd7 Rd1 Qe7 e4 Bg6 e5 Nd5 Nxd5 cxd5 Bd3",
  "attackFrom": 10,
  "notes": [
   [
    "Start with c4.",
    "با c4 شروع کن."
   ],
   [
    "Develop before committing.",
    "ابتدا اسب را توسعه بده."
   ],
   [
    "Meet ...d5 with d4; transpose into a Slav structure.",
    "با d4 به d5 پاسخ بده؛ ساختار اسلاو ایجاد می‌شود."
   ],
   [
    "Develop the other knight.",
    "اسب دیگر را توسعه بده."
   ],
   [
    "Stop ...b5 from easily supporting the extra pawn.",
    "نگذار b5 به‌آسانی از پیاده اضافی سیاه حمایت کند."
   ],
   [
    "Open the bishop's path.",
    "راه فیل را باز کن."
   ],
   [
    "Recover the pawn.",
    "پیاده را پس بگیر."
   ],
   [
    "Secure the king.",
    "شاه را امن کن."
   ],
   [
    "Prepare e4 and clear d1.",
    "e4 را آماده و d1 را آزاد کن."
   ],
   [
    "Support d4 with the rook.",
    "با رخ از d4 حمایت کن."
   ],
   [
    "Expand in the center while attacking the bishop.",
    "در مرکز پیشروی کن و به فیل حمله کن."
   ],
   [
    "Gain space and attack the f6-knight.",
    "فضا بگیر و اسب f6 را تهدید کن."
   ],
   [
    "Exchange the central knight; Black must repair the center.",
    "اسب مرکزی را تعویض کن تا ساختار مرکز تغییر کند."
   ],
   [
    "Develop Bd3 to challenge the bishop on g6; that bishop blocks the diagonal toward h7. Consider Bxg6 only after assessing the resulting position.",
    "فیل را به d3 ببر تا فیل g6 را به چالش بکشی؛ فیل سیاه مسیر قطر به h7 را بسته است. Bxg6 را فقط پس از ارزیابی وضعیت بعدی بررسی کن."
   ]
  ],
  "plan": [
   "White's e5-pawn gives space. Keep d4 protected. Bd3 challenges Bg6; the black bishop blocks the diagonal to h7, so h7 is not directly attacked. Consider exchanges on g6 or a prepared kingside attack only after checking tactics and the counterplay ...f6 or ...f5.",
   "پیاده e5 به سفید فضا می‌دهد؛ d4 را حمایت کن. Bd3 فیل g6 را به چالش می‌کشد؛ فیل سیاه قطر به h7 را بسته و h7 مستقیماً تحت حمله نیست. تعویض روی g6 یا حمله آماده جناح شاه را فقط پس از بررسی تاکتیک‌ها و ضدبازی f6 یا f5 انجام بده."
  ],
  "targets": [
   "e5",
   "d4",
   "g6",
   "h7"
  ],
  "alternatives": {
   "9": [
    {
     "line": "b5 axb5 cxb5 Nxb5 e6 e3",
     "title": [
      "Black tries to hold the extra pawn",
      "سیاه می‌خواهد پیاده اضافی را حفظ کند"
     ],
     "note": [
      "Challenge b5 immediately with the a-pawn. Calculate Black's ...cxb5 and the recovery of c4 before assuming an advantage.",
      "با پیاده a فوراً b5 را به چالش بکش. قبل از فرض برتری، cxb5 و بازپس‌گیری c4 را حساب کن."
     ]
    }
   ],
   "21": [
    {
     "line": "Bxe4 Nxe4 Nxe4 Qxe4 Nf6 Qe2",
     "title": [
      "Black takes the central e4-pawn",
      "سیاه پیاده مرکزی e4 را می‌گیرد"
     ],
     "note": [
      "Nxe4 recaptures the bishop with the c3-knight. If ...Nxe4, calculate Qxe4; Black is not simply giving away a bishop, and the resulting position must be assessed.",
      "با اسب c3 فیل را پس بگیر. اگر Nxe4 سیاه شد، Qxe4 را حساب کن؛ فیل رایگان نیست و باید وضعیت حاصل را ارزیابی کنی."
     ]
    }
   ]
  }
 },
 {
  "id": "english-f5",
  "side": "w",
  "name": [
   "English • Against ...f5 / Dutch setup",
   "انگلیسی • مقابل f5 و آرایش هلندی"
  ],
  "line": "c4 f5 Nc3 Nf6 g3 g6 Bg2 Bg7 d4 O-O Nf3 d6 O-O c6 b3 Na6 Bb2 Qe8 Qd2 e5 dxe5 dxe5 Rad1 e4 Nd4",
  "attackFrom": 10,
  "notes": [
   [
    "Start with c4 and keep a central option.",
    "با c4 شروع کن و امکان حرکت مرکزی را حفظ کن."
   ],
   [
    "Control d5.",
    "d5 را کنترل کن."
   ],
   [
    "Prepare the bishop.",
    "فیل را آماده کن."
   ],
   [
    "Place the bishop on g2.",
    "فیل را به g2 ببر."
   ],
   [
    "Challenge the weakened e5-square.",
    "خانه تضعیف‌شده e5 را کنترل کن."
   ],
   [
    "Develop the knight.",
    "اسب را توسعه بده."
   ],
   [
    "Castle.",
    "قلعه برو."
   ],
   [
    "Prepare Bb2 to add central pressure.",
    "Bb2 را برای فشار مرکزی آماده کن."
   ],
   [
    "Place the second bishop on the long diagonal.",
    "فیل دوم را در قطر بلند قرار بده."
   ],
   [
    "Connect the rooks and support a central exchange.",
    "رخ‌ها را متصل و تعویض مرکزی را آماده کن."
   ],
   [
    "Open the d-file when Black pushes e5.",
    "وقتی سیاه e5 بازی کرد ستون d را باز کن."
   ],
   [
    "Occupy the open d-file with the a-rook.",
    "رخ a را به ستون باز d ببر."
   ],
   [
    "Retreat to an active central square; do not allow ...e4 to win your knight.",
    "به خانه فعال مرکزی برگرد؛ اجازه نده e4 اسب را ببرد."
   ]
  ],
  "plan": [
   "Use the open d-file and pressure the advanced e4-pawn with pieces. Black's f-pawn is far from its original square, but g7 is defended: attack the center before looking for a king attack. Consider f3 only if it does not expose your king or lose material.",
   "از ستون باز d استفاده کن و با مهره‌ها روی پیاده پیشرفته e4 فشار بیاور. پیاده f سیاه جلو آمده اما g7 دفاع دارد؛ قبل از حمله به شاه مرکز را هدف بگیر. f3 تنها وقتی مناسب است که شاه را تضعیف نکند و مهره از دست ندهی."
  ],
  "targets": [
   "d4",
   "e4",
   "d7"
  ],
  "alternatives": {
   "9": [
    {
     "line": "d6 Nf3 O-O O-O c6 b3",
     "title": [
      "Black delays castling and plays ...d6",
      "سیاه قلعه را عقب می‌اندازد و d6 بازی می‌کند"
     ],
     "note": [
      "Develop Nf3 and prepare to castle. Keep central control rather than attacking an uncastled king without calculation.",
      "Nf3 بازی کن و قلعه را آماده کن. به جای حمله حساب‌نشده به شاه، کنترل مرکز را حفظ کن."
     ]
    }
   ],
   "19": [
    {
     "line": "c5 dxc5 dxc5 Rad1 Be6 Qc2",
     "title": [
      "Black challenges the center with ...c5",
      "سیاه با c5 مرکز را به چالش می‌کشد"
     ],
     "note": [
      "Exchange with the d4-pawn if you want to open lines. Black can recapture with d6; check the resulting pressure on the center and open d-file.",
      "اگر می‌خواهی خطوط را باز کنی با پیاده d4 تعویض کن. سیاه می‌تواند با d6 پس بگیرد؛ فشار مرکزی و ستون d حاصل را بررسی کن."
     ]
    }
   ]
  }
 },
 {
  "id": "english-b6",
  "side": "w",
  "name": [
   "English • Against ...b6 / Queen's fianchetto",
   "انگلیسی • مقابل b6 و فینکتوی وزیر"
  ],
  "line": "c4 b6 Nc3 Bb7 Nf3 e6 g3 Nf6 Bg2 Be7 O-O O-O d4 d5 cxd5 exd5 Ne5 Nbd7 Bf4 c6 Rc1 Rc8 Qa4 a6 Rfd1",
  "attackFrom": 9,
  "notes": [
   [
    "Control d5.",
    "d5 را کنترل کن."
   ],
   [
    "Develop and contest the center.",
    "توسعه بده و مرکز را کنترل کن."
   ],
   [
    "Develop the knight.",
    "اسب را توسعه بده."
   ],
   [
    "Prepare Bg2.",
    "Bg2 را آماده کن."
   ],
   [
    "Contest the long diagonal.",
    "با فیل قطر بلند را کنترل کن."
   ],
   [
    "Castle.",
    "قلعه برو."
   ],
   [
    "Occupy the center.",
    "مرکز را اشغال کن."
   ],
   [
    "Open the c-file for future pressure.",
    "ستون c را برای فشار آینده باز کن."
   ],
   [
    "Place the knight on e5, supported by d4.",
    "اسب را روی e5 بگذار؛ d4 از آن حمایت می‌کند."
   ],
   [
    "Develop and reinforce e5.",
    "توسعه بده و e5 را تقویت کن."
   ],
   [
    "Put the rook on c1 and target c6.",
    "رخ را به c1 ببر و c6 را هدف بگیر."
   ],
   [
    "Add pressure to c6 along a4-b5-c6.",
    "از قطر a4-b5-c6 فشار را روی c6 بیشتر کن."
   ],
   [
    "Put the other rook behind d4 to maintain the center.",
    "رخ دیگر را پشت d4 بگذار تا مرکز حفظ شود."
   ]
  ],
  "plan": [
   "Use the semi-open c-file and the a4 queen to pressure c6; e5 is an active square, not untouchable because ...Nxe5 is possible. Calculate captures on c6: a bishop and rook may defend it, so do not assume a pawn is free. If ...c5 comes, reassess the center.",
   "با ستون نیمه‌باز c و وزیر a4 به c6 فشار بیاور. e5 خانه فعال است اما Nxe5 ممکن است؛ اسب مصون نیست. گرفتن c6 را حساب کن چون فیل و رخ ممکن است از آن دفاع کنند. اگر c5 بازی شد مرکز را دوباره بررسی کن."
  ],
  "targets": [
   "c6",
   "e5",
   "d4"
  ],
  "alternatives": {
   "13": [
    {
     "line": "c5 d5 exd5 cxd5 d6 e4",
     "title": [
      "Black challenges d4 with ...c5",
      "سیاه با c5 به d4 فشار می‌آورد"
     ],
     "note": [
      "Advance d5 to gain space and restrict Black's pieces. Black can challenge the pawn with ...exd5; calculate the exchanges.",
      "d5 را پیش ببر تا فضا بگیری و مهره‌های سیاه را محدود کنی. سیاه می‌تواند با exd5 مقابله کند؛ تعویض را حساب کن."
     ]
    }
   ],
   "17": [
    {
     "line": "c6 Bf4 Nbd7 Rc1 Re8 e3",
     "title": [
      "Black reinforces d5 with ...c6",
      "سیاه با c6 از d5 حمایت می‌کند"
     ],
     "note": [
      "Bf4 develops and supports e5, but it is only a sample continuation. Bg5 is another developing option. The knight on e5 can be exchanged; do not assume the position is won.",
      "Bf4 اسب e5 را تقویت می‌کند و مهره را توسعه می‌دهد، اما فقط یک ادامه نمونه است. Bg5 هم گزینه توسعه دیگری است. اسب e5 قابل تعویض است؛ برتری قطعی فرض نکن."
     ]
    }
   ]
  }
 },
 {
  "id": "english-bb4",
  "side": "w",
  "name": [
   "English • Against early ...Bb4",
   "انگلیسی • مقابل Bb4 زودهنگام"
  ],
  "line": "c4 e5 Nc3 Nf6 g3 Bb4 Bg2 O-O Nf3 Nc6 O-O Re8 d3 Bxc3 bxc3 d6 e4 h6 Re1 Be6 Rb1 b6 Nd2 Qd7 Nf1",
  "attackFrom": 9,
  "notes": [
   [
    "Start with c4.",
    "با c4 شروع کن."
   ],
   [
    "Develop the knight.",
    "اسب را توسعه بده."
   ],
   [
    "Prepare Bg2.",
    "Bg2 را آماده کن."
   ],
   [
    "Develop the bishop.",
    "فیل را توسعه بده."
   ],
   [
    "Develop the other knight.",
    "اسب دیگر را توسعه بده."
   ],
   [
    "Castle first.",
    "اول قلعه برو."
   ],
   [
    "Support e4 and let Black decide about c3.",
    "e4 را حمایت کن و تصمیم تعویض c3 را به سیاه بسپار."
   ],
   [
    "Recapture and open the b-file; the bishop pair compensates for doubled pawns.",
    "پس بگیر و ستون b را باز کن؛ جفت فیل تا حدی جبران پیاده دوبل است."
   ],
   [
    "Build a strong e4 center.",
    "مرکز قوی e4 بساز."
   ],
   [
    "Support e4 with the rook.",
    "با رخ از e4 حمایت کن."
   ],
   [
    "Use the semi-open b-file against b7/b6.",
    "از ستون نیمه‌باز b علیه b7/b6 استفاده کن."
   ],
   [
    "Reroute the knight and clear f3 for the bishop's diagonal.",
    "مسیر اسب را عوض کن و f3 را برای قطر فیل آزاد کن."
   ],
   [
    "Prepare Ne3 or other useful knight routes; keep e4 safe.",
    "مسیر Ne3 یا خانه مناسب دیگر را آماده کن؛ e4 را امن نگه دار."
   ]
  ],
  "plan": [
   "The doubled c-pawns are a trade-off, not automatically good. Use Rb1 against b6, the bishop pair, and a possible d4 break after preparation. If the center closes, Ne3-d5 can be a route only when d5 is safe. Do not copy Rd1/Rc1 mechanically.",
   "پیاده‌های دوبل c یک بده‌بستان‌اند، نه مزیت قطعی. با Rb1 روی b6 فشار بیاور و از جفت فیل و پیشروی احتمالی d4 بعد از آماده‌سازی استفاده کن. اگر مرکز بسته شد Ne3-d5 در صورت امنیت d5 ممکن است. رخ‌ها را کورکورانه به d1 و c1 نبر."
  ],
  "targets": [
   "b6",
   "d5",
   "e4"
  ],
  "alternatives": {
   "13": [
    {
     "line": "d6 Bd2 Bxc3 Bxc3 Be6 b3",
     "title": [
      "Black keeps the bishop on b4",
      "سیاه فیل را در b4 نگه می‌دارد"
     ],
     "note": [
      "Develop Bd2 to support the c3-knight and prepare further central play. The bishop exchange is not mandatory.",
      "Bd2 بازی کن تا از اسب c3 حمایت کنی و بازی مرکزی را آماده کنی. تعویض فیل اجباری نیست."
     ]
    }
   ],
   "17": [
    {
     "line": "Bg4 h3 Bxf3 Bxf3 Qd7 Bg2",
     "title": [
      "Black pins or pressures the f3-knight",
      "سیاه به اسب f3 فشار می‌آورد"
     ],
     "note": [
      "Ask the bishop to decide with h3. Be aware that ...Bxf3 is possible; choose the recapture based on the position.",
      "با h3 فیل را وادار به تصمیم کن. Bxf3 ممکن است؛ براساس موقعیت نوع پس‌گیری را انتخاب کن."
     ]
    }
   ]
  }
 },
 {
  "id": "scandi-a5-v2",
  "side": "b",
  "name": [
   "Scandinavian • Queen to a5",
   "اسکاندیناوی • وزیر a5"
  ],
  "line": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O e6 Re1 Nbd7 Bd2 Qc7 Qe2 Bd6 h3 O-O Rad1 Rfe8 Bb3 h6 Bc1 e5 dxe5 Nxe5 Nxe5 Rxe5 Qf1 Rae8",
  "notes": [
   [
    "Challenge e4 immediately.",
    "فوراً با e4 مقابله کن."
   ],
   [
    "Recover the pawn with the queen.",
    "با وزیر پیاده را پس بگیر."
   ],
   [
    "Retreat to a5 when Nc3 attacks the queen.",
    "وقتی Nc3 وزیر را تهدید کرد به a5 برو."
   ],
   [
    "Develop the knight and control e4.",
    "اسب را توسعه بده و e4 را کنترل کن."
   ],
   [
    "Give the queen a retreat route and support the center.",
    "مسیر عقب‌نشینی وزیر و حمایت مرکز."
   ],
   [
    "Develop the bishop before ...e6 blocks it.",
    "قبل از بسته شدن مسیر فیل با e6 آن را توسعه بده."
   ],
   [
    "Open the dark-squared bishop and stabilize the center.",
    "راه فیل سیاه‌خانه را باز و مرکز را محکم کن."
   ],
   [
    "Develop the remaining knight.",
    "اسب دیگر را توسعه بده."
   ],
   [
    "Move the queen to c7 before a discovered attack from Bd2 and Nc3.",
    "وزیر را پیش از حمله کشفی فیل d2 و اسب c3 به c7 منتقل کن."
   ],
   [
    "Develop the bishop toward the kingside and support e5.",
    "فیل را به سمت جناح شاه توسعه بده و e5 را حمایت کن."
   ],
   [
    "Castle before opening the center.",
    "قبل از باز کردن مرکز قلعه برو."
   ],
   [
    "Put the f-rook behind the e6-pawn to prepare ...e5.",
    "رخ f را پشت پیاده e6 قرار بده تا e5 آماده شود."
   ],
   [
    "Prevent an easy Ng5; check White's threats before pushing the center.",
    "از Ng5 آسان جلوگیری کن؛ قبل از پیشروی مرکزی تهدیدهای سفید را بررسی کن."
   ],
   [
    "White's bishop retreats; break with ...e5 to challenge d4. The bishop, knight and rook support the break.",
    "فیل سفید عقب رفته؛ با e5 به d4 فشار بیاور. فیل، اسب و رخ از پیشروی حمایت می‌کنند."
   ],
   [
    "Recapture on e5 with the d7-knight; activate the center.",
    "با اسب d7 در e5 پس بگیر و مرکز را فعال کن."
   ],
   [
    "Recapture with the rook; the e-file is now open.",
    "با رخ پس بگیر؛ ستون e اکنون باز است."
   ],
   [
    "Bring the other rook to e8 and double on the open file.",
    "رخ دیگر را به e8 ببر و رخ‌ها را در ستون باز دوبل کن."
   ]
  ],
  "plan": [
   "After ...Qc7, ...Bd6 and castling, prepare ...e5 with ...Rfe8. In this example central exchanges open the e-file for both black rooks. Pressure e1/e2 and look for a safe invasion only after calculating exchanges; White's Re1 and Qf1 can resist. If ...e5 is not safe, improve your pieces or prepare ...c5 instead. Do not force a kingside sacrifice.",
   "بعد از Qc7 و Bd6 و قلعه، با Rfe8 پیشروی e5 را آماده کن. در این نمونه تعویض‌های مرکزی ستون e را برای دو رخ سیاه باز می‌کنند. به e1 و e2 فشار بیاور و فقط پس از محاسبه تعویض‌ها نفوذ کن؛ رخ e1 و وزیر f1 سفید می‌توانند مقاومت کنند. اگر e5 امن نبود، مهره‌ها را بهتر کن یا c5 را آماده کن. قربانی اجباری در جناح شاه نده."
  ],
  "attackFrom": 12,
  "targets": [
   "e1",
   "e2",
   "e5",
   "e8"
  ],
  "alternatives": {
   "6": [
    {
     "line": "b4 Qxb4 Rb1 Qd6 Nf3 Nf6",
     "title": [
      "Leonhardt Gambit: White attacks the queen with b4",
      "گامبی لئونهارت: سفید با b4 به وزیر حمله می‌کند"
     ],
     "note": [
      "...Qxb4 is a known response to this gambit. Be ready for 5.Rb1 attacking the queen; ...Qd6 is a known retreat. The extra pawn is not worth trapping your queen. Develop promptly afterward.",
      "Qxb4 پاسخ شناخته‌شده به این گامبی است. مراقب 5.Rb1 و حمله به وزیر باش؛ Qd6 عقب‌نشینی شناخته‌شده‌ای است. ارزش پیاده اضافی به گیر افتادن وزیر نیست. سپس سریع توسعه بده."
     ]
    }
   ],
   "10": [
    {
     "line": "Ne5 Bf5 Bc4 e6 O-O Nbd7",
     "title": [
      "White centralizes the knight instead of Bc4",
      "سفید به جای Bc4 اسب را مرکزی می‌کند"
     ],
     "note": [
      "...Bf5 is a developing option before ...e6, not a forced best reply. White's Ne5 can create threats against the queen or f7; check Nc4 and other knight moves, and consider alternatives before committing.",
      "Bf5 یک گزینه توسعه قبل از e6 است، نه پاسخ قطعی برتر. اسب e5 سفید می‌تواند تهدیدهایی علیه وزیر یا f7 ایجاد کند؛ Nc4 و حرکت‌های دیگر اسب را بررسی کن و پیش از انتخاب پاسخ، گزینه‌های دیگر را هم بسنج."
     ]
    }
   ],
   "28": [
    {
     "line": "d5 cxd5 Bxd5 Nxd5 Rxd5 Nf6",
     "title": [
      "White advances d5 instead of exchanging on e5",
      "سفید به جای تعویض e5، d5 پیش می‌رود"
     ],
     "note": [
      "Challenge the advanced pawn with the c6-pawn. White can recapture, so calculate the center before assuming a gain.",
      "با پیاده c6 پیاده پیشرفته را به چالش بکش. سفید امکان پس‌گیری دارد؛ قبل از فرض سود، مرکز را حساب کن."
     ]
    }
   ]
  }
 },
 {
  "id": "scandi-d8-v2",
  "side": "b",
  "name": [
   "Scandinavian • Valencian Variation (Qd8)",
   "اسکاندیناوی • شاخه والنسیایی (Qd8)"
  ],
  "line": "e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O e6 Re1 Be7 Ne5 O-O Be3 Nbd7 Nxd7 Qxd7 Qe2 b5 Bb3 a5 a4 b4 Nb1 c5 dxc5 Qc6 Bc4 Bxc5 Bxc5 Qxc5 Nd2 Rfd8",
  "notes": [
   [
    "Challenge the center.",
    "با مرکز مقابله کن."
   ],
   [
    "Recover the pawn.",
    "پیاده را پس بگیر."
   ],
   [
    "Return the queen home and avoid further attacks.",
    "وزیر را به خانه اولیه برگردان."
   ],
   [
    "Develop a knight.",
    "اسب را توسعه بده."
   ],
   [
    "Build a stable pawn structure.",
    "ساختار پیاده‌ای محکم بساز."
   ],
   [
    "Develop outside the pawn chain.",
    "فیل را خارج از زنجیره پیاده توسعه بده."
   ],
   [
    "Open the other bishop.",
    "راه فیل دیگر را باز کن."
   ],
   [
    "Develop the remaining bishop and prepare to castle.",
    "فیل باقی‌مانده را توسعه بده و قلعه را آماده کن."
   ],
   [
    "Secure the king before expanding.",
    "قبل از پیشروی شاه را امن کن."
   ],
   [
    "Challenge the advanced e5-knight with ...Nbd7.",
    "با Nbd7 اسب پیشرفته e5 را به چالش بکش."
   ],
   [
    "Recapture with the queen, which now helps control the d-file.",
    "با وزیر پس بگیر تا در کنترل ستون d کمک کند."
   ],
   [
    "The c6-pawn supports ...b5; attack the c4-bishop with tempo.",
    "پیاده c6 از b5 حمایت می‌کند؛ با تمپو به فیل c4 حمله کن."
   ],
   [
    "Support a future ...b4 and gain queenside space.",
    "b4 آینده را حمایت کن و در جناح وزیر فضا بگیر."
   ],
   [
    "Attack the c3-knight with a supported pawn.",
    "با پیاده حمایت‌شده اسب c3 را تهدید کن."
   ],
   [
    "The knight retreats; use ...c5 to challenge d4 and open lines.",
    "اسب عقب می‌رود؛ با c5 به d4 فشار بیاور و خطوط را باز کن."
   ],
   [
    "Position the queen to support recapture on c5 and pressure g2.",
    "وزیر را برای حمایت از پس‌گیری c5 و فشار روی g2 مستقر کن."
   ],
   [
    "Recapture with the bishop, supported by the queen.",
    "با فیل پس بگیر؛ وزیر از آن حمایت می‌کند."
   ],
   [
    "Recapture with the queen; the d-file is open.",
    "با وزیر پس بگیر؛ ستون d باز است."
   ],
   [
    "Bring the f-rook to the open d-file to pressure the knight and contest d1.",
    "رخ f را به ستون باز d ببر تا به اسب فشار بیاوری و برای d1 رقابت کنی."
   ]
  ],
  "plan": [
   "The quiet queen retreat ...Qd8 gives you time to finish development. In this example ...b5 and ...b4 gain tempi against Bc4 and Nc3, then ...c5 opens the center. Use ...Rfd8 to contest the d-file. This is a sample, not a universal pawn storm: if White can punish your queenside expansion, prefer development and a prepared ...c5 or ...e5.",
   "عقب‌نشینی آرام Qd8 فرصت تکمیل گسترش را می‌دهد. در این نمونه b5 و b4 با حمله به فیل c4 و اسب c3 تمپو می‌گیرند و سپس c5 مرکز را باز می‌کند. با Rfd8 برای ستون d بجنگ. این پیشروی همیشه درست نیست؛ اگر سفید می‌تواند پیشروی جناح وزیر را تنبیه کند، توسعه و c5 یا e5 آماده را ترجیح بده."
  ],
  "attackFrom": 12,
  "targets": [
   "d2",
   "d1",
   "d8",
   "b4"
  ],
  "alternatives": {
   "6": [
    {
     "line": "Nf3 Nf6 d4 c6 Bc4 Bf5",
     "title": [
      "White develops Nf3 before d4",
      "سفید قبل از d4 اسب f3 را توسعه می‌دهد"
     ],
     "note": [
      "Develop your knight and control e4. With the queen safe on d8, you can complete development without a premature queen move.",
      "اسب را توسعه بده و e4 را کنترل کن. با وزیر امن در d8 می‌توانی بدون حرکت زودهنگام وزیر توسعه را کامل کنی."
     ]
    }
   ],
   "12": [
    {
     "line": "Ne5 e6 O-O Nbd7 Nxd7 Qxd7",
     "title": [
      "White puts the knight on e5 before castling",
      "سفید پیش از قلعه اسب را به e5 می‌برد"
     ],
     "note": [
      "Complete the pawn structure and free the f8-bishop. Challenge the knight with ...Nbd7 as appropriate.",
      "ساختار پیاده‌ای را کامل و راه فیل f8 را باز کن. در شرایط مناسب با Nbd7 اسب را به چالش بکش."
     ]
    }
   ],
   "24": [
    {
     "line": "Bxb5 cxb5 Nxb5 Rab8 c4 a6",
     "title": [
      "White sacrifices the bishop on b5",
      "سفید فیل را در b5 قربانی می‌کند"
     ],
     "note": [
      "The c6-pawn defends b5. Recapture the bishop; White has given a piece for a pawn, so check for any tactical compensation before assuming the position is won.",
      "پیاده c6 از b5 دفاع می‌کند. فیل را پس بگیر؛ سفید مهره‌ای در برابر پیاده داده است، پس قبل از فرض برد، جبران تاکتیکی احتمالی را بررسی کن."
     ]
    }
   ]
  }
 },
 {
  "id": "scandi-advance-v2",
  "side": "b",
  "name": [
   "Scandinavian • If White plays e5",
   "اسکاندیناوی • اگر سفید e5 بازی کرد"
  ],
  "line": "e4 d5 e5 c5 Nf3 Nc6 Bb5 Bg4 O-O e6 c3 Ne7 d4 cxd4 cxd4 a6 Be2 Nf5 Nc3 Be7 Be3 O-O h3 Bxf3 Bxf3 Qb6 Qd2 Nfxd4 Bxd4 Qxd4 Qxd4 Nxd4",
  "notes": [
   [
    "Challenge e4.",
    "e4 را به چالش بکش."
   ],
   [
    "Attack the base of the advanced pawn chain with c5.",
    "با c5 پایه زنجیره پیاده‌ها را هدف بگیر."
   ],
   [
    "Increase pressure on d4.",
    "فشار روی d4 را بیشتر کن."
   ],
   [
    "Develop the bishop before e6.",
    "فیل را قبل از e6 توسعه بده."
   ],
   [
    "Support d5 and open the other bishop.",
    "d5 را حمایت کن و راه فیل دیگر را باز کن."
   ],
   [
    "Develop the knight via e7; f5 is a useful square against a d4-pawn.",
    "اسب را از e7 توسعه بده؛ f5 خانه خوبی علیه پیاده d4 است."
   ],
   [
    "White has built a d4/e5 chain; exchange on d4 to pressure its base.",
    "سفید زنجیره d4/e5 ساخته؛ در d4 تعویض کن تا پایه زنجیره زیر فشار بماند."
   ],
   [
    "Attack the bishop on b5 and remove its pin on c6.",
    "به فیل b5 حمله کن و آچمز اسب c6 را برطرف کن."
   ],
   [
    "Place the knight on f5 to attack d4.",
    "اسب را در f5 مستقر کن تا به d4 فشار بیاورد."
   ],
   [
    "Develop the bishop and prepare to castle.",
    "فیل را توسعه بده و قلعه را آماده کن."
   ],
   [
    "Secure your king.",
    "شاه را امن کن."
   ],
   [
    "Exchange on f3 to remove one defender of d4; reassess the bishop-pair trade-off.",
    "در f3 تعویض کن تا یکی از مدافعان d4 حذف شود؛ دادن جفت فیل را هم در نظر بگیر."
   ],
   [
    "Attack both d4 and b2 with the queen; both knights also attack d4.",
    "با وزیر هم d4 و هم b2 را تهدید کن؛ هر دو اسب نیز به d4 حمله می‌کنند."
   ],
   [
    "White's Qd2 does not solve the pressure: capture d4 with the f5-knight. Calculate the exchange sequence first.",
    "Qd2 سفید فشار را حل نمی‌کند؛ با اسب f5 پیاده d4 را بگیر. ابتدا ترتیب تعویض‌ها را حساب کن."
   ],
   [
    "Recapture the bishop with the queen; the c6-knight protects d4.",
    "با وزیر فیل را پس بگیر؛ اسب c6 از d4 حمایت می‌کند."
   ],
   [
    "Recapture the queen with the knight. Black has won a pawn in this sample line.",
    "با اسب وزیر را پس بگیر. سیاه در این شاخه نمونه یک پیاده برده است."
   ]
  ],
  "plan": [
   "Against e5, do not bring the queen out early. Attack the base of the pawn chain with ...c5; once d4 exists, coordinate ...Nc6, ...Nf5 and ...Qb6 against it. In this example White's Qd2 allows a concrete capture sequence winning a pawn. After queen exchanges, centralize the rooks and exploit the extra pawn. If White defends d4 adequately, do not force the capture; consider ...f6 against e5 only when safe.",
   "مقابل e5 وزیر را زود بیرون نیاور. با c5 پایه زنجیره را هدف بگیر؛ وقتی d4 شکل گرفت، Nc6 و Nf5 و Qb6 را علیه آن هماهنگ کن. در این نمونه Qd2 سفید اجازه یک ترکیب مشخص برای برد پیاده را می‌دهد. بعد از تعویض وزیرها رخ‌ها را مرکزی کن و از پیاده اضافی استفاده کن. اگر سفید از d4 کافی دفاع کرد، گرفتن را تحمیل نکن؛ f6 علیه e5 را فقط در شرایط امن بررسی کن."
  ],
  "attackFrom": 6,
  "targets": [
   "d4",
   "e5",
   "b2"
  ],
  "alternatives": {
   "4": [
    {
     "line": "d4 cxd4 Qxd4 Nc6 Qd1 Bf5",
     "title": [
      "White forms a d4/e5 pawn chain",
      "سفید زنجیره d4 و e5 می‌سازد"
     ],
     "note": [
      "Exchange on d4 to challenge the base. If White recaptures, develop ...Nc6 and increase pressure on d4.",
      "در d4 تعویض کن تا پایه زنجیره را هدف بگیری. در صورت پس‌گیری سفید، Nc6 را توسعه بده و فشار را افزایش بده."
     ]
    }
   ],
   "14": [
    {
     "line": "Nxd4 Bxd1 Rxd1 Ng6 Bxc6+ bxc6",
     "title": [
      "White forgets the queen behind the knight",
      "سفید وزیر پشت اسب را فراموش می‌کند"
     ],
     "note": [
      "The bishop on g4 attacks d1 through f3 and e2. When the f3-knight captures on d4, the bishop can take the queen. This is a relative pin, not an illegal knight move.",
      "فیل g4 از مسیر f3 و e2 به d1 نگاه دارد. وقتی اسب f3 در d4 می‌گیرد، فیل می‌تواند وزیر را بزند. این آچمزی نسبی است؛ حرکت اسب غیرقانونی نیست."
     ]
    }
   ],
   "26": [
    {
     "line": "Na4 Qa5 b3 Rac8 Bd2 Qd8",
     "title": [
      "White attacks the queen with Na4",
      "سفید با Na4 وزیر را تهدید می‌کند"
     ],
     "note": [
      "...Qa5 is a possible retreat from Na4, not a forced best move. The immediate attack on d4 from b6 is lost; reassess the center and White's threats before choosing the queen's square.",
      "Qa5 یک عقب‌نشینی ممکن در برابر Na4 است، نه بهترین حرکت قطعی. فشار مستقیم وزیر b6 روی d4 از بین می‌رود؛ پیش از انتخاب خانه وزیر، مرکز و تهدیدهای سفید را دوباره بررسی کن."
     ]
    }
   ]
  }
 },
 {
  "id": "scandi-modern-d4",
  "side": "b",
  "name": [
   "Scandinavian Modern • Marshall Variation",
   "اسکاندیناوی مدرن • شاخه مارشال"
  ],
  "line": "e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7 Be2 O-O O-O Nc6 Be3 Bg4 Qd2 Bxf3 Bxf3 Nxc4 Qe2 Nxe3 fxe3 e5",
  "attackFrom": 9,
  "notes": [
   [
    "Challenge e4 with d5.",
    "با d5 به e4 پاسخ بده."
   ],
   [
    "Develop the knight instead of recapturing with the queen. Threaten to recover d5.",
    "به جای پس‌گیری با وزیر، اسب را توسعه بده؛ پیاده d5 را هدف بگیر."
   ],
   [
    "Recover the pawn with the knight and occupy the center.",
    "با اسب پیاده را پس بگیر و مرکز را اشغال کن."
   ],
   [
    "Prepare Bg7 and a safe castle.",
    "Bg7 و قلعه امن را آماده کن."
   ],
   [
    "White's c4 attacks d5; retreat to b6, where the knight targets c4.",
    "c4 سفید به اسب d5 حمله می‌کند؛ به b6 برو تا c4 را هدف بگیری."
   ],
   [
    "Develop the bishop on the long diagonal, toward d4.",
    "فیل را روی قطر بلند توسعه بده تا به d4 نگاه کند."
   ],
   [
    "Castle to secure the king.",
    "برای امنیت شاه قلعه برو."
   ],
   [
    "Develop the other knight and increase pressure on d4.",
    "اسب دیگر را توسعه بده و فشار روی d4 را افزایش بده."
   ],
   [
    "Develop the bishop and pressure the knight on f3.",
    "فیل را توسعه بده و روی اسب f3 فشار بیاور."
   ],
   [
    "In this model position, exchange on f3 to exploit White's loose c4-pawn and queen/bishop alignment.",
    "در این وضعیت نمونه، در f3 تعویض کن تا از پیاده بی‌دفاع c4 و موقعیت وزیر و فیل سفید استفاده کنی."
   ],
   [
    "Capture c4: the b6-knight forks the queen on d2 and bishop on e3.",
    "c4 را بگیر؛ اسب b6 هم‌زمان وزیر d2 و فیل e3 را تهدید می‌کند."
   ],
   [
    "After the queen retreats, exchange the knight for the bishop. Black has gained a pawn in the sample.",
    "پس از عقب‌نشینی وزیر، اسب را با فیل تعویض کن؛ سیاه در این نمونه یک پیاده برده است."
   ],
   [
    "Challenge d4 with e5; the g7-bishop and c6-knight support central play.",
    "با e5 مرکز d4 را به چالش بکش؛ فیل g7 و اسب c6 از بازی مرکزی حمایت می‌کنند."
   ]
  ],
  "plan": [
   "Unlike the queen-recapture Scandinavian, ...Nf6 prioritizes development. Against 3.d4, ...Nxd5 recovers the pawn. If White pushes c4, the knight can retreat to b6 and attack c4. Finish ...Bg7, ...O-O and ...Nc6. Pressure d4 with ...e5 or ...c5 when safe; the sample ...Bxf3 and ...Nxc4 fork is only available after White's specific mistake. Never assume c4 is always free.",
   "برخلاف اسکاندیناوی با وزیر، Nf6 اولویت را به توسعه می‌دهد. مقابل d4 با Nxd5 پیاده را پس بگیر. اگر سفید c4 بازی کرد، اسب می‌تواند به b6 برود و c4 را هدف بگیرد. Bg7، قلعه و Nc6 را تکمیل کن. با e5 یا c5 در شرایط امن به d4 فشار بیاور. ترکیب Bxf3 و Nxc4 فقط پس از اشتباه مشخص سفید ممکن است؛ c4 همیشه رایگان نیست."
  ],
  "targets": [
   "d4",
   "c4",
   "e5",
   "g7"
  ],
  "alternatives": {
   "4": [
    {
     "line": "Nc3 Nxd5 Nxd5 Qxd5 d4 Nc6",
     "title": [
      "White develops Nc3 instead of d4",
      "سفید به جای d4 اسب c3 را توسعه می‌دهد"
     ],
     "note": [
      "Recover the pawn with the knight. If White exchanges on d5, the queen can recapture; check the resulting position.",
      "با اسب پیاده را پس بگیر. اگر سفید در d5 تعویض کرد، وزیر می‌تواند پس بگیرد؛ موقعیت بعدی را بررسی کن."
     ]
    }
   ],
   "8": [
    {
     "line": "Nc3 Bg7 Nxd5 Qxd5 Be2 O-O",
     "title": [
      "White develops Nc3 rather than pushing c4",
      "سفید به جای c4 اسب را توسعه می‌دهد"
     ],
     "note": [
      "Develop Bg7 and castle; the d5-knight does not need to retreat unless threatened.",
      "Bg7 را توسعه بده و قلعه را آماده کن؛ تا وقتی اسب d5 تهدید نشده، عقب‌نشینی لازم نیست."
     ]
    }
   ],
   "18": [
    {
     "line": "h3 Bxf3 Bxf3 e5 dxe5 Nxe5",
     "title": [
      "White asks the bishop to retreat",
      "سفید با h3 فیل را تهدید می‌کند"
     ],
     "note": [
      "Exchange on f3 if it helps central pressure. White may recapture with a bishop or pawn; the later fork is not automatic.",
      "اگر به فشار مرکزی کمک می‌کند در f3 تعویض کن. سفید ممکن است با فیل یا پیاده پس بگیرد؛ چنگال بعدی خودکار نیست."
     ]
    }
   ]
  }
 },
 {
  "id": "scandi-modern-c4",
  "side": "b",
  "name": [
   "Scandinavian Modern • Panov Transfer",
   "اسکاندیناوی مدرن • انتقال پانوف"
  ],
  "line": "e4 d5 exd5 Nf6 c4 c6 d4 cxd5 Nc3 Nc6 Nf3 Bg4 cxd5 Nxd5 Be2 e6 O-O Be7 h3 Bh5 Re1 O-O Nxd5 Qxd5 Be3 Rfd8",
  "attackFrom": 12,
  "notes": [
   [
    "Challenge e4.",
    "e4 را به چالش بکش."
   ],
   [
    "Develop instead of using the queen.",
    "به‌جای وزیر، اسب را توسعه بده."
   ],
   [
    "White protects d5 with c4; challenge it with ...c6. White may accept a gambit, so this is not a guaranteed recapture.",
    "سفید با c4 از d5 محافظت کرده؛ با c6 به آن فشار بیاور. سفید ممکن است گامبی را بپذیرد، پس بازپس‌گیری تضمینی نیست."
   ],
   [
    "After White plays d4, recapture with the c-pawn.",
    "بعد از d4 سفید با پیاده c پس بگیر."
   ],
   [
    "Develop the knight and pressure d4.",
    "اسب را توسعه بده و روی d4 فشار بیاور."
   ],
   [
    "Develop the bishop outside the pawn chain and pressure f3.",
    "فیل را خارج از زنجیره پیاده توسعه بده و به f3 فشار بیاور."
   ],
   [
    "Recover d5 with the f6-knight after the central exchange.",
    "بعد از تعویض مرکزی با اسب f6 در d5 پس بگیر."
   ],
   [
    "Support the knight and open the dark-squared bishop.",
    "از اسب حمایت کن و راه فیل سیاه‌خانه را باز کن."
   ],
   [
    "Develop the bishop for castling.",
    "فیل را برای قلعه توسعه بده."
   ],
   [
    "Keep the bishop active rather than retreating passively.",
    "فیل را فعال نگه دار و منفعلانه عقب نرو."
   ],
   [
    "Castle before opening more lines.",
    "قبل از باز کردن خطوط بیشتر قلعه برو."
   ],
   [
    "Recapture with the queen; it attacks the isolated d4-pawn.",
    "با وزیر پس بگیر؛ پیاده ایزوله d4 را هدف می‌گیرد."
   ],
   [
    "Bring the rook to the semi-open d-file behind the queen; increase pressure on d4.",
    "رخ را به ستون نیمه‌باز d پشت وزیر ببر تا فشار روی d4 بیشتر شود."
   ]
  ],
  "plan": [
   "After ...Nf6, 3.c4 defends the extra pawn. The ...c6 response can transpose into a Panov-style isolated queen's pawn structure if White plays d4 and exchanges. Target d4 with queen and rook, consider ...Nb4 or ...Bf6 if justified, and blockade the pawn if it advances. If White accepts the ...c6 gambit with dxc6, this exact plan does not apply; develop and assess compensation instead.",
   "بعد از Nf6، حرکت c4 از پیاده اضافی محافظت می‌کند. پاسخ c6 در صورت d4 و تعویض‌های سفید می‌تواند به ساختار پیاده ایزوله پانوف برسد. با وزیر و رخ به d4 فشار بیاور، Nb4 یا Bf6 را در شرایط مناسب بررسی کن و اگر پیاده پیشروی کرد آن را مهار کن. اگر سفید گامبی c6 را با dxc6 پذیرفت، این نقشه دقیق دیگر برقرار نیست؛ توسعه و جبران پیاده را بررسی کن."
  ],
  "targets": [
   "d4",
   "d5",
   "d8"
  ],
  "alternatives": {
   "6": [
    {
     "line": "dxc6 Nxc6 Nc3 e5 Nf3 Bc5",
     "title": [
      "White accepts the c6 gambit",
      "سفید گامبی c6 را می‌پذیرد"
     ],
     "note": [
      "Develop the b8-knight by recapturing on c6. Black remains a pawn down but gains development; compensation must be assessed.",
      "با اسب b8 در c6 پس بگیر و توسعه بده. سیاه هنوز یک پیاده کمتر دارد اما در توسعه جبران می‌گیرد؛ کافی بودن جبران را بررسی کن."
     ]
    }
   ],
   "12": [
    {
     "line": "Be2 e6 O-O Be7 cxd5 Nxd5",
     "title": [
      "White develops instead of exchanging on d5",
      "سفید به جای تعویض d5 فیل را توسعه می‌دهد"
     ],
     "note": [
      "...e6 supports d5 and opens the bishop's path. This is a positional option, not a forced best response; check whether a queen check on a5 or a central exchange is stronger in the exact position.",
      "e6 از d5 حمایت و راه فیل را باز می‌کند. این گزینه پوزیسیونی است، نه پاسخ قطعی برتر؛ در همان وضعیت بررسی کن آیا کیش وزیر از a5 یا تعویض مرکزی بهتر است."
     ]
    }
   ]
  }
 },
 {
  "id": "nimzo",
  "side": "b",
  "name": [
   "Nimzo-Indian • Rubinstein System",
   "نیمزو ایندین • سیستم روبینشتاین"
  ],
  "line": "d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6",
  "notes": [
   [
    "Control e4 and keep your options open.",
    "e4 را کنترل کن و انتخاب‌ها را باز نگه دار."
   ],
   [
    "White has played c4; prepare Bb4 if Nc3 follows.",
    "سفید c4 بازی کرده؛ برای Bb4 در صورت Nc3 آماده شو."
   ],
   [
    "Pin the c3-knight to the king and restrain e4.",
    "اسب c3 را به شاه آچمز کن و e4 را مهار کن."
   ],
   [
    "Secure the king.",
    "شاه را امن کن."
   ],
   [
    "Fight for the center with d5.",
    "با d5 برای مرکز بجنگ."
   ],
   [
    "Pressure d4 with c5. White may castle, capture on c5 or capture on d5. Explore the short examples below, then return to the main line.",
    "با c5 روی d4 فشار بیاور. سفید ممکن است قلعه برود یا در c5 یا d5 بگیرد. نمونه‌های کوتاه پایین را ببین و سپس به خط اصلی برگرد."
   ],
   [
    "Develop the other knight.",
    "اسب دیگر را توسعه بده."
   ]
  ],
  "plan": [
   "Against c4 and Nc3, use ...Bb4 and pressure e4/d4. Exchange on c3 only when justified; doubled c-pawns are a possible target, not a guaranteed advantage.",
   "در مقابل c4 و Nc3 با Bb4 روی e4 و d4 فشار بیاور. فقط در صورت توجیه فیل را با اسب c3 تعویض کن؛ پیاده دوبل به‌خودی‌خود برتری قطعی نیست."
  ],
  "alternatives": {
   "12": [
    {
     "line": "dxc5 Bxc5 O-O Nc6 a3 a5",
     "title": [
      "If White captures on c5",
      "اگر سفید پیاده c5 را بگیرد"
     ],
     "note": [
      "...Bxc5 immediately recovers the pawn; material is equal and the bishop is active. ...dxc4 is another tactical candidate, so Bxc5 is a simple sample reply, not necessarily best. White's capture is playable.",
      "Bxc5 فوراً پیاده را پس می‌گیرد؛ تعداد پیاده‌ها برابر و فیل فعال است. dxc4 هم گزینه تاکتیکی دیگری است، بنابراین Bxc5 پاسخ نمونه ساده است نه لزوماً بهترین. گرفتن سفید قابل بازی است."
     ]
    },
    {
     "line": "cxd5 exd5 O-O Nc6 a3 Bxc3",
     "title": [
      "If White captures on d5",
      "اگر سفید پیاده d5 را بگیرد"
     ],
     "note": [
      "...exd5 recaptures and retains central presence; ...Qxd5 is another possible recapture, but queen exposure must be checked. Develop ...Nc6 if safe; if c-pawns disappear later, watch the isolated d5-pawn.",
      "exd5 پیاده را پس می‌گیرد و حضور مرکزی را حفظ می‌کند؛ Qxd5 هم پس‌گیری ممکن دیگری است، اما امنیت وزیر را بررسی کن. در شرایط امن Nc6 را توسعه بده؛ اگر پیاده‌های c بعداً تعویض شدند، مراقب d5 ایزوله باش."
     ]
    },
    {
     "line": "Bxh7+ Nxh7 O-O Nc6 a3 Ba5",
     "title": [
      "If White sacrifices on h7 prematurely",
      "اگر سفید زودهنگام در h7 قربانی بدهد"
     ],
     "note": [
      "The f6-knight can capture the bishop on h7. Do not automatically take with the king; check White's follow-up threats. White has given a bishop for a pawn here, so the sacrifice needs concrete compensation.",
      "اسب f6 می‌تواند فیل را در h7 بگیرد. شاه را بی‌دلیل برای پس گرفتن جلو نبر؛ تهدیدهای بعدی سفید را بررسی کن. سفید در این لحظه فیل در برابر پیاده داده و برای توجیه قربانی به جبران مشخص نیاز دارد."
     ]
    }
   ]
  }
 },
 {
  "id": "qgd",
  "side": "b",
  "name": [
   "Queen's Gambit Declined • Nf3 instead of Nc3",
   "گامبی وزیر پذیرفته‌نشده • Nf3 به‌جای Nc3"
  ],
  "line": "d4 Nf6 c4 e6 Nf3 d5 Nc3 Be7 Bg5 O-O e3 h6 Bh4 Nbd7",
  "notes": [
   [
    "Start flexibly with Nf6.",
    "با Nf6 انعطاف‌پذیر شروع کن."
   ],
   [
    "Prepare the Indian defense.",
    "دفاع هندی را آماده کن."
   ],
   [
    "No knight on c3 yet; use d5 instead of forcing the Nimzo.",
    "هنوز اسب روی c3 نیست؛ به‌جای نیمزو، d5 بازی کن."
   ],
   [
    "Develop the bishop.",
    "فیل را توسعه بده."
   ],
   [
    "Castle.",
    "قلعه برو."
   ],
   [
    "Ask the bishop to choose.",
    "فیل سفید را وادار به انتخاب کن."
   ],
   [
    "Develop the knight.",
    "اسب را توسعه بده."
   ]
  ],
  "plan": [
   "When White avoids the Nimzo, this is a reliable alternative. Develop, support d5 and look for the ...c5 or ...e5 break when the position allows.",
   "وقتی سفید از نیمزو اجتناب کرد، این دفاع جایگزین است. توسعه بده، d5 را حمایت کن و در زمان مناسب c5 یا e5 را بررسی کن."
  ],
  "alternatives": {
   "6": [
    {
     "line": "cxd5 exd5 Nc3 c6 Bg5 Be7",
     "title": [
      "White chooses the Exchange Variation",
      "سفید شاخه تعویضی را انتخاب می‌کند"
     ],
     "note": [
      "Recapture with the e6-pawn. This can lead to a Carlsbad structure after the appropriate c-pawn development or exchanges; play according to the actual pawn structure.",
      "با پیاده e6 پس بگیر. بعد از گسترش یا تعویض مناسب پیاده c ممکن است ساختار کارلسباد ایجاد شود؛ براساس ساختار واقعی پیاده‌ها بازی کن."
     ]
    }
   ],
   "10": [
    {
     "line": "Bxf6 Bxf6 e3 c6 Bd3 Nd7",
     "title": [
      "White exchanges the f6-knight",
      "سفید اسب f6 را تعویض می‌کند"
     ],
     "note": [
      "Recapture with the bishop from e7, preserving the pawn structure and bishop pair. Develop the remaining knight.",
      "با فیل e7 پس بگیر تا ساختار پیاده‌ای و جفت فیل حفظ شود. اسب دیگر را توسعه بده."
     ]
    }
   ]
  }
 },
 {
  "id": "london",
  "side": "b",
  "name": [
   "Against London • King's Indian setup",
   "مقابل لندن • آرایش کینگز ایندین"
  ],
  "line": "d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 O-O c5 c3 Nc6",
  "notes": [
   [
    "Control e4 and wait for White's setup.",
    "e4 را کنترل کن و آرایش سفید را ببین."
   ],
   [
    "Bf4 reveals the London; prepare Bg7.",
    "Bf4 نشانه لندن است؛ فیل g7 را آماده کن."
   ],
   [
    "Develop on the long diagonal.",
    "فیل را روی قطر بلند توسعه بده."
   ],
   [
    "Castle before central action.",
    "پیش از درگیری مرکزی قلعه برو."
   ],
   [
    "Control e5 and keep the center flexible.",
    "e5 را کنترل کن و مرکز را منعطف نگه دار."
   ],
   [
    "Challenge d4 with c5 in this position.",
    "در این وضعیت با c5 به d4 فشار بیاور."
   ],
   [
    "Develop and increase central pressure.",
    "توسعه بده و فشار مرکز را زیاد کن."
   ]
  ],
  "plan": [
   "This is a King's Indian-style setup against the London, not a standard KID move order. Look for ...c5 or ...e5 based on the position. Watch White's pressure on h7 and do not play a routine kingside attack.",
   "این آرایش شبیه کینگز ایندین در برابر لندن است، نه ترتیب استاندارد آن. براساس وضعیت c5 یا e5 را بررسی کن و مراقب فشار سفید روی h7 باش."
  ],
  "alternatives": {
   "4": [
    {
     "line": "Nc3 Bg7 e4 d6 Nf3 O-O",
     "title": [
      "White develops Nc3 instead of e3",
      "سفید به جای e3 اسب c3 را توسعه می‌دهد"
     ],
     "note": [
      "Continue Bg7 and prepare castling. Watch e4 and adapt if White chooses a more central setup.",
      "Bg7 را تکمیل و قلعه را آماده کن. مراقب e4 باش و در صورت آرایش مرکزی سفید برنامه را تغییر بده."
     ]
    }
   ],
   "12": [
    {
     "line": "dxc5 dxc5 Qxd8 Rxd8 Nc3 Nc6",
     "title": [
      "White captures the c5-pawn",
      "سفید پیاده c5 را می‌گیرد"
     ],
     "note": [
      "Recapture with the d6-pawn. Both d-pawns are gone, opening the d-file, so be aware of possible queen exchanges and rook pressure.",
      "با پیاده d6 پس بگیر. هر دو پیاده d حذف می‌شوند و ستون d باز می‌شود؛ مراقب تعویض وزیرها و فشار رخ باش."
     ]
    }
   ]
  }
 },
 {
  "id": "london-late",
  "side": "b",
  "name": [
   "Against London • Nf3 first",
   "مقابل لندن • ابتدا Nf3"
  ],
  "line": "d4 Nf6 Nf3 g6 Bf4 Bg7 e3 O-O Be2 d6 O-O c5",
  "notes": [
   [
    "Start flexibly.",
    "انعطاف‌پذیر شروع کن."
   ],
   [
    "Choose the fianchetto route; if White plays c4 instead, the King's Indian remains possible.",
    "مسیر فینکتو را انتخاب کن؛ اگر سفید c4 بازی کند، کینگز ایندین ممکن است."
   ],
   [
    "White has chosen London; develop the bishop.",
    "سفید لندن را انتخاب کرده؛ فیل را توسعه بده."
   ],
   [
    "Castle.",
    "قلعه برو."
   ],
   [
    "Support the center.",
    "مرکز را حمایت کن."
   ],
   [
    "Challenge d4.",
    "d4 را هدف بگیر."
   ]
  ],
  "plan": [
   "If White plays Nf3 before showing their plan, ...g6 is a flexible choice for this repertoire. It also commits you to a different defense if c4 follows; do not assume the Nimzo is still available. If you already played ...e6, prefer a timely ...c5 or ...d5 rather than blindly copying the KID setup.",
   "اگر سفید اول Nf3 بازی کرد، g6 انتخاب منعطف این مجموعه است؛ اما اگر بعداً c4 بازی کند دیگر لزوماً نیمزو در دسترس نیست. اگر قبلاً e6 بازی کرده‌ای، به جای تقلید کورکورانه کینگز ایندین، c5 یا d5 مناسب را بررسی کن."
  ],
  "alternatives": {
   "4": [
    {
     "line": "c4 Bg7 Nc3 O-O e4 d6",
     "title": [
      "White chooses c4 rather than London",
      "سفید به جای لندن c4 بازی می‌کند"
     ],
     "note": [
      "Continue the King's Indian fianchetto. If White builds a broad center with Nc3 and e4, prepare ...d6 and a timely ...e5 or ...c5.",
      "فینکتوی کینگز ایندین را ادامه بده. اگر سفید با Nc3 و e4 مرکز پهن ساخت، d6 و e5 یا c5 به‌موقع را آماده کن."
     ]
    }
   ],
   "10": [
    {
     "line": "c4 c5 d5 e6 Nc3 exd5",
     "title": [
      "White challenges the center before castling",
      "سفید پیش از قلعه مرکز را به چالش می‌کشد"
     ],
     "note": [
      "Play ...c5 to contest d4. Calculate the exchange or advance of White's d-pawn; the center determines the next plan.",
      "با c5 برای d4 رقابت کن. تعویض یا پیشروی پیاده d سفید را حساب کن؛ وضعیت مرکز نقشه بعدی را تعیین می‌کند."
     ]
    }
   ]
  }
 }
];
/* Validate every SAN sequence using the exact same rules engine as the game.
   A broken lesson is never offered to the learner. */
const polishStart=["Push the b-pawn two squares to control c5 and clear b2 for the bishop.","پیادهٔ ستون b را دو خانه جلو ببر تا c5 را کنترل کنی و b2 برای فیل خالی شود."];
lessons.push({
 id:"polish-e5",side:"w",name:["Against e5 · The pawn exchange","مقابل e5 · مبادلهٔ پیاده‌ها"],
 line:"b4 e5 Bb2 Bxb4 Bxe5 Nf6 Nf3 O-O e3",gold:[0,2,3,4],
 notes:[polishStart,
 ["Black’s bishop eyes b4. Put your bishop on b2 to attack e5 in return.","فیل سیاه به b4 حمله کرده. فیل را به b2 بیاور تا تو هم به e5 حمله کنی."],
 ["Take the central pawn. Each side has lost one pawn, and your bishop now eyes g7.","پیادهٔ مرکزی را بگیر. حالا هر طرف یک پیاده از دست داده و فیل تو g7 را نشانه گرفته."],
 ["Develop the knight to control d4 and prepare to castle.","اسب را به f3 بیاور تا d4 را کنترل کنی و برای قلعه آماده شوی."],
 ["Open the diagonal for the f1 bishop. Next, consider Be2 and castling.","راه فیل f1 را باز کن. در ادامه به Be2 و قلعهٔ کوتاه فکر کن."]],
 plan:["After castling, look for a chance to play c4 against a black pawn on d5.","بعد از قلعه، اگر سیاه در d5 پیاده گذاشت، فرصت حمله به آن با c4 را بررسی کن."]
},{
 id:"polish-d5",side:"w",name:["Against d5 · Space on the queenside","مقابل d5 · فضا در جناح وزیر"],
 line:"b4 d5 Bb2 e6 b5 Nf6 e3 Be7 Nf3 O-O c4",gold:[0,2,4,10],
 notes:[polishStart,
 ["The pawn on d5 cannot block the long diagonal. Aim your bishop at g7.","پیادهٔ d5 مسیر قطر بلند را نمی‌بندد. فیل را روی b2 بگذار تا g7 را هدف بگیرد."],
 ["The move e6 opened the f8 bishop’s path to b4. Advance to b5 and take c6 away from the knight.","با e6 راه فیل f8 به b4 باز شد. پیاده را تا b5 جلو ببر تا خانهٔ c6 را هم از اسب سیاه بگیری."],
 ["Support a future c4 and free the bishop on f1.","از پیشروی بعدی به c4 پشتیبانی کن و راه فیل f1 را باز کن."],
 ["Bring the knight out and add a defender to d4.","اسب را بیرون بیاور تا d4 را هم پوشش بدهد."],
 ["Challenge d5. If Black plays dxc4, your f1 bishop can recapture on c4.","به d5 فشار بیاور. اگر سیاه dxc4 بازی کرد، فیل f1 می‌تواند با Bxc4 پیاده را پس بگیرد."]],
 plan:["Develop the f1 bishop and castle. Before pushing b5 again, check the center.","فیل f1 را وارد بازی کن و قلعه برو. پیش از پیشروی دوبارهٔ پیادهٔ b5، وضعیت مرکز را بررسی کن."]
});
const invalid=[];
const valid=lessons.filter(l=>{const test=new window.Chess();l.moves=l.line.split(" ");l.steps=[];let n=0;try{for(const san of l.moves){const turn=test.turn(),m=test.move(san);if(!m)throw Error(san);const note=turn===l.side?l.notes[n++]:null;l.steps.push({from:m.from,to:m.to,san:m.san,note});}if(n!==l.notes.length||l.steps.some((s,i)=>i%2===(l.side==="w"?0:1)&&!s.note))throw Error("note count");return true;}catch(e){invalid.push(l.id);console.error("Training lesson invalid",l.id,e);return false;}});
const style=document.createElement("style");style.textContent=
"#pageTraining{padding:18px 0 42px}#pageTraining .kf-tr-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}#pageTraining h1{font-size:clamp(25px,4vw,44px);line-height:1.15;color:var(--gold2);margin:12px 0}#pageTraining h2{font-size:18px;margin:0 0 10px}#pageTraining p{margin:8px 0;color:var(--text)}#pageTraining .kf-tr-muted{color:var(--muted);font-size:13px}#pageTraining .kf-tr-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:20px;align-items:start;max-width:1100px;margin:auto}#pageTraining .kf-tr-panel{min-width:0;background:var(--panel-bg1);border:1px solid var(--line2);border-radius:14px;padding:14px;margin-bottom:12px}#pageTraining .kf-tr-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:10px 0}#pageTraining button{font:inherit;cursor:pointer}#pageTraining .kf-tr-action,#pageTraining .kf-tr-choice{background:var(--btn-bg);color:var(--text);border:1px solid var(--line2);padding:10px;border-radius:9px;min-height:44px;text-align:start}#pageTraining .kf-tr-choice[aria-pressed=true],#pageTraining .kf-tr-action[aria-pressed=true]{border-color:var(--gold);color:var(--gold2);box-shadow:inset 0 0 0 1px var(--gold)}#pageTraining .kf-tr-choice small{display:block;font-size:10px;color:var(--muted)}#pageTraining .kf-tr-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}#pageTraining .kf-tr-actions button{flex:1;text-align:center}#pageTraining .kf-tr-action:disabled{opacity:.45;cursor:default}:is(#kfTrainingBoard,#kfIntroBoard){display:grid;grid-template-columns:repeat(8,minmax(0,1fr));width:100%;max-width:560px;aspect-ratio:1;overflow:hidden;border:2px solid var(--board-border);border-radius:8px;direction:ltr;margin:10px auto;touch-action:manipulation}:is(#kfTrainingBoard,#kfIntroBoard) :is(button,.kf-intro-square){position:relative;display:grid;place-items:center;min-width:0;min-height:0;aspect-ratio:1;width:100%;border:0;border-radius:0;padding:0;color:#171717;isolation:isolate}:is(#kfTrainingBoard,#kfIntroBoard) .light{background:var(--board-light1)}:is(#kfTrainingBoard,#kfIntroBoard) .dark{background:var(--board-dark1)}:is(#kfTrainingBoard,#kfIntroBoard) .piece{width:88%;height:88%;max-width:100%;max-height:100%;display:block;position:relative;z-index:1}:is(#kfTrainingBoard,#kfIntroBoard) .kf-tr-strategy{box-shadow:inset 0 0 0 4px #d69535}:is(#kfTrainingBoard,#kfIntroBoard) .selected{box-shadow:inset 0 0 0 4px #f4c655}:is(#kfTrainingBoard,#kfIntroBoard) .last{background-image:linear-gradient(#eac63d66,#eac63d66)}:is(#kfTrainingBoard,#kfIntroBoard) .hint{box-shadow:inset 0 0 0 4px #369a63}:is(#kfTrainingBoard,#kfIntroBoard) .target:after{content:'';position:absolute;width:24%;height:24%;border-radius:50%;background:#286c43aa;z-index:2}:is(#kfTrainingBoard,#kfIntroBoard) .occupied.target:after{width:88%;height:88%;background:transparent;border:4px solid #286c43aa}:is(#kfTrainingBoard,#kfIntroBoard) small{position:absolute;font:bold 10px system-ui;color:#222;z-index:3;pointer-events:none;text-shadow:0 0 2px #fff}:is(#kfTrainingBoard,#kfIntroBoard) .rank{top:2px;left:2px}:is(#kfTrainingBoard,#kfIntroBoard) .file{bottom:2px;right:2px}:is(#kfTrainingBoard,#kfIntroBoard) :is(button,.kf-intro-square):focus-visible{outline:3px solid #fff;outline-offset:-3px;z-index:4}#kfTrainingProgress{width:100%;accent-color:var(--gold)}#kfTrainingHistory{font-variant-numeric:tabular-nums;overflow-wrap:anywhere;direction:ltr;text-align:left;color:var(--muted);max-height:105px;overflow:auto}#kfTrainingFeedback{min-height:54px;color:var(--gold2);white-space:pre-line}#kfTrainingPlan{line-height:1.65}#pageTraining[dir=rtl] .kf-tr-choice{text-align:right}body.game-focus #navTraining{display:none!important}#kfTrainingLast{display:block;color:var(--gold2);font-weight:700;min-height:26px;margin:6px 0;direction:ltr;text-align:center}#pageTraining .kf-tr-history-move{display:inline-block;margin:2px 3px;padding:3px 6px;border:1px solid var(--line2);border-radius:5px}#pageTraining .kf-tr-history-move:last-child{border-color:var(--gold);color:var(--gold2)}@media(max-width:700px){.nav-tabs #navTraining{transform:translate(-50%,-50%) translateX(30px);opacity:0;pointer-events:none}.nav-tabs.training-active .nav-tab:not(#navTraining){transform:translate(-50%,-50%) translateX(-90px) scale(.65);opacity:0;pointer-events:none}.nav-tabs.training-active #navTraining{transform:translate(-50%,-50%) translateX(-30px);opacity:1;pointer-events:auto}.nav-tabs.themes-active::after{display:block;right:48px}html.kf-native-app .nav-tabs.themes-active::after{display:block}.nav-tabs.training-active::after{display:none}.nav-tabs.training-active:has(#navAdmin:not([hidden]))::after{display:block;right:48px}html.kf-native-app .nav-tabs.training-active::after{display:none}.nav-tabs.training-active::before{content:\"‹\";position:absolute;left:-5px;top:50%;transform:translateY(-50%);color:var(--gold);font-size:22px;font-weight:900;line-height:1;pointer-events:none;animation:swipeHintLeft 1.6s ease-in-out infinite}html.kf-native-app #pageTraining{padding-bottom:calc(42px + max(36px,env(safe-area-inset-bottom,0px)))}}@media(max-width:760px){#pageTraining .kf-tr-layout{grid-template-columns:1fr;gap:5px}#pageTraining .kf-tr-layout>div:first-child{display:contents}#pageTraining .kf-tr-layout>div:first-child>.kf-tr-panel:first-child{order:1}#pageTraining .kf-tr-layout>.kf-tr-panel{order:2}#pageTraining .kf-tr-layout>div:first-child>.kf-tr-panel:last-child{order:3}#pageTraining .kf-tr-panel{padding:10px}#pageTraining{padding-top:12px}:is(#kfTrainingBoard,#kfIntroBoard){max-width:min(100%,520px)}}";
style.textContent+=`
#pageTraining [hidden]{display:none!important}
#pageTraining .kf-tr-library{max-width:840px;margin:18px auto 0}
#pageTraining .kf-tr-course{width:100%;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;text-align:start;gap:16px;padding:22px 18px;border:1px solid var(--gold3);border-radius:15px;background:linear-gradient(135deg,var(--panel-bg1),var(--panel-bg2));color:var(--text)}
#pageTraining .kf-tr-course strong{display:block;color:var(--gold2);font-size:clamp(19px,3vw,28px);line-height:1.25}
#pageTraining .kf-tr-course small{display:block;color:var(--muted);margin-top:6px}
#pageTraining .kf-tr-course-mark{font-size:30px;line-height:1}
#pageTraining .kf-tr-folderlist,#pageTraining .kf-tr-chapterlist{display:grid;gap:10px}
#pageTraining .kf-tr-folder,#pageTraining .kf-tr-chapter{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;min-height:78px;padding:13px;background:var(--panel-bg1);color:var(--text);border:1px solid var(--line2);border-radius:12px;text-align:start}
#pageTraining .kf-tr-folder strong,#pageTraining .kf-tr-chapter strong{display:block;font-size:16px;line-height:1.35}
#pageTraining .kf-tr-folder small,#pageTraining .kf-tr-chapter small{display:block;color:var(--muted);font-size:12px;line-height:1.4;margin-top:3px}
#pageTraining .kf-tr-chapter-number{display:grid;place-items:center;border-radius:10px;background:var(--btn-bg);color:var(--gold2);font-size:18px;font-weight:800;width:44px;height:44px}
#pageTraining .kf-tr-folder-icon{font-size:24px;text-align:center}
#pageTraining .kf-tr-mastered{color:var(--success);font-weight:700}
#pageTraining .kf-tr-course-progress{margin:14px 0}
#pageTraining .kf-tr-course-progress progress{width:100%;accent-color:var(--gold)}
#pageTraining .kf-tr-breadcrumb{color:var(--muted);font-size:13px;overflow-wrap:anywhere;margin-top:12px}
#pageTraining .kf-tr-library button:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
#pageTraining .kf-tr-layout{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)}
@media(max-width:760px){#pageTraining .kf-tr-layout{grid-template-columns:1fr}#pageTraining .kf-tr-layout>div:first-child{display:contents}#pageTraining .kf-tr-layout>.kf-tr-panel{order:1}#pageTraining .kf-tr-layout>div:first-child>.kf-tr-panel{order:2}#pageTraining .kf-tr-course{padding:17px 12px;gap:10px}#pageTraining .kf-tr-folder,#pageTraining .kf-tr-chapter{gap:10px;padding:11px}}
`;
style.textContent+=`
:is(#kfTrainingBoard,#kfIntroBoard){position:relative}
:is(#kfTrainingBoard,#kfIntroBoard) .kf-tr-arrow-overlay{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none;display:block;overflow:hidden}
#pageTraining .kf-tr-step-nav{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;max-width:560px;margin:8px auto 12px}
#pageTraining .kf-tr-step-nav button{min-width:0;min-height:48px;text-align:center;line-height:1.3;font-weight:700;overflow-wrap:anywhere}
#pageTraining #kfTrainingNext:not(:disabled){border-color:var(--gold);color:var(--gold2);background:linear-gradient(135deg,var(--panel-bg2),var(--btn-bg))}
#pageTraining #kfTrainingArrowLegend{color:#ff7777;text-align:center;font-weight:700}
`;
style.textContent+=`
#pageTraining .kf-tr-repertoire{min-height:102px;grid-template-columns:56px minmax(0,1fr) auto;gap:15px;padding:18px;border-color:var(--line2)}
#pageTraining .kf-tr-repertoire .kf-tr-folder-icon{display:grid;place-items:center;width:54px;height:54px;font-size:39px;border-radius:12px}
#pageTraining .kf-tr-repertoire[data-repertoire=w] .kf-tr-folder-icon{background:#f1e7d1;color:#29251e}
#pageTraining .kf-tr-repertoire[data-repertoire=b] .kf-tr-folder-icon{background:#20242c;color:#e8dcc3;border:1px solid #87744b}
#pageTraining .kf-tr-repertoire strong{font-size:clamp(17px,3vw,22px)}
@media(max-width:760px){#pageTraining .kf-tr-repertoire{padding:13px;gap:10px}}
`;
style.textContent+=`
#pageTraining .kf-tr-intro-card{border-color:var(--gold3)}
#pageTraining .kf-tr-intro-panel p{font-size:16px;line-height:1.95;margin:0 0 18px}
#pageTraining .kf-tr-intro-next{width:100%;text-align:center;border-color:var(--gold);color:var(--gold2);font-weight:700}
`;
style.textContent+=`
#pageTraining .kf-intro-demo{max-width:560px;margin:0 auto 18px;border-color:var(--gold3)}
#pageTraining .kf-intro-demo h2{text-align:center;color:var(--gold2)}
#kfIntroBoard{position:relative;user-select:none;touch-action:pan-y}
#kfIntroBoard .kf-intro-square{cursor:default}
#kfIntroBoard .kf-intro-approved{box-shadow:inset 0 0 0 4px #24b66a}
#kfIntroBoard .kf-intro-tick{position:absolute;z-index:6;right:4%;top:4%;width:36%;height:36%;display:grid;place-items:center;border-radius:50%;background:#19ad62;color:white;font-weight:900;font-size:clamp(14px,4vw,24px);line-height:1;box-shadow:0 0 0 2px #fff;pointer-events:none}
#kfIntroBoard .kf-intro-arrival .piece{animation:kfIntroArrive .32s ease-out}
#kfIntroBoard .kf-intro-arrival{z-index:2}@keyframes kfIntroArrive{from{transform:translate(var(--kf-intro-x,0),var(--kf-intro-y,0))}to{transform:translate(0,0)}}
#pageTraining .kf-intro-caption{min-height:85px;line-height:1.8;margin:12px 0!important}
#pageTraining .kf-intro-controls{display:flex;gap:8px;flex-wrap:wrap}
#pageTraining .kf-intro-controls button{flex:1;min-width:120px;text-align:center;font-weight:700}
#pageTraining .kf-intro-play{border-color:var(--gold);color:var(--gold2)}
#pageTraining .kf-intro-audio-note{font-size:12px!important;line-height:1.5!important;margin:9px 0 0!important}
@media(prefers-reduced-motion:reduce){#kfIntroBoard .kf-intro-arrival .piece{animation:none}}
`;
style.textContent+=`
#pageTraining .kf-tr-black-intro-link{margin-top:10px}
#pageTraining .kf-tr-black-intro-link.kf-tr-intro-ready{border-color:#24b66a;box-shadow:inset 0 0 0 1px #24b66a}
#pageTraining .kf-tr-black-intro-link.kf-tr-intro-ready::after{content:"✓";color:#24b66a;font-size:23px;font-weight:900}
`;
style.textContent+=`
/* Keep browser scroll anchoring away from the frequently rebuilt lesson content. */
#pageTraining{overflow-anchor:none}
#kfTrainingBoard{grid-template-rows:repeat(8,minmax(0,1fr));box-sizing:border-box}
#pageTraining .kf-tr-step-nav{align-items:stretch}
#pageTraining .kf-tr-step-nav button{height:64px;display:flex;align-items:center;justify-content:center;touch-action:manipulation}
#kfTrainingTurn{min-height:2.8em;line-height:1.4}
`;
style.textContent+=`
/* Training only: definite grid tracks and SVG dimensions across WebKit and desktop. */
#kfTrainingBoard,#kfIntroBoard{box-sizing:border-box;grid-template-rows:repeat(8,minmax(0,1fr));min-width:0;min-height:0}
#kfTrainingBoard>button,#kfIntroBoard>.kf-intro-square{box-sizing:border-box;-webkit-appearance:none;appearance:none;min-width:0;min-height:0;width:100%;height:100%;aspect-ratio:auto;overflow:hidden}
#kfTrainingBoard svg.piece,#kfIntroBoard svg.piece{position:absolute;left:6%;top:6%;width:88%;height:88%;max-width:88%;max-height:88%;display:block;pointer-events:none}
#pageTraining .kf-tr-action{-webkit-tap-highlight-color:transparent}
#pageTraining #kfTrainingAlternatives{overflow-wrap:anywhere;word-wrap:break-word}
#pageTraining .kf-tr-step-nav button{white-space:normal}
#pageTraining .kf-intro-caption{overflow-wrap:anywhere;word-wrap:break-word}
`;
style.textContent+=`
/* The d4 demo keeps the same responsive width and reserves its longest text
   before playback, so scene changes cannot resize the video panel. */
#pageTraining .kf-intro-d4{width:100%;max-width:560px;box-sizing:border-box;justify-self:center;min-width:0}
#pageTraining .kf-intro-d4 #kfIntroBoard{width:100%;max-width:100%;aspect-ratio:1/1;flex:none;box-sizing:border-box}
#pageTraining .kf-intro-d4 .kf-intro-stable-slot{display:grid;grid-template-columns:minmax(0,1fr);min-width:0;width:100%;align-items:start}
#pageTraining .kf-intro-d4 .kf-intro-stable-slot>*{grid-area:1/1;min-width:0;overflow-wrap:break-word}
#pageTraining .kf-intro-d4 .kf-intro-measure{visibility:hidden;pointer-events:none;user-select:none}
#pageTraining .kf-intro-d4 .kf-intro-controls{width:100%;min-width:0}
#pageTraining .kf-intro-d4 .kf-intro-play{min-height:48px}
`;
style.textContent+=`
#pageTraining .kf-defense{width:100%;max-width:560px;box-sizing:border-box;min-width:0;margin:auto;line-height:1.75}
#pageTraining .kf-defense progress{width:100%;accent-color:var(--gold)}
#pageTraining .kf-defense-board{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(8,minmax(0,1fr));width:100%;aspect-ratio:1/1;direction:ltr}
#pageTraining .kf-defense-board button{position:relative;padding:0;border:0;border-radius:0;font-size:clamp(16px,5vw,36px);cursor:pointer}
#pageTraining .kf-defense-board .kf-defense-selected{box-shadow:inset 0 0 0 4px #e6b23c}
#pageTraining .kf-defense-board .kf-defense-danger{box-shadow:inset 0 0 0 3px #d94b4b}
#pageTraining .kf-defense-board .kf-defense-last{outline:2px solid #e6b23c;outline-offset:-2px}
#pageTraining .kf-defense-board .kf-defense-option:after{content:"";position:absolute;inset:38%;border-radius:50%;background:#20b06a;pointer-events:none}
#pageTraining .kf-defense-feedback{min-height:6em;overflow-wrap:anywhere}
#pageTraining .kf-defense .kf-tr-actions{flex-wrap:wrap}
#pageTraining .kf-defense .kf-tr-actions button{min-height:44px}
`;
style.textContent=style.textContent.split("#kfIntroBoard").join(":is(#kfIntroBoard,#kfDefensePracticeBoard)");
style.textContent+=`
#pageTraining .kf-defense-video{padding:10px;box-sizing:border-box;margin:12px auto;width:100%;min-width:0}
#pageTraining .kf-defense-video #kfIntroBoard .kf-defense-danger{box-shadow:inset 0 0 0 3px #d94b4b}
#pageTraining .kf-defense-video audio{display:block;width:100%;max-width:100%;min-height:44px}
#pageTraining .kf-defense-video .kf-intro-caption{margin-top:8px!important;line-height:1.75}
`;
style.textContent+=`
#pageTraining .kf-mid{max-width:620px;width:100%;margin:auto;box-sizing:border-box;line-height:1.75;overflow-wrap:anywhere}
#pageTraining .kf-mid-lead{color:var(--text);padding:12px;border-inline-start:3px solid var(--gold);background:var(--panel-bg2);border-radius:8px}
#pageTraining .kf-mid-framework{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin:14px 0}
#pageTraining .kf-mid-chip{min-width:0;border:1px solid var(--line2);border-radius:9px;padding:8px 3px;text-align:center;display:grid;gap:3px;font-size:clamp(10px,2.7vw,13px)}
#pageTraining .kf-mid-chip strong{color:var(--gold2);font-size:16px}
#pageTraining .kf-mid-progress{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted)}
#pageTraining .kf-mid progress{width:100%;accent-color:var(--gold)}
#pageTraining .kf-mid-chapters{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:9px 0 16px}
#pageTraining .kf-mid-chapters button{text-align:center;padding:5px}
#pageTraining .kf-mid-chapters button[aria-current=true]{border-color:var(--gold);color:var(--gold2)}
#pageTraining .kf-mid h2{color:var(--gold2);margin-top:16px}
#pageTraining .kf-mid-side{font-weight:700;color:var(--gold2)}
#pageTraining .kf-mid-board .kf-mid-focus{box-shadow:inset 0 0 0 3px #d69535}
#pageTraining .kf-mid-board .kf-mid-selected{box-shadow:inset 0 0 0 4px #24b66a}
#pageTraining .kf-mid-board [role=button]{cursor:pointer;touch-action:manipulation}
#pageTraining .kf-mid-feedback{padding:12px;border:1px solid var(--line2);border-radius:10px;background:var(--panel-bg2);min-height:110px}
#pageTraining .kf-mid-feedback strong{color:var(--gold2)}
#pageTraining .kf-mid-caption{font-size:14px;color:var(--muted)}
#pageTraining .kf-mid .kf-tr-actions button{min-width:92px;white-space:normal}
`;
style.textContent=style.textContent.split("#kfIntroBoard").join(":is(#kfIntroBoard,#kfMidVideoBoard)");
style.textContent+=`
#pageTraining .kf-mid-video{width:100%;max-width:560px;box-sizing:border-box;margin:12px auto 16px;min-width:0}
#pageTraining .kf-mid-video audio{width:100%;max-width:100%;display:block;min-height:44px}
#pageTraining .kf-mid-video-title{text-align:center;color:var(--gold2);min-height:2.5em;margin:8px 0;font-size:16px}
#pageTraining .kf-mid-video .kf-intro-caption{line-height:1.75}
`;
style.textContent+=`
#pageTraining .kf-defense-exercise{min-width:0;margin-top:22px}
#pageTraining .kf-defense-section-title{color:var(--gold2);font-size:21px}
#pageTraining .kf-defense-status{display:flex;align-items:center;justify-content:space-between;font-size:13px;color:var(--muted);gap:8px}
#pageTraining .kf-defense-topics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin:10px 0}
#pageTraining .kf-defense-topics button{min-height:44px;text-align:center;padding:5px}
#pageTraining .kf-defense-topics button[aria-current=true]{border-color:var(--gold);color:var(--gold2)}
#pageTraining .kf-defense-turn{font-weight:700;color:var(--gold2)}
#pageTraining .kf-defense-board{position:relative}
#pageTraining .kf-defense-board .kf-tr-arrow-overlay{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none}
#pageTraining .kf-defense-board .kf-defense-hint{box-shadow:inset 0 0 0 3px #d69535}
#pageTraining .kf-defense-board .kf-defense-victim{animation:kfDefenseVictim 1s ease-in-out 2}
@keyframes kfDefenseVictim{50%{box-shadow:inset 0 0 0 6px #f23d3d}}
@media(prefers-reduced-motion:reduce){#pageTraining .kf-defense-board .kf-defense-victim{animation:none}}
#pageTraining .kf-defense-result{border:1px solid var(--line2);background:var(--panel-bg2);border-radius:10px;padding:12px;min-height:90px;line-height:1.75}
#pageTraining .kf-defense-success{color:#24b66a}
#pageTraining .kf-defense-failure{color:#ff7777}
#pageTraining .kf-defense-notation{direction:ltr;unicode-bidi:isolate;font-weight:700;color:var(--gold2)}
#pageTraining .kf-defense-choices button{min-width:85px}
`;
style.textContent+="\n/* Explicit board geometry for desktop and iOS WebKit; do not depend on nested :is(). */\n#pageTraining{min-width:0;max-width:100%;-webkit-text-size-adjust:100%;text-size-adjust:100%}\n#pageTraining .kf-tr-library,#pageTraining .kf-tr-layout,#pageTraining .kf-tr-panel{box-sizing:border-box;min-width:0;max-width:100%}\n#pageTraining .kf-tr-layout{max-width:1100px}\n#pageTraining .kf-tr-library{max-width:840px}\n#pageTraining .kf-intro-demo,#pageTraining .kf-defense{max-width:560px;width:100%}\n#pageTraining .kf-mid{max-width:620px;width:100%}\n#pageTraining #kfTrainingBoard,#pageTraining #kfIntroBoard,#pageTraining #kfDefensePracticeBoard,#pageTraining #kfMidVideoBoard{display:grid;position:relative;box-sizing:border-box;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(8,minmax(0,1fr));gap:0;width:100%;max-width:560px;min-width:0;min-height:0;aspect-ratio:1 / 1;overflow:hidden;border:2px solid var(--board-border);border-radius:8px;direction:ltr;margin:10px auto;flex:none}\n#pageTraining #kfTrainingBoard>button,#pageTraining #kfIntroBoard>.kf-intro-square,#pageTraining #kfDefensePracticeBoard>.kf-intro-square,#pageTraining #kfMidVideoBoard>.kf-intro-square{box-sizing:border-box;position:relative;display:grid;place-items:center;min-width:0;min-height:0;width:100%;height:100%;max-width:100%;max-height:100%;aspect-ratio:auto;padding:0;border:0;border-radius:0;overflow:hidden;-webkit-appearance:none;appearance:none}\n#pageTraining #kfTrainingBoard svg.piece,#pageTraining #kfIntroBoard svg.piece,#pageTraining #kfDefensePracticeBoard svg.piece,#pageTraining #kfMidVideoBoard svg.piece{position:absolute;left:6%;top:6%;width:88%;height:88%;max-width:88%;max-height:88%;display:block;pointer-events:none}\n#pageTraining .kf-tr-actions>button,#pageTraining .kf-intro-controls>button{box-sizing:border-box;min-width:0;max-width:100%;white-space:normal;overflow-wrap:break-word;min-height:44px;touch-action:manipulation}\n#pageTraining .kf-tr-actions>button.kf-tr-action{flex:1 1 85px}\n#pageTraining .kf-intro-controls>button{flex:1 1 120px}\n#pageTraining audio{box-sizing:border-box;display:block;width:100%;min-width:0;max-width:100%;min-height:44px}\n#pageTraining .kf-intro-caption,#pageTraining .kf-defense-feedback{overflow-wrap:break-word;word-wrap:break-word;min-width:0}\n#pageTraining .kf-defense-choices button{min-width:0}\n@media(max-width:760px){\n #pageTraining .kf-tr-layout{grid-template-columns:minmax(0,1fr)}\n #pageTraining .kf-tr-step-nav{grid-template-columns:repeat(2,minmax(0,1fr))}\n #pageTraining .kf-mid-framework{grid-template-columns:repeat(auto-fit,minmax(48px,1fr))}\n #pageTraining .kf-tr-head>.kf-tr-actions{max-width:100%}\n}\n";
document.head.appendChild(style);
style.textContent+=`
#pageTraining .kf-tr-history-move.polish-gold{background:#ffda69;color:#382400;border-color:#dfa525;font-weight:700}
#pageTraining #kfTrainingBoard button.last.polish-gold:not(.selected):not(.hint){background:linear-gradient(135deg,#ffe693,#e7ab20);box-shadow:inset 0 0 0 3px #a76b00}
`;
const entry=document.getElementById("navTraining")||document.createElement("button");entry.id="navTraining";entry.classList.add("nav-tab");entry.dataset.page="training";entry.type="button";if(!entry.querySelector(".nt-icon")||!entry.querySelector(".nt-label"))entry.innerHTML='<span class="nt-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/></svg></span><span class="nt-label">Training</span>';if(!entry.isConnected)themes.after(entry);
const page=document.getElementById("pageTraining")||document.createElement("section");page.classList.add("page");page.id="pageTraining";if(!page.isConnected)home.before(page);
page.innerHTML='<header class="kf-tr-head"><span class="kf-tr-muted" id="kfTrainingEyebrow"></span><div class="kf-tr-actions"><button type="button" class="kf-tr-action" id="kfTrainingLang">FA / EN</button><button type="button" class="kf-tr-action" id="kfTrainingHome"></button></div></header><p class="kf-tr-breadcrumb" id="kfTrainingBreadcrumb"></p><h1 id="kfTrainingTitle"></h1><p class="kf-tr-muted" id="kfTrainingIntro"></p><div class="kf-tr-library" id="kfTrainingLibrary"></div><div class="kf-tr-layout" id="kfTrainingLessonView" hidden><div><div class="kf-tr-panel"><h2 id="kfTrainingPlanTitle"></h2><p id="kfTrainingPlan"></p><p id="kfTrainingAttackStage" class="kf-tr-muted"></p><p id="kfTrainingTargetLabel" class="kf-tr-muted"></p><p class="kf-tr-muted" id="kfTrainingDecision"></p></div></div><div class="kf-tr-panel"><h2 id="kfTrainingLesson"></h2><div class="kf-tr-actions"><button type="button" class="kf-tr-action" id="kfTrainingStudy"></button><button type="button" class="kf-tr-action" id="kfTrainingPractice"></button></div><p class="kf-tr-muted" id="kfTrainingTurn"></p><progress id="kfTrainingProgress" value="0" max="1"></progress><div id="kfTrainingBoard" aria-label="Training chessboard"></div><div class="kf-tr-step-nav"><button type="button" class="kf-tr-action" id="kfTrainingBack"></button><button type="button" class="kf-tr-action" id="kfTrainingNext"></button></div><span id="kfTrainingLast" aria-live="polite"></span><p id="kfTrainingFeedback" role="status" aria-live="polite"></p><p id="kfTrainingArrowLegend" class="kf-tr-muted" hidden></p><div id="kfTrainingAlternatives" class="kf-tr-panel" hidden></div><div class="kf-tr-actions"><button type="button" class="kf-tr-action" id="kfTrainingHint"></button><button type="button" class="kf-tr-action" id="kfTrainingRestart"></button></div><p id="kfTrainingHistory"></p><div class="kf-tr-actions"><button type="button" class="kf-tr-action" id="kfTrainingNextChapter" hidden></button></div></div></div>';
const el=id=>document.getElementById("kfTraining"+id);
function clearTrainingNode(node){while(node.firstChild)node.removeChild(node.firstChild);}
const trainingHasAspect=typeof CSS!=="undefined"&&CSS.supports&&CSS.supports("aspect-ratio","1 / 1");
const trainingObservedBoards=new Map();
const trainingResizeObserver=typeof ResizeObserver==="function"?new ResizeObserver(entries=>{
 for(const entry of entries)if(entry.target.isConnected)fitTrainingBoard(entry.target);
}):null;
function fitTrainingBoard(board){
 if(!board||!board.isConnected)return;
 if(trainingResizeObserver&&board.id&&trainingObservedBoards.get(board.id)!==board){
  const previous=trainingObservedBoards.get(board.id);if(previous)trainingResizeObserver.unobserve(previous);
  trainingObservedBoards.set(board.id,board);trainingResizeObserver.observe(board);
 }
 const rect=board.getBoundingClientRect();
 if(rect.width>0&&(!trainingHasAspect||board.style.height||Math.abs(rect.width-rect.height)>1)){
  const height=rect.width+"px";if(board.style.height!==height)board.style.height=height;
 }
}
window.addEventListener("resize",()=>{if(!page.classList.contains("active"))return;fitTrainingBoard(el("Board"));fitTrainingBoard(document.getElementById("kfIntroBoard"));fitTrainingBoard(document.getElementById("kfDefensePracticeBoard"));fitTrainingBoard(document.getElementById("kfMidVideoBoard"));});
function setTrainingPiece(cell,p){if(!p)return;if(typeof svg==="function"){cell.innerHTML=svg(p);const image=cell.querySelector("svg");if(image){image.setAttribute("width","88%");image.setAttribute("height","88%");image.setAttribute("preserveAspectRatio","xMidYMid meet");}}else cell.textContent=({wk:"♔",wq:"♕",wr:"♖",wb:"♗",wn:"♘",wp:"♙",bk:"♚",bq:"♛",br:"♜",bb:"♝",bn:"♞",bp:"♟"})[p.color+p.type];}
const store="kf_opening_training_1400_v1";
let done=new Set();try{const a=JSON.parse(localStorage.getItem(store)||"[]");if(Array.isArray(a))done=new Set(a.filter(x=>typeof x==="string"));}catch(e){}
const groups=[
{id:"english",title:["English Opening","گشایش انگلیسی"],side:["White repertoire","آموزش سفید"],icon:"♔",match:l=>l.id.startsWith("english-")},
{id:"polish",title:["Polish Opening · 1.b4","گشایش پولیش · 1.b4"],side:["Sokolsky · Gold stars mark key moves","سوکولسکی · ستارهٔ طلایی نشانهٔ حرکت کلیدی است"],icon:"♙",match:l=>l.id.startsWith("polish-")},
{id:"scandinavian",title:["Against e4","مقابل e4"],side:["Black repertoire · Scandinavian Defense","آموزش سیاه · دفاع اسکاندیناوی"],icon:"♚",match:l=>l.id.startsWith("scandi-")},
{id:"indian",title:["Against d4","مقابل d4"],side:["Black repertoire · Nimzo, QGD, London","آموزش سیاه · نیمزو، گامبی وزیر، لندن"],icon:"♞",match:l=>["nimzo","qgd","london","london-late"].includes(l.id)}
];
const repertoires=[{id:"w",title:["When we play White","وقتی سفید هستیم"],icon:"♔"},{id:"b",title:["When we play Black","وقتی سیاه هستیم"],icon:"♚"}];
const introScenes=[{"reset":true,"moves":"","title":["Too many opening lines?","این همه شاخه گشایشی؟"],"speech":["Many players ask: how are we supposed to learn so many different opening lines and moves?","خیلی از بازیکن‌ها می‌پرسند: چطور باید این همه شاخه و حرکت مختلف شطرنج را یاد بگیریم؟"]},{"reset":true,"moves":"e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5","title":["King's Gambit","گامبی شاه"],"speech":["Look how demanding the tactics in the King's Gambit can be! One small mistake can disrupt your entire plan.","نگاه کنید! گامبی شاه چقدر می‌تواند تاکتیک‌های سخت و پیچیده‌ای داشته باشد. یک اشتباه کوچک ممکن است تمام برنامه شما را به هم بریزد."]},{"reset":true,"moves":"d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6","title":["London System","سیستم لندن"],"speech":["Even the London System, despite its simple appearance, can lead to complicated positions.","حتی سیستم لندن، با وجود ظاهر ساده‌اش، می‌تواند به موقعیت‌های پیچیده‌ای تبدیل شود."]},{"reset":true,"moves":"","title":["Kasparov • Seville 1987","کاسپاروف • سویل ۱۹۸۷"],"speech":["But we have a great solution. Instead of memorizing dozens of openings, focus on one flexible opening and a clear plan. The very opening legendary Garry Kasparov used to defeat Karpov in the final game of the 1987 World Championship and retain his crown.","اما برای این مشکل، یک راه‌حل عالی داریم. به جای حفظ کردن ده‌ها گشایش، روی یک گشایش انعطاف‌پذیر و یک برنامه مشخص تمرکز کنید. همان گشایشی که گری کاسپاروف افسانه‌ای در آخرین بازی قهرمانی جهان سال هزار و نهصد و هشتاد و هفت، با آن کارپوف را شکست داد و تاج قهرمانی‌اش را حفظ کرد."]},{"moves":"c4","tick":true,"title":["English Opening","گشایش انگلیسی"],"speech":["The English Opening! Start simply by moving the pawn to c4. Over the next five days, learn to play White with a clear plan, like an experienced player.","گشایش انگلیسی! فقط با حرکت پیاده به خانه سی چهار شروع کنید. در پنج روز آینده، یاد بگیرید چگونه با یک برنامه مشخص، مانند یک بازیکن باتجربه با مهره سفید بازی کنید."]}];
const d4IntroScenes=[{"reset":true,"moves":"d4","title":["1.d4","شروع d4"],"speech":["After d4, White has three different strategies.","بعد از حرکت دی چهار، سفید سه نوع استراتژی مختلف داره."]},{"reset":true,"moves":"d4 d5 c4","title":["Queen's Gambit","گامبی وزیر"],"speech":["First, the Queen's Gambit.","اول، گامبی وزیر."]},{"reset":true,"moves":"d4 Nf6 Bf4","title":["London System","سیستم لندن"],"speech":["Second, the London System.","دوم، سیستم لندن."]},{"reset":true,"moves":"d4 Nf6 Bg5","title":["Trompowsky Attack","حمله ترامپوفسکی"],"speech":["Third, the Trompowsky Attack. It is often played by players above 1800, so you do not need to worry about it yet.","سوم، حمله ترامپوفسکی. البته ترامپوفسکی رو بازیکنای بالای هزار و هشتصد معمولاً بازی می‌کنن، پس لازم نیست شما الان نگران اون باشید."]},{"reset":true,"moves":"d4","title":["A modular system","سیستم ماژولار"],"speech":["We need a modular system that can adapt to White's attacking setup.","ما اینجا نیاز به یک سیستم ماژولار داریم، یعنی نسبت به نوع حمله سفید بتونه تغییر کنه."]},{"reset":true,"moves":"d4 Nf6","title":["Prepare the Nimzo-Indian","آمادگی نیمزو ایندین"],"speech":["To do this, after d4 we prepare for the Nimzo-Indian system.","برای این امکان، بعد از دی چهار، ما آماده سیستم نیمزو ایندین می‌شیم."],"tick":"f6"},{"reset":true,"moves":"d4 Nf6 c4 e6 Nc3 Bb4","title":["Nimzo-Indian Defense","دفاع نیمزو ایندین"],"speech":["If White's next move confirms a Queen's Gambit-type setup, we continue with that plan.","که با حرکت بعدی سفید، اگه مطمئن شدیم که گامبی وزیر هست، اون رو ادامه می‌دیم."],"tick":"b4"},{"reset":true,"moves":"d4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O","title":["King's Indian setup against London","آرایش کینگز ایندین مقابل لندن"],"speech":["But if the game heads toward the London System, especially when we see the bishop move, we quickly switch to a King's Indian setup. That's it.","اما اگر دیدیم زمین مسابقه داره سمت لندن می‌ره، مخصوصاً حرکت فیل رو که دیدیم، سریع سیستم خودمون رو به کینگز ایندین تغییر می‌دیم و تمام."],"tick":"g8"}];
const d4IntroMoveTimes=[[0.94],[0.02,0.42,0.86],[0.05,0.52,1.2],[0.05,0.56,1.15],[0.15],[1.42,3.32],[0.05,0.48,1.4,2.8,3.48,4.22],[0.12,0.65,4.05,5.12,5.85,6.83,7.65,8.4]];
const d4IntroRecording="https://resource2.heygen.ai/text_to_speech/eb1a9d45919b405eb3d205b0589bec72/994fc6ecb50440138194c4c5e804b28f/id=2696b3ef24d24de3a84ae05cea37244d.wav";
const e4IntroScenes=[{"reset":true,"moves":"e4","title":["1.e4","شروع e4"],"speech":["If the ultra-aggressive opening move e4 has been your nightmare until now, follow me.","اگر تا الان کابوست شروع فوق‌تهاجمی حرکت ای چهار بود، پس با من همراه شو."]},{"reset":true,"moves":"e4","title":["What is White planning?","سفید چه برنامه‌ای دارد؟"],"speech":["The truth is, this is the best start for White, because even after bringing a piece to the center, you still don't know which tactic White wants to use.","واقعیت اینه که این بهترین شروع برای سفیده، چون حتی بعد از اینکه یک مهره به مرکز آورد، تو هنوزم نمی‌دونی که سفید از چه تاکتیکی می‌خواد استفاده کنه."]},{"reset":true,"moves":"e4 e5 f4","title":["King's Gambit","گامبی شاه"],"speech":["Perhaps the King's Gambit,","شاید گامبی شاه بخواد،"]},{"reset":true,"moves":"e4 e5 Nf3 Nc6 Bc4 Bc5","title":["Italian Game","گشایش ایتالیایی"],"speech":["or perhaps the Italian Game, with all its different tactics and traps.","شاید هم ایتالیایی، با اون همه تاکتیک و تله‌های گوناگون."]},{"reset":true,"moves":"e4 e5 Nf3 Nc6 d4 exd4 Nxd4","title":["Scotch Game","اسکاچ گیم"],"speech":["And don't even get me started on the Scotch Game, with its terrifying sacrifices and strange surprises.","از اسکاچ گیم هم نگم که قربانی‌های وحشتناک و غافلگیری‌های عجیب‌وغریب داره."]},{"reset":true,"moves":"e4","title":["The golden key","کلید طلایی"],"speech":["If you want to learn them all one by one, you need to spend at least months. So what's the solution? Among all these openings, there is a golden key for Black that not only disrupts all your opponent's plans but also brings the initiative completely to Black.","اگر بخوای یکی‌یکی و همه اون‌ها رو یاد بگیری، حداقل ماه‌ها باید وقت بذاری. پس چاره چیه؟ میون این همه گشایش، یک کلید طلایی برای سیاه وجود داره که نه‌تنها تمام برنامه‌های حریف رو به هم می‌زنه، بلکه کاملاً ابتکار رو برای سیاه میاره."]},{"reset":true,"moves":"e4 d5","tick":"d5","title":["Scandinavian Defense","اسکاندیناوی"],"speech":["The Scandinavian! An opening that switches the roles of Black and White. Now you dictate how the game proceeds.","اسکاندیناوی! گشایشی که جای سیاه و سفید رو عوض می‌کنه. حالا تو حکم می‌کنی بازی چطور پیش بره."]}];
const blackIntroScenes=[{"reset":true,"moves":"f4","title":["Bird Opening · 1.f4","گشایش پرنده · f4"],"speech":["White can start with many different openings. For example, Bird's Opening starts by moving the pawn to f4.","درسته که سفید می‌تونه بازی رو با گشایش‌های مختلفی شروع کنه. مثلاً گشایش پرنده، با حرکت پیاده به اف چهار."]},{"reset":true,"moves":"b4","title":["Polish Opening · 1.b4","گشایش پولیش · b4"],"speech":["The Polish Opening starts with the pawn moving to b4.","گشایش پولیش، با حرکت پیاده به بی چهار."]},{"reset":true,"moves":"Nf3","title":["Réti Opening · 1.Nf3","گشایش رتی · Nf3"],"speech":["The Réti Opening starts by developing the knight to f3.","گشایش رِتی، با حرکت اسب به اف سه."]},{"reset":true,"moves":"b3","title":["Larsen's Opening · 1.b3","حمله لارسن · b3"],"speech":["Larsen's Opening starts with the pawn moving to b3.","حمله لارسن، با حرکت پیاده به بی سه."]},{"reset":true,"moves":"c4","title":["English Opening · 1.c4","گشایش انگلیسی · c4"],"speech":["Or the English Opening, with c4.","یا حتی گشایش انگلیسی، با حرکت سی چهار."]},{"reset":true,"moves":"e4","tick":"e4","title":["King's Pawn Opening · 1.e4","گشایش پیاده شاه · e4"],"speech":["But here is the key. In high-level play and on sites like Lichess and Chess.com, two starting moves are especially common: e4, the king's pawn.","اما نکته مهم اینجاست. در بازی‌های سطح بالا و سایت‌هایی مثل لیچس و چس دات کام، دو حرکت شروع بسیار رایج‌تر از بقیه هستن: ای چهار، حرکت پیاده شاه."]},{"reset":true,"moves":"d4","tick":"d4","title":["Queen's Pawn Opening · 1.d4","گشایش پیاده وزیر · d4"],"speech":["And d4, the queen's pawn. In Lichess's opening statistics, these two moves account for about 85 percent of starts.","و دی چهار، حرکت پیاده وزیر. در آمار لیچس، این دو حرکت روی هم حدود هشتاد و پنج درصد شروع بازی‌ها رو تشکیل می‌دن."]}];
const blackIntro=[["Two moves, a strong repertoire","دو حرکت، یک برنامه قدرتمند"],["White has many possible first moves, including Bird's Opening (f4), the Polish Opening (b4), the Réti (Nf3), Larsen's Opening (b3) and the English (c4).","سفید می‌تواند با حرکت‌های متنوعی شروع کند؛ از گشایش پرنده (f4)، پولیش (b4)، رتی (Nf3)، لارسن (b3) تا انگلیسی (c4)."],["In the Lichess opening overview, e4 (59%) and d4 (26%) account for about 85% of starting moves. The exact percentages vary by database and player pool.","در آمار گشایش‌های لیچس، e4 (۵۹ درصد) و d4 (۲۶ درصد) روی هم حدود ۸۵ درصد شروع‌ها را تشکیل می‌دهند. درصد دقیق در پایگاه‌های داده و گروه‌های مختلف بازیکنان متفاوت است."]];
const whiteIntro=[["Why choose the English Opening?","چرا گشایش انگلیسی را انتخاب می‌کنیم؟"],["Many aggressive openings involve sharp tactics and precise replies. In this course, we choose the English Opening as a practical alternative: build your position gradually, develop your pieces and understand the pawn structure before attacking.","بسیاری از گشایش‌های تهاجمی به تاکتیک‌های پیچیده و پاسخ‌های بسیار دقیق نیاز دارند. در این دوره، گشایش انگلیسی را به‌عنوان یک انتخاب کاربردی برمی‌گزینیم: موقعیتت را به‌آرامی بساز، مهره‌ها را توسعه بده و پیش از حمله، ساختار پیاده‌ای را بشناس."],["Start with c4. In many lines, Nc3, Nf3, g3, Bg2 and castling give you a familiar setup. The bishop on g2 controls the long diagonal; a well-timed d4 can challenge the center. These are ideas, not a fixed sequence against every opponent.","با حرکت c4 شروع کن. در بسیاری از شاخه‌ها، توسعه اسب‌ها به c3 و f3، حرکت g3، فیل g2 و قلعه رفتن، آرایشی آشنا می‌سازند. فیل g2 قطر بلند را کنترل می‌کند و d4 به‌موقع می‌تواند مرکز را به چالش بکشد. این‌ها اصول بازی هستند، نه یک ترتیب ثابت در برابر تمام پاسخ‌ها."],["Rather than spending months memorizing complicated variations, spend the next five days learning a coherent plan: development, king safety, central breaks, and when to adapt. Your goal is to think with a clear plan like an experienced player, not to become a professional in five days.","به‌جای اینکه ماه‌ها صرف حفظ کردن شاخه‌های پیچیده کنی، پنج روز آینده را به یادگیری یک برنامه منسجم اختصاص بده: توسعه مهره‌ها، امنیت شاه، شکستن مرکز و زمان تغییر برنامه. هدف این است که مانند یک بازیکن باتجربه با نقشه فکر کنی، نه اینکه در پنج روز شطرنج‌باز حرفه‌ای شوی."],["The English is flexible, but it still requires tactics, accurate calculation and practice. It is our choice for this course, not a universally best opening or a guarantee of reaching 1500.","انگلیسی انعطاف‌پذیر است، اما همچنان به تاکتیک، محاسبه دقیق و تمرین نیاز دارد. این گشایش انتخاب ما برای این دوره است، نه بهترین گشایش برای همه و نه تضمین رسیدن به ریتینگ ۱۵۰۰."]];
const chapterNumber=l=>lessons.indexOf(l)+1;
const groupLessons=g=>valid.filter(g.match);
let view="hub",repertoire="w",group=null,color="w",lesson=null,game=null,ply=0,selected=null,hint=false,mode="study",feedback=null,usedHelp=false,mistakes=0,preview=null;
const courseName=()=>tr("The Fastest Way to 1500","سریع‌ترین راه برای رسیدن به ۱۵۰۰");
const chapterName=l=>tr("Chapter ","فصل ")+chapterNumber(l);
const repertoireTitle=()=>pickText(repertoires.find(r=>r.id===repertoire).title);
const repertoireLessons=id=>valid.filter(l=>l.side===id);
const repertoireGroups=id=>groups.filter(g=>groupLessons(g).some(l=>l.side===id));
function openRepertoire(id){repertoire=id;group=null;navigate("repertoire");}
function navigate(v,g){midStop();midVoiceStop();defenseStopVoice();stopIntro();preview=null;view=v;if(g)group=g;render();window.scrollTo(0,0);}
function openChapter(l){stopIntro();group=groups.find(g=>g.match(l));repertoire=l.side;color=l.side;view="lesson";mode="study";start(l);window.scrollTo(0,0);}
function nextChapter(){if(!group||!lesson)return null;const chapters=groupLessons(group);const i=chapters.indexOf(lesson);return i>=0?chapters[i+1]||null:null;}
function save(){try{localStorage.setItem(store,JSON.stringify([...done]));}catch(e){}}
function pickText(pair){return pair[fa?1:0];}
function setFeedback(en,ir){feedback=[en,ir];}
function decision(){if(lesson?.gold)return tr("Watch the f8 bishop before deciding whether to save the b-pawn or exchange it. Gold stars mark key moves.","قبل از تصمیم برای حفظ یا تعویض پیادهٔ b، مسیر فیل f8 را نگاه کن. ستاره‌های طلایی حرکت‌های کلیدی را نشان می‌دهند.");return color==="w"?tr("Start 1.c4. Choose the opponent’s reply: ...c5, ...e5, ...d5, ...g6, ...c6, ...f5, ...b6 or an early ...Bb4. Develop first, then attack the actual weakness.","با c4 شروع کن و پاسخ حریف را انتخاب کن: c5، e5، d5، g6، c6، f5، b6 یا Bb4 زودهنگام. اول توسعه بده و سپس ضعف واقعی حریف را هدف بگیر."):tr("1.e4 → ...d5; after exd5 choose ...Qxd5 (classic) or ...Nf6 (Modern). 1.d4 → ...Nf6; c4 and Nc3 → Nimzo, c4 and Nf3 → QGD; Bf4 → King's Indian setup. If Nf3 comes first, ...g6 keeps the fianchetto option.","مقابل e4 ابتدا d5؛ بعد از exd5 انتخاب کن: Qxd5 کلاسیک یا Nf6 مدرن. مقابل d4 ابتدا Nf6؛ سپس c4 و Nc3 ← نیمزو، c4 و Nf3 ← گامبی وزیر پذیرفته‌نشده، Bf4 ← آرایش کینگز ایندین. اگر ابتدا Nf3 آمد g6 گزینه فینکتو را باز می‌گذارد.");}
function playStep(){const s=lesson.steps[ply];if(!s)return false;const m=game.move({from:s.from,to:s.to});if(!m){setFeedback("Lesson error; restart.","خطای درس؛ دوباره شروع کن.");return false;}ply++;return true;}
function start(l){preview=null;lesson=l;game=new window.Chess();ply=0;selected=null;hint=false;feedback=null;usedHelp=false;mistakes=0;render();}
function finish(){if(ply!==lesson.steps.length)return;if(mode==="practice"&&!usedHelp&&!mistakes){done.add(lesson.id);save();setFeedback("Lesson mastered without hints!","درس را بدون راهنمایی کامل کردی!");}else setFeedback("Lesson complete. Repeat in practice mode without hints to master it.","درس تمام شد؛ برای تسلط، بدون راهنما تمرین کن.");}
function progress(){const n=lesson.steps.slice(0,ply).filter(s=>s.note).length;return [n,lesson.notes.length];}
function perform(from,to){const s=lesson.steps[ply];if(!s||game.turn()!==lesson.side)return;if(from!==s.from||to!==s.to){mistakes++;const legal=game.moves({square:from,verbose:true}).some(m=>m.to===to);setFeedback(legal?"That may be playable, but it is not this lesson's plan. Try again or use Hint.":"Illegal move. Try another square.",legal?"ممکن است این حرکت قابل بازی باشد، اما حرکت این درس نیست. دوباره تلاش کن یا راهنما بگیر.":"حرکت غیرقانونی است؛ خانه دیگری را امتحان کن.");selected=null;renderBoard();renderFeedback();return;}
if(!playStep()){render();return;}feedback=s.note;selected=null;hint=false;finish();render();}
function click(square){if(preview){clickExample(square);return;}if(!lesson||ply===lesson.steps.length||game.turn()!==lesson.side)return;const p=game.get(square);if(p&&p.color===lesson.side){selected=selected===square?null:square;renderBoard();return;}if(selected)perform(selected,square);}
function renderBoard(){const board=el("Board");clearTrainingNode(board);if(!game||!lesson)return;const files=color==="w"?"abcdefgh":"hgfedcba",ranks=color==="w"?"87654321":"12345678";const position=preview?preview.game:game;const step=preview?(preview.practice?preview.steps[preview.index]:null):lesson.steps[ply],last=preview?preview.played[preview.index-1]:lesson.steps[ply-1];const targets=selected&&(!preview||(preview.practice&&position.turn()===lesson.side&&!preview.waiting))?position.moves({square:selected,verbose:true}).map(m=>m.to):[];for(let r=0;r<8;r++)for(let f=0;f<8;f++){const sq=files[f]+ranks[r],p=position.get(sq),b=document.createElement("button");b.type="button";b.className=(r+f)%2?"dark":"light";if(p)b.classList.add("occupied");if(selected===sq)b.classList.add("selected");if(last&&(last.from===sq||last.to===sq))b.classList.add("last");if(!preview&&lesson.gold?.includes(ply-1)&&(last.from===sq||last.to===sq))b.classList.add("polish-gold");if(hint&&step&&(step.from===sq||step.to===sq))b.classList.add("hint");if(targets.includes(sq))b.classList.add("target");if(!preview&&mode==="study"&&ply===lesson.steps.length&&lesson.targets?.includes(sq))b.classList.add("kf-tr-strategy");b.setAttribute("aria-label",sq+(p?" "+(p.color==="w"?"White ":"Black ")+({k:"king",q:"queen",r:"rook",b:"bishop",n:"knight",p:"pawn"}[p.type]):""));setTrainingPiece(b,p);if(f===0){const c=document.createElement("small");c.className="rank";c.textContent=ranks[r];b.append(c);}if(r===7){const c=document.createElement("small");c.className="file";c.textContent=files[f];b.append(c);}b.onclick=()=>click(sq);board.append(b);}fitTrainingBoard(board);renderAlternativeArrows(board,files,ranks);}
// Only the opponent's first move of each validated side example is drawn.
function renderAlternativeArrows(board,files,ranks){
  const legend=el("ArrowLegend");legend.hidden=true;legend.textContent="";
  if(preview||mode!=="study"||!lesson||game.turn()===lesson.side)return;
  const options=lesson.alternatives?.[ply]||[];
  const moves=[],seen=new Set();
  for(const option of options){const steps=validatedExample(option);if(!steps)continue;const m=steps[0],key=m.from+m.to;if(seen.has(key))continue;seen.add(key);moves.push(m);}
  if(!moves.length)return;
  const ns="http://www.w3.org/2000/svg",overlay=document.createElementNS(ns,"svg");
  overlay.setAttribute("class","kf-tr-arrow-overlay");overlay.setAttribute("viewBox","0 0 800 800");overlay.setAttribute("preserveAspectRatio","none");overlay.setAttribute("aria-hidden","true");overlay.setAttribute("focusable","false");
  const center=square=>[files.indexOf(square[0])*100+50,ranks.indexOf(square[1])*100+50];
  function shape(tag,attrs){const node=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));overlay.appendChild(node);}
  for(const m of moves){const [x1,y1]=center(m.from),[x2,y2]=center(m.to),dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);if(len<1)continue;
    const ux=dx/len,uy=dy/len,tipX=x2-ux*10,tipY=y2-uy*10,baseX=tipX-ux*30,baseY=tipY-uy*30,startX=x1+ux*13,startY=y1+uy*13;
    shape("line",{x1:startX,y1:startY,x2:baseX,y2:baseY,stroke:"#9d111b","stroke-width":16,"stroke-linecap":"round",opacity:.8});
    shape("line",{x1:startX,y1:startY,x2:baseX,y2:baseY,stroke:"#ff303e","stroke-width":11,"stroke-linecap":"round",opacity:.94});
    shape("polygon",{points:tipX+","+tipY+" "+(baseX-uy*18)+","+(baseY+ux*18)+" "+(baseX+uy*18)+","+(baseY-ux*18),fill:"#ff303e",stroke:"#9d111b","stroke-width":2,"stroke-linejoin":"round",opacity:.96});
  }
  board.appendChild(overlay);legend.hidden=false;legend.textContent=tr("Red arrows: possible alternative opponent moves","فلش‌های قرمز: حرکت‌های جایگزین احتمالی حریف");
}
// A side example has its own chess instance. It never changes the chapter,
// main-line ply, progress, history, mastery or game state.
function validatedExample(option){try{const sample=new window.Chess();for(const san of lesson.moves.slice(0,ply)){if(!sample.move(san))return null;}const steps=[];for(const san of option.line.split(" ")){const m=sample.move(san);if(!m)return null;steps.push({from:m.from,to:m.to,san:m.san});}return steps.length===6?steps:null;}catch(e){return null;}}
function returnExample(){preview=null;selected=null;hint=false;render();}
function beginExample(option,steps,practice=false){const sample=new window.Chess();for(const san of lesson.moves.slice(0,ply)){if(!sample.move(san))return;}preview={option,steps,game:sample,index:0,played:[],practice,waiting:false,errors:0,help:false,message:null};selected=null;hint=false;advanceExample();}
function advanceExample(){if(!preview)return;if(preview.index===preview.steps.length){returnExample();return;}const step=preview.steps[preview.index];if(!preview.game.move({from:step.from,to:step.to})){returnExample();return;}preview.played.push(step);preview.index++;selected=null;hint=false;preview.message=null;render();}
function examplePlayerTurn(){return !!(preview&&preview.practice&&!preview.waiting&&preview.index<preview.steps.length&&preview.game.turn()===lesson.side);}
function nextExampleReply(p){if(preview!==p||p.index>=p.steps.length||p.game.turn()===lesson.side)return;p.waiting=true;render();setTimeout(()=>{if(preview!==p||view!=="lesson"||!page.classList.contains("active"))return;p.waiting=false;advanceExample();},450);}
function performExample(from,to,reveal=false){if(!examplePlayerTurn())return;const p=preview,step=p.steps[p.index];if(from!==step.from||to!==step.to){p.errors++;const legal=p.game.moves({square:from,verbose:true}).some(m=>m.to===to);p.message=legal?["That is legal, but try the reply taught in this branch.","این حرکت قانونی است، اما پاسخ آموزش‌داده‌شده در این شاخه را پیدا کن."]:["Illegal move. Try again.","حرکت غیرقانونی است؛ دوباره تلاش کن."];selected=null;hint=false;render();return;}if(reveal)p.help=true;advanceExample();if(preview===p&&p.index<p.steps.length)nextExampleReply(p);}
function clickExample(square){if(!examplePlayerTurn())return;const piece=preview.game.get(square);if(piece&&piece.color===lesson.side){selected=selected===square?null:square;renderBoard();return;}if(selected)performExample(selected,square);}
function hintExample(){if(!examplePlayerTurn())return;preview.help=true;hint=true;preview.message=["Hint: "+preview.steps[preview.index].san,"راهنما: "+preview.steps[preview.index].san];render();}
function nextExample(){if(!preview||preview.waiting)return;if(preview.index===preview.steps.length||!preview.practice){advanceExample();return;}if(examplePlayerTurn()){const step=preview.steps[preview.index];performExample(step.from,step.to,true);}else nextExampleReply(preview);}
function renderAlternatives(){const box=el("Alternatives");clearTrainingNode(box);const options=lesson&&lesson.alternatives&&lesson.alternatives[ply]||[];box.hidden=!options.length&&!preview;if(box.hidden)return;
const title=document.createElement("h2");title.textContent=tr("What if your opponent plays differently?","اگر حریف حرکت دیگری انجام دهد چه؟");box.append(title);const caveat=document.createElement("p");caveat.className="kf-tr-muted";caveat.textContent=tr("Illustrative replies, not forced or engine-certified best moves. A different opponent move is not necessarily a mistake.","پاسخ‌های نمونه آموزشی؛ نه حرکات اجباری یا بهترین حرکت تأییدشده با موتور. حرکت متفاوت حریف لزوماً اشتباه نیست.");box.append(caveat);
function action(label,fn){const button=document.createElement("button");button.type="button";button.className="kf-tr-action";button.style.width="100%";button.style.marginBottom="8px";button.textContent=label;button.onclick=fn;box.append(button);return button;}
if(preview){const p=preview,complete=p.index===p.steps.length,ours=examplePlayerTurn();const info=document.createElement("p");info.textContent=complete?pickText(p.option.note):p.practice?tr("Find your three replies on the board. Your opponent's moves are automatic.","سه پاسخ خودت را روی تخته پیدا کن؛ حرکت‌های حریف خودکار انجام می‌شوند."):tr("Example continuation: tap Next for each move.","ادامه نمونه: برای دیدن هر حرکت، دکمه حرکت بعدی را بزن.");box.append(info);
action(tr("Return to main line","بازگشت به خط اصلی"),returnExample);
if(p.practice)action(tr("Restart side practice","تمرین دوباره شاخه فرعی"),()=>beginExample(p.option,p.steps,true));
el("Turn").textContent=(p.practice?tr("Side practice · ","تمرین شاخه فرعی · "):tr("Side example · ","نمونه فرعی · "))+p.index+" / "+p.steps.length+tr(" · main progress paused"," · پیشرفت خط اصلی متوقف است");
const i=p.index-1;if(i>=0)el("Last").textContent=(Math.floor((ply+i)/2)+1)+((ply+i)%2?"... ":". ")+p.played[i].san;
el("Next").textContent=complete?tr("Return to main line","بازگشت به خط اصلی"):p.waiting?tr("Opponent moving…","حریف در حال حرکت…"):p.game.turn()===lesson.side?(p.practice?tr("Reveal answer","نمایش جواب"):tr("Show our answer","نمایش پاسخ ما")):tr("Opponent’s next move","حرکت بعدی حریف");el("Next").disabled=p.waiting;["Back","Restart","Study","Practice"].forEach(key=>el(key).disabled=true);el("Hint").disabled=!ours;
let message=complete?(p.practice?(!p.errors&&!p.help?tr("Excellent! All three replies correct without hints.","عالی! هر سه پاسخ را بدون راهنما درست بازی کردی."):tr("Side practice finished. Try again without hints or mistakes.","تمرین شاخه تمام شد؛ دوباره بدون راهنما و اشتباه امتحان کن.")):pickText(p.option.note)):p.message?pickText(p.message):p.practice?(p.waiting?tr("Opponent is replying…","حریف در حال پاسخ دادن است…"):tr("Your turn — find the taught reply.","نوبت توست؛ پاسخ آموزش‌داده‌شده را پیدا کن.")):i>=0?(((ply+i)%2===0?"w":"b")===lesson.side?tr("Our move: ","حرکت ما: "):tr("Opponent played ","حریف بازی کرد: "))+p.played[i].san:"";el("Feedback").textContent=message;return;}
for(const option of options){const steps=validatedExample(option);if(!steps)continue;const text=document.createElement("p");text.textContent=pickText(option.title)+(mode==="study"?": "+steps.map(m=>m.san).join(" → ")+" — "+pickText(option.note):"");box.append(text);if(mode==="study")action(tr("Show 6 moves on board: ","نمایش ۶ نیم‌حرکت روی تخته: ")+steps.map(m=>m.san).join(" → "),()=>beginExample(option,steps));action(tr("Practice side line: ","تمرین شاخه فرعی: ")+steps[0].san,()=>beginExample(option,steps,true));}}
function renderFeedback(){const s=lesson&&lesson.steps[ply];const next=s?(game.turn()!==lesson.side?tr("Opponent to move. Tap Next move to see the reply.","نوبت حریف است؛ برای دیدن پاسخ، حرکت بعدی را بزن."):mode==="study"?tr("Next: ","حرکت بعد: ")+pickText(s.note)+" · "+s.san:tr("Your move. Find the lesson’s best-fit response.","نوبت توست؛ حرکت مناسب این درس را پیدا کن.")):"";el("Feedback").textContent=feedback?pickText(feedback)+(next?"\n"+next:""):next||tr("Choose a lesson.","یک درس انتخاب کن.");}
function libraryButton(cls,icon,title,subtitle,tail,action){const btn=document.createElement("button");btn.className=cls;btn.type="button";const mark=document.createElement("span");mark.className=cls==="kf-tr-course"?"kf-tr-course-mark":cls==="kf-tr-chapter"?"kf-tr-chapter-number":"kf-tr-folder-icon";mark.textContent=icon;mark.setAttribute("aria-hidden","true");const copy=document.createElement("span"),strong=document.createElement("strong"),small=document.createElement("small");strong.textContent=title;small.textContent=subtitle;copy.append(strong,small);const end=document.createElement("span");end.textContent=tail;end.setAttribute("aria-hidden","true");if(tail==="✓")end.className="kf-tr-mastered";btn.append(mark,copy,end);btn.onclick=action;return btn;}
function progressLabel(items){return items.filter(l=>done.has(l.id)).length+" / "+items.length+tr(" mastered"," مسلط");}
// Chapter zero is a local narrated demonstration, not a video download.
const introFaRecording="https://resource2.heygen.ai/text_to_speech/70b332492e194ffcba69b63a12d6c344/994fc6ecb50440138194c4c5e804b28f/id=6bf3e1edcc95425680af83d344698f33.wav";
let introRun=0,introPlaying=false,introTimers=new Set(),introSpeech=null,introAudioWarning=false,introRecording=null;
function introViewActive(){return view==="intro"||(view==="group"&&(group?.id==="scandinavian"||group?.id==="indian"));}
function introLater(fn,ms,run){const timer=setTimeout(()=>{introTimers.delete(timer);if(run===introRun&&introViewActive())fn();},ms);introTimers.add(timer);return timer;}
function stopIntro(){introRun++;introPlaying=false;if(introRecording){const a=introRecording;introRecording=null;a.onended=null;a.onerror=null;a.ontimeupdate=null;a.onplaying=null;a.onwaiting=null;a.pause();}introTimers.forEach(clearTimeout);introTimers.clear();if(introSpeech){introSpeech.onend=null;introSpeech.onerror=null;introSpeech=null;try{window.speechSynthesis?.cancel();}catch(e){}}const play=document.getElementById("kfIntroPlay");if(play)play.textContent=tr("Play again","پخش دوباره");}
function introDraw(board,position,last,tick,black=false){clearTrainingNode(board);const files=black?"hgfedcba":"abcdefgh",ranks=black?"12345678":"87654321";for(let r=0;r<8;r++)for(let f=0;f<8;f++){const sq=files[f]+ranks[r],p=position.get(sq),cell=document.createElement("div");cell.className="kf-intro-square "+((r+f)%2?"dark":"light");cell.dataset.square=sq;if(last&&(last.from===sq||last.to===sq))cell.classList.add("last");if(last?.to===sq){cell.classList.add("kf-intro-arrival");cell.style.setProperty("--kf-intro-x",((files.indexOf(last.from[0])-f)*114)+"%");cell.style.setProperty("--kf-intro-y",((ranks.indexOf(last.from[1])-r)*114)+"%");}setTrainingPiece(cell,p);if(f===0){const n=document.createElement("small");n.className="rank";n.textContent=ranks[r];cell.append(n);}if(r===7){const n=document.createElement("small");n.className="file";n.textContent=files[f];cell.append(n);}if(tick&&sq===(tick===true?"c4":tick)&&p){cell.classList.add("kf-intro-approved");const check=document.createElement("span");check.className="kf-intro-tick";check.textContent="✓";check.setAttribute("aria-label",tr("Recommended","پیشنهادی"));cell.append(check);}board.append(cell);}fitTrainingBoard(board);}
function stableIntroSlot(node,texts){
 const slot=document.createElement("div");slot.className="kf-intro-stable-slot";slot.append(node);
 for(const value of new Set(texts)){const measure=node.cloneNode(false);measure.removeAttribute("id");measure.removeAttribute("aria-live");measure.removeAttribute("role");measure.setAttribute("aria-hidden","true");measure.classList.add("kf-intro-measure");measure.textContent=value;slot.append(measure);}
 return slot;
}
function buildIntroDemo(panel,e4Demo=false,d4Demo=false){const black=repertoire==="b",scenes=d4Demo?d4IntroScenes:e4Demo?e4IntroScenes:black?blackIntroScenes:introScenes,draw=(board,position,last,tick)=>introDraw(board,position,last,tick,black);const demo=document.createElement("div");demo.className="kf-tr-panel kf-intro-demo"+(d4Demo?" kf-intro-d4":"");const title=document.createElement("h2");title.textContent=d4Demo?tr("A modular system against d4","سیستم ماژولار مقابل d4"):e4Demo?tr("The golden key against e4","کلید طلایی مقابل e4"):black?tr("Two moves, a strong repertoire","دو حرکت، یک برنامه قدرتمند"):tr("One opening, one plan","یک گشایش، یک برنامه");const board=document.createElement("div");board.id="kfIntroBoard";board.setAttribute("role","img");board.setAttribute("aria-label",tr("Animated chessboard","تخته متحرک شطرنج"));const caption=document.createElement("p");caption.className="kf-intro-caption";caption.setAttribute("aria-live","polite");caption.textContent=tr("Press Play to watch the opening demonstration with narration.","برای دیدن نمایش خودکار مهره‌ها همراه با گویندگی، پخش را بزن.");const controls=document.createElement("div");controls.className="kf-intro-controls";const play=document.createElement("button");play.id="kfIntroPlay";play.type="button";play.className="kf-tr-action kf-intro-play";play.textContent=tr("▶ Play with narration","▶ پخش با گویندگی");const status=document.createElement("p");status.className="kf-tr-muted kf-intro-audio-note";status.textContent=e4Demo?tr("Narration uses your device voice. Captions are always available.","گویندگی فارسی با فایل صوتی آماده پخش می‌شود؛ نیازی به نصب صدای فارسی روی گوشی نیست."):tr("English narration uses your device voice. Captions are always available.","گویندگی فارسی با فایل صوتی آماده پخش می‌شود؛ نیازی به نصب صدای فارسی روی گوشی نیست.");controls.append(play);
if(d4Demo){
 const titleSlot=stableIntroSlot(title,[title.textContent,...scenes.map(scene=>pickText(scene.title))]);
 const captionSlot=stableIntroSlot(caption,[caption.textContent,...scenes.map(scene=>pickText(scene.speech)),tr("The demonstration could not continue.","نمایش ادامه پیدا نکرد.")]);
 const statusSlot=stableIntroSlot(status,[status.textContent,"در حال بارگیری گویندگی فارسی…","در حال پخش گویندگی فارسی","در حال بارگیری صدا…","صدا در دسترس نیست؛ نمایش مهره‌ها و متن ادامه دارد.","نمایش بدون صدا تمام شد. حالا می‌توانی آموزش را شروع کنی.","نمایش تمام شد. حالا می‌توانی آموزش را شروع کنی.","نمایش ادامه پیدا نکرد؛ دوباره پخش را بزن.",tr("Voice unavailable on this device. The animation continues with captions.","صدای مناسب در این دستگاه در دسترس نیست؛ نمایش با متن ادامه دارد."),tr("Finished. Start learning whenever you are ready.","نمایش تمام شد. حالا می‌توانی آموزش را شروع کنی.")]);
 demo.append(titleSlot,board,controls,captionSlot,statusSlot);
}else demo.append(title,board,controls,caption,status);
panel.append(demo);draw(board,new window.Chess(),null,false);
play.onclick=()=>{if(introPlaying){stopIntro();return;}stopIntro();introPlaying=true;introAudioWarning=false;const run=introRun;play.textContent=tr("■ Stop","■ توقف");panel.querySelectorAll(".kf-tr-black-intro-link").forEach(btn=>btn.classList.remove("kf-tr-intro-ready"));let position=new window.Chess(),sceneIndex=0;const synth=window.speechSynthesis;
if(fa){
 const audio=new Audio(d4Demo?d4IntroRecording:e4Demo?"https://resource2.heygen.ai/text_to_speech/eb1a9d45919b405eb3d205b0589bec72/994fc6ecb50440138194c4c5e804b28f/id=f43972ea71604e7eb8ec9b4058c4a6fc.wav":black?"https://resource2.heygen.ai/text_to_speech/70b332492e194ffcba69b63a12d6c344/994fc6ecb50440138194c4c5e804b28f/id=0b8a7c3cd86246fd92d398a38c181775.wav":introFaRecording);introRecording=audio;audio.preload="auto";audio.volume=1;audio.muted=false;
 // Scene starts from the measured narration paragraph timings.
 const starts=d4Demo?[0,4.352,5.973,8.021,16.107,21.611,26.503,32]:e4Demo?[0,5.34,13.944,15.523,19.064,24.332,40.508]:black?[0,7.733,10.989,14.056,17.1,20.278,31.657]:[0,6,15.03,21.518,42.928];const moveDelay=e4Demo?[3.072,.05,.05,.05,.05,.05,.05]:black?[4.5,.7,.7,.55,.5,8.8,.6]:[0,.35,.3,0,1.8];const moveInterval=e4Demo?[.5,.5,.45,.50,.65,.5,.45]:black?[.76,.76,.76,.76,.76,.76,.76]:[.76,.76,.52,.76,.76];const endAt=d4Demo?41.53473922902494:e4Demo?46.81077097505669:black?40.328:56.299;let shown=-1,applied=0;
 function currentRun(){return run===introRun&&(d4Demo?(view==="group"&&group?.id==="indian"):e4Demo?(view==="group"&&group?.id==="scandinavian"):view==="intro")&&introRecording===audio;}
 function drawAt(t){if(!currentRun())return;let index=0;while(index+1<starts.length&&t>=starts[index+1])index++;
 if(index!==shown){position=new window.Chess();for(let j=0;j<index;j++){if(scenes[j].reset)position=new window.Chess();for(const san of (scenes[j].moves||"").split(" ").filter(Boolean)){if(!position.move(san))throw Error(san);}}const current=scenes[index];if(current.reset)position=new window.Chess();shown=index;applied=0;title.textContent=pickText(current.title);caption.textContent=pickText(current.speech);draw(board,position,null,false);}
 const current=scenes[index],moves=(current.moves||"").split(" ").filter(Boolean),offset=t-starts[index]-moveDelay[index];const count=d4Demo?d4IntroMoveTimes[index].filter(when=>t-starts[index]>=when).length:offset<0?0:Math.min(moves.length,1+Math.floor(offset/moveInterval[index]));while(applied<count){const m=position.move(moves[applied++]);if(!m)throw Error("recording move");draw(board,position,m,applied===moves.length?current.tick:false);}}
 let silent=false,lastTime=0,lastProgress=performance.now();
 function detachAudio(){audio.onended=null;audio.onerror=null;audio.ontimeupdate=null;audio.onplaying=null;audio.onwaiting=null;audio.pause();}
 function abortDemo(){if(!currentRun())return;stopIntro();status.textContent="نمایش ادامه پیدا نکرد؛ دوباره پخش را بزن.";}
 function finishRecording(){if(!currentRun())return;try{drawAt(endAt);}catch(e){abortDemo();return;}detachAudio();introPlaying=false;introRecording=null;play.textContent="▶ پخش دوباره";status.textContent=silent?"نمایش بدون صدا تمام شد. حالا می‌توانی آموزش را شروع کنی.":"نمایش تمام شد. حالا می‌توانی آموزش را شروع کنی.";if(black)panel.querySelectorAll(".kf-tr-black-intro-link").forEach(btn=>{btn.classList.add("kf-tr-intro-ready");});}
 function fail(){if(!currentRun()||silent)return;silent=true;const from=Math.max(0,Math.min(endAt,Number.isFinite(audio.currentTime)?audio.currentTime:0));detachAudio();status.textContent="صدا در دسترس نیست؛ نمایش مهره‌ها و متن ادامه دارد.";const start=performance.now();
  function tick(){if(!currentRun())return;const t=Math.min(endAt,from+(performance.now()-start)/1000);try{drawAt(t);}catch(e){abortDemo();return;}if(t>=endAt){finishRecording();return;}introLater(tick,100,run);}
  tick();
 }
 function watchdog(){if(!currentRun()||silent)return;const t=audio.currentTime;if(Number.isFinite(t)&&t>lastTime+.02){lastTime=t;lastProgress=performance.now();}if(performance.now()-lastProgress>=15000){fail();return;}introLater(watchdog,1000,run);}
 audio.ontimeupdate=()=>{if(!currentRun()||silent)return;try{drawAt(Math.min(audio.currentTime,endAt));if(black&&!e4Demo&&!d4Demo&&audio.currentTime>=endAt)finishRecording();}catch(e){abortDemo();}};
 audio.onplaying=()=>{if(currentRun()&&!silent)status.textContent="در حال پخش گویندگی فارسی";};
 audio.onwaiting=()=>{if(currentRun()&&!silent)status.textContent="در حال بارگیری صدا…";};
 audio.onerror=fail;audio.onended=()=>{if(audio.currentTime<endAt-.6)fail();else finishRecording();};
 status.textContent="در حال بارگیری گویندگی فارسی…";try{drawAt(0);}catch(e){abortDemo();return;}introLater(watchdog,1000,run);try{const p=audio.play();if(p&&p.catch)p.catch(fail);}catch(e){fail();}return;
}
function audioUnavailable(){introAudioWarning=true;status.textContent=tr("Voice unavailable on this device. The animation continues with captions.","صدای مناسب در این دستگاه در دسترس نیست؛ نمایش با متن ادامه دارد.");}
function scene(){if(run!==introRun||!introViewActive())return;if(sceneIndex>=scenes.length){introPlaying=false;introSpeech=null;play.textContent=tr("▶ Play again","▶ پخش دوباره");if(!introAudioWarning)status.textContent=tr("Finished. Start learning whenever you are ready.","نمایش تمام شد. حالا می‌توانی آموزش را شروع کنی.");if(black)panel.querySelectorAll(".kf-tr-black-intro-link").forEach(btn=>btn.classList.add("kf-tr-intro-ready"));return;}
const current=scenes[sceneIndex++];if(current.reset)position=new window.Chess();const moves=current.moves?current.moves.split(" "):[];title.textContent=pickText(current.title);caption.textContent=pickText(current.speech);draw(board,position,null,false);let movementDone=false,speechDone=false,advanced=false;function advance(){if(movementDone&&speechDone&&!advanced){advanced=true;introLater(scene,650,run);}}
function moveNext(i){if(run!==introRun)return;if(i===moves.length){movementDone=true;advance();return;}try{const m=position.move(moves[i]);if(!m)throw Error(moves[i]);draw(board,position,m,i===moves.length-1?current.tick:false);introLater(()=>moveNext(i+1),760,run);}catch(e){stopIntro();caption.textContent=tr("The demonstration could not continue.","نمایش ادامه پیدا نکرد.");}}
introLater(()=>moveNext(0),moves.length?250:0,run);
const spoken=pickText(current.speech);function speechFinished(){if(run!==introRun||speechDone)return;speechDone=true;introSpeech=null;advance();}
function captionTiming(){introLater(speechFinished,Math.max(3300,spoken.split(/\s+/).length*390),run);}
if(!synth||typeof window.SpeechSynthesisUtterance!=="function"||introAudioWarning){audioUnavailable();captionTiming();return;}try{const voices=synth.getVoices(),prefix=fa?"fa":"en",matching=voices.filter(v=>v.lang.toLowerCase().replace("_","-").split("-")[0]===prefix);if(voices.length&&!matching.length){audioUnavailable();captionTiming();return;}const u=new window.SpeechSynthesisUtterance(spoken);u.lang=fa?"fa-IR":"en-US";if(matching.length)u.voice=matching.find(v=>/natural|neural|online/i.test(v.name))||matching.find(v=>!v.localService)||matching[0];u.rate=.93;u.pitch=1;u.volume=1;u.onend=speechFinished;u.onerror=()=>{if(run!==introRun||speechDone)return;introSpeech=null;audioUnavailable();captionTiming();};introSpeech=u;synth.speak(u);introLater(()=>{if(!speechDone){if(introSpeech===u){u.onend=null;u.onerror=null;introSpeech=null;synth.cancel();}audioUnavailable();speechFinished();}},Math.max(18000,spoken.split(/\s+/).length*1100),run);}catch(e){audioUnavailable();captionTiming();}}
scene();};}

/* Defensive tactics: separate from opening progress and online games. */
const defenseTitle=()=>tr("How to stop falling for tactics","چطور حمله‌های الکی نخوریم؟");
const defenseDemoCase={"title":["Discovered attack: bishop","حمله برخاست: فیل پشت اسب"],"fen":"1b4k1/8/8/4n3/8/8/P6Q/6K1 w - - 0 1","good":"h2g2","bad":"a2a3","reply":"e5f3","line":["b8","e5","h2"],"why":["The knight on e5 hides the bishop's diagonal. ...Nf3+ checks the king and uncovers an attack on h2. Qg2 leaves that diagonal and can capture on f3 if needed.","اسب e5 قطر فیل b8 را بسته. با Nf3+ هم شاه کیش می‌شود، هم وزیر h2 در تیررس فیل قرار می‌گیرد. Qg2 از قطر خطر خارج می‌شود و در صورت نیاز می‌تواند اسب f3 را بگیرد."]};
const defenseRawCases=[
 {
  "id": "bishop-queen",
  "title": [
   "Find the hidden threat",
   "تهدید پنهان را پیدا کن"
  ],
  "fen": "r4rk1/1pq1ppbp/p2pb1p1/4n3/P1PQN2P/4B1P1/1P2PPB1/2R2RK1 w - - 0 17",
  "good": "d4d1",
  "bad": [
   "b2b4",
   "h4h5"
  ],
  "reply": "e5f3",
  "continuation": [
   "e2f3",
   "g7d4"
  ],
  "line": [
   "g7",
   "f6",
   "e5",
   "d4"
  ],
  "target": "d4",
  "why": [
   "...Nf3+ opens the g7-bishop's diagonal toward the queen on d4. In the example, exf3 Bxd4 trades a knight for a queen. Moving the queen to d1 removes it from the diagonal.",
   "با Nf3+، اسب هم کیش می‌دهد و هم قطر فیل g7 را به سوی وزیر d4 باز می‌کند. در ادامه نمونه exf3 و Bxd4، سیاه اسب را با وزیر عوض می‌کند. Qd1 وزیر را از قطر خطر خارج می‌کند."
  ]
 },
 {
  "id": "queen-bishop",
  "title": [
   "Look beyond your own plan",
   "فراتر از نقشه خودت نگاه کن"
  ],
  "fen": "r1b2rk1/pp3ppp/2Nqp3/7n/1bp5/3BP3/PP2NPPP/R1BQ1RK1 b - - 0 11",
  "good": "d6c5",
  "bad": [
   "a7a6",
   "f8e8"
  ],
  "reply": "d3h7",
  "continuation": [
   "g8h7",
   "d1d6"
  ],
  "line": [
   "d1",
   "d2",
   "d3",
   "d4",
   "d5",
   "d6"
  ],
  "target": "d6",
  "why": [
   "White's bishop d3 hides the queen on d1. Bxh7+ forces a response and opens the d-file. After Kxh7, Qxd6 wins the queen. Qc5 takes the queen out of the line.",
   "فیل d3 سفید جلوی وزیر d1 است. Bxh7+ هم کیش می‌دهد و هم ستون d را باز می‌کند. پس از Kxh7، حرکت Qxd6 وزیر را می‌گیرد. Qc5 وزیر سیاه را از ستون خطر خارج می‌کند."
  ]
 },
 {
  "id": "queen-behind-bishop",
  "title": [
   "A threat in a crowded position",
   "تهدید در موقعیت شلوغ"
  ],
  "fen": "3r2k1/4ppbp/p2p2p1/2Q2bq1/1Pp5/4PBP1/P4PKP/2RNR3 w - - 0 25",
  "good": "c5b6",
  "bad": [
   "b4b5"
  ],
  "reply": "f5h3",
  "continuation": [
   "g2h3",
   "g5c5"
  ],
  "line": [
   "g5",
   "f5",
   "e5",
   "d5",
   "c5"
  ],
  "target": "c5",
  "why": [
   "The black queen g5 is hidden behind the f5-bishop. ...Bh3+ opens the fifth rank; even Kxh3 allows ...Qxc5. Qb6 removes the queen from the dangerous rank.",
   "وزیر سیاه g5 پشت فیل f5 است. Bh3+ ردیف پنجم را باز می‌کند؛ حتی پس از Kxh3، سیاه با Qxc5 وزیر را می‌گیرد. Qb6 وزیر سفید را از ردیف خطر خارج می‌کند."
  ]
 },
 {
  "id": "long-diagonal",
  "title": [
   "Look across the whole board",
   "تمام قطر تخته را ببین"
  ],
  "fen": "r1q2rk1/4ppbp/p2pbnp1/1p6/1P1QNP1P/4B1P1/P3P1B1/2RR2K1 b - - 0 16",
  "good": "d6d5",
  "bad": [
   "f8e8",
   "h7h6"
  ],
  "reply": "e4f6",
  "continuation": [
   "e7f6",
   "g2a8"
  ],
  "line": [
   "g2",
   "f3",
   "e4",
   "d5",
   "c6",
   "b7",
   "a8"
  ],
  "target": "a8",
  "why": [
   "Nxf6+ uncovers the bishop g2 on the long diagonal. If Black answers ...exf6, Bxa8 takes the rook. ...d5 places a pawn in the diagonal so that moving the knight does not open a direct attack on a8.",
   "Nxf6+ قطر بلند فیل g2 سفید را باز می‌کند. اگر سیاه exf6 بازی کند، Bxa8 رخ را می‌گیرد. d5 یک پیاده در قطر قرار می‌دهد تا با کنار رفتن اسب، حمله مستقیم به a8 باز نشود."
  ]
 },
 {
  "id": "remove-blocker",
  "title": [
   "Stop the tactic at its source",
   "تاکتیک را از ریشه متوقف کن"
  ],
  "fen": "r1b2rk1/1p1q1p2/p3pRp1/n1P4p/P1p1P3/4P3/1P1b2PP/R1BQ1BK1 w - - 0 18",
  "good": "c1d2",
  "bad": [
   "a1a2",
   "a1a3"
  ],
  "reply": "d2e3",
  "continuation": [
   "c1e3",
   "d7d1"
  ],
  "line": [
   "d7",
   "d6",
   "d5",
   "d4",
   "d3",
   "d2",
   "d1"
  ],
  "target": "d1",
  "why": [
   "...Bxe3+ opens the black queen's d-file attack on d1. After Bxe3, ...Qxd1 follows. Bxd2 removes the blocking bishop before it can move with check; calculate the possible exchanges on d2.",
   "Bxe3+ ستون حمله وزیر سیاه d7 به وزیر d1 را باز می‌کند. پس از Bxe3، سیاه Qxd1 می‌زند. Bxd2 فیل جلویی را قبل از حرکت کیش‌دار از بین می‌برد؛ تعویض‌های احتمالی d2 را هم حساب کن."
  ]
 },
 {
  "id": "discovered-check-black",
  "title": [
   "Think about king safety",
   "به امنیت شاه فکر کن"
  ],
  "fen": "3qr3/2p1bkpn/prnp3p/4pN2/P3P3/1pP2R2/1P1PQPPP/RNB3K1 b - - 0 18",
  "good": "e7f6",
  "bad": [
   "h6h5",
   "b6b8"
  ],
  "reply": "f5d6",
  "continuation": [
   "f7g8",
   "d6e8"
  ],
  "line": [
   "f3",
   "f4",
   "f5",
   "f6",
   "f7"
  ],
  "target": "e8",
  "why": [
   "Nd6+ uncovers a rook check along the f-file, and the knight attacks e8. After ...Kg8, Nxe8 takes the rook. ...Bf6 blocks the rook's checking line before the knight can uncover it.",
   "Nd6+ با کنار رفتن اسب، کیش رخ در ستون f را آشکار می‌کند و اسب به e8 حمله دارد. پس از Kg8، حرکت Nxe8 رخ را می‌گیرد. Bf6 پیشاپیش مسیر کیش رخ را می‌بندد."
  ]
 },
 {
  "id": "discovered-check-white",
  "title": [
   "One move, two threats",
   "یک حرکت، دو تهدید"
  ],
  "fen": "r1b1nrk1/pp3p1p/2pp1q2/4p1p1/2N1P3/1BPPBnP1/P1P2K1P/R2Q1R2 w - - 0 15",
  "good": "d1f3",
  "bad": [
   "d3d4",
   "a2a3"
  ],
  "reply": "f3h2",
  "continuation": [
   "d1f3",
   "h2f1"
  ],
  "line": [
   "f6",
   "f5",
   "f4",
   "f3",
   "f2"
  ],
  "target": "f1",
  "why": [
   "...Nxh2+ uncovers a queen check down the f-file and the knight attacks the rook on f1. After Qf3, ...Nxf1 takes the rook. Qxf3 before the tactic removes the knight entirely.",
   "Nxh2+ کیش کشفی وزیر در ستون f را ایجاد می‌کند و اسب به رخ f1 حمله دارد. بعد از Qf3، سیاه Nxf1 می‌زند. Qxf3 پیش از وقوع تاکتیک اسب را از بین می‌برد."
  ]
 },
 {
  "id": "double-threat",
  "title": [
   "Calculate more than one threat",
   "بیش از یک تهدید را حساب کن"
  ],
  "fen": "rn1q2k1/ppp1brpp/1Bb2p2/3Np3/7N/1Q1P2P1/PP2PPBP/R4RK1 b - - 0 15",
  "good": "c6d5",
  "bad": [
   "d8c8"
  ],
  "reply": "d5e7",
  "continuation": [
   "g8h8",
   "b3f7"
  ],
  "line": [
   "b3",
   "c4",
   "d5",
   "e6",
   "f7"
  ],
  "target": "f7",
  "why": [
   "Nxe7+ reveals the white queen's attack on f7 while the knight also attacks c8. If ...Kh8, Qxf7 wins the rook (the knight can also threaten c8). ...Bxd5 removes the knight before it can play Nxe7+.",
   "Nxe7+ خط وزیر سفید b3 به رخ f7 را باز می‌کند؛ اسب هم وزیر c8 را تهدید می‌کند. در نمونه Kh8 و Qxf7، رخ از دست می‌رود. Bxd5 اسب را قبل از Nxe7+ حذف می‌کند."
  ]
 }
];
let defenseIndex=0,defenseState="start",defenseSelected=null,defenseScore=new Set(),defenseVoice=null,defenseDemoPanel=null,defenseRoot=null,defenseChosen=null,defenseTimer=null,defenseHinted=false,defenseHintVisible=false,defensePly=0;
function defenseMove(g,m){return g.move({from:m.slice(0,2),to:m.slice(2,4)});}
function defensePosition(c){return new window.Chess(c.fen);}
function defenseSAN(c,m){return defenseMove(defensePosition(c),m).san;}
const defenseCases=defenseRawCases.filter(c=>{try{
 const original=defensePosition(c),side=original.turn(),enemy=side==="w"?"b":"w",slider=c.line[0],victim=c.line[c.line.length-1],block=c.reply.slice(0,2);
 const p=original.get(slider),t=original.get(victim);
 if(!p||p.color!==enemy||!["b","r","q"].includes(p.type)||!t||t.color!==side||!c.line.includes(block)||original.board().flat().filter(Boolean).length<(c.id==="queen-behind-bishop"?24:25)||original.isCheck())throw Error("position");
 if(!defenseMove(defensePosition(c),c.good))throw Error("defense");
 for(const bad of c.bad){
  const g=defensePosition(c);if(!defenseMove(g,bad)||!defenseMove(g,c.reply)||!g.isCheck())throw Error("forcing reply");
  if(c.line.slice(1,-1).some(sq=>g.get(sq)))throw Error("discovered line blocked");
  if(!defenseMove(g,c.continuation[0]))throw Error("defense reply");
  const capture=defenseMove(g,c.continuation[1]);if(!capture||!capture.captured||capture.to!==c.target)throw Error("sample capture");
 }
 return true;
}catch(e){console.warn("Invalid defensive tactics case",c.id,e);return false;}});
try{const saved=JSON.parse(localStorage.getItem("kf_defense_midgame_progress_v2")||"[]");if(Array.isArray(saved))defenseScore=new Set(saved.filter(id=>defenseCases.some(c=>c.id===id)));}catch(e){}
function defenseSave(){try{localStorage.setItem("kf_defense_midgame_progress_v2",JSON.stringify([...defenseScore]));}catch(e){}}
function defenseCancelTimer(){if(defenseTimer!==null){clearTimeout(defenseTimer);defenseTimer=null;}if(defenseState==="pending"){defenseState="start";defenseChosen=null;defensePly=0;}}
function defenseRefresh(){
 if(!defenseRoot||!defenseRoot.isConnected){renderLibrary();return;}
 const root=defenseRoot,oldBoard=root.querySelector("#kfDefensePracticeBoard");
 const sameCase=root.dataset.caseIndex===String(defenseIndex);
 const oldTop=oldBoard?oldBoard.getBoundingClientRect().top:null;
 const oldHeight=root.getBoundingClientRect().height;
 // Build off-screen so the live page never collapses while the exercise is redrawn.
 const fragment=document.createDocumentFragment();
 renderDefenseExercise(fragment);
 if(sameCase&&oldHeight>0)root.style.minHeight=Math.ceil(oldHeight)+"px";
 else root.style.minHeight="";
 root.replaceChildren(fragment);
 root.dataset.caseIndex=String(defenseIndex);
 const board=root.querySelector("#kfDefensePracticeBoard");
 fitTrainingBoard(board);
 if(oldTop!==null&&board&&sameCase){
  const delta=board.getBoundingClientRect().top-oldTop;
  if(Number.isFinite(delta)&&Math.abs(delta)>1){
   const scroll=document.scrollingElement;
   if(scroll)scroll.scrollTop+=delta;
   else window.scrollTo(window.pageXOffset||0,(window.pageYOffset||0)+delta);
  }
 }
}

function defenseStopVoice(){defenseCancelTimer();defenseRoot=null;if(defenseVoice){defenseVoice.pause();defenseVoice.ontimeupdate=null;defenseVoice.onended=null;defenseVoice.onerror=null;}defenseVoice=null;defenseDemoPanel=null;}
function defenseReset(i){defenseCancelTimer();defenseIndex=i;defenseState="start";defenseSelected=null;defenseChosen=null;defenseHinted=false;defenseHintVisible=false;defensePly=0;defenseRefresh();}

const defenseRecording="https://resource2.heygen.ai/text_to_speech/eb1a9d45919b405eb3d205b0589bec72/994fc6ecb50440138194c4c5e804b28f/id=3772a65a61dc4bdcbe37e617b63fc5fc.wav";
const defenseBeats=[
 [0,0,["To reach 1500, learn to avoid tactics, not just attack.","برای رسیدن به ریتینگ ۱۵۰۰، فقط حمله کردن را یاد نگیر؛ یاد بگیر بی‌دلیل تاکتیک نخوری."]],
 [8.405,0,["A discovered attack: a piece moves away and opens the line behind it.","حمله برخاست: مهره‌ای کنار می‌رود و مسیر حمله مهره پشتش را باز می‌کند."]],
 [16.256,1,["The black bishop is behind its knight. White's queen sits on the same diagonal.","فیل سیاه پشت اسبش قرار گرفته و وزیر سفید روی همان قطر است."]],
 [22.387,1,["White ignores the threat and plays a3.","سفید تهدید را نادیده می‌گیرد و پیاده a3 را بازی می‌کند."]],
 [24.819,2,["Black plays Nf3+: a check on the king.","اسب سیاه با حرکت Nf3+ به شاه کیش می‌دهد."]],
 [27.812,3,["The bishop's diagonal opens and the queen is exposed.","هم‌زمان قطر فیل باز می‌شود و وزیر سفید در خطر قرار می‌گیرد."]],
 [32.377,4,["Go back to the original position: prevent the tactic with Qg2.","به موقعیت اولیه برگرد؛ قبل از وقوع تاکتیک با Qg2 وزیر را از قطر خطر خارج کن."]],
 [36.815,5,["Look behind the blocking piece.","فقط مهره جلویی را نبین؛ همیشه بپرس پشت این مهره چی قرار دارد؟"]],
 [41.318,5,["A hidden bishop, rook or queen can open a dangerous line.","اگر پشتش فیل، رخ یا وزیر باشد، مراقب باز شدن مسیر حمله باش."]],
 [46.468,5,["Check all checks, captures and threats before every move.","قبل از هر حرکت، کیش‌ها، گرفتن مهره‌ها و تهدیدهای حریف را بررسی کن."]],
 [52.015,5,["Now try the exercises below.","حالا با تمرین‌های پایین صفحه، خودت جلوی تاکتیک حریف را بگیر."]]
];
function buildDefenseDemo(){
 if(defenseDemoPanel)return defenseDemoPanel;
 const demo=document.createElement("div");demo.className="kf-tr-panel kf-intro-demo kf-intro-d4 kf-defense-video";
 const title=document.createElement("h2");title.textContent=tr("Video lesson · Discovered attack","آموزش ویدیویی · حمله برخاست");demo.append(title);
 const board=document.createElement("div");board.id="kfIntroBoard";board.setAttribute("aria-label",tr("Animated example","تخته نمایش آموزشی"));demo.append(board);
 const caption=document.createElement("p");caption.className="kf-intro-caption";caption.textContent=pickText(defenseBeats[0][2]);demo.append(stableIntroSlot(caption,defenseBeats.map(x=>pickText(x[2]))));
 const audio=document.createElement("audio");audio.preload="none";audio.src=defenseRecording;audio.controls=true;audio.setAttribute("aria-label",tr("Persian narration","گویندگی فارسی"));audio.style.width="100%";demo.append(audio);
 const controls=document.createElement("div");controls.className="kf-intro-controls";demo.append(controls);
 const play=document.createElement("button");play.type="button";play.className="kf-tr-action kf-intro-play";play.textContent=tr("▶ Play video lesson","▶ پخش آموزش ویدیویی");controls.append(play);
 const status=document.createElement("p");status.className="kf-intro-audio-note kf-tr-muted";status.textContent="";status.setAttribute("role","status");demo.append(status);
 let lastKey="";
 function drawAt(t){
  let i=0;while(i+1<defenseBeats.length&&t>=defenseBeats[i+1][0])i++;
  const c=defenseDemoCase,phase=defenseBeats[i][1],g=defensePosition(c);let last=null,tick=null,marks=[];
  if(phase===1&&t>=23.9){last=defenseMove(g,c.bad);}
  if(phase===2||phase===3){defenseMove(g,c.bad);last=defenseMove(g,c.reply);}
  if(phase===4&&t>=35.35||phase===5){last=defenseMove(g,c.good);tick="g2";}
  if(i>=2&&phase<=3)marks=phase>=2?["b8","f3","g1","h2"]:["b8","e5","h2"];
  const key=i+":"+g.fen();if(key===lastKey)return;lastKey=key;
  caption.textContent=pickText(defenseBeats[i][2]);introDraw(board,g,last,tick,false);
  for(const sq of marks){const cell=board.querySelector('[data-square="'+sq+'"]');if(cell)cell.classList.add("kf-defense-danger");}
 }
 play.onclick=()=>{if(audio.paused){if(audio.ended||audio.currentTime>=56.1)audio.currentTime=0;const p=audio.play();if(p&&p.catch)p.catch(()=>{status.textContent=tr("Could not play audio. Use the controls to retry.","پخش صدا انجام نشد؛ دوباره تلاش کن.");});}else audio.pause();};
 audio.onplay=()=>{play.textContent=tr("Ⅱ Pause","Ⅱ توقف موقت");status.textContent=tr("Playing Persian narration","در حال پخش گویندگی فارسی");};
 audio.onpause=()=>{play.textContent=tr("▶ Continue","▶ ادامه پخش");};
 audio.ontimeupdate=()=>drawAt(audio.currentTime);
 audio.onseeked=()=>drawAt(audio.currentTime);
 audio.onended=()=>{drawAt(56.2116);play.textContent=tr("▶ Play again","▶ پخش دوباره");status.textContent=tr("Now try the exercises below.","حالا تمرین‌های پایین صفحه را انجام بده.");};
 audio.onerror=()=>{status.textContent=tr("Audio unavailable. The lesson text and exercises are still available.","صدا در دسترس نیست؛ متن درس و تمرین‌ها قابل استفاده‌اند.");};
 defenseVoice=audio;defenseDemoPanel=demo;drawAt(0);return demo;
}


function renderDefense(lib){
 const panel=document.createElement("article");panel.className="kf-tr-panel kf-defense";
 const add=(tag,txt)=>{const n=document.createElement(tag);n.textContent=txt;panel.append(n);return n;};
 add("h2",tr("Look behind every piece","پشت هر مهره را ببین"));
 add("p",tr("Before moving, check the opponent's possible checks, captures and threats. A bishop, rook or queen hidden behind another piece may attack when the blocker moves.","قبل از حرکت، کیش‌ها، گرفتن مهره‌ها و تهدیدهای حریف را بررسی کن. اگر فیل، رخ یا وزیر حریف پشت مهره‌ای پنهان باشد، با کنار رفتن آن مهره ممکن است حمله آشکار شود."));
 panel.append(buildDefenseDemo());
 defenseRoot=document.createElement("section");defenseRoot.className="kf-defense-exercise";panel.append(defenseRoot);lib.append(panel);defenseRoot.dataset.caseIndex=String(defenseIndex);renderDefenseExercise(defenseRoot);
}
function renderDefenseExercise(root){
 clearTrainingNode(root);
 const add=(tag,txt,cls,parent=root)=>{const n=document.createElement(tag);if(txt!==null)n.textContent=txt;if(cls)n.className=cls;parent.append(n);return n;};
 const action=(parent,txt,fn)=>{const b=add("button",txt,"kf-tr-action",parent);b.type="button";b.onclick=fn;return b;};
 add("h2",tr("Middlegame challenge","چالش وسط بازی"),"kf-defense-section-title");
 if(!defenseCases.length){add("p",tr("Exercises unavailable.","تمرین‌ها در دسترس نیستند."));return;}
 const c=defenseCases[defenseIndex]||defenseCases[0],g=defensePosition(c),side=g.turn(),black=side==="b",options=[c.good,...c.bad],files=black?"hgfedcba":"abcdefgh",ranks=black?"12345678":"87654321";
 const status=add("div",null,"kf-defense-status");add("span",tr("Exercise ","تمرین ")+(defenseIndex+1)+" / "+defenseCases.length,null,status);add("strong",defenseScore.size+" / "+defenseCases.length+" "+tr("solved unaided","حل بدون راهنما"),null,status);
 const progress=add("progress",null);progress.max=defenseCases.length;progress.value=defenseScore.size;progress.setAttribute("aria-label",tr("Solved without help","حل بدون راهنما"));
 const topics=add("div",null,"kf-defense-topics");defenseCases.forEach((v,i)=>{const b=action(topics,(i+1)+(defenseScore.has(v.id)?" ✓":""),()=>defenseReset(i));b.setAttribute("aria-current",String(defenseIndex===i));b.disabled=defenseState==="pending";});
 add("h3",pickText(c.title));
 add("p",black?tr("Black to move · prevent the opponent's tactic","نوبت سیاه · جلوی تاکتیک حریف را بگیر"):tr("White to move · prevent the opponent's tactic","نوبت سفید · جلوی تاکتیک حریف را بگیر"),"kf-defense-turn");
 add("p",tr("Choose the safer move from the candidates. A natural-looking move may allow an immediate discovered attack.","از میان حرکت‌های پیشنهادی، حرکت امن‌تر را پیدا کن. ممکن است یک حرکت ظاهراً طبیعی، فوراً به حریف فرصت حمله برخاست بدهد."));
 let last=null;
 if(defenseState==="good")last=defenseMove(g,c.good);
 if(["pending","bad","demo"].includes(defenseState)&&defenseChosen){
  last=defenseMove(g,defenseChosen);
  if(defenseState!=="pending"){last=defenseMove(g,c.reply);for(const san of c.continuation.slice(0,defensePly))last=defenseMove(g,san);}
 }
 const board=add("div",null,"kf-defense-board");board.id="kfDefensePracticeBoard";board.setAttribute("aria-label",tr("Middlegame defensive tactics board","تخته تمرین تاکتیک دفاعی وسط بازی"));
 function attempt(m,demo=false){
  if(defenseState!=="start"||!options.includes(m))return;
  if(defenseVoice&&!defenseVoice.paused)defenseVoice.pause();
  defenseSelected=null;defenseChosen=m;defensePly=0;
  if(m===c.good){defenseState="good";if(!defenseHinted){defenseScore.add(c.id);defenseSave();}defenseRefresh();return;}
  defenseHinted=true;defenseState="pending";defenseRefresh();
  defenseTimer=setTimeout(()=>{defenseTimer=null;if(view!=="defense"||!page.classList.contains("active")){defenseState="start";return;}defenseState=demo?"demo":"bad";defenseRefresh();},650);
 }
 const danger=defenseState==="bad"||defenseState==="demo";
 const marks=danger?[...c.line,c.target,c.reply.slice(2)]:defenseHintVisible&&defenseState==="start"?c.line:[];
 for(let row=0;row<8;row++)for(let col=0;col<8;col++){
  const sq=files[col]+ranks[row],p=g.get(sq),b=document.createElement("button");b.type="button";b.dataset.square=sq;b.className="kf-intro-square "+((row+col)%2?"dark":"light");
  b.classList.toggle("kf-defense-selected",defenseSelected===sq);
  b.classList.toggle("kf-defense-danger",danger&&marks.includes(sq));
  b.classList.toggle("kf-defense-hint",!danger&&marks.includes(sq));
  b.classList.toggle("kf-defense-victim",danger&&defensePly===0&&sq===c.target);
  b.classList.toggle("kf-defense-last",!!last&&(sq===last.from||sq===last.to));
  b.classList.toggle("kf-defense-option",defenseState==="start"&&!!defenseSelected&&options.some(m=>m.slice(0,2)===defenseSelected&&m.slice(2)===sq));
  b.setAttribute("aria-label",sq+(p?" "+p.color+p.type:""));setTrainingPiece(b,p);
  if(col===0)add("small",ranks[row],"rank",b);if(row===7)add("small",files[col],"file",b);
  b.onclick=()=>{if(defenseState!=="start")return;if(p&&p.color===side){defenseSelected=defenseSelected===sq?null:sq;defenseRefresh();}else if(defenseSelected){const m=defenseSelected+sq;if(options.includes(m))attempt(m);else{defenseSelected=null;defenseRefresh();}}};board.append(b);
 }
 if(danger||defenseHintVisible&&defenseState==="start"){
  const ns="http://www.w3.org/2000/svg",overlay=document.createElementNS(ns,"svg");overlay.setAttribute("viewBox","0 0 800 800");overlay.setAttribute("aria-hidden","true");overlay.classList.add("kf-tr-arrow-overlay");
  const coord=sq=>[files.indexOf(sq[0])*100+50,ranks.indexOf(sq[1])*100+50];
  const [x1,y1]=coord(c.line[0]),[x2,y2]=coord(c.line[c.line.length-1]);const l=document.createElementNS(ns,"line");for(const [k,v] of Object.entries({x1,y1,x2,y2,stroke:danger?"#ec4646":"#edb744","stroke-width":12,"stroke-linecap":"round","stroke-dasharray":danger?"":"18 12",opacity:.78}))l.setAttribute(k,String(v));overlay.append(l);
  if(danger&&c.target!==c.line[c.line.length-1]){const [sx,sy]=coord(c.reply.slice(2)),[tx,ty]=coord(c.target);const link=document.createElementNS(ns,"line");for(const [k,v] of Object.entries({x1:sx,y1:sy,x2:tx,y2:ty,stroke:"#ec4646","stroke-width":8,"stroke-dasharray":"13 10",opacity:.9}))link.setAttribute(k,String(v));overlay.append(link);}
  board.append(overlay);
 }
 const feedback=add("div",null,"kf-defense-feedback kf-defense-result");feedback.setAttribute("role","status");
 if(defenseState==="start"){add("p",defenseHintVisible?tr("Look along the highlighted line and consider the opponent's checks.","مسیر مشخص‌شده را نگاه کن و کیش‌های احتمالی حریف را حساب کن."):tr("What could the opponent play if you ignore their threat?","اگر تهدید حریف را نادیده بگیری، چه حرکتی می‌تواند انجام دهد؟"),null,feedback);}
 else if(defenseState==="pending"){add("p",tr("Opponent is responding…","حریف در حال پاسخ دادن است…"),null,feedback);}
 else if(defenseState==="good"){add("strong",tr("✓ Threat prevented","✓ آفرین! جلوی تاکتیک را گرفتی"),"kf-defense-success",feedback);add("p",pickText(c.why),null,feedback);}
 else{const tmp=defensePosition(c);const first=defenseMove(tmp,defenseChosen),reply=defenseMove(tmp,c.reply);const seq=[first.san,reply.san];for(const m of c.continuation.slice(0,defensePly))seq.push(defenseMove(tmp,m).san);
  add("strong",tr("Discovered attack!","حمله برخاست!"),"kf-defense-failure",feedback);
  add("p",seq.join(" → "),"kf-defense-notation",feedback);add("p",pickText(c.why),null,feedback);}
 const choices=add("div",null,"kf-tr-actions kf-defense-choices");
 if(defenseState==="start"||defenseState==="pending"){
  // Rotate candidate order so the correct move does not have a fixed slot.
  const ordered=options.slice();const rotation=(defenseIndex+1)%ordered.length;ordered.push(...ordered.splice(0,rotation));
  ordered.forEach(m=>action(choices,defenseSAN(c,m),()=>attempt(m)));
  const hintButton=action(choices,defenseHintVisible?tr("Hide hint","مخفی کردن راهنما"):tr("Hint","راهنمای تهدید"),()=>{defenseHintVisible=!defenseHintVisible;if(defenseHintVisible)defenseHinted=true;defenseRefresh();});hintButton.setAttribute("aria-pressed",String(defenseHintVisible));
  action(choices,tr("Show opponent's tactic","نمایش تاکتیک حریف"),()=>attempt(c.bad[0],true));
  if(defenseState==="pending")for(const button of choices.querySelectorAll("button"))button.disabled=true;
 }else if(defenseState!=="pending"){
  if(danger&&defensePly<c.continuation.length)action(choices,tr("Next move of the example","حرکت بعدی نمونه"),()=>{defensePly++;defenseRefresh();});
  action(choices,tr("Try again","تمرین دوباره"),()=>{const used=defenseHinted;defenseReset(defenseIndex);defenseHinted=used;defenseRefresh();});
  if(defenseState==="good")action(choices,tr("See the mistake","دیدن حرکت اشتباه"),()=>{defenseState="start";attempt(c.bad[0],true);});
 }
 const nav=add("div",null,"kf-tr-actions");const prev=action(nav,tr("Previous","قبلی"),()=>defenseReset(defenseIndex-1));prev.disabled=defenseIndex===0||defenseState==="pending";
 const next=action(nav,defenseIndex+1<defenseCases.length?tr("Next exercise","تمرین بعدی"):tr("Review from start","مرور از ابتدا"),()=>defenseReset(defenseIndex+1<defenseCases.length?defenseIndex+1:0));next.disabled=defenseState==="pending";
 add("p",tr("These are legal illustrative middlegame positions. The choices train one motif; other legal moves are not necessarily bad.","این موقعیت‌ها نمونه‌های قانونی وسط بازی هستند. گزینه‌ها برای تمرین یک الگوی تاکتیکی انتخاب شده‌اند؛ سایر حرکت‌های قانونی لزوماً اشتباه نیستند."),"kf-tr-muted");
 fitTrainingBoard(board);
}

/* Practical middlegame: independent, validated positions from the opening course. */
const midTitle=()=>tr("What to do after the opening","بعد از شروع بازی چه کار کنیم؟");
const midCases=[
 {id:"safety",source:"english-c6",at:14,good:"O-O",other:"h3",line:["O-O","O-O"],title:["King safety first","اول امنیت شاه"],ask:["Both sides are developing. What is White's most useful priority before opening the center?","هر دو طرف در حال گسترش مهره‌ها هستند. پیش از باز کردن مرکز، اولویت مفیدتر سفید چیست؟"],hint:["Look at the king on e1 and the rook on h1.","به شاه e1 و رخ h1 نگاه کن."],why:["White castles, securing the king and bringing the rook into play. Black can castle too. Now both sides can calculate central breaks. Castling is a priority here, not a rule to castle regardless of danger.","سفید قلعه می‌رود تا شاه امن‌تر شود و رخ وارد بازی شود. سیاه هم می‌تواند قلعه برود. حالا هر دو طرف می‌توانند شکستن مرکز را حساب کنند. قلعه در این موقعیت اولویت دارد، نه اینکه همیشه و در هر شرایطی باید قلعه رفت."],otherWhy:["h3 is legal and may be useful later, but it does not address the exposed king or develop the rook.","h3 قانونی است و شاید بعداً مفید باشد، اما امنیت شاه و فعالیت رخ را در اولویت نمی‌گذارد."],notes:[["White secures the king and activates the rook.","سفید شاه را امن‌تر و رخ را فعال می‌کند."],["Black also castles. Now reassess the center.","سیاه هم قلعه می‌رود. حالا مرکز را دوباره ارزیابی کن."]],marks:["e1","h1","g1","f1"]},
 {id:"piece",source:"english-e5",at:16,good:"Be3",other:"a3",line:["Be3","Be6","Rc1"],title:["Improve your worst piece","ضعیف‌ترین مهره را فعال کن"],ask:["The king is safe. Which move improves White's least active minor piece and supports the center?","شاه امن است. کدام حرکت فیل غیرفعال سفید را وارد بازی می‌کند و مرکز را تقویت می‌کند؟"],hint:["The bishop on c1 has not developed yet.","فیل c1 هنوز توسعه پیدا نکرده است."],why:["Be3 develops the c1-bishop, supports d4 and connects the rooks once the queen moves. The follow-up Rc1 uses the c-file. Improve coordination before looking for a speculative attack.","Be3 فیل c1 را فعال می‌کند، از d4 حمایت می‌کند و با حرکت بعدی وزیر مسیر ارتباط رخ‌ها باز می‌شود. در ادامه Rc1 از ستون c استفاده می‌کند. قبل از حمله حدسی، هماهنگی مهره‌ها را بهتر کن."],otherWhy:["a3 may prevent a future ...Nb4, but it does not activate the bishop; no immediate need for a3 is shown in this exercise.","a3 ممکن است جلوی Nb4 را بگیرد، اما فیل را فعال نمی‌کند؛ در این تمرین نیاز فوری به a3 نشان داده نشده است."],notes:[["The bishop enters play and covers d4.","فیل وارد بازی می‌شود و d4 را پوشش می‌دهد."],["Black develops its bishop too.","سیاه هم فیل خود را توسعه می‌دهد."],["White brings the rook toward the c-file.","سفید رخ را به ستون c می‌آورد."]],marks:["c1","e3","d4"]},
 {id:"file",source:"english-e5",at:18,good:"Rc1",other:"h3",line:["Rc1","f6","d4"],title:["Use a semi-open file","از ستون نیمه‌باز استفاده کن"],ask:["White has no c-pawn, but Black has a pawn on c7. Which move puts a rook on this useful file?","سفید در ستون c پیاده ندارد، اما سیاه هنوز پیاده c7 دارد. کدام حرکت رخ را وارد این ستون مفید می‌کند؟"],hint:["Find the rook on a1 and the free c1 square.","رخ a1 و خانه آزاد c1 را پیدا کن."],why:["Rc1 puts a rook on the semi-open c-file behind the c3-knight. It does not immediately win c7: the knight and opposing defenders still matter. Prepare pressure and calculate the central break d4.","Rc1 رخ را پشت اسب c3 در ستون نیمه‌باز c قرار می‌دهد. قرار نیست فوراً پیاده c7 را ببرد؛ اسب و مدافعان حریف هنوز مهم‌اند. فشار را آماده کن و پیشروی مرکزی d4 را حساب کن."],otherWhy:["h3 can give the king air or stop ...Bg4, but it does not use this semi-open file.","h3 می‌تواند به شاه فضای فرار بدهد یا جلوی Bg4 را بگیرد، ولی از ستون نیمه‌باز استفاده نمی‌کند."],notes:[["The rook occupies the c-file; the knight still blocks direct pressure.","رخ وارد ستون c می‌شود؛ اسب هنوز مانع فشار مستقیم است."],["Black supports e5 with ...f6.","سیاه با f6 از e5 حمایت می‌کند."],["White challenges the center with d4 in this line.","سفید در این نمونه با d4 مرکز را به چالش می‌کشد."]],marks:["a1","c1","c3","c7"]},
 {id:"break",source:"scandi-a5-v2",at:27,good:"e5",other:"a6",line:["e5","dxe5","Nxe5"],title:["Find a central pawn break","پیشروی مناسب پیاده در مرکز"],ask:["Play as Black. Both kings are castled. Which move directly challenges White's d4-pawn and opens central play?","با مهره سیاه بازی کن. هر دو شاه قلعه رفته‌اند. کدام حرکت مستقیماً پیاده d4 سفید را به چالش می‌کشد و بازی مرکز را باز می‌کند؟"],hint:["Look at the black pawn on e6 and the knight on d7.","به پیاده سیاه e6 و اسب d7 نگاه کن."],why:["...e5 attacks d4 and challenges White's center. After dxe5, ...Nxe5 is a legal recapture in this example. The point is to calculate central exchanges, not to push every central pawn automatically.","e5 به d4 حمله می‌کند و مرکز سفید را به چالش می‌کشد. پس از dxe5، حرکت Nxe5 در این نمونه پاسخ قانونی است. هدف محاسبه تعویض‌های مرکزی است، نه پیشروی خودکار همه پیاده‌ها."],otherWhy:["...a6 may be useful on the queenside later but does not directly challenge d4.","a6 شاید بعداً در جناح وزیر مفید باشد، اما مستقیماً d4 را به چالش نمی‌کشد."],notes:[["Black challenges d4.","سیاه d4 را به چالش می‌کشد."],["White captures on e5.","سفید در e5 می‌گیرد."],["Black recaptures with the knight. Reassess the position.","سیاه با اسب پس می‌گیرد. موقعیت را دوباره ارزیابی کن."]],marks:["e6","e5","d4","d7"]},
 {id:"attack",source:"english-sym",at:24,good:"Nd5",other:"h3",line:["Nd5","Bxd5","cxd5","Qd7"],title:["Attack when the position permits","وقتی موقعیت اجازه می‌دهد حمله کن"],ask:["White's pieces are coordinated. Find a knight move that attacks the black queen and can reveal the rook's pressure.","مهره‌های سفید هماهنگ شده‌اند. حرکت اسبی را پیدا کن که به وزیر سیاه حمله کند و بتواند فشار رخ را آشکار کند."],hint:["The queen is on c7. Can a white knight reach d5?","وزیر سیاه در c7 است. آیا اسب سفید می‌تواند به d5 برسد؟"],why:["Nd5 attacks Qc7. If Black chooses ...Bxd5, cxd5 opens the c-file with tempo against the queen on c7; ...Qd7 is the example reply. Black can choose other replies, so this is a concrete plan, not a forced win.","Nd5 به وزیر c7 حمله می‌کند. اگر سیاه Bxd5 را انتخاب کند، cxd5 ستون c را با تمپو علیه وزیر c7 باز می‌کند؛ Qd7 پاسخ نمونه است. سیاه پاسخ‌های دیگری هم دارد، پس این یک نقشه مشخص است، نه برد اجباری."],otherWhy:["h3 is legal but misses the immediate opportunity to gain a tempo against the queen.","h3 قانونی است، اما فرصت فوری گرفتن تمپو از وزیر را از دست می‌دهد."],notes:[["The knight attacks the queen on c7.","اسب به وزیر c7 حمله می‌کند."],["One possible reply is ...Bxd5.","یکی از پاسخ‌های ممکن Bxd5 است."],["The c-pawn recaptures, uncovering the rook's attack.","پیاده c پس می‌گیرد و حمله رخ آشکار می‌شود."],["The queen retreats in this sample continuation.","وزیر در این ادامه نمونه عقب‌نشینی می‌کند."]],marks:["c3","d5","c7","c1"]}
];
function midBase(c){const source=lessons.find(l=>l.id===c.source),g=new window.Chess();if(!source)throw Error("Missing example");for(const san of source.line.split(" ").slice(0,c.at))if(!g.move(san))throw Error(san);return g;}
const midValid=midCases.filter(c=>{try{const g=midBase(c),m=g.move(c.good);if(!m||c.line[0]!==c.good||c.notes.length!==c.line.length)throw Error(c.id);c.answer={from:m.from,to:m.to};const alt=midBase(c).move(c.other);if(!alt)throw Error(c.other);c.alternative={from:alt.from,to:alt.to};const test=midBase(c);for(const san of c.line)if(!test.move(san))throw Error(san);return true;}catch(e){console.warn("Invalid middlegame case",c.id,e);return false;}});
let midIndex=0,midMode="learn",midStep=0,midChoice="",midSelected=null,midTimer=null,midHelp=false,midCorrect=new Set();
try{const saved=JSON.parse(localStorage.getItem("kf_midgame_progress_v1")||"[]");if(Array.isArray(saved))midCorrect=new Set(saved.filter(id=>midValid.some(c=>c.id===id)));}catch(e){}
function midStop(){if(midTimer!==null){clearTimeout(midTimer);midTimer=null;}}
function midSave(){try{localStorage.setItem("kf_midgame_progress_v1",JSON.stringify([...midCorrect]));}catch(e){}}
function midReset(i=midIndex,mode=midMode){midStop();midIndex=i;midMode=mode;midStep=0;midChoice="";midSelected=null;midHelp=false;renderLibrary();}
function midChoose(m){const c=midValid[midIndex];if(!c||midChoice==="correct")return;midSelected=null;if(m===c.good){midChoice="correct";midStep=1;if(!midHelp){midCorrect.add(c.id);midSave();}}else if(m===c.other){midChoice="other";midHelp=true;}renderLibrary();}
function midAdvance(){const c=midValid[midIndex];if(!c)return;if(midStep<c.line.length){midStep++;renderLibrary();}}
function midPlay(){const c=midValid[midIndex];if(!c)return;if(midTimer!==null){midStop();renderLibrary();return;}if(midStep>=c.line.length)midStep=0;const tick=()=>{if(view!=="middlegame"||!page.classList.contains("active")){midStop();return;}if(midStep<c.line.length)midStep++;if(midStep>=c.line.length){midTimer=null;renderLibrary();return;}midTimer=setTimeout(tick,1800);renderLibrary();};midTimer=setTimeout(tick,500);renderLibrary();}

/* Recorded narration lesson: measured speech timing drives an independent demonstration board. */
const midRecording="https://resource2.heygen.ai/text_to_speech/3ee53f0d40034f8ca9dce71eeb637254/994fc6ecb50440138194c4c5e804b28f/id=1db379f039a04870a32020adc4c83deb.wav";
const midDuration=79.8597052154195;
const midBeats=[
 {at:0,id:"safety",moves:[],title:["After the opening: find a plan","بعد از گشایش: نقشه پیدا کن"],caption:["Stop memorizing moves. Ask five practical questions about your position.","از اینجا به بعد به جای حفظ حرکت، باید نقشه پیدا کنی. برای هر موقعیت پنج سؤال از خودت بپرس."]},
 {at:9.465,id:"safety",moves:[14.287],title:["1 · King safety","۱ · امنیت شاه"],caption:["Check immediate threats and secure the king before opening the center. Here White castles.","آیا حریف تهدید فوری دارد و شاه من امن است؟ در این نمونه سفید قلعه می‌رود. قبل از باز کردن مرکز، امنیت شاه را تأمین کن."]},
 {at:19.556,id:"piece",moves:[25.7],title:["2 · Improve your least active piece","۲ · فعال کردن مهره غیرفعال"],caption:["The c1-bishop enters play with Be3 and supports the center.","به فیل سفید در خانه c1 نگاه کن. با آوردن فیل به e3، مهره وارد بازی می‌شود و از مرکز حمایت می‌کند."]},
 {at:30.625,id:"file",moves:[37.964],title:["3 · Use the semi-open file","۳ · استفاده از ستون نیمه‌باز"],caption:["White has no c-pawn; bring the rook to c1 and prepare pressure on this file.","سفید در ستون c پیاده ندارد، ولی سیاه هنوز پیاده دارد. رخ را به c1 بیاور تا فشار روی ستون نیمه‌باز آماده شود."]},
 {at:42.333,id:"break",moves:[47.624,51.444,52.852],title:["4 · Challenge the center","۴ · به چالش کشیدن مرکز"],caption:["From Black's side: ...e5 challenges d4. In this example, dxe5 is answered by ...Nxe5.","از دید سیاه نگاه کن: e5 مرکز سفید را به چالش می‌کشد. در این نمونه بعد از dxe5، سیاه با Nxe5 پس می‌گیرد."]},
 {at:54.815,id:"attack",moves:[57.929,61.427,63.048],title:["5 · Attack with a concrete reason","۵ · حمله با دلیل مشخص"],caption:["Nd5 attacks the queen. If ...Bxd5, cxd5 opens the rook's attack along the c-file.","Nd5 به وزیر حمله می‌کند. اگر سیاه Bxd5 بازی کند، cxd5 خط رخ را به سوی وزیر باز می‌کند."]},
 {at:67.306,id:"attack",moves:[57.929,61.427,63.048,67.306],title:["Reassess after every move","بعد از هر حرکت دوباره ارزیابی کن"],caption:["Threats and safety → activity → files → pawn structure → tactics. Now try the exercises.","اول تهدیدها و امنیت شاه، بعد فعالیت مهره‌ها، ستون‌ها، ساختار پیاده و فرصت تاکتیکی. بعد از هر پاسخ حریف دوباره موقعیت را بررسی کن. حالا نوبت تمرین توست."]}
];
let midVoiceAudio=null,midVoicePanel=null;
function midVoiceStop(){
 const a=midVoiceAudio;midVoiceAudio=null;
 if(a){a.onplay=a.onpause=a.onended=a.onerror=a.ontimeupdate=a.onseeked=null;a.pause();}
 if(midVoicePanel){midVoicePanel.remove();midVoicePanel=null;}
}
function ensureMidVoice(lib){
 if(midVoicePanel&&midVoicePanel.isConnected)return;
 const demo=document.createElement("article");demo.className="kf-tr-panel kf-intro-demo kf-intro-d4 kf-mid-video";
 const make=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==null)n.textContent=txt;if(cls)n.className=cls;demo.append(n);return n;};
 make("h2",tr("Narrated lesson · 5 questions","آموزش ویدیویی · پنج سؤال"),"kf-mid-video-heading");
 const title=make("h3",pickText(midBeats[0].title),"kf-mid-video-title");
 const board=make("div",null,"kf-mid-board");board.id="kfMidVideoBoard";board.setAttribute("aria-label",tr("Narrated middlegame demonstration","تخته نمایش گویندگی وسط بازی"));
 const caption=document.createElement("p");caption.className="kf-intro-caption";caption.textContent=pickText(midBeats[0].caption);demo.append(stableIntroSlot(caption,midBeats.map(b=>pickText(b.caption))));
 const audio=make("audio",null);audio.preload="none";audio.src=midRecording;audio.controls=true;audio.setAttribute("aria-label",tr("Persian narration","گویندگی فارسی"));
 const controls=make("div",null,"kf-intro-controls");
 const play=document.createElement("button");play.type="button";play.className="kf-tr-action kf-intro-play";play.textContent=tr("▶ Play video lesson","▶ پخش آموزش ویدیویی");controls.append(play);
 const status=make("p",tr("Board moves follow the narration.","حرکت مهره‌ها با گویندگی هماهنگ است."),"kf-intro-audio-note kf-tr-muted");status.setAttribute("role","status");
 let previous="";
 function drawAt(t){
  let i=0;while(i+1<midBeats.length&&t>=midBeats[i+1].at)i++;
  const b=midBeats[i],c=midValid.find(x=>x.id===b.id),count=b.moves.filter(x=>t>=x).length,key=i+":"+count;
  if(key===previous)return;previous=key;title.textContent=pickText(b.title);caption.textContent=pickText(b.caption);
  if(!c){clearTrainingNode(board);status.textContent=tr("Example unavailable; narration continues.","نمونه در دسترس نیست؛ گویندگی ادامه دارد.");return;}
  const g=midBase(c),black=g.turn()==="b";let last=null;for(const san of c.line.slice(0,count))last=g.move(san);
  introDraw(board,g,last,count===1?last?.to:false,black);
  if(count===0&&i>0){for(const cell of board.children)if(c.marks.includes(cell.dataset.square))cell.classList.add("kf-mid-focus");}
 }
 play.onclick=()=>{if(audio.paused){if(audio.ended||audio.currentTime>=midDuration-.1)audio.currentTime=0;const p=audio.play();if(p&&p.catch)p.catch(()=>{status.textContent=tr("Audio could not play. Tap to retry.","پخش صدا انجام نشد؛ دوباره تلاش کن.");});}else audio.pause();};
 audio.onplay=()=>{midStop();play.textContent=tr("Ⅱ Pause","Ⅱ توقف موقت");status.textContent=tr("Playing Persian narration","در حال پخش گویندگی فارسی");};
 audio.onpause=()=>{play.textContent=tr("▶ Continue","▶ ادامه پخش");};
 audio.ontimeupdate=()=>drawAt(audio.currentTime);
 audio.onseeked=()=>drawAt(audio.currentTime);
 audio.onended=()=>{drawAt(midDuration);play.textContent=tr("▶ Play again","▶ پخش دوباره");status.textContent=tr("Now try the five exercises below.","حالا پنج تمرین پایین صفحه را انجام بده.");};
 audio.onerror=()=>{status.textContent=tr("Audio unavailable; the written lesson and exercises still work.","صدا در دسترس نیست؛ درس متنی و تمرین‌ها قابل استفاده‌اند.");};
 midVoiceAudio=audio;midVoicePanel=demo;lib.parentNode.insertBefore(demo,lib);drawAt(0);
}

function renderMid(lib){
 ensureMidVoice(lib);
 const panel=document.createElement("article");panel.className="kf-tr-panel kf-mid";
 const node=(parent,tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==null)e.textContent=txt;if(cls)e.className=cls;parent.append(e);return e;};
 const btn=(parent,txt,fn,cls="kf-tr-action")=>{const e=node(parent,"button",txt,cls);e.type="button";e.onclick=fn;return e;};
 node(panel,"p",tr("The opening gives you a position, not a script for the whole game. Reassess after every opponent move.","گشایش به تو یک موقعیت می‌دهد، نه یک دستورالعمل ثابت تا پایان بازی. بعد از هر حرکت حریف، دوباره موقعیت را ارزیابی کن."),"kf-mid-lead");
 const framework=node(panel,"div",null,"kf-mid-framework");
 [["01",tr("Safety","امنیت")],["02",tr("Activity","فعالیت مهره")],["03",tr("Files","ستون‌ها")],["04",tr("Pawn breaks","شکستن مرکز")],["05",tr("Tactics","فرصت تاکتیکی")]].forEach(([n,t])=>{const item=node(framework,"div",null,"kf-mid-chip");node(item,"strong",n);node(item,"span",t);});
 if(!midValid.length){node(panel,"p",tr("Examples unavailable.","نمونه‌ها در دسترس نیستند."));lib.append(panel);return;}
 const c=midValid[midIndex]||midValid[0],base=midBase(c),black=base.turn()==="b";
 const progress=node(panel,"div",null,"kf-mid-progress");node(progress,"span",tr("Independent practice progress","پیشرفت تمرین بدون راهنما"));node(progress,"strong",midCorrect.size+" / "+midValid.length);const bar=node(panel,"progress",null);bar.max=midValid.length;bar.value=midCorrect.size;
 const chapters=node(panel,"div",null,"kf-mid-chapters");
 midValid.forEach((v,i)=>{const b=btn(chapters,(i+1)+(midCorrect.has(v.id)?" ✓":""),()=>midReset(i),"kf-tr-action");b.setAttribute("aria-label",pickText(v.title));b.setAttribute("aria-current",String(i===midIndex));});
 node(panel,"h2",(midIndex+1)+" · "+pickText(c.title));
 const modes=node(panel,"div",null,"kf-tr-actions");
 const learn=btn(modes,tr("Learn the plan","یادگیری نقشه"),()=>midReset(midIndex,"learn"));learn.setAttribute("aria-pressed",String(midMode==="learn"));
 const practice=btn(modes,tr("Find the move","تمرین تصمیم‌گیری"),()=>midReset(midIndex,"practice"));practice.setAttribute("aria-pressed",String(midMode==="practice"));
 node(panel,"p",black?tr("You play Black","نوبت تو با مهره سیاه"):tr("You play White","نوبت تو با مهره سفید"),"kf-mid-side");
 node(panel,"p",pickText(c.ask));
 const board=node(panel,"div",null,"kf-mid-board");board.id="kfIntroBoard";board.setAttribute("aria-label",tr("Middlegame training board","تخته آموزشی وسط بازی"));
 const g=midBase(c);let last=null;
 if(midMode==="practice"&&midChoice==="other")last=g.move(c.other);else for(const san of c.line.slice(0,midStep))last=g.move(san);
 introDraw(board,g,last,midStep===1?last?.to:false,black);
 const interactive=midMode==="practice"&&!midChoice;
 for(const cell of board.children){const sq=cell.dataset.square;if(!sq)continue;
  if((midMode==="learn"&&midStep===0||midHelp&&!midChoice)&&c.marks.includes(sq))cell.classList.add("kf-mid-focus");
  if(interactive){cell.setAttribute("role","button");cell.tabIndex=0;cell.setAttribute("aria-label",sq);if(sq===midSelected)cell.classList.add("kf-mid-selected");
   const choose=()=>{const p=g.get(sq);if(p&&p.color===g.turn()){midSelected=midSelected===sq?null:sq;renderLibrary();return;}if(!midSelected)return;for(const san of [c.good,c.other]){const m=san===c.good?c.answer:c.alternative;if(m.from===midSelected&&m.to===sq){midChoose(san);return;}}midSelected=null;renderLibrary();};cell.onclick=choose;cell.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choose();}};
  }
 }
 const feedback=node(panel,"div",null,"kf-mid-feedback");feedback.setAttribute("role","status");
 if(midMode==="learn"){
  node(feedback,"strong",tr("The reasoning","دلیل انتخاب"));node(feedback,"p",pickText(c.why));if(midStep>0)node(feedback,"p",c.line.slice(0,midStep).join(" → ")+" · "+pickText(c.notes[midStep-1]),"kf-mid-caption");
  else node(feedback,"p",tr("Watch the sample continuation; it is not forced.","ادامه نمونه را ببین؛ این دنباله اجباری نیست."),"kf-mid-caption");
  const controls=node(panel,"div",null,"kf-tr-actions");const prev=btn(controls,tr("Previous move","حرکت قبلی"),()=>{midStop();midStep--;renderLibrary();});prev.disabled=midStep===0;const next=btn(controls,tr("Next move","حرکت بعدی"),()=>{midStop();midAdvance();});next.disabled=midStep===c.line.length;btn(controls,midTimer!==null?tr("Pause","توقف"):tr("▶ Play example","▶ پخش نمونه"),midPlay);
 }else if(!midChoice){
  node(feedback,"p",midHelp?pickText(c.hint):tr("Choose the move that best serves the stated goal. Other legal moves may also be playable.","حرکتی را انتخاب کن که بهتر به هدف گفته‌شده می‌رسد. حرکت‌های قانونی دیگر لزوماً اشتباه نیستند."));
  const options=node(panel,"div",null,"kf-tr-actions");const choices=midIndex%2?[c.good,c.other]:[c.other,c.good];choices.forEach(san=>btn(options,san,()=>midChoose(san)));btn(options,tr("Hint","راهنما"),()=>{midHelp=true;renderLibrary();});
 }else if(midChoice==="other"){
  node(feedback,"strong",tr("Legal, but not the goal of this exercise","قانونی است، اما هدف این تمرین نیست"));node(feedback,"p",pickText(c.otherWhy));btn(panel,tr("Try the other plan","دوباره امتحان کن"),()=>{midChoice="";midSelected=null;renderLibrary();});
 }else{
  node(feedback,"strong",tr("✓ Correct plan","✓ نقشه درست"));node(feedback,"p",pickText(c.why));node(feedback,"p",c.line.slice(0,midStep).join(" → ")+" · "+pickText(c.notes[midStep-1]),"kf-mid-caption");
  if(midStep<c.line.length)btn(panel,tr("Show the continuation","نمایش ادامه نمونه"),midAdvance);
 }
 const nav=node(panel,"div",null,"kf-tr-actions");const prevCase=btn(nav,tr("Previous topic","موضوع قبلی"),()=>midReset(midIndex-1));prevCase.disabled=midIndex===0;if(midIndex+1<midValid.length)btn(nav,tr("Next topic","موضوع بعدی"),()=>midReset(midIndex+1));else btn(nav,tr("Review from start","مرور از ابتدا"),()=>midReset(0));
 node(panel,"p",tr("Your routine: checks, captures and threats → king safety → least active piece → files and pawn breaks → calculate the opponent's reply.","روال فکری تو: کیش‌ها، گرفتن‌ها و تهدیدها ← امنیت شاه ← غیرفعال‌ترین مهره ← ستون‌ها و پیشروی پیاده ← محاسبه پاسخ حریف."),"kf-mid-lead");
 lib.append(panel);fitTrainingBoard(board);
}


/* Independent golden-move practice. Each case starts from its own legal opening line. */
const goldenRaw=[["classic",["Avoid the discovered attack","پیشگیری از حمله کشفی"],"e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O e6 Re1 Nbd7 Bd2","Qc7",["d2","c3","a5","c6"],["White's bishop reaches d2 behind Nc3; the c-pawn has vacated c7.","فیل سفید به d2 پشت اسب c3 آمده و پیاده سیاه از c7 به c6 رفته است."],["Move the queen along a5–b6–c7 before the knight moves and uncovers the bishop's attack.","قبل از حرکت اسب و باز شدن قطر فیل، وزیر را از a5 از مسیر b6 به c7 ببر."],["If c7 or b6 is occupied, or c7 is attacked, choose another safe retreat. Qc7 is not forced in every position.","اگر b6 یا c7 اشغال است یا c7 زیر حمله است، عقب‌نشینی دیگری انتخاب کن. Qc7 همیشه اجباری نیست."]],["classic",["Prepare the queen's retreat","آماده‌سازی مسیر فرار وزیر"],"e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3","c6",["a5","c3","c7","d4"],["The queen is on a5 and White has developed Nc3; c7 is still occupied.","وزیر در a5 و اسب سفید در c3 است؛ خانه c7 هنوز با پیاده سیاه اشغال است."],["Play c6 to free c7 and control b5 and d5.","با c6 خانه c7 را برای وزیر آزاد کن و b5 و d5 را زیر کنترل بگیر."],["If White already has a direct attack on the queen or a stronger immediate threat, answer that first.","اگر سفید همین حالا به وزیر حمله مستقیم کرده یا تهدید فوری قوی‌تری دارد، اول به آن پاسخ بده."]],["classic",["Free the light-square bishop","آزاد کردن فیل سفیدخانه"],"e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4","Bf5",["c8","d7","e6","e7","f5"],["The d-pawn is gone and the diagonal c8–d7–e6–f5 is open before ...e6.","پیاده d تعویض شده و قطر c8–d7–e6–f5 پیش از e6 باز است."],["Develop the bishop outside the future e6–c6 pawn structure.","فیل را پیش از تشکیل ساختار پیاده‌های e6 و c6 به بیرون زنجیره بیاور."],["Do not force Bf5 if White can capture it for free or win the queen with a discovered attack.","اگر سفید می‌تواند فیل را رایگان بگیرد یا با حمله کشفی وزیر را ببرد، Bf5 را به زور بازی نکن."]],["classic",["Pin the c3-knight","آچمز اسب c3"],"e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 e6 Bc4","Bb4",["f8","c3","d2","e1"],["White's king is still on e1, the knight is on c3, d2 is empty and the f8-bishop's route is open.","شاه سفید هنوز e1، اسب c3 و خانه d2 خالی است؛ مسیر فیل f8 باز شده."],["Bb4 pins the knight to the king along b4–c3–d2–e1.","با Bb4 اسب را در قطر b4–c3–d2–e1 به شاه آچمز کن."],["After White castles or puts a piece on d2, this absolute pin no longer works.","بعد از قلعه سفید یا قرار گرفتن مهره‌ای در d2، این آچمز مطلق دیگر برقرار نیست."]],["classic",["Develop without blocking c-pawn","توسعه اسب بدون بستن پیاده c"],"e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O e6 Re1","Nbd7",["b8","f6","c6","d7"],["The bishop is already outside the pawn chain; both black knights can reach d7.","فیل سیاه از زنجیره بیرون آمده و هر دو اسب سیاه می‌توانند به d7 بروند."],["Use the b8-knight, leaving Nf6 in place to control e4 and keeping c6 available for the pawn.","اسب b8 را به d7 ببر؛ اسب f6 برای کنترل e4 بماند و پیاده c6 مسدود نشود."],["If d7 is needed immediately by another piece or White threatens something concrete, reassess.","اگر d7 برای مهره دیگری لازم است یا سفید تهدید مشخصی دارد، ابتدا آن را بررسی کن."]],["classic",["Prevent the Nb5 attack","جلوگیری از حمله اسب به وزیر d6"],"e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3","a6",["d6","c3","b5","a7"],["Queen on d6; White's c3-knight could jump to b5 and attack it.","وزیر سیاه d6 و اسب سفید c3 است؛ Nb5 می‌تواند به وزیر حمله کند."],["a6 controls b5 before the knight jumps there.","با a6 پیش از پرش اسب، b5 را کنترل کن."],["If the knight has already reached b5 and attacks the queen, check the queen's safety first; a6 is a preventive option, not mandatory.","اگر اسب قبلاً به b5 رسیده و به وزیر حمله کرده، اول امنیت وزیر را بررسی کن؛ a6 گزینه پیشگیرانه است، نه اجباری."]],["classic",["Break the d4 center","شکستن مرکز با c5"],"e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O e6 Re1 Be7 Ne5 O-O Be3 Nbd7 Nxd7 Qxd7 Qe2 b5 Bb3 a5 a4 b4 Nb1","c5",["c6","d4","b1","g8"],["White has a pawn on d4, the c3-knight has retreated to b1, and Black has castled.","پیاده سفید در d4، اسب c3 به b1 عقب رفته و شاه سیاه قلعه رفته است."],["Attack d4 with c5. In this example dxc5 can be met by Qc6, regaining pressure on the pawn.","با c5 به d4 فشار بیاور. در این نمونه پس از dxc5، حرکت Qc6 فشار بر پیاده را برمی‌گرداند."],["Do not open the center with your king exposed or if White can win c5 without compensation.","با شاه ناامن یا وقتی سفید می‌تواند c5 را بدون جبران ببرد، مرکز را باز نکن."]],["classic",["Open the e-file","شکستن مرکز با e5"],"e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O e6 Re1 Nbd7 Bd2 Qc7 Qe2 Bd6 h3 O-O Rad1 Rfe8 Bb3 h6 Bc1","e5",["e6","d4","d7","d6","e8"],["Black is castled; Re8, Bd6 and Nd7 support the advance. White has just retreated the bishop to c1.","شاه سیاه قلعه رفته؛ رخ e8، فیل d6 و اسب d7 از پیشروی حمایت می‌کنند و فیل سفید به c1 برگشته است."],["Challenge d4. In the model line dxe5 Nxe5 Nxe5 Rxe5 opens the e-file for the rook.","با e5 به d4 حمله کن. در نمونه، dxe5 Nxe5 Nxe5 Rxe5 ستون e را برای رخ باز می‌کند."],["Count the captures on e5 before playing; do not assume the same break works without these supporting pieces.","پیش از حرکت، تعویض‌ها در e5 را بشمار؛ بدون این مهره‌های حامی همین پیشروی را قطعی ندان."]],["classic",["Occupy the open d-file","تصاحب ستون باز d"],"e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O e6 Re1 Be7 Ne5 O-O Be3 Nbd7 Nxd7 Qxd7 Qe2 b5 Bb3 a5 a4 b4 Nb1 c5 dxc5 Qc6 Bc4 Bxc5 Bxc5 Qxc5 Nd2","Rfd8",["f8","d8","d2","c5"],["Both d-pawns are gone, White's knight stands on d2 and the f8-rook can reach d8.","هر دو پیاده d از ستون خارج شده‌اند، اسب سفید در d2 است و رخ f8 مسیر باز تا d8 دارد."],["Bring the f-rook onto the open file and pressure the knight on d2.","رخ f8 را به ستون باز d ببر و به اسب d2 فشار بیاور."],["If the file is blocked or the rook is needed to protect the king, do not move it blindly.","اگر ستون بسته است یا رخ برای دفاع شاه لازم است، آن را کورکورانه جابه‌جا نکن."]],["modern",["Recover the gambit pawn","پس گرفتن پیاده با اسب"],"e4 d5 exd5 Nf6 d4","Nxd5",["f6","d5","d4"],["White plays d4 without protecting the pawn on d5 with c4.","سفید d4 بازی کرده و پیاده d5 را با c4 حمایت نکرده است."],["Recover d5 with the knight and occupy a central square.","پیاده d5 را با اسب پس بگیر و اسب را در مرکز مستقر کن."],["Against c4 the d5-pawn is protected; calculate before trying to capture it.","اگر سفید c4 بازی کرده، پیاده d5 حمایت می‌شود؛ پیش از گرفتن آن محاسبه کن."]],["modern",["Retreat with a target","عقب‌نشینی اسب همراه با فشار"],"e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4","Nb6",["c4","d5","b6"],["White's c4-pawn attacks the knight on d5; b6 is free.","پیاده سفید c4 به اسب d5 حمله کرده و b6 خالی است."],["Retreat to b6, from where the knight attacks c4.","اسب را به b6 ببر؛ از آنجا پیاده c4 را تهدید می‌کند."],["Check whether c4 is defended before capturing it later; an attack is not a free pawn.","پیش از گرفتن c4 در آینده، مدافعانش را بررسی کن؛ تهدید کردن به معنی پیاده رایگان نیست."]],["modern",["Prepare long-diagonal pressure","آماده‌سازی فشار فیل در قطر بلند"],"e4 d5 exd5 Nf6 d4 Nxd5 Nf3","g6",["g7","f8","d4","g8"],["The knight has recovered d5 and White has a central d4-pawn.","اسب پیاده d5 را پس گرفته و سفید پیاده مرکزی d4 دارد."],["Prepare Bg7 and castling; the bishop can support future pressure on the center.","با g6 حرکت Bg7 و قلعه را آماده کن تا فیل در آینده به مرکز فشار بیاورد."],["If White is already threatening the king or the knight on d5, answer the immediate threat first.","اگر سفید همین حالا شاه یا اسب d5 را تهدید می‌کند، ابتدا به تهدید فوری پاسخ بده."]],["modern",["Block the bishop check","دفع کیش فیل"],"e4 d5 exd5 Nf6 Bb5+","Bd7",["b5","c6","d7","e8"],["White gives Bb5+ along b5–c6–d7–e8; the c8-bishop can interpose on d7.","فیل سفید در b5 از قطر b5–c6–d7–e8 کیش داده و فیل c8 می‌تواند در d7 حائل شود."],["Block the check while developing the bishop and attacking Bb5.","با توسعه فیل، کیش را دفع و فیل b5 را تهدید کن."],["...c6 is another known option; compare the resulting positions rather than treating Bd7 as forced.","c6 نیز گزینه شناخته‌شده دیگری است؛ موقعیت‌های حاصل را مقایسه کن و Bd7 را اجباری ندان."]],["modern",["Challenge the protected pawn","به چالش کشیدن پیاده حمایت‌شده"],"e4 d5 exd5 Nf6 c4","c6",["c4","d5","c7"],["White has played c4 to hold the extra d5-pawn.","سفید با c4 از پیاده اضافی d5 حمایت کرده است."],["Attack d5 with c6; d4 cxd5 can lead to a Panov-like structure.","با c6 به d5 حمله کن؛ d4 cxd5 می‌تواند به ساختاری شبیه پانوف برسد."],["If White takes on c6, calculate the recapture and development; this is a gambit choice, not a forced win.","اگر سفید c6 را گرفت، پس‌گیری و توسعه را محاسبه کن؛ این انتخاب گامبی است، نه برد اجباری."]],["modern",["Icelandic gambit","گامبی ایسلندی"],"e4 d5 exd5 Nf6 c4","e6",["c4","d5","e7","f8"],["White holds d5 with c4 and Black can open lines by offering e6.","سفید با c4 پیاده d5 را نگه داشته و سیاه می‌تواند با پیشنهاد e6 خطوط را باز کند."],["After dxe6 Bxe6, gain development and open lines in exchange for a pawn.","پس از dxe6 Bxe6 در برابر یک پیاده، توسعه و خطوط باز به دست بیاور."],["A deliberate gambit: compensation is not guaranteed. Choose c6 instead if you want the other repertoire branch.","گامبی عمدی است و جبران تضمین‌شده نیست؛ اگر شاخه دیگر را می‌خواهی c6 را بررسی کن."]],["modern",["Develop with check","توسعه همراه با کیش"],"e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4","Bb4+",["f8","b4","c3","d2","e1"],["In the Icelandic gambit, White played d4 and the king remains on e1; c3 and d2 are empty.","در گامبی ایسلندی سفید d4 بازی کرده، شاه e1 مانده و c3 و d2 خالی هستند."],["Bb4+ develops the bishop with tempo along the open diagonal.","با Bb4+ فیل را همراه با کیش در قطر باز توسعه بده."],["If c3 or d2 is occupied or the king has moved, the same move may no longer be check.","اگر c3 یا d2 اشغال باشد یا شاه حرکت کرده باشد، همین حرکت ممکن است دیگر کیش نباشد."]],["modern",["Portuguese gambit","گامبی پرتغالی"],"e4 d5 exd5 Nf6 d4","Bg4",["c8","d7","e6","f5","g4","d1"],["After d4, the c8-bishop's diagonal to g4 is open, and White has not played h3.","پس از d4 قطر فیل c8 تا g4 باز است و سفید هنوز h3 نزده است."],["Develop the bishop to g4, attacking the queen along g4–f3–e2–d1 and delaying recovery of d5.","فیل را به g4 ببر تا در قطر g4–f3–e2–d1 وزیر را تهدید کنی و پس‌گیری d5 را به تعویق بیندازی."],["An optional gambit, not a mandatory reply to d4. If White blocks with f3, calculate the resulting bishop retreat or exchange.","گامبی اختیاری است، نه پاسخ اجباری به d4؛ اگر سفید با f3 راه را بست، عقب‌نشینی یا تعویض فیل را محاسبه کن."]]];
const attackRaw=[["attack-classic",["Fishing Pole · long castling","فیشینگ‌پول (چوب ماهیگیری) · قلعه بزرگ"],"e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 O-O O-O-O h3","h5",["g4","h3","h7","h8","d5","g1","c8"],["White castles short and plays h3 against Bg4. Black's king is on c8, rook h8 and queen d5.","سفید قلعه کوچک رفته و با h3 به فیل g4 حمله کرده است. شاه سیاه در c8، رخ در h8 و وزیر در d5 است."],["Play h5 instead of retreating. If hxg4 hxg4, the h-file opens for Rh8 and the g4 pawn attacks Nf3. Aim to bring the queen toward the h-file if safe.","به‌جای عقب‌نشینی فیل، h5 را بازی کن. اگر سفید hxg4 و سیاه hxg4 بزند، ستون h برای رخ h8 باز می‌شود و پیاده g4 به اسب f3 حمله می‌کند. در صورت امن بودن مسیر، وزیر را به ستون h برسان."],["A conditional sacrifice, not a forced win. White may decline or attack the queen with Nc3. Check queen access and counterplay against your own king.","قربانی مشروط است، نه برد اجباری. سفید می‌تواند فیل را نگیرد یا با Nc3 به وزیر حمله کند؛ مسیر امن وزیر و ضدحمله به شاه خودت را بررسی کن."],"hxg4 hxg4","https://chessdesk.app/openings/scandinavian-defense",["Against 3.Nf3, develop Bg4 and Nc6, castle long once safe, keep Rh8 on its file. White's short castle and h3 create the hook. The sample shows the open file, not a guaranteed mate.","مقابل Nf3، فیل را به g4 و اسب را به c6 ببر؛ وقتی امن است قلعه بزرگ برو و رخ h8 را سر جای خود نگه دار. قلعه کوچک و h3 سفید قلاب حمله را فراهم می‌کند. نمونه باز شدن ستون را نشان می‌دهد، نه مات تضمینی."]],["attack-classic",["Queenside pawn storm","یورش پیاده‌ها به شاه جناح وزیر"],"e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bc4 e6 Bd2 c6 Qe2 Bb4 a3 Nbd7 O-O-O Bxc3 Bxc3 Qc7 Bd2","b5",["c1","b7","c7","a7","c4"],["White has castled long to c1, the c4 bishop can be attacked by b5, and Black's queen is on c7. Black can still castle short; the e6-pawn is pinned by Qe2 until the king leaves e8.","شاه سفید قلعه بزرگ رفته و در c1 است؛ فیل c4 هدف b5 و وزیر سیاه در c7 است. سیاه هنوز می‌تواند قلعه کوچک برود؛ تا وقتی شاه در e8 است، پیاده e6 به‌وسیله وزیر e2 آچمز است."],["Start with ...b5 to attack Bc4. If White retreats to d3, castle short immediately: O-O removes the pin on e6. In this model, Kb1 a5 Ne5 b4 a4 Nb6 Bxf5 exf5 illustrates the pawn storm and shows that Black can now recapture the bishop. The sequence after a5 follows a Stockfish 19 Lite depth-18 principal variation.","با b5 به فیل c4 حمله کن. اگر سفید به d3 برگشت، فوراً قلعه کوچک برو تا آچمز پیاده e6 رفع شود. در نمونه Kb1 a5 Ne5 b4 a4 Nb6 Bxf5 exf5، هم یورش پیاده‌ها را می‌بینی و هم اینکه سیاه حالا می‌تواند فیل را پس بگیرد. ادامه بعد از a5 از خط اصلی پیشنهادی استاک‌فیش ۱۹ لایت در عمق ۱۸ گرفته شده است."],["Do not play ...a5 or ...b4 before addressing the pin after Bd3: Bxf5 can win a bishop. ...Bxd3 is another strong option. The pawn storm is conditional, not a forced attack; reassess after each white reply.","پس از Bd3، پیش از رفع آچمز با a5 یا b4 ادامه نده؛ Bxf5 می‌تواند فیل را ببرد. Bxd3 هم گزینه قوی دیگری است. یورش پیاده‌ها مشروط است، نه حمله اجباری؛ بعد از هر پاسخ سفید موقعیت را دوباره بررسی کن."],"Bd3 O-O Kb1 a5 Ne5 b4 a4 Nb6 Bxf5 exf5","https://chesster.gg/openings/scandinavian/introduction",["Develop Nf6 and Bf5, support the center with e6 and c6, develop Bb4 and Nbd7, then exchange on c3 and retreat Qc7. When White castles long, target c1. In this example b5 gains a tempo, but secure your own king after Bd3 before continuing the pawn storm.","با Nf6 و Bf5 توسعه بده، با e6 و c6 مرکز را حمایت کن، Bb4 و Nbd7 را انجام بده، سپس در c3 تعویض کن و وزیر را به c7 برگردان. وقتی سفید قلعه بزرگ رفت، هدف شاه c1 است. در این نمونه b5 با تمپو است، اما بعد از Bd3 پیش از ادامه یورش شاه خودت را امن کن."]],["attack-modern",["Fishing Pole · long castling and queen entry","فیشینگ‌پول مدرن · قلعه بزرگ و ورود وزیر"],"e4 d5 exd5 Nf6 Nf3 Qxd5 Be2 Bg4 O-O Nc6 c3 O-O-O h3","h5",["g4","h3","h7","h8","d5","c6","f6","g1","c8","c3","d2"],["White has castled short, played c3 while the d-pawn remains on d2, and attacked Bg4 with h3. Black has castled long, Rh8 is on the h-file and Qd5 can reach h5.","سفید قلعه کوچک رفته، c3 بازی کرده و پیاده d هنوز در d2 است؛ سپس با h3 به فیل g4 حمله کرده. شاه سیاه قلعه بزرگ رفته، رخ در h8 و مسیر وزیر d5 به h5 باز است."],["Play h5. If hxg4 hxg4, the h-file opens. Re1 Qh5 Kf1 gxf3 Bxf3 Qf5 shows the queen entering and the g-pawn capturing Nf3. Stockfish 19 Lite depth 18: equal before h5, +0.21 White after h5, +4.60 Black after the accepted sacrifice, +5.16 Black at the sample's end.","با h5 قلاب را آماده کن. اگر hxg4 hxg4، ستون h باز می‌شود. در ادامه Re1 Qh5 Kf1 gxf3 Bxf3 Qf5 ورود وزیر و گرفتن اسب f3 با پیاده g را نشان می‌دهد. استاک‌فیش ۱۹ لایت در عمق ۱۸: پیش از h5 مساوی، پس از آن ۰٫۲۱ به نفع سفید، پس از پذیرفتن قربانی ۴٫۶۰ و در پایان نمونه ۵٫۱۶ به نفع سیاه."],["White can decline with d4, the engine's preferred defense; the attack is not forced and h5 is not the only playable move. Do not copy this sacrifice into the old d4 structure: there the same h5 gives White a clear advantage. Recheck if the queen's route is blocked or Black has not castled.","سفید می‌تواند با d4 قربانی را نپذیرد؛ این دفاع پیشنهادی موتور است. حمله اجباری نیست و h5 تنها حرکت ممکن نیست. این قربانی را در ساختار قبلی با پیاده d4 تقلید نکن؛ آنجا h5 به سفید برتری واضح می‌دهد. اگر مسیر وزیر بسته است یا سیاه قلعه نرفته، دوباره محاسبه کن."],"hxg4 hxg4 Re1 Qh5 Kf1 gxf3 Bxf3 Qf5","https://github.com/Kingsfallchess/kingsfallchess.github.io/actions/runs/49584662818",["Against Nf3, recover d5 with the queen; develop Bg4 and Nc6. When White chooses c3, castle long safely, keep Rh8 in place and wait for h3. The c3 pawn prevents the immediate Nc3 defense seen in the old example. Then prepare the hook with h5.","مقابل Nf3 با وزیر پیاده d5 را پس بگیر؛ فیل را به g4 و اسب را به c6 ببر. وقتی سفید c3 بازی کرد، قلعه بزرگ برو، رخ h8 را سر جای خود نگه دار و منتظر h3 باش. پیاده c3 مانع دفاع فوری Nc3 است که در نمونه قبلی دیده بودیم. سپس با h5 قلاب را بساز."]],["attack-modern",["Icelandic gambit · central break and rook attack","گامبی ایسلندی · شکستن مرکز و حمله رخ‌ها"],"e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Bd2 Qe7 Bxb4 Qxb4+ Nd2 Nc6 Nf3 O-O-O d5","Nxd5",["d5","c4","f6","e6","e1","d8","h8","c8","b4"],["Black has castled long and developed Nc6; White's king remains on e1 and White has advanced d5. The f6-knight can capture d5 while the queen on b4 attacks b2.","سیاه قلعه بزرگ رفته و اسب c6 را توسعه داده؛ شاه سفید هنوز در e1 است و سفید d5 بازی کرده است. اسب f6 می‌تواند d5 را بگیرد و وزیر b4 به b2 حمله می‌کند."],["Capture d5 with Nxd5 rather than Bg4. The example uses a3 Qxb2 Rb1 Qc3 Rb3 Rhe8 Be2 Nd4 Nxd4 Qxd4 cxd5 Bxd5. The rook joins e8 before the bishop leaves e6; the subsequent central exchanges open the e-file and keep pressure on the uncastled king. Stockfish 19 Lite depth 18: +2.56 Black before Nxd5, +2.55 after it and +2.55 at the end. The sample follows strong White replies, not the only continuation.","با Nxd5 مرکز را بزن، نه Bg4. در ادامه نمونه a3 Qxb2 Rb1 Qc3 Rb3 Rhe8 Be2 Nd4 Nxd4 Qxd4 cxd5 Bxd5، رخ پیش از خروج فیل e6 وارد e8 می‌شود و تعویض‌های مرکزی بعدی ستون e را باز می‌کنند و به شاه قلعه‌نرفته فشار می‌آورند. استاک‌فیش ۱۹ لایت در عمق ۱۸: قبل از Nxd5 برتری ۲٫۵۶ سیاه، پس از آن ۲٫۵۵ و در پایان ۲٫۵۵ به نفع سیاه. این ادامه شامل پاسخ‌های قوی سفید است، نه خط اجباری."],["The gambit costs a pawn and depends on active pieces. Calculate the queen's safety after Rb3: the d5-knight protects Qc3, and the engine prefers Rhe8 in this concrete position. Do not play the old Bg4 or automatic Nh5 sacrifice; against stronger play they lose the advantage. If White chooses another move or castles early, reassess.","این گامبی هزینه یک پیاده دارد و به فعالیت مهره‌ها وابسته است. پس از Rb3 امنیت وزیر را محاسبه کن: اسب d5 از وزیر c3 حمایت می‌کند و موتور در همین پوزیشن Rhe8 را ترجیح می‌دهد. Bg4 قبلی یا قربانی خودکار Nh5 را تکرار نکن؛ مقابل دفاع بهتر برتری را از بین می‌برند. اگر سفید حرکت دیگری کرد یا زود قلعه رفت، دوباره موقعیت را ارزیابی کن."],"a3 Qxb2 Rb1 Qc3 Rb3 Rhe8 Be2 Nd4 Nxd4 Qxd4 cxd5 Bxd5","https://github.com/Kingsfallchess/kingsfallchess.github.io/actions/runs/49584662818",["Offer e6 after c4; develop Bxe6, Bb4+ and Qe7. Develop Nc6, castle long and use Nxd5 when White advances d5. Keep the rook on d8 and bring the other to e8 when the central exchanges make it useful. This is a new engine-checked illustrative line, not the historical game continuation.","پس از c4 با e6 پیاده پیشنهاد بده؛ با Bxe6، Bb4+ و Qe7 توسعه بده. اسب را به c6 ببر، قلعه بزرگ برو و وقتی سفید d5 بازی کرد با Nxd5 به مرکز ضربه بزن. رخ d8 را نگه دار و رخ دیگر را وقتی تعویض‌های مرکزی مفیدند به e8 بیاور. این خط نمونه جدید و بررسی‌شده با موتور است، نه ادامه بازی تاریخی."]],["attack-modern",["Icelandic gambit · if White captures the queen","گامبی ایسلندی · اگر سفید وزیر را بگیرد"],"e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Bd2 Qe7 Bxb4 Qxb4+ Nd2 Nc6 Nf3 O-O-O d5 Nxd5 a3 Qxb2 Rb1 Qc3 Rb3 Rhe8 Be2 Nd4 Rxc3","Nxc3",["c3","d5","d4","d1","f3","e2","d8","e8"],["After Nd4, White captures the queen with Rxc3. The d5-knight can take that rook and fork the queen d1 and bishop e2.","پس از Nd4، سفید با Rxc3 وزیر سیاه را می‌گیرد. اسب d5 می‌تواند رخ را بگیرد و به وزیر d1 و فیل e2 چنگال بزند."],["Play Nxc3. If White plays Nxd4, capture the queen with Nxd1. The capture on e6 does not save White: retreat the remaining knight to c3. This is a concrete tactical exchange, not a gratuitous queen sacrifice.","با Nxc3 رخ را بگیر. اگر سفید Nxd4 بازی کرد، با Nxd1 وزیر سفید را بگیر. پس از Nxe6، اسب باقی‌مانده را به c3 برگردان. این یک ترکیب دقیق است، نه قربانی بی‌دلیل وزیر."],["Do not assume the same sacrifice works if the d5-knight or the white queen has moved. Calculate White's replies.","اگر اسب d5 یا وزیر سفید جابه‌جا شده، این ترکیب را خودکار تکرار نکن. پاسخ‌های سفید را محاسبه کن."],"Nxd4 Nxd1 Nxe6 Nc3","https://github.com/Kingsfallchess/kingsfallchess.github.io/actions/runs/49588749805",["Reach the position after Nd4 in the central-break attack; this branch begins with Rxc3 instead of the original Nxd4.","در حمله اصلی به موقعیت پس از Nd4 برس؛ این شاخه با Rxc3 به‌جای Nxd4 شروع می‌شود."],"icelandic-queen"],["attack-modern",["Icelandic gambit · if White captures the knight with a pawn","گامبی ایسلندی · اگر سفید اسب را با پیاده بگیرد"],"e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Bd2 Qe7 Bxb4 Qxb4+ Nd2 Nc6 Nf3 O-O-O d5 Nxd5 a3 Qxb2 Rb1 Qc3 Rb3 Rhe8 Be2 Nd4 cxd5","Nxb3",["d4","d5","b3","c3","d1","d2","e6"],["After Nd4, White uses the c4-pawn to capture the d5-knight. The remaining knight on d4 attacks the rook on b3, and Qc3 can recapture on b3.","پس از Nd4، سفید با پیاده c4 اسب d5 را می‌گیرد. اسب باقی‌مانده در d4 به رخ b3 حمله دارد و وزیر c3 می‌تواند در b3 پس بگیرد."],["Capture the rook with Nxb3. If Qxb3, Qxb3 Nxb3 Bxd5 leads to a favorable position for Black. Stockfish 19 Lite depth 20 gives Black +4.50 after cxd5 and +4.74 at the end of the example.","با Nxb3 رخ را بگیر. اگر Qxb3، با Qxb3 Nxb3 Bxd5 به موقعیتی برتر برای سیاه می‌رسی. استاک‌فیش ۱۹ لایت در عمق ۲۰ پس از cxd5 برتری ۴٫۵۰ و در پایان نمونه برتری ۴٫۷۴ برای سیاه نشان می‌دهد."],["Calculate the exchanges on b3 before taking the rook; the queen must still be able to recapture. This line is specific to the displayed position.","پیش از گرفتن رخ، تعویض‌های b3 را محاسبه کن؛ وزیر باید همچنان امکان پس‌گیری داشته باشد. این خط مخصوص همین موقعیت است."],"Qxb3 Qxb3 Nxb3 Bxd5","https://github.com/Kingsfallchess/kingsfallchess.github.io/actions/runs/49588749805",["Reach the same Nd4 position; choose cxd5 rather than the original Nxd4.","به همان موقعیت Nd4 برس؛ این‌بار سفید به‌جای Nxd4 با پیاده اسب d5 را می‌گیرد."],"icelandic-pawn"],["attack-modern",["Icelandic gambit · early d5 fork","گامبی ایسلندی · پاسخ به چنگال زودهنگام d5"],"e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Bd2 Qe7 Bxb4 Qxb4+ Nd2 Nc6 d5","O-O-O",["d5","c6","e6","e8","d8","d2","b4"],["White plays d5 before developing Nf3, forking Nc6 and Be6. Black can castle long, activating the d8-rook against the uncastled white king.","سفید پیش از توسعه اسب f3 با d5 به اسب c6 و فیل e6 چنگال می‌زند. سیاه می‌تواند قلعه بزرگ برود و رخ d8 را علیه شاه قلعه‌نرفته سفید فعال کند."],["Castle long. After Qb3, Nxd5 cxd5 Rxd5 opens the center and activates the rook. Stockfish 19 Lite depth 18 evaluates the position after Rxd5 as approximately equal, with a slight edge for Black.","قلعه بزرگ برو. اگر سفید Qb3 بازی کرد، با Nxd5 cxd5 Rxd5 مرکز را باز کن و رخ را فعال کن. استاک‌فیش ۱۹ لایت در عمق ۱۸ پس از Rxd5 موقعیت را تقریباً مساوی با برتری جزئی سیاه ارزیابی می‌کند."],["If White instead captures on c6 or e6 after castling, the engine recommends Ne4, targeting d2 with the queen and rook. At depth 18 those captures favor Black by 2.75 and 3.17 respectively. This is a concrete position, not permission to ignore every fork.","اگر سفید پس از قلعه بزرگ اسب c6 یا فیل e6 را بگیرد، موتور Ne4 را پیشنهاد می‌دهد؛ اسب همراه وزیر و رخ به d2 فشار می‌آورد. در عمق ۱۸ این دو گرفتن به‌ترتیب ۲٫۷۵ و ۳٫۱۷ به نفع سیاه هستند. در هر چنگال دیگری نباید بدون محاسبه مهره را رها کرد."],"Qb3 Nxd5 cxd5 Rxd5","https://github.com/Kingsfallchess/kingsfallchess.github.io/actions/runs/49587428385",["Follow the Icelandic gambit development through Nc6. If White advances d5 before Nf3, use the legal long castle instead of automatically saving a forked piece.","مقدمات گامبی ایسلندی را تا Nc6 طی کن. اگر سفید پیش از Nf3 با d5 چنگال زد، به‌جای عقب‌نشینی خودکار یکی از مهره‌ها، از قلعه بزرگ قانونی استفاده کن."]],["attack-modern",["Portuguese gambit · central break and kingside sacrifice","گامبی پرتغالی · شکستن مرکز و قربانی جناح شاه"],"e4 d5 exd5 Nf6 d4 Bg4 Nf3 Qxd5 Be2 Nc6 c4 Qh5 Be3 O-O-O O-O","e5",["h5","g4","c8","d8","e7","g1","f3"],["Black has castled long, queen h5 and bishop g4 pressures Nf3. White has castled short; the center allows a pawn break.","شاه سیاه قلعه بزرگ، وزیر در h5 و فیل در g4 است و سفید قلعه کوچک رفته؛ مرکز امکان شکستن با پیاده e را دارد."],["Play e5. In Hou Yifan–Anna Muzychuk (2013), Black followed with e4 against d5, then Bd6 and Bxh3 to open lines near the white king. White counterattacks too.","با e5 مرکز را به چالش بکش. در بازی هو ییفان–آنا موزیچوک (۲۰۱۳)، سیاه پس از d5 با e4 ادامه داد و سپس با Bd6 و Bxh3 خطوط اطراف شاه سفید را باز کرد. سفید نیز ضدحمله دارد."],["Calculate knight and pawn tactics and the white queen's checks before any bishop sacrifice. A sharp model, not a universal recipe.","پیش از قربانی فیل، ترکیب اسب و پیاده و کیش‌های وزیر سفید به شاه خودت را محاسبه کن. این بازی نمونه تند و تیز است، نه نسخه همیشگی."],"d5 e4 Qa4 exf3 dxc6 fxe2 Re1 Bd6 h3 Bxh3 cxb7+ Kxb7 Qxa7+ Kc8 gxh3 Qg6+ Kh1 Qe4+ Kg1 Ng4","https://www.chessworld.net/scandinavian-defense-portuguese-variation.asp",["Develop Bg4 before taking d5, recapture with Qxd5 when useful, develop Nc6, move the queen to h5 and castle long. Then challenge the center.","پیش از پس‌گیری d5 با Bg4 توسعه بده، در زمان مناسب با Qxd5 پس بگیر، Nc6 را انجام بده، وزیر را به h5 ببر و قلعه بزرگ برو. سپس مرکز را بشکن."]]];
const goldenCases=[],goldenInvalid=[];
function goldenBase(c){const g=new window.Chess();for(const san of c[2].split(" "))if(!g.move(san))throw Error(san);return g;}
for(const c of [...goldenRaw,...attackRaw]){try{const g=goldenBase(c);if(g.turn()!=="b")throw Error("Expected Black turn");const last=g.history({verbose:true}).at(-1);if(!last||last.color!=="w")throw Error("Missing White trigger");const m=g.move(c[3]);if(!m||m.san!==c[3])throw Error(c[3]);const continuation=[];for(const san of (c[8]||"").split(" ").filter(Boolean)){const step=g.move(san);if(!step||step.san!==san)throw Error(san);continuation.push({from:step.from,to:step.to,san:step.san,color:step.color});}goldenCases.push({data:c,trigger:{from:last.from,to:last.to,san:last.san},move:{from:m.from,to:m.to,san:m.san},continuation});}catch(e){goldenInvalid.push(c[3]);}}
let goldenKind="classic",goldenIndex=0,goldenMode="learn",goldenPlayed=false,goldenSelected="",goldenHint=false,goldenMessage="",goldenContinuation=0,goldenSetupPly=null;
const goldenTitle=()=>tr("Golden moves · Scandinavian Defense","حرکات طلایی · دفاع اسکاندیناوی");
const attacksTitle=()=>tr("Famous attacks · Scandinavian Defense","حملات معروف · دفاع اسکاندیناوی");
const goldenCount=attack=>goldenCases.filter(x=>x.data[0].startsWith("attack-")===attack).length;
function openGolden(attack=false){goldenKind=attack?"attack-classic":"classic";goldenIndex=0;goldenMode="learn";goldenPlayed=false;goldenSelected="";goldenHint=false;goldenMessage="";goldenContinuation=0;goldenSetupPly=null;navigate(attack?"attacks":"golden");}
function goldenReset(i=0,kind=goldenKind,mode=goldenMode){goldenSetupPly=null;goldenContinuation=0;goldenKind=kind;goldenIndex=i;goldenMode=mode;goldenPlayed=false;goldenSelected="";goldenHint=false;goldenMessage="";renderLibrary();}
function goldenArrow(board,m,opponent=false,delay=false){
 const ns="http://www.w3.org/2000/svg",s=document.createElementNS(ns,"svg");s.setAttribute("class","kf-tr-arrow-overlay "+(opponent?"kf-golden-opponent-arrow":"kf-golden-answer-arrow")+(delay?" kf-golden-answer-delay":""));s.setAttribute("viewBox","0 0 800 800");s.setAttribute("aria-hidden","true");s.setAttribute("focusable","false");
 const center=sq=>["hgfedcba".indexOf(sq[0])*100+50,"12345678".indexOf(sq[1])*100+50];
 const [x,y]=center(m.from),[tx,ty]=center(m.to),dx=tx-x,dy=ty-y,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,bx=tx-ux*35,by=ty-uy*35;
 function shape(tag,attrs){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));s.append(n);}
 const outline=opponent?"#9d111b":"#80520b",paint=opponent?"#ff303e":"#ffda69";
 shape("line",{x1:x+ux*15,y1:y+uy*15,x2:bx,y2:by,stroke:outline,"stroke-width":22,"stroke-linecap":"round",opacity:.9});
 shape("line",{x1:x+ux*15,y1:y+uy*15,x2:bx,y2:by,stroke:paint,"stroke-width":14,"stroke-linecap":"round"});
 shape("polygon",{points:(tx-ux*5)+","+(ty-uy*5)+" "+(bx-uy*21)+","+(by+ux*21)+" "+(bx+uy*21)+","+(by-ux*21),fill:paint,stroke:outline,"stroke-width":3});
 board.append(s);
}
const attackStepNotes=[{"setup":[["White occupies the center with e4.","سفید با e4 مرکز را می‌گیرد."],["Challenge e4 immediately with d5.","با d5 به مرکز سفید حمله کن."],["White captures the d-pawn and opens the center.","سفید پیاده d را می‌گیرد و مرکز باز می‌شود."],["Recover the pawn with the queen; keep the d-file available.","پیاده را با وزیر پس بگیر و ستون d را برای توسعه رخ آماده کن."],["White develops Nf3 toward the kingside.","سفید اسب را به f3 توسعه می‌دهد."],["Develop Bg4, the bishop that can become the bait.","فیل را به g4 ببر؛ همین فیل می‌تواند طعمه حمله باشد."],["White develops Be2 and prepares short castling.","سفید فیل را به e2 می‌برد و قلعه کوچک را آماده می‌کند."],["Develop Nc6 and clear b8 for long castling.","اسب را به c6 ببر و b8 را برای قلعه بزرگ خالی کن."],["White castles short; the king is now on g1.","سفید قلعه کوچک می‌رود؛ شاه اکنون در g1 است."],["Castle long, leaving the h8-rook ready for attack.","قلعه بزرگ برو تا رخ h8 برای حمله در جای خود بماند."],["White plays h3 against Bg4, giving Black a possible hook.","سفید با h3 فیل g4 را تهدید می‌کند و امکان ساخت قلاب حمله فراهم می‌شود."]],"attack":[["Play h5 instead of retreating. If White accepts, the h-file can open; White can also decline with c3. The sacrifice is conditional.","به‌جای عقب‌نشینی فیل، h5 بزن. اگر سفید بگیرد، ستون h باز می‌شود؛ سفید می‌تواند با c3 هم قربانی را نپذیرد. قربانی مشروط است."],["White accepts the bishop sacrifice, removing its own h-pawn from the h-file.","سفید فیل را می‌گیرد و پیاده h خودش را از ستون h خارج می‌کند."],["Recapture with the h-pawn. The rook has an open h-file and the pawn attacks Nf3; now calculate the queen's entry. Engine: about +1.96 for Black in this sample.","با پیاده h پس بگیر؛ ستون h برای رخ باز است و پیاده g4 به اسب f3 حمله می‌کند. حالا ورود وزیر را محاسبه کن. ارزیابی موتور در نمونه: حدود ۱٫۹۶ به نفع سیاه."]]},{"setup":[["White takes central space with e4.","سفید با e4 مرکز را می‌گیرد."],["Challenge the center with d5.","با d5 به مرکز حمله کن."],["White captures on d5.","سفید در d5 می‌گیرد."],["Recover the pawn with the queen.","با وزیر پیاده را پس بگیر."],["White develops Nc3 and attacks the queen.","سفید با Nc3 به وزیر حمله می‌کند."],["Retreat Qa5 and keep pressure on the queenside.","وزیر را به a5 ببر و فشار جناح وزیر را حفظ کن."],["White establishes a pawn on d4.","سفید پیاده را در d4 مستقر می‌کند."],["Develop Nf6 and control e4.","اسب را به f6 توسعه بده و e4 را کنترل کن."],["White develops Nf3.","سفید اسب را به f3 می‌برد."],["Develop Bf5 before closing its diagonal with e6.","پیش از بستن قطر با e6، فیل را به f5 توسعه بده."],["White develops Bc4, targeting f7.","سفید فیل را به c4 می‌برد و f7 را هدف می‌گیرد."],["Support the center and open the f8-bishop's path.","با e6 مرکز را حمایت کن و راه فیل f8 را باز کن."],["White places Bd2 behind Nc3, threatening a discovered attack.","سفید فیل را پشت اسب در d2 می‌گذارد و تهدید حمله کشفی ایجاد می‌کند."],["Play c6 to free c7 for the queen and control d5/b5.","با c6 مسیر c7 وزیر را باز و d5 و b5 را کنترل کن."],["White's queen reaches e2, pinning e6 to the king on e8.","وزیر سفید به e2 می‌آید و پیاده e6 را به شاه e8 آچمز می‌کند."],["Develop Bb4, pressuring Nc3.","فیل را به b4 بیاور تا به اسب c3 فشار بیاورد."],["White attacks Bb4 with a3.","سفید با a3 به فیل b4 حمله می‌کند."],["Develop Nbd7; the bishop can be exchanged on c3.","اسب b8 را به d7 توسعه بده؛ فیل امکان تعویض در c3 را دارد."],["White castles long, making c1 the attacking target.","سفید قلعه بزرگ می‌رود و شاه c1 هدف حمله می‌شود."],["Exchange the bishop for Nc3; remove a queenside defender.","فیل را با اسب c3 تعویض کن تا یکی از مدافعان جناح وزیر حذف شود."],["White recaptures with the bishop.","سفید با فیل پس می‌گیرد."],["Retreat Qc7 to avoid discovered attacks and support central play.","وزیر را به c7 برگردان تا از حمله کشفی دور بماند و مرکز را حمایت کند."],["White returns Bd2; the bishop on c4 remains a target for b5.","فیل سفید به d2 برمی‌گردد؛ فیل c4 همچنان هدف b5 است."]],"attack":[["Play b5 with tempo against Bc4 to start the queenside storm.","با b5 به فیل c4 حمله کن و یورش جناح وزیر را با تمپو آغاز کن."],["White retreats Bd3 and attacks Bf5. The e6-pawn is pinned, so address this threat now.","فیل سفید به d3 می‌آید و f5 را تهدید می‌کند. پیاده e6 آچمز است؛ اول این خطر را رفع کن."],["Castle short now. Moving the king off e8 removes the pin on e6 and makes exf5 legal.","همین حالا قلعه کوچک برو؛ با خروج شاه از e8 آچمز e6 رفع می‌شود و exf5 قانونی است."],["White moves the king to b1, away from the c-file.","سفید شاه را به b1 می‌برد و از ستون c دور می‌کند."],["Advance a5 to support the planned b4 push now that your king is safe.","اکنون که شاه امن است، a5 بزن تا از پیشروی b4 حمایت کنی."],["White centralizes Ne5 and creates counterplay; pay attention to the center.","سفید اسب را به e5 می‌آورد و ضدحمله مرکزی ایجاد می‌کند؛ مرکز را فراموش نکن."],["Push b4, attacking a3 and opening lines near the white king if exchanges follow.","با b4 پیاده a3 را تهدید کن تا در صورت تعویض، خطوط اطراف شاه سفید باز شوند."],["White closes the a-file with a4, limiting immediate pawn exchanges.","سفید با a4 جلوی تعویض فوری در جناح وزیر را می‌گیرد."],["Reposition Nd7 to b6, where it eyes a4 and d5.","اسب d7 را به b6 منتقل کن تا a4 و d5 را هدف بگیرد."],["White captures Bf5; unlike the old line, Black's e-pawn is no longer pinned.","سفید فیل f5 را می‌گیرد؛ برخلاف خط قبلی، پیاده e سیاه دیگر آچمز نیست."],["Recapture exf5. Black has not lost a bishop and can continue positional pressure.","با exf5 فیل را پس بگیر؛ سیاه فیل از دست نداده و می‌تواند فشار موقعیتی را ادامه دهد."]]},{"setup":[["White occupies the center with e4.","سفید با e4 مرکز را می‌گیرد."],["Challenge it with d5.","با d5 مرکز را به چالش بکش."],["White captures the d-pawn.","سفید پیاده d را می‌گیرد."],["Develop Nf6 instead of immediately recapturing with the queen.","به‌جای پس‌گیری فوری با وزیر، اسب را به f6 توسعه بده."],["White develops Nf3.","سفید اسب را به f3 توسعه می‌دهد."],["Recover d5 with the queen in this move order.","در این ترتیب، پیاده d5 را با وزیر پس بگیر."],["White develops Be2 and prepares to castle.","سفید فیل را به e2 می‌آورد و قلعه را آماده می‌کند."],["Develop Bg4, the potential bait for the fishing pole.","فیل را به g4 توسعه بده؛ طعمه احتمالی فیشینگ‌پول است."],["White castles short, making g1 the target.","سفید قلعه کوچک می‌رود و g1 هدف می‌شود."],["Develop Nc6, clearing b8 for castling.","اسب را به c6 ببر تا b8 برای قلعه بزرگ خالی شود."],["White plays c3; the pawn prevents the immediate Nc3 defense, and d2 remains occupied.","سفید c3 بازی می‌کند؛ این پیاده مانع دفاع فوری Nc3 است و d2 هنوز اشغال است."],["Castle long, leaving Rh8 ready and the queen on d5.","قلعه بزرگ برو؛ رخ h8 آماده می‌ماند و وزیر در d5 قرار دارد."],["White plays h3 against Bg4. This is the hook condition in the tested setup.","سفید با h3 فیل g4 را تهدید می‌کند؛ این همان شرط قلاب در چیدمان بررسی‌شده است."]],"attack":[["Play h5. In this exact setup the engine gives White only a small edge (+0.21); White can decline with d4.","با h5 قلاب را بساز. در همین چیدمان موتور فقط ۰٫۲۱ به نفع سفید ارزیابی می‌کند؛ سفید می‌تواند با d4 قربانی را نپذیرد."],["White accepts the bait and removes the h-pawn from its file.","سفید طعمه را می‌گیرد و پیاده h از ستون خودش خارج می‌شود."],["Recapture hxg4 to open the h-file and attack Nf3. Engine: +4.60 for Black in this position.","با hxg4 پس بگیر تا ستون h باز شود و اسب f3 زیر حمله قرار گیرد. ارزیابی موتور در این پوزیشن: ۴٫۶۰ به نفع سیاه."],["White plays Re1, creating an escape square on f1 for the king.","سفید با Re1 خانه f1 را برای فرار شاه خالی می‌کند."],["Bring the queen to h5, joining the rook on the open h-file and threatening Qh1# if White ignores it.","وزیر را به h5 برسان تا همراه رخ در ستون باز h تهدید بسازد؛ اگر سفید بی‌توجه باشد Qh1# تهدید است."],["White moves Kf1 away from the immediate mating threat.","سفید با Kf1 از تهدید فوری مات دور می‌شود."],["Capture Nf3 with the g-pawn, removing a defender and attacking Be2.","با پیاده g اسب f3 را بگیر؛ یک مدافع حذف می‌شود و فیل e2 زیر حمله می‌رود."],["White recaptures with Bxf3.","سفید با Bxf3 پس می‌گیرد."],["Move Qf5, targeting Bf3 while retaining attacking pressure. The engine gives Black +5.16 at this point; the sample is not a forced mate.","وزیر را به f5 ببر تا فیل f3 زیر فشار باشد و حمله ادامه یابد. ارزیابی موتور در این نقطه ۵٫۱۶ به نفع سیاه است؛ مات اجباری نیست."]]},{"setup":[["White takes the center with e4.","سفید با e4 مرکز را می‌گیرد."],["Challenge it with d5.","با d5 مرکز را به چالش بکش."],["White captures d5.","سفید پیاده d5 را می‌گیرد."],["Develop Nf6 rather than recapturing immediately.","به‌جای پس‌گیری فوری، اسب را به f6 توسعه بده."],["White plays c4 to hold the extra pawn.","سفید با c4 پیاده اضافی را حمایت می‌کند."],["Offer e6, the Icelandic gambit, to open lines.","با e6 گامبی ایسلندی را پیشنهاد بده تا خطوط باز شوند."],["White accepts the gambit with dxe6.","سفید با dxe6 گامبی را می‌پذیرد."],["Recapture Bxe6 and develop with tempo on the center.","با Bxe6 پس بگیر و فیل را در مرکز توسعه بده."],["White advances d4, opening the diagonal to e1.","سفید d4 می‌زند و قطر منتهی به e1 باز می‌شود."],["Develop Bb4+ with check to gain a tempo.","با Bb4+ فیل را همراه کیش توسعه بده."],["White blocks the check with Bd2.","سفید با Bd2 جلوی کیش را می‌گیرد."],["Develop Qe7 and prepare to recover on b4 if the bishops are exchanged.","وزیر را به e7 بیاور تا در صورت تعویض فیل‌ها در b4 پس بگیرد."],["White captures the bishop on b4.","سفید فیل b4 را می‌گیرد."],["Recapture Qxb4+ with check and pressure on b2.","با Qxb4+ پس بگیر، کیش بده و به b2 فشار بیاور."],["White blocks the check with Nd2.","سفید با Nd2 جلوی کیش را می‌گیرد."],["Develop Nc6 and prepare long castling.","اسب را به c6 توسعه بده و قلعه بزرگ را آماده کن."],["White develops Nf3.","سفید اسب را به f3 می‌برد."],["Castle long, placing the rook on d8 against the center.","قلعه بزرگ برو تا رخ d8 مقابل مرکز قرار بگیرد."],["White advances d5; the f6-knight can capture it while the white king remains uncastled.","سفید d5 بازی می‌کند؛ اسب f6 می‌تواند آن را بگیرد و شاه سفید هنوز قلعه نرفته است."]],"attack":[["Capture Nxd5 to challenge the center. This is stronger than Bg4 in this position.","با Nxd5 مرکز را بزن؛ در این موقعیت از Bg4 قوی‌تر است."],["White plays a3 to attack Qb4.","سفید با a3 به وزیر b4 حمله می‌کند."],["Capture Qxb2, attacking Ra1 and exploiting the active queen.","با Qxb2 پیاده را بگیر و رخ a1 را تهدید کن."],["White plays Rb1, defending by attacking the queen.","سفید با Rb1 به وزیر حمله می‌کند."],["Move Qc3; the knight on d5 protects the queen.","وزیر را به c3 ببر؛ اسب d5 از آن دفاع می‌کند."],["White lifts the rook to b3, attacking Qc3 again.","سفید رخ را به b3 می‌آورد و دوباره به وزیر c3 حمله می‌کند."],["Play Rhe8. Qc3 is defended by Nd5; the rook joins the e-file and prepares pressure when the bishop moves.","با Rhe8 رخ را به ستون e بیاور؛ وزیر c3 تحت حمایت اسب d5 است و رخ برای فشار پس از جابه‌جایی فیل آماده می‌شود."],["White develops Be2, preparing to secure its king.","سفید فیل را به e2 می‌آورد و برای امن کردن شاه آماده می‌شود."],["Jump the c6-knight to d4, attacking the rook b3 and bishop e2.","اسب c6 را به d4 ببر تا رخ b3 و فیل e2 هم‌زمان تهدید شوند."],["White captures Nd4 with its f3-knight.","سفید با اسب f3، اسب d4 را می‌گیرد."],["Recapture with Qxd4, keeping the queen centralized.","با Qxd4 پس بگیر و وزیر را در مرکز فعال نگه دار."],["White captures the remaining knight on d5 with its c-pawn.","سفید با پیاده c، اسب باقی‌مانده در d5 را می‌گیرد."],["Recapture Bxd5, opening the e-file for the rook against Be2. Stockfish depth 18 still favors Black by 2.55.","با Bxd5 پس بگیر؛ ستون e برای فشار رخ به فیل e2 باز می‌شود. در عمق ۱۸، موتور همچنان ۲٫۵۵ به نفع سیاه ارزیابی می‌کند."]]},{"setup":[["White takes the center with e4.","سفید با e4 مرکز را می‌گیرد."],["Challenge it with d5.","با d5 مرکز را به چالش بکش."],["White captures d5.","سفید پیاده d5 را می‌گیرد."],["Develop Nf6 rather than recapturing immediately.","به‌جای پس‌گیری فوری، اسب را به f6 توسعه بده."],["White plays c4 to hold the extra pawn.","سفید با c4 پیاده اضافی را حمایت می‌کند."],["Offer e6, the Icelandic gambit, to open lines.","با e6 گامبی ایسلندی را پیشنهاد بده تا خطوط باز شوند."],["White accepts the gambit with dxe6.","سفید با dxe6 گامبی را می‌پذیرد."],["Recapture Bxe6 and develop with tempo on the center.","با Bxe6 پس بگیر و فیل را در مرکز توسعه بده."],["White advances d4, opening the diagonal to e1.","سفید d4 می‌زند و قطر منتهی به e1 باز می‌شود."],["Develop Bb4+ with check to gain a tempo.","با Bb4+ فیل را همراه کیش توسعه بده."],["White blocks the check with Bd2.","سفید با Bd2 جلوی کیش را می‌گیرد."],["Develop Qe7 and prepare to recover on b4 if the bishops are exchanged.","وزیر را به e7 بیاور تا در صورت تعویض فیل‌ها در b4 پس بگیرد."],["White captures the bishop on b4.","سفید فیل b4 را می‌گیرد."],["Recapture Qxb4+ with check and pressure on b2.","با Qxb4+ پس بگیر، کیش بده و به b2 فشار بیاور."],["White blocks the check with Nd2.","سفید با Nd2 جلوی کیش را می‌گیرد."],["Develop Nc6 and prepare long castling.","اسب را به c6 توسعه بده و قلعه بزرگ را آماده کن."],["White develops Nf3.","سفید اسب را به f3 می‌برد."],["Castle long, placing the rook on d8 against the center.","قلعه بزرگ برو تا رخ d8 مقابل مرکز قرار بگیرد."],["White advances d5; the f6-knight can capture it while the white king remains uncastled.","سفید d5 بازی می‌کند؛ اسب f6 می‌تواند آن را بگیرد و شاه سفید هنوز قلعه نرفته است."],["Capture Nxd5 to challenge the center. This is stronger than Bg4 in this position.","با Nxd5 مرکز را بزن؛ در این موقعیت از Bg4 قوی‌تر است."],["White plays a3 to attack Qb4.","سفید با a3 به وزیر b4 حمله می‌کند."],["Capture Qxb2, attacking Ra1 and exploiting the active queen.","با Qxb2 پیاده را بگیر و رخ a1 را تهدید کن."],["White plays Rb1, defending by attacking the queen.","سفید با Rb1 به وزیر حمله می‌کند."],["Move Qc3; the knight on d5 protects the queen.","وزیر را به c3 ببر؛ اسب d5 از آن دفاع می‌کند."],["White lifts the rook to b3, attacking Qc3 again.","سفید رخ را به b3 می‌آورد و دوباره به وزیر c3 حمله می‌کند."],["Play Rhe8. Qc3 is defended by Nd5; the rook joins the e-file and prepares pressure when the bishop moves.","با Rhe8 رخ را به ستون e بیاور؛ وزیر c3 تحت حمایت اسب d5 است و رخ برای فشار پس از جابه‌جایی فیل آماده می‌شود."],["White develops Be2, preparing to secure its king.","سفید فیل را به e2 می‌آورد و برای امن کردن شاه آماده می‌شود."],["Jump the c6-knight to d4, attacking the rook b3 and bishop e2.","اسب c6 را به d4 ببر تا رخ b3 و فیل e2 هم‌زمان تهدید شوند."],["White captures the queen with Rxc3, but the knight on d5 can recapture and fork d1 and e2.","سفید با Rxc3 وزیر را می‌گیرد؛ اما اسب d5 می‌تواند رخ را پس بگیرد و به d1 و e2 چنگال بزند."]],"attack":[["Capture Nxc3: the knight takes the rook and forks the white queen on d1 and bishop on e2. Stockfish depth 20 favors Black by more than six pawns after this choice.","با Nxc3 رخ را بگیر؛ اسب هم‌زمان وزیر d1 و فیل e2 را تهدید می‌کند. در عمق ۲۰ موتور پس از این انتخاب بیش از شش پیاده برتری برای سیاه نشان می‌دهد."],["White takes the other black knight on d4 with Nxd4, leaving the queen on d1 under attack.","سفید با Nxd4 اسب دیگر سیاه را می‌گیرد، اما وزیر d1 همچنان زیر حمله است."],["Capture Nxd1 and take the white queen. The original queen sacrifice was a tactical exchange.","با Nxd1 وزیر سفید را بگیر؛ اکنون مشخص می‌شود رها کردن وزیر بخشی از یک ترکیب تاکتیکی بود."],["White captures the bishop with Nxe6, attacking the d8-rook.","سفید با Nxe6 فیل را می‌گیرد و به رخ d8 حمله می‌کند."],["Return the knight to c3. The queens are gone and Black retains a major advantage in this concrete line.","اسب را به c3 برگردان. هر دو وزیر از تخته خارج شده‌اند و سیاه در این خط مشخص برتری زیادی دارد."]]},{"setup":[["White takes the center with e4.","سفید با e4 مرکز را می‌گیرد."],["Challenge it with d5.","با d5 مرکز را به چالش بکش."],["White captures d5.","سفید پیاده d5 را می‌گیرد."],["Develop Nf6 rather than recapturing immediately.","به‌جای پس‌گیری فوری، اسب را به f6 توسعه بده."],["White plays c4 to hold the extra pawn.","سفید با c4 پیاده اضافی را حمایت می‌کند."],["Offer e6, the Icelandic gambit, to open lines.","با e6 گامبی ایسلندی را پیشنهاد بده تا خطوط باز شوند."],["White accepts the gambit with dxe6.","سفید با dxe6 گامبی را می‌پذیرد."],["Recapture Bxe6 and develop with tempo on the center.","با Bxe6 پس بگیر و فیل را در مرکز توسعه بده."],["White advances d4, opening the diagonal to e1.","سفید d4 می‌زند و قطر منتهی به e1 باز می‌شود."],["Develop Bb4+ with check to gain a tempo.","با Bb4+ فیل را همراه کیش توسعه بده."],["White blocks the check with Bd2.","سفید با Bd2 جلوی کیش را می‌گیرد."],["Develop Qe7 and prepare to recover on b4 if the bishops are exchanged.","وزیر را به e7 بیاور تا در صورت تعویض فیل‌ها در b4 پس بگیرد."],["White captures the bishop on b4.","سفید فیل b4 را می‌گیرد."],["Recapture Qxb4+ with check and pressure on b2.","با Qxb4+ پس بگیر، کیش بده و به b2 فشار بیاور."],["White blocks the check with Nd2.","سفید با Nd2 جلوی کیش را می‌گیرد."],["Develop Nc6 and prepare long castling.","اسب را به c6 توسعه بده و قلعه بزرگ را آماده کن."],["White develops Nf3.","سفید اسب را به f3 می‌برد."],["Castle long, placing the rook on d8 against the center.","قلعه بزرگ برو تا رخ d8 مقابل مرکز قرار بگیرد."],["White advances d5; the f6-knight can capture it while the white king remains uncastled.","سفید d5 بازی می‌کند؛ اسب f6 می‌تواند آن را بگیرد و شاه سفید هنوز قلعه نرفته است."],["Capture Nxd5 to challenge the center. This is stronger than Bg4 in this position.","با Nxd5 مرکز را بزن؛ در این موقعیت از Bg4 قوی‌تر است."],["White plays a3 to attack Qb4.","سفید با a3 به وزیر b4 حمله می‌کند."],["Capture Qxb2, attacking Ra1 and exploiting the active queen.","با Qxb2 پیاده را بگیر و رخ a1 را تهدید کن."],["White plays Rb1, defending by attacking the queen.","سفید با Rb1 به وزیر حمله می‌کند."],["Move Qc3; the knight on d5 protects the queen.","وزیر را به c3 ببر؛ اسب d5 از آن دفاع می‌کند."],["White lifts the rook to b3, attacking Qc3 again.","سفید رخ را به b3 می‌آورد و دوباره به وزیر c3 حمله می‌کند."],["Play Rhe8. Qc3 is defended by Nd5; the rook joins the e-file and prepares pressure when the bishop moves.","با Rhe8 رخ را به ستون e بیاور؛ وزیر c3 تحت حمایت اسب d5 است و رخ برای فشار پس از جابه‌جایی فیل آماده می‌شود."],["White develops Be2, preparing to secure its king.","سفید فیل را به e2 می‌آورد و برای امن کردن شاه آماده می‌شود."],["Jump the c6-knight to d4, attacking the rook b3 and bishop e2.","اسب c6 را به d4 ببر تا رخ b3 و فیل e2 هم‌زمان تهدید شوند."],["White captures the d5-knight with its c4-pawn. The rook b3 remains exposed to the other knight.","سفید با پیاده c4 اسب d5 را می‌گیرد؛ رخ b3 همچنان زیر حمله اسب دیگر است."]],"attack":[["Take the rook with Nxb3. Qc3 supports b3; this is the engine's best reply to cxd5.","با Nxb3 رخ را بگیر؛ وزیر c3 از b3 حمایت می‌کند. این بهترین پاسخ موتور به cxd5 است."],["White captures the knight with Qxb3, but the black queen can take back.","سفید با Qxb3 اسب را می‌گیرد؛ وزیر سیاه می‌تواند پس بگیرد."],["Recapture with Qxb3, initiating the queen exchange.","با Qxb3 وزیر سفید را بگیر و تعویض وزیرها را آغاز کن."],["White recaptures with the knight from d2, completing the queen exchange.","سفید با اسب d2 در b3 پس می‌گیرد و تعویض وزیرها کامل می‌شود."],["Capture Bxd5, removing the advanced pawn and opening the e-file for the rook. Stockfish 19 depth 20 gives Black +4.74.","با Bxd5 پیاده پیشرفته را بگیر و ستون e را برای رخ باز کن. ارزیابی استاک‌فیش ۱۹ در عمق ۲۰: ۴٫۷۴ به نفع سیاه."]]},{"setup":[["White takes the center with e4.","سفید با e4 مرکز را می‌گیرد."],["Challenge it with d5.","با d5 مرکز را به چالش بکش."],["White captures d5.","سفید پیاده d5 را می‌گیرد."],["Develop Nf6 rather than recapturing immediately.","به‌جای پس‌گیری فوری، اسب را به f6 توسعه بده."],["White plays c4 to hold the extra pawn.","سفید با c4 پیاده اضافی را حمایت می‌کند."],["Offer e6, the Icelandic gambit, to open lines.","با e6 گامبی ایسلندی را پیشنهاد بده تا خطوط باز شوند."],["White accepts the gambit with dxe6.","سفید با dxe6 گامبی را می‌پذیرد."],["Recapture Bxe6 and develop with tempo on the center.","با Bxe6 پس بگیر و فیل را در مرکز توسعه بده."],["White advances d4, opening the diagonal to e1.","سفید d4 می‌زند و قطر منتهی به e1 باز می‌شود."],["Develop Bb4+ with check to gain a tempo.","با Bb4+ فیل را همراه کیش توسعه بده."],["White blocks the check with Bd2.","سفید با Bd2 جلوی کیش را می‌گیرد."],["Develop Qe7 and prepare to recover on b4 if the bishops are exchanged.","وزیر را به e7 بیاور تا در صورت تعویض فیل‌ها در b4 پس بگیرد."],["White captures the bishop on b4.","سفید فیل b4 را می‌گیرد."],["Recapture Qxb4+ with check and pressure on b2.","با Qxb4+ پس بگیر، کیش بده و به b2 فشار بیاور."],["White blocks the check with Nd2.","سفید با Nd2 جلوی کیش را می‌گیرد."],["Develop Nc6 and prepare long castling.","اسب را به c6 توسعه بده و قلعه بزرگ را آماده کن."],["White advances d5, attacking both Nc6 and Be6. The engine's best reply is long castling in this exact position.","سفید d5 بازی می‌کند و هم‌زمان اسب c6 و فیل e6 را تهدید می‌کند. در همین پوزیشن بهترین پاسخ موتور قلعه بزرگ است."]],"attack":[["Castle long! The rook moves to d8 and puts pressure on Nd2 together with Qb4. If White plays dxc6 or dxe6, Stockfish recommends Ne4; the capture branches favor Black by 2.75 and 3.17 respectively. Against best play the position is approximately equal.","قلعه بزرگ برو! رخ به d8 می‌آید و همراه وزیر b4 به اسب d2 فشار می‌آورد. اگر سفید dxc6 یا dxe6 بزند، استاک‌فیش Ne4 را پیشنهاد می‌دهد؛ این دو شاخه به‌ترتیب ۲٫۷۵ و ۳٫۱۷ به نفع سیاه‌اند. مقابل بهترین دفاع موقعیت تقریباً مساوی است."],["White plays Qb3, offering a queen exchange and adding pressure on Qb4.","سفید با Qb3 به وزیر b4 حمله می‌کند و پیشنهاد تعویض وزیر می‌دهد."],["Capture the fork pawn with the f6-knight, opening the d-file for the rook.","با اسب f6 پیاده چنگال‌زن را در d5 بگیر تا ستون d برای رخ باز شود."],["White recaptures with the c-pawn, leaving d5 open to the d8-rook.","سفید با پیاده c در d5 پس می‌گیرد و پیاده در تیررس رخ d8 قرار می‌گیرد."],["Recapture Rxd5. Black's active rook and queen provide counterplay, with both originally forked pieces surviving. Stockfish depth 18: about 0.14 in Black's favor.","با Rxd5 پس بگیر. رخ و وزیر فعال سیاه ضدبازی ایجاد می‌کنند و هر دو مهره‌ای که ابتدا چنگال خورده بودند سالم مانده‌اند. ارزیابی استاک‌فیش در عمق ۱۸ حدود ۰٫۱۴ به نفع سیاه است."]]},{"setup":[["White occupies the center with e4.","سفید با e4 مرکز را می‌گیرد."],["Challenge the center with d5.","با d5 به مرکز حمله کن."],["White captures d5.","سفید در d5 می‌گیرد."],["Develop Nf6, postponing the recapture.","اسب را به f6 توسعه بده و پس‌گیری را عقب بینداز."],["White establishes d4.","سفید پیاده را در d4 مستقر می‌کند."],["Develop Bg4, the Portuguese variation, before recapturing.","با Bg4 وارد شاخه پرتغالی شو و پیش از پس‌گیری توسعه بده."],["White develops Nf3; Bg4 now pressures it.","سفید اسب را به f3 می‌برد و فیل g4 به آن فشار دارد."],["Recover d5 with the queen in this model.","در این نمونه پیاده d5 را با وزیر پس بگیر."],["White develops Be2.","سفید فیل را به e2 توسعه می‌دهد."],["Develop Nc6 and clear b8 for long castling.","اسب را به c6 ببر تا b8 برای قلعه بزرگ خالی شود."],["White attacks Qd5 with c4.","سفید با c4 به وزیر d5 حمله می‌کند."],["Move Qh5 to aim toward the kingside.","وزیر را به h5 ببر تا جناح شاه را هدف بگیرد."],["White develops Be3.","سفید فیل را به e3 توسعه می‌دهد."],["Castle long and bring the rook onto the d-file.","قلعه بزرگ برو و رخ را به ستون d بیاور."],["White castles short; the kings are on opposite sides and e5 becomes a useful central break.","سفید قلعه کوچک می‌رود؛ شاه‌ها در دو جناح‌اند و e5 فرصت شکستن مرکز است."]],"attack":[["Break the center with e5; the engine favors Black in this position.","با e5 مرکز را بشکن؛ موتور در این پوزیشن به سیاه برتری می‌دهد."],["White pushes d5, attacking Nc6 and committing the center.","سفید d5 می‌زند و اسب c6 را تهدید می‌کند."],["Push e4 with tempo against Nf3; the engine confirms a strong advantage for Black.","با e4 به اسب f3 حمله کن؛ موتور برتری زیاد سیاه را تأیید می‌کند."],["White plays Qa4, preparing counterplay against the queenside king.","سفید وزیر را به a4 می‌برد تا علیه شاه جناح وزیر ضدحمله کند."],["Capture Nf3 with exf3, removing a kingside defender.","با exf3 اسب f3 را بگیر و یک مدافع جناح شاه را حذف کن."],["White captures Nc6 with its d-pawn, creating a dangerous passed pawn.","سفید با پیاده d اسب c6 را می‌گیرد و پیاده رونده خطرناکی می‌سازد."],["Capture Be2 with fxe2, gaining material and threatening the first rank.","با fxe2 فیل e2 را بگیر؛ مهره می‌بری و ردیف اول را تهدید می‌کنی."],["White plays Re1 to stop the advanced pawn.","سفید با Re1 جلوی پیاده پیشرفته را می‌گیرد."],["Develop Bd6, pointing toward h2 and the white king.","فیل را به d6 توسعه بده تا h2 و شاه سفید را هدف بگیرد."],["White plays h3, challenging Bg4.","سفید با h3 فیل g4 را تهدید می‌کند."],["Play Bxh3, offering the bishop to break the king's shelter. The engine still gives Black about +4.99.","با Bxh3 پوشش شاه را بشکن و فیل را پیشنهاد بده. موتور همچنان حدود ۴٫۹۹ به نفع سیاه ارزیابی می‌کند."],["White counters with cxb7+, giving check near the black king.","سفید با cxb7+ ضدحمله می‌کند و به شاه سیاه کیش می‌دهد."],["Capture Kxb7 to remove the passed pawn.","با Kxb7 پیاده رونده را حذف کن."],["White's queen gives Qxa7+, continuing the counterattack.","وزیر سفید با Qxa7+ ضدحمله را ادامه می‌دهد."],["Retreat Kc8 to answer the check.","با Kc8 از کیش خارج شو."],["White accepts the bishop sacrifice with gxh3, weakening the king's shelter.","سفید با gxh3 فیل قربانی را می‌گیرد و پوشش شاه ضعیف می‌شود."],["Play Qg6+ to exploit the opened lines with check.","با Qg6+ از خطوط باز برای کیش دادن استفاده کن."],["White retreats Kh1.","سفید شاه را به h1 می‌برد."],["Play Qe4+ along the diagonal to h1, keeping the initiative.","با Qe4+ در قطر منتهی به h1 کیش بده و ابتکار عمل را حفظ کن."],["White returns Kg1 to escape the check.","سفید برای فرار از کیش به g1 بازمی‌گردد."],["Bring Ng4 into the attack, threatening the king and increasing pressure. Engine: +6.63 for Black in the model position.","اسب را با Ng4 وارد حمله کن تا فشار بر شاه بیشتر شود. ارزیابی موتور در پایان نمونه: ۶٫۶۳ به نفع سیاه."]]}];
function renderGolden(lib){
 const panel=document.createElement("article");panel.className="kf-tr-panel kf-mid kf-golden";lib.append(panel);
 const node=(parent,tag,value,cls)=>{const e=document.createElement(tag);if(value!=null)e.textContent=value;if(cls)e.className=cls;parent.append(e);return e;};
 const btn=(parent,label,fn,pressed)=>{const e=node(parent,"button",label,"kf-tr-action");e.type="button";e.onclick=fn;if(pressed!==undefined)e.setAttribute("aria-pressed",String(pressed));return e;};
 const isAttack=view==="attacks";
 const controls=document.createElement("div");controls.className="kf-golden-controls";
 const prefix=view==="attacks"?"attack-":"";
 const tabs=document.createElement("div");tabs.className="kf-tr-actions";btn(tabs,tr("Classical","معمولی"),()=>goldenReset(0,prefix+"classic"),goldenKind===prefix+"classic");btn(tabs,tr("Modern","مدرن"),()=>goldenReset(0,prefix+"modern"),goldenKind===prefix+"modern");
 const list=goldenCases.filter(x=>x.data[0]===goldenKind);
 if(goldenInvalid.length)node(panel,"p",tr("Some positions failed legal validation and were excluded.","برخی موقعیت‌ها در بررسی قانونی رد و حذف شدند."),"kf-tr-muted");
 if(!list.length){panel.append(tabs);node(panel,"p",tr("No valid examples.","نمونه معتبر در دسترس نیست."));return;}
 const item=list[goldenIndex]||list[0],c=item.data,m=item.move,trigger=item.trigger;
 const stepNotes=isAttack?attackStepNotes[attackRaw.indexOf(c)]:null;
 node(panel,"p",tr("Position ","پوزیشن ")+(goldenIndex+1)+" / "+list.length,"kf-mid-progress");const progress=node(panel,"progress");progress.max=list.length;progress.value=goldenIndex+1;
 node(panel,"h2",pickText(c[1]));const modes=document.createElement("div");modes.className="kf-tr-actions";btn(modes,tr("Learn","یادگیری"),()=>goldenReset(goldenIndex,goldenKind,"learn"),goldenMode==="learn");btn(modes,tr("Practice","تمرین"),()=>goldenReset(goldenIndex,goldenKind,"practice"),goldenMode==="practice");
 const nav=document.createElement("div");nav.className="kf-tr-actions kf-golden-position-nav";
 const prev=btn(nav,tr("Previous position","پوزیشن قبلی"),()=>goldenReset(goldenIndex-1));prev.disabled=goldenIndex===0;const next=btn(nav,tr("Next position","پوزیشن بعدی"),()=>goldenReset(goldenIndex+1));next.disabled=goldenIndex>=list.length-1;
 const feedback=document.createElement("div");feedback.className="kf-mid-feedback";feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");
 const describe=(san,color,copy)=>{const label=node(feedback,"strong",null,color==="w"?"kf-golden-opponent-label":"");node(label,"span",color==="w"?tr("White: ","سفید: "):tr("Black: ","سیاه: "));const notation=node(label,"bdi",san);notation.dir="ltr";node(feedback,"p",copy);};
 function attachControls(actions){panel.append(controls);controls.append(actions,nav,tabs,modes);panel.append(feedback);}
 function appendSource(){if(c[9]){const source=node(panel,"a",tr("Reference","منبع آموزشی"),"kf-tr-muted");source.href=c[9];source.target="_blank";source.rel="noopener noreferrer";}}
 if(isAttack&&goldenMode==="learn"&&goldenSetupPly!==null){
   const setup=c[2].split(" "),setupGame=new window.Chess();let step=null;
   for(const san of setup.slice(0,goldenSetupPly))step=setupGame.move(san);
   node(panel,"p",tr("Preparation move ","حرکت آماده‌سازی ")+goldenSetupPly+" / "+setup.length,"kf-mid-side");
   const setupBoard=node(panel,"div",null,"kf-mid-board");setupBoard.id="kfIntroBoard";setupBoard.setAttribute("aria-label",tr("Attack preparation chessboard","تخته آماده‌سازی حمله"));introDraw(setupBoard,setupGame,step,false,true);if(step)goldenArrow(setupBoard,step,step.color==="w");
   const setupNav=document.createElement("div");setupNav.className="kf-tr-actions kf-golden-move-nav";
   const prevSetup=btn(setupNav,tr("Previous move","حرکت قبلی"),()=>{goldenSetupPly--;renderLibrary();});prevSetup.disabled=goldenSetupPly===0;
   const nextSetup=btn(setupNav,tr("Next move","حرکت بعدی"),()=>{if(goldenSetupPly<setup.length)goldenSetupPly++;else{goldenSetupPly=null;goldenPlayed=true;goldenContinuation=0;}renderLibrary();});
   btn(setupNav,tr("Go to attack","رفتن به شروع حمله"),()=>{goldenSetupPly=null;goldenPlayed=false;goldenContinuation=0;renderLibrary();});
   attachControls(setupNav);
   if(step)describe(step.san,step.color,pickText(stepNotes.setup[goldenSetupPly-1]));else node(feedback,"p",tr("Start from the initial position. Select Next move to build the attack.","از چیدمان اولیه شروع کن. با حرکت بعدی، مقدمات حمله را مرحله‌به‌مرحله بساز."));
   appendSource();fitTrainingBoard(setupBoard);return;
 }
 node(panel,"p",isAttack?(goldenPlayed?tr("Attack move ","حرکت حمله ")+(goldenContinuation+1)+" / "+(1+item.continuation.length):tr("Attack starting position","پوزیشن شروع حمله")):tr("Black to move · independent opening position","نوبت سیاه · پوزیشن مستقل گشایش"),"kf-mid-side");
 const board=node(panel,"div",null,"kf-mid-board");board.id="kfIntroBoard";board.setAttribute("aria-label",tr("Golden move training board","تخته تمرین حرکت طلایی"));
 const g=goldenBase(c);let last=goldenPlayed?g.move(m.san):null;if(goldenPlayed)for(const step of item.continuation.slice(0,goldenContinuation))last=g.move(step.san);introDraw(board,g,last,false,true);
 const revealed=goldenMode==="learn"||goldenHint||goldenPlayed;
 for(const cell of board.children){const sq=cell.dataset.square;if(!sq)continue;
 if(!goldenPlayed&&c[4].includes(sq))cell.classList.add("kf-golden-trigger");
 if(!goldenPlayed&&(sq===trigger.from||sq===trigger.to))cell.classList.add("kf-golden-opponent-square");
 if(revealed&&goldenContinuation===0&&(sq===m.from||sq===m.to))cell.classList.add("kf-golden-square");
 if(goldenContinuation>0&&last&&(sq===last.from||sq===last.to))cell.classList.add(last.color==="w"?"kf-golden-opponent-square":"kf-golden-square");
 if(sq===goldenSelected)cell.classList.add("kf-mid-selected");
 if(goldenMode==="practice"&&!goldenPlayed){cell.setAttribute("role","button");cell.tabIndex=0;cell.setAttribute("aria-label",sq);const choose=()=>{const p=g.get(sq);if(p&&p.color===g.turn()){goldenSelected=goldenSelected===sq?"":sq;renderLibrary();return;}if(!goldenSelected)return;if(goldenSelected===m.from&&sq===m.to){goldenPlayed=true;goldenMessage=tr("Correct golden move!","حرکت طلایی درست است!");}else{const legal=g.moves({square:goldenSelected,verbose:true}).some(x=>x.to===sq);goldenMessage=legal?tr("Legal, but not the target idea. Try again.","قانونی است، اما حرکت هدف این تمرین نیست. دوباره تلاش کن."):tr("Illegal move. Try again.","حرکت غیرقانونی است. دوباره تلاش کن.");}goldenSelected="";renderLibrary();};cell.onclick=choose;cell.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choose();}};}
 }
 if(!goldenPlayed){goldenArrow(board,trigger,true);if(revealed)goldenArrow(board,m,false,goldenMode==="learn");}else if(goldenContinuation>0&&last)goldenArrow(board,last,last.color==="w");
 const actions=document.createElement("div");actions.className="kf-tr-actions kf-golden-move-nav";
 if(isAttack){
   const previous=btn(actions,tr("Previous move","حرکت قبلی"),()=>{
      if(goldenContinuation>0)goldenContinuation--;else{goldenPlayed=false;goldenHint=false;goldenMessage="";}renderLibrary();
   });previous.disabled=!goldenPlayed;
   const forward=btn(actions,tr("Next move","حرکت بعدی"),()=>{
      if(!goldenPlayed){goldenPlayed=true;goldenSelected="";goldenMessage="";}else if(goldenContinuation<item.continuation.length)goldenContinuation++;renderLibrary();
   });forward.disabled=(!goldenPlayed&&!revealed)||(goldenPlayed&&goldenContinuation>=item.continuation.length);
   if(goldenPlayed&&goldenContinuation===8&&c[1][0]==="Icelandic gambit · central break and rook attack"){
     for(const [key,en,faLabel] of [["icelandic-queen","If White plays Rxc3","اگر سفید وزیر را بگیرد (Rxc3)"],["icelandic-pawn","If White plays cxd5","اگر سفید اسب را با پیاده بگیرد (cxd5)"]]){
       const idx=list.findIndex(x=>x.data[11]===key);if(idx>=0)btn(actions,tr(en,faLabel),()=>goldenReset(idx));
     }
   }
   if(c[11]==="icelandic-queen"||c[11]==="icelandic-pawn"){
     const idx=list.findIndex(x=>x.data[1][0]==="Icelandic gambit · central break and rook attack");
     if(idx>=0)btn(actions,tr("Back to branch point","بازگشت به نقطه انشعاب"),()=>{goldenIndex=idx;goldenSetupPly=null;goldenPlayed=true;goldenContinuation=8;goldenHint=false;goldenSelected="";goldenMessage="";renderLibrary();});
   }
   if(goldenMode==="learn")btn(actions,tr("Attack preparation","آماده‌سازی حمله"),()=>{goldenSetupPly=0;goldenPlayed=false;goldenContinuation=0;goldenSelected="";goldenHint=false;goldenMessage="";renderLibrary();});
 }else if(revealed&&!goldenPlayed)btn(actions,tr("Play golden move","اجرای حرکت طلایی"),()=>{goldenPlayed=true;goldenSelected="";renderLibrary();});
 if(!goldenPlayed&&goldenMode==="learn")btn(actions,tr("Replay arrows","نمایش دوباره فلش‌ها"),()=>renderLibrary());
 if(!revealed)btn(actions,tr("Show hint","نمایش راهنما"),()=>{goldenHint=true;renderLibrary();});
 if(goldenPlayed)btn(actions,tr("Reset position","بازنشانی پوزیشن"),()=>goldenReset(goldenIndex));
 attachControls(actions);
 if(goldenMessage)node(feedback,"p",goldenMessage);
 if(isAttack){
   if(goldenPlayed){describe(last.san,last.color,pickText(stepNotes.attack[goldenContinuation]));}
   else{describe(trigger.san,"w",pickText(c[5]));if(!revealed)node(feedback,"p",tr("Find the first attacking move.","حرکت آغاز حمله را پیدا کن."));}
 }else if(revealed){
   describe(m.san,"b",pickText(c[6]));node(feedback,"p",pickText(c[7]));
 }else{
   describe(trigger.san,"w",pickText(c[5]));node(feedback,"p",tr("Select the piece and its destination to find the golden move.","مهره و خانه مقصد را انتخاب کن تا حرکت طلایی را پیدا کنی."));
 }
 appendSource();
 fitTrainingBoard(board);
}
style.textContent+=`
#pageTraining .kf-golden .kf-golden-trigger{box-shadow:inset 0 0 0 3px #a16d39}
#pageTraining .kf-golden .kf-golden-opponent-square{box-shadow:inset 0 0 0 3px #e43c45}
#pageTraining .kf-golden .kf-golden-opponent-label{color:#ff7777}
#pageTraining .kf-golden .kf-golden-answer-delay{animation:kfGoldenReplyReveal .25s ease .7s both}
@keyframes kfGoldenReplyReveal{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){#pageTraining .kf-golden .kf-golden-answer-delay{animation:none}}
#pageTraining .kf-golden .kf-golden-square{box-shadow:inset 0 0 0 4px #ffda69;background:linear-gradient(135deg,#ffe693,#dba225)}
#pageTraining .kf-golden .kf-mid-selected{box-shadow:inset 0 0 0 4px #24b66a}
#pageTraining .kf-golden [aria-pressed=true]{border-color:var(--gold);color:var(--gold2)}
#pageTraining .kf-golden .kf-mid-feedback{margin:12px 0}
#pageTraining .kf-golden .kf-tr-actions{margin-top:9px}
#pageTraining .kf-golden-controls{display:flex;flex-direction:column;gap:7px;margin-top:8px;min-width:0}
#pageTraining .kf-golden-controls .kf-tr-actions{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
#pageTraining .kf-golden-controls .kf-tr-action{min-width:0;white-space:normal;overflow-wrap:anywhere;line-height:1.45}
#pageTraining .kf-golden-controls .kf-golden-position-nav{padding-bottom:7px;border-bottom:1px solid var(--line2)}
#pageTraining .kf-golden .kf-mid-feedback{min-height:110px}
#pageTraining .kf-golden .kf-mid-feedback .kf-golden-opponent-label{color:#ff7777}
`;

function renderLibrary(){const lib=el("Library");clearTrainingNode(lib);lib.className="kf-tr-library";if(view==="hub"){lib.append(libraryButton("kf-tr-course","♞",courseName(),valid.length+tr(" chapters · White & Black · Interactive"," فصل · سفید و سیاه · تعاملی"),tr("›","‹"),()=>navigate("course")));const progress=document.createElement("div");progress.className="kf-tr-course-progress";const p=document.createElement("progress");p.max=Math.max(1,valid.length);p.value=valid.filter(l=>done.has(l.id)).length;const label=document.createElement("p");label.className="kf-tr-muted";label.textContent=progressLabel(valid)+tr(" without hints on this device"," بدون راهنما در این دستگاه");progress.append(p,label);lib.append(progress);}
else if(view==="course"){lib.className+=" kf-tr-folderlist";repertoires.forEach(r=>{const chapters=repertoireLessons(r.id);const names=repertoireGroups(r.id).map(g=>pickText(g.title)).join(" · ");const card=libraryButton("kf-tr-folder kf-tr-repertoire",r.icon,pickText(r.title),names+" · "+chapters.length+tr(" chapters · "," فصل · ")+progressLabel(chapters),tr("›","‹"),()=>openRepertoire(r.id));card.dataset.repertoire=r.id;lib.append(card);});lib.append(libraryButton("kf-tr-folder kf-tr-repertoire","🛡",defenseTitle(),tr("Video lesson · "+defenseCases.length+" middlegame challenges","آموزش ویدیویی · "+defenseCases.length+" تمرین وسط بازی"),tr("›","‹"),()=>navigate("defense")));lib.append(libraryButton("kf-tr-folder kf-tr-repertoire","♜",midTitle(),tr("Video lesson · "+midValid.length+" interactive topics","آموزش ویدیویی وسط بازی · "+midValid.length+" موضوع تعاملی"),tr("›","‹"),()=>navigate("middlegame")));lib.append(libraryButton("kf-tr-folder kf-tr-repertoire","★",goldenTitle(),goldenCount(false)+tr(" independent positions · Learn & Practice"," پوزیشن مستقل · یادگیری و تمرین"),tr("›","‹"),()=>openGolden()));lib.append(libraryButton("kf-tr-folder kf-tr-repertoire","♞",attacksTitle(),goldenCount(true)+tr(" attack patterns · Learn & Practice"," الگوی حمله · یادگیری و تمرین"),tr("›","‹"),()=>openGolden(true)));}
else if(view==="golden"||view==="attacks"){renderGolden(lib);}
else if(view==="middlegame"){renderMid(lib);}
else if(view==="defense"){renderDefense(lib);}
else if(view==="intro"){const panel=document.createElement("article");panel.className="kf-tr-panel kf-tr-intro-panel";buildIntroDemo(panel);(repertoire==="b"?blackIntro:whiteIntro).slice(1).forEach(pair=>{const p=document.createElement("p");p.textContent=pickText(pair);panel.append(p);});if(repertoire==="b"){repertoireGroups("b").forEach(g=>{const card=libraryButton("kf-tr-folder kf-tr-black-intro-link",g.icon,pickText(g.title),pickText(g.side),tr("›","‹"),()=>navigate("group",g));panel.append(card);});}else{const go=document.createElement("button");go.type="button";go.className="kf-tr-action kf-tr-intro-next";go.textContent=tr("Start learning the English Opening","شروع آموزش گشایش انگلیسی");go.onclick=()=>navigate("group",groups.find(g=>g.id==="english"));panel.append(go);}lib.append(panel);}
else if(view==="repertoire"){lib.className+=" kf-tr-folderlist";lib.append(libraryButton("kf-tr-chapter kf-tr-intro-card","0",tr("Chapter 0 — ","فصل صفر — ")+pickText((repertoire==="b"?blackIntro:whiteIntro)[0]),repertoire==="b"?tr("Introduction · Against e4 and d4","مقدمه · مقابل e4 و d4"):tr("Introduction · The five-day plan","مقدمه · برنامه پنج‌روزه"),tr("›","‹"),()=>navigate("intro")));repertoireGroups(repertoire).forEach(g=>{const chapters=groupLessons(g);lib.append(libraryButton("kf-tr-folder",g.icon,pickText(g.title),pickText(g.side)+" · "+chapters.length+tr(" chapters · "," فصل · ")+progressLabel(chapters),tr("›","‹"),()=>navigate("group",g)));});}
else if(view==="group"&&group){lib.className+=" kf-tr-chapterlist";if(group.id==="scandinavian"){buildIntroDemo(lib,true);lib.append(libraryButton("kf-tr-folder","★",goldenTitle(),goldenCount(false)+tr(" independent positions"," پوزیشن مستقل"),tr("›","‹"),()=>openGolden()));lib.append(libraryButton("kf-tr-folder","♞",attacksTitle(),goldenCount(true)+tr(" attack patterns"," الگوی حمله"),tr("›","‹"),()=>openGolden(true)));}else if(group.id==="indian")buildIntroDemo(lib,false,true);groupLessons(group).forEach(l=>lib.append(libraryButton("kf-tr-chapter",String(chapterNumber(l)),chapterName(l)+" · "+pickText(l.name),l.notes.length+tr(" guided moves"," حرکت آموزشی")+(done.has(l.id)?tr(" · Mastered"," · مسلط"):""),done.has(l.id)?"✓":tr("›","‹"),()=>openChapter(l))));}
if(invalid.length){const msg=document.createElement("p");msg.className="kf-tr-muted";msg.textContent=tr("Some lessons are unavailable.","برخی درس‌ها در دسترس نیستند.");lib.append(msg);}}
// Preserve the visible board/navigation position only for updates inside the same lesson.
let renderedLesson=null;
function render(){
 const active=view==="lesson"&&lesson&&renderedLesson===lesson&&page.classList.contains("active")&&!el("LessonView").hidden;
 let anchor=null,top=0;
 if(active){
  const viewportTop=window.visualViewport?window.visualViewport.offsetTop:0;const viewport=viewportTop+(window.visualViewport?window.visualViewport.height:(window.innerHeight||document.documentElement.clientHeight));
  for(const node of [el("Next"),el("Board")]){
   const rect=node.getBoundingClientRect();
   if(rect.bottom>viewportTop&&rect.top<viewport){anchor=node;top=rect.top;break;}
  }
 }
 renderContent();
 renderedLesson=view==="lesson"?lesson:null;
 if(anchor&&anchor.isConnected&&view==="lesson"&&renderedLesson===lesson){
  const delta=anchor.getBoundingClientRect().top-top;
  if(Number.isFinite(delta)&&Math.abs(delta)>1){
   const root=document.scrollingElement||document.documentElement;
   if(document.scrollingElement)root.scrollTop+=delta;else window.scrollTo(window.pageXOffset||0,(window.pageYOffset||0)+delta);
  }
 }
}
function renderContent(){page.dir=fa?"rtl":"ltr";page.lang=fa?"fa":"en";entry.title=tr("Training","آموزش");entry.setAttribute("aria-label",entry.title);entry.querySelector(".nt-label").textContent=entry.title;
el("Eyebrow").textContent=tr("KINGSFALL ACADEMY","آکادمی کینگزفال");
el("Home").textContent=view==="hub"?tr("Back to Home","بازگشت به خانه"):view==="course"?tr("Back to Training","بازگشت به آموزش"):(view==="defense"||view==="middlegame"||view==="golden"||view==="attacks")?tr("Back to Course","بازگشت به دوره"):view==="repertoire"?tr("Back to Course","بازگشت به دوره"):(view==="group"||view==="intro")?tr("Back to Color","بازگشت به انتخاب رنگ"):tr("Back to Chapters","بازگشت به فصل‌ها");
el("Breadcrumb").textContent=view==="hub"?"":tr("Training","آموزش")+" / "+courseName()+(["repertoire","group","lesson","intro"].includes(view)?" / "+repertoireTitle():"")+(view==="group"||view==="lesson"?" / "+pickText(group.title):"")+(view==="lesson"?" / "+chapterName(lesson):view==="intro"?" / "+tr("Chapter 0","فصل صفر"):"");
el("Title").textContent=view==="hub"?tr("Training","آموزش"):view==="course"?courseName():view==="defense"?defenseTitle():view==="middlegame"?midTitle():view==="golden"?goldenTitle():view==="attacks"?attacksTitle():view==="repertoire"?repertoireTitle():view==="group"?pickText(group.title):view==="intro"?tr("Chapter 0 — ","فصل صفر — ")+pickText((repertoire==="b"?blackIntro:whiteIntro)[0]):chapterName(lesson);
el("Intro").textContent=view==="hub"?tr("Choose a course to improve your chess.","برای پیشرفت در شطرنج یک دوره انتخاب کن."):view==="course"?tr("A practical rating goal, not a guarantee. Choose a color or practice defensive tactics.","۱۵۰۰ هدف آموزشی است، نه تضمین ریتینگ. رنگ مهره‌ها یا آموزش پیشگیری از تاکتیک را انتخاب کن."):view==="defense"?tr("Prevent the threat before it happens.","قبل از وقوع تاکتیک، خطر را تشخیص بده."):view==="middlegame"?tr("Five practical questions for every middlegame.","پنج سؤال کاربردی برای تصمیم‌گیری در وسط بازی."):view==="golden"?tr("Independent trigger-based opening practice.","تمرین مستقل حرکات شرط‌محور گشایش."):view==="attacks"?tr("Recognize the trigger and follow a model attack.","نشانه حمله را بشناس و ادامه نمونه را دنبال کن."):view==="repertoire"?tr("Choose an opening folder.","یک پوشه گشایش انتخاب کن.")+" · "+progressLabel(repertoireLessons(repertoire)):view==="group"?pickText(group.side)+" · "+progressLabel(groupLessons(group)):view==="intro"?(repertoire==="b"?tr("Your roadmap for playing Black","نقشه راه بازی با مهره سیاه"):tr("Your roadmap for playing White","نقشه راه بازی با مهره سفید")):tr("Each step shows one move. Play or reveal your move, then tap Opponent move separately.","هر مرحله فقط یک حرکت دارد؛ حرکت خودت را انجام بده یا نمایش بده، سپس حرکت حریف را جداگانه بزن.");
el("Library").hidden=view==="lesson";el("LessonView").hidden=view!=="lesson";
if(view!=="lesson"){renderLibrary();return;}
el("PlanTitle").textContent=tr("Middlegame plan","برنامه وسط بازی");el("Decision").textContent=decision();
el("Study").textContent=tr("Learn","یادگیری");el("Practice").textContent=tr("Practice","تمرین");el("Study").disabled=false;el("Practice").disabled=false;el("Study").setAttribute("aria-pressed",String(mode==="study"));el("Practice").setAttribute("aria-pressed",String(mode==="practice"));el("Back").textContent=tr("Previous move","حرکت قبلی");el("Hint").textContent=tr("Hint","راهنما");el("Next").textContent=tr("Next move","حرکت بعدی");el("Restart").textContent=tr("Restart","شروع دوباره");
if(!lesson){el("Lesson").textContent=tr("No lesson available","درسی در دسترس نیست");el("Plan").textContent="";["Back","Hint","Next","Restart"].forEach(x=>el(x).disabled=true);return;}
el("Lesson").textContent=pickText(lesson.name);el("Plan").textContent=pickText(lesson.plan);const [n,total]=progress(),end=ply===lesson.steps.length,opponent=!end&&game.turn()!==lesson.side;el("Turn").textContent=end?tr("Lesson complete","درس کامل شد"):(opponent?tr("Opponent’s turn · ","نوبت حریف · "):tr("Your turn · ","نوبت تو · "))+ply+" / "+lesson.steps.length;el("Next").textContent=!opponent&&mode==="practice"?tr("Show answer","نمایش پاسخ"):tr("Next move","حرکت بعدی");el("AttackStage").textContent=lesson.attackFrom?tr("Phase: ","مرحله: ")+(end?tr("Review your attacking plan","مرور نقشه حمله"):n>=lesson.attackFrom-1?tr("Middlegame pressure / attack","فشار و حمله در وسط بازی"):tr("Opening development","گسترش مهره‌ها")):"";el("TargetLabel").textContent=lesson.targets?tr("Key squares (highlighted after the lesson in Learn mode): ","خانه‌های کلیدی (در پایان درس در حالت یادگیری مشخص می‌شوند): ")+lesson.targets.join(" · "):"";el("Progress").max=lesson.steps.length;el("Progress").value=ply;el("Back").disabled=ply===0;el("Hint").disabled=end||opponent;el("Next").disabled=end;el("Restart").disabled=false;const following=nextChapter();el("NextChapter").hidden=!end||!following;el("NextChapter").textContent=following?tr("Next chapter: ","فصل بعد: ")+chapterNumber(following):"";const played=game.history();const notation=(move,i)=>Math.floor(i/2)+1+(i%2?"... ":". ")+move;el("Last").textContent=played.length?notation(played[played.length-1],played.length-1):tr("Starting position","موقعیت شروع");const hist=el("History");clearTrainingNode(hist);played.forEach((move,i)=>{const chip=document.createElement("span");chip.className="kf-tr-history-move";const gold=lesson.gold?.includes(i);
if(gold)chip.classList.add("polish-gold");
chip.textContent=(gold?"★ ":"")+notation(move,i);hist.append(chip);});hist.scrollTop=hist.scrollHeight;renderBoard();renderFeedback();renderAlternatives();}
el("NextChapter").onclick=()=>{const following=nextChapter();if(following&&lesson&&ply===lesson.steps.length)openChapter(following);};
el("Study").onclick=()=>{if(mode!=="study"&&lesson){mode="study";start(lesson);}};el("Practice").onclick=()=>{if(mode!=="practice"&&lesson){mode="practice";start(lesson);}};
el("Hint").onclick=()=>{if(preview){hintExample();return;}const s=lesson&&lesson.steps[ply];if(!s||game.turn()!==lesson.side)return;hint=true;usedHelp=true;setFeedback(s.note[0]+" · "+s.san,s.note[1]+" · "+s.san);renderBoard();renderFeedback();};
el("Next").onclick=()=>{if(preview){nextExample();return;}const s=lesson&&lesson.steps[ply];if(!s)return;if(game.turn()!==lesson.side){if(!playStep()){render();return;}selected=null;hint=false;setFeedback("Opponent played "+s.san+".","حریف "+s.san+" بازی کرد.");finish();render();}else{if(mode==="practice")usedHelp=true;perform(s.from,s.to);}};el("Restart").onclick=()=>{if(lesson)start(lesson);};
el("Back").onclick=()=>{if(!lesson||ply===0)return;const target=ply-1;game=new window.Chess();ply=0;while(ply<target){if(!playStep())break;}selected=null;hint=false;usedHelp=true;feedback=null;render();};
el("Lang").onclick=()=>{midStop();midVoiceStop();defenseStopVoice();stopIntro();fa=!fa;render();};
window.kfTrainingOpenHub=()=>{if(document.body.classList.contains("game-focus"))return;fa=lang();navigate("hub");};
el("Home").onclick=()=>{if(view==="lesson")navigate("group");else if(view==="group"||view==="intro")navigate("repertoire");else if(view==="repertoire"||view==="defense"||view==="middlegame"||view==="golden"||view==="attacks")navigate("course");else if(view==="course")navigate("hub");else if(typeof showPage==="function"){showPage("home");window.scrollTo(0,0);}};
let wasActive=false;const syncNav=()=>{const active=page.classList.contains("active");nav.classList.toggle("training-active",active);entry.setAttribute("aria-current",active?"page":"false");if(!active&&wasActive){midStop();midVoiceStop();defenseStopVoice();stopIntro();}if(active&&!wasActive){preview=null;view="hub";render();}wasActive=active;};new MutationObserver(syncNav).observe(page,{attributes:true,attributeFilter:["class"]});syncNav();if(!wasActive)render();window.kfTrainingReady=true;
})();