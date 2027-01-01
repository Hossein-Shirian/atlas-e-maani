(()=>{
  if(typeof document==="undefined")return;
  const read=()=>{try{return JSON.parse(localStorage.getItem("atlas_favorites"))||[]}catch{return[]}};
  const id=t=>String(t).replace(/[\u064B-\u065F\u0670\s\u200c\/]/g,"").slice(0,60);
  const has=d=>read().some(f=>f.id===id(d.text));
  const toggle=d=>{const l=read(),k=id(d.text),i=l.findIndex(f=>f.id===k);if(i<0)l.unshift({id:k,title:d.title,text:d.text});else l.splice(i,1);try{localStorage.setItem("atlas_favorites",JSON.stringify(l))}catch{alert("حافظه پر است؛ ذخیره نشد.")}return i<0};
  const paint=(b,on)=>{b.textContent=on?"♥ پسندیده":"♡ پسند";b.style.color=on?"#8b2e2e":"#2c4a3e"};
  const bind=(b,data,before)=>{paint(b,has(data()));b.onclick=async()=>{try{await before?.()}catch{}paint(b,toggle(data()))}};
  // کپی در کلیپ‌بورد بدون پنجرهٔ تأیید؛ فقط یک پیام کوتاه که خودش محو می‌شود
  const flash=msg=>{document.querySelector(".al-flash")?.remove();const n=document.createElement("div");n.className="al-flash";n.setAttribute("role","status");n.textContent=msg;n.style.cssText="position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:20001;pointer-events:none;white-space:nowrap;background:#2c4a3e;color:#fff;border:1px solid #b08d57;border-radius:999px;padding:6px 18px;font:14px/1.8 Vazirmatn,Tahoma,sans-serif";document.body.append(n);setTimeout(()=>n.remove(),1400)};
  const copyText=async text=>{
    try{await navigator.clipboard.writeText(text)}catch{
      const a=document.createElement("textarea");a.value=text;a.readOnly=true;a.style.cssText="position:fixed;opacity:0";document.body.append(a);a.select();
      const ok=document.execCommand("copy");a.remove();if(!ok)return flash("کپی نشد")}
    flash("✓ کپی شد")};
  window.atlasCopy=copyText;
  const copy=d=>copyText(d.title+"\n\n"+d.text);
  const share=d=>navigator.share?navigator.share({text:d.title+"\n\n"+d.text}).catch(()=>{}):copy(d);
  const tools=(d,extra)=>{
    const row=document.createElement("div");row.style.cssText="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0";
    const add=(label,fn)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="font:inherit;border-radius:18px;padding:6px 14px;border:1px solid #b08d57;background:#fffdf9;color:#2c4a3e";b.onclick=fn;row.append(b);return b};
    bind(add(""),()=>d);add("کپی",()=>copy(d));add("ارسال متن",()=>share(d));
    if(window.atlasShareModal)add("ارسال تصویر",()=>{for(const[i,z]of[["shareModal",10004],["toast",10009]]){const m=document.getElementById(i);if(m)m.style.zIndex=z}window.atlasShareModal({id:"x"+id(d.text),kind:"شعر",source:d.title,edition:"",text:d.text,fullText:d.text,traits:[]})});
    if(extra)extra(add,row);else if(window.atlasSave)add("➕ مخزن",()=>window.atlasSave({title:d.title},d.text,"full"));return row;
  };
  // متن انتخاب‌پذیر: با زدن روی هر مصرع، ابزارها فقط روی انتخاب‌ها کار می‌کنند
  const lines=(title,verses)=>{const box=document.createElement("div"),picked=new Set();box.className="al-poem";
    verses.forEach((v,i)=>{const p=document.createElement("p");p.className="al-line";p.textContent=v;p.onclick=()=>p.classList.toggle("on",!picked.delete(i)&&!!picked.add(i));box.append(p)});
    return{box,d:{title,get text(){return verses.filter((v,i)=>!picked.size||picked.has(i)).join("\n")}}}};
  const saveBtns=(add,d,all)=>{if(!window.atlasSave)return;add("➕ گزیده‌ها",()=>window.atlasSave({title:d.title},d.text,"excerpts"));add("➕ شعر کامل",()=>window.atlasSave({title:d.title},all,"full"))};
  // دکمهٔ بازگشت به بالا برای پنجره‌هایی که اسکرول جدا دارند
  const upFor=box=>{const b=document.createElement("button");let t;b.type="button";b.className="al-up";b.textContent="↑";b.hidden=true;b.setAttribute("aria-label","بازگشت به بالا");b.onclick=()=>t?.scrollTo({top:0,behavior:"smooth"});box.addEventListener("scroll",e=>{t=e.target;b.hidden=t.scrollTop<300},true);box.append(b);return b};
  const st=document.createElement("style");st.textContent=`.al-line{cursor:pointer;border-radius:8px;margin:2px 0;padding:2px 6px;text-align:center;overflow-wrap:anywhere}.al-line.on{background:var(--accent-soft,#e6efe9);font-weight:700}
.al-up{position:fixed!important;bottom:84px!important;left:14px!important;z-index:10005;width:46px!important;height:46px;min-height:0;padding:0!important;border-radius:50%!important;background:#2c4a3e!important;color:#fff!important;border:1px solid #b08d57!important;font-size:22px}.al-up[hidden]{display:none!important}
.gm-extra>button,.gm-extra summary,.atlas-foot .gm-extra button{background:var(--surface,#fffdf9)!important;color:var(--accent,#2c4a3e)!important;border:1px solid var(--gold,#b08d57)!important;border-radius:12px!important;font-weight:700}
.gm-extra>*,.atlas-foot button,.ganjoor-result-card .atlas-foot button{white-space:normal!important;overflow-wrap:anywhere;max-width:100%;height:auto!important;line-height:1.6}.gm-extra>.gm-link{flex:1 0 100%!important}
.gm-track>span,.gm-card>strong,.of .row span{min-width:0;overflow-wrap:anywhere}mark.al-hit{background:#ffe766;color:#2a2118;border-radius:4px}.al-hitline{background:#fff6bf!important;color:#2a2118}`;document.head.append(st);
  st.textContent+=`
.al-fav .al-acts{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px!important}
.al-fav .al-acts button,.al-fav .gm-extra button,.al-fav .gm-rec>summary,.al-fav .gm-link{font:12px/1.6 Vazirmatn,sans-serif!important;min-height:34px!important;height:auto!important;margin:0!important;padding:4px 6px!important;border-radius:10px!important;border:1px solid var(--border,#dfd7c8)!important;background:var(--surface,#fffdf9)!important;box-shadow:none!important}
.al-fav .gm-extra{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px}.al-fav .gm-extra>button{flex:1}.al-fav .gm-rec{margin:0 0 6px;padding:0;border:0;box-shadow:none}.al-fav .gm-rec>summary{text-align:center}.al-fav .gm-link{display:block;width:100%;text-align:center;margin-bottom:6px!important}`;
  window.atlasUp=upFor;window.atlasPick={lines,saveBtns};
  // نشانی گنجور شعرِ پسندیده: اول از آثار دانلودشده، وگرنه از جست‌وجوی گنجور
  const bare=s=>String(s).replace(/[^\p{L}\p{N}]/gu,"");
  const findUrl=async f=>{
    const line=f.text.split("\n")[0];
    try{const L=window.atlasLib,poet=bare(f.title.split(/ [·»] /)[0]);
      for(const m of await L.metas()){if(bare(m.name)!==poet||!L.load)continue;
        const q=(await L.load(m.id)).poems.find(q=>bare(q.fullTitle)===bare(f.title));if(q)return q.fullUrl}}catch{}
    // XHR تا روی نتایج و دسته‌های صفحهٔ جست‌وجو اثر نگذارد
    return new Promise(done=>{const x=new XMLHttpRequest();x.open("GET","https://api.ganjoor.net/api/ganjoor/poems/search?pageNumber=1&pageSize=20&term="+encodeURIComponent(line));x.timeout=15000;
      x.onload=()=>{try{const d=JSON.parse(x.responseText);done((d.items||d).find(i=>bare(i.fullTitle)===bare(f.title))?.fullUrl||"")}catch{done("")}};
      x.onerror=x.ontimeout=()=>done("");x.send()})};
  const links=async(d,f,data)=>{
    const wrap=document.createElement("div"),end=document.createElement("span");wrap.textContent="در حال یافتن خوانش‌ها…";d.append(wrap);
    const url=await findUrl(f);wrap.textContent="";
    const rec=url&&window.atlasPoemTools?.(url,f.title,f.text.split("\n")).querySelector(".gm-rec");
    if(rec)wrap.append(rec);else wrap.append(Object.assign(document.createElement("small"),{textContent:"خوانش گنجور برای این شعر پیدا نشد (یا اینترنت قطع است)."}));
    wrap.append(end);if(url)await window.atlasMusicFor?.(url,end,data);
    if(!wrap.querySelector(".gm-link")){const b=document.createElement("button");b.type="button";b.className="gm-link";b.textContent="🎵 رفتن به شعر و موسیقی";b.onclick=()=>{document.querySelector(".gm-home button")?.click();const w=[...document.querySelectorAll(".gm:not(.gm-view)")].pop();if(w)w.style.zIndex=10002};end.before(b)}
  };
  const list=()=>{
    const box=document.createElement("div");box.className="atlas-favs al-fav";box.style.cssText="position:fixed;inset:0;z-index:9998;overflow:auto;direction:rtl;padding:14px;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a)";
    const opened=new Set();
    const draw=()=>{const up=box.querySelector(":scope>.al-up");box.textContent="";if(up)box.append(up);const x=document.createElement("button");x.className="small";x.textContent="بستن";x.onclick=()=>box.remove();const h=document.createElement("h2");h.textContent="♥ پسندها";box.append(x,h);
      const all=read();if(!all.length)box.append("هنوز چیزی پسند نکرده‌اید.");
      const author=f=>{const p=f.title.split(/ [·»] /);return p[0]==="فال حافظ"?"حافظ":p[0]||"سایر"},groups=new Map();
      for(const f of all){const a=author(f);if(!groups.has(a))groups.set(a,[]);groups.get(a).push(f)}
      const card="background:var(--surface,#fffdf9);border:1px solid var(--border,#dfd7c8);border-radius:14px;padding:12px;margin:8px 0";
      for(const[name,items]of[...groups].sort((a,b)=>a[0].localeCompare(b[0],"fa"))){
        const g=document.createElement("details"),gt=document.createElement("summary");g.style.cssText=card;g.open=opened.has(name);g.ontoggle=()=>g.open?opened.add(name):opened.delete(name);gt.textContent=name+" — "+items.length.toLocaleString("fa-IR")+" پسندیده";g.append(gt);
        for(const f of items){const d=document.createElement("details"),t=document.createElement("summary"),v=lines(f.title,f.text.split("\n")),p=v.box;d.style.cssText=card;t.textContent=f.text.split("\n")[0].slice(0,50);p.style.lineHeight="2.2";p.prepend(Object.assign(document.createElement("small"),{textContent:f.title+" — برای انتخاب، روی مصرع‌ها بزنید."}));
          const acts=tools(v.d,add=>{saveBtns(add,v.d,f.text);add("حذف از فهرست",()=>{toggle(f);draw()})});acts.className="al-acts";d.append(t,p,acts,window.atlasPoemTools?.("",f.title,f.text.split("\n"))||"");d.addEventListener("toggle",()=>{if(d.open&&!d.dataset.links){d.dataset.links=1;links(d,f,v.d)}});g.append(d)}
        box.append(g)}};
    draw();document.body.append(box);upFor(box);
  };
  const merge=l=>{if(!Array.isArray(l))return;const all=read(),have=new Set(all.map(f=>f.id));for(const f of l)if(typeof f?.text==="string"){const k=id(f.text);if(!have.has(k)){have.add(k);all.push({id:k,title:String(f.title||""),text:f.text})}}try{localStorage.setItem("atlas_favorites",JSON.stringify(all))}catch{alert("حافظه پر است؛ پسندها وارد نشدند.")}};
  window.atlasFav={bind,tools,list,all:read,merge};
})();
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
    if(!/(ncx|bio\.xhtml|cat[^/]*\.xhtml)$/.test(name))continue;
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
const ORDER=`حافظ|سعدی|مولانا|فردوسی|خیام|عطار|نظامی|ناصر خسرو|سنایی|پروین اعتصامی|شهریار|بیدل دهلوی|صائب تبریزی|سهراب سپهری|فروغ فرخزاد|نیما یوشیج|احمد شاملو|ایرج میرزا|باباطاهر|عین‌القضات همدانی|خاقانی|انوری|عبید زاکانی|ابوسعید ابوالخیر|عراقی|ناصرخسرو|اقبال لاهوری|ملک‌الشعرا بهار|فریدون مشیری|مهدی اخوان ثالث|رهی معیری|سیمین بهبهانی|سیاوش کسرایی|پرویز ناتل خانلری|محمدرضا شفیعی کدکنی|جامی|خواجه عبدالله انصاری|غزالی|بیهقی|امیرخسرو دهلوی|خواجوی کرمانی|رودکی|منوچهری|فرخی سیستانی|مسعود سعد سلمان|ظهیر فاریابی|وحشی بافقی|محتشم کاشانی|عارف قزوینی|شیخ بهایی|شیخ محمود شبستری|شاه نعمت‌الله ولی|باباافضل کاشانی|حکیم سبزواری|فیض کاشانی|فخرالدین اسعد گرگانی|سلمان ساوجی|قطران تبریزی|کمال خجندی|ابوالفرج رونی|عنصری|اسدی توسی|دقیقی|هجویری|خواجه نصیرالدین طوسی|نظامی عروضی|نصرالله منشی|عنصرالمعالی|نظامی قاری|نجم‌الدین رازی|میرداماد|قائم‌مقام فراهانی|میرزا آقاخان کرمانی|صادق هدایت|بدیع‌الزمان فروزانفر|صادق سرمد|فرخی یزدی|میرزاده عشقی|یغمای جندقی|وحیدالزمان قزوینی|هاتف اصفهانی|فروغی بسطامی|فتحعلی‌شاه|آذر بیگدلی|قاسم انوار|نسیمی|فضولی|نظیری نیشابوری|کلیم|عرفی|طالب آملی|غالب دهلوی|غنی کشمیری|نادر نادرپور|خلیل‌الله خلیلی|امیرعلیشیر نوایی|شاه اسماعیل صفوی|حزین لاهیجی|صائب|صوفی محمد هروی|اوحدی مراغه‌ای|کمال‌الدین اسماعیل|مجیرالدین بیلقانی|جمال‌الدین عبدالرزاق|اثیر اخسیکتی|ادیب الممالک|ادیب صابر|ازرقی هروی|عثمان مختاری|سوزنی سمرقندی|وطواط|ابن یمین|هلالی جغتایی|همام تبریزی|اوحدالدین کرمانی|شمس مغربی|قاآنی|صفی علیشاه|ملا احمد نراقی|عمعق بخاری|عیوقی|سراج قمری|سید حسن غزنوی|سیف فرغانی|ناصر بخارایی|ظهیری سمرقندی|فلکی شروانی|فصیحی هروی|رضی‌الدین آرتیمانی|عمان سامانی|وحدت کرمانشاهی|شیون فومنی|پژمان بختیاری|محمدعلی بهمنی|حمید مصدق|فاضل نظری|رضاقلی‌خان هدایت|دولتشاه سمرقندی|جنید شیرازی|جهان ملک خاتون|مهستی گنجوی|عایشه مقریه|جویای تبریزی|خیالی بخارایی|طغرای مشهدی|طغرل احراری|سلیم تهرانی|رفیق اصفهانی|مشتاق اصفهانی|سحاب اصفهانی|طبیب اصفهانی|نشاط اصفهانی|صفای اصفهانی|صفایی جندقی|صغیر اصفهانی|غروی اصفهانی|محیط قمی|حکیم نزاری|مجد همگر|مجذوب تبریزی|قصاب کاشانی|وفایی شوشتری|وفایی مهابادی|عبداللطیف بیرجندی|آیتی بیرجندی|اشراق بیرجندی|باقر فداغی لارستانی|امیر پازواری|فایز|ساغر کنگاوری|شاطر عباس صبوحی|کارو|کاوه سوخک لاری|کوهی|صابر همدانی|صامت بروجردی|شاکر بخارایی|رونقی بخارایی|سپهری بخارایی|نوعی خبوشانی|یوسف خوسفی|ابن حسام خوسفی|ابن عماد|محمد بن منور|محمد بن مخلد سگزی|محمد وصیف سگزی|محمود وراق هروی|حمیدالدین بلخی|شهید بلخی|ابوالمؤید بلخی|ابوسلیک گرگانی|ابوحفص سغدی|ابوطیب مصعبی|ابوالحسن فراهانی|ابوالحسین خارجی|ابوالعلاء شوشتری|ابواسحاق جویباری|بسام کرد|بلعمی|حنظله بادغیسی|فیروز مشرقی|لبیبی|کسایی|مسعودی مروزی|ایرانشان|سراینده فرامرزنامه|سعدالدین وراوینی|محمد کوسج|داوود ملک‌زاده|احمد برمکی|احمد پروین|بلند اقبال|بهرام سالکی|سبحان گنجی|شیوا فرازمند|سید حامد احمدی|سید حمیدرضا برقعی|محمدحسن بارق شفیعی|مصطفی مجیدی|علی اشتری|عمادی شهریاری|عماد خراسانی|مهدی سهیلی|کامبیز صدیقی کسمایی|میلی|نجمه زارع|افسر کرمانی|افسرالملوک عاملی|آشفته شیرازی|ترکی شیرازی|ترکی کشی|جلال عضد|حاجب شیرازی|حیدر شیرازی|حسین خوارزمی|خالد نقشبندی|شاهدی|صانع بلخی|عبدالرحیم حائری|عبدالقهار عاصی|عبدالواسع جبلی|عبادی مروزی|عبدالقادر گیلانی|روح عطار|سلیمی جرونی|سعیدا|سلطان باهو|رشحه|فرالاوی|فنودی|فیاض لاهیجی|ناصر بجه‌ای|نورس دماوندی|نعیم فراشری|نورعلیشاه|واعظ قزوینی|واقف لاهوری|طخاری|مرادی`;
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
let cat,off=0,more=false,paging=false,only="",facets=new Map(),gen=0,partial=false,progress="",source="",pool=new Map(),drawn=0;
const catalog=async()=>cat||=await net("../atlas-epub/epub/list.json").then(r=>r.ok?r.json():undefined).catch(()=>undefined);
const hid=n=>-[...key(n)].reduce((h,c)=>(h*31+c.charCodeAt(0))%1e9,7);
async function grab(c){
  const r=await net("../atlas-epub/epub/"+c.file);if(!r.ok)throw Error("دانلود "+c.name+" انجام نشد");
  const p=await parse(await r.blob()),x=meta(p),m=await metas();
  p.id=x.id=m.find(y=>key(y.name)===key(p.name))?.id??match(x,poetList())?.id??-p.poems[0].id;
  await run("p","readwrite",s=>s.put(p));await run("m","readwrite",s=>s.put(x));return x;
}
const squash=s=>key(s).replace(/[\s‌]/g,"");let flat;
const rankOf=n=>{flat||=ORDER.split("|").map(squash);const s=squash(n);let i=flat.indexOf(s);if(i<0){const k=key(n);i=ORDER.split("|").findIndex(r=>k.startsWith(key(r)+" ")||key(r).endsWith(" "+k))}return i<0?1e4:i};
window.atlasRank=rankOf;window.atlasBio=async file=>{const r=await net("../atlas-epub/epub/"+file);if(!r.ok)return"";const f=await unzip(await r.blob()),k=Object.keys(f).find(k=>k.endsWith("bio.xhtml"));return k?ent(f[k].replace(/^[\s\S]*?<body[^>]*>/,"").replace(/<h\d[\s\S]*?<\/h\d>/g,"")):""};window.atlasLib={metas,load,grab,catalog,key,refresh:loadPoets};
window.fetch=async(input,opt)=>{
  const url=String(input?.url||input);
  if(!url.startsWith(API))return net(input,opt);
  const u=new URL(url),path=u.pathname.replace("/api/ganjoor",""),q=u.searchParams;
  let local=[];try{local=await metas()}catch{}
  if(path==="/poets"){
    let d=poetList();if(!d.length)try{d=await loadPoets(opt)}catch{}
    for(const c of[...local,...(await catalog()||[])])if(!match(c,d))d.push({id:hid(c.name),name:c.name,fullUrl:c.slug||""});
    return json(d);
  }
  const id=path.match(/^\/poem\/(\d+)$/)?.[1];
  if(id)return seen.has(+id)?json(seen.get(+id)):net(input,opt);
  if(path!=="/poems/search"&&path!=="/poem/random")return net(input,opt);
  const pid=q.get("poetId"),any=!pid||pid==="0";
  let mine=window.atlasOnline?[]:any?local:local.filter(p=>[realId(p),p.id,hid(p.name)].map(String).includes(pid));
  if(!mine.length&&!any&&!window.atlasOnline){
    const list=poetList(),c=(await catalog()||[]).find(c=>String(hid(c.name))===pid||String(match(c,list)?.id)===pid);
    if(c&&(+pid<0||!navigator.onLine))mine=[await grab(c)];
  }
  if(!mine.length&&!navigator.onLine)throw Error("این محتوا هنوز دانلود نشده است");
  if(path==="/poem/random"){if(!mine.length)return net(input,opt);const x=mine[Math.random()*mine.length|0],p=await load(x.id);return json(give(p.poems[Math.random()*p.poems.length|0],x))}
  const squeeze=t=>norm(t).replace(/ /g,""),parts=(q.get("term")||"").split(/[،,]+/).map(squeeze);
  const keep=(name,id,make)=>{let m=pool.get(name);if(!m)pool.set(name,m=new Map());if(m.size<200)m.set(id,make)};
  const add=(name,id)=>{let f=facets.get(name);if(!f)facets.set(name,f=new Set());if(f.size<201)f.add(id)};
  source=mine.length?"جست‌وجو در محتوای آفلاین ("+mine.length.toLocaleString("fa-IR")+" اثر دانلودشده)":"";
  if(!mine.length){
    const all=[];
    for(let page=1;page<=2;page++){
      q.set("pageNumber",page);q.set("pageSize",100);
      const r=await net(u.href,opt);if(!r.ok){if(page===1)return r;break}
      const d=await r.json(),items=d.items||d;all.push(...items);if(items.length<100)break;
    }
    const nameOf=it=>String(it.fullTitle||it.poet?.name||"سایر").split(" » ")[0];
    for(const it of all){add(nameOf(it),it.id);keep(nameOf(it),it.id,()=>it)}
    partial=all.length>=200;nav();
    return json(all.filter(it=>!only||nameOf(it)===only));
  }
  const pos=x=>{const i=rank.indexOf(key(x.name));return i<0?1e4:i};
  const list=mine.filter(x=>!only||x.name===only).sort((a,b)=>pos(a)-pos(b)),hits=[],mineGen=gen,mineOnly=only;
  return new Promise((ok,no)=>{
    let sent=false;
    const send=()=>{if(sent)return;sent=true;more=!only&&total>off+200;nav(!only);ok(json(hits.map(([m,x])=>give(m,x))))};
    let total=0;
    (async()=>{
      let n=0;
      for(const x of list){
        if(mineGen!==gen)break;
        const p=await load(x.id);
        if(!p.idx){p.idx=p.poems.map(m=>squeeze(m.verses.join(" ")+" "+m.title));await run("p","readwrite",s=>s.put(p))}
        let c=0;
        for(let i=0;i<p.poems.length&&c<201;i++){
          if(!parts.every(w=>p.idx[i].includes(w)))continue;
          c++;add(x.name,p.poems[i].id);{const m=p.poems[i];keep(x.name,m.id,()=>give(m,x))}
          if(c<=200){if(total>=off&&hits.length<200)hits.push([p.poems[i],x]);total++}
        }
        if(!mineOnly)progress=++n<list.length?"در حال بررسی "+n.toLocaleString("fa-IR")+" از "+list.length.toLocaleString("fa-IR"):"";
        if(hits.length>=200)send();
        if(!mineOnly){if(Date.now()-drawn>1500){drawn=Date.now();draw()}await new Promise(r=>setTimeout(r))}
      }
      send();if(mineGen===gen&&only===mineOnly){more=!only&&total>off+200;nav()}
    })().catch(e=>{progress="";if(!sent)no(e)});
  });
};
function show(){
  const names=only?[only]:[...pool.keys()].sort((a,b)=>place(a)-place(b));
  const list=names.flatMap(n=>[...(pool.get(n)?.values()||[])]);
  more=list.length>off+200;
  window.atlasShow?.(list.slice(off,off+200).map(make=>make()));draw();
}
const place=name=>{const k=key(name);let i=rank.indexOf(k);if(i<0)i=rank.findIndex((r,j)=>name.startsWith(ORDER.split("|")[j]+" "));return i<0?1e4:i};
function draw(){
  const anchor=document.getElementById("ganjoorSearchBtn"),after=document.querySelector(".stats-panel")||anchor;if(!after)return;
  let box=document.getElementById("atlasNav");
  if(!box){box=document.createElement("div");box.id="atlasNav";box.style.cssText="direction:rtl;margin:10px 0";after.after(box)}
  const keep=document.getElementById("atlasTabs")?.scrollLeft||0;
  box.textContent="";
  if(!facets.size)return;
  const make=(label,on,fn)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="flex:0 0 auto;white-space:pre;line-height:1.6;padding:8px 14px;font:inherit;border:1px solid var(--border,#dfd7c8);border-bottom:3px solid "+(on?"var(--gold,#b08d57)":"var(--border,#dfd7c8)")+";border-radius:12px 12px 0 0;background:"+(on?"var(--accent,#2c4a3e);color:#fff":"var(--surface,#fffdf9);color:var(--text,#1f1d1a)");b.onclick=fn;return b};
  const tabs=document.createElement("div");tabs.id="atlasTabs";tabs.style.cssText="display:flex;gap:4px;overflow-x:auto;padding-bottom:2px;border-bottom:2px solid var(--accent,#2c4a3e)";
  const pick=name=>()=>{only=name;off=0;show()};
  tabs.append(make("همه",!only,pick("")));
  for(const[name,ids]of[...facets].sort((a,b)=>place(a[0])-place(b[0])||a[0].localeCompare(b[0],"fa"))){const c=window.atlasCentury?.(name);tabs.append(make(name+" ("+(ids.size>200?"+۲۰۰":ids.size.toLocaleString("fa-IR"))+")"+(c&&!c.startsWith("سایر")?"\n"+c:""),only===name,pick(name)))}
  box.append(tabs);tabs.scrollLeft=keep;
  const note=[source,progress||(partial?"دسته‌ها بر پایهٔ ۲۰۰ نتیجهٔ اول":"")].filter(Boolean).join(" · ");
  if(note){const n=document.createElement("small");n.textContent=note;n.style.cssText="display:block;height:1.8em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis";box.append(n)}
  const pages=document.createElement("div");pages.style.cssText="display:flex;justify-content:center;gap:6px;margin-top:6px";
  if(off>0)pages.append(make("→ ۲۰۰ مورد قبلی",false,()=>{off-=200;show()}));
  if(more)pages.append(make("۲۰۰ مورد بعدی ←",false,()=>{off+=200;show()}));
  box.append(pages);
}
function nav(){draw()}
document.addEventListener("click",e=>{if(e.target.closest?.("#smartReset")){gen++;pool=new Map();facets=new Map();only="";off=0;more=false;draw()}});
document.addEventListener("click",e=>{if(!paging&&e.target.closest?.("#ganjoorSearchBtn")){off=0;only="";more=false;facets=new Map();gen++;partial=false;progress="";pool=new Map();draw();const b=document.getElementById("atlasNav");if(b)b.textContent=""}},true);
addEventListener("DOMContentLoaded",()=>{
  const el=(tag,text,cls,click)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;if(click)e.onclick=click;return e};
  const fa=n=>n.toLocaleString("fa-IR");
  const css=el("style",`.of-open{background:var(--accent,#2c4a3e);color:#fff;border:1px solid var(--gold,#b08d57);border-radius:24px;padding:6px 14px;font:inherit}.of .bar{display:flex;justify-content:space-around;padding-top:8px}.of .bar button{width:44px;height:44px;border-radius:50%;padding:0;border:1px solid var(--gold,#b08d57)}.of .bar button:disabled{opacity:.3}
.of{position:fixed;inset:0;z-index:9999;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);display:flex;flex-direction:column;padding:12px;direction:rtl;font-family:Vazirmatn,Tahoma,sans-serif}.of[hidden],.of [hidden]{display:none}
.of header{display:flex;justify-content:space-between;align-items:center;gap:8px}.of h2{color:var(--accent,#2c4a3e);margin:0;font:1.3rem Gulzar,serif;line-height:2}.of input{padding:10px;border-radius:12px;border:1px solid var(--gold,#b08d57);font:inherit;margin:8px 0}
.of main{overflow:auto;flex:1}.of .row{display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--surface,#fffdf9);border:1px solid var(--border,#dfd7c8);border-radius:14px;padding:12px;margin:6px 0}.of .row span{flex:1}.of details button,.lib-nav button{margin:3px}.of button.on{background:var(--gold,#b08d57)}.lib-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr;gap:8px}.lib-card{display:flex;flex-direction:column;gap:4px;text-align:center;background:var(--surface,#fffdf9);border:1px solid var(--border,#dfd7c8);border-radius:14px;padding:6px}.lib-face{position:relative;aspect-ratio:1;display:grid;place-items:center;font-size:2rem;border-radius:10px;overflow:hidden;background:#b08d5722}.lib-face img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.lib-name{flex:1;line-height:1.7}.lib-grid .lib-name{min-height:3.4em;font-size:.85rem}.lib-list .lib-card{flex-direction:row;align-items:center;margin:6px 0;text-align:right}.lib-list .lib-face{width:56px;flex:none}.lib-list .lib-name{min-width:0}.lib-nav{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px;padding:10px 0}.of small{color:var(--muted,#665f55);margin-inline-start:8px}
.of button{background:var(--accent,#2c4a3e);color:#fff;border:0;border-radius:10px;padding:6px 14px;font:inherit}.of button.del{background:none;color:var(--danger,#8b2e2e)}.of .poem{font-family:'Noto Naskh Arabic',serif;text-align:center;line-height:2.2}.of .poem p{margin:0}.of .poem p:nth-child(even){margin-bottom:14px}`);
  const open=el("button","📚 شاعران و کتابخانه","of-open"),box=el("div","","of");box.hidden=true;
  const head=el("header"),title=el("h2"),back=el("button"),find=el("input"),all=el("button","دانلود همه"),msg=el("small"),main=el("main");
  find.type="search";find.placeholder="نام نویسنده/شاعر";head.append(title,back);box.append(head,find,all,msg,main);
  let catalog=[],busy=false,stop=false,size=19;
  const screen=(t,onBack,list)=>{box.atlasTrail=null;title.textContent=t;back.textContent=onBack?"بازگشت":"بستن";back.onclick=onBack||(()=>document.querySelector(".gm-view")?box.hidden=true:location.reload());find.hidden=all.hidden=msg.hidden=!list;main.textContent="";main.scrollTop=0;box.querySelector(".bar")?.remove()};
  const row=(text,note,click,btn)=>{const r=el("div","","row"),s=el("span",text,"",click);if(note)s.append(el("small",note));r.append(s);if(btn)r.append(btn);main.append(r)};
  const save=async file=>{const p=await parse(file),m=await metas(),x=meta(p);p.id=x.id=m.find(y=>key(y.name)===key(p.name))?.id??match(x,poetList())?.id??-p.poems[0].id;await run("p","readwrite",s=>s.put(p));await run("m","readwrite",s=>s.put(x));};
  const get=async c=>{const r=await fetch("../atlas-epub/epub/"+c.file);if(!r.ok)throw Error(r.status);await save(await r.blob())};
  let page=0;
  // کادر جست‌وجوی صفحه‌ی اول، درون بخش کتابخانه
  const sc=document.createElement("style");
  sc.textContent=`.of-search{display:block;width:100%;box-sizing:border-box;margin:6px 0 14px;padding:14px 18px;border:2.5px solid var(--gold,#b08d57);border-radius:999px;background:var(--surface,#fff);color:inherit;opacity:.9;font:inherit;font-size:.9rem;text-align:right;box-shadow:0 10px 30px rgba(0,0,0,.08);cursor:text;flex:none}
body.lib-search .hero-header,body.lib-search footer{display:none!important}body.lib-search #smart{margin-top:30vh;transition:margin .4s}body.lib-search #smart.done{margin-top:12px}
.of-return{display:none;position:fixed;top:calc(8px + env(safe-area-inset-top,0px));inset-inline-start:8px;z-index:170;border-radius:999px}body.lib-search .of-return{display:block}`;
  document.head.append(sc);
  const leave=()=>{document.body.classList.remove("lib-search");window.atlasOpenLib()};
  const ret=el("button","→ بازگشت","of-return");ret.type="button";ret.onclick=leave;document.body.append(ret);
  const searchBox=id=>{const b=el("button",id!=null?"واژه، مضمون یا شعر در آثار این شاعر":"شعر، واژه، مضمون","of-search");b.type="button";b.onclick=()=>{
    const from=b.getBoundingClientRect();box.hidden=true;document.body.classList.add("lib-search");
    document.getElementById("smartReset")?.click();
    if(id!=null)window.atlasPickPoet?.(String(id));
    scrollTo(0,0);
    const smart=document.getElementById("smart");if(!smart)return;
    const to=smart.getBoundingClientRect();
    smart.animate?.([{transform:`translateY(${from.top-to.top}px)`,opacity:.4},{transform:"none",opacity:1}],{duration:550,easing:"cubic-bezier(.2,.8,.2,1)"});
    document.getElementById("smartQ")?.focus({preventScroll:true});
  };return b};
  let direct=false;
  async function home(){
    if(direct){box.hidden=true;return}
    screen("✒️ شاعران و کتابخانه",null,true);
    main.append(searchBox());
    const have=await metas(),got=c=>have.find(p=>key(p.name)===key(c.name)),term=key(find.value),poets=poetList();
    const items=[...catalog,...have.filter(p=>!catalog.some(c=>key(c.name)===key(p.name)))].sort((a,b)=>rankOf(a.name)-rankOf(b.name)||a.name.localeCompare(b.name,"fa")).filter(c=>key(c.name).includes(term));
    all.hidden=!catalog.some(c=>!got(c))&&!busy;main.textContent="";
    const per=+localStorage.getItem("atlas_per")||20,view=localStorage.getItem("atlas_view3")||"grid",last=Math.max(0,Math.ceil(items.length/per)-1);page=Math.min(page,last);
    const set=el("details"),pick=(k,v,t,on)=>set.append(el("button",t,on?"on":"",()=>{localStorage.setItem(k,v);page=0;home()}));set.append(el("summary","⚙ تنظیمات"));
    pick("atlas_view3","grid","▦ مربعی",view==="grid");pick("atlas_view3","list","☰ لیست",view==="list");main.append(set);
    const grid=el("div","","lib-"+view);main.append(grid);
    for(const c of items.slice(page*per,(page+1)*per)){
      const p=got(c),card=el("div","","lib-card"),img=match(p||c,poets)?.imageUrl;
      const face=el("div",c.name[0],"lib-face");if(img){const i=el("img");i.loading="lazy";i.alt="";i.src=new URL(img,API).href;i.onerror=()=>i.remove();face.append(i)}
      const show=async()=>{if(p)return read(p);msg.hidden=false;msg.textContent="ابتدا «دانلود» را بزنید."};face.onclick=show;
      card.append(face,el("span",c.name,"lib-name",show));
      if(!p){const b=el("button","⬇ دانلود","",async()=>{b.disabled=true;b.textContent="…";try{await get(c);home()}catch{b.disabled=false;b.textContent="⬇ دوباره"}});card.append(b)}
      else card.append(el("button","🗑 حذف","",async()=>{if(!confirm("کتاب «"+c.name+"» از گوشی حذف شود؟ بعداً می‌توانید دوباره دانلودش کنید."))return;await del(p.id);home()}));
      grid.append(card)}
    const nav=el("div","","lib-nav"),go=d=>()=>{page+=d;home();main.scrollTop=0};
    const prev=el("button","قبلی","",go(-1)),next=el("button","بعدی","",go(1));prev.disabled=!page;next.disabled=page>=last;
    nav.append(prev,el("span",fa(page+1)+" از "+fa(last+1)),next);
    for(const n of[10,20,50])nav.append(el("button",fa(n)+" تایی",per===n?"on":"",()=>{localStorage.setItem("atlas_per",n);page=0;home()}));
    main.append(nav);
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
  async function read(x,target){
    const poems=(await load(x.id)).poems.sort((a,b)=>a.id-b.id).map(m=>({...m,path:m.fullTitle.split(" » ").slice(1,-1).join(" - ").split(" - ").filter(Boolean)}));
    // دسته‌بندی بر پایهٔ نشانی گنجور تا باب‌ها و بخش‌ها داخل کتاب خودشان باشند
    const BOOK={golestan:"گلستان",boostan:"بوستان",divan:"دیوان اشعار",mavaez:"مواعظ",masnavi:"مثنوی معنوی",shams:"دیوان شمس",shahname:"شاهنامه"},ORD=Object.values(BOOK);
    for(const m of poems){const b=BOOK[(m.fullUrl||"").split("/")[2]];if(b)m.path=[b,...m.path.filter(s=>s!==b)]}
    const trail=path=>[...(direct?[]:[["شاعران",home]]),[x.name,()=>folder([])],...(direct?[["آثار",()=>folder([])]]:[]),...path.map((s,i)=>[s,()=>folder(path.slice(0,i+1))])];
    const folder=(path,limit=7,abc=false)=>{
      screen(path.at(-1)||x.name,path.length?()=>folder(path.slice(0,-1)):home);
      box.atlasTrail=trail(path);
      for(const m of poems)if(/^\s*(ال)?مجلس(\s|$)/.test(m.path[0]||""))m.path=["مجالس سبعه",...m.path];
      const tree=window.atlasNav?.group?.(match(x,poetList())?.id??x.id,()=>{if(!path.length&&title.textContent===x.name)folder(path,limit,abc)})||{};
      for(const m of poems){const up=m.path[0]&&tree[window.atlasNav.norm(m.path[0])];if(up&&window.atlasNav.norm(up)!==window.atlasNav.norm(m.path[0]))m.path=[up,...m.path]}
      const inside=poems.filter(m=>path.every((s,i)=>m.path[i]===s)),subs=new Map();
      if(!path.length){const id=match(x,poetList())?.id??x.id;
        if(!direct)main.append(searchBox(id));
        if([...new Set(poems.map(m=>m.path[0]).filter(Boolean))].length>1)main.append(el("button",abc?"ترتیب: الفبایی":"ترتیب: بیشترین","al-sort",()=>folder(path,limit,!abc)))}
      for(const m of inside){const s=m.path[path.length];if(s)subs.set(s,(subs.get(s)||0)+1)}
      const list=[...subs];
      const ords="اول|دوم|سوم|چهارم|پنجم|ششم|هفتم|هشتم|نهم|دهم".split("|"),arab="الاول|الثانی|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر".split("|");
      const num=t=>{if(/ و /.test(t))return 0;const w=t.replace(/[\u064B-\u065F]/g,"").replace(/[أإ]/g,"ا").replace(/ي/g,"ی").trim().split(/\s+/).pop();return w==="نخست"?1:ords.indexOf(w)+1||arab.indexOf(w)+1};
      if(path.length&&list.every(a=>num(a[0])))list.sort((a,b)=>num(a[0])-num(b[0]));if(!path.length)list.sort((a,b)=>abc?a[0].localeCompare(b[0],"fa"):b[1]-a[1]);
      list.slice(0,path.length?limit:list.length).forEach(([s,n])=>{row("📖 "+s,fa(n),()=>folder([...path,s]));window.atlasNav?.hint(main.lastChild,s)});
      const here=inside.filter(m=>m.path.length===path.length);
      here.slice(0,limit).forEach((m,i)=>{row(m.title,m.verses[0]?.slice(0,30),()=>poem(here,i,path));window.atlasNav?.clamp(main.lastChild,m.title)});
      const rest=Math.max(here.length-limit,path.length?list.length-limit:0);
      if(rest>0)main.append(el("button","⌄ "+fa(rest)+" مورد دیگر","al-more",()=>{const y=main.scrollTop;folder(path,limit+(limit<50?50:200),abc);main.scrollTop=y}));
      if(!path.length)main.append(el("button","حذف این شاعر از گوشی","al-del",async()=>{
        if(!confirm("مطمئنید قصد پاک کردن «"+x.name+"» را از اپ دارید؟"))return;
        const keep={};for(const k of["p","m"])keep[k]=await run(k,"readonly",st=>st.get(x.id));
        await del(x.id);home();
        window.atlasNav?.undo(x.name,async()=>{for(const k of["p","m"])if(keep[k])await run(k,"readwrite",st=>st.put(keep[k]));home()})}));
    };
    const poem=(list,i,path)=>{
      const m=list[i];screen(m.title,()=>folder(path,i+100));box.atlasTrail=[...trail(path),[m.title]];
      const v=window.atlasPick.lines(m.fullTitle,m.verses),t=v.box;t.classList.add("poem");t.style.fontSize=size+"px";
      const text={toString:()=>m.fullTitle+"\n\n"+v.d.text};
      const copy=()=>window.atlasCopy(String(text));
      const go=d=>{if(list[i+d])poem(list,i+d,path)};
      const bar=el("div","","bar"),btn=(icon,label,fn,off)=>{const b=el("button",icon,"",fn);b.setAttribute("aria-label",label);b.disabled=!!off;bar.append(b)};
      btn("❯","قبلی",()=>go(-1),!i);
      btn("⧉","کپی",copy);
      btn("➦","ارسال",()=>navigator.share?navigator.share({text:String(text)}).catch(()=>{}):copy());
      btn("A+","بزرگ‌تر",()=>{size+=2;t.style.fontSize=size+"px"});
      btn("A−","کوچک‌تر",()=>{size-=2;t.style.fontSize=size+"px"});
      btn("❮","بعدی",()=>go(1),i>=list.length-1);
      let x0,y0;
      t.ontouchstart=e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY};
      t.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*2)go(dx>0?1:-1)};
      t.style.minHeight="100%";main.append(window.atlasFav.tools(v.d,add=>window.atlasPick.saveBtns(add,v.d,m.verses.join("\n"))),window.atlasPoemTools?.(m.fullUrl,m.fullTitle,m.verses)||"",t);box.querySelector(".bar")?.remove();box.append(bar);window.atlasMusicFor?.(m.fullUrl,t,v.d);
    };
    const clean=u=>String(u||"").replace(/^https?:\/\/[^/]+/,"").replace(/\/+$/,""),m=target&&poems.find(y=>clean(y.fullUrl)===clean(target));
    if(m){const here=poems.filter(y=>y.path.join("/")===m.path.join("/"));poem(here,here.indexOf(m),m.path)}else folder([]);
  }
  find.oninput=()=>{page=0;home()};window.atlasOpenLib=()=>{direct=false;open.click()};
  window.atlasOpenPoet=async(c,url)=>{const find1=async()=>(await metas()).find(p=>key(p.name)===key(c.name));const p=await find1()||await window.atlasLib.grab(c.file?c:(await catalog()||[]).find(x=>key(x.name)===key(c.name)));direct=true;box.hidden=false;find.hidden=all.hidden=msg.hidden=true;await read(p,url);if(url)box.animate?.([{opacity:0,transform:"translateY(24px)"},{opacity:1,transform:"none"}],{duration:450,easing:"ease-out"})};open.style.display="none";
  open.onclick=async()=>{box.hidden=false;navigator.storage?.persist?.();
    try{catalog=await(await fetch("../atlas-epub/epub/list.json")).json();msg.textContent=""}catch{msg.textContent="فهرست دانلود در دسترس نیست."}
    loadPoets().catch(()=>{});home()};
  document.head.append(css);document.body.append(box);window.atlasUp(box);(document.querySelector(".hero-toolbar-right")||document.body).append(open);
  const add=[...document.querySelectorAll("button")].find(b=>b!==open&&/ثبت (شعر|متن)/.test(b.textContent));
  const favBtn=el("button","♥ پسندها","",()=>window.atlasFav.list());
  if(add){open.textContent="+ محتوای آفلاین";const group=el("div");group.style.cssText="display:inline-flex;align-items:stretch;max-width:100%;border:1px solid var(--border,#dfd7c8);border-radius:12px;overflow:hidden;background:var(--surface-2,#efeae0)";
    add.before(group);group.append(add,open,favBtn);
    for(const[i,b]of[add,open,favBtn].entries()){b.className="";b.style.cssText="margin:0;border:0;border-radius:0;box-shadow:none;background:var(--surface-2,#efeae0);color:var(--text,#1f1d1a);font:inherit;font-size:14px;font-weight:700;padding:10px;white-space:nowrap";if(i)b.style.borderInlineStart="1px solid var(--border,#dfd7c8)"}
  }else document.body.append(favBtn);
  const up=el("button","↑","",()=>scrollTo({top:0,behavior:"smooth"}));up.setAttribute("aria-label","بازگشت به بالا");up.hidden=true;
  up.style.cssText="position:fixed;bottom:20px;right:16px;z-index:9996;width:46px;height:46px;min-height:0;padding:0;border-radius:50%;background:var(--accent,#2c4a3e);color:#fff;border:1px solid var(--gold,#b08d57);font-size:22px";
  document.body.append(up);addEventListener("scroll",()=>{up.hidden=scrollY<600},{passive:true});
  const canvas=document.getElementById("shareCanvas");
  if(canvas){const sw=el("div");sw.style.cssText="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0";
    const set=c=>{window.atlasBg=c;window.atlasRedraw?.()};
    for(const c of["#fffdf9","#f3e3c3","#f8d9d0","#f4d6e6","#e4dcf5","#d5e6f7","#d3efe9","#dcefd3","#e3e3e3"]){const b=el("button","","",()=>set(c));b.type="button";b.setAttribute("aria-label","رنگ "+c);b.style.cssText="width:32px;height:32px;min-height:0;padding:0;border-radius:50%;border:1px solid #888;background:"+c;sw.append(b)}
    canvas.before(sw)}
});

