// حدس شعر: حفظ کردن با جای خالی
addEventListener("DOMContentLoaded",()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;return e};
document.head.append(el("style","",`#gg{position:fixed;inset:0;z-index:10002;overflow:auto;direction:rtl;text-align:right;background:var(--bg,Canvas);color:var(--accent,CanvasText);padding:10px 16px 80px;line-height:2.2}#gg button{font:inherit;color:inherit;background:none;border:1px solid var(--border,#8884);border-radius:18px;padding:3px 14px;margin:3px;cursor:pointer}#gg select{display:block;width:100%;font:inherit;color:inherit;background:transparent;border:1px solid var(--border,#8884);border-radius:14px;padding:4px 10px;margin-bottom:8px}#gg .tools{margin-top:48px;border-top:1px solid var(--border,#8883);padding-top:8px;opacity:.85}#gg .tools button,#gg .tools summary{font-size:12px!important;min-height:34px!important;padding:3px 10px!important}#gg .poets{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}#gg .poets button{display:flex;align-items:center;gap:8px;margin:0;padding:6px 10px;text-align:right}#gg .poets button[hidden]{display:none}#gg .poets img{width:40px;height:40px;border-radius:50%;object-fit:cover;border:1px solid var(--gold,#b08d57)}#gg .poets button{content-visibility:auto;contain-intrinsic-size:auto 56px}#gg .top{display:flex;justify-content:space-between;align-items:center}#gg .score{text-align:center;font-size:13px;color:var(--gold,#b08d57)}#gg .poem-line{white-space:nowrap;overflow:hidden;font-size:19px;font-weight:700;padding:4px 0}#gg .c{border-bottom:1px solid var(--border,#8883);padding:8px 0}#gg input{box-sizing:border-box;font:inherit!important;margin:0!important;text-align:center;color:inherit;background:var(--surface,#8881)!important;border:1px dashed var(--gold,#b08d57)!important;border-radius:10px;padding:2px 6px!important;min-height:0!important;height:auto!important;max-width:100%}#gg input.ok{background:#3c9d5c40!important;border:2px solid #3c9d5c!important;animation:ggpop .5s}#gg input.bad,#gg .chips button.bad{background:#c0564b26!important;border-color:#c0564b66!important}@keyframes ggpop{50%{transform:scale(1.08)}}#gg .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:5px}#gg .chips button{max-width:100%;overflow-wrap:anywhere;line-height:2;font-size:12px;font-weight:400;margin:0;padding:0 10px;background:#ffffff55;backdrop-filter:blur(8px);border-color:#b08d5744;box-shadow:0 2px 8px #0001}@media(prefers-color-scheme:dark){#gg .chips button{background:#ffffff14}}
#gg{padding:12px 14px 80px;line-height:1.9}#gg>*{max-width:600px;margin-inline:auto}#gg button{background:var(--surface,#fffdf9);color:var(--text,CanvasText);border:1px solid var(--border,#8884);border-radius:14px;min-height:44px;margin:0}
#gg .score{width:fit-content;margin:10px auto;padding:3px 16px;border-radius:99px;border:1px solid var(--gold,#b08d57);font-weight:700}#gg h3{text-align:center;margin:10px auto;font-size:21px}#gg p{text-align:center;margin:14px auto 8px;font-weight:700}
#gg .find{display:flex;gap:8px}#gg .find input{flex:1;min-width:0;border-style:solid!important;border-radius:14px;padding:8px 12px!important}#gg .find button,#gg .go{background:var(--gold,#b08d57);color:#fff;border-color:transparent;font-weight:700}
#gg .src,#gg .modes{display:grid;gap:8px;margin-top:10px;margin-bottom:10px}#gg .src{grid-template-columns:repeat(3,1fr)}#gg .src button{font-size:13px;padding:6px 2px;min-height:60px}#gg .modes{grid-template-columns:1fr 1fr}#gg .modes button{min-height:64px;font-weight:700;border-top:3px solid var(--gold,#b08d57)}
#gg .paper,#gg .c{background:var(--surface,#fffdf9);border:1px solid var(--border,#8884);border-radius:18px;padding:10px 12px;margin-bottom:10px;text-align:center}#gg .c .chips{margin:4px 0 8px}#gg .chips button{min-height:36px;font-size:14px;padding:2px 12px;border-radius:99px;border-color:var(--gold,#b08d57)}
#gg .poets button{min-height:56px}#gg .top button{padding:2px 16px}`));
let box,stack=[];
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const screen=(title,...k)=>{if(!box?.isConnected){document.querySelector(".gm-view:not(.min) .gm-minimize")?.click();box=el("div");box.id="gg";document.body.append(box)}const top=el("div","top");top.append(el("button","","→ برگشت",()=>{stack.pop();const p=stack.pop();p?p():box.remove()}),el("button","","⟲ از نو",()=>{stack=[];start()}));
 box.replaceChildren(top,el("div","score","🏆 شعرهایی که کامل درست گفته‌ای: "+(read("atlas_game_count")||0).toLocaleString("fa")),el("h3","",title),...k);box.scrollTop=0;
 requestAnimationFrame(()=>box.querySelectorAll(".poem-line").forEach(x=>{const c=document.createElement("canvas").getContext("2d"),fam=getComputedStyle(x).fontFamily,wid=(t,n)=>{c.font="700 "+n+"px "+fam;return c.measureText(t).width},i=x.querySelector("input");
  const full=i&&x.textContent.trim()==="";if(i&&!full)i.style.width=(wid(i.dataset.a,100)/100+1.4)+"em";
  let n=19;const over=()=>full?wid(i.dataset.a,n)+28>x.clientWidth:x.scrollWidth>x.clientWidth;x.style.fontSize=n+"px";while(over()&&n>9)x.style.fontSize=(n-=.5)+"px";if(over()&&!full)x.style.whiteSpace="normal"}))};
