// چیدمان تازه: فقط ظاهر؛ امکانات قبلی با همان دکمه‌ها و توابع خودشان اجرا می‌شوند
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
const $=id=>document.getElementById(id),B=document.body,head=document.querySelector(".hero-header");
if(!head)return;
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const svg=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const css=el("style");css.textContent=`
.hero-header{margin-bottom:6px!important;padding:0!important;min-height:0!important}
.hero-header .hero-banner{min-height:0!important;padding:8px 10px!important}.hero-header h1{font-size:20px!important;margin:0!important}
.hero-header .subtitle{font-size:10.5px!important;line-height:1.7!important;margin:0!important}
.hero-toolbar,#helpBtn,#applyUpdateBtn,.gm-home{display:none!important}
#rdNav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;margin:8px 0}#rdNav button{min-width:0;min-height:72px;text-align:center;line-height:1.5;justify-content:center;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:6px 1px;color:var(--accent);font:700 clamp(9.5px,2.8vw,13px) Vazirmatn,sans-serif;display:flex;flex-direction:column;align-items:center;gap:3px}
@media(prefers-color-scheme:dark){#rdNav button{color:var(--gold)}}
body.rd-home .container>*:not(.site-footer):not(.hero-header):not(#rdNav):not(#rdHome){display:none!important}
body:not(.rd-home) #rdHome,body:not(.rd-personal) #rdPersonal,body.rd-home #rdBack,body.lib-search #rdNav,body.lib-search #rdPersonal,body.lib-search #rdBack{display:none!important}
.rd-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:6px 0}.rd-row button,#rdBack,.rd-sheet button{font:inherit;font-size:13px;min-height:40px;padding:4px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text)}
.rd-row button.on{border-color:var(--accent);background:var(--accent);color:#fff}
.rd-row input{flex:1;min-width:0;font:inherit;padding:8px;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--text)}
#rdList{display:grid;gap:8px}#rdList.grid{grid-template-columns:repeat(3,minmax(0,1fr))}#rdList h3{grid-column:1/-1;margin:8px 0 0;font-size:14px;color:var(--gold)}
#rdList .p{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:14px;border:1px solid var(--border);background:var(--surface);color:var(--text);font:700 15px Vazirmatn,sans-serif;text-align:right}
#rdList.grid .p{flex-direction:column;text-align:center;padding:8px 4px;font-size:13px}
.rd-face{width:48px;height:48px;flex:none;border-radius:50%;border:2px solid var(--gold);background:var(--surface-2);overflow:hidden;position:relative}.rd-face>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.rd-eye{animation:rdb 4s infinite;transform-origin:32px 33px}@keyframes rdb{95%{transform:scaleY(.1)}}
.rd-sheet{position:fixed;inset:0;z-index:9997;background:#0007;display:flex;align-items:flex-end}.rd-sheet>div{width:100%;max-height:75vh;overflow:auto;background:var(--bg);color:var(--text);border-radius:18px 18px 0 0;padding:14px;display:grid;gap:8px}`;
css.textContent+=`
body.rd-poet .container>*:not(.site-footer):not(.hero-header):not(#rdBack):not(#rdPoet),body:not(.rd-poet) #rdPoet{display:none!important}
.rd-who{display:flex;align-items:center;gap:14px;margin:12px 4px}.rd-who .rd-face{width:72px;height:72px}.rd-who h2{margin:0;color:var(--gold)}#rdPoet hr{border:0;border-top:2px solid var(--gold);margin:8px 24px 16px}
.rd-cards{display:grid;grid-template-columns:1fr 1fr;gap:12px}.rd-cards button{aspect-ratio:1.25;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border-radius:14px;border:1px solid var(--border);border-top:3px solid var(--gold);background:var(--surface);color:var(--accent);font:700 14px Vazirmatn,sans-serif}.rd-cards svg{width:58px;height:58px;padding:14px;box-sizing:border-box;border-radius:50%;background:color-mix(in srgb,var(--gold) 14%,transparent);stroke-width:1.4}.rd-cards button{border-top-width:1px;border-radius:20px}.rd-peek{cursor:pointer;margin:0 4px 14px;max-height:4.2em;overflow:hidden;-webkit-mask-image:linear-gradient(#000 35%,transparent);mask-image:linear-gradient(#000 35%,transparent)}.rd-peek.open{max-height:none;-webkit-mask-image:none;mask-image:none}
@media(prefers-color-scheme:dark){.rd-cards button{color:var(--gold)}}.rd-bio{white-space:pre-line;line-height:2;text-align:justify}`;
css.textContent+=`.rd-more-poets{grid-column:1/-1;position:relative;min-height:150px}.rd-more-poets>div{display:grid;gap:8px;opacity:.35;filter:blur(2px);pointer-events:none}
.rd-veil{position:absolute;inset:0;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:2px dashed var(--gold);border-radius:14px;background:linear-gradient(transparent,var(--bg));color:var(--text);font:14px Vazirmatn,sans-serif;cursor:pointer}
.rd-veil b{font-size:17px}.rd-veil i{font-size:28px;color:var(--gold);font-style:normal;animation:rdbounce 1.2s infinite}@keyframes rdbounce{50%{transform:translateY(6px)}}`;
css.textContent+=`.rd-sheet.rd-pop{z-index:10020;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;background:#0009}.rd-sheet.rd-pop>div{max-width:520px;max-height:82vh;border-radius:20px;border:1px solid var(--gold);align-content:start}.rd-pop details{border:1px solid var(--border);border-radius:12px;padding:8px 12px}`;
document.head.append(css);
const face=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 64c2-18 42-18 44 0z" fill="#2c4a3e"/><circle cx="32" cy="33" r="15" fill="#e8c39e"/><path d="M19 37q13 28 26 0q-13 9-26 0z" fill="#8a7a68"/><path d="M15 29C10 4 54 4 49 29q-17-10-34 0z" fill="#f3ead8" stroke="#b08d57" stroke-width="2"/><g class="rd-eye" fill="#2a2118"><circle cx="26" cy="33" r="2"/><circle cx="38" cy="33" r="2"/></g></svg>`;

