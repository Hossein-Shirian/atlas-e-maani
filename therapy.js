// سرگرمی و شعردرمانی — داده فقط در همین گوشی (atlas_therapy) و پشتیبان کاربر
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;return e};
document.head.append(el("style","",`#th{position:fixed;inset:0;z-index:999;overflow:auto;background:Canvas;color:CanvasText;color-scheme:light dark;direction:rtl;line-height:2;padding:calc(12px + env(safe-area-inset-top)) 16px 60px}#th>div{max-width:560px;margin:auto}#th button{font:inherit;cursor:pointer;border:1px solid var(--gold,#a8812f);border-radius:14px;background:none;color:inherit;padding:5px 14px;margin:3px}#th button.on{background:var(--gold,#a8812f);color:#fff}#th button:disabled{opacity:.4}#th section{margin:12px 0;padding-bottom:10px;border-bottom:1px solid #8884}.th-v{white-space:pre-line;text-align:center;font-size:1.15em}.th-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}#th .th-two button{aspect-ratio:1;border-radius:24px;background:linear-gradient(160deg,#a8812f1f,transparent 70%);box-shadow:0 6px 18px #0000001a;border-color:#a8812f55;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}.th-two svg{width:64px;height:64px;padding:15px;box-sizing:border-box;border-radius:50%;background:#a8812f26;fill:none;stroke:var(--gold,#a8812f);stroke-width:1.4;stroke-linecap:round}#thBack{position:fixed;bottom:70px;left:12px;z-index:998;padding:10px 16px;border-radius:30px;border:0;background:var(--gold,#a8812f);color:#fff;font:inherit}`));
const KEY="atlas_therapy";
let D={};try{D=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
const box=el("div");box.id="th";const fab=el("button","","↩ شعردرمانی",()=>{show();results()});fab.id="thBack";
box.hidden=fab.hidden=true;box.style.display="none";document.body.append(box,fab);
const show=()=>{box.style.display="";box.hidden=false;fab.hidden=true};
const hide=back=>{box.style.display="none";box.hidden=true;fab.hidden=!back};
const p=t=>el("p","",t),btn=(t,f,c)=>el("button",c||"",t,f);
const STEPS=[["شخصیت",()=>intro()],["توصیه",()=>profile()],["حال امروز",()=>safety()],["شعرها",()=>results()]];
const screen=(step,title,...kids)=>{show();const w=el("div");w.append(btn("✕ بستن",()=>hide()));
 if(step>=0){const n=el("nav");STEPS.forEach(([t,f],i)=>{const b=btn((i+1)+". "+t,f,i===step?"on":"");b.disabled=(i===1&&!D.s)||(i===3&&!D.poems);n.append(b)});w.append(n)}
 w.append(el("h2","",title),...kids);box.replaceChildren(w);box.scrollTop=0};
const icon=(t,d,f)=>{const b=btn("",f);b.innerHTML=`<svg viewBox="0 0 24 24"><path d="${d}"/></svg><span>${t}</span>`;return b};
let openFal;
const hub=()=>{const g=el("div","th-two");g.append(
 icon("فال حافظ","M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1v14",()=>{hide();openFal?.()}),
 icon("شعردرمانی","M12 20c-5-3.5-9-6.5-9-11a4.5 4.5 0 0 1 9-1.5A4.5 4.5 0 0 1 21 9c0 4.500-4 7.500-9 11zM12 17v-6M12 13l3-2",()=>D.s?safety():intro()));
 g.append(icon("حدس شعر","M9 9a3 3 0 1 1 4.500 2.600c-1 .600-1.500 1.200-1.500 2.400M12 18h.01M4 4h16v16H4z",()=>{hide();window.atlasGame?.()}));
 screen(-1,"سرگرمی",g,...(D.s?[btn("تیپ من: "+type(),profile)]:[]),...(D.poems?[btn("شعرهای قبلی من",results)]:[]))};
window.atlasFun=f=>{openFal=f;hub()};
// [نام، قطب بالا، قطب پایین، توصیهٔ بالا، توصیهٔ پایین، گویه‌ها: ۴ مثبت و ۴ معکوس]
const T=[
["برون‌گرایی","پرشور","درون‌نگر","انرژی‌ات از جمع است؛ زمانی هم برای خلوت کنار بگذار.","خلوت حق توست؛ اما یک رابطهٔ نزدیک را زنده نگه دار.","مجلس را گرم می‌کنم|در جمع راحتم|سر صحبت را باز می‌کنم|با آدم‌های زیادی حرف می‌زنم|کم حرف می‌زنم|در پس‌زمینه می‌مانم|دوست ندارم جلب توجه کنم|کنار غریبه‌ها ساکتم"],
["سازگاری","همدل","صریح","پیش از «بله» گفتن، مکث کن و حال خودت را هم ببین.","پیش از داوری، یک بار از نگاه طرف مقابل ببین.","به آدم‌ها علاقه دارم|با احساس دیگران همدلی می‌کنم|دلی نرم دارم|برای دیگران وقت می‌گذارم|چندان به دیگران علاقه ندارم|به مردم طعنه می‌زنم|مشکلات دیگران برایم مهم نیست|کمتر نگران حال دیگرانم"],
["وظیفه‌شناسی","منظم","رها","خوب بودن کافی است؛ لازم نیست بی‌نقص باشی.","کار بزرگ را به یک قدمِ ده‌دقیقه‌ای بشکن.","همیشه آماده‌ام|به جزئیات دقت می‌کنم|کارها را فوری انجام می‌دهم|طبق برنامه پیش می‌روم|وسایلم را پخش می‌کنم|کارها را آشفته می‌کنم|وسایل را سر جایشان نمی‌گذارم|از زیر وظیفه درمی‌روم"],
["حساسیت هیجانی","حساس","آرام","نگرانی را بنویس و وقت مشخصی برایش بگذار؛ خواب و حرکت را جدی بگیر.","آرامشت سرمایه است؛ احساسات را نادیده نگیر.","زود تحت فشار قرار می‌گیرم|زیاد نگران می‌شوم|خلقم زود عوض می‌شود|زود دلخور می‌شوم|بیشتر وقت‌ها آرامم|کمتر غمگین می‌شوم|سخت آشفته می‌شوم|با فشار خوب کنار می‌آیم"],
["گشودگی","کاوشگر","عمل‌گرا","ایده‌ها را به یک تجربهٔ کوچک واقعی تبدیل کن.","گاهی یک تجربهٔ تازه و کوچک را امتحان کن.","تخیل قوی دارم|ایده‌های زیادی به ذهنم می‌رسد|درباره‌ٔ مسائل تأمل می‌کنم|زود مطلب را می‌فهمم|درک مفاهیم انتزاعی برایم سخت است|به ایده‌های انتزاعی علاقه ندارم|تخیل خوبی ندارم|از بحث‌های پیچیده دوری می‌کنم"]];
const strong=()=>T.map((t,i)=>[t,D.s[i]]).sort((a,b)=>Math.abs(b[1]-3)-Math.abs(a[1]-3));
function type(){return strong().slice(0,2).map(([t,v])=>v>=3?t[1]:t[2]).join(" و ")}
const intro=()=>screen(0,"حوصله داری؟",p("آزمون شخصیت ۴۰ پرسش دارد (حدود ۵ تا ۱۵ دقیقه) و فقط یک بار لازم است."),btn("بله، تیپم را پیدا کن",()=>test(0),"on"),btn("نه، زود برسیم به شعر",()=>safety(true)),btn("قبلاً تست داده‌ام",manual));
const rows=(qs,opts,a,key,after)=>qs.map((q,i)=>{const s=el("section");s.append(p(q));opts.forEach(([t,v])=>{const k=key(i),b=btn(t,()=>{a[k]=v;s.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));after()},a[k]===v?"on":"");s.append(b)});return s});
const L=[["۱",1],["۲",2],["۳",3],["۴",4],["۵",5]];
const test=n=>{const a=D.a=D.a||{},items=T.map(t=>t[5].split("|"));const ids=[...Array(10).keys()].map(i=>n*10+i);
 const next=btn(n<3?"صفحهٔ بعد":"دیدن نتیجه",()=>{if(n<3)return test(n+1);D.s=T.map((t,i)=>[...Array(8).keys()].reduce((s,j)=>s+(j<4?a[j*5+i]:6-a[j*5+i]),0)/8);D.src="آزمون";delete D.a;save();profile()},"on");
 const check=()=>{next.disabled=!ids.every(k=>a[k]);save()};check();
 screen(0,"پرسش‌ها "+(n+1)+" از ۴",p("۱ یعنی اصلاً درست نیست، ۵ یعنی کاملاً درست است."),...rows(ids.map(k=>items[k%5][Math.floor(k/5)]),L,a,i=>ids[i],check),next)};
