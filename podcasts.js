// پادکست: ده سرویس؛ با باز کردن هر کدام بقیه بسته می‌شوند و پخش در پایین صفحه می‌ماند
(()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const css=el("style");css.textContent=`.gm-extra>.pod,.gm-extra>details.pod[open]{flex:1 0 100%!important;order:0}.pod{width:100%;flex:0 0 auto;margin:6px 0;font:12px/1.8 Vazirmatn,sans-serif;direction:rtl}.pod>summary,.svc>summary{cursor:pointer}.pod>summary{color:var(--gold,#b08d57)}
.hub form{display:flex;gap:6px;margin:6px 0}.hub input{flex:1;min-width:0;font:inherit;padding:6px 10px;border-radius:10px;border:1px solid var(--border,#dfd7c8);background:var(--surface,#fffdf9);color:var(--text,#1f1d1a)}
.hub button,.pbar button,.hub a{font:inherit;padding:3px 10px;min-height:32px;border-radius:10px;border:1px solid var(--border,#dfd7c8);background:var(--surface,#fffdf9);color:var(--text,#1f1d1a);text-decoration:none;display:inline-block}
.svc{border:1px solid var(--border,#dfd7c8);border-radius:10px;padding:6px 10px;margin:5px 0}.svc .it{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid var(--border,#dfd7c8)}.svc .it span{grid-column:1/-1;width:100%!important;max-width:100%;min-width:0;white-space:normal!important;overflow:visible!important;overflow-wrap:anywhere;line-height:1.9;unicode-bidi:plaintext;text-align:right}.svc .it>button,.svc .it>a{box-sizing:border-box;width:100%!important;min-width:0!important;min-height:38px!important;margin:0!important;display:flex!important;align-items:center;justify-content:center;border:1px solid var(--border,#dfd7c8);border-radius:10px}.svc .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.pbar{position:fixed;left:6px;right:6px;bottom:calc(6px + env(safe-area-inset-bottom,0px));z-index:10006;direction:rtl;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);border:2px solid var(--gold,#b08d57);border-radius:14px;padding:6px 8px;font:12px/1.7 Vazirmatn,sans-serif;box-shadow:0 8px 24px #0005}
.pbar div{display:flex;gap:8px;align-items:center}.pbar span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pbar audio{width:100%;height:36px}.pbar iframe{width:100%;height:190px;border:0;border-radius:8px}body.has-pod,body.has-pod .gm:not(.gm-view),body.has-pod .of{padding-bottom:240px}`;
document.head.append(css);

const stop=()=>{document.querySelector(".pbar")?.remove();document.body.classList.remove("has-pod")};
// پخش‌کنندهٔ پایین صفحه: تا انتخاب بعدی یا زدن ✕ باز می‌ماند
const play0=(title,src,frame)=>{
  src=String(src).replace(/^http:/,"https:");frame=frame||/vt\/frame|\/embed\/|castbox\/player/.test(src);
  stop();document.querySelector(".gm-view .gm-actions button:last-child")?.click();document.querySelectorAll("audio").forEach(a=>a.pause());
  const bar=el("aside","pbar"),top=el("div"),m=el(frame?"iframe":"audio");top.append(el("span","",title),el("button","","✕ بستن",stop));
  if(!frame&&"mediaSession"in navigator)navigator.mediaSession.metadata=new MediaMetadata({title,artist:"اطلس معانی"});
  m.src=src;if(frame)m.allow="autoplay; encrypted-media; fullscreen";else{m.controls=true;m.autoplay=true}
  bar.append(top,m);if(!frame)m.onerror=()=>{const a=el("a","","پخش مستقیم ممکن نشد؛ باز کردن در مرورگر ↗");a.href=src;a.target="_blank";a.rel="noopener";bar.append(a)};document.body.append(bar);if(!frame)m.play().catch(()=>{});document.body.classList.add("has-pod")};

const getJson=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()};
const play=(t,u,...r)=>window.atlasCap?window.atlasCap(t,u):play0(t,u,...r);
const item=(out,title,fn,page)=>{const r=el("div","it"),K="atlas_media_favs",read=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return{}}};
 let url;window.atlasCap=(t,u)=>url=u;try{fn()}finally{window.atlasCap=null}
 r.append(el("span","",title),el("button","","▶",fn));
 if(url){const h=el("button","",read()[url]?"♥":"♡",()=>{const f=read();if(f[url])delete f[url];else f[url]={t:title,u:url,pod:1,p:window.atlasAboutName};try{localStorage.setItem(K,JSON.stringify(f))}catch{}h.textContent=f[url]?"♥":"♡"});r.append(h)}if(page){const a=el("a","","↗");a.href=page;a.target="_blank";a.rel="noopener";a.title="صفحهٔ این پادکست";a.style.cssText="padding:0 10px;text-decoration:none;font-size:18px";r.append(a)}r.append(el("button","","⤴",async()=>{const u=page||url;if(!u)return;try{if(navigator.share)await navigator.share({title,url:u});else{await navigator.clipboard.writeText(u);alert("لینک کپی شد")}}catch{}}));out.append(r)};
