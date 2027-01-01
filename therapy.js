// سرگرمی و شعردرمانی «رصدخانهٔ جان» — داده فقط در همین گوشی (atlas_therapy) و پشتیبان کاربر
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
document.head.append(el("style","",`
#th{--g:#d9b36c;--t:#f3ecdd;--m:#a9bdb5;--glass:rgba(255,255,255,.065);--line:rgba(217,179,108,.28);position:fixed;inset:0;z-index:999;overflow:auto;overscroll-behavior:contain;direction:rtl;line-height:2;color:var(--t);font-family:Vazirmatn,Tahoma,sans-serif;padding:calc(10px + env(safe-area-inset-top)) 14px 90px;background:radial-gradient(120% 60% at 90% 0%,#1f5c4c 0%,transparent 60%),radial-gradient(90% 50% at 0% 35%,#3b2d5c 0%,transparent 65%),linear-gradient(180deg,#0c1a1c,#0a1214 60%,#111a17)}
#th>div{max-width:560px;margin:auto;animation:thin .35s ease}@keyframes thin{from{opacity:0;transform:translateY(10px)}}
#th h2{margin:14px 0 4px;font-size:21px;color:var(--g);text-align:center;line-height:1.9}#th h3{margin:20px 0 6px;font-size:14px;color:var(--g)}#th p{margin:6px 0}
#th .top{display:flex;justify-content:space-between;align-items:center;gap:8px}
#th button{font:inherit;cursor:pointer;color:var(--t)!important;background:var(--glass)!important;border:1px solid var(--line)!important;border-radius:14px;padding:6px 14px;margin:0;box-shadow:none!important;min-height:40px}
#th button.on{background:linear-gradient(135deg,#d9b36c,#b08240)!important;color:#1b150a!important;border-color:transparent!important;font-weight:700}
#th button:disabled{opacity:.4}
#th .glass{background:var(--glass);border:1px solid var(--line);border-radius:20px;padding:14px 16px;margin:12px 0;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 30px #0004,inset 0 1px 0 #ffffff14}
#th .hint{font-size:12.5px;color:var(--m);border-inline-start:3px solid var(--g)}#th .hint b{display:block;color:var(--g);font-size:12px}
#th .full{display:block;width:100%;margin:8px 0;padding:12px;text-align:center}
#th .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}
#th .path{display:block;width:100%;text-align:right;padding:16px;border-radius:22px;margin:10px 0}#th .path b{display:block;font-size:17px;color:var(--g)}#th .path small{color:var(--m);display:block}
#th .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}
#th .grid button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-radius:20px;padding:14px 6px;min-height:128px;line-height:1.8}
#th .grid svg{width:44px;height:44px;padding:9px;box-sizing:border-box;border-radius:50%;background:#d9b36c22;fill:none;stroke:var(--g);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
#th .grid small{font-size:11px;color:var(--m)}#th .grid .done{border-color:#6fcf97!important}#th .grid .done small{color:#6fcf97}
#th .bar{height:5px;border-radius:9px;background:#ffffff18;overflow:hidden;margin:8px 0}#th .bar i{display:block;height:100%;background:linear-gradient(90deg,#f0d59a,#b08240);transition:width .3s}
#th .q{font-size:18px;text-align:center;min-height:76px;display:flex;align-items:center;justify-content:center}
#th .opt{display:block;width:100%;margin:7px 0;padding:10px}
#th svg.ch{display:block;width:100%;height:auto;overflow:visible}#th svg.ch text{fill:var(--t);font-family:Vazirmatn,Tahoma,sans-serif;direction:rtl}
#th .gauges{display:grid;grid-template-columns:1fr 1fr;gap:10px}#th .gauges .glass{margin:0;padding:10px;text-align:center;font-size:12px;line-height:1.7}
#th .th-v{white-space:pre-line;text-align:center;font-size:17px;line-height:2.3;margin:8px 0}
#th .tag{display:inline-block;font-size:11px;border:1px solid var(--line);border-radius:999px;padding:0 10px;color:var(--g)}
#th .gm-extra button,#th .gm-extra summary,#th .gm-link,#th .tools button{color:var(--t)!important;background:var(--glass)!important;border-color:var(--line)!important}
#th .gm-card,#th .gm-rec[open]{background:#14231f!important;color:var(--t)!important}
#th details>summary{cursor:pointer}#th .help{border-color:#ff9d8a88;background:#ff6b4a1c}#th .help a{color:#ffd9cf;font-weight:700;font-size:17px;margin:0 6px}
#th .pad{position:relative;aspect-ratio:1;max-width:320px;margin:10px auto;border-radius:24px;border:1px solid var(--line);touch-action:none;background:radial-gradient(circle at 100% 0,#e0a84a66,transparent 55%),radial-gradient(circle at 0 0,#c4555566,transparent 55%),radial-gradient(circle at 0 100%,#4a6fc466,transparent 55%),radial-gradient(circle at 100% 100%,#4bae8566,transparent 55%),#0006;direction:ltr}
#th .pad span{position:absolute;font-size:11px;color:var(--t);pointer-events:none;direction:rtl}#th .pad i{position:absolute;width:24px;height:24px;margin:-12px;border-radius:50%;background:var(--g);box-shadow:0 0 0 8px #d9b36c44;pointer-events:none}
#th .breath{width:130px;height:130px;margin:22px auto;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(#d9b36c66,#1f5c4c44);border:1px solid var(--g);transform:scale(.7);transition:transform 4s ease-in-out}
#thBack{position:fixed;bottom:70px;left:12px;z-index:998;padding:10px 16px;border-radius:30px;border:0;background:#a8812f;color:#fff;font:inherit}
@media(prefers-reduced-motion:reduce){#th>div{animation:none}#th .breath{transition:none}}`));
const KEY="atlas_therapy";
let D={};try{D=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
const box=el("div");box.id="th";const fab=el("button","","↩ شعردرمانی",()=>show());fab.id="thBack";
box.hidden=fab.hidden=true;box.style.display="none";document.body.append(box,fab);
// away: از شعردرمانی به صفحهٔ دیگری رفته‌ایم؛ با بسته‌شدن آن، به همین جا برمی‌گردیم
let away=false,seen=false,spot=0,wait=0;
const show=()=>{away=false;box.style.display="";box.hidden=false;fab.hidden=true;box.scrollTop=spot};
const hide=back=>{if(back&&!box.hidden)spot=box.scrollTop;away=!!back;seen=false;box.style.display="none";box.hidden=true;fab.hidden=!back};
window.atlasTherapyAway=()=>{if(!box.hidden)hide(true)};
const busy=()=>["lib-search","rd-search","rd-poet","rd-personal"].some(c=>document.body.classList.contains(c))||[...document.querySelectorAll(".atlas-favs,.gm,.of,#gg")].some(n=>!n.matches(".min")&&!n.hidden&&n.getClientRects().length);
new MutationObserver(()=>{if(!away)return;clearTimeout(wait);wait=setTimeout(()=>{if(!away)return;if(busy())seen=true;else if(seen)show()},150)}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden","style"]});
// «خانه» یعنی خروج از شعردرمانی
document.addEventListener("click",e=>{if(e.target.closest(".atlas-home,#rdNav,.crumbs span:first-child"))away=false},true);
const p=(t,c)=>el("p",c,t),btn=(t,f,c)=>el("button",c||"",t,f),fa=(n,d=0)=>(+n).toLocaleString("fa-IR",{maximumFractionDigits:d});
const glass=(cls,...kids)=>{const d=el("div","glass "+cls);d.append(...kids);return d};
const hint=(title,text)=>glass("hint",el("b","","🔬 "+title),el("span","",text));
const row=(...k)=>{const d=el("div","row");d.append(...k);return d};
let up=null; // مقصد دکمهٔ بازگشت
const screen=(title,back,...kids)=>{spot=0;show();up=back;const w=el("div"),top=el("div","top");
 top.append(btn(back?"→ بازگشت":"✕ بستن",back||(()=>hide())));if(back)top.append(btn("✕",()=>hide()));
 w.append(top,el("h2","",title),...kids);box.replaceChildren(w);box.scrollTop=0};
const svgBox=(vb,inner,label)=>{const d=el("div");d.innerHTML=`<svg class="ch" viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;return d};

/* ───── آزمون‌ها ───── */
// شخصیت پنج‌عاملی: [نام، قطب بالا، قطب پایین، توصیهٔ بالا، توصیهٔ پایین، گویه‌ها: ۴ مثبت و ۴ معکوس]
const T=[
["برون‌گرایی","پرشور","درون‌نگر","انرژی‌ات از جمع است؛ زمانی هم برای خلوت کنار بگذار.","خلوت حق توست؛ اما یک رابطهٔ نزدیک را زنده نگه دار.","مجلس را گرم می‌کنم|در جمع راحتم|سر صحبت را باز می‌کنم|با آدم‌های زیادی حرف می‌زنم|کم حرف می‌زنم|در پس‌زمینه می‌مانم|دوست ندارم جلب توجه کنم|کنار غریبه‌ها ساکتم"],
["سازگاری","همدل","صریح","پیش از «بله» گفتن، مکث کن و حال خودت را هم ببین.","پیش از داوری، یک بار از نگاه طرف مقابل ببین.","به آدم‌ها علاقه دارم|با احساس دیگران همدلی می‌کنم|دلی نرم دارم|برای دیگران وقت می‌گذارم|چندان به دیگران علاقه ندارم|به مردم طعنه می‌زنم|مشکلات دیگران برایم مهم نیست|کمتر نگران حال دیگرانم"],
["وظیفه‌شناسی","منظم","رها","خوب بودن کافی است؛ لازم نیست بی‌نقص باشی.","کار بزرگ را به یک قدمِ ده‌دقیقه‌ای بشکن.","همیشه آماده‌ام|به جزئیات دقت می‌کنم|کارها را فوری انجام می‌دهم|طبق برنامه پیش می‌روم|وسایلم را پخش می‌کنم|کارها را آشفته می‌کنم|وسایل را سر جایشان نمی‌گذارم|از زیر وظیفه درمی‌روم"],
["حساسیت هیجانی","حساس","آرام","نگرانی را بنویس و وقت مشخصی برایش بگذار؛ خواب و حرکت را جدی بگیر.","آرامشت سرمایه است؛ احساسات را نادیده نگیر.","زود تحت فشار قرار می‌گیرم|زیاد نگران می‌شوم|خلقم زود عوض می‌شود|زود دلخور می‌شوم|بیشتر وقت‌ها آرامم|کمتر غمگین می‌شوم|سخت آشفته می‌شوم|با فشار خوب کنار می‌آیم"],
["گشودگی","کاوشگر","عمل‌گرا","ایده‌ها را به یک تجربهٔ کوچک واقعی تبدیل کن.","گاهی یک تجربهٔ تازه و کوچک را امتحان کن.","تخیل قوی دارم|ایده‌های زیادی به ذهنم می‌رسد|درباره‌ٔ مسائل تأمل می‌کنم|زود مطلب را می‌فهمم|درک مفاهیم انتزاعی برایم سخت است|به ایده‌های انتزاعی علاقه ندارم|تخیل خوبی ندارم|از بحث‌های پیچیده دوری می‌کنم"]];
const strong=()=>T.map((t,i)=>[t,D.s[i]]).sort((a,b)=>Math.abs(b[1]-3)-Math.abs(a[1]-3));
function type(){return strong().slice(0,2).map(([t,v])=>v>=3?t[1]:t[2]).join(" و ")}
const opts=(s,from=0)=>s.split("|").map((t,i)=>[t,i+from]);
const FREQ=opts("اصلاً|چند روز|بیش از نیمی از روزها|تقریباً هر روز");
const AGREE7=opts("کاملاً مخالفم|مخالفم|کمی مخالفم|نظری ندارم|کمی موافقم|موافقم|کاملاً موافقم",1);
const band=(v,list)=>list.find(b=>v<=b[0]);
const GOOD="#6fcf97",MID="#e6c35c",HIGH="#f29a5b",BAD="#ee7364";
const sum=a=>a.reduce((x,y)=>x+y,0);
// هر ایستگاه: نام، آیکون، مقیاس، منبع، توضیح علمی، پرسش‌ها، گزینه‌ها، نمره، سقف، دسته‌ها [سقف، نام، رنگ]
const S={
 who:{n:"بهزیستی ذهنی",ic:"M12 3v2M12 19v2M5 5l1.5 1.5M17.500 17.500L19 19M3 12h2M19 12h2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8",src:"WHO-5، سازمان جهانی بهداشت (CC BY-NC-SA 3.0 IGO)",lead:"در دو هفتهٔ گذشته…",
  why:"پنج پرسشِ سازمان جهانی بهداشت که «حالِ خوش» را می‌سنجد، نه بیماری را: نشاط، آرامش، انرژی، سرحالیِ صبحگاهی و علاقه به زندگی.",
  q:"شاد و سرحال بوده‌ام|آرام و آسوده بوده‌ام|پرتحرک و پرانرژی بوده‌ام|صبح‌ها تازه و استراحت‌کرده بیدار شده‌ام|زندگی روزمره‌ام پر از چیزهای جالب بوده",o:opts("هیچ وقت|گاهی|کمتر از نیمی از وقت|بیش از نیمی از وقت|بیشترِ وقت|همیشه"),score:a=>sum(a)*4,min:0,max:100,
  bands:[[28,"بسیار پایین",BAD],[50,"پایین",HIGH],[72,"متوسط",MID],[100,"خوب",GOOD]]},
 phq:{n:"خلق و انرژی",ic:"M3 12h4l2-6 4 12 2-6h6",src:"PHQ-8 (Kroenke و همکاران)",lead:"در دو هفتهٔ گذشته، چقدر این‌ها آزارت داده؟",
  why:"نشانه‌های افسردگی را غربال می‌کند: لذت، امید، خواب، انرژی، اشتها، ارزشِ خود، تمرکز و کندی یا بی‌قراری. غربالگری است، نه تشخیص.",
  q:"علاقه یا لذت کم در انجام کارها|احساس دلمردگی، غمگینی یا ناامیدی|سختی در به خواب رفتن یا ماندن، یا خواب زیاد|خستگی یا کم‌انرژی بودن|بی‌اشتهایی یا پرخوری|احساس بد دربارهٔ خود؛ اینکه شکست خورده‌ای یا خانواده را ناامید کرده‌ای|سختی در تمرکز، مثلاً هنگام خواندن|کندیِ محسوس در حرکت و حرف زدن، یا برعکس بی‌قراری",o:FREQ,score:sum,min:0,max:24,
  bands:[[4,"کمترین",GOOD],[9,"خفیف",MID],[14,"متوسط",HIGH],[19,"نسبتاً شدید",BAD],[24,"شدید",BAD]]},
 gad:{n:"اضطراب",ic:"M2 12c2-5 4-5 6 0s4 5 6 0 4-5 8 0",src:"GAD-7 (Spitzer و همکاران، ۲۰۰۶)",lead:"در دو هفتهٔ گذشته، چقدر این‌ها آزارت داده؟",
  why:"شدت نگرانی و برانگیختگیِ عصبی را می‌سنجد: آیا ذهن می‌تواند ترمز بگیرد و بدن آرام شود؟",
  q:"احساس عصبی بودن، اضطراب یا لبِ مرز بودن|ناتوانی در متوقف کردن یا مهارِ نگرانی|نگرانیِ زیاد دربارهٔ چیزهای مختلف|سختی در آرام گرفتن|آن‌قدر بی‌قرار که یک جا نشستن سخت است|زود کلافه یا تحریک‌پذیر شدن|ترس از اینکه اتفاق بدی بیفتد",o:FREQ,score:sum,min:0,max:21,
  bands:[[4,"کمترین",GOOD],[9,"خفیف",MID],[14,"متوسط",HIGH],[21,"شدید",BAD]]},
 swl:{n:"رضایت از زندگی",ic:"M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18M8 14c2 2 6 2 8 0M9 9h.01M15 9h.01",src:"SWLS (Diener و همکاران، ۱۹۸۵)",lead:"چقدر موافقی؟",
  why:"داوریِ کلیِ تو دربارهٔ زندگی‌ات، با معیارهای خودت؛ جدا از حالِ امروز و دیروز.",
  q:"از بیشتر جهات، زندگی‌ام به آرمانم نزدیک است|شرایط زندگی‌ام عالی است|از زندگی‌ام راضی‌ام|تا حالا چیزهای مهمی که می‌خواستم به دست آورده‌ام|اگر دوباره زندگی می‌کردم، تقریباً چیزی را عوض نمی‌کردم",o:AGREE7,score:sum,min:5,max:35,
  bands:[[9,"بسیار ناراضی",BAD],[14,"ناراضی",HIGH],[19,"کمی ناراضی",MID],[25,"میانه تا راضی",MID],[35,"راضی",GOOD]]},
 rse:{n:"عزت نفس",ic:"M12 3l8 4v5c0 5-3.500 8-8 9-4.500-1-8-4-8-9V7zM9 12l2 2 4-4",src:"مقیاس روزنبرگ (۱۹۶۵)",lead:"چقدر موافقی؟",
  why:"رابطهٔ تو با خودت: آیا خودت را، حتی با کاستی‌هایت، ارزشمند می‌دانی؟",
  q:"روی‌هم‌رفته از خودم راضی‌ام|گاهی فکر می‌کنم اصلاً خوب نیستم|ویژگی‌های خوبی دارم|می‌توانم کارها را به خوبیِ بیشتر مردم انجام دهم|چیز زیادی برای افتخار ندارم|گاهی واقعاً احساس بی‌فایدگی می‌کنم|آدم ارزشمندی هستم، دست‌کم هم‌سطح دیگران|کاش می‌توانستم بیشتر به خودم احترام بگذارم|در مجموع احساس می‌کنم آدم ناموفقی‌ام|نگاه مثبتی به خودم دارم",o:opts("کاملاً مخالفم|مخالفم|موافقم|کاملاً موافقم"),score:a=>sum(a.map((v,i)=>[1,4,5,7,8].includes(i)?3-v:v)),min:0,max:30,
  bands:[[14,"پایین",HIGH],[25,"متعادل",GOOD],[30,"بالا",GOOD]]},
 ucla:{n:"تنهایی",ic:"M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M5 21c0-4 3-7 7-7s7 3 7 7",src:"مقیاس سه‌گویه‌ای تنهایی UCLA (Hughes و همکاران، ۲۰۰۴)",lead:"چند وقت یک بار…",
  why:"تنهایی با تنها بودن فرق دارد. این سه پرسش فاصلهٔ رابطه‌هایی که داری و رابطه‌هایی که می‌خواهی را می‌سنجد.",
  q:"احساس می‌کنی همدمی نداری؟|احساس می‌کنی کنار گذاشته شده‌ای؟|احساس می‌کنی از دیگران جدا افتاده‌ای؟",o:opts("به‌ندرت|گاهی|اغلب",1),score:sum,min:3,max:9,
  bands:[[5,"کم",GOOD],[9,"محسوس",HIGH]]}};
const BIG={n:"شخصیت پنج‌عاملی",ic:"M12 3l8.500 6-3.200 10H6.700L3.500 9zM12 8l4 3-1.500 5h-5L8 11z",why:"معتبرترین نقشهٔ علمیِ شخصیت (Big Five). تیپِ «صفر و یکی» نمی‌دهد؛ می‌گوید در هر یک از پنج بُعد کجای طیف ایستاده‌ای."};
const PAD_IC="M4 4h16v16H4zM12 4v16M4 12h16";
const ago=t=>{const d=Math.floor((Date.now()-t)/864e5);return d<1?"امروز":fa(d)+" روز پیش"};
D.lab||={};

/* ───── اجرای یک‌به‌یک پرسش‌ها ───── */
function runner({title,items,options,answers,lead,hintFor,done,back}){
 let i=Math.min(answers.findIndex(x=>x==null)<0?0:answers.findIndex(x=>x==null),items.length-1);if(i<0)i=0;
 const draw=()=>{const bar=el("div","bar"),fill=el("i");fill.style.width=(i/items.length*100)+"%";bar.append(fill);
  const list=el("div");let locked=false;
  for(const[t,v]of options)list.append(btn(t,e=>{if(locked)return;locked=true;answers[i]=v;save();e.target.classList.add("on");
    setTimeout(()=>{if(!box.contains(list))return;if(i<items.length-1){i++;draw()}else done()},220)},"opt"+(answers[i]===v?" on":"")));
  const [ht,hx]=hintFor(i);
  screen(title,i?()=>{i--;draw()}:back,el("small","",fa(i+1)+" از "+fa(items.length)+(lead?" · "+lead:"")),bar,glass("q",el("div","",items[i])),list,hint(ht,hx))};
 draw()}
const record=(k,v)=>{D.lab[k]={v,at:Date.now()};save()};
const runStation=(k,done,back)=>{const s=S[k],items=s.q.split("|");D.tmp||={};const a=D.tmp[k]||=Array(items.length).fill(null);
 runner({title:s.n,items,options:s.o,answers:a,lead:s.lead,back,hintFor:()=>["این آزمون چه می‌کند؟",s.why+" منبع: "+s.src+" · برگردان فارسی آزاد."],
  done:()=>{record(k,s.score(a));delete D.tmp[k];save();done()}})};
const BIGQ=()=>{const it=T.map(t=>t[5].split("|"));return[...Array(40).keys()].map(k=>it[k%5][Math.floor(k/5)])};
const WHY5=["برون‌گرایی: انرژی‌ات را از جمع می‌گیری یا از خلوت؟","سازگاری: در رابطه‌ها کفهٔ همدلی سنگین‌تر است یا صراحت؟","وظیفه‌شناسی: نظم، پیگیری و خودمهاری.","حساسیت هیجانی: تندی و دیرپاییِ هیجان‌های ناخوشایند.","گشودگی: اشتیاق به خیال، ایده و تجربهٔ تازه."];
const test=(done,back)=>{const a=D.big||=Array(40).fill(null);
 runner({title:BIG.n,items:BIGQ(),options:opts("اصلاً درست نیست|کمی درست است|تا حدی درست است|بیشتر درست است|کاملاً درست است",1),answers:a,back,
  hintFor:i=>["چه رمزی را می‌گشاید؟",WHY5[i%5]],
  done:()=>{D.s=T.map((t,i)=>[...Array(8).keys()].reduce((s,j)=>s+(j<4?a[j*5+i]:6-a[j*5+i]),0)/8);D.src="آزمون";delete D.big;delete D.a;save();done()}})};
const manual=()=>{const a=[],go=btn("ثبت",()=>{D.s=T.map((t,i)=>a[i]);D.src="ورود دستی";save();profile()},"full on");go.disabled=true;
 screen("نتیجهٔ قبلی تو",lab,p("در آزمون پنج‌عاملی (Big Five) هر ویژگی‌ات چقدر بود؟"),...T.map((t,i)=>{const r=row();[["کم",1.5],["متوسط",3],["زیاد",4.5]].forEach(([n,v])=>{const b=btn(n,()=>{a[i]=v;r.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));go.disabled=Object.keys(a).length<5});r.append(b)});return glass("",el("b","",t[0]),r)}),go)};
// قطب‌نمای حال: مدل دایره‌ایِ عاطفه (Russell, 1980)
const moodName=([x,y])=>Math.hypot(x,y)<.22?"میانه و خنثی":y>=0?(x>=0?"سرزنده و پرشوق":"ملتهب و تنیده"):(x>=0?"آرام و آسوده":"خسته و دلگرفته");
const mood=(done,back)=>{const pad=el("div","pad"),dot=el("i"),name=el("h3","","روی صفحه، جای حالِ الانت را لمس کن");name.style.textAlign="center";dot.hidden=true;let m=null;
 const lab_=(t,css)=>{const s=el("span","",t);s.style.cssText=css;pad.append(s)};
 lab_("پرانرژی ↑","top:6px;left:50%;transform:translateX(-50%)");lab_("کم‌انرژی ↓","bottom:6px;left:50%;transform:translateX(-50%)");lab_("خوشایند","right:8px;top:47%");lab_("ناخوشایند","left:8px;top:47%");pad.append(dot);
 const go=btn("ثبت حال",()=>{D.m=m;record("mood",1);done()},"full on");go.disabled=true;
 const at=e=>{const r=pad.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));m=[c((e.clientX-r.left)/r.width*2-1),c(1-(e.clientY-r.top)/r.height*2)];dot.hidden=false;dot.style.left=(m[0]+1)*50+"%";dot.style.top=(1-m[1])*50+"%";name.textContent=moodName(m);go.disabled=false};
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);at(e)};pad.onpointermove=e=>{if(e.buttons)at(e)};
 screen("قطب‌نمای حال",back,pad,name,go,hint("این صفحه چه می‌کند؟","طبق مدل دایره‌ایِ عاطفه (Russell، ۱۹۸۰) هر حال را می‌توان با دو محور نشان داد: خوشایندی و انرژی. نام دقیق دادن به احساس، خودش به تنظیم آن کمک می‌کند."))};

/* ───── ورودی‌ها ───── */
const icon=(t,d,sub,f,c)=>{const b=btn("",f,c);b.innerHTML=`<svg viewBox="0 0 24 24"><path d="${d}"/></svg><span></span><small></small>`;b.querySelector("span").textContent=t;b.querySelector("small").textContent=sub;return b};
let openFal;
const hub=()=>{const g=el("div","grid");g.append(
 icon("فال حافظ","M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1v14","یک نیت، یک غزل",()=>{hide();openFal?.()}),
 icon("حدس شعر","M9 9a3 3 0 1 1 4.500 2.600c-1 .600-1.500 1.200-1.500 2.400M12 18h.01M4 4h16v16H4z","حافظه و شعر",()=>{hide();window.atlasGame?.()}));
 const t=el("button","path","",start);t.append(el("b","","🔮 شعردرمانی · رصدخانهٔ جان"),el("small","","حال و شخصیتت را بشناس و شعر و آوازِ هم‌حالت را بگیر"));
 screen("سرگرمی",null,t,g,...(D.s?[btn("تیپ من: "+type(),profile,"full")]:[]),...(Object.keys(D.lab).length||D.s?[btn("📊 گزارش حال من",report,"full")]:[]),...(D.poems?[btn("شعرهای قبلی من",results,"full")]:[]))};
window.atlasFun=f=>{openFal=f;hub()};
const path=(t,s,f)=>{const b=el("button","path","",f);b.append(el("b","",t),el("small","",s));return b};
const start=()=>screen("رصدخانهٔ جان",hub,p("چقدر وقت داری؟"),
 path("⚡ سریع · حدود یک دقیقه","قطب‌نمای حال و پنج پرسش، و بعد شعرها",()=>gate(()=>mood(()=>runStation("who",()=>pick(),()=>mood(()=>pick(),start)),start))),
 path("🧭 عمیق · کاوش کامل","هشت ایستگاه، نمودارها و گزارش کامل؛ هر وقت خواستی نیمه‌کاره بگذار",()=>gate(lab)),
 path("🕊 فقط شعر می‌خواهم","بدون آزمون؛ حالت را خودت انتخاب کن",()=>gate(()=>pick(R.map(r=>[r,0])))),
 ...(D.s?[]:[btn("قبلاً تست شخصیت داده‌ام",manual,"full")]),
 glass("hint",el("b","","🔒 حریم تو"),el("span","","پاسخ‌ها فقط در همین گوشی می‌مانند (و در فایل پشتیبانی که خودت می‌گیری). برای یافتن شعر فقط چند واژه به گنجور فرستاده می‌شود. این ابزار خودشناسی است و جای روان‌شناس یا روان‌پزشک را نمی‌گیرد.")));
let cleared=0;
const gate=next=>{if(Date.now()-cleared<36e5)return next();screen("پیش از شروع، یک پرسش مهم",start,glass("q",el("div","","در دو هفتهٔ اخیر به مردن یا آسیب زدن به خودت فکر کرده‌ای؟")),btn("بله",help,"opt"),btn("نه",()=>{cleared=Date.now();next()},"opt"))};
const helpCard=()=>{const d=glass("help",el("b","","☎️ کسی هست که گوش بدهد"));for(const[n,l]of[["123","اورژانس اجتماعی (شبانه‌روزی)"],["1480","مشاورهٔ تلفنی بهزیستی"],["115","اورژانس؛ خطر فوری"]]){const r=el("p"),a=el("a","",fa(n).replace(/٬/g,""));a.href="tel:"+n;r.append(a,el("span","",l));d.append(r)}return d};
const help=()=>screen("تنها نمان",start,p("خوشحالم که راستش را گفتی. الان حرف زدن با یک انسان از شعر و آزمون مهم‌تر است."),helpCard(),p("همین حالا به یک نفر نزدیک زنگ بزن و بگو کنارت باشد. بیرون از ایران با اورژانس محل زندگی‌ات تماس بگیر."));
const ORDER=["mood","who","phq","gad","swl","rse","ucla","big"];
const isDone=k=>k==="big"?!!D.s:!!D.lab[k];
const open_=k=>{const next=()=>{const rest=ORDER.find(x=>!isDone(x));after(k,rest)};k==="mood"?mood(next,lab):k==="big"?test(next,lab):runStation(k,next,lab)};
const nameOf=k=>k==="mood"?"قطب‌نمای حال":k==="big"?BIG.n:S[k].n;
const after=(k,next)=>{const kids=[];if(k==="mood")kids.push(glass("",p("حالِ الانت: "+moodName(D.m))));else if(k==="big")kids.push(radar());else{const g=el("div","gauges");g.append(gauge(k));g.style.gridTemplateColumns="1fr";kids.push(g)}
 screen("✓ "+nameOf(k),lab,...kids,...(next?[btn("ایستگاه بعد: "+nameOf(next),()=>open_(next),"full on")]:[]),btn("دیدن گزارش تا این‌جا",report,"full"+(next?"":" on")))};
function lab(){const n=ORDER.filter(isDone).length,bar=el("div","bar"),fill=el("i");fill.style.width=n/ORDER.length*100+"%";bar.append(fill);const g=el("div","grid");
 for(const k of ORDER){const done=isDone(k),sub=done?"✓ انجام شد"+(D.lab[k]?" · "+ago(D.lab[k].at):""):k==="mood"?"۱۰ ثانیه":k==="big"?"۴۰ پرسش":fa(S[k].q.split("|").length)+" پرسش";
  g.append(icon(nameOf(k),k==="mood"?PAD_IC:k==="big"?BIG.ic:S[k].ic,sub,()=>open_(k),done?"done":""))}
 screen("ایستگاه‌های کاوش",start,el("small","",fa(n)+" از "+fa(ORDER.length)+" ایستگاه"),bar,g,...(n?[btn("📊 گزارش من",report,"full on")]:[]),hint("چرا چند آزمون؟","یک عدد نمی‌تواند تو را توصیف کند. حال (گذرا)، نشانه‌ها (دو هفته) و شخصیت (پایدار) سه لایهٔ جدا هستند و کنار هم تصویر دقیق‌تری می‌سازند."))}

/* ───── نمودارها ───── */
const colorOf=k=>band(D.lab[k].v,S[k].bands)[2];
function gauge(k){const s=S[k],v=D.lab[k].v,b=band(v,s.bands),r=(v-s.min)/(s.max-s.min),len=Math.PI*50;
 const c=glass("",el("b","",s.n));c.append(svgBox("0 0 120 72",`<path d="M10 62a50 50 0 0 1 100 0" fill="none" stroke="#ffffff1f" stroke-width="10" stroke-linecap="round"/><path d="M10 62a50 50 0 0 1 100 0" fill="none" stroke="${b[2]}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${Math.max(.5,r*len)} ${len}"/><text x="60" y="58" text-anchor="middle" font-size="20" font-weight="700">${fa(v)}</text><text x="60" y="71" text-anchor="middle" font-size="9">از ${fa(s.max)}</text>`,s.n+": "+fa(v)+" از "+fa(s.max)),el("span","tag",b[1]));return c}
function radar(){const pt=(i,r)=>{const a=-Math.PI/2+i*Math.PI*2/5;return[160+Math.cos(a)*r,135+Math.sin(a)*r]},poly=rs=>rs.map((r,i)=>pt(i,r).map(n=>n.toFixed(1)).join(",")).join(" ");
 const grid=[1,2,3,4,5].map(l=>`<polygon points="${poly(Array(5).fill(l*18))}" fill="none" stroke="#ffffff22"/>`).join("")+T.map((t,i)=>{const[x,y]=pt(i,90),[tx,ty]=pt(i,112);return`<line x1="160" y1="135" x2="${x}" y2="${y}" stroke="#ffffff18"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="11">${t[0]}</text><text x="${tx}" y="${ty+14}" text-anchor="middle" font-size="10" opacity=".7">${fa(D.s[i],1)}</text>`}).join("");
 return glass("",svgBox("0 0 320 260",grid+`<polygon points="${poly(D.s.map(v=>v*18))}" fill="#d9b36c55" stroke="#d9b36c" stroke-width="2.500" stroke-linejoin="round"/>`,"نمودار شخصیت: "+T.map((t,i)=>t[0]+" "+fa(D.s[i],1)).join("، ")))}
function compass(){const[x,y]=D.m;return glass("",el("b","","قطب‌نمای حال: "+moodName(D.m)),svgBox("0 0 200 200",`<circle cx="100" cy="100" r="85" fill="#ffffff0a" stroke="#d9b36c55"/><path d="M15 100h170M100 15v170" stroke="#ffffff22"/><text x="100" y="12" text-anchor="middle" font-size="9">پرانرژی</text><text x="100" y="197" text-anchor="middle" font-size="9">کم‌انرژی</text><text x="162" y="95" text-anchor="middle" font-size="9">خوشایند</text><text x="40" y="95" text-anchor="middle" font-size="9">ناخوشایند</text><line x1="100" y1="100" x2="${100+x*72}" y2="${100-y*72}" stroke="#d9b36c" stroke-width="2"/><circle cx="${100+x*72}" cy="${100-y*72}" r="9" fill="#d9b36c"/>`,"حال: "+moodName(D.m)))}
// روند: هر روز یک نقطه، همه روی مقیاس ۰ تا ۱۰۰
const snapshot=()=>{const k=["who","phq","gad"].filter(x=>D.lab[x]&&Date.now()-D.lab[x].at<864e5);if(!k.length)return;const day=new Date().toDateString();D.h||=[];let h=D.h.at(-1);if(!h||h.day!==day){h={day,at:Date.now()};D.h.push(h);D.h=D.h.slice(-60)}for(const x of k)h[x]=Math.round(D.lab[x].v/S[x].max*100);save()};
function trend(){const h=(D.h||[]).slice(-12);if(h.length<2)return glass("hint",el("b","","📈 روند"),el("span","","چند روز دیگر دوباره آزمون بده تا نمودار تغییر حالت را ببینی."));
 const X=i=>300-i*(280/(h.length-1)),Y=v=>110-v;
 const line=(k,c)=>{const pts=h.map((d,i)=>d[k]==null?null:[X(i),Y(d[k])]).filter(Boolean);return`<polyline points="${pts.join(" ")}" fill="none" stroke="${c}" stroke-width="2.500"/>`+pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join("")};
 const c=glass("",el("b","","📈 روند تو (درصد از سقف هر مقیاس)"),svgBox("0 0 320 120",`<path d="M20 10h280M20 60h280M20 110h280" stroke="#ffffff1c"/>${line("who","#6fcf97")}${line("phq","#f29a5b")}${line("gad","#8fb4ff")}`,"نمودار روند"));
 c.append(el("small","","🟢 بهزیستی (بالاتر بهتر) · 🟠 خلق · 🔵 اضطراب (پایین‌تر بهتر) · جدیدترین سمت چپ"));return c}

/* ───── گزارش ───── */
const v_=k=>D.lab[k]?.v;
const alarm=()=>v_("phq")>=15||v_("gad")>=15||v_("who")<=28;
const needs=()=>{const n=[];if(v_("gad")>=10||D.s?.[3]>=3.8||(D.m&&D.m[0]<-.2&&D.m[1]>.2))n.push("نگرانی");if(v_("ucla")>=6)n.push("تنهایی");if(v_("rse")<=14)n.push("سرزنش خود");if(v_("phq")>=10)n.push("بی‌انگیزگی","کم‌امیدی");if(v_("who")<=50||(D.m&&D.m[0]<-.2&&D.m[1]<-.2))n.push("کم‌امیدی");if(v_("swl")<=19)n.push("بی‌معنایی");return[...new Set(n)].slice(0,3)};
const story=()=>{const s=[];
 if(D.m)s.push("در این لحظه خودت را «"+moodName(D.m)+"» می‌بینی.");
 const w=v_("who");if(w!=null)s.push(w>72?"ذخیرهٔ حالِ خوشت در دو هفتهٔ اخیر خوب بوده است.":w>50?"حالِ خوشت در دو هفتهٔ اخیر متوسط بوده؛ نه خالی، نه پر.":w>28?"نشاط و انرژی‌ات در دو هفتهٔ اخیر پایین بوده و سزاوار رسیدگی است.":"دو هفتهٔ سختی گذرانده‌ای و حالِ خوشت بسیار کم شده است.");
 const a=v_("phq"),g=v_("gad");
 if(a!=null&&g!=null&&a<5&&g<5)s.push("نشانهٔ برجسته‌ای از افسردگی یا اضطراب دیده نمی‌شود.");else{if(a>=10)s.push("نشانه‌های خلقِ پایین در حدی است که گفت‌وگو با یک روان‌شناس را توصیه می‌کنیم.");else if(a>=5)s.push("کمی دلمردگی یا خستگی در پاسخ‌هایت هست.");if(g>=10)s.push("اضطراب پررنگ است و ارزش پیگیریِ تخصصی دارد.");else if(g>=5)s.push("اندکی تنش و نگرانی هم همراهت است.")}
 if(v_("rse")<=14)s.push("با خودت سخت‌گیرتر از آنی که سزاوارش هستی.");else if(v_("rse")>25)s.push("رابطه‌ات با خودت تکیه‌گاه محکمی است.");
 if(v_("ucla")>=6)s.push("جای خالیِ پیوندی نزدیک را حس می‌کنی.");
 if(v_("swl")>=26)s.push("روی‌هم‌رفته از مسیر زندگی‌ات راضی هستی.");else if(v_("swl")<=14)s.push("میان زندگیِ اکنون و زندگیِ دلخواهت فاصله می‌بینی.");
 if(D.s)s.push("سرشتِ غالبت «"+type()+"» است.");
 return s.length?s.join(" "):"هنوز آزمونی انجام نداده‌ای."};
const tips=()=>{const t=[];
 if(v_("phq")>=5||v_("who")<=50)t.push(["🚶 فعال‌سازی رفتاری","منتظر حوصله نمان؛ امروز یک کار کوچکِ خوشایند یا مفید را ده دقیقه انجام بده. حال معمولاً پس از حرکت می‌آید."]);
 if(v_("gad")>=5)t.push(["📝 وقتِ نگرانی","هر روز ۱۵ دقیقهٔ مشخص نگرانی‌ها را بنویس؛ بیرون از آن، به خودت بگو «نوبتش می‌رسد»."]);
 if(v_("ucla")>=6)t.push(["🤝 یک تماس","امروز به یک آشنا پیام بده یا زنگ بزن؛ حتی کوتاه."]);
 if(v_("rse")<=14)t.push(["💛 مهربانی با خود","همان جمله‌ای را به خودت بگو که در همین وضع به دوستت می‌گفتی."]);
 if(v_("swl")<=19)t.push(["🧭 یک ارزش","بنویس چه چیزی برایت واقعاً مهم است و این هفته یک قدم کوچک به سویش بردار."]);
 if(D.s)for(const[x,v]of strong().slice(0,2))t.push(["✨ "+(v>=3?x[1]:x[2]),v>=3?x[3]:x[4]]);
 t.push(["🌙 پایه‌ها","خواب منظم، نور صبح و کمی پیاده‌روی، پایهٔ هر حالِ بهتری است."]);return t};
const breath=()=>{const c=el("div","breath","آماده"),say=btn("▶ یک دقیقه تنفس آرام",async()=>{say.disabled=true;for(let i=0;i<6&&c.isConnected;i++){c.textContent="دم…";c.style.transform="scale(1)";await new Promise(r=>setTimeout(r,4000));c.textContent="بازدم…";c.style.transitionDuration="6s";c.style.transform="scale(.7)";await new Promise(r=>setTimeout(r,6000));c.style.transitionDuration="4s"}c.textContent="آفرین";say.disabled=false},"full");return glass("",el("b","","🫧 نفس بکش"),c,say,el("small","","بازدمِ طولانی‌تر از دم، به آرام شدنِ بدن کمک می‌کند."))};
function report(){snapshot();const kids=[glass("",el("b","","🪞 اوضاع تو"),p(story()))];
 if(alarm())kids.push(glass("help",p("بعضی نمره‌ها نشان می‌دهد بار سنگینی روی دوشت است. این تشخیص نیست، اما لطفاً با یک روان‌شناس یا روان‌پزشک صحبت کن.")),helpCard());
 const keys=Object.keys(S).filter(k=>D.lab[k]);if(keys.length){const g=el("div","gauges");for(const k of keys)g.append(gauge(k));kids.push(el("h3","","سنجه‌های حال"),g)}
 if(D.m)kids.push(compass());
 if(D.s){kids.push(el("h3","","نقشهٔ شخصیت"),radar(),btn("تیپ تو: "+type()+" · جزئیات",profile,"full"))}
 if(keys.length)kids.push(trend());
 kids.push(el("h3","","نسخهٔ امروز"),...tips().map(([t,x])=>glass("",el("b","",t),p(x))),breath(),
  btn("📜 شعر و آوازِ هم‌حال من",()=>gate(()=>pick()),"full on"),btn("🧭 ادامهٔ آزمون‌ها",()=>gate(lab),"full"),
  hint("این گزارش چگونه ساخته شد؟","نمره‌ها با روش استاندارد هر مقیاس حساب شده و مرزها همان دسته‌بندی‌های رایج‌اند. متن‌ها قاعده‌محورند. برگردان فارسیِ پرسش‌ها آزاد است و هنجاریابی نشده؛ پس نتیجه را راهنما بدان، نه حکم."),
  btn("🗑 پاک کردن نتایج آزمون‌ها",()=>{if(!confirm("همهٔ نمره‌ها و روند پاک شود؟ (شعرها می‌مانند)"))return;D.lab={};delete D.s;delete D.src;delete D.m;delete D.h;delete D.tmp;delete D.big;delete D.a;save();start()},"full"));
 screen("گزارش حال و جان",hub,...kids)}
function profile(){if(!D.s)return start();
 screen("تیپ تو: "+type(),report,radar(),...T.map((t,i)=>{const d=glass("",el("b","",t[0]+" · "+fa(D.s[i],1)+" از ۵")),bar=el("div","bar"),f=el("i");f.style.width=(D.s[i]-1)/4*100+"%";bar.append(f);d.append(bar,el("small","",WHY5[i]));return d}),
  p("دو ویژگی‌ای که بیشترین فاصله را از میانه دارند نام تیپ را ساخته‌اند. منبع: "+D.src),el("h3","","توصیه‌ها"),...strong().slice(0,3).map(([t,v])=>p("• "+(v>=3?t[3]:t[4]))),
  btn("شعرهای هم‌حال من",()=>gate(()=>pick()),"full on"),btn("آزمون دوباره",()=>{delete D.big;test(profile,profile)},"full"))}

/* ───── شعر ───── */
// حال: [نام، پرسش، واژه‌ها، وزن شخصیت]
const R=[
["نگرانی","ذهنم درگیر اتفاق‌های بدِ احتمالی است.","توکل|آرام|غم مخور",s=>s[3]],
["تنهایی","کسی را ندارم که مرا بفهمد.","همدم|یار|آشنا",s=>6-s[0]],
["سرزنش خود","خودم را سخت سرزنش می‌کنم.","عفو|رحمت|بخشش",s=>(s[3]+s[2])/2],
["بی‌انگیزگی","توان شروع کارها را ندارم.","همت|کوشش|برخیز",s=>6-s[2]],
["فرسودگی","آن‌قدر به فکر دیگرانم که خسته شده‌ام.","آسایش|فراغت|خلوت",s=>s[1]],
["دلخوری","از اطرافیانم رنجیده یا خشمگینم.","مدارا|صلح|مروت",s=>6-s[1]],
["بی‌معنایی","نمی‌دانم این همه تلاش برای چیست.","معنی|مقصود|دریاب",s=>s[4]],
["دلتنگی","دلتنگ کسی یا چیزی ازدست‌رفته‌ام.","صبر|وصال|بازآید",()=>3.5],
["کم‌امیدی","روشنی کمی پیش رو می‌بینم.","امید|بهار|صبح",()=>3]];
const pick=list=>{if(!list){const s=D.s||[3,3,3,3,3];list=[...R].sort((x,y)=>y[3](s)-x[3](s)).map(r=>[r,0])}
 const sug=needs(),sel=R.filter(r=>sug.includes(r[0])),go=btn("شعرها را بیاور",()=>fetchPoems(sel),"full on");go.disabled=!sel.length;
 screen("کدام به حالت نزدیک‌تر است؟",start,p(sel.length?"بر پایهٔ پاسخ‌هایت این‌ها روشن شده‌اند؛ می‌توانی عوض کنی (تا سه مورد).":"تا سه مورد، به ترتیب اهمیت انتخاب کن."),
  ...list.map(([r])=>{const b=btn("",()=>{const i=sel.indexOf(r);i>=0?sel.splice(i,1):sel.length<3&&sel.push(r);b.classList.toggle("on",sel.includes(r));go.disabled=!sel.length},"opt"+(sel.includes(r)?" on":""));b.append(el("b","",r[0]),el("br"),el("small","",r[1]));return b}),go,
  ...(D.lab.who||D.m?[btn("📊 گزارش من",report,"full")]:[]))};
const norm=s=>String(s).replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/[\u064B-\u065F]/g,"");
const HOPE=["امید","بهار","صبح","شادی","مژده","غم مخور","نور","آرام","مهر","لطف"],DARK=["مرگ","گور","کفن","خون","زهر","هلاک","ماتم","بکش","تابوت","خنجر"];
// امتیاز هم‌حالی: واژه‌های همان حال، به‌اضافهٔ امید؛ منهای تیرگی
const score=(text,terms)=>{const t=norm(text);return terms.filter(w=>t.includes(w)).length*3+HOPE.filter(w=>t.includes(w)).length-DARK.filter(w=>t.includes(w)).length*4};
// اول محیط کامل اپ (با کتاب روی گوشی، یا دانلود یک‌بارهٔ آن)؛ پنجرهٔ ساده فقط اگر نشد
async function openFull(x){const name=x.t.split(" » ")[0];let have=false;
 try{const L=window.atlasLib;have=(await L.metas()).some(m=>L.key(m.name)===L.key(name))}catch{}
 if(!have&&!navigator.onLine)return fullPoem(x);
 const note=have?null:document.createElement("div");
 if(note){note.textContent="در حال آماده کردن کتاب "+name+" (فقط بار اول)…";note.style.cssText="position:fixed;bottom:90px;inset-inline:16px;z-index:20030;padding:10px;border-radius:12px;background:#1f3a31;color:#fff;text-align:center";document.body.append(note)}
 try{hide(true);await window.atlasOpenPoet({name},x.u)}catch{show();fullPoem(x)}finally{note?.remove()}}
// متن کامل را مستقیم از گنجور می‌گیرد؛ نیازی به دانلود کتاب شاعر نیست
async function fullPoem(x){const o=document.createElement("div"),c=document.createElement("div"),h=document.createElement("b"),body=document.createElement("div"),row=document.createElement("div");
 const b=(t,f)=>{const e=document.createElement("button");e.type="button";e.textContent=t;e.onclick=f;e.style.cssText="flex:1;min-height:44px;border-radius:12px;border:1px solid var(--gold,#b08d57);background:none;color:inherit;font:inherit";return e};
 o.dir="rtl";o.style.cssText="position:fixed;inset:0;z-index:20020;display:grid;place-items:center;padding:14px;background:#0009";
 c.style.cssText="box-sizing:border-box;width:min(100%,520px);max-height:86vh;overflow:auto;padding:16px;border-radius:20px;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);font:17px/2.2 Vazirmatn,serif;text-align:center";
 body.className="ax-fullpoem";body.style.whiteSpace="pre-line";row.style.cssText="display:flex;gap:8px;margin-top:12px";h.textContent=x.t;
 const load=async()=>{body.textContent="در حال دریافت شعر…";try{const r=await fetch("https://api.ganjoor.net/api/ganjoor/poem?url="+encodeURIComponent(x.u),{signal:AbortSignal.timeout(15000)});if(!r.ok)throw 0;const d=await r.json();if(!d.plainText)throw 0;body.textContent=d.plainText}catch{body.textContent="دریافت متن ممکن نشد. اینترنت را بررسی کنید و «دوباره» را بزنید.\n\n"+x.v}};
 row.append(b("بستن",()=>o.remove()),b("دوباره",load));c.append(h,body,row);o.append(c);document.body.append(o);await load()}
async function fetchPoems(sel){
 screen("در جست‌وجوی شعرهای هم‌حال…",start,glass("hint",el("b","","🔎 چگونه انتخاب می‌شود؟"),el("span","","برای هر حال چند کلیدواژه در حافظ، سعدی و مولانا جست‌وجو می‌شود؛ بیت‌های امیدبخش‌تر بالا می‌آیند و بیت‌های تیره کنار می‌روند.")));
 const me=box.firstChild;
 const lists=await Promise.all(sel.map(async r=>{const all=r[2].split("|"),terms=all.slice(0,3),got=await Promise.all(terms.flatMap(term=>[2,7,5].map(async id=>{try{const res=await fetch(`https://api.ganjoor.net/api/ganjoor/poems/search?pageNumber=1&pageSize=8&poetId=${id}&term=${encodeURIComponent(term)}`,{signal:AbortSignal.timeout(7000)});return(await res.json()).map(x=>{const l=x.plainText.split(/\r?\n/).filter(Boolean);let i=Math.max(0,l.findIndex(v=>v.includes(term)));i-=i%2;const v=l.slice(i,i+2).join("\n");return{m:r[0],u:x.fullUrl,t:x.fullTitle,v,q:score(v,terms)}})}catch{return[]}})));
  return[...Array(8).keys()].flatMap(i=>got.map(g=>g[i]).filter(Boolean)).filter(x=>x.q>=0).sort((a,b)=>b.q-a.q)}));
 if(box.firstChild!==me||box.hidden)return;
 // به ترتیب اولویت: حال اول دو سهم، بقیه یک سهم
 const out=[],seen=new Set(),take=l=>{let x;while((x=l.shift())){if(!seen.has(x.u)){seen.add(x.u);out.push(x);return}}};
 while(out.length<45&&lists.some(l=>l.length))lists.forEach((l,i)=>{take(l);if(!i)take(l)});
 if(!out.length)return screen("شعری دریافت نشد",start,p("اینترنت را بررسی کن."),btn("دوباره",()=>fetchPoems(sel),"full on"));
 D.poems=out;D.n=5;D.need=sel.map(r=>r[0]);save();results()}
