// پادکست‌های مرتبط: یک سطر بسته؛ فقط با باز کردن کاربر دریافت می‌شود
(()=>{
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const css=el("style");css.textContent=`.pod{width:100%;flex:0 0 auto;margin:6px 0;font:12px/1.8 Vazirmatn,sans-serif;direction:rtl}.pod[hidden]{display:none}.pod>summary{cursor:pointer;color:var(--gold,#b08d57)}
.pod input{width:100%;box-sizing:border-box;font:inherit;padding:4px 10px;border-radius:10px;border:1px solid var(--border,#dfd7c8);background:var(--surface,#fffdf9);color:var(--text,#1f1d1a)}.pod .it{padding:6px 0;border-bottom:1px solid var(--border,#dfd7c8)}.pod audio{width:100%;height:32px}.pod a{display:inline-block;margin-top:6px;color:var(--accent,#2c4a3e)}@media(prefers-color-scheme:dark){.pod a{color:var(--gold)}}`;
document.head.append(css);
const section=query=>{
  const d=el("details","pod"),body=el("div"),own=el("input"),f=el("form");own.type="search";own.placeholder="عبارت را بنویسید و Enter بزنید";f.append(own);d.append(el("summary","","🎙 پادکست‌های مرتبط"),f,body);let shown;
  const load=async()=>{
    const q=own.value.replace(/[،,»·]+/g," ").replace(/\s+/g," ").trim();if(!d.open||!q||q===shown)return;shown=q;body.textContent="در حال جست‌وجو…";
    const link=el("a","","جست‌وجو در کست‌باکس ↗");link.href="https://www.google.com/search?q="+encodeURIComponent("site:castbox.fm "+q);link.target="_blank";link.rel="noopener";
    try{const r=await fetch("https://itunes.apple.com/search?media=podcast&entity=podcastEpisode&limit=5&term="+encodeURIComponent(q));if(!r.ok)throw 0;
      const list=(await r.json()).results||[];if(shown!==q)return;body.textContent="";
      if(!list.length)body.append(el("div","","در پادکست‌های اپل چیزی پیدا نشد."));
      for(const x of list){const it=el("div","it");it.append(el("div","",x.trackName+" — "+(x.collectionName||"")));
        if(x.episodeUrl){const a=el("audio");a.controls=true;a.preload="none";a.src=x.episodeUrl;a.onplay=()=>document.querySelectorAll("audio").forEach(o=>o!==a&&o.pause());it.append(a)}body.append(it)}
    }catch{if(shown!==q)return;shown=null;body.textContent="جست‌وجوی پادکست انجام نشد؛ اینترنت را بررسی کنید."}
    body.append(link)};
  d.ontoggle=()=>{if(d.open){own.value=query().trim()||own.value;load()}};f.onsubmit=e=>{e.preventDefault();load()};d.refresh=()=>{own.value=query().trim();d.open=false;shown=null};return d};
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
  // جست‌وجوی اصلی
  const form=document.getElementById("smartForm"),q=document.getElementById("smartQ");
  if(form&&q){const s=section(()=>q.value);form.after(s);form.addEventListener("submit",()=>s.refresh());document.addEventListener("click",e=>{if(e.target.closest?.("#smartReset"))setTimeout(s.refresh)})}
  // صفحهٔ شعر و موسیقی
  new MutationObserver(()=>{for(const box of document.querySelectorAll(".atlas-favs.gm:not([data-pod])")){
    const find=box.querySelector(":scope>input[type=search]");if(!find)continue;box.dataset.pod=1;
    const s=section(()=>[...box.querySelectorAll("input[type=search]")].find(i=>!i.closest(".pod")&&i.value.trim())?.value||"");(box.children[1]||find).after(s)}
  }).observe(document.body,{childList:true,subtree:true});
  // زیر هر شعر
  const base=window.atlasPoemTools;
  if(base)window.atlasPoemTools=(url,name,lines)=>{const row=base(url,name,lines),p=String(name).split(/ [»·] /);row.append(section(()=>p.length>1?p[0]+" "+p.at(-1):p[0]));return row};
}));
})();
