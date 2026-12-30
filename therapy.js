// مرهمِ شعر — هیچ پاسخی ذخیره نمی‌شود
(()=>{
const home=document.getElementById("rdHome");if(!home)return;
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;return e};
document.head.append(el("style","",`#th{position:fixed;inset:0;z-index:9999;overflow:auto;background:Canvas;color:CanvasText;color-scheme:light dark;direction:rtl;line-height:2;padding:calc(16px + env(safe-area-inset-top)) 16px 40px}#th>div{max-width:560px;margin:auto}#th button{font:inherit;cursor:pointer;border:1px solid var(--gold,#a8812f);border-radius:12px;background:none;color:inherit;padding:6px 14px;margin:3px}#th button.on{background:var(--gold,#a8812f);color:#fff}#th section{margin:14px 0;padding-bottom:10px;border-bottom:1px solid #8884}.th-v{white-space:pre-line;text-align:center;font-size:1.15em}`));
let box;
const close=()=>{box?.remove();box=null};
const screen=(title,...kids)=>{if(!box){box=el("div");box.id="th";document.body.append(box)}const w=el("div");w.append(el("button","","✕ بستن",close),el("h2","",title),...kids);box.replaceChildren(w);box.scrollTop=0};
const p=t=>el("p","",t);
// پرسش‌ها با گزینه؛ دکمهٔ ادامه وقتی همه پاسخ داده شد
const form=(title,note,qs,opts,done)=>{const a=[],go=el("button","on","ادامه",()=>done(a));go.hidden=true;
 screen(title,p(note),...qs.map((q,i)=>{const s=el("section");s.append(p(q));opts.forEach((o,v)=>{const b=el("button","",o,()=>{a[i]=v+1;s.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));go.hidden=Object.keys(a).length<qs.length});s.append(b)});return s}),go)};
// TIPI (گاسلینگ و همکاران، ۲۰۰۳)؛ ترجمهٔ غیررسمی
const tipi=["برون‌گرا و پرشور","انتقادگر و اهل بگومگو","قابل‌اعتماد و منضبط","مضطرب و زودرنج","پذیرای تجربه‌های تازه و اندیشه‌های پیچیده","تودار و کم‌حرف","دلسوز و مهربان","بی‌نظم و بی‌دقت","آرام و از نظر هیجانی باثبات","سنتی و کم‌علاقه به نوآوری"];
// رنج: [نام، پرسش، واژه‌های تسلی‌بخش برای جست‌وجو، امتیاز بر پایهٔ شخصیت]
const R=[
["نگرانی","ذهنم مدام درگیر اتفاق‌های بدی است که شاید پیش بیاید.",["توکل","آرام","غم مخور"],s=>s.N],
["تنهایی","احساس می‌کنم کسی را ندارم که مرا بفهمد.",["همدم","یار","آشنا"],s=>6-s.E],
["سرزنش خود","خودم را بابت اشتباه‌ها و کم‌کاری‌ها سخت سرزنش می‌کنم.",["عفو","رحمت","بخشش"],s=>(s.N+s.C)/2],
["عقب‌افتادگی و بی‌انگیزگی","کارهایم روی هم مانده و توان شروع ندارم.",["همت","کوشش","برخیز"],s=>6-s.C],
["خستگی از مراقبت دیگران","بیشتر به فکر دیگرانم و خودم فرسوده شده‌ام.",["آسایش","فراغت","آرام"],s=>s.A],
["دلخوری از آدم‌ها","از رفتار اطرافیانم رنجیده یا خشمگینم.",["مدارا","صلح","مروت"],s=>6-s.A],
["بی‌معنایی","نمی‌دانم این همه تلاش برای چیست.",["معنی","مقصود","دریاب"],s=>s.O],
["دوری و فقدان","دلتنگ کسی یا چیزی هستم که از دست داده‌ام.",["صبر","وصال","بازآید"],()=>9]];
const help=()=>screen("تنها نمان",p("خوشحالم که راستش را گفتی. الان مهم‌تر از شعر این است که با یک انسان حرف بزنی."),p("در ایران: اورژانس اجتماعی ۱۲۳، مشاورهٔ بهزیستی ۱۴۸۰، و اگر خطر فوری است اورژانس ۱۱۵. بیرون از ایران با شمارهٔ اورژانس محل زندگی‌ات تماس بگیر."),p("همین حالا به یک نفر نزدیک زنگ بزن و بگو کنارت باشد."));
const start=()=>screen("مرهمِ شعر",p("چند پرسش کوتاه، و بعد شعرهایی متناسب با حالِ امروزت. این بخش تشخیص یا درمان روان‌شناسی نیست و جای متخصص را نمی‌گیرد. پاسخ‌هایت ذخیره نمی‌شود."),el("button","on","شروع",()=>form("شناخت خودت","خودم را آدمی می‌دانم که…",tipi,["اصلاً","کم","متوسط","زیاد","کاملاً"],a=>{
 const m=(x,y)=>(a[x]+6-a[y])/2,s={E:m(0,5),A:m(6,1),C:m(2,7),N:m(3,8),O:m(4,9)};
 const top=[...R].sort((x,y)=>y[3](s)-x[3](s)).slice(0,5);
 screen("یک پرسش مهم",p("در دو هفتهٔ اخیر به مردن یا آسیب زدن به خودت فکر کرده‌ای؟"),el("button","","بله",help),el("button","","نه",()=>ask(top)));
})));
const ask=top=>form("حالِ این روزها","در دو هفتهٔ اخیر چقدر این‌طور بوده‌ای؟",top.map(r=>r[1]),["هیچ","گاهی","زیاد","تقریباً همیشه"],a=>pick(top.map((r,i)=>[r,a[i]]).sort((x,y)=>y[1]-x[1])));
const pick=list=>{const sel=new Set(),go=el("button","on","شعرها را بیاور",()=>poems([...sel]));go.hidden=true;
 screen("کدام به حالت نزدیک‌تر است؟",p("تا سه مورد انتخاب کن."),...list.map(([r])=>{const b=el("button","",r[0],()=>{sel.has(r)?sel.delete(r):sel.size<3&&sel.add(r);b.classList.toggle("on",sel.has(r));go.hidden=!sel.size});return b}),el("div"),go)};