// آوازهای شجریان که متنشان با حال تو می‌خواند
async function songs(into){const terms=R.filter(r=>D.need?.includes(r[0])).flatMap(r=>r[2].split("|"));if(!terms.length)return;
 try{const data=await(await fetch("shajarian.json?v=3")).json(),hit=[];
  for(const a of data)for(const t of a.tracks){let best=null;for(const l of t.lines){const s=l.join("  /  "),q=score(s,terms);if(q>=3&&(!best||q>best.q))best={q,s,a,t}}if(best)hit.push(best)}
  hit.sort((x,y)=>y.q-x.q);if(!hit.length||!into.isConnected)return;
  into.append(el("h3","","🎼 آوازهای هم‌حال از استاد"));
  for(const h of hit.slice(0,4)){const d=glass("",el("b","",h.t.title),el("small",""," · "+h.a.name),el("div","th-v",h.s));d.append(btn("🎧 باز کردن این قطعه",()=>window.atlasShajarian(null,()=>{},[],null,{album:h.a.name,track:h.t.title,match:x=>x===h.s.replace("  /  "," ")}),"full"));into.append(d)}}catch{}}
function results(){if(!D.poems)return start();const music=el("div");
 const cards=D.poems.slice(0,D.n).map((x,i)=>{const s=glass(""),mark=el("span"),lines=x.v.split("\n");if(x.read)s.style.opacity=".65";
  s.append(el("span","tag",fa(i+1)+" · "+x.m+(x.read?" ✓ خوانده‌شده":"")),el("div","th-v",x.v),el("small","",x.t));
  s.append(row(btn("متن کامل",async()=>{x.read=1;save();openFull(x)}),btn("حدس شعر",()=>window.atlasGamePoem?.(x.t,lines))));
  const more=el("details");more.append(el("summary","","🎧 پسند، خوانش، موسیقی و همرسانی"));
  more.ontoggle=()=>{if(!more.open||more.dataset.done)return;more.dataset.done=1;
   const f=window.atlasFav?.tools({title:x.t,text:x.v});if(f){[...f.querySelectorAll("button")].find(b=>b.textContent==="حدس شعر")?.remove();more.append(f)}
   const t=window.atlasPoemTools?.(x.u,x.t,lines);if(t)more.append(t)};
  s.append(more,mark);
  s.addEventListener("click",e=>{if(e.target.closest(".gm-link")&&e.target.closest(".gm-link").textContent.includes("آثار"))hide(true)},true);
  setTimeout(()=>window.atlasMusicFor?.(x.u,mark,{text:x.v}));return s});
 screen("شعرهای تو",start,...(D.need?[p("هم‌حال با: "+D.need.join("، "))]:[]),...cards,...(D.n<D.poems.length?[btn("شعرهای بیشتر",()=>{const y=box.scrollTop;D.n+=5;save();results();box.scrollTop=y},"full on")]:[]),music,
  btn("📊 گزارش حال من",report,"full"),btn("حالم عوض شده",start,"full"));
 songs(music)}
