// جست‌وجوی موسیقی (آلبوم، قطعه، خواننده) در جست‌وجوی پیشرفته، و ظاهر ساده‌تر صفحهٔ اول
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
const home=document.getElementById("rdHome"),smart=document.getElementById("smart");
if(!home||!smart)return;
const B=document.body,el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const NOTE="M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0",GLASS="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M20 20l-4-4",TUNE="M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4";
document.head.append(el("style","",`
#rdNav{margin:6px 0 10px!important;padding:4px 2px;border:1px solid var(--border,#dfd7c8);border-radius:18px;background:var(--surface,#fffdf9)}
#rdNav button{min-height:50px!important;gap:4px!important;font-size:9.5px!important;border-radius:12px!important;box-shadow:none!important}
#rdNav button:active{background:color-mix(in srgb,var(--gold,#b08d57) 16%,transparent)!important}
#rdNav svg{width:20px;height:20px;stroke-width:1.5}#rdNav span{color:var(--muted,#6f6a61)}
#rdHome form.rd-row{flex-wrap:nowrap;gap:4px;margin:8px 0 6px;padding:4px;border:1.5px solid var(--gold,#b08d57);border-radius:999px;background:var(--surface,#fffdf9)}
#rdHome form.rd-row input{border:0!important;background:transparent!important;box-shadow:none!important;outline:0;margin:0;padding:8px 14px}
#rdHome form.rd-row:focus-within{box-shadow:0 0 0 3px rgba(176,141,87,.3)}
#rdHome form.rd-row button{flex:none;width:44px;height:44px;min-height:44px;padding:0!important;margin:0;border-radius:50%!important;display:flex;align-items:center;justify-content:center}
#rdHome form.rd-row button svg{width:20px;height:20px}
.ms-links{display:flex;justify-content:center;gap:8px;margin:0 0 4px}
#rdHome .ms-links button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:36px;margin:0;padding:4px 12px;border:1px solid var(--border,#dfd7c8)!important;border-radius:999px;background:transparent!important;color:var(--accent,#2c4a3e)!important;font:12px/1.6 Vazirmatn,sans-serif!important;box-shadow:none!important}
.ms-links svg{width:16px;height:16px;flex:none}
@media(prefers-color-scheme:dark){#rdHome .ms-links button{color:var(--gold,#b08d57)!important}}
body:not(.rd-search) #msTabs,body:not(.ms-music) #msPanel,body.lib-search #msTabs{display:none!important}
body.rd-search.ms-music .container>*:not(.hero-header):not(#rdNav):not(#rdBack):not(#msTabs):not(#msPanel):not(.site-footer){display:none!important}
#msTabs{display:flex;gap:4px;margin:10px 0;padding:4px;border-radius:999px;border:1px solid var(--border,#dfd7c8);background:var(--surface,#fffdf9)}
#msTabs button{flex:1;margin:0;min-height:40px;border:0!important;border-radius:999px;background:transparent!important;color:var(--text,#1f1d1a)!important;font:700 13px Vazirmatn,sans-serif!important;box-shadow:none!important}
#msTabs button.on{background:var(--accent,#2c4a3e)!important;color:#fff!important}
#msQ{box-sizing:border-box;width:100%;margin:4px 0 8px;padding:12px 18px;border:2px solid var(--gold,#b08d57);border-radius:999px;background:var(--surface,#fffdf9);color:var(--text,#1f1d1a);font:inherit;font-size:14px}
#msPanel h3{margin:16px 0 6px;font-size:13px;color:var(--gold,#b08d57)}
#msPanel .ms-item,#msPanel a.ms-out{display:block;box-sizing:border-box;width:100%;margin:6px 0;padding:10px 14px;border:1px solid var(--border,#dfd7c8);border-radius:14px;background:var(--surface,#fffdf9)!important;color:var(--text,#1f1d1a)!important;font:700 14px/1.9 Vazirmatn,sans-serif;text-align:right;text-decoration:none;box-shadow:none!important;overflow-wrap:anywhere}
#msPanel .ms-item small{display:block;font-weight:400;font-size:11.5px;color:var(--muted,#6f6a61)}
#msPanel .ms-more{text-align:center;font-weight:400;font-size:12px}
.ms-hint{font-size:12px;text-align:center;color:var(--muted,#6f6a61);margin:6px 0}`));

