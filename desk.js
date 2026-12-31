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

const K="atlas_desk",DIRTY="desk_dirty";
const save=d=>{try{localStorage.setItem(K,JSON.stringify(d));localStorage.setItem(DIRTY,1);return true}catch{alert("حافظه پر است؛ ذخیره نشد.")}};
const put=(k,v)=>{const d=read(K);if(v)d[k]=v;else delete d[k];return save(d)};
const BASE=["نوشتاری","صوتی","تصویری"],ICON=["📝","🎙","🖼"];
const SUBS=[["ترجمه","خاطره","یادداشت"],["خوانش شعر"],["کارت شعر"]];
const TOP="سعدی،حافظ،مولوی،فردوسی،عطار،نظامی،خیام،سنایی،عین‌القضات،سهروردی،عشق،فراق،وصال،بهار،امید،غم،حیرت،متفرقه".split("،");
const keysOf=(d,p)=>Object.keys(d).filter(k=>k.startsWith(p)).map(k=>k.slice(p.length));
const types=d=>[...new Set([...BASE,...keysOf(d,"y:")])];
const eng=(d,t)=>BASE.includes(t)?BASE.indexOf(t):d["y:"+t]?.e||0;
const items=d=>Object.entries(d).filter(([k])=>k.startsWith("n:")).map(([id,n])=>({...n,id,ty:n.ty||BASE[n.k||0],sub:n.sub||"یادداشت",topic:n.topic||"متفرقه"}));
const site=()=>[...Object.values(window.atlasFav?.all()||{}).map(f=>({title:f.title,body:f.text,ty:BASE[0]})),...Object.values(read("atlas_notes")).filter(n=>n.note).map(n=>({title:n.name,body:n.note,ty:BASE[0]})),...Object.values(read("atlas_media_favs")).map(f=>({title:f.t,url:f.u,ty:BASE[1]}))];
const clean=h=>{const x=new DOMParser().parseFromString(h,"text/html");for(const n of x.body.querySelectorAll("*")){if(!/^(B|I|U|S|STRIKE|DIV|P|BR|SPAN|FONT|UL|OL|LI|INPUT)$/.test(n.tagName)){n.replaceWith(...n.childNodes);continue}for(const a of[...n.attributes])if(!/^(style|color|face|size|type|checked)$/.test(a.name)||/url\(/i.test(a.value))n.removeAttribute(a.name);if(n.tagName==="INPUT")n.type="checkbox"}return x.body.innerHTML};
const esc=s=>{const e=el("div",s||"");return e.innerHTML.replace(/\n/g,"<br>")};

let box,path=[];
const btn=(t,f,c)=>el("button",t,f,c),row=(...a)=>{const r=el("div",null,null,"r");r.append(...a);return r};
const ask=(q,v="")=>prompt(q,v)?.trim();
const select=(list,val,f)=>{const s=el("select");for(const[v,t]of list)s.add(new Option(t,v));s.value=val;s.onchange=()=>f(s.value,s);return s};
const color=(v,f,label)=>{const l=el("label",label),i=el("input");i.type="color";i.value=v;i.oninput=()=>f(i.value);l.append(i);return l};
const backup=()=>{window.atlasBackup.download();localStorage.removeItem(DIRTY)};
const leave=()=>{if(!localStorage.getItem(DIRTY))return box.remove();const m=el("div",null,null,"ask"),c=el("div");
 c.append(el("p","چیزهای تازه‌ای دارید که پشتیبان‌شان را نگرفته‌اید. اول پشتیبان بگیرم؟"),btn("💾 پشتیبان و خروج",()=>{backup();box.remove()},"on"),btn("خروج بدون پشتیبان",()=>box.remove()),btn("ماندن",()=>m.remove()));m.append(c);box.append(m)};
const go=p=>{path=p;draw()};
const up=()=>path.length?go(path.slice(0,-1)):leave();

function draw(){const d=read(K),[ty,sub,id]=path;box.replaceChildren();box.scrollTop=0;
 const head=el("header");head.append(el("h2","💼 دفتر کار من"),btn("✕",leave));
 const crumbs=row(btn("خانه",leave),btn("دفتر کار",()=>go([])),...path.map((p,i)=>btn(i<2?p:"برگه",()=>go(path.slice(0,i+1)))));crumbs.className="r crumbs";box.append(head,crumbs);
 if(!ty){const form=el("div");form.hidden=true;
  form.append(el("p","نوع پروژه:"),row(...types(d).map(t=>btn(ICON[eng(d,t)]+" "+t,()=>go([t]))),btn("+ جدید",()=>{const n=ask("نام نوع تازه");if(!n)return;const e=+ask("ابزار کار: ۱ نوشتن، ۲ صدا، ۳ تصویر","1").replace(/[۱-۳]/,c=>"۰۱۲۳".indexOf(c))-1;put("y:"+n,{e:[0,1,2].includes(e)?e:0});go([n])})));
  const g=el("div",null,null,"grid");g.append(...types(d).map(t=>btn(ICON[eng(d,t)]+"\n"+t+" ("+items(d).filter(x=>x.ty===t).length+")",()=>go([t]),"tile")));
  box.append(row(btn("➕ پروژه",()=>form.hidden=!form.hidden,"on big"),btn("💾 پشتیبان‌گیری",backup,"big")),el("small",localStorage.getItem(DIRTY)?"⚠️ ذخیره فراموش نشه! تغییر تازه دارید.":"پس از هر کار تازه پشتیبان بگیرید."),form,g);return}
 const E=eng(d,ty);
 if(!sub){const subs=[...new Set([...(SUBS[BASE.indexOf(ty)]||[]),...keysOf(d,"s:"+ty+"|"),...items(d).filter(x=>x.ty===ty).map(x=>x.sub),...(site().some(x=>x.ty===ty)?["ذخیره‌های سایت"]:[])])];
  const g=el("div",null,null,"grid");g.append(...subs.map(s=>btn(s,()=>go([ty,s]),"tile")),btn("+ "+ty+" تازه",()=>{const n=ask("نام زبانه");if(n){put("s:"+ty+"|"+n,{});go([ty,n])}},"tile"));box.append(g);return}
 if(sub==="ذخیره‌های سایت"){box.append(...site().filter(x=>x.ty===ty).map(x=>{const f=el("details");f.append(el("summary",x.title||"بدون عنوان"),el("p",x.body||""));if(/^https?:/.test(x.url)){const a=el("a","▶ باز کردن");a.href=x.url;a.target="_blank";a.rel="noopener";f.append(a)}return f}));return}
 if(id)return editor(d,E);
 const mine=items(d).filter(x=>x.ty===ty&&x.sub===sub),all=[...new Set([...TOP,...keysOf(d,"t:")])];
 let topic="متفرقه";const add=t=>{const nid="n:"+Date.now();if(put(nid,{ty,sub,topic:t,title:"",body:"",html:1,at:Date.now()}))go([ty,sub,nid])};
 box.append(row(select(all.map(t=>[t,"موضوع: "+t]),topic,v=>topic=v),btn("+ موضوع",()=>{const n=ask("نام موضوع");if(n){put("t:"+n,{p:0});add(n)}}),btn("➕ برگهٔ تازه",()=>add(topic),"on")));
 for(const t of[...new Set(mine.map(x=>x.topic))]){const f=el("details"),a=mine.filter(x=>x.topic===t).reverse();f.open=true;f.append(el("summary","📁 "+t+" ("+a.length+")"));
  if(E===2){const al=el("div",null,null,"album");al.append(...a.map(x=>{const c=card(x);c.onclick=()=>go([ty,sub,x.id]);return c}));f.append(el("small","ورق بزنید ↔"),al)}
  else f.append(...a.map(x=>btn((x.star?"⭐ ":"")+(x.title||"بدون عنوان")+(x.tags?" #"+x.tags:""),()=>go([ty,sub,x.id]),"item")));box.append(f)}
 if(!mine.length)box.append(el("p","هنوز برگه‌ای نیست؛ موضوع را انتخاب کنید و «برگهٔ تازه» را بزنید."))}

function card(x){const c=el("canvas"),g=c.getContext("2d");c.width=c.height=1080;g.fillStyle=x.bg||"#1f3a44";g.fillRect(0,0,1080,1080);g.fillStyle=g.strokeStyle=x.fg||"#f3e3b5";g.lineWidth=4;g.strokeRect(40,40,1000,1000);g.direction="rtl";g.textAlign="center";g.textBaseline="middle";
 const lines=[];for(const p of String(x.body||x.title||"متن شعر").split("\n")){let l="";g.font="48px Vazirmatn,serif";for(const w of p.split(" ")){if(l&&g.measureText(l+" "+w).width>920){lines.push(l);l=w}else l=l?l+" "+w:w}lines.push(l)}
 const h=Math.min(90,940/lines.length);g.font=h*.55+"px Vazirmatn,serif";lines.forEach((l,i)=>g.fillText(l,540,540+(i-(lines.length-1)/2)*h));return c}

function editor(d,E){const[ty,sub,id]=path,x=items(d).find(i=>i.id===id);if(!x)return go([ty,sub]);
 const set=o=>{Object.assign(x,o,{at:Date.now()});const{id:_,...v}=x;put(id,v)};
 const title=el("input");title.placeholder="عنوان";title.value=x.title||"";title.oninput=()=>set({title:title.value});box.append(title);
 const del=btn("🗑 حذف",()=>{if(confirm("حذف شود؟")){put(id);go([ty,sub])}});
 const move=select([...new Set([...TOP,...keysOf(d,"t:"),x.topic])].map(t=>[t,"پوشه: "+t]),x.topic,v=>set({topic:v}));
 const star=btn(x.star?"⭐":"☆",()=>{set({star:!x.star});draw()}),tags=btn("🏷 برچسب",()=>{const t=prompt("برچسب",x.tags||"");if(t!=null)set({tags:t.trim()})});
 if(E===2){const t=el("textarea");t.rows=5;t.placeholder="متن یا شعر";t.value=x.body||"";const view=el("div"),paint=()=>view.replaceChildren(card(x));
  t.oninput=()=>{set({body:t.value});paint()};
  const fav=site().filter(s=>s.body),png=()=>view.firstChild.toDataURL("image/png");
  box.append(select([["","درج از پسندها و یادداشت‌ها…"],...fav.map((s,i)=>[i,s.title])],"",v=>{if(v!==""){t.value=fav[v].body;t.oninput()}}),t,row(color(x.bg||"#1f3a44",v=>{set({bg:v});paint()},"زمینه "),color(x.fg||"#f3e3b5",v=>{set({fg:v});paint()},"قلم ")),view,
   row(btn("⬇ ذخیرهٔ عکس",()=>{const a=el("a");a.href=png();a.download=(x.title||"شعر")+".png";a.click()}),btn("⤴ ارسال",async()=>{const f=new File([await(await fetch(png())).blob()],"sher.png",{type:"image/png"});navigator.share?.({files:[f]}).catch(()=>{})}),star,tags,move,del));paint();return}
 const page=el("div",null,null,"paper");page.contentEditable=true;page.innerHTML=x.html?clean(x.body||""):esc(x.body);page.style.background=x.paper||"";
 const keep=()=>set({body:page.innerHTML,html:1});page.oninput=keep;page.onchange=e=>{e.target.toggleAttribute?.("checked",e.target.checked);keep()};
 const cmd=(c,v)=>{page.focus();document.execCommand(c,false,v);keep()};
 const tool=(t,c,v)=>{const b=btn(t,()=>cmd(c,v));b.onmousedown=e=>e.preventDefault();return b};
 const bar=row(tool("↶","undo"),tool("↷","redo"),tool("B","bold"),tool("I","italic"),tool("U","underline"),tool("S","strikeThrough"),tool("•","insertUnorderedList"),tool("1.","insertOrderedList"),tool("☑","insertHTML",'<input type="checkbox">&nbsp;'),tool("⇥","justifyRight"),tool("↔","justifyCenter"),tool("⇤","justifyLeft"),
  color("#8a4b32",v=>cmd("foreColor",v),"رنگ"),color("#ffe58a",v=>cmd("hiliteColor",v),"ماژیک"),
  select([["","قلم"],["Vazirmatn","وزیر"],["serif","نسخ"],["Tahoma","تاهوما"]],"",(v,s)=>{if(v)cmd("fontName",v);s.value=""}),
  select([["","اندازه"],[2,"کوچک"],[3,"عادی"],[5,"بزرگ"],[7,"خیلی بزرگ"]],"",(v,s)=>{if(v)cmd("fontSize",v);s.value=""}));bar.className="r bar";
 const text=()=>(x.title||"")+"\n\n"+page.innerText;
 const menu=el("details");menu.append(el("summary","⋮ امکانات برگه"),row(btn("🔍 جست‌وجو",()=>{const q=ask("جست‌وجو در برگه");if(q&&!window.find?.(q,false,false,true))alert("پیدا نشد")}),color(x.paper||"#fffdf9",v=>{page.style.background=v;set({paper:v})},"کاغذ"),btn("⛶ تمام‌صفحه",()=>box.classList.toggle("full")),move,tags,star,
  btn("⤴ ارسال",()=>{if(navigator.share)navigator.share({text:text()}).catch(()=>{});else navigator.clipboard.writeText(text())}),btn("💾 ذخیره به‌صورت متن",()=>{const a=el("a");a.href=URL.createObjectURL(new Blob([text()]));a.download=(x.title||"برگه")+".txt";a.click()}),del));
 box.append(menu);
 if(E===1){box.append(el("p","متن را بنویسید و سپس با ابزار «خوانش من» ضبطش کنید."),btn("🎙 ضبط و شنیدن خوانش من",()=>{localStorage.setItem(DIRTY,1);window.atlasMyVoice("desk:"+id,x.title||x.topic,page.innerText.split("\n").filter(s=>s.trim()))},"on big"))}
 if(/^https?:/.test(x.url)){const a=el("a","▶ پیوند این برگه");a.href=x.url;a.target="_blank";a.rel="noopener";box.append(a)}
 box.append(page,bar)}

const open=()=>{box?.remove();box=el("div",null,null,"desk");path=[];document.body.append(box);draw()};
document.head.append(el("style",`.desk{position:fixed;inset:0;z-index:9000;overflow:auto;direction:rtl;padding:max(12px,env(safe-area-inset-top)) 12px 260px;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);font:14px/1.9 Vazirmatn,sans-serif}
.desk>*{max-width:640px;margin:0 auto 8px}.desk small{display:block}.desk header{display:flex;justify-content:space-between;border-bottom:2px solid var(--gold,#b08d57)}.desk h2{font-size:18px}
.desk button,.desk select,.desk input,.desk textarea{font:inherit;color:inherit;background:var(--surface,#fffdf9);border:1px solid var(--border,#dfd7c8);border-radius:10px;padding:5px 10px}.desk>input,.desk textarea{display:block;width:100%;box-sizing:border-box}
.desk .r{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.desk .crumbs button{border:0;background:none;color:var(--gold,#b08d57);padding:0 4px}.desk .crumbs button+button:before{content:"‹ "}
.desk .on{background:var(--gold,#b08d57);color:#fff}.desk .big{flex:1;padding:12px;font-weight:700}.desk .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.desk .tile{min-height:76px;white-space:pre-line;border-radius:16px}
.desk .item{display:block;width:100%;text-align:right;margin:4px 0}.desk p{white-space:pre-wrap}.desk .paper{min-height:50vh;background:var(--surface,#fffdf9);border-radius:8px;padding:14px;outline:none;box-shadow:0 2px 10px #0002}
.desk .bar{position:sticky;bottom:0;flex-wrap:nowrap;overflow-x:auto;background:var(--bg,#f6f3ec);padding:6px 0}.desk .bar>*{flex:none}.desk input[type=color]{width:34px;height:30px;padding:0;vertical-align:middle}
.desk canvas{width:100%;border-radius:12px}.desk .album{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px}.desk .album canvas{flex:0 0 85%;scroll-snap-align:center}.desk.full>:not(.paper,.bar){display:none}.desk.full .paper{min-height:85vh}.desk.full .paper{max-width:none}
.desk .ask{position:fixed;inset:0;max-width:none;background:#0008;display:grid;place-items:center}.desk .ask>div{background:var(--bg,#f6f3ec);border-radius:16px;padding:16px;margin:20px;display:grid;gap:8px}
body.rd-personal #rdPersonal{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}#rdPersonal>.rd-row{grid-column:1/-1}#rdPersonal>.rd-row[hidden]{display:none!important}`));
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
 const nav=document.getElementById("rdNav"),fav=nav&&[...nav.children].find(b=>b.textContent.includes("علاقه"));
 if(fav){const b=fav.cloneNode(true);b.onclick=open;b.querySelector("span").textContent="دفتر کار من";b.querySelector("path")?.setAttribute("d","M3 8h18v12H3zM9 8V4h6v4M3 13h18");fav.before(b)}
 const back=window.atlasBack;window.atlasBack=()=>box?.isConnected&&!document.querySelector(".gm")?(up(),true):!!back?.();
 new MutationObserver(m=>{for(const r of m)for(const n of r.addedNodes)if(n.classList?.contains("pbar"))bar(n)}).observe(document.body,{childList:true})},400));
})();