const manual=()=>{const a={},go=btn("ثبت",()=>{D.s=T.map((t,i)=>a[i]);D.src="ورود دستی";save();profile()},"on");go.disabled=true;
 screen(0,"نتیجهٔ قبلی تو",p("در آزمون پنج‌عاملی (Big Five) هر ویژگی‌ات چقدر بود؟"),...rows(T.map(t=>t[0]),[["کم",1.5],["متوسط",3],["زیاد",4.5]],a,i=>i,()=>go.disabled=Object.keys(a).length<5),go)};
const profile=()=>{if(!D.s)return intro();const why=el("details");why.append(el("summary","","چرا این تیپ؟"),...T.map((t,i)=>p(`${t[0]}: ${D.s[i].toFixed(1)} از ۵`)),p("دو ویژگی‌ای که بیشترین فاصله را از میانه دارند نام تیپ را ساخته‌اند. منبع: "+D.src),p("این پرسش‌نامه نسخهٔ خودارزیابیِ اطلس معانی است؛ ابزار تشخیص یا آزمون استانداردِ اعتبارسنجی‌شده محسوب نمی‌شود."));
 screen(1,"تیپ تو: "+type(),why,el("h3","","توصیه‌ها"),...strong().slice(0,3).map(([t,v])=>p("• "+(v>=3?t[3]:t[4]))),btn("ادامه: حال امروزم",safety,"on"),btn("آزمون دوباره",()=>{delete D.a;intro()}))};
