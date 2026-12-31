// راهنمای قالب‌ها، عنوان‌های بلند، برگرداندن حذف، کشیدن برای پیمایش
addEventListener("DOMContentLoaded",()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;return e};
document.head.append(el("style","",`.of:not(.rx)>header>button{position:fixed;bottom:calc(14px + env(safe-area-inset-bottom));right:14px;z-index:5;border-radius:24px;padding:8px 20px;background:var(--surface,#fffdf9)!important;color:var(--accent,#2c4a3e)!important;border:1px solid var(--gold,#b08d57)!important;box-shadow:0 3px 12px #0002}.of:not(.rx)>main{padding-bottom:80px}
.al-sort,.al-more,.al-del,.al-hint{font:13px Vazirmatn,sans-serif;background:none!important;border:0!important;color:var(--gold,#b08d57)!important;cursor:pointer}.al-more{display:block;width:100%;padding:14px;background:linear-gradient(#8881,transparent)!important}.al-del{display:block;margin:40px auto 10px;color:#a4473d!important}.al-hint{display:block;font-size:11px;opacity:.65;margin:-4px 0 6px}
.of main .row>span>small{display:block}.al-long>span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.al-long.open>span{display:block}
.al-pop{position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;padding:24px;background:#0004;direction:rtl}.al-pop>div,.al-undo{background:var(--surface,#fffdf9);color:var(--accent,#2c4a3e);border-radius:18px;padding:18px;max-width:420px;max-height:70vh;overflow:auto;line-height:2;box-shadow:0 8px 30px #0003}.al-undo{position:fixed;bottom:80px;left:16px;right:16px;margin:auto;z-index:10050}`));
const forms={"غزل":"غزل","قصیده|قصاید":"قصیده","رباعی":"رباعی","مثنوی":"مثنوی","قطعات|قطعه":"قطعه (شعر)","ترجیع":"ترجیع‌بند","ترکیب":"ترکیب‌بند","دوبیتی":"دوبیتی","مسمط":"مسمط"};
const pop=async title=>{const body=el("p","","در حال دریافت…"),o=el("div","al-pop","",()=>o.remove()),card=el("div");card.append(el("b","",title),body);o.append(card);document.body.append(o);
 try{const r=await fetch("https://fa.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(title));if(!r.ok)throw 0;body.textContent=(await r.json()).extract;card.append(el("small","","منبع: ویکی‌پدیای فارسی (CC BY-SA)"))}catch{body.textContent="توضیح دریافت نشد؛ اینترنت را بررسی کنید."}};
window.atlasNav={
 hint(row,name){const k=Object.keys(forms).find(k=>new RegExp(k).test(name));if(k)row.after(el("button","al-hint","ⓘ "+forms[k].replace(" (شعر)","")+" چیست؟",()=>pop(forms[k])))},
 clamp(row,title){if(title.length<45)return;row.classList.add("al-long");row.append(el("button","al-hint","⌄",e=>{e.stopPropagation();row.classList.toggle("open")}))},
 undo(name,fn){const t=el("div","al-undo",name+" حذف شد. ");t.append(el("button","al-sort","برگرداندن",async()=>{t.remove();await fn()}));document.body.append(t);setTimeout(()=>t.remove(),30000)}};
document.addEventListener("click",e=>e.target.closest(".of.rx>header h2")?.classList.toggle("open"));
// در فهرست‌ها: کشیدن به راست = عقب، به چپ = جلو (در صفحهٔ شعر، کشیدن شعر قبلی و بعدی است)
let x,y,ahead=[];
addEventListener("touchstart",e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
addEventListener("touchend",e=>{const box=e.target.closest?.(".of");if(!box||box.classList.contains("rx"))return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)<80||Math.abs(dy)>50)return;
 if(dx>0){const h=box.querySelector("header h2")?.textContent;const b=box.querySelector(":scope>header>button");if(b?.textContent==="بازگشت"){ahead.push(h);b.click()}}
 else{const n=ahead.pop();[...box.querySelectorAll("main .row>span")].find(s=>n&&s.firstChild?.textContent.replace("📖 ","")===n)?.click()}},{passive:true});
});
// دسته‌بندی آثار از روی گنجور، و صفحهٔ «بیشتر بدانیم»
addEventListener("DOMContentLoaded",()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;return e};
const norm=t=>String(t).replace(/[\u064B-\u065F\u200c\s]/g,"").replace(/[أإآ]/g,"ا").replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/ۀ|هٔ/g,"ه");
const busy={},get=async u=>{const r=await fetch("https://api.ganjoor.net/api/ganjoor/"+u);if(!r.ok)throw 0;return r.json()};
window.atlasNav.norm=norm;
window.atlasNav.group=(id,done)=>{const k="atlas_tree_"+id;try{const c=localStorage.getItem(k);if(c)return JSON.parse(c)}catch{}
 if(id>0&&!busy[id]){busy[id]=1;(async()=>{try{const map={},tops=(await get("poet/"+id)).cat.children||[];
  for(const t of tops)for(const s of (await get("cat/"+t.id+"?poems=false")).cat.children||[])map[norm(s.title)]=t.title;
  localStorage.setItem(k,JSON.stringify(map));done()}catch{busy[id]=0}})()}return{}};
