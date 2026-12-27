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

let dbp;
const db=()=>dbp||=new Promise((ok,no)=>{const o=indexedDB.open("atlas-epub",1);o.onupgradeneeded=()=>o.result.createObjectStore("p",{keyPath:"id"});o.onsuccess=()=>ok(o.result);o.onerror=()=>no(o.error)});
const run=async(mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const r=fn(d.transaction("p",mode).objectStore("p"));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})};
let cache;
const all=async()=>cache||=await run("readonly",s=>s.getAll());
const poetList=()=>{try{return JSON.parse(localStorage.getItem("atlas_poets"))||[]}catch{return[]}};
const json=x=>new Response(JSON.stringify(x),{headers:{"Content-Type":"application/json"}});
const full=(m,p)=>({...m,poet:{id:p.id,name:p.name},plainText:m.verses.join("\n"),verses:m.verses.map(text=>({text}))});

window.fetch=async(input,opt)=>{
  const url=String(input?.url||input);
  if(!url.startsWith(API))return net(input,opt);
  const u=new URL(url),path=u.pathname.replace("/api/ganjoor",""),q=u.searchParams;
  let local=[];try{local=await all()}catch{}
  if(path==="/poets"){
    try{const r=await net(input,opt);if(r.ok){const d=await r.clone().json();localStorage.setItem("atlas_poets",JSON.stringify(d));}return r;}
    catch(e){const d=poetList();for(const p of local)if(!d.some(x=>x.id===p.id))d.push({id:p.id,name:p.name});if(d.length)return json(d);throw e;}
  }
  const pid=q.get("poetId"),mine=pid&&pid!=="0"?local.filter(p=>String(p.id)===pid):(navigator.onLine?[]:local);
  if(path==="/poems/search"&&mine.length){
    const words=norm(q.get("term")||"").split(" "),size=+q.get("pageSize")||20,from=((+q.get("pageNumber")||1)-1)*size,hits=[];
    for(const p of mine)for(const m of p.poems){const t=norm(m.verses.join(" ")+" "+m.title);if(words.every(w=>t.includes(w)))hits.push([m,p]);}
    return json(hits.slice(from,from+size).map(([m,p])=>full(m,p)));
  }
  if(path==="/poem/random"&&mine.length){const p=mine[Math.random()*mine.length|0];return json(full(p.poems[Math.random()*p.poems.length|0],p));}
  const id=path.match(/^\/poem\/(\d+)$/)?.[1];
  if(id)for(const p of local){const m=p.poems.find(x=>x.id==id);if(m)return json(full(m,p));}
  return net(input,opt);
};

addEventListener("DOMContentLoaded",()=>{
  const box=document.createElement("details");
  box.style.cssText="position:fixed;bottom:16px;left:16px;z-index:9999;max-width:80vw;max-height:70vh;overflow:auto;background:#14213d;color:#f5ecd7;border:1px solid #d4af5a;border-radius:16px;padding:8px 14px";
  box.innerHTML='<summary>شاعران آفلاین</summary><p><a style="color:#f1d488" href="https://epub.ganjoor.net/" target="_blank">دریافت فایل از گنجور</a></p><p>افزودن فایل‌ها:<br><input type="file" multiple></p><p></p><div></div>';
  const [input,msg,list]=[box.querySelector("input"),box.querySelector("p:last-of-type"),box.querySelector("div")];
  const show=async()=>{cache=null;list.textContent="";for(const p of await all()){const r=document.createElement("p"),b=document.createElement("button");r.textContent=p.name+" ("+p.poems.length.toLocaleString("fa-IR")+" شعر) ";b.textContent="حذف";b.onclick=async()=>{if(confirm("حذف "+p.name+"؟")){await run("readwrite",s=>s.delete(p.id));show()}};r.append(b);list.append(r)}};
  input.onchange=async()=>{
    for(const file of input.files){
      msg.textContent="در حال افزودن "+file.name+"…";
      try{const p=await parse(file),known=poetList().find(x=>norm(x.name)===norm(p.name));
        p.id=known?known.id:-p.poems[0].id;
        await run("readwrite",s=>s.put(p));msg.textContent=p.name+" اضافه شد. در بخش گنجور انتخابش کنید.";
      }catch(e){msg.textContent=file.name+": "+e.message}
    }
    input.value="";navigator.storage?.persist?.();await show();
  };
  document.body.append(box);show();
});
})();
