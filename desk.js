// میز کار مطالعه، بازگشت به پخش، ارسال سایت، حدس شعر در نتایج
(()=>{
const el=(t,x,f,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(f)e.onclick=f;if(c)e.className=c;if(t==="button")e.type="button";return e};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}};
const send=async(title,url)=>{try{if(navigator.share)await navigator.share({title,url});else{await navigator.clipboard.writeText(url);alert("لینک کپی شد")}}catch{}};
window.atlasSend=()=>send("اطلس معانی","https://hossein-shirian.github.io/atlas-e-maani/");
const F=window.atlasFav,bind=F?.bind;
if(bind)F.bind=(b,data,before)=>{bind(b,data,before);if(!b.dataset.fav||b.nextElementSibling?.dataset.guess)return;
 const g=el("button","حدس شعر",async()=>{try{await before?.()}catch{}const d=data();window.atlasGamePoem?.(d.title,d.text.split("\n").map(s=>s.trim()).filter(Boolean))},"small");g.dataset.guess=1;b.after(g)};

let from,at;
addEventListener("click",e=>{if(!e.target.closest(".pbar")){at=e.target;from=e.target.closest("body>*")}},true);
const bar=p=>{const o=from,t=at,m=p.querySelector("audio,iframe"),r=el("div");r.style.cssText="margin-top:4px;justify-content:center";
 r.append(el("button","↩ بازگشت به فهرست",()=>{if(o&&!o.isConnected)document.body.append(o);if(o?.getClientRects().length&&t?.getClientRects().length)t.scrollIntoView({block:"center"});else window.atlasPodcasts()}),el("button","⤴ ارسال لینک",()=>send(p.querySelector("span").textContent,m.src)));p.append(r)};

const K="atlas_desk",save=d=>{try{localStorage.setItem(K,JSON.stringify(d));return true}catch{alert("حافظه پر است؛ ذخیره نشد.")}};
const TYPES=["📝 نوشتاری","🎧 صوتی","🎬 تصویری"];
const DEF="سعدی،حافظ،مولوی،فردوسی،عطار،نظامی،خیام،سنایی،عین‌القضات،سهروردی،شعر و موسیقی،خوانش‌ها،پادکست،عشق،یار،فراق،وصال،می،ساقی،بهار،گل،بلبل،شب،سحر،صبر،امید،غم،حیرت،وفا،دل،جان،متفرقه".split("،");
const norm=s=>" "+String(s).replace(/[\u200c\-ـ]/g,"").replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/مولانا/g,"مولوی").replace(/[^\u0621-\u06ccA-Za-z0-9]+/g," ")+" ";
const topics=d=>[...new Set([...DEF,...Object.keys(d).filter(k=>k[0]==="t").map(k=>k.slice(2))])];
const guess=(s,d)=>{const n=norm(s);return topics(d).find(t=>n.includes(norm(t)))||"متفرقه"};
const kind=u=>/aparat|youtu|telewebion|\.(mp4|webm)|video/i.test(u)?2:/\.(mp3|m4a|ogg|wav)|castbox|podcast|soundcloud|shenoto|namlik|iranseda|audio/i.test(u)?1:0;
// موارد ذخیره‌شده در بخش‌های دیگر سایت، خودکار در میز دیده می‌شوند
const others=d=>[
 ...Object.values(window.atlasFav?.all()||{}).map(f=>({title:f.title,body:f.text,k:0})),
 ...Object.values(read("atlas_notes")).filter(n=>n.note||n.liked).map(n=>({title:n.name,body:n.note,k:n.note?0:1})),
 ...Object.values(read("atlas_media_favs")).map(f=>({title:f.t,url:f.u,k:kind(f.u)||1}))
].map(x=>({...x,topic:guess(x.title+" "+(x.body||""),d)}));

