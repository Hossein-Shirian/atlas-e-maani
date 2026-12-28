(()=>{
const API="https://api.ganjoor.net/api/ganjoor",net=globalThis.fetch.bind(globalThis);
const norm=s=>String(s).replace(/[\u064B-\u065F\u0670\u0654\u0640\u06D6-\u06ED]/g,"").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[أإٱ]/g,"ا").replace(/ۀ/g,"ه").replace(/[\u200c\s]+/g," ").trim();
const ent=s=>s.replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&amp;/g,"&").trim();

async function unzip(file){
  const b=new Uint8Array(await file.arrayBuffer()),v=new DataView(b.buffer),dec=new TextDecoder(),out={};
  let e=b.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;
  if(e<0)throw Error("فایل epub نیست");
  let p=v.getUint32(e+16,true);
  for(let i=v.getUint16(e+10,true);i>0;i--){
    const method=v.getUint16(p+10,true),size=v.getUint32(p+20,true),n=v.getUint16(p+28,true),at=v.getUint32(p+42,true);
    const name=dec.decode(b.subarray(p+46,p+46+n));
    p+=46+n+v.getUint16(p+30,true)+v.getUint16(p+32,true);
    if(!/(ncx|cat[^/]*\.xhtml)$/.test(name))continue;
    const start=at+30+v.getUint16(at+26,true)+v.getUint16(at+28,true),raw=b.subarray(start,start+size);
    out[name]=method?await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text():dec.decode(raw);
  }
  return out;
}
async function parse(file){
  const f=await unzip(file),ncx=Object.keys(f).find(k=>k.endsWith("ncx"));
  const name=ent((f[ncx]||"").match(/<docAuthor>\s*<text>([\s\S]*?)<\/text>/)?.[1]||"");
  const poems=[];
  for(const [k,h] of Object.entries(f)){
    if(k===ncx)continue;
    const sec=ent(h.match(/<title>([\s\S]*?)<\/title>/)?.[1]||"").replace(/\s*-\s*بخش.*$/,"");
    for(const part of h.split(/<h2[^>]*>/).slice(1)){
      const m=part.match(/id="poem-(\d+)"(?:\s+href="([^"]*)")?[^>]*>([\s\S]*?)<\/a>/);if(!m)continue;
      const verses=[...part.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(x=>ent(x[1])).filter(Boolean);
      const title=ent(m[3]);
      poems.push({id:+m[1],title,fullTitle:[name,sec,title].filter(Boolean).join(" » "),fullUrl:(m[2]||"").replace("https://ganjoor.net",""),verses});
    }
  }
  if(!name||!poems.length)throw Error("شعری در فایل پیدا نشد");
  return {name,poems};
}
if(typeof document==="undefined"){globalThis.parseEpub=parse;return;}

let dbp,seen=new Map();
const ORDER=`حافظ|سعدی|مولانا|فردوسی|خیام|عطار|نظامی|ناصرخسرو|سنایی|پروین اعتصامی|شهریار|بیدل دهلوی|صائب|سهراب سپهری|فروغ فرخزاد|نیما یوشیج|احمد شاملو|ایرج میرزا|باباطاهر|عین‌القضات همدانی|خاقانی|انوری|عبید زاکانی|ابوسعید ابوالخیر|عراقی|اقبال لاهوری|ملک‌الشعرا بهار|فریدون مشیری|مهدی اخوان ثالث|رهی معیری|سیمین بهبهانی|سیاوش کسرایی|پرویز ناتل خانلری|محمدرضا شفیعی کدکنی|جامی|خواجه عبدالله انصاری|غزالی|ابوالفضل بیهقی|امیرخسرو دهلوی|خواجوی کرمانی|رودکی|منوچهری|فرخی سیستانی|مسعود سعد سلمان|ظهیر فاریابی|وحشی بافقی|محتشم کاشانی|عارف قزوینی|شیخ بهایی|شیخ محمود شبستری|شاه نعمت‌الله ولی|باباافضل کاشانی|حکیم سبزواری|فیض کاشانی|فخرالدین اسعد گرگانی|سلمان ساوجی|قطران تبریزی|کمال خجندی|ابوالفرج رونی|عنصری|اسدی توسی|دقیقی|هجویری|خواجه نصیرالدین طوسی|نظامی عروضی|نصرالله منشی|عنصرالمعالی|نظام قاری|نجم‌الدین رازی|میرداماد|قائم مقام فراهانی|میرزا آقاخان کرمانی|صادق هدایت|بدیع‌الزمان فروزانفر|صادق سرمد|فرخی یزدی|میرزاده عشقی|یغمای جندقی|وحیدالزمان قزوینی|هاتف اصفهانی|فروغی بسطامی|فتحعلی‌شاه|آذر بیگدلی|قاسم انوار|نسیمی|فضولی|نظیری نیشابوری|کلیم|عرفی|طالب آملی|غالب دهلوی|غنی کشمیری|نادر نادرپور|خلیل‌الله خلیلی|امیرعلیشیر نوایی|شاه اسماعیل صفوی (خطایی)|حزین لاهیجی|صوفی محمد هروی|اوحدی مراغه‌ای|کمال‌الدین اسماعیل|مجیرالدین بیلقانی|جمال‌الدین عبدالرزاق|اثیر اخسیکتی|ادیب الممالک|ادیب صابر|ازرقی هروی|عثمان مختاری|سوزنی سمرقندی|وطواط|ابن یمین|هلالی جغتایی|همام تبریزی|اوحدالدین کرمانی|شمس مغربی|قاآنی|صفی علیشاه|ملا احمد نراقی|عمعق بخاری|عیوقی|سراج قمری|سید حسن غزنوی|سیف فرغانی|ناصر بخارایی|ظهیری سمرقندی|فلکی شروانی|فصیحی هروی|رضی‌الدین آرتیمانی|عمان سامانی|وحدت کرمانشاهی|شیون فومنی|پژمان بختیاری|محمدعلی بهمنی|حمید مصدق|فاضل نظری|رضاقلی خان هدایت|دولتشاه سمرقندی|جنید شیرازی|جهان ملک خاتون|مهستی گنجوی`;
const key=s=>norm(s).replace(/[ \-ءٔ]/g,"");
const rank=ORDER.split("|").map(key);
const db=()=>dbp||=new Promise((ok,no)=>{const o=indexedDB.open("atlas-epub",2);o.onupgradeneeded=()=>{for(const s of["p","m"])if(!o.result.objectStoreNames.contains(s))o.result.createObjectStore(s,{keyPath:"id"})};o.onsuccess=()=>ok(o.result);o.onerror=()=>no(o.error)});
const run=async(st,mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction(st,mode),r=fn(t.objectStore(st));t.oncomplete=()=>ok(r.result);t.onabort=t.onerror=()=>no(t.error)})};
const meta=p=>({id:p.id,name:p.name,slug:"/"+(p.poems[0].fullUrl.split("/")[1]||""),count:p.poems.length});
const metas=async()=>{let m=await run("m","readonly",s=>s.getAll());const have=new Set(m.map(x=>x.id));
  for(const k of await run("p","readonly",s=>s.getAllKeys()))if(!have.has(k)){const x=meta(await run("p","readonly",s=>s.get(k)));await run("m","readwrite",s=>s.put(x));m.push(x)}return m};
