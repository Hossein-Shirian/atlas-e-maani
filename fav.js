// علاقه‌مندی‌های صوتی و تصویری، و پیام «به علاقه‌مندی‌ها رفت»
addEventListener("DOMContentLoaded",()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;return e};
document.head.append(el("style","",`.fv-toast{position:fixed;left:24px;right:24px;bottom:90px;margin:auto;max-width:360px;z-index:10060;text-align:center;direction:rtl;padding:8px 14px;border-radius:24px;background:#fffdf9b0;backdrop-filter:blur(10px);border:1px solid #b08d5755;color:#2c4a3e;font:13px/1.8 Vazirmatn,sans-serif;pointer-events:none;box-shadow:0 4px 18px #0002}.pbar{z-index:10050!important}.fv{border:1px solid #b08d5766;border-radius:16px;padding:10px 14px;margin:10px 0}.fv summary{font-weight:700}.fv .r{display:flex;align-items:center;gap:6px;border-bottom:1px solid #8883;padding:6px 0}.fv .r span{flex:1}.fv button,.fv a{font:inherit;background:none;border:0;color:inherit;padding:2px 8px;text-decoration:none}`));
let timer;const toast=t=>{document.querySelector(".fv-toast")?.remove();const d=el("div","fv-toast",t);d.setAttribute("role","status");document.body.append(d);clearTimeout(timer);timer=setTimeout(()=>d.remove(),2500)};
document.addEventListener("click",e=>{const b=e.target.closest?.("button");if(b&&/[♡♥]|پسند/.test(b.textContent))setTimeout(()=>{if(b.textContent.includes("♥"))toast("♥ به بخش علاقه‌مندی‌ها منتقل شد")},80)},true);
const K="atlas_media_favs",read=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return{}}};
const isVideo=x=>/dailymotion|archive\.org\/embed|videohash|youtube|aparat\.com\/v\//.test(x.u),isPod=x=>x.pod||/\.(mp3|m4a)(\?|$)|podcast|castbox/i.test(x.u);
const section=()=>{const wrap=el("div","fv-wrap"),all=Object.values(read());
 [["🎙 پادکست‌ها",x=>isPod(x)],["🎬 ویدیوها",x=>!isPod(x)&&isVideo(x)],["🔗 پیوندها",x=>!isPod(x)&&!isVideo(x)]].forEach(([title,test])=>{const items=all.filter(test),d=el("details","fv");d.append(el("summary","",title+" ("+items.length.toLocaleString("fa")+")"));
  items.forEach(x=>{const r=el("div","r"),play=/\.(mp3|m4a)(\?|$)|vt\/frame|\/embed\//i.test(x.u);r.append(el("span","",(x.p?x.p+" · ":"")+x.t));
   if(play||x.pod)r.append(el("button","","▶",()=>window.atlasPlay?.(x.t,x.u,/vt\/frame|\/embed\//.test(x.u))));
   const a=el("a","","↗");a.href=x.u;a.target="_blank";a.rel="noopener";r.append(a,el("button","","✕",()=>{const f=read();delete f[x.u];try{localStorage.setItem(K,JSON.stringify(f))}catch{}r.remove()}));d.append(r)});
  if(!items.length)d.append(el("small","","هنوز چیزی نیست."));wrap.append(d)});return wrap};
const attach=box=>{const put=()=>{if(!box.querySelector(":scope>.fv-wrap")){const s=section(),h=box.querySelector(":scope>header");h?h.after(s):box.prepend(s)}};put();new MutationObserver(put).observe(box,{childList:true})};
new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(n=>n.classList?.contains("al-fav")&&attach(n)))).observe(document.body,{childList:true});
});