let page;
window.atlasAbout=name=>{page?.remove();page=el("div","al-about");const info=el("div"),pod=el("details"),vid=el("details"),q=el("input"),form=el("form"),enc=encodeURIComponent;
 const link=(t,u)=>{const a=el("a","",t+" ↗");a.href=u;a.target="_blank";a.rel="noopener";return a};
 const json=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()};
 const isFa=t=>{t=String(t);return /[\u0600-\u06FF]/.test(t)&&!/[ٹڈڑںھہۃۓےةݨ]/.test(t)&&!/(^|\s)(کی|کا|کو|میں|اور|نے|سے|پر|في|فی|على|علي|إلى|مسرحية|حضرت|صاحب|بیان)(\s|$)/.test(t)};
 const faStrict=t=>isFa(t)&&/(^|\s|\u200c)(است|را|های|ها|کیست|زندگی|زندگینامه|درباره|برای|خوانش|استاد|دکتر|مستند|شرح|قسمت|بخش|بود|شد)(\s|$|\u200c|[؟?!.،])/.test(t);
 const SRC={"آپارات":async s=>(await json("https://www.aparat.com/etc/api/videoBySearch/text/"+enc(s)+"/perpage/30")).videobysearch.filter(v=>isFa(v.title)).map(v=>[v.title,"https://www.aparat.com/video/video/embed/videohash/"+encodeURIComponent(v.uid)+"/vt/frame",v.description||(v.sender_name?"منتشرکننده: "+v.sender_name:"")]),
  "دیلی‌موشن":async s=>(await json("https://api.dailymotion.com/videos?limit=50&fields=id,title,description&search="+enc(s))).list.filter(v=>faStrict(v.title+" "+(v.description||""))&&isFa(v.title)).map(v=>[v.title,"https://www.dailymotion.com/embed/video/"+encodeURIComponent(v.id),v.description]),
  "آرشیو اینترنت":async s=>(await json("https://archive.org/advancedsearch.php?output=json&rows=40&fl[]=identifier&fl[]=title&fl[]=description&q="+enc("("+s+") AND mediatype:movies"))).response.docs.filter(v=>faStrict(v.title+" "+v.description)&&isFa(v.title)).map(v=>[v.title,"https://archive.org/embed/"+encodeURIComponent(v.identifier),v.description])};
 const videos=s=>{const about=el("div"),frame=el("iframe"),tabs=el("div"),list=el("div");frame.hidden=true;frame.allow="fullscreen; encrypted-media; picture-in-picture";frame.allowFullscreen=true;
  const q2=el("input"),f2=el("form");q2.value=s;f2.className="al-vs";f2.append(q2,el("button","","جست‌وجو"));let cur="آپارات";
  const load=async k=>{cur=k;const term=q2.value.trim();list.replaceChildren(el("p","","در حال جست‌وجو…"));try{const all=await SRC[k](term),strict=term===s?all.filter(x=>relevant(x[0])):[],got=(strict.length?strict:all).slice(0,10);list.replaceChildren(...(got.length?got.map(([t,u,ds])=>{const d=el("div");d.append(el("button","al-item","▶ "+t,()=>{frame.src=u;frame.hidden=false;const tx=new DOMParser().parseFromString(String(ds||""),"text/html").body.textContent.trim();about.replaceChildren(el("b","",t),el("p","",tx||"برای این ویدیو توضیحی ثبت نشده است."));frame.scrollIntoView({block:"start"})}),heart(t,u));return d}):[el("p","",k+" برای این عبارت چیزی ندارد؛ عبارت فارسی دیگری بنویسید.")]))}catch{list.replaceChildren(el("p","",k+" اجازهٔ نمایش نتایج در اپ را نداد؛ از لینک پایین باز کنید."))}};
  f2.onsubmit=e=>{e.preventDefault();load(cur)};
  Object.keys(SRC).forEach(k=>tabs.append(el("button","",k,()=>load(k))));
  vid.replaceChildren(el("summary","","🎬 ویدیوها"),f2,tabs,frame,about,list);vid.ontoggle=()=>{if(!vid.open)frame.src="about:blank",frame.hidden=true;else if(!list.childNodes.length)load("آپارات")};if(vid.open)load("آپارات")};
 const KEY="atlas_media_favs",read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
 const heart=(t,u)=>{const b=el("button","al-heart",read()[u]?"♥":"♡",e=>{e.preventDefault();const f=read();if(f[u])delete f[u];else f[u]={t,u,p:name};try{localStorage.setItem(KEY,JSON.stringify(f))}catch{}b.textContent=f[u]?"♥":"♡"});return b};
 const who=name==="مولانا"?/مولانا|مولوی|رومی/:new RegExp(name.split(" ").pop());
 const relevant=t=>{t=String(t).replace(/ي/g,"ی").replace(/ك/g,"ک");return who.test(t)&&!/[ٹڈڑںھہۓےة]/.test(t)&&/کیست|زندگی|شعر|غزل|مثنوی|شاعر|دیوان|حکایت|مستند|بلخی|ادبیات/.test(t)};
 const saved=el("details");saved.append(el("summary","","♥ پسندیده‌ها"));
 const player=el("iframe");player.hidden=true;player.allowFullscreen=true;
 const fill=()=>{const rows=Object.values(read()).filter(x=>x.p===name).map(x=>{const d=el("div");d.append(x.pod?el("button","al-item","▶ "+x.t,()=>window.atlasPlay?.(x.t,x.u)):/embed/.test(x.u)?el("button","al-item","▶ "+x.t,()=>{player.src=x.u;player.hidden=false}):link(x.t,x.u),heart(x.t,x.u));return d});saved.replaceChildren(saved.firstChild,player,...(rows.length?rows:[el("p","","هنوز چیزی پسند نکرده‌اید.")]))};
 const only=d=>d.addEventListener("toggle",()=>{if(!d.open){if(d===saved)player.src="about:blank",player.hidden=true;return}for(const o of[pod,vid,saved])if(o!==d)o.open=false;if(d===saved)fill()});
 [pod,vid,saved].forEach(only);
 new MutationObserver(()=>pod.querySelectorAll("a[href]:not([data-h])").forEach(a=>{a.dataset.h=1;a.after(heart(a.textContent.trim(),a.href))})).observe(pod,{childList:true,subtree:true});
 window.atlasAboutName=name;
 const run=async()=>{const s=q.value.trim();info.replaceChildren(el("p","","در حال جست‌وجو…"));
  videos(s.replace(/\s*کیست\s*$/,""));vid.append(el("small","","بازکردن در سایت‌های دیگر:"),link("یوتیوب","https://www.youtube.com/results?search_query="+enc(s)),link("آپارات","https://www.aparat.com/search/"+enc(s)),link("نماشا","https://www.namasha.com/search?q="+enc(s)),link("دیلی‌موشن","https://www.dailymotion.com/search/"+enc(s)),link("ویمئو","https://vimeo.com/search?q="+enc(s)),link("ویدیوهای گوگل","https://www.google.com/search?tbm=vid&q="+enc(s)));
  if(pod.open)pod.hub?.set(s);
  try{const j=await(await fetch("https://fa.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&prop=extracts&exintro=1&explaintext=1&gsrsearch="+enc(s.replace("کیست","شاعر")))).json();
   const list=Object.values(j.query?.pages||{}).sort((a,b)=>a.index-b.index);
   info.replaceChildren(...list.map((r,i)=>{const d=el("details");d.open=!i;d.append(el("summary","",r.title),el("p","",r.extract),link("ادامه در ویکی‌پدیا","https://fa.wikipedia.org/wiki/"+enc(r.title)));return d}),link("جست‌وجو در گوگل","https://www.google.com/search?q="+enc(s)))}
  catch{info.replaceChildren(el("p","","جست‌وجو ممکن نشد؛ اینترنت را بررسی کنید."))}};
 pod.append(el("summary","","🎙 پادکست‌ها"));pod.ontoggle=e=>{if(e.target===pod&&pod.open&&!pod.hub&&window.atlasPodHub){pod.hub=window.atlasPodHub();pod.append(pod.hub);pod.hub.set(name)}};
 q.value=name+" کیست";form.append(q,el("button","","جست‌وجو"));form.onsubmit=e=>{e.preventDefault();run()};
 page.append(el("button","","✕ بستن",()=>page.remove()),el("h3","","درباره "+name+" بیشتر بدانیم"),form,info,pod,vid,saved);document.body.append(page);run()};