const load=id=>run("p","readonly",s=>s.get(id));
const del=async id=>{await run("p","readwrite",s=>s.delete(id));await run("m","readwrite",s=>s.delete(id));};
const poetList=()=>{try{return JSON.parse(localStorage.getItem("atlas_poets"))||[]}catch{return[]}};
const same=(c,x)=>{const n=key(c.name),url=c.slug||(c.file?"/"+c.file.replace(".epub",""):"");return (url&&x.fullUrl===url)||key(x.name)===n||key(x.nickname||"")===n};
const match=(c,list)=>{const hit=list.find(x=>same(c,x));if(hit)return hit;const near=list.filter(x=>key(x.name).startsWith(key(c.name))&&x.name.startsWith(c.name+" "));return near.length===1?near[0]:undefined};
const realId=p=>match(p,poetList())?.id??p.id;
const json=x=>new Response(JSON.stringify(x),{headers:{"Content-Type":"application/json"}});
const full=(m,p)=>({...m,poet:{id:realId(p),name:p.name},plainText:m.verses.join("\n"),verses:m.verses.map(text=>({text}))});
const give=(m,p)=>{seen.set(m.id,full(m,p));return seen.get(m.id)};
async function loadPoets(opt){const r=await net(API+"/poets",opt);if(!r.ok)throw Error(r.status);const d=await r.json();localStorage.setItem("atlas_poets",JSON.stringify(d));return d}
let cat,off=0,more=false,paging=false,only=0,facets=new Map();
const catalog=async()=>cat||=await net("epub/list.json").then(r=>r.ok?r.json():undefined).catch(()=>undefined);
const hid=n=>-[...key(n)].reduce((h,c)=>(h*31+c.charCodeAt(0))%1e9,7);
async function grab(c){
  const r=await net("epub/"+c.file);if(!r.ok)throw Error("دانلود "+c.name+" انجام نشد");
  const p=await parse(await r.blob()),x=meta(p),m=await metas();
  p.id=x.id=m.find(y=>key(y.name)===key(p.name))?.id??match(x,poetList())?.id??-p.poems[0].id;
  await run("p","readwrite",s=>s.put(p));await run("m","readwrite",s=>s.put(x));return x;
}
window.fetch=async(input,opt)=>{
  const url=String(input?.url||input);
  if(!url.startsWith(API))return net(input,opt);
  const u=new URL(url),path=u.pathname.replace("/api/ganjoor",""),q=u.searchParams;
  let local=[];try{local=await metas()}catch{}
  if(path==="/poets"){
    let d;try{d=await loadPoets(opt)}catch{d=poetList()}
    for(const c of[...local,...(await catalog()||[])])if(!match(c,d))d.push({id:hid(c.name),name:c.name,fullUrl:c.slug||""});
    return json(d);
  }
  const id=path.match(/^\/poem\/(\d+)$/)?.[1];
  if(id)return seen.has(+id)?json(seen.get(+id)):net(input,opt);
  if(path!=="/poems/search"&&path!=="/poem/random")return net(input,opt);
  const pid=q.get("poetId"),any=!pid||pid==="0";
  let mine=any?local:local.filter(p=>[realId(p),p.id,hid(p.name)].map(String).includes(pid));
  if(!mine.length&&!any){
    const list=poetList(),c=(await catalog()||[]).find(c=>String(hid(c.name))===pid||String(match(c,list)?.id)===pid);
    if(c&&(+pid<0||!navigator.onLine))mine=[await grab(c)];
  }
  if(!mine.length){
    if(!navigator.onLine)throw Error("این محتوا هنوز دانلود نشده است");
    if(path==="/poem/random")return net(input,opt);
    q.set("pageNumber",+q.get("pageNumber")+off/200);
    const r=await net(u.href,opt);if(r.ok){const d=await r.clone().json();if((d.items||d).length>=200)more=true;nav()}return r;
  }
  if(path==="/poem/random"){const x=mine[Math.random()*mine.length|0],p=await load(x.id);return json(give(p.poems[Math.random()*p.poems.length|0],x))}
  const squeeze=t=>norm(t).replace(/ /g,""),parts=(q.get("term")||"").split(/[،,]+/).map(squeeze),from=off+((+q.get("pageNumber")||1)-1)*200,hits=[],status=document.getElementById("ganjoorStatusText");
  let n=0,total=0;
  for(const x of mine){
    if(status)status.textContent="جست‌وجو در محتوای آفلاین: "+(++n)+" از "+mine.length;
    const p=await load(x.id);
    for(const m of p.poems){const t=squeeze(m.verses.join(" ")+" "+m.title);if(!parts.every(w=>t.includes(w)))continue;
      let f=facets.get(x.id);if(!f)facets.set(x.id,f={name:x.name,ids:new Set()});f.ids.add(m.id);
      if(only&&x.id!==only)continue;
      if(total>=from&&hits.length<200)hits.push([m,x]);total++}
  }
  if(total>from+200)more=true;
  nav();
  return json(hits.map(([m,p])=>give(m,p)));
};
function nav(){
  const anchor=document.getElementById("ganjoorSearchBtn");if(!anchor)return;
  let box=document.getElementById("atlasNav");
  if(!box){box=document.createElement("div");box.id="atlasNav";box.style.cssText="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:8px 0;direction:rtl;max-height:30vh;overflow:auto";(anchor.closest(".gj-search-action-bar")||anchor).after(box)}
  box.textContent="";
  const add=(label,fn,on)=>{const b=document.createElement("button");b.type="button";b.className="small";b.textContent=label;if(on)b.style.cssText="background:var(--accent,#2c4a3e);color:#fff";b.onclick=()=>{fn();more=false;paging=true;anchor.click();paging=false};box.append(b)};
  if(facets.size>1){add("همه",()=>{only=0;off=0},!only);
    for(const[id,f]of[...facets].sort((a,b)=>b[1].ids.size-a[1].ids.size))add(f.name+" ("+f.ids.size.toLocaleString("fa-IR")+")",()=>{only=id;off=0},only===id)}
  if(off>0)add("→ ۲۰۰ مورد قبلی",()=>{off-=200});
  if(more)add("۲۰۰ مورد بعدی ←",()=>{off+=200});
}
document.addEventListener("click",e=>{if(e.target.closest?.("#ganjoorSearchBtn"))facets=new Map();if(!paging&&e.target.closest?.("#ganjoorSearchBtn")){off=0;only=0;more=false;const b=document.getElementById("atlasNav");if(b)b.textContent=""}},true);
addEventListener("DOMContentLoaded",()=>{
  const el=(tag,text,cls,click)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;if(click)e.onclick=click;return e};
  const fa=n=>n.toLocaleString("fa-IR");
  const css=el("style",`.of-open{background:var(--accent,#2c4a3e);color:#fff;border:1px solid var(--gold,#b08d57);border-radius:24px;padding:6px 14px;font:inherit}.of .bar{display:flex;justify-content:space-around;padding-top:8px}.of .bar button{width:44px;height:44px;border-radius:50%;padding:0;border:1px solid var(--gold,#b08d57)}.of .bar button:disabled{opacity:.3}
.of{position:fixed;inset:0;z-index:9999;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);display:flex;flex-direction:column;padding:12px;direction:rtl;font-family:Vazirmatn,Tahoma,sans-serif}.of[hidden],.of [hidden]{display:none}
.of header{display:flex;justify-content:space-between;align-items:center;gap:8px}.of h2{color:var(--accent,#2c4a3e);margin:0;font:1.3rem Gulzar,serif;line-height:2}.of input{padding:10px;border-radius:12px;border:1px solid var(--gold,#b08d57);font:inherit;margin:8px 0}
.of main{overflow:auto;flex:1}.of .row{display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--surface,#fffdf9);border:1px solid var(--border,#dfd7c8);border-radius:14px;padding:12px;margin:6px 0}.of .row span{flex:1}.of small{color:var(--muted,#665f55);margin-inline-start:8px}
.of button{background:var(--accent,#2c4a3e);color:#fff;border:0;border-radius:10px;padding:6px 14px;font:inherit}.of button.del{background:none;color:var(--danger,#8b2e2e)}.of .poem{font-family:'Noto Naskh Arabic',serif;text-align:center;line-height:2.2}.of .poem p{margin:0}.of .poem p:nth-child(even){margin-bottom:14px}`);
  const open=el("button","📚 محتوای آفلاین","of-open"),box=el("div","","of");box.hidden=true;
  const head=el("header"),title=el("h2"),back=el("button"),find=el("input"),all=el("button","دانلود همه"),msg=el("small"),main=el("main");
  find.type="search";find.placeholder="نام نویسنده/شاعر";head.append(title,back);box.append(head,find,all,msg,main);
  let catalog=[],busy=false,stop=false,size=19;
  const screen=(t,onBack,list)=>{title.textContent=t;back.textContent=onBack?"بازگشت":"بستن";back.onclick=onBack||(()=>location.reload());find.hidden=all.hidden=msg.hidden=!list;main.textContent="";main.scrollTop=0;box.querySelector(".bar")?.remove()};
  const row=(text,note,click,btn)=>{const r=el("div","","row"),s=el("span",text,"",click);if(note)s.append(el("small",note));r.append(s);if(btn)r.append(btn);main.append(r)};
  const save=async file=>{const p=await parse(file),m=await metas(),x=meta(p);p.id=x.id=m.find(y=>key(y.name)===key(p.name))?.id??match(x,poetList())?.id??-p.poems[0].id;await run("p","readwrite",s=>s.put(p));await run("m","readwrite",s=>s.put(x));};
  const get=async c=>{const r=await fetch("epub/"+c.file);if(!r.ok)throw Error(r.status);await save(await r.blob())};
  async function home(){
    screen("محتوای آفلاین",null,true);
    const have=await metas(),got=c=>have.find(p=>key(p.name)===key(c.name)),term=key(find.value);
    const pos=c=>{const i=rank.indexOf(key(c.name));return i<0?1e4:i};
    const items=[...catalog,...have.filter(p=>!catalog.some(c=>key(c.name)===key(p.name)))].sort((a,b)=>pos(a)-pos(b)||a.name.localeCompare(b.name,"fa"));
    for(const c of items){if(!key(c.name).includes(term))continue;const p=got(c);
      const b=p?el("button","حذف","del",async()=>{if(confirm("حذف "+c.name+"؟")){await del(p.id);home()}}):el("button","دانلود","",async()=>{b.disabled=true;b.textContent="…";try{await get(c)}catch{msg.textContent="دانلود "+c.name+" انجام نشد."}if(!main.contains(b))return;home()});
      row(c.name,p?fa(p.count)+" متن":fa(c.kb)+" کیلوبایت",p&&(()=>read(p)),b)}
  }
  all.onclick=async()=>{
    if(busy){stop=true;return}
    const have=new Set((await metas()).map(p=>key(p.name))),todo=catalog.filter(c=>!have.has(key(c.name)));
    if(!todo.length){msg.textContent="همه دانلود شده‌اند.";return}
    if(!confirm(fa(todo.length)+" اثر، حدود "+fa(Math.ceil(todo.reduce((s,c)=>s+c.kb,0)/1024))+" مگابایت دانلود شود؟"))return;
    busy=true;stop=false;all.textContent="توقف";let n=0,bad=0;
    for(const c of todo){if(stop)break;msg.textContent=fa(++n)+" از "+fa(todo.length)+": "+c.name;try{await get(c)}catch{bad++}}
    busy=false;all.textContent="دانلود همه";msg.textContent=(stop?"متوقف شد.":"تمام شد.")+(bad?" "+fa(bad)+" مورد ناموفق؛ دوباره بزنید.":"");if(!find.hidden)home();
  };
  async function read(x){
    const poems=(await load(x.id)).poems.sort((a,b)=>a.id-b.id).map(m=>({...m,path:m.fullTitle.split(" » ").slice(1,-1).join(" - ").split(" - ").filter(Boolean)}));
    const folder=(path,limit=100)=>{
      screen(path.at(-1)||x.name,path.length?()=>folder(path.slice(0,-1)):home);
      const inside=poems.filter(m=>path.every((s,i)=>m.path[i]===s)),subs=new Map();
      for(const m of inside){const s=m.path[path.length];if(s)subs.set(s,(subs.get(s)||0)+1)}
      for(const[s,n]of subs)row("📖 "+s,fa(n),()=>folder([...path,s]));
      const here=inside.filter(m=>m.path.length===path.length);
      here.slice(0,limit).forEach((m,i)=>row(m.title,m.verses[0]?.slice(0,30),()=>poem(here,i,path)));
      if(here.length>limit)row("موارد بیشتر…","",()=>folder(path,limit+200));
    };
    const poem=(list,i,path)=>{
      const m=list[i];screen(m.title,()=>folder(path,i+100));
      const t=el("div","","poem");t.style.fontSize=size+"px";for(const v of m.verses)t.append(el("p",v));
      const text=m.fullTitle+"\n\n"+m.verses.join("\n");
      const copy=()=>navigator.clipboard.writeText(text).then(()=>alert("کپی شد"),()=>alert("کپی نشد"));
      const go=d=>{if(list[i+d])poem(list,i+d,path)};
      const bar=el("div","","bar"),btn=(icon,label,fn,off)=>{const b=el("button",icon,"",fn);b.setAttribute("aria-label",label);b.disabled=!!off;bar.append(b)};
      btn("❯","قبلی",()=>go(-1),!i);
      btn("⧉","کپی",copy);
      btn("➦","ارسال",()=>navigator.share?navigator.share({text}).catch(()=>{}):copy());
      btn("A+","بزرگ‌تر",()=>{size+=2;t.style.fontSize=size+"px"});
      btn("A−","کوچک‌تر",()=>{size-=2;t.style.fontSize=size+"px"});
      btn("❮","بعدی",()=>go(1),i>=list.length-1);
      let x0,y0;
      t.ontouchstart=e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY};
      t.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*2)go(dx>0?1:-1)};
      t.style.minHeight="100%";main.append(t);box.querySelector(".bar")?.remove();box.append(bar);
    };
    folder([]);
  }
  find.oninput=home;
  open.onclick=async()=>{box.hidden=false;navigator.storage?.persist?.();
    try{catalog=await(await fetch("epub/list.json")).json();msg.textContent=""}catch{msg.textContent="فهرست دانلود در دسترس نیست."}
    loadPoets().catch(()=>{});home()};
  document.head.append(css);document.body.append(box);(document.querySelector(".hero-toolbar-right")||document.body).append(open);
  const canvas=document.getElementById("shareCanvas");
  if(canvas){const sw=el("div");sw.style.cssText="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0";
    const set=c=>{window.atlasBg=c;window.atlasRedraw?.()};
    for(const c of["#fffdf9","#f3e3c3","#f8d9d0","#f4d6e6","#e4dcf5","#d5e6f7","#d3efe9","#dcefd3","#e3e3e3"]){const b=el("button","","",()=>set(c));b.type="button";b.setAttribute("aria-label","رنگ "+c);b.style.cssText="width:32px;height:32px;min-height:0;padding:0;border-radius:50%;border:1px solid #888;background:"+c;sw.append(b)}
    canvas.before(sw)}
});
})();