const back=window.atlasBack;window.atlasBack=()=>box.hidden?!!back?.():(up?up():hide(),true);
},0));

// آماده‌سازی آفلاین: فقط برای کاربری که هیچ کتابی روی گوشی ندارد
addEventListener("load",()=>setTimeout(async()=>{try{
 const L=window.atlasLib;if(!L||!navigator.onLine||localStorage.getItem("atlas_prep_later")||(await L.metas()).length)return;
 const o=document.createElement("div"),c=document.createElement("div"),t=document.createElement("p");
 o.dir="rtl";o.style.cssText="position:fixed;inset:0;z-index:20000;display:grid;place-items:center;padding:16px;background:#0009";
 c.style.cssText="display:grid;gap:10px;width:min(100%,420px);padding:18px;border-radius:20px;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);font:16px/2 Vazirmatn,sans-serif;text-align:center";
 t.textContent="📥 برای استفاده بدون اینترنت، کتاب‌های حافظ، سعدی و مولانا را یک بار دانلود کنید.";
 const b=(x,f)=>{const e=document.createElement("button");e.type="button";e.textContent=x;e.onclick=f;e.style.cssText="min-height:46px;border-radius:12px;border:1px solid var(--gold,#b08d57);background:none;color:inherit;font:inherit";return e};
 const later=()=>{localStorage.setItem("atlas_prep_later","1");o.remove()},close=b("بعداً",later);
 const go=b("دانلود",async()=>{go.disabled=true;try{const cat=await L.catalog();let n=0;
   for(const name of["حافظ","سعدی","مولانا"]){t.textContent="در حال دانلود "+name+"…";const item=cat.find(y=>L.key(y.name)===L.key(name));
     if(!item)continue;if(!(await L.metas()).some(m=>L.key(m.name)===L.key(name)))await L.grab(item);n++}
   if(n<3)throw 0;t.textContent="✅ آماده شد. حالا شعرها بدون اینترنت هم در دسترس‌اند.";go.remove();close.textContent="بستن";close.onclick=()=>o.remove()}
  catch{t.textContent="دانلود کامل نشد. اینترنت را بررسی کنید و دوباره بزنید.";go.disabled=false}});
 c.append(t,go,close);o.append(c);document.body.append(o)}catch{}},2500));