const api=async u=>{const r=await fetch("https://api.ganjoor.net/api/ganjoor/"+u);if(!r.ok)throw 0;return r.json()};
const split=t=>String(t).split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
const norm=t=>t.replace(/[\u064B-\u065F\u0670]/g,"").replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/[أإ]/g,"ا").replace(/ۀ|هٔ/g,"ه").replace(/[\s\u200c.،؛؟!:«»]/g,"");
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const fail=()=>screen("حدس شعر",el("p","","شعر دریافت نشد؛ اینترنت را بررسی کنید."),el("button","","برگشت",start));
const list=(title,items)=>{stack.push(()=>list(title,items));screen(title,...(items.length?items.map(([t,l,u])=>{const x=el("button","",t,()=>{if(u)urls[t]=u;view(t,l)});x.style.cssText="display:block;width:100%;text-align:right";return x}):[el("p","","موردی پیدا نشد.")]))};
const ORD="حافظ|سعدی|مولانا|فردوسی|خیام|عطار|نظامی|ناصر خسرو|سنایی|پروین|شهریار|بیدل|صائب|سهراب|فروغ|نیما|شاملو|ایرج|باباطاهر|عین‌القضات|خاقانی|انوری|عبید|ابوسعید|رودکی|وحشی".split("|");
const rank=p=>{const i=ORD.findIndex(n=>(p.nickname||p.name).includes(n));return i<0?99:i};
const lines=c=>{const d=el("div","paper");c.forEach((t,i)=>{const x=el("div","poem-line",t);if(i%2)x.style.cssText="border-bottom:1px solid var(--border,#8883);padding-bottom:10px";d.append(x)});return d};
const start=()=>{stack=[start];const q=el("input");q.placeholder="واژه یا مصرعی از شعر…";
  const find=async()=>{if(!q.value.trim())return;screen("در حال جست‌وجو…");const norm=s=>String(s).replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/[\u064B-\u065F\u200c]/g," ").replace(/\s+/g," "),term=norm(q.value.trim());
  let local=[...mine,...(window.atlasFav?.all()||[]).map(f=>[f.title,split(f.text)]),...(read(PREV)||[])];
  try{const g=await window.atlasGolha?.dump();local.push(...(g?.texts||[]).map(t=>[t.title,t.verses]))}catch{}
  local=local.filter(([t,l])=>norm(t+" "+(l||[]).join(" ")).includes(term));
  try{local.push(...(await api("poems/search?PageNumber=1&PageSize=30&term="+encodeURIComponent(q.value.trim()))).map(x=>[x.fullTitle,split(x.plainText),x.fullUrl]))}catch{if(!local.length)return fail()}
  list("کدام شعر؟",[...new Map(local.map(x=>[x[0],x])).values()])};
 const raw=read("atlas_e_maani_entries_v2"),mine=(Array.isArray(raw)?raw:raw?.entries||[]).filter(e=>e?.text).map(e=>[[e.source,e.edition].filter(Boolean).join(" » ")||String(e.text).slice(0,30),split(e.text)]);
 const row=el("div","find"),src=el("div","src");row.append(q,el("button","","جست‌وجو",find));q.onkeydown=e=>{if(e.key==="Enter")find()};src.append(el("button","","↺ شعرهای قبلی",()=>list("شعرهای قبلی",read(PREV)||[])),el("button","","♡ پسندها",()=>list("پسندها",(window.atlasFav?.all()||[]).map(f=>[f.title,split(f.text)]))),el("button","","🗂 مخزن شخصی",()=>list("مخزن شخصی",mine)));screen("حدس شعر",row,src,el("p","","یا شاعر را انتخاب کن:"),poetPicker())};
