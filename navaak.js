// «اجرای آنلاین»: نتیجه‌ها همین‌جا می‌آیند و در کادر پایین صفحه پخش می‌شوند
(()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const css=el("style");css.textContent=`.onl{width:100%;flex:0 0 auto;box-sizing:border-box;margin:6px 0;padding:6px 10px;border-radius:12px;border:1.5px solid var(--gold,#b08d57);background:var(--surface,#fffdf9);color:var(--text,#1f1d1a);font:12px/1.8 Vazirmatn,sans-serif;direction:rtl;text-align:right}.onl[hidden]{display:none}.onl summary{cursor:pointer;font-weight:700}
.onl .it{display:flex;gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid var(--border,#dfd7c8)}.onl .it span{flex:1;min-width:0;overflow-wrap:anywhere}.onl h4{margin:8px 0 0;font-size:12px}
.onl button,.onl a{font:inherit;min-height:32px;margin:3px 0;padding:3px 10px;border-radius:10px;border:1px solid var(--border,#dfd7c8);background:transparent;color:inherit;text-decoration:none;display:inline-block}`;
document.head.append(css);
const get=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()};
const row=(out,title,label,fn)=>{const r=el("div","it");r.append(el("span","",title),el("button","",label,fn));out.append(r)};
const SOURCES=[
  ["از شعر و موسیقی سایت",async(q,out)=>{const n=s=>String(s).replace(/ي/g,"ی").replace(/ك/g,"ک"),w=n(q).split(" "),g=await window.atlasGolha?.dump();
    const all=[...(g?.recits?.items||[]).map(x=>({poem:x.title,artist:x.artist,url:x.mp3||x.url})),...(g?.list?.poems||[]).flatMap(p=>p.tracks.map(t=>({poem:p.title,info:t.info,url:t.url})))];
    for(const x of all.filter(x=>x.url&&w.every(k=>n(x.poem+" "+(x.artist||x.info)).includes(k))).slice(0,15))row(out,x.poem+" — "+(x.artist||x.info),"▶",()=>window.atlasReplay(x))}],
  ["آلبوم‌ها",async(q,out)=>{const d=await get("https://itunes.apple.com/search?media=music&entity=album&limit=6&term="+encodeURIComponent(q));
    for(const x of d.results||[])row(out,x.collectionName+" — "+x.artistName,"آهنگ‌ها",async()=>{const t=await get("https://itunes.apple.com/lookup?entity=song&id="+x.collectionId),box=el("div");for(const s of t.results||[])if(s.previewUrl)row(box,s.trackName,"▶",()=>window.atlasPlay(s.trackName,s.previewUrl));out.append(box)})}],
  ["آپارات (اجرای کامل)",async(q,out)=>{const d=await get("https://www.aparat.com/etc/api/videoBySearch/text/"+encodeURIComponent(q)+"/perpage/8");
    for(const x of d.videobysearch||[])row(out,x.title,"▶",()=>window.atlasPlay(x.title,"https://www.aparat.com/video/video/embed/videohash/"+x.uid+"/vt/frame",true))}],
  ["اپل موزیک (نمونهٔ ۳۰ ثانیه‌ای)",async(q,out)=>{const d=await get("https://itunes.apple.com/search?media=music&entity=song&limit=8&term="+encodeURIComponent(q));
    for(const x of d.results||[])if(x.previewUrl){const t=x.trackName+" — "+x.artistName+(x.collectionName?" («"+x.collectionName+"»)":"");row(out,t,"▶",()=>window.atlasPlay(t,x.previewUrl))}}]];
const panel=query=>{
  const d=el("details","onl"),body=el("div");d.append(el("summary","","🎵 آهنگ، خواننده و آلبوم"),body);let shown=null;
  const load=()=>{const q=query().replace(/[،,»·«]+/g," ").replace(/\s+/g," ").trim();if(!d.open||!q||q===shown)return;shown=q;body.textContent="";
    for(const[name,search]of SOURCES){const sec=el("div"),out=el("div","","در حال جست‌وجو…");sec.append(el("h4","",name),out);body.append(sec);
      const got=el("div");search(q,got).then(()=>{out.textContent="";out.append(got.children.length?got:el("small","","چیزی پیدا نشد."))},()=>out.textContent="این منبع در دسترس نبود.")}
    const nv=el("button","","نواک داخل برنامه (آزمایشی)",()=>{navigator.clipboard?.writeText(q).catch(()=>{});window.atlasPlay("نواک — عبارت کپی شد؛ در جست‌وجوی نواک بچسبانید","https://navaak.com/",true)});
    const a=el("a","","سایت نواک ↗");a.href="https://navaak.com/";a.target="_blank";a.rel="noopener";const ap=el("a","","جست‌وجو در آپارات ↗");ap.href="https://www.aparat.com/search/"+encodeURIComponent(q);ap.target="_blank";ap.rel="noopener";body.append(ap," ",nv," ",a)};
  d.ontoggle=load;
  d.sync=()=>{const q=query().trim();d.hidden=!q;if(q!==shown){d.open=false;shown=null;body.textContent=""}};
  return d};
// زیر کادرهای جست‌وجو
const SEL=".atlas-favs.gm input[type=search]:not(.mus-q)",panels=new WeakMap();
const update=i=>{if(!i.matches?.(SEL)||i.closest(".pod,.hub"))return;let p=panels.get(i);
  if(!p){if(!i.value.trim())return;p=panel(()=>i.value);panels.set(i,p)}
  p.sync();if(!p.isConnected)(i.closest("form")||i).after(p)};
const all=()=>document.querySelectorAll(SEL).forEach(update);
document.addEventListener("input",e=>update(e.target),true);
document.addEventListener("click",e=>{if(!e.target.closest?.(".onl,.pbar"))setTimeout(all,150)},true);
document.addEventListener("submit",()=>setTimeout(all,150),true);
// کادر موسیقی در جست‌وجوی پیشرفته
addEventListener("DOMContentLoaded",()=>{const at=document.querySelector("#smart .smart-hint");if(!at)return;
  const form=el("form","mus"),q=el("input","mus-q"),go=el("button","","پیدا کن"),hold=el("div");q.type="search";q.placeholder="مثلاً: دل مجنون شجریان";q.setAttribute("aria-label","جست‌وجوی آلبوم، آهنگ یا خواننده");go.type="submit";
  form.append(el("small","","🎵 موسیقی هم اینجاست: نام آلبوم، آهنگ یا خواننده را بنویسید."),q,go);at.after(form,hold);
  form.onsubmit=e=>{e.preventDefault();const v=q.value.trim();if(!v)return;q.blur();const p=panel(()=>v);hold.replaceChildren(p);p.open=true}});
// زیر هر شعر
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{const base=window.atlasPoemTools;
  if(base)window.atlasPoemTools=(url,name,lines)=>{const r=base(url,name,lines),p=String(name).split(/ [»·] /);r.append(panel(()=>(lines?.[0]||p.at(-1))+" "+(p.length>1?p[0]:"")));return r}}));
})();