const sheet=(items)=>{const o=el("div","rd-sheet"),c=el("div");o.onclick=e=>{if(e.target===o||e.target.closest("button"))o.remove()};for(const i of items)c.append(i);o.append(c);B.append(o)};
const press=id=>()=>$(id)?.click();
const byText=t=>[...document.querySelectorAll("button")].find(b=>!b.closest("#rdNav,.rd-sheet")&&b.textContent.includes(t));
let cur=null;
const mode=m=>{B.classList.remove("rd-home","rd-personal","rd-search","rd-poet");B.classList.add("rd-"+m);if(m==="personal"){cur=null;back.textContent="→ صفحهٔ اصلی"}if(m==="personal")press("stagePersonalBtn")();if(m==="search")press("stageGanjoorBtn")();scrollTo(0,0)};

const settings=()=>sheet([el("button","","تنظیمات AI",press("openAiSettingsBtn")),el("button","","راهنما",press("helpBtn")),el("button","","دانلود فایل epub همهٔ شاعران",()=>window.atlasOpenLib()),el("button","","💾 گرفتن پشتیبان",()=>window.atlasBackup.download()),el("button","","📂 برگرداندن پشتیبان",()=>window.atlasBackup.upload()),el("button","","🕘 بازیابی داده‌های پاک‌شده",()=>window.atlasBackup.restore()),el("button","","ℹ️ دربارهٔ ما",()=>window.atlasAbout()),el("button","","🤍 حمایت (Donate)",()=>window.atlasDonate())]);
const music=()=>document.querySelector(".gm-home button")?.click();
const notes=()=>{let n={};try{n=JSON.parse(localStorage.getItem("atlas_notes"))||{}}catch{}
  const list=Object.values(n).map(x=>{const d=el("details");d.append(el("summary","",x.name),el("p","",x.note));for(const v of x.lines||[])d.append(el("div","",v));return d});
  sheet([el("strong","","📝 یادداشت‌ها"),...(list.length?list:[el("p","","هنوز یادداشتی ثبت نشده است.")]),el("button","","بستن")]);
  const o=B.lastElementChild;o.classList.add("rd-pop");o.setAttribute("role","dialog");o.onclick=e=>{if(e.target===o||e.target.closest("button"))o.remove()}};
