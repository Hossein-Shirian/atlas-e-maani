// مسیرنما: «خانه ‹ شاعر ‹ بخش ‹ شعر» در همهٔ صفحه‌ها
(()=>{
const css=document.createElement("style");css.textContent=`.crumbs{flex:0 0 100%;width:100%;display:flex;gap:2px;flex-wrap:wrap;align-items:center;white-space:normal;direction:rtl;font:11.5px/1.6 Vazirmatn,sans-serif;margin:2px 0 4px;order:9}
.crumbs span{all:unset;cursor:pointer;flex:0 1 auto;min-width:0;max-width:100%;overflow-wrap:anywhere;padding:3px 5px;border-radius:6px;color:var(--accent,#2c4a3e)}
.crumbs span:last-child{color:var(--gold,#b08d57);font-weight:700;cursor:default}.crumbs i{font-style:normal;opacity:.45;color:var(--text)}
@media(prefers-color-scheme:dark){.crumbs span{color:var(--text)}}.atlas-favs>header,.of>header,.gm>header{flex-wrap:wrap}.gm,.of{overflow-x:hidden!important}.crumbs{min-width:0;max-width:100%;box-sizing:border-box}.sj>.crumbs{max-width:700px;margin-inline:auto;padding-bottom:0}`;
document.head.append(css);
const bar=items=>{const n=document.createElement("div");n.setAttribute("role","navigation");n.className="crumbs";n.dir="rtl";n.setAttribute("aria-label","مسیر");
  items.forEach(([t,f],i)=>{if(i){const s=document.createElement("i");s.textContent="›";n.append(s)}const b=document.createElement("span");b.setAttribute("role","button");b.tabIndex=0;b.textContent=t;b.title=t;if(i<items.length-1&&f)b.onclick=e=>{e.stopPropagation();f()};n.append(b)});
  return n};
window.atlasCrumbBar=bar;
const layers=()=>[...document.querySelectorAll(".atlas-favs,.gm,.of,.sj")].filter(n=>!n.hidden&&!n.matches(".gm-view.min")&&n.getClientRects().length).sort((a,b)=>(+getComputedStyle(a).zIndex||0)-(+getComputedStyle(b).zIndex||0));
const close=list=>{for(const n of list){if(n.matches(".of")){n.atlasUnhook?.();n.hidden=true}else if(n.matches(".gm-view"))(n.querySelector("header button:last-child")?.click(),n.remove(),document.body.classList.remove("has-player"));else n.remove()}};
const home=()=>{close(layers());document.querySelectorAll(".rd-sheet,.fal").forEach(n=>n.remove());document.body.classList.remove("lib-search");window.atlasHome?.();scrollTo(0,0)};
function paint(){
  const B=document.body,L=layers(),path=[["🏠 خانه",home]];
  const toBase=()=>{close(layers());scrollTo(0,0)};
  if(B.classList.contains("lib-search"))path.push(["جست‌وجو",toBase]);
  else if(B.classList.contains("rd-personal"))path.push(["مخزن شخصی",toBase]);
  else if(B.classList.contains("rd-poet"))path.push([document.querySelector("#rdPoet h2")?.textContent||"شاعر",toBase]);
  else if(B.classList.contains("rd-search")){const back=document.getElementById("rdBack"),m=back?.textContent.match(/صفحهٔ (?!اصلی)(.+)/);if(m)path.push([m[1],()=>{toBase();back.click()}]);path.push(["جست‌وجو",toBase])}
  L.forEach((n,k)=>{
    const up=()=>close(layers().slice(k+1));
    if(n.atlasTrail)for(const[t,f]of n.atlasTrail)path.push([t,f&&(()=>{up();f()})]);
    else{const t=n.querySelector("h2,h3,strong")?.textContent.trim();if(t)path.push([t,up]);const tab=n.querySelector(".gm-tabs button.on");if(tab)path.push([tab.textContent.trim(),up])}
  });
  const seen=new Set(),norm=s=>s.replace(/[^\p{L}\p{N}]/gu,"");
  path.splice(0,path.length,...path.filter(([t])=>!seen.has(norm(t))&&seen.add(norm(t))));
  const top=L.at(-1);
  // صفحهٔ بدون سربرگ: مسیر پیش از محتوا می‌آید، نه داخل دکمهٔ «صفحهٔ اصلی»
  const head=top?.querySelector("header"),host=top?(head||top):document.querySelector(".hero-header");
  const old=document.querySelectorAll(".crumbs:not(.local)"),sig=path.map(p=>p[0]).join("|");
  if(!host)return;
  if(path.length<2){old.forEach(n=>n.remove());return}
  if(old.length===1&&old[0].parentElement===host&&old[0].dataset.sig===sig)return;
  old.forEach(n=>n.remove());const n=bar(path);n.dataset.sig=sig;
  if(top&&!head)host.insertBefore(n,host.querySelector(":scope>:not(.atlas-home)"));else host.append(n);
}
let wait=0;const later=()=>{if(!wait)wait=setTimeout(()=>{wait=0;paint()},60)};
addEventListener("DOMContentLoaded",()=>{new MutationObserver(later).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["class","hidden","style"]});later()});
})();
