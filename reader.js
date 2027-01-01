// صفحهٔ خواندن: شعر در مرکز، ابزارها در کشوی پایین (هیچ ابزاری حذف نمی‌شود)
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
const css=document.createElement("style");css.textContent=`
.of.rx{padding:6px 10px calc(6px + env(safe-area-inset-bottom))}
.of.rx>header{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0;padding:0}
.of.rx>header h2{flex:1 0 100%;margin:0;font-size:19px;line-height:2.4;text-align:center;white-space:normal}.of.rx>header>button{display:none!important}
.of.rx>header>button{font-size:14px;padding:6px 14px;margin:0;background:var(--surface,#fffdf9)!important;color:var(--accent,#2c4a3e)!important;border:1px solid var(--border,#ddd3bf)!important}@media(prefers-color-scheme:dark){.of.rx>header>button{color:var(--gold,#b08d57)!important}}
.of.rx .crumbs{display:flex;width:100%;flex-wrap:wrap;justify-content:center;text-align:center;margin:2px 0;font-size:16px;line-height:2.2;scrollbar-width:none}
.of.rx .crumbs span{flex:none;padding:2px 5px;overflow-wrap:normal}
.of.rx>main{flex:1;min-height:0;overflow:auto;padding:10px 4px;margin:0;border-top:1px solid var(--border,#8883)}
.of.rx>.bar{display:none}
.rx-tools{border-top:1px solid var(--border,#8883)}
.rx-tools>div{display:flex}
.rx-tools button{flex:1;min-width:0;min-height:48px;background:none;border:0;border-radius:0;padding:2px;color:var(--accent,#2c4a3e);font:11px/1.5 Vazirmatn,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
.rx-tools button:disabled{opacity:.3}.rx-tools svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.rx-tools .liked svg{fill:currentColor}.rx-tools b{font-size:17px}
@media(prefers-color-scheme:dark){.rx-tools button{color:var(--gold,#b08d57)}}
.rx-drawer{display:none;max-height:42vh;overflow:auto;border-top:2px solid var(--gold,#b08d57);padding:8px 2px;font-size:13px}
.rx-drawer.open{display:block}.rx-drawer .rx-dup{display:none!important}
.gm-extra>button,.gm-extra>.gm-link,.gm-rec>summary,.pod>summary,button.gm-link{box-sizing:border-box!important;width:100%;min-height:44px!important;font:13px/1.6 Vazirmatn,sans-serif!important;padding:8px 12px!important;border-radius:14px!important}`;
document.head.append(css);
let drawer,tools,open=false;
const find={like:/پسند|♡|♥/,copy:/^\W*کپی$/,img:/ارسال تصویر/,pick:/گزیده/,voice:/خوانش من/,rec:/خوانش‌های گنجور/,music:/آواز و موسیقی/,game:/حدس شعر/};
const orig=k=>[...(drawer?.querySelectorAll("button,summary")||[])].find(x=>find[k].test(x.textContent.trim()));
const setOpen=v=>{open=v;drawer.classList.toggle("open",v)};
const use=k=>{const o=orig(k);if(!o)return;if(k==="rec"){const d=o.parentElement;if(open&&d.open){d.open=false;setOpen(false)}else{setOpen(true);d.open=true;d.classList.remove("rx-dup");o.scrollIntoView({block:"nearest"})}}else o.click();setTimeout(sync,60)};
const sync=()=>{if(!tools)return;for(const b of tools.querySelectorAll("[data-k]")){const o=orig(b.dataset.k);b.disabled=!o;if(o){if(b.dataset.k!=="rec")o.classList.add("rx-dup");if(b.dataset.k==="like")b.classList.toggle("liked",/♥/.test(o.textContent))}}};
const P={game:"M9 9a3 3 0 1 1 4.500 2.600c-1 .600-1.500 1.200-1.500 2.400M12 18h.01M4 4h16v16H4z",like:"M12 20S3 15 3 9c0-5 7-6 9-2 2-4 9-3 9 2 0 6-9 11-9 11z",copy:"M9 9h11v11H9zM5 15H4V4h11v1",img:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01",pick:"M6 3h12v18l-6-4-6 4zM12 7v5M9.5 9.5h5",voice:"M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M6 11a6 6 0 0 0 12 0M12 17v4",rec:"M4 14v-2a8 8 0 0 1 16 0v2M4 14h4v6H4zM16 14h4v6h-4z",music:"M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0"};
const make=(label,html,fn,k)=>{const b=document.createElement("button");b.type="button";b.innerHTML=html;b.setAttribute("aria-label",label);b.onclick=fn;if(k)b.dataset.k=k;return b};
const icon=(k,label,text)=>make(label,`<svg viewBox="0 0 24 24"><path d="${P[k]}"/></svg>`+(text?`<span>${label}</span>`:""),()=>use(k),k);
const tidy=()=>{const box=document.querySelector(".of");if(!box)return;const main=box.querySelector(":scope>main"),bar=box.querySelector(":scope>.bar"),poem=main?.querySelector(":scope>.poem");
 if(!poem){box.classList.remove("rx");drawer?.remove();tools?.remove();drawer=tools=null;return}
 if(!bar)return;box.classList.add("rx");
 if(!bar.dataset.rx){bar.dataset.rx=1;drawer?.remove();tools?.remove();
  drawer=document.createElement("div");drawer.className="rx-drawer";tools=document.createElement("div");tools.className="rx-tools";
  const size=t=>()=>[...bar.querySelectorAll("button")].find(x=>x.textContent===t)?.click();
  const a=document.createElement("div"),c=document.createElement("div");
  a.append(icon("pick","گزیده‌ها",1),icon("voice","خوانش من",1),icon("rec","خوانش گنجور",1),icon("music","آواز و موسیقی",1),icon("game","حدس شعر",1),make("هوش مصنوعی",'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4zM12 7.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/></svg><span>هوش مصنوعی</span>',()=>window.atlasAI?.open([...document.querySelectorAll(".of>main>.poem .al-line")].map(n=>n.textContent.trim()).join("\n"))));
  c.append(make("بازگشت",'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',()=>box.querySelector(":scope>header>button")?.click()),icon("like","پسند"),icon("copy","کپی"),icon("img","ارسال تصویر"),make("کوچک‌تر","<b dir=ltr>A−</b>",size("A−")),make("بزرگ‌تر","<b dir=ltr>A+</b>",size("A+")),make("ابزارهای دیگر","<b>⋯</b>",()=>setOpen(!open)));
  tools.append(a,c);bar.before(drawer,tools);setOpen(open)}
 const extra=[...main.children].filter(x=>x!==poem);if(extra.length)drawer.append(...extra);sync()};
const box=document.querySelector(".of");if(box)new MutationObserver(tidy).observe(box,{childList:true,subtree:true});
},0));