const fal=byText("فال حافظ");
window.atlasNotes=notes;
const nav=el("nav");nav.id="rdNav";
for(const[t,d,f]of[["تنظیمات","M4 7h16M4 12h16M4 17h16",settings],["مخزن شخصی","M4 8h16v12H4zM3 4h18v4H3zM10 12h4",()=>mode("personal")],["شعر و موسیقی","M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0",music],["دفتر کار من","M3 8h18v12H3zM9 8V4h6v4M3 13h18",()=>window.atlasDesk?.()],["پسندها","M12 20S3 15 3 9c0-5 7-6 9-2 2-4 9-3 9 2 0 6-9 11-9 11z",()=>window.atlasFav.list()],["سرگرمی","M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v5M16.500 18.500h5",()=>window.atlasFun?.(()=>fal?.click())]]){
  const b=el("button","","",f);b.innerHTML=svg(d)+`<span>${t}</span>`;nav.append(b)}

const back=el("button","","→ صفحهٔ اصلی",()=>cur&&B.classList.contains("rd-search")?showPoet():goHome());back.id="rdBack";window.atlasHome=()=>{cur=null;goHome()};
const page_=el("div");page_.id="rdPoet";
const goHome=()=>{if(cur){cur=null;$("smartReset")?.click()}back.textContent="→ صفحهٔ اصلی";mode("home")};
const showPoet=()=>{back.textContent="→ صفحهٔ اصلی";mode("poet")};
const saved=(title,items)=>{const nodes=items.map(x=>{const d=el("details");d.append(el("summary","",x.name));if(x.note)d.append(el("p","",x.note));for(const v of x.lines||[])d.append(el("div","",v));return d});
  sheet([el("strong","",title),...(nodes.length?nodes:[el("p","","هنوز چیزی ثبت نشده است.")]),el("button","","بستن")])};
const poetSearch=async()=>{const L=window.atlasLib;let id=cur.id;
  try{const all=await(await fetch("https://api.ganjoor.net/api/ganjoor/poets")).json();id=all.find(p=>L.key(p.name)===L.key(cur.name)||L.key(p.nickname||"")===L.key(cur.name)||p.fullUrl===cur.slug)?.id??id}catch{}
  if(id==null){alert("این شاعر هنوز در دسترس جست‌وجو نیست؛ اینترنت را بررسی کنید.");return}
  back.textContent="→ صفحهٔ "+cur.name;mode("search");$("smartReset")?.click();window.atlasPickPoet(String(id));scrollTo(0,0);$("smartQ").focus()};
async function bio(c,box){
  const k="atlas_bio_"+c.name;let t=localStorage.getItem(k);
  if(!t)try{t=c.file&&await window.atlasBio(c.file);
    if(!t){const r=await fetch("https://api.ganjoor.net/api/ganjoor/poet/"+cur.id);t=(await r.json()).poet?.description}
    if(t)try{localStorage.setItem(k,t)}catch{}}catch{}
  box.textContent=t||"زندگینامه در دسترس نیست؛ اینترنت را بررسی کنید."}
