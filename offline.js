(()=>{
const API="https://api.ganjoor.net/api/ganjoor",net=globalThis.fetch.bind(globalThis);
const norm=s=>String(s).replace(/[\u064B-\u065F\u0670\u0654]/g,"").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[أإ]/g,"ا").replace(/ۀ/g,"ه").replace(/[\u200c\s]+/g," ").trim();
const ent=s=>s.replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&amp;/g,"&").trim();

async function unzip(file){
  const b=new Uint8Array(await file.arrayBuffer()),v=new DataView(b.buffer),dec=new TextDecoder(),out={};
  let e=b.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;
  if(e<0)throw Error("فایل epub نیست");
  let p=v.getUint32(e+16,true);
  for(let i=v.getUint16(e+10,true);i>0;i--){
    const method=v.getUint16(p+10,true),size=v.getUint32(p+20,true),n=v.getUint16(p+28,true),at=v.getUint32(p+42,true);
    const name=dec.decode(b.subarray(p+46,p+46+n));
    p+=46+n+v.getUint16(p+30,true)+v.getUint16(p+32,true);
    if(!/(ncx|cat[^/]*\.xhtml)$/.test(name))continue;
    const start=at+30+v.getUint16(at+26,true)+v.getUint16(at+28,true),raw=b.subarray(start,start+size);
    out[name]=method?await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text():dec.decode(raw);
  }
  return out;
}
async function parse(file){
  const f=await unzip(file),ncx=Object.keys(f).find(k=>k.endsWith("ncx"));
  const name=ent((f[ncx]||"").match(/<docAuthor>\s*<text>([\s\S]*?)<\/text>/)?.[1]||"");
  const poems=[];
  for(const [k,h] of Object.entries(f)){
    if(k===ncx)continue;
    const sec=ent(h.match(/<title>([\s\S]*?)<\/title>/)?.[1]||"").replace(/\s*-\s*بخش.*$/,"");
    for(const part of h.split(/<h2[^>]*>/).slice(1)){
      const m=part.match(/id="poem-(\d+)"(?:\s+href="([^"]*)")?[^>]*>([\s\S]*?)<\/a>/);if(!m)continue;
      const verses=[...part.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(x=>ent(x[1])).filter(Boolean);
      const title=ent(m[3]);
      poems.push({id:+m[1],title,fullTitle:[name,sec,title].filter(Boolean).join(" » "),fullUrl:(m[2]||"").replace("https://ganjoor.net",""),verses});
    }
  }
  if(!name||!poems.length)throw Error("شعری در فایل پیدا نشد");
  return {name,poems};
}
if(typeof document==="undefined"){globalThis.parseEpub=parse;return;}

let dbp,cache;
const db=()=>dbp||=new Promise((ok,no)=>{const o=indexedDB.open("atlas-epub",1);o.onupgradeneeded=()=>o.result.createObjectStore("p",{keyPath:"id"});o.onsuccess=()=>ok(o.result);o.onerror=()=>no(o.error)});
const run=async(mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const r=fn(d.transaction("p",mode).objectStore("p"));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})};
const all=async()=>cache||=await run("readonly",s=>s.getAll());
const poetList=()=>{try{return JSON.parse(localStorage.getItem("atlas_poets"))||[]}catch{return[]}};
const slug=p=>"/"+(p.poems[0].fullUrl.split("/")[1]||"");
const same=(p,x)=>x&&(x.fullUrl===slug(p)||norm(x.name)===norm(p.name));
const realId=p=>poetList().find(x=>same(p,x))?.id??p.id;
const json=x=>new Response(JSON.stringify(x),{headers:{"Content-Type":"application/json"}});
const full=(m,p)=>({...m,poet:{id:realId(p),name:p.name},plainText:m.verses.join("\n"),verses:m.verses.map(text=>({text}))});
async function loadPoets(opt){
  const r=await net(API+"/poets",opt);if(!r.ok)throw Error(r.status);
  const d=await r.json();localStorage.setItem("atlas_poets",JSON.stringify(d));return d;
}
window.fetch=async(input,opt)=>{
  const url=String(input?.url||input);
  if(!url.startsWith(API))return net(input,opt);
  const u=new URL(url),path=u.pathname.replace("/api/ganjoor",""),q=u.searchParams;
  let local=[];try{local=await all()}catch{}
  if(path==="/poets"){
    try{return json(await loadPoets(opt))}
    catch(e){const d=poetList();for(const p of local)if(!d.some(x=>same(p,x)))d.push({id:p.id,name:p.name,fullUrl:slug(p)});if(d.length)return json(d);throw e}
  }
  const pid=q.get("poetId"),any=!pid||pid==="0";
  const mine=any?local:local.filter(p=>String(realId(p))===pid||String(p.id)===pid);
  const id=path.match(/^\/poem\/(\d+)$/)?.[1];
  if(id){for(const p of local){const m=p.poems.find(x=>x.id==id);if(m)return json(full(m,p))}return net(input,opt)}
  const search=()=>{
    const words=norm(q.get("term")||"").split(" "),size=+q.get("pageSize")||20,from=((+q.get("pageNumber")||1)-1)*size,hits=[];
    for(const p of mine)for(const m of p.poems){m._t||=norm(m.verses.join(" ")+" "+m.title);if(words.every(w=>m._t.includes(w)))hits.push([m,p])}
    return json(hits.slice(from,from+size).map(([m,p])=>full(m,p)));
  };
  const random=()=>{const p=mine[Math.random()*mine.length|0];return json(full(p.poems[Math.random()*p.poems.length|0],p))};
  const handler=path==="/poems/search"?search:path==="/poem/random"?random:null;
  if(!handler||!mine.length)return net(input,opt);
  if(!any)return handler();
  if(!navigator.onLine)return handler();
  try{return await net(input,{...opt,signal:AbortSignal.timeout(8000)})}catch{return handler()}
};
addEventListener("DOMContentLoaded",()=>{
  const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
  const css=el("style",`.of-open{position:fixed;bottom:16px;left:16px;z-index:9998;background:var(--accent,#2c4a3e);color:#fff;border:1px solid var(--gold,#b08d57);border-radius:24px;padding:10px 18px;font:inherit}
.of{position:fixed;inset:0;z-index:9999;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);display:flex;flex-direction:column;padding:12px;direction:rtl;font-family:Vazirmatn,Tahoma,sans-serif}.of[hidden]{display:none}
.of header,.of li{display:flex;justify-content:space-between;align-items:center;gap:8px}.of h2{color:var(--accent,#2c4a3e);margin:0;font-family:Gulzar,serif}.of input[type=search]{padding:10px 14px;border-radius:12px;border:1px solid var(--gold,#b08d57);font:inherit;margin:10px 0}
.of ul{list-style:none;margin:0;padding:0;overflow:auto;flex:1}.of li{padding:10px 4px;border-bottom:1px solid var(--border,#dfd7c8)}.of small{opacity:.7;margin-inline-start:8px}.of button{background:var(--accent,#2c4a3e);color:#fff;border:0;border-radius:10px;padding:6px 16px;font:inherit}.of button.del{background:none;color:var(--danger,#8b2e2e);border:1px solid var(--gold,#b08d57)}`);
  const open=el("button","📚 شاعران آفلاین","of-open"),box=el("div","","of");box.hidden=true;
  box.innerHTML='<header><h2>شاعران آفلاین</h2><button>بستن</button></header><input type="search" placeholder="نام شاعر"><p role="status"></p><ul></ul><label><small>افزودن دستی فایل epub</small> <input type="file" accept=".epub" multiple></label>';
  const [find,file]=box.querySelectorAll("input"),msg=box.querySelector("p"),ul=box.querySelector("ul");
  let catalog=[];
  const save=async(blob)=>{const p=await parse(blob),old=(await all()).find(x=>norm(x.name)===norm(p.name));p.id=old?old.id:poetList().find(x=>same(p,x))?.id??-p.poems[0].id;await run("readwrite",s=>s.put(p));cache=null;return p};
  const show=async()=>{
    const have=await all(),term=norm(find.value);ul.textContent="";
    const items=[...catalog];for(const p of have)if(!items.some(c=>norm(c.name)===norm(p.name)))items.push({name:p.name});
    const got=c=>have.find(p=>norm(p.name)===norm(c.name));
    items.sort((a,b)=>!!got(b)-!!got(a)||a.name.localeCompare(b.name,"fa"));
    for(const c of items){if(term&&!norm(c.name).includes(term))continue;
      const p=got(c),li=el("li"),name=el("span",c.name),b=el("button",p?"حذف":"دانلود",p?"del":"");
      name.append(el("small",p?"✓ ذخیره شده":c.kb.toLocaleString("fa-IR")+" کیلوبایت"));
      b.onclick=async()=>{
        if(p){if(!confirm("حذف "+c.name+"؟"))return;await run("readwrite",s=>s.delete(p.id));cache=null}
        else{b.disabled=true;b.textContent="…";try{const r=await fetch("epub/"+c.file);if(!r.ok)throw Error(r.status);await save(await r.blob());msg.textContent=c.name+" ذخیره شد"}catch{msg.textContent="دانلود "+c.name+" انجام نشد. اینترنت را بررسی کنید."}}
        show()};
      li.append(name,b);ul.append(li)}
  };
  open.onclick=async()=>{box.hidden=false;navigator.storage?.persist?.();
    try{catalog=await(await fetch("epub/list.json")).json();msg.textContent=""}catch{msg.textContent="فهرست شاعران هنوز ساخته نشده یا در دسترس نیست."}
    loadPoets().catch(()=>{});show()};
  box.querySelector("button").onclick=()=>{box.hidden=true;location.reload()};
  find.oninput=show;
  file.onchange=async()=>{for(const f of file.files)try{msg.textContent=(await save(f)).name+" ذخیره شد"}catch(e){msg.textContent=f.name+": "+e.message}file.value="";show()};
  document.head.append(css);document.body.append(open,box);
});
})();