// ساده‌سازی متن برای مقایسه: نیم‌فاصله، اعراب و شکل‌های «ی، ک، ا» یکی می‌شوند
const fold=s=>String(s||"").replace(/[ي]/g,"ی").replace(/ك/g,"ک").replace(/[آأإ]/g,"ا").replace(/[\u064B-\u065F\u0670\u200c]/g,"").replace(/\s+/g," ").trim();
const SKIP=new Set("البوم اهنگ استاد خواننده قطعه اثر از و به نام".split(" "));
const words=q=>{const all=fold(q).replace(/[«»"،,]/g," ").split(" ").filter(Boolean),key=all.filter(w=>!SKIP.has(w));return key.length?key:all};
const has=(text,w)=>{const t=fold(text),joined=t.replace(/ /g,"");return w.every(k=>t.includes(k)||joined.includes(k))};
const fa=n=>n.toLocaleString("fa-IR");

let albums,others,othersError=false;
const loadAlbums=async()=>albums||=await(await fetch("shajarian.json?v=3")).json();
const loadOthers=()=>others?Promise.resolve(others):window.atlasMusicData().then(d=>{othersError=false;return others=d});

const panel=el("div"),q=el("input"),out=el("div");panel.id="msPanel";q.id="msQ";q.type="search";q.placeholder="نام آلبوم، آهنگ یا خواننده";q.setAttribute("aria-label",q.placeholder);
panel.append(q,out);
const tabs=el("div");tabs.id="msTabs";
const poemTab=el("button","on","📜 شعر و مضمون",()=>setTab(false)),musicTab=el("button","","🎵 موسیقی",()=>setTab(true));
tabs.append(poemTab,musicTab);smart.before(tabs,panel);
function setTab(music){B.classList.toggle("ms-music",music);poemTab.classList.toggle("on",!music);musicTab.classList.toggle("on",music);if(music)draw()}
// با خروج از صفحهٔ جست‌وجو، دفعهٔ بعد زبانهٔ شعر باز می‌شود
new MutationObserver(()=>{if(B.classList.contains("ms-music")&&!B.classList.contains("rd-search"))setTab(false)}).observe(B,{attributes:true,attributeFilter:["class"]});

const item=(title,sub,fn)=>{const b=el("button","ms-item",title,fn);if(sub)b.append(el("small","",sub));return b};
// فهرست بلند، مرحله‌به‌مرحله
const section=(into,title,rows,step=6)=>{if(!rows.length)return;into.append(el("h3","",title+" ("+fa(rows.length)+")"));const box=el("div");into.append(box);
  let n=0;const more=el("button","ms-item ms-more","بیشتر ⌄",()=>add());
  const add=()=>{more.remove();for(const r of rows.slice(n,n+=step))box.append(item(...r));if(n<rows.length)box.append(more)};add()};
const openAlbum=(a,t)=>window.atlasShajarian(null,()=>{},[],null,{album:a.name,track:t?.title,match:()=>false});
const singerOf=a=>a.cat==="همایون"?"همایون شجریان":"محمدرضا شجریان";
const albumRow=(a,extra)=>["💿 "+a.name,[singerOf(a),a.meta["دستگاه"],a.meta["سال انتشار"]&&"انتشار "+a.meta["سال انتشار"],extra].filter(Boolean).join(" · "),()=>openAlbum(a)];
const playRow=x=>["▶ "+x.poem,x.info,()=>window.atlasPlayTrack(x)];
const online=(into,text)=>{into.append(el("h3","","در اینترنت"));
  for(const[label,url]of[["▶ جست‌وجوی «"+text+"» در یوتیوب","https://www.youtube.com/results?search_query="],["▶ جست‌وجوی «"+text+"» در آپارات","https://www.aparat.com/search/"]]){
    const a=el("a","ms-out",label);a.href=url+encodeURIComponent(text);a.target="_blank";a.rel="noopener noreferrer";into.append(a)}};

let job=0;
async function draw(){
  const me=++job,text=q.value.trim();
  if(!albums){out.textContent="";out.append(el("p","ms-hint","در حال بارگذاری…"));try{await loadAlbums()}catch{}if(me!==job)return}
  out.textContent="";
  const list=albums||[],main=list.filter(a=>a.cat==="آلبوم"||a.cat==="همایون");
  if(text.length<2){
    out.append(el("p","ms-hint","فقط اسم را بنویسید؛ مثلاً «دل مجنون»، «ربنا» یا «بنان»."));
    section(out,"💿 آلبوم‌های استاد شجریان",main.filter(a=>a.cat==="آلبوم").map(a=>albumRow(a)),8);
    section(out,"💿 آلبوم‌های همایون شجریان",main.filter(a=>a.cat==="همایون").map(a=>albumRow(a)),4);
    return}
  const w=words(text),local=el("div"),rest=el("div"),listen=window.atlasListen?.(text);if(listen)out.append(listen);out.append(local,rest);
  const named=list.filter(a=>has(a.name+" "+singerOf(a),w)).sort((a,b)=>Number(has(b.name,w))-Number(has(a.name,w)));
  section(local,"آلبوم‌ها و برنامه‌ها",named.map(a=>albumRow(a)));
  const tracks=[];
  for(const a of list)for(const t of a.tracks)if(!named.includes(a)&&has([t.title,t.poet,a.name,singerOf(a)].join(" "),w)||has(t.title,w))
    tracks.push(["🎵 "+t.title,[t.kind,"آلبوم «"+a.name+"»",singerOf(a),t.poet].filter(Boolean).join(" · "),()=>openAlbum(a,t)]);
  section(local,"قطعه‌ها و تصنیف‌ها",tracks);
  const wait=el("p","ms-hint","در حال جست‌وجو میان خوانندگان دیگر…");rest.append(wait);
  online(out,text);
  try{await loadOthers()}catch{othersError=true}
  if(me!==job)return;
  wait.remove();
  if(othersError){rest.append(el("p","ms-hint","فهرست خوانندگان دیگر دریافت نشد؛ اینترنت را بررسی کنید."));return}
  const singers=new Map();
  for(const x of others)for(const s of x.singers){if(!singers.has(s))singers.set(s,[]);singers.get(s).push(x)}
  section(rest,"خوانندگان",[...singers].filter(([s])=>has(s,w)).sort((a,b)=>b[1].length-a[1].length).map(([s,items])=>["🎙 "+s,fa(items.length)+" اجرا",()=>{
    job++;out.textContent="";out.append(item("→ بازگشت به نتایج","",draw));section(out,"اجراهای "+s,items.map(playRow),20);online(out,s);out.scrollIntoView({block:"start"})}]),4);
  section(rest,"اجراهای دیگر",others.filter(x=>has(x.poem+" "+x.info,w)).map(playRow));
  if(!local.children.length&&!rest.children.length)rest.append(el("p","ms-hint","در فهرست سایت چیزی پیدا نشد؛ از پیوندهای اینترنت استفاده کنید."));
}
let timer;q.oninput=()=>{clearTimeout(timer);timer=setTimeout(draw,350)};
q.onkeydown=e=>{if(e.key==="Enter"){clearTimeout(timer);q.blur();draw()}};

// صفحهٔ اول: کادر جست‌وجو (شعر و مضمون) و زیر آن دو مسیر روشن
const form=home.querySelector("form");if(!form)return;
const advanced=form.querySelector("button[type=button]"),go=form.querySelector("button[type=submit]");
go.innerHTML=svg(GLASS);go.setAttribute("aria-label","جست‌وجو");
const links=el("div","ms-links");
advanced.innerHTML=svg(TUNE)+"<span>جستجوی پیشرفته</span>";
const music=el("button","","",()=>{advanced.click();setTab(true);scrollTo(0,0)});
music.innerHTML=svg(NOTE)+"<span>آلبوم و آواز</span>";
links.append(advanced,music);form.after(links);
},0));