function openPoet(c,face_,id){
  cur={...c,id};page_.textContent="";
  const top=el("div","rd-who");top.append(face_.cloneNode(true),el("h2","",c.name));
  const about=el("p","rd-bio rd-peek","در حال دریافت زندگینامه…",()=>about.setAttribute("aria-expanded",about.classList.toggle("open")));
  about.tabIndex=0;about.setAttribute("role","button");about.onkeydown=e=>{if(e.key==="Enter")about.click()};bio(c,about);
  const grid=el("div","rd-cards"),mine=()=>Object.values(JSON.parse(localStorage.getItem("atlas_notes")||"{}")).filter(n=>n.name.includes(c.name));
  const card=(t,d,f)=>{const b=el("button","","",f);b.innerHTML=svg(d)+"<span>"+t+"</span>";grid.append(b)};
  card("آثار","M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM15 3v4h4M9 12h6M9 16h4",async()=>{try{await window.atlasOpenPoet(c)}catch{alert("برای دریافت آثار به اینترنت نیاز است.")}});
  card("جست‌وجو","M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13M15.500 15.500L20 20M8 10.500a2.500 2.500 0 0 1 2.500-2.500",poetSearch);
  card("پسندها","M12 20c-5-3.500-8-6.800-8-10.500a4.300 4.300 0 0 1 8-2.200 4.300 4.300 0 0 1 8 2.200c0 3.700-3 7-8 10.500z",()=>saved("پسندها",(window.atlasFav.all()||[]).filter(f=>f.title.includes(c.name)).map(f=>({name:f.title,lines:f.text.split("\n")}))));
  card("یادداشت‌ها","M4 20c1-6 6-14 16-16-1 8-6 13-12 13M4 20l9-10",()=>saved("یادداشت‌ها",mine()));
  const more=el("button","al-media","",()=>window.atlasPoetMore?.(c.name));
  more.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/></svg><span>محتوای صوتی و تصویری</span>';top.append(more);
  page_.append(top,about,el("hr"),grid);showPoet()}
window.atlasBack=()=>{const s=document.querySelector(".rd-sheet");if(s){s.remove();return true}
  if(B.classList.contains("rd-home"))return false;back.click();return true}
const personal=el("div","rd-row");personal.id="rdPersonal";
for(const[t,i]of[["+ ثبت شعر","openAddBtn"],["ساخت کتاب","openBookStudioBtn"]])personal.append(el("button","",t,press(i)));
for(const[t,k]of[["💾 گرفتن پشتیبان","download"],["📂 برگرداندن پشتیبان","upload"],["🕘 بازیابی داده‌های پاک‌شده","restore"]])personal.append(el("button","",t,()=>window.atlasBackup[k]()));

const home=el("div");home.id="rdHome";
const form=el("form","rd-row"),q=el("input"),go=el("button","on","جست‌وجو");go.type="submit";q.type="search";q.placeholder="شعر، واژه، مضمون";q.setAttribute("aria-label",q.placeholder);
form.append(el("button","","جستجوی پیشرفته",()=>mode("search")),q,go);
// واژه‌های جست‌وجو به صورت برچسب زرد زیر کادر
const chips=el("div");chips.style.cssText="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0";
const words=()=>q.value.split(/[،,]+/).map(w=>w.trim()).filter(Boolean);
const paint=()=>{chips.textContent="";words().forEach((w,i)=>{const b=el("button","",w+" ✕",()=>{q.value=words().filter((x,j)=>j!==i).join("، ");paint()});b.type="button";b.style.cssText="background:#f8e27a;color:#2a2118;border:1px solid #b08d57;border-radius:999px;padding:3px 12px;max-width:100%;white-space:normal;overflow-wrap:anywhere";chips.append(b)})};
q.addEventListener("input",paint);
setTimeout(()=>form.after(chips));
form.onsubmit=e=>{e.preventDefault();mode("search");$("smartReset")?.click();if(q.value.trim()){$("smartQ").value=q.value;$("smartForm").requestSubmit()}};
const bar=el("div","rd-row"),find=el("input"),list=el("div"),pages=el("div","rd-row");list.id="rdList";find.type="search";find.placeholder="نام شاعر";find.hidden=true;
let page=0,job=0,open_=false;
const get=(k,d)=>localStorage.getItem(k)||d,set=(k,v)=>{localStorage.setItem(k,v);page=0;draw()};
bar.append(el("button","","🔍 شاعر",()=>{find.hidden=!find.hidden;if(find.hidden){find.value="";draw()}else find.focus()}),find,
  el("button","","▦ نمایش",()=>sheet([["list","فهرستی"],["grid","پنجره‌ای"],["century","بر اساس قرن"]].map(([v,t])=>el("button","",t,()=>set("atlas_view4",v))))));