// رنج: [نام، پرسش، واژه‌ها، وزن شخصیت]
const R=[
["نگرانی","ذهنم درگیر اتفاق‌های بدِ احتمالی است.","توکل|آرام|غم مخور",s=>s[3]],
["تنهایی","کسی را ندارم که مرا بفهمد.","همدم|یار|آشنا",s=>6-s[0]],
["سرزنش خود","خودم را سخت سرزنش می‌کنم.","عفو|رحمت|بخشش",s=>(s[3]+s[2])/2],
["بی‌انگیزگی","توان شروع کارها را ندارم.","همت|کوشش|برخیز",s=>6-s[2]],
["فرسودگی","آن‌قدر به فکر دیگرانم که خسته شده‌ام.","آسایش|فراغت|خلوت",s=>s[1]],
["دلخوری","از اطرافیانم رنجیده یا خشمگینم.","مدارا|صلح|مروت",s=>6-s[1]],
["بی‌معنایی","نمی‌دانم این همه تلاش برای چیست.","معنی|مقصود|دریاب",s=>s[4]],
["دلتنگی","دلتنگ کسی یا چیزی ازدست‌رفته‌ام.","صبر|وصال|بازآید",()=>3.5]];
const safety=quick=>screen(2,"یک پرسش مهم",p("در دو هفتهٔ اخیر به مردن یا آسیب زدن به خودت فکر کرده‌ای؟"),btn("بله",help),btn("نه",()=>quick===true?pick(R.map(r=>[r,0])):ask()));
const help=()=>screen(2,"تنها نمان",p("خوشحالم که راستش را گفتی. الان حرف زدن با یک انسان از شعر مهم‌تر است."),p("اورژانس اجتماعی ۱۲۳، مشاورهٔ بهزیستی ۱۴۸۰، خطر فوری ۱۱۵. بیرون از ایران با اورژانس محل زندگی‌ات تماس بگیر."),p("همین حالا به یک نفر نزدیک زنگ بزن و بگو کنارت باشد."));
const ask=()=>{const s=D.s||[3,3,3,3,3],top=[...R].sort((x,y)=>y[3](s)-x[3](s)).slice(0,6),a={},go=btn("ادامه",()=>pick(top.map((r,i)=>[r,a[i]]).sort((x,y)=>y[1]-x[1])),"on");go.disabled=true;
 screen(2,"این روزها…",...rows(top.map(r=>r[1]),[["هیچ",1],["گاهی",2],["زیاد",3],["همیشه",4]],a,i=>i,()=>go.disabled=Object.keys(a).length<top.length),go)};
const pick=list=>{const sel=[],go=btn("ادامه",()=>goalScreen(sel),"on");go.disabled=true;
 screen(2,"کدام به حالت نزدیک‌تر است؟",p("تا سه مورد؛ به ترتیب اهمیت انتخاب کن."),...list.map(([r])=>{const b=btn(r[0],()=>{const i=sel.indexOf(r);i>=0?sel.splice(i,1):sel.length<3&&sel.push(r);b.classList.toggle("on",sel.includes(r));go.disabled=!sel.length});return b}),el("div"),go)};
