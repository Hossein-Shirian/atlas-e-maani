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
#rdNav{display:flex;justify-content:space-between;margin:4px 0}#rdNav button{flex:1;min-height:52px;background:none;border:0;padding:0;color:var(--accent);font:10px Vazirmatn,sans-serif;display:flex;flex-direction:column;align-items:center;gap:3px}
@media(prefers-color-scheme:dark){#rdNav button{color:var(--gold)}}
body.rd-home .container>*:not(.hero-header):not(#rdNav):not(#rdHome),body.rd-home footer{display:none!important}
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
document.head.append(css);
const face=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 64c2-18 42-18 44 0z" fill="#2c4a3e"/><circle cx="32" cy="33" r="15" fill="#e8c39e"/><path d="M19 37q13 28 26 0q-13 9-26 0z" fill="#8a7a68"/><path d="M15 29C10 4 54 4 49 29q-17-10-34 0z" fill="#f3ead8" stroke="#b08d57" stroke-width="2"/><g class="rd-eye" fill="#2a2118"><circle cx="26" cy="33" r="2"/><circle cx="38" cy="33" r="2"/></g></svg>`;

const sheet=(items)=>{const o=el("div","rd-sheet"),c=el("div");o.onclick=e=>{if(e.target===o||e.target.closest("button"))o.remove()};for(const i of items)c.append(i);o.append(c);B.append(o)};
const press=id=>()=>$(id)?.click();
const byText=t=>[...document.querySelectorAll("button")].find(b=>!b.closest("#rdNav,.rd-sheet")&&b.textContent.includes(t));
const mode=m=>{B.classList.remove("rd-home","rd-personal","rd-search");B.classList.add("rd-"+m);if(m==="personal")press("stagePersonalBtn")();if(m==="search")press("stageGanjoorBtn")();scrollTo(0,0)};

const settings=()=>sheet([el("button","","تنظیمات AI",press("openAiSettingsBtn")),el("button","","راهنما",press("helpBtn")),el("button","","دانلود همه و مدیریت محتوای آفلاین",()=>window.atlasOpenLib()),el("button","","ورودی نتایج گنجور (JSON)",press("importGanjoorFileInput")),el("button","","خروجی جستجوی گنجور (JSON)",press("exportGanjoorJsonBtn")),el("button","","اعمال آخرین نسخه",press("applyUpdateBtn"))]);
const music=()=>sheet([...document.querySelectorAll(".gm-home button")].map(b=>el("button","",b.textContent,()=>b.click())));
const notes=()=>{let n={};try{n=JSON.parse(localStorage.getItem("atlas_notes"))||{}}catch{}
  const list=Object.values(n).map(x=>{const d=el("details");d.append(el("summary","",x.name),el("p","",x.note));for(const v of x.lines||[])d.append(el("div","",v));return d});
  sheet([...(list.length?list:[el("p","","هنوز یادداشتی ثبت نشده است.")]),el("button","","بستن")])};
const nav=el("nav");nav.id="rdNav";
for(const[t,d,f]of[["تنظیمات","M4 7h16M4 12h16M4 17h16",settings],["مخزن شخصی","M4 8h16v12H4zM3 4h18v4H3zM10 12h4",()=>mode("personal")],["شعر و موسیقی","M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0",music],["علاقه‌مندی","M12 20S3 15 3 9c0-5 7-6 9-2 2-4 9-3 9 2 0 6-9 11-9 11z",()=>window.atlasFav.list()],["یادداشت","M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",notes],["فال حافظ","M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1v14",()=>byText("فال حافظ")?.click()]]){
  const b=el("button","","",f);b.innerHTML=svg(d)+`<span>${t}</span>`;nav.append(b)}

const back=el("button","","→ صفحهٔ اصلی",()=>mode("home"));back.id="rdBack";
const personal=el("div","rd-row");personal.id="rdPersonal";
for(const[t,i]of[["+ ثبت شعر","openAddBtn"],["ورودی JSON","importFileInput"],["خروجی JSON","exportPersonalJsonBtn"],["ساخت کتاب","openBookStudioBtn"]])personal.append(el("button","",t,press(i)));

const home=el("div");home.id="rdHome";
const form=el("form","rd-row"),q=el("input"),go=el("button","on","جست‌وجو");go.type="submit";q.type="search";q.placeholder="شعر، واژه، مضمون";q.setAttribute("aria-label",q.placeholder);
form.append(el("button","","فیلتر",()=>mode("search")),q,go);
form.onsubmit=e=>{e.preventDefault();mode("search");$("smartReset")?.click();if(q.value.trim()){$("smartQ").value=q.value;$("smartForm").requestSubmit()}};
const bar=el("div","rd-row"),find=el("input"),list=el("div"),pages=el("div","rd-row");list.id="rdList";find.type="search";find.placeholder="نام شاعر";find.hidden=true;
let page=0,job=0;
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
  if(view==="century"){const num=c=>{const i=items.findIndex(x=>cen(x.name)===c);return i};const order=[...new Set(items.map(x=>cen(x.name)))].sort((a,b)=>a.localeCompare(b,"fa",{numeric:true})||num(a)-num(b));items.sort((a,b)=>order.indexOf(cen(a.name))-order.indexOf(cen(b.name)))}
  const last=Math.max(0,Math.ceil(items.length/per)-1);page=Math.min(page,last);
  list.className=view==="grid"?"grid":"";list.textContent="";let prev;
  for(const c of items.slice(page*per,(page+1)*per)){
    if(view==="century"&&cen(c.name)!==prev)list.append(el("h3","",prev=cen(c.name)));
    const b=el("button","p","",async()=>{b.disabled=true;try{await window.atlasOpenPoet(c)}catch{alert("برای دریافت آثار به اینترنت نیاز است.")}b.disabled=false});
    const f=el("span","rd-face");f.innerHTML=face;
    const img=poets.find(p=>L.key(p.name)===L.key(c.name)||L.key(p.nickname||"")===L.key(c.name)||p.fullUrl===c.slug)?.imageUrl;
    if(img){const i=el("img");i.alt="";i.loading="lazy";i.onerror=()=>i.remove();i.src=new URL(img,"https://api.ganjoor.net").href;f.append(i)}
    b.append(f,el("span","",c.name));list.append(b)}
  pages.textContent="";
  const step=(t,d)=>{const b=el("button","",t,()=>{page+=d;draw()});b.disabled=page+d<0||page+d>last;pages.append(b)};
  step("قبلی",-1);step("بعدی",1);
  for(const n of[10,20,50])pages.append(el("button",per===n?"on":"",n.toLocaleString("fa-IR")+" تایی",()=>set("atlas_per",n)));
}
home.append(form,bar,list,pages);
head.after(nav,back,personal,home);
window.atlasHome=()=>{mode("home");draw()};
mode("home");draw();window.atlasLib?.refresh().then(draw).catch(()=>{});
},0));