const google=(site,q)=>"https://www.google.com/search?q="+encodeURIComponent("site:"+site+" "+q);
const SERVICES=[
  {name:"اپل پادکست",site:"podcasts.apple.com",load:async(q,out)=>{
    const d=await getJson("https://itunes.apple.com/search?media=podcast&entity=podcastEpisode&limit=10&term="+encodeURIComponent(q));
    for(const x of d.results||[])if(x.episodeUrl){const t=x.trackName+" — "+(x.collectionName||"");item(out,t,()=>play(t,x.episodeUrl),x.collectionViewUrl||x.trackViewUrl)}}},
  {name:"آپارات",site:"aparat.com",load:async(q,out)=>{
    const d=await getJson("https://www.aparat.com/etc/api/videoBySearch/text/"+encodeURIComponent(q)+"/perpage/10");
    for(const x of d.videobysearch||[])item(out,x.title,()=>play(x.title,"https://www.aparat.com/video/video/embed/videohash/"+x.uid+"/vt/frame",true),"https://www.aparat.com/v/"+x.uid)}},
  {name:"کست‌باکس",site:"castbox.fm",extra:acts=>acts.append(el("button","","▶ کانال اجراهای خصوصی",()=>play("کست‌باکس","https://castbox.fm/app/castbox/player/id2090062?autoplay=0",true)))},
  {name:"شنوتو",site:"shenoto.com"},{name:"ناملیک",site:"namlik.me"},{name:"ایران‌صدا",site:"iranseda.ir"},
  {name:"تلوبیون",site:"telewebion.com"},{name:"طاقچه",site:"taaghche.com"},{name:"نوار",site:"navaar.ir"},
  {name:"ساندکلاد (شاید با فیلترشکن)",site:"soundcloud.com"}];

const hub=()=>{
  const root=el("div","hub"),form=el("form"),input=el("input"),go=el("button","","🔍 جست‌وجو"),list=el("div");
  input.type="search";input.placeholder="شعر، خواننده، موضوع";go.type="submit";form.append(input,go);root.append(form,list);
  const cards=SERVICES.map(s=>{
    const d=el("details","svc"),out=el("div"),acts=el("div","acts");let shown=null;d.append(el("summary","",s.name),out,acts);
    d.run=async()=>{const q=input.value.trim();if(!d.open||q===shown)return;shown=q;out.textContent="";acts.textContent="";
      const a=el("a","",q?"نتایج «"+q+"» در سایت ↗":"رفتن به سایت ↗");a.href=q?google(s.site,q):"https://"+s.site;a.target="_blank";a.rel="noopener";
      s.extra?.(acts);acts.append(a,el("button","","بستن",()=>d.open=false));
      if(!s.load)return;if(!q){out.textContent="عبارتی بنویسید و «جست‌وجو» را بزنید.";return}
      out.textContent="در حال جست‌وجو…";
      try{const got=el("div");await s.load(q,got);if(shown!==q)return;out.textContent="";out.append(got.children.length?got:el("small","","چیزی پیدا نشد."))}
      catch{if(shown!==q)return;shown=null;out.textContent="نمایش در همین صفحه ممکن نشد؛ پیوند پایین را بزنید."}};
    d.ontoggle=()=>{if(d.open){cards.forEach(o=>{if(o!==d)o.open=false});d.run()}};list.append(d);return d});
  let t;const run=()=>{clearTimeout(t);cards.forEach(d=>d.run())};
  input.oninput=()=>{clearTimeout(t);t=setTimeout(run,800)};
  form.onsubmit=e=>{e.preventDefault();input.blur();run();if(!cards.some(d=>d.open))cards[0].open=true};
  root.set=q=>{input.value=q;run()};return root};

window.atlasPlay=play;window.atlasPodHub=hub;
window.atlasPodcasts=()=>{
  const box=el("div","atlas-favs gm gm-top"),head=el("header");head.append(el("h2","","🎧 پادکست"),el("button","","بستن",()=>box.remove()));
  box.append(head,hub());box.style.zIndex=10002;document.body.append(box)};

// سطر بستهٔ زیر جست‌وجوها و شعرها
const section=window.atlasPodSection=query=>{
  const d=el("details","pod"),h=hub();d.append(el("summary","","🎙 پادکست‌های مرتبط"),h);
  d.ontoggle=e=>{if(e.target===d&&d.open)h.set(query().trim().replace(/[،,»·]+/g," "))};
  d.refresh=()=>{d.open=false};return d};
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
  new MutationObserver(()=>{for(const box of document.querySelectorAll(".atlas-favs.gm:not([data-pod])")){
    const find=box.querySelector(":scope>input[type=search]");if(!find)continue;box.dataset.pod=1;
    (box.children[1]||find).after(section(()=>[...box.querySelectorAll("input[type=search]")].find(i=>!i.closest(".pod")&&i.value.trim())?.value||""))}
  }).observe(document.body,{childList:true,subtree:true});
  const base=window.atlasPoemTools;
  if(base)window.atlasPoemTools=(url,name,lines)=>{const row=base(url,name,lines),p=String(name).split(/ [»·] /);row.insertBefore(section(()=>p.length>1?p[0]+" "+p.at(-1):p[0]),row.querySelector(":scope>.gm-rec"));return row};
}));
})();