addEventListener("DOMContentLoaded",()=>{
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
  const css=el("style","",`.fal,.ex{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl;font-family:Vazirmatn,Tahoma,sans-serif}
.fal{background:radial-gradient(#3d6152,#14261f);color:#f6ecd2;touch-action:none;gap:28px;padding:16px}.fal>button,.ex button{font:inherit;border-radius:22px;padding:8px 18px;border:1px solid #b08d57;background:#2c4a3e;color:#fff}
.fal .x{position:absolute;top:14px;left:14px}.book{position:relative;width:min(62vw,240px);height:min(90vw,340px);border-radius:8px;touch-action:none;border-left:16px solid #5a1f1f;border-right:16px solid #5a1f1f;box-shadow:0 24px 34px #0009,inset 0 0 26px #0006;background:repeating-linear-gradient(90deg,#f8efd8 0 3px,#c3ad7c 3px 4px)}
.book::before,.book::after{content:"";position:absolute;left:-16px;right:-16px;height:14px;background:#5a1f1f;border:1px solid #d4af5a}.book::before{top:-10px}.book::after{bottom:-10px}
.book i{position:absolute;top:4px;bottom:4px;width:8px;margin-left:-4px;left:50%;opacity:0;background:#3b2a12;border-radius:50%;box-shadow:0 0 14px 4px #ffd977;transition:width .5s,margin .5s}.book i.open{width:44px;margin-left:-22px;background:#fff6dc}
.sheet{background:#fbf4e1;color:#2a2118;border:3px double #b08d57;border-radius:14px;padding:16px;max-height:76vh;overflow:auto;width:min(92vw,420px);box-sizing:border-box;text-align:center;font-family:'Noto Naskh Arabic',serif;line-height:2.2;touch-action:pan-y;animation:fo .7s ease}@keyframes fo{from{transform:perspective(900px) rotateY(80deg);opacity:0}}
.ex{background:#0007}.ex div{background:var(--surface,#fffdf9);color:var(--text,#1f1d1a);border-radius:20px;padding:20px;width:min(84vw,320px);text-align:center;box-shadow:0 12px 40px #0006}`);
  document.head.append(css);
  async function ghazals(){
    let x=(await metas()).find(m=>key(m.name)===key("حافظ"));
    if(!x){const c=(await catalog()||[]).find(c=>key(c.name)===key("حافظ"));if(!c)throw Error("دیوان حافظ در دسترس نیست");x=await grab(c)}
    return (await load(x.id)).poems.filter(p=>p.fullTitle.includes("غزل"));
  }
  function fal(){
    const box=el("div","fal"),close=el("button","x","بستن"),book=el("div","book"),mark=el("i"),hint=el("h2","","نیت کنید"),sub=el("small","","انگشتتان را روی برگه‌ها بکشید و سپس رها کنید");
    close.onclick=()=>box.remove();book.append(mark);
    let start=null,moved=false,done=false;
    const draw=e=>{const r=book.getBoundingClientRect();mark.style.left=Math.min(92,Math.max(8,(e.clientX-r.left)/r.width*100))+"%"};
    book.onpointerdown=e=>{start=e.clientX;moved=false;book.setPointerCapture(e.pointerId);if(!done){mark.style.opacity=1;draw(e)}};
    book.onpointermove=e=>{if(start===null||done)return;if(Math.abs(e.clientX-start)>20)moved=true;draw(e)};
    book.onpointercancel=()=>{start=null};
    book.onpointerup=async()=>{if(start===null||done)return;start=null;if(!moved)return;done=true;mark.classList.add("open");hint.textContent="…";
      try{const list=await ghazals(),r=crypto.getRandomValues(new Uint32Array(1))[0],p=list[r%list.length];
        setTimeout(()=>{if(!box.isConnected)return;const sheet=el("div","sheet");sheet.append(el("h3","",p.title));for(const v of p.verses)sheet.append(el("div","",v));
          const again=el("button","","فال دوباره");again.onclick=()=>{box.remove();fal()};sheet.prepend(window.atlasFav.tools({title:"فال حافظ · "+p.title,text:p.verses.join("\n")}),window.atlasPoemTools?.(p.fullUrl,p.title,p.verses)||"");book.replaceWith(sheet);hint.remove();sub.replaceWith(again)},700);
      }catch(e){done=false;mark.classList.remove("open");hint.textContent="نیت کنید";sub.textContent="برای اولین فال به اینترنت نیاز است."}};
    box.append(close,book,hint,sub);document.body.append(box);
  }
  const rnd=[...document.querySelectorAll("button")].find(b=>b.textContent.includes("تصادفی"));
  if(rnd){const b=rnd.cloneNode();b.removeAttribute("id");b.textContent="📖 فال حافظ";b.onclick=fal;rnd.after(b)}
  let ask;
  // دو پلهٔ محافظ؛ فقط هنگام لمس کاربر ساخته می‌شوند (کروم پلهٔ بدون لمس را نادیده می‌گیرد)
  const arm=()=>{for(let n=history.state?.atlas||0;n<12;n++)history.pushState({atlas:n+1},"")};
  for(const type of["click","pointerup","touchend","keydown"])addEventListener(type,()=>{if(!ask?.isConnected&&!leaving)arm()},true);
  let leaving=false;addEventListener("popstate",()=>{
    if(leaving)return;
    const share=document.querySelector("#shareModal.open");if(share){share.classList.remove("open");return}
    const over=[...document.querySelectorAll(".atlas-favs")].filter(n=>+getComputedStyle(n).zIndex>10003).at(-1);if(over){over.querySelector("header button")?.click();return}
    const playing=document.querySelector(".gm-view:not(.min)");if(playing){playing.querySelector(".gm-minimize").click();return}
    const game=document.getElementById("gg");if(game){game.querySelector(".top button").click();return}
    const sheets=[...document.querySelectorAll(".atlas-favs")],v=sheets.map(n=>[n,+getComputedStyle(n).zIndex||0]).sort((a,b)=>a[1]-b[1]).at(-1)?.[0];
    if(v){const b=v.querySelector("header button")||v.querySelector(":scope>div>button");b?b.click():v.remove();return}
    const f=document.querySelector(".fal"),o=document.querySelector(".of:not([hidden])");
    if(f){f.remove();return}
    if(o){o.querySelector("header button").click();return}
    if(window.atlasBack?.()){arm();return}
    if(ask?.isConnected)return;
    ask=el("div","ex");const card=el("div"),say=el("p","","برای بستن، یک بار دیگر دکمهٔ بازگشت گوشی را بزنید."),stay=el("button","","می‌مانم");
    stay.style.cssText="display:inline-block;white-space:nowrap;min-width:140px;min-height:46px;line-height:1.8;letter-spacing:normal;font-size:16px;background:#2c4a3e;color:#fff";
    const done=()=>{ask.remove();leaving=false;arm()};stay.onclick=done;
    card.append(say,stay);ask.append(card);document.body.append(ask);
    const n=history.state?.atlas||0;if(n){leaving=true;history.go(-n)}
  });
});
})();