document.head.append(el("style","",`.al-media{margin-inline-start:auto;display:flex;flex-direction:column;align-items:center;gap:4px;width:84px;background:none!important;border:0!important;padding:0;font:11px/1.6 Vazirmatn,sans-serif;color:var(--accent,#2c4a3e)}.al-media svg{width:46px;height:46px;padding:9px;box-sizing:border-box;border-radius:50%;fill:none;stroke:var(--gold,#b08d57);stroke-width:1.5;stroke-linejoin:round;border:1px solid var(--gold,#b08d57);box-shadow:0 0 0 4px #b08d5722}@media(prefers-color-scheme:dark){.al-media{color:var(--gold,#b08d57)}}.al-about{position:fixed;inset:0;z-index:900;overflow:auto;direction:rtl;padding:14px 16px 90px;line-height:2;background:var(--bg,Canvas);color:var(--accent,CanvasText)}.al-about details{border:1px solid var(--border,#8884);border-radius:14px;padding:8px 12px;margin:8px 0}.al-about iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;margin:8px 0}.al-about .al-item{display:block;width:100%;text-align:right;margin:5px 0}.al-about a{display:block;color:var(--gold,#b08d57);padding:4px 0}.al-about .al-vs{margin:8px 0}.al-about form{display:flex;gap:6px}.al-about input{flex:1;font:inherit;border-radius:12px;border:1px solid var(--border,#8884);padding:4px 10px}.al-about button{font:inherit;border-radius:12px;border:1px solid var(--gold,#b08d57);background:none;color:inherit;padding:2px 12px}`));
setTimeout(()=>{const back=window.atlasBack;window.atlasBack=()=>page?.isConnected?(page.remove(),true):!!back?.()},0);
});
