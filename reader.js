// صفحهٔ خواندن: شعر در مرکز، ابزارها در کشوی پایین (هیچ ابزاری حذف نمی‌شود)
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
const css=document.createElement("style");css.textContent=`
.of.rx{padding:6px 10px calc(6px + env(safe-area-inset-bottom))}
.of.rx>header{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0;padding:0}
.of.rx>header h2{flex:1;margin:0;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.of.rx>header>button{font-size:12px;padding:3px 10px;margin:0}
.of.rx .crumbs{flex-wrap:nowrap;overflow-x:auto;white-space:nowrap;margin:0;font-size:11px;scrollbar-width:none}
.of.rx .crumbs span{flex:none;padding:0 4px;overflow-wrap:normal}
.of.rx>main{flex:1;min-height:0;overflow:auto;padding:10px 4px;margin:0;border-top:1px solid var(--border,#8883)}
.of.rx .bar{padding-top:6px}.of.rx .bar button{width:40px;height:40px}
.rx-drawer{display:none;max-height:42vh;overflow:auto;border-top:2px solid var(--gold,#b08d57);padding:8px 2px;font-size:13px}
.rx-drawer.open{display:block}.rx-drawer button{font-size:12px;padding:4px 10px;min-height:0;margin:2px}`;
document.head.append(css);
let drawer,openState=false;
const tidy=()=>{const box=document.querySelector(".of");if(!box)return;const main=box.querySelector(":scope>main"),bar=box.querySelector(":scope>.bar");
 const poem=main?.querySelector(":scope>.poem");
 if(!poem||!bar){ // صفحهٔ فهرست
  if(!poem){box.classList.remove("rx");drawer?.remove();drawer=null}return}
 box.classList.add("rx");
 if(!bar.querySelector(".rx-more")){ // شعر تازه
  drawer?.remove();drawer=document.createElement("div");drawer.className="rx-drawer";drawer.classList.toggle("open",openState);bar.before(drawer);
  const b=document.createElement("button");b.type="button";b.className="rx-more";b.textContent="⋯";b.setAttribute("aria-label","ابزارها");b.setAttribute("aria-expanded",openState);
  b.onclick=()=>{openState=drawer.classList.toggle("open");b.setAttribute("aria-expanded",openState)};bar.insertBefore(b,bar.children[3]||null)}
 const extra=[...main.children].filter(x=>x!==poem);if(extra.length)drawer.append(...extra)};
const box=document.querySelector(".of");if(box)new MutationObserver(tidy).observe(box,{childList:true,subtree:true});
},0));
