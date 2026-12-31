// پشتیبان تنظیمات و داده‌های شخصی (صدا فقط در فایل دانلودی؛ بدون epub)
(()=>{
const ENT="atlas_e_maani_entries_v2",GAN="atlas_e_maani_ganjoor_v2";
const SKIP=[ENT,GAN,"atlas_e_maani_ai_v1","atlas_favorites","atlas_backed","atlas_backup_later","atlas_e_maani_version"];
const keys=list=>list.filter(k=>(k.startsWith("atlas")||k==="desk_view")&&!SKIP.includes(k));
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const say=t=>window.showToast?window.showToast(t):alert(t);
let dbp;
const store=async(mode,fn)=>{const d=await(dbp||=new Promise((ok,no)=>{const o=indexedDB.open("atlas-backup",1);o.onupgradeneeded=()=>o.result.createObjectStore("v");o.onsuccess=()=>ok(o.result);o.onerror=()=>{dbp=null;no(o.error)}}));
  return new Promise((ok,no)=>{const t=d.transaction("v",mode),r=fn(t.objectStore("v"));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
let vdbp;
const voice=async(mode,fn)=>{const d=await(vdbp||=new Promise((ok,no)=>{const o=indexedDB.open("atlas-myvoice",1);o.onupgradeneeded=()=>o.result.createObjectStore("v");o.onsuccess=()=>ok(o.result);o.onerror=()=>{vdbp=null;no(o.error)}}));
  return new Promise((ok,no)=>{const t=d.transaction("v",mode),r=fn(t.objectStore("v"));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
const voices=async()=>{const out=[];for(const key of await voice("readonly",s=>s.getAllKeys())){const v=await voice("readonly",s=>s.get(key));out.push({key,v:v instanceof Blob?{blob:v}:v})}return out};
const toUrl=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(b)});
const sig=x=>JSON.stringify(x.key)+":"+(x.v.blob?.size||0)+":"+JSON.stringify(x.v.marks||[]).length;
const build=async()=>{const settings={};for(const k of keys(Object.keys(localStorage))){const v=localStorage.getItem(k);if(v!=null)settings[k]=v}
  return{scope:"backup",at:Date.now(),entries:read(ENT)?.entries||[],ganjoor:read(GAN)?.entries||[],favorites:window.atlasFav?.all()||[],golha:await window.atlasGolha?.dump(),settings}};
// شمار موردهای شخصی، برای مقایسهٔ نسخه‌ها
const size=x=>Array.isArray(x)?x.length:x&&typeof x==="object"?Object.keys(x).length:0;
const count=d=>size(d.entries)+size(d.ganjoor)+size(d.favorites)+["atlas_notes","atlas_reciters","atlas_musicfav","atlas_fav_singers","atlas_desk","atlas_media_favs"].reduce((n,k)=>{try{return n+size(JSON.parse(d.settings?.[k]||"[]"))}catch{return n}},0);
const addEntries=(key,list)=>{if(!Array.isArray(list)||!list.length)return;const s=read(key)||{},have=s.entries||[],ids=new Set(have.map(e=>e.id));
  s.entries=[...have,...list.filter(e=>e&&!ids.has(e.id))];localStorage.setItem(key,JSON.stringify(s))};
async function apply(d){
  if(d?.scope==="ganjoor")d={...d,scope:"backup",ganjoor:d.entries,entries:[]};
  if(d?.scope==="personal")d={...d,scope:"backup"};
  if(d?.scope!=="backup")throw Error("bad file");
  if(d.voice?.length){const have=new Set((await voice("readonly",s=>s.getAllKeys())).map(k=>JSON.stringify(k)));
    for(const{key,v,audio}of d.voice){if(have.has(JSON.stringify(key)))continue;const blob=audio?await(await fetch(audio)).blob():undefined;await voice("readwrite",s=>s.put(blob?{...v,blob}:v,key))}}
  window.atlasFav?.merge(d.favorites);await window.atlasGolha?.merge(d.golha);
  for(const k of keys(Object.keys(d.settings||{}))){const v=d.settings[k];if(typeof v!=="string")continue;const n=read(k),o=localStorage.getItem(k);
    if(o==null){localStorage.setItem(k,v);continue}
    try{const a=JSON.parse(v);if(Array.isArray(a)&&Array.isArray(n))localStorage.setItem(k,JSON.stringify([...new Map([...n,...a].map(x=>[JSON.stringify(x),x])).values()]));
      else if(a&&typeof a==="object"&&n&&typeof n==="object")localStorage.setItem(k,JSON.stringify({...a,...n}))}catch{}}
  addEntries(ENT,d.entries);addEntries(GAN,d.ganjoor);location.reload();
}
const fail=()=>say("انجام نشد؛ فایل یا حافظه را بررسی کنید.");
const history=async()=>{const h=await store("readonly",s=>s.get("history"));if(h)return h;const old=await store("readonly",s=>s.get("latest"));return old?[old]:[]};
// اثر انگشت داده‌های شخصی، برای فهمیدن تغییر پس از آخرین پشتیبان
const print=async()=>{const d=await build();return JSON.stringify([d.entries,d.ganjoor,d.favorites,["atlas_notes","atlas_reciters","atlas_musicfav","atlas_fav_singers","atlas_desk","atlas_media_favs"].map(k=>d.settings[k]||""),(await voices()).map(sig)])};
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=Math.imul(h,31)+s.charCodeAt(i)|0;return String(h)};
const wait=()=>localStorage.setItem("atlas_backup_later",Date.now()+3*864e5);
window.atlasBackup={
  async download(){try{const d=await build(),list=await voices();d.voice=[];d.golha=await window.atlasGolha?.dump(true);
    for(const{key,v}of list){const{blob,...rest}=v;d.voice.push({key,v:rest,audio:blob?await toUrl(blob):null})}
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:"application/json"}));a.download="atlas-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    localStorage.setItem("atlas_backed",hash(await print()));wait();document.getElementById("atlasBackupBar")?.remove();say("فایل پشتیبان ساخته شد؛ آن را در جای امن (مثلاً گوگل‌درایو) هم نگه دارید.")}catch{fail()}},
  upload(){const i=document.createElement("input");i.type="file";i.accept=".json,application/json";i.onchange=async()=>{try{await apply(JSON.parse(await i.files[0].text()))}catch{fail()}};i.click()},
  async restore(){try{const h=await history();if(!h.length)return say("هنوز نسخهٔ خودکاری ذخیره نشده است.");
    const n=prompt("شمارهٔ نسخه را بنویسید:\n"+h.map((d,i)=>(i+1)+") "+new Date(d.at).toLocaleDateString("fa-IR")+" — "+count(d).toLocaleString("fa-IR")+" مورد").join("\n"),"1");
    if(n===null)return;const d=h[parseInt(n.replace(/[۰-۹]/g,c=>"۰۱۲۳۴۵۶۷۸۹".indexOf(c)),10)-1];if(d)await apply(d)}catch{fail()}}
};
// روزی یک نسخه؛ پنج نسخهٔ آخر می‌ماند و پُرترین نسخه هرگز حذف نمی‌شود
const daily=async()=>{try{const h=await history(),d=await build(),today=new Date().toDateString();
  if(!count(d))return;
  const i=h.findIndex(x=>new Date(x.at).toDateString()===today);
  if(i>=0){if(count(d)<count(h[i]))return;h.splice(i,1)}
  h.unshift(d);const best=h.reduce((a,b)=>count(b)>count(a)?b:a),keep=h.slice(0,5);
  if(!keep.includes(best))keep[4]=best;
  await store("readwrite",s=>s.put(keep,"history"))}catch{}};
// یادآوری: پس از هر ضبط تازه فوراً؛ برای تغییرهای دیگر هر سه روز یک بار
const bar=msg=>{document.getElementById("atlasBackupBar")?.remove();
  const box=document.createElement("div");box.id="atlasBackupBar";box.dir="rtl";box.style.cssText="position:fixed;inset-inline:8px;bottom:8px;z-index:20000;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:10px;border-radius:14px;border:1px solid #b08d57;background:#fffdf9;color:#1f1d1a;font:13px Vazirmatn,sans-serif";
  const text=document.createElement("span");text.style.flex="1 1 160px";text.textContent=msg;box.append(text);
  for(const[label,go]of[["💾 گرفتن پشتیبان",()=>window.atlasBackup.download()],["بعداً",()=>{}]]){const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="padding:6px 10px;border-radius:999px;border:1px solid #b08d57;background:#fff;color:#1f1d1a;font:inherit";b.onclick=()=>{box.remove();go()};box.append(b)}
  document.body.append(box)};
const remind=async()=>{try{if(Date.now()<+localStorage.getItem("atlas_backup_later"))return;
  if(!count(await build())&&!(await voices()).length)return;
  if(hash(await print())===localStorage.getItem("atlas_backed"))return;
  wait();bar("داده‌های تازه‌ای دارید که پشتیبان ندارند.")}catch{}};
window.atlasBackup.recorded=()=>{wait();bar("خوانش شما ذخیره شد. برای از دست نرفتنش پشتیبان بگیرید.")};
navigator.storage?.persist?.();
addEventListener("load",()=>setTimeout(()=>{daily();remind()},4000));
document.addEventListener("visibilitychange",()=>{if(!document.hidden){daily();remind()}});
})();