const urls={};
const tools=(title,l)=>{const w=el("div","tools"),url=urls[title]||"",d={title,text:l.join("\n")};
 const f=window.atlasFav?.tools(d);if(f){[...f.querySelectorAll("button")].find(b=>b.textContent==="حدس شعر")?.remove();w.append(f)}
 const r=window.atlasPoemTools?.(url,title,l);if(r)w.append(r);
 if(url){const m=el("span");w.append(m);setTimeout(()=>window.atlasMusicFor?.(url,m,d))}return w};
const local=()=>{try{return JSON.parse(localStorage.getItem("atlas_poets"))||[]}catch{return[]}};
let POETS;
const allPoets=async()=>{if(POETS)return POETS;const m=new Map(),add=a=>(a||[]).forEach(p=>{const n=p.nickname||p.name;if(n)m.set(n,{...m.get(n),...p})});
 add(local());for(const get of[()=>api("poets"),()=>window.atlasLib?.refresh(),async()=>local(),()=>window.atlasLib?.catalog()]){try{const r=await get();add(Array.isArray(r)?r:r?.poets||r?.items)}catch{}}
 const list=[...m.values()].sort((a,b)=>rank(a)-rank(b)||(a.nickname||a.name).localeCompare(b.nickname||b.name,"fa"));if(list.length>30)POETS=list;return list};
const fold=t=>norm(String(t)).replace(/آ/g,"ا");
const poetPicker=()=>{const w=el("div"),f=el("input"),count=el("small"),grid=el("div","poets");f.placeholder="نام شاعر…";let cards=[],t;
 const filter=()=>{const q=fold(f.value);let n=0;for(const[b,k]of cards){b.hidden=!k.includes(q);if(!b.hidden)n++}count.textContent=n.toLocaleString("fa")+" شاعر"};
 f.oninput=()=>{clearTimeout(t);t=setTimeout(filter,120)};count.textContent="در حال دریافت فهرست شاعران…";
 allPoets().then(list=>{cards=list.map(p=>{const name=p.nickname||p.name,b=el("button","","",()=>poet(name));if(p.imageUrl){const i=el("img");i.loading="lazy";i.decoding="async";i.alt="";i.src="https://api.ganjoor.net"+p.imageUrl;i.onerror=()=>i.remove();b.append(i)}b.append(el("span","",name));return[b,fold(name+" "+(p.name||""))]});grid.replaceChildren(...cards.map(c=>c[0]));filter()});
 w.append(f,count,grid);return w};
