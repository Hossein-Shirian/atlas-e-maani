// میز کار مطالعه، بازگشت به پخش، ارسال سایت، حدس شعر در نتایج
(()=>{
const el=(t,x,f,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(f)e.onclick=f;if(c)e.className=c;if(t==="button")e.type="button";return e};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}};
const send=async(title,url)=>{try{if(navigator.share)await navigator.share({title,url});else{await navigator.clipboard.writeText(url);alert("لینک کپی شد")}}catch{}};
window.atlasSend=()=>send("اطلس معانی","https://hossein-shirian.github.io/atlas-e-maani/");
const F=window.atlasFav,bind=F?.bind;
if(bind)F.bind=(b,data,before)=>{bind(b,data,before);if(!b.dataset.fav||b.nextElementSibling?.dataset.guess)return;
 const g=el("button","حدس شعر",async()=>{try{await before?.()}catch{}const d=data();window.atlasGamePoem?.(d.title,d.text.split("\n").map(s=>s.trim()).filter(Boolean))},"small");g.dataset.guess=1;b.after(g)};

let from,at;
addEventListener("click",e=>{if(!e.target.closest(".pbar")){at=e.target;from=e.target.closest("body>*")}},true);
const bar=p=>{const o=from,t=at,m=p.querySelector("audio,iframe"),r=el("div");r.style.cssText="margin-top:4px;justify-content:center";
 r.append(el("button","↩ بازگشت به فهرست",()=>{if(o&&!o.isConnected)document.body.append(o);if(o?.getClientRects().length&&t?.getClientRects().length)t.scrollIntoView({block:"center"});else window.atlasPodcasts()}),el("button","⤴ ارسال لینک",()=>send(p.querySelector("span").textContent,m.src)));p.append(r)};