const any=a=>a[Math.random()*a.length|0];
async function poems(sel){
 screen("در جست‌وجوی مرهم…");
 const got=await Promise.all(sel.map(async r=>{try{const term=any(r[2]),res=await fetch("https://api.ganjoor.net/api/ganjoor/poems/search?pageNumber=1&pageSize=30&poetId="+any([2,7,5])+"&term="+encodeURIComponent(term));const x=any(await res.json()),L=x.plainText.split(/\r?\n/).filter(Boolean);let i=Math.max(0,L.findIndex(l=>l.includes(term)));i-=i%2;return{r,x,v:L.slice(i,i+2).join("\n")}}catch{return{r}}}));
 screen("برای حالِ تو",...got.map(({r,x,v})=>{const s=el("section");s.append(el("h3","",r[0]));
  if(!x){s.append(p("شعری دریافت نشد. اینترنت را بررسی کن و دوباره بزن."));return s}
  const out=p("");
  s.append(el("div","th-v",v),p(x.fullTitle),el("button","","متن کامل",async()=>{close();try{await window.atlasOpenPoet({name:x.fullTitle.split(" » ")[0]},x.fullUrl)}catch{alert("باز کردن شعر ممکن نشد.")}}),el("button","","شرح با Gemini",async e=>{
   let c={};try{c=JSON.parse(localStorage.getItem("atlas_e_maani_ai_v1"))||{}}catch{}
   if(!c.apiKey||(c.provider||"gemini")!=="gemini"){out.textContent="ابتدا کلید Gemini را در «تنظیمات AI» وارد کن.";return}
   const b=e.target;b.disabled=true;out.textContent="…";
   try{const res=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(c.model||"gemini-2.5-flash-lite")+":generateContent?key="+encodeURIComponent(c.apiKey),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:`این بیت را در سه جملهٔ ساده و دلگرم‌کننده برای کسی که با «${r[0]}» درگیر است شرح بده. تشخیص روان‌شناسی نده و شعر تازه نساز. اگر بیت ربطی ندارد، صادقانه بگو.\n${v}`}]}]})});
    if(!res.ok)throw 0;out.textContent=(await res.json()).candidates[0].content.parts[0].text}
   catch{out.textContent="پاسخی از Gemini دریافت نشد.";b.disabled=false}
  }),out);return s}),el("button","on","شعرهای دیگر",()=>poems(sel)));
}
const open=el("button","","🌿 مرهمِ شعر",start);open.style.cssText="display:block;width:100%;margin:12px 0;padding:14px;font:inherit;border:1px solid var(--gold,#a8812f);border-radius:14px;background:none;color:inherit";home.append(open);
const back=window.atlasBack;window.atlasBack=()=>box?(close(),true):!!back?.();
})();