const poet=async name=>{stack.push(()=>poet(name));screen(name,el("p","","در حال دریافت…"));
 try{const x=(await allPoets()).find(p=>(p.nickname||p.name)===name);if(!x?.id)throw 0;
  const q=el("input");q.placeholder="واژه‌ای از شعر "+name+"…";
  screen(name,el("button","","🎲 شعر تصادفی",async()=>{try{const r=await api("poem/random?poetId="+x.id);urls[r.fullTitle]=r.fullUrl;view(r.fullTitle,split(r.plainText))}catch{fail()}}),el("p",""," یا جست‌وجو:"),q,el("button","","جست‌وجو",async()=>{if(!q.value.trim())return;try{list("کدام شعر؟",(await api("poems/search?pageNumber=1&pageSize=20&poetId="+x.id+"&term="+encodeURIComponent(q.value.trim()))).map(r=>[r.fullTitle,split(r.plainText),r.fullUrl]))}catch{fail()}}))}catch{fail()}};
const PREV="atlas_game_poems";
const view=(title,l)=>{try{localStorage.setItem(PREV,JSON.stringify([[title,l,urls[title]],...(read(PREV)||[]).filter(p=>p[0]!==title||p[1].join()!==l.join())].slice(0,100)))}catch{}
 stack.push(()=>view(title,l));screen(title,el("p","","چه چیزی حذف شود؟"),modes(title,l),lines(l),tools(title,l))};
const modes=(title,l)=>{const w=el("div","modes");w.append(...["مصرع‌های اول","مصرع‌های دوم","بخشی از کلمات","تصادفی (اول یا دوم)"].map((t,m)=>el("button","",t,()=>play(title,l,m))));return w};
const play=(title,all,m)=>{stack.push(()=>play(title,all,m));let left=0,pick=0;const done=el("h3");done.style.textAlign="center";
 const words=all.join(" ").split(/\s+/),body=el("div");let couplet;
 all.forEach((line,i)=>{if(i%2===0){couplet=el("div","c");body.append(couplet);pick=Math.random()*2|0}
  const row=el("div","poem-line");let ans=line,before="",after="";const hide=m===2||i%2===(m===3?pick:m);
  if(!hide){row.textContent=line;couplet.append(row);return}
  if(m===2){const w=line.split(/\s+/),n=w.length>3?2:1,s=Math.random()*(w.length-n+1)|0;ans=w.slice(s,s+n).join(" ");before=w.slice(0,s).join(" ");after=w.slice(s+n).join(" ")}
  left++;const inp=el("input"),chips=el("div","chips");inp.dataset.a=ans;if(m!==2)inp.style.width="100%";
  const good=()=>{inp.value=ans;inp.readOnly=true;inp.className="ok";chips.remove();if(!--left){const n=(read("atlas_game_count")||0)+1;try{localStorage.setItem("atlas_game_count",n)}catch{}box.querySelector(".score").textContent="🏆 شعرهایی که کامل درست گفته‌ای: "+n.toLocaleString("fa");done.textContent="🌟 آفرین! همه درست بود."}};
  inp.oninput=()=>{inp.className="";if(!inp.readOnly&&norm(inp.value)===norm(ans))good()};inp.onchange=()=>{if(!inp.readOnly&&inp.value)inp.className="bad"};
  const pool=m===2?[...new Set(words.map((w,j)=>ans.includes(" ")?w+" "+(words[j+1]||""):w))]:all;
  mix([ans,...mix(pool.filter(x=>norm(x)!==norm(ans))).slice(0,2)]).forEach(t=>{const c=el("button","",t,()=>norm(t)===norm(ans)?good():c.classList.add("bad"));chips.append(c)});
  row.append(before,inp,after);couplet.append(row,chips)});
 screen(title,body,done,tools(title,all))};
window.atlasGame=start;window.atlasGamePoem=(t,l)=>{stack=[];view(t,l)};
setTimeout(()=>{const f=window.atlasFav,base=f?.tools;if(!base)return;
 f.tools=(d,extra)=>{const row=base.call(f,d,extra),b=el("button","","حدس شعر",()=>{const t=split(d.text);if(t.length){stack=[];view(d.title,t)}});b.type="button";b.style.cssText=row.lastElementChild?.style.cssText||"";row.append(b);return row}},0);
setTimeout(()=>{const back=window.atlasBack;window.atlasBack=()=>box?.isConnected&&!document.querySelector(".gm")?(box.remove(),true):!!back?.()},0);
});