const K="atlas_desk",DIRTY="desk_dirty",VIEW="desk_view";
const save=d=>{try{localStorage.setItem(K,JSON.stringify(d));localStorage.setItem(DIRTY,1);return true}catch{note("حافظه پر است؛ ذخیره نشد.");return false}};
const BASE=["نوشتاری","صوتی","تصویری"],ICON=["📝","🎙","🖼"],COLORS=["#1f3a44","#5b2333","#2f4a2f","#3a2c5a","#111111","#f3ead3","#ffffff"];
const keysOf=(d,p)=>Object.keys(d).filter(k=>k.startsWith(p)).map(k=>k.slice(p.length));
const types=d=>[...new Set([...BASE,...keysOf(d,"y:")])].filter(t=>!d["y:"+t]?.del);
const eng=(d,t)=>d["y:"+t]?.e??Math.max(0,BASE.indexOf(t));
// برگه‌های نسخه‌های قبلی با همان پوشه‌هایشان دیده می‌شوند
const folderOf=n=>n.f??(n.sub&&n.sub!=="یادداشت"?n.sub:n.topic&&n.topic!=="متفرقه"?n.topic:"");
const items=d=>Object.entries(d).filter(([k])=>k.startsWith("n:")).map(([id,n])=>({...n,id,ty:n.ty||BASE[n.k||0],f:folderOf(n)}));
const live=d=>items(d).filter(x=>!x.x);
const folders=(d,t)=>[...new Set([...keysOf(d,"s:"+t+"|"),...live(d).filter(x=>x.ty===t&&x.f).map(x=>x.f)])];
const clean=h=>{const x=new DOMParser().parseFromString(h,"text/html");for(const n of x.body.querySelectorAll("*")){if(!/^(B|I|U|S|STRIKE|DIV|P|BR|SPAN|FONT|UL|OL|LI|INPUT)$/.test(n.tagName)){n.replaceWith(...n.childNodes);continue}for(const a of[...n.attributes])if(!/^(style|color|face|size|type|checked)$/.test(a.name)||/url\(/i.test(a.value))n.removeAttribute(a.name);if(n.tagName==="INPUT")n.type="checkbox"}return x.body.innerHTML};
const plain=h=>{const e=el("div");e.innerHTML=clean(String(h||"").replace(/<(br|\/div|\/p|\/li)[^>]*>/gi,"$&\n"));return e.textContent};

let box,path=[];
const btn=(t,f,c)=>el("button",t,f,c),div=(c,...a)=>{const e=el("div",null,null,c);e.append(...a);return e};
// پنجرهٔ شیشه‌ای به جای پیام‌های مرورگر
const pop=(title,...kids)=>{box.querySelector(".veil")?.remove();const v=div("veil",div("glass",el("h3",title),...kids));v.onclick=e=>{if(e.target===v)v.remove()};box.append(v);return v};
const note=t=>{const n=div("toast",el("span",t));box?.append(n);setTimeout(()=>n.remove(),1800)};
const askName=(title,value,ok,tools)=>{const i=el("input");let e=0;i.value=value;i.placeholder=title;
 const pick=tools&&div("row",...ICON.map((c,n)=>{const b=btn(c+" "+["نوشتن","صدا","تصویر"][n],()=>{e=n;[...pick.children].forEach((o,j)=>o.classList.toggle("on",j===n))},n?"":"on");return b}));
 const done=()=>{const v=i.value.trim().replace(/\|/g,"");if(!v)return;v0.remove();ok(v,e)};i.onkeydown=ev=>{if(ev.key==="Enter")done()};
 const v0=pop(title,i,...(pick?[pick]:[]),div("row",btn("تأیید",done,"on"),btn("انصراف",()=>v0.remove())));i.focus()};
const sure=(t,yes)=>{const v=pop(t,div("row",btn("بله",()=>{v.remove();yes()},"on"),btn("خیر",()=>v.remove())))};
const backup=()=>{window.atlasBackup.download();localStorage.removeItem(DIRTY)};
const leave=()=>{player?.a.pause();player=null;if(!localStorage.getItem(DIRTY))return box.remove();pop("پیش از خروج پشتیبان بگیریم؟",div("col",btn("💾 پشتیبان و خروج",()=>{backup();box.remove()},"on"),btn("خروج بدون پشتیبان",()=>box.remove())))};
const go=p=>{path=p;draw()};
const up=()=>{const v=box.querySelector(".veil");if(v)return v.remove();path.length?go(path.slice(0,-1)):leave()};
const card$=(label,open,menu,cls)=>{const w=div("card "+(cls||""),btn(label,open,"face"));if(menu){w.append(btn("⋮",menu,"dots"));w.oncontextmenu=e=>{e.preventDefault();menu()}}return w};

const renameProject=(t,n,del)=>{const d=read(K);if(n&&types(d).includes(n))return note("این نام هست.");const e=eng(d,t);
 for(const x of items(d))if(x.ty===t){const{id,...v}=x;d[id]={...v,ty:n||t,...(del&&!v.x?{x:Date.now()}:{})}}
 if(n){d["y:"+n]={e};for(const f of keysOf(d,"s:"+t+"|")){d["s:"+n+"|"+f]={};delete d["s:"+t+"|"+f]}}
 d["y:"+t]={e,del:1};save(d);draw()};
const projectMenu=t=>{const v=pop(t,div("col",btn("✏️ تغییر نام",()=>askName("نام پروژه",t,n=>{if(n!==t)renameProject(t,n)})),btn("🗑 حذف",()=>sure("پروژهٔ «"+t+"» و برگه‌هایش حذف شود؟",()=>renameProject(t,null,true)))))};
const renameFolder=(t,f,n)=>{const d=read(K);for(const x of items(d))if(x.ty===t&&x.f===f){const{id,...v}=x;d[id]={...v,f:n}}delete d["s:"+t+"|"+f];if(n)d["s:"+t+"|"+n]={};save(d);draw()};
const folderMenu=(t,f)=>pop(f,div("col",btn("✏️ تغییر نام",()=>askName("نام پوشه",f,n=>renameFolder(t,f,n))),btn("🗑 حذف پوشه",()=>sure("پوشه حذف شود؟ برگه‌هایش می‌مانند.",()=>renameFolder(t,f,"")))));
const trash=()=>{const a=live.length&&items(read(K)).filter(x=>x.x);pop("سطل بازیافت (۳۰ روز)",div("col",...(a.length?a.map(x=>btn("↩ "+(x.title||plain(x.body).slice(0,30)||"بی‌عنوان"),()=>{const d=read(K);delete d[x.id].x;if(d["y:"+x.ty]?.del)delete d["y:"+x.ty].del;save(d);draw();note("برگشت.")})):[el("p","خالی است.")])))};

function draw(){const d=read(K),[ty,folder,id]=path;box.replaceChildren();box.scrollTop=0;
 if(id)return editor(d);
 const head=el("header");head.append(btn(ty?"›":"✕",up,"icon"),el("h2",folder||ty||"دفتر کار من"));box.append(head,crumb(ty,folder));
 if(!ty){box.append(div("row top",btn("➕ پروژه",()=>askName("نام پروژه","",(n,e)=>{const s=read(K);if(types(s).includes(n))return note("این نام هست.");s["y:"+n]={e};save(s);go([n])},true),"on"),btn("💾 پشتیبان",backup)),
  div("cards grid",...types(d).map(t=>card$(ICON[eng(d,t)]+"\n"+t,()=>go([t]),()=>projectMenu(t)))),btn("🗑 سطل بازیافت",trash,"quiet"));return}
 const E=eng(d,ty),view=localStorage.getItem(VIEW)||"list",mine=live(d).filter(x=>x.ty===ty&&x.f===(folder||"")).reverse();
 const add=()=>{const nid="n:"+Date.now(),s=read(K);s[nid]={ty,f:folder||"",title:eng(s,ty)===1?"خوانش صوتی":"",body:"",html:1};save(s);go([ty,folder||"",nid])};
 head.append(btn(view==="list"?"▦":"☰",()=>{localStorage.setItem(VIEW,view==="list"?"grid":"list");draw()},"icon"));
 box.append(div("row top",btn(E===1?"➕ خوانش صوتی":"➕ برگه",add,"on"),...(folder?[]:[btn("📁 پوشهٔ تازه",()=>askName("نام پوشه","",n=>{const s=read(K);s["s:"+ty+"|"+n]={};save(s);draw()}))])));
 const list=div("cards "+view);if(!folder)list.append(...folders(d,ty).map(f=>card$("📁 "+f,()=>go([ty,f]),()=>folderMenu(ty,f))));
 if(E===2&&mine.length){const al=div("album",...mine.map(x=>{const c=paintCard(x);c.onclick=()=>go([ty,folder||"",x.id]);return c}));box.append(al)}
 else list.append(...mine.map(x=>{const w=card$(x.title||plain(x.body).slice(0,40)||"بی‌عنوان",()=>go([ty,folder||"",x.id]));if(E===1){w.style.cssText="display:flex;gap:6px";const p=btn("▶",()=>play(x.id,p),"on");w.append(p)}return w}));
 box.append(list);if(!list.children.length&&!mine.length)box.append(el("p","اینجا هنوز خالی است.","quiet"))}

const crumb=(ty,folder,leaf)=>{const parts=[["دفتر کار من",[]],...(ty?[[ty,[ty]]]:[]),...(folder?[[folder,[ty,folder]]]:[]),...(leaf?[[leaf]]:[])],n=div("path");parts.forEach(([t,p],i)=>{if(i)n.append("/");n.append(el("span",t,p&&i<parts.length-1?()=>go(p):null))});return n};
let player;
const play=async(id,b)=>{if(player){const same=player.id===id;player.a.pause();player.b.textContent="▶";player=null;if(same)return}
 try{const db=await new Promise((ok,no)=>{const o=indexedDB.open("atlas-myvoice",1);o.onupgradeneeded=()=>o.result.createObjectStore("v");o.onsuccess=()=>ok(o.result);o.onerror=no});
  const v=await new Promise((ok,no)=>{const r=db.transaction("v").objectStore("v").get("desk:"+id);r.onsuccess=()=>ok(r.result);r.onerror=no});db.close();
  const blob=v instanceof Blob?v:v?.blob;if(!blob)return note("هنوز صدایی ضبط نشده.");
  const a=new Audio(URL.createObjectURL(blob)),me=player={id,a,b};a.onended=()=>{b.textContent="▶";if(player===me)player=null};await a.play();b.textContent="⏸"}catch{note("پخش ممکن نشد.")}};
window.atlasDeskBack=()=>{if(box?.isConnected)up()};

function paintCard(x){const c=el("canvas"),g=c.getContext("2d");c.width=c.height=1080;const bg=x.bg||COLORS[0],fg=x.fg||COLORS[5];g.fillStyle=bg;g.fillRect(0,0,1080,1080);g.fillStyle=fg;g.direction="rtl";g.textAlign="center";g.textBaseline="middle";g.font="50px Vazirmatn,serif";
 const lines=[];for(const p of plain(x.body||x.title||"متن شعر").split("\n")){let l="";for(const w of p.split(" ")){if(l&&g.measureText(l+" "+w).width>920){lines.push(l);l=w}else l=l?l+" "+w:w}lines.push(l)}
 const h=Math.min(96,940/lines.length);g.font=h*.55+"px Vazirmatn,serif";lines.forEach((l,i)=>g.fillText(l,540,540+(i-(lines.length-1)/2)*h));return c}

function editor(d){const[ty,folder,id]=path,E=eng(d,ty),x=items(d).find(i=>i.id===id);if(!x)return go([ty]);
 const set=o=>{Object.assign(x,o);const{id:_,...v}=x,s=read(K);s[id]=v;return save(s)};
 const title=el("input",null,null,"title");title.placeholder="عنوان";title.value=x.title||"";title.oninput=()=>set({title:title.value});
 const page=el("div",null,null,"paper");const text=()=>(x.title?x.title+"\n\n":"")+(E===2?x.body||"":page.innerText);
 const close=()=>{if(!x.x&&!x.title&&!plain(x.body).trim()&&E!==1){const s=read(K);delete s[id];save(s)}up()};
 const menu=()=>pop("برگه",div("col",btn("📁 انتقال به پوشه",()=>pop("کدام پوشه؟",div("col",...["",...folders(read(K),ty)].map(f=>btn(f||"بدون پوشه",()=>{set({f});go([ty,f,id])}))))),btn("⤴ ارسال",()=>{navigator.share?navigator.share({text:text()}).catch(()=>{}):navigator.clipboard.writeText(text()).then(()=>note("کپی شد."))}),btn("🗑 حذف",()=>sure("به سطل بازیافت برود؟",()=>{set({x:Date.now()});go(folder?[ty,folder]:[ty])}))));
 const head=el("header");head.append(btn("›",close,"icon"),title,btn("⋮",menu,"icon"));box.append(head,crumb(ty,folder,x.title||(E===1?"خوانش صوتی":"برگه")));
 const bar=div("bar"),done=btn("✓ ذخیره",()=>{if(set({})){close();note("ذخیره شد.")}},"on");
 if(E===2){const t=el("textarea");t.rows=4;t.placeholder="متن یا شعر را بنویسید";t.value=plain(x.body);const view=el("div"),paint=()=>view.replaceChildren(paintCard(x));t.oninput=()=>{set({body:t.value,html:0});paint()};
  const dots=(k)=>div("row",el("span",k==="bg"?"زمینه":"قلم"),...COLORS.map(c=>{const b=btn("",()=>{set({[k]:c});paint()},"dot");b.style.background=c;return b}));
  bar.append(done,btn("⬇ عکس",()=>{const a=el("a");a.href=view.firstChild.toDataURL();a.download=(x.title||"شعر")+".png";a.click()}));box.append(t,dots("bg"),dots("fg"),view,bar);paint();return}
 page.contentEditable=true;page.dataset.hint="اینجا بنویسید…";if(x.html!==0&&x.html)page.innerHTML=clean(x.body||"");else page.innerText=x.body||"";
 page.style.fontSize=(x.size||17)+"px";page.style.color=x.color||"";page.oninput=()=>set({body:page.innerHTML,html:1});
 const size=n=>{const s=Math.min(32,Math.max(12,(x.size||17)+n));page.style.fontSize=s+"px";set({size:s})};
 let range;page.onkeyup=page.onpointerup=page.ontouchend=()=>setTimeout(()=>{const s=getSelection();range=s.rangeCount&&!s.isCollapsed?s.getRangeAt(0).cloneRange():null},50);
 const ink=el("input");ink.type="color";ink.value=x.color||"#1f1d1a";ink.onchange=()=>{if(range){page.focus();const s=getSelection();s.removeAllRanges();s.addRange(range);document.execCommand("foreColor",false,ink.value);set({body:page.innerHTML,html:1})}else{page.style.color=ink.value;set({color:ink.value})}};
 bar.append(btn("الف−",()=>size(-2)),btn("الف+",()=>size(2)),ink,done);
 if(E===1)box.append(btn("🎙 ضبط و شنیدن خوانش من",()=>{localStorage.setItem(DIRTY,1);window.atlasMyVoice("desk:"+id,x.title||ty,page.innerText.split("\n").filter(s=>s.trim()))},"on mic"));
 if(/^https?:/.test(x.url)){const a=el("a","▶ پیوند این برگه");a.href=x.url;a.target="_blank";a.rel="noopener";box.append(a)}
 box.append(page,bar)}

const open=()=>{box?.remove();box=div("desk");path=[];document.body.append(box);
 const d=read(K),old=Object.keys(d).filter(k=>d[k].x&&Date.now()-d[k].x>2592e6);if(old.length){for(const k of old)delete d[k];localStorage.setItem(K,JSON.stringify(d))}draw()};
document.head.append(el("style",`.desk{position:fixed;inset:0;z-index:9000;overflow:auto;direction:rtl;display:flex;flex-direction:column;gap:12px;padding:max(12px,env(safe-area-inset-top)) 14px 16px;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);font:15px/1.9 Vazirmatn,sans-serif}
.desk>*{width:100%;max-width:640px;margin:0 auto;box-sizing:border-box;flex:none}.desk header,.desk .row,.desk .bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.desk h2{flex:1;margin:0;font-size:19px}
.desk button,.desk input,.desk textarea{font:inherit;color:inherit;background:var(--surface,#fffdf9);border:1px solid var(--border,#dfd7c8);border-radius:14px;padding:8px 14px}.desk textarea{width:100%}
.desk .on{background:var(--gold,#b08d57);border-color:transparent;color:#fff}.desk .top>button{flex:1;padding:12px}.desk .icon,.desk .quiet{border:0;background:none}.desk .icon{font-size:22px}.desk .quiet{opacity:.6;text-align:center}
.desk .cards{display:grid;gap:10px}.desk .grid{grid-template-columns:repeat(2,1fr)}.desk .card{position:relative}.desk .face{width:100%;text-align:right;white-space:pre-line;overflow:hidden}.desk .grid .face{min-height:104px;text-align:center;border-radius:20px}.desk .dots{position:absolute;left:4px;top:4px;border:0;background:none;padding:2px 10px}
.desk .title{flex:1;min-width:0;border:0;background:none;font-weight:700}.desk .paper{flex:1 0 50vh;padding:18px;background:var(--surface,#fffdf9);border-radius:16px;outline:none;box-shadow:0 2px 12px #0001}.desk .paper:empty:before{content:attr(data-hint);opacity:.4}
.desk .bar{position:sticky;bottom:0;justify-content:center;padding:8px;border-radius:20px;background:var(--surface,#fffdf9);box-shadow:0 4px 18px #0002}.desk input[type=color]{width:44px;height:40px;padding:4px}
.desk .dot{width:30px;height:30px;padding:0;border-radius:50%}.desk .mic{padding:16px;font-weight:700}.desk canvas{width:100%;border-radius:16px}.desk .album{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px}.desk .album canvas{flex:0 0 86%;scroll-snap-align:center}
.desk .veil{position:fixed;inset:0;max-width:none;z-index:5;display:grid;place-items:center;background:#0005;backdrop-filter:blur(4px)}.desk .glass{width:min(84vw,340px);max-height:75vh;overflow:auto;padding:18px;border-radius:24px;background:color-mix(in srgb,var(--surface,#fffdf9) 72%,transparent);backdrop-filter:blur(18px);border:1px solid #fff6;box-shadow:0 20px 50px #0005;display:flex;flex-direction:column;gap:12px}.desk .glass h3{margin:0;text-align:center;font-size:16px}.desk .glass input{width:100%;box-sizing:border-box}.desk .glass .row{justify-content:center}.desk .col{display:flex;flex-direction:column;gap:8px}
.desk .path{display:flex;flex-wrap:wrap;gap:6px;font-size:12px;opacity:.8}.desk .path span{cursor:pointer;overflow-wrap:anywhere}
.desk .toast{position:fixed;bottom:90px;left:0;right:0;max-width:none;text-align:center;pointer-events:none}.desk .toast span{background:#222d;color:#fff;border-radius:20px;padding:6px 18px}
body.rd-personal #rdPersonal{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}#rdPersonal>.rd-row{grid-column:1/-1}#rdPersonal>.rd-row[hidden]{display:none!important}`));
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
 const nav=document.getElementById("rdNav"),fav=nav&&[...nav.children].find(b=>b.textContent.includes("علاقه"));
 if(fav){const b=fav.cloneNode(true);b.onclick=open;b.querySelector("span").textContent="دفتر کار من";b.querySelector("path")?.setAttribute("d","M3 8h18v12H3zM9 8V4h6v4M3 13h18");fav.before(b)}
 const back=window.atlasBack;window.atlasBack=()=>box?.isConnected&&!document.querySelector(".gm")?(up(),true):!!back?.();
 new MutationObserver(m=>{for(const r of m)for(const n of r.addedNodes)if(n.classList?.contains("pbar"))bar(n)}).observe(document.body,{childList:true})},400));
})();