const open=()=>{let tab=0,cur="",edit="";
 const box=el("div","",null,"desk"),list=el("div"),tabs=el("nav"),sel=el("select"),pick=el("select"),title=el("input"),body=el("textarea"),url=el("input"),form=el("details");
 title.placeholder="عنوان";body.placeholder="یادداشت من…";body.rows=5;url.placeholder="پیوند صوت یا ویدیو (اختیاری)";url.dir="auto";
 const opts=(s,first,d)=>{const v=s.value;s.replaceChildren(new Option(first,""),...topics(d).sort((a,b)=>(d["t:"+b]?.p||0)-(d["t:"+a]?.p||0)).map(t=>new Option((d["t:"+t]?.p?"★ ":"")+t,t)));s.value=v};
 const draw=()=>{const d=read(K);opts(sel,"همهٔ موضوع‌ها",d);opts(pick,"موضوع: تشخیص خودکار",d);sel.value=cur;
  const all=[...Object.entries(d).filter(([k])=>k[0]==="n").map(([id,n])=>({...n,id})).reverse(),...others(d)];
  const mine=all.filter(x=>!cur||x.topic===cur);
  tabs.replaceChildren(...TYPES.map((t,i)=>el("button",t+" ("+mine.filter(x=>x.k===i).length+")",()=>{tab=i;draw()},i===tab?"on":"")));
  const groups={};for(const x of mine)if(x.k===tab)(groups[x.topic]||=[]).push(x);
  list.replaceChildren(...Object.entries(groups).sort((a,b)=>(d["t:"+b[0]]?.p||0)-(d["t:"+a[0]]?.p||0)).flatMap(([t,a])=>[el("h3",t),...a.map(x=>{const c=el("details");c.append(el("summary",x.title||"بدون عنوان"));if(x.body)c.append(el("p",x.body));
    if(/^https?:/.test(x.url)){const l=el("a","▶ باز کردن");l.href=x.url;l.target="_blank";l.rel="noopener";c.append(l)}
    if(x.id)c.append(el("button","ویرایش",()=>{edit=x.id;title.value=x.title;body.value=x.body;url.value=x.url;pick.value=x.topic;form.open=true;form.scrollIntoView()}),el("button","حذف",()=>{if(!confirm("حذف شود؟"))return;const n=read(K);delete n[x.id];save(n);draw()}));
    return c})]));
  if(!list.children.length)list.append(el("p","اینجا هنوز چیزی نیست؛ «یادداشت تازه» را بزنید."))};
 sel.onchange=()=>{cur=sel.value;draw()};
 form.append(el("summary","➕ یادداشت تازه"),title,pick,body,url,el("button","ذخیره",()=>{if(!(title.value+body.value+url.value).trim())return;const d=read(K),u=url.value.trim();
  d[edit||"n:"+Date.now()]={title:title.value.trim(),body:body.value,url:u,k:kind(u),topic:pick.value||cur||guess(title.value+" "+body.value,d)};
  if(!save(d))return;tab=kind(u);edit=title.value=body.value=url.value=pick.value="";form.open=false;draw()}));
 const head=el("header");head.append(el("h2","اولویت‌های مطالعاتی من"),el("button","بستن",()=>box.remove()));
 const acts=el("div");acts.append(el("button","+ موضوع تازه",()=>{const t=prompt("نام موضوع")?.trim();if(!t)return;const d=read(K);d["t:"+t]||={p:0};save(d);cur=t;draw()}),
  el("button","★ اولویت",()=>{if(!cur)return alert("اول یک موضوع را انتخاب کنید.");const d=read(K);d["t:"+cur]={p:d["t:"+cur]?.p?0:Date.now()};save(d);draw()}),
  el("button","💾 پشتیبان",()=>window.atlasBackup.download()));
 box.append(head,sel,acts,form,tabs,list);document.body.append(box);draw()};

document.head.append(el("style",`.desk{position:fixed;inset:0;z-index:10001;overflow:auto;direction:rtl;padding:max(12px,env(safe-area-inset-top)) 14px 260px;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);font:14px/1.9 Vazirmatn,sans-serif}
.desk>*{max-width:640px;margin:0 auto 8px}.desk header{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--gold,#b08d57)}.desk h2{font-size:17px}.desk h3{color:var(--gold,#b08d57);font-size:14px;margin-top:14px}
.desk button,.desk select,.desk input,.desk textarea{font:inherit;color:inherit;background:var(--surface,#fffdf9);border:1px solid var(--border,#dfd7c8);border-radius:10px;padding:6px 10px}.desk select,.desk input,.desk textarea{width:100%;box-sizing:border-box;margin-bottom:6px}
.desk div>button,.desk details button,.desk a{margin-inline-end:6px}.desk nav{display:flex}.desk nav button{flex:1;border-radius:0;padding:6px 2px}.desk nav .on{background:var(--gold,#b08d57);color:#fff}
.desk details{border-bottom:1px solid var(--border,#dfd7c8);padding:6px 0}.desk p{white-space:pre-wrap}
body.rd-personal #rdPersonal{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}#rdPersonal>#deskBtn,#rdPersonal>.rd-row{grid-column:1/-1}#deskBtn{padding:18px;font-weight:700;border:2px solid var(--gold,#b08d57);border-radius:16px}#rdPersonal>.rd-row[hidden]{display:none!important}`));
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
 const b=el("button","📚 اولویت‌های مطالعاتی من",open);b.id="deskBtn";document.getElementById("rdPersonal")?.prepend(b);
 new MutationObserver(m=>{for(const r of m)for(const n of r.addedNodes)if(n.classList?.contains("pbar"))bar(n)}).observe(document.body,{childList:true})},400));
})();