find.oninput=()=>{page=0;draw()};
async function draw(){
  const L=window.atlasLib,me=++job;if(!L)return;
  const cat=await L.catalog()||[],have=await L.metas().catch(()=>[]);let poets=[];try{poets=JSON.parse(get("atlas_poets","[]"))}catch{}
  if(me!==job)return;
  const view=get("atlas_view4","list"),per=+get("atlas_per",20),cen=n=>window.atlasCentury?.(n)||"سایر";
  let items=[...cat,...have.filter(p=>!cat.some(c=>L.key(c.name)===L.key(p.name)))].filter(c=>L.key(c.name).includes(L.key(find.value))).sort((a,b)=>window.atlasRank(a.name)-window.atlasRank(b.name)||a.name.localeCompare(b.name,"fa"));
  const card=c=>{
    const b=el("button","p","",()=>openPoet(c,f,match?.id??have.find(p=>L.key(p.name)===L.key(c.name))?.id));
    const f=el("span","rd-face");f.innerHTML=face;
    const match=poets.find(p=>L.key(p.name)===L.key(c.name)||L.key(p.nickname||"")===L.key(c.name)||p.fullUrl===c.slug);const img=match?.imageUrl;
    if(img){const i=el("img");i.alt="";i.loading="lazy";i.onerror=()=>i.remove();i.src=new URL(img,"https://api.ganjoor.net").href;f.append(i)}
    b.append(f,el("span","",c.name));return b};
  if(view==="century"){list.className="";list.textContent="";pages.textContent="";
    const order=["سوم","چهارم","پنجم","ششم","هفتم","هشتم","نهم","دهم","یازدهم","دوازدهم","سیزدهم","چهاردهم","معاصر"],at=c=>{const i=order.findIndex(o=>c===o||c==="قرن "+o);return i<0?99:i};
    const groups=Map.groupBy?Map.groupBy(items,c=>cen(c.name)):items.reduce((m,c)=>m.set(cen(c.name),[...(m.get(cen(c.name))||[]),c]),new Map());
    for(const[name,members]of[...groups].sort((a,b)=>at(a[0])-at(b[0]))){const d=el("details"),inner=el("div");let n=0;d.append(el("summary","",name+" ("+members.length.toLocaleString("fa-IR")+")"),inner);
      const paint=()=>{inner.textContent="";for(const c of members.slice(n*per,(n+1)*per))inner.append(card(c));
        if(members.length>per){const row=el("div","rd-row");for(const[t,s]of[["قبلی",-1],["بعدی",1]]){const b=el("button","",t,()=>{n+=s;paint()});b.disabled=n+s<0||(n+s)*per>=members.length;row.append(b)}inner.append(row)}};
      paint();list.append(d)}
    for(const k of[10,20,50])pages.append(el("button",per===k?"on":"",k.toLocaleString("fa-IR")+" تایی",()=>set("atlas_per",k)));return}
  const last=Math.max(0,Math.ceil(items.length/per)-1);page=Math.min(page,last);
  list.className=view==="grid"?"grid":"";list.textContent="";let prev;
  for(const c of items.slice(page*per,(page+1)*per)){
    list.append(card(c))}
  pages.textContent="";
  if(!open_&&!find.value&&items.length>4){
    while(list.children.length>6)list.lastChild.remove();
    const extra=[...list.children].slice(4),veil=el("button","rd-veil","",()=>{open_=true;draw()}),ghost=el("div");ghost.setAttribute("aria-hidden","true");ghost.inert=true;ghost.append(...extra);
    veil.innerHTML="<b>👆 اینجا را لمس کنید</b><span>تا بقیهٔ "+(items.length-4).toLocaleString("fa-IR")+" شاعر را ببینید</span><i>⌄</i>";
    const wrap=el("div","rd-more-poets");wrap.append(ghost,veil);list.append(wrap);return}
  const step=(t,d)=>{const b=el("button","",t,()=>{page+=d;draw()});b.disabled=page+d<0||page+d>last;pages.append(b)};
  step("قبلی",-1);step("بعدی",1);
  for(const n of[10,20,50])pages.append(el("button",per===n?"on":"",n.toLocaleString("fa-IR")+" تایی",()=>set("atlas_per",n)));
}
home.append(form,el("div","smart-hint","اگر به دنبال چند مضمون هستید، آنها را با کاما (،) جدا کنید"),bar,list,pages);
head.after(nav,back,personal,home,page_);
mode("home");draw();window.atlasLib?.refresh().then(draw).catch(()=>{});
},0));