const goalScreen=sel=>{let goal=D.goal||"آرامش";const opts=[["آرامش","آرام‌تر و سبک‌تر شوم"],["امید","امید و انگیزه بگیرم"],["پذیرش","احساسم را بهتر بفهمم و بپذیرم"],["تأمل","فقط عمیق‌تر فکر کنم"]];
 const choices=opts.map(([v,t])=>btn(t,()=>{goal=v;choices.forEach((b,i)=>b.classList.toggle("on",opts[i][0]===goal))},goal===v?"on":""));
 screen(2,"از شعر چه می‌خواهی؟",p("حالت فعلی‌ات مهم است؛ اما دوست داری پس از خواندن شعر چه حسی پیدا کنی؟"),...choices,btn("جست‌وجوی شعر",()=>fetchPoems(sel,goal),"on"))};
async function fetchPoems(sel,goal=D.goal||"آرامش"){
 D.goal=goal;D.selected=sel.map(r=>r[0]);save();
 screen(3,"در جست‌وجوی شعرها…");
 const lists=await Promise.all(sel.map(async r=>{const got=await Promise.all(r[2].split("|").flatMap(term=>[2,7,5].map(async id=>{try{const res=await fetch(`https://api.ganjoor.net/api/ganjoor/poems/search?pageNumber=1&pageSize=8&poetId=${id}&term=${encodeURIComponent(term)}`);return(await res.json()).map(x=>{const l=x.plainText.split(/\r?\n/).filter(Boolean);let i=Math.max(0,l.findIndex(v=>v.includes(term)));i-=i%2;return{m:r[0],u:x.fullUrl,t:x.fullTitle,v:l.slice(i,i+2).join("\n")}})}catch{return[]}})));
  return[...Array(8).keys()].flatMap(i=>got.map(g=>g[i]).filter(Boolean))}));
 // به ترتیب اولویت: حال اول دو سهم، بقیه یک سهم
 const out=[],seen=new Set(),take=l=>{let x;while((x=l.shift())){if(!seen.has(x.u)){seen.add(x.u);out.push(x);return}}};
 while(out.length<45&&lists.some(l=>l.length))lists.forEach((l,i)=>{take(l);if(!i)take(l)});
 if(!out.length)return screen(3,"شعری دریافت نشد",p("اینترنت را بررسی کن."),btn("دوباره",()=>fetchPoems(sel),"on"));
 D.poems=out;D.n=10;save();results()}
function results(){if(!D.poems)return safety();
 const cards=D.poems.slice(0,D.n).map((x,i)=>{const s=el("section"),mark=el("span");if(x.read)s.style.opacity=".6";
  s.append(el("small","",`${i+1}. ${x.m}${x.read?" ✓ خوانده‌شده":""}`),el("div","th-v",x.v),p(x.t),btn("متن کامل",async()=>{x.read=1;save();hide(true);try{await window.atlasOpenPoet({name:x.t.split(" » ")[0]},x.u)}catch{show();alert("باز کردن شعر ممکن نشد.")}}),btn("حدس شعر",()=>window.atlasGamePoem?.(x.t,x.v.split("\n"))),mark);
  s.addEventListener("click",e=>{if(e.target.closest(".gm-link"))hide(true)},true);
  setTimeout(()=>window.atlasMusicFor?.(x.u,mark,{text:x.v}));return s});
 const fb=el("section");fb.append(el("h3","","این پیشنهاد چقدر به حالت کمک کرد؟"),p("بازخوردت فقط روی همین گوشی ذخیره می‌شود."));
 const feedback=["خیلی مناسب بود","کمی کمک کرد","تفاوتی نداشت","حالم را سنگین‌تر کرد"].map(v=>btn(v,()=>{D.feedback={value:v,goal:D.goal||"آرامش",at:Date.now(),moods:D.selected||[]};D.history=Array.isArray(D.history)?D.history:[];D.history.unshift(D.feedback);D.history=D.history.slice(0,20);save();fb.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.textContent===v));fb.append(p("ممنون؛ بازخوردت ثبت شد."))},D.feedback?.value===v?"on":""));
 fb.append(...feedback);
 screen(3,"شعرهای تو",p("جهت انتخاب: "+(D.goal||"آرامش")+" — این نسخه هنوز برچسب‌گذاری معناییِ مستقل برای تک‌تک شعرها ندارد؛ بنابراین این انتخاب در حال حاضر جهت تجربه را ثبت می‌کند و تضمین نمی‌کند همهٔ شعرها دقیقاً با آن منطبق باشند."),...cards,fb,...(D.n<D.poems.length?[btn("شعرهای بیشتر",()=>{const y=box.scrollTop;D.n+=10;save();results();box.scrollTop=y},"on")]:[]),btn("حالم عوض شده",safety))}
const back=window.atlasBack;window.atlasBack=()=>box.hidden?!!back?.():(hide(),true);
},0));
