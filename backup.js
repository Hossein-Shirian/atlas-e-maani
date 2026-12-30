// پشتیبان تنظیمات و داده‌های شخصی (بدون صدا و epub)
(()=>{
const ENT="atlas_e_maani_entries_v2",GAN="atlas_e_maani_ganjoor_v2";
const KEYS=["atlas_notes","atlas_reciters","atlas_musicfav","atlas_fav_singers","atlas_view2","atlas_view3","atlas_view4","atlas_per","atlas_sort","atlas_music_size","atlas_hidden_traits","atlas_guide_closed"];
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const say=t=>window.showToast?window.showToast(t):alert(t);
let dbp;
const store=async(mode,fn)=>{const d=await(dbp||=new Promise((ok,no)=>{const o=indexedDB.open("atlas-backup",1);o.onupgradeneeded=()=>o.result.createObjectStore("v");o.onsuccess=()=>ok(o.result);o.onerror=()=>{dbp=null;no(o.error)}}));
  return new Promise((ok,no)=>{const t=d.transaction("v",mode),r=fn(t.objectStore("v"));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
const build=async()=>{const settings={};for(const k of KEYS){const v=localStorage.getItem(k);if(v!=null)settings[k]=v}
  return{scope:"backup",at:Date.now(),entries:read(ENT)?.entries||[],ganjoor:read(GAN)?.entries||[],favorites:window.atlasFav?.all()||[],golha:await window.atlasGolha?.dump(),settings}};
const addEntries=(key,list)=>{if(!Array.isArray(list)||!list.length)return;const s=read(key)||{},have=s.entries||[],ids=new Set(have.map(e=>e.id));
  s.entries=[...have,...list.filter(e=>e&&!ids.has(e.id))];localStorage.setItem(key,JSON.stringify(s))};
async function apply(d){
  if(d?.scope!=="backup")throw Error("bad file");
  window.atlasFav?.merge(d.favorites);await window.atlasGolha?.merge(d.golha);
  for(const k of KEYS){const v=d.settings?.[k];if(typeof v!=="string")continue;const n=read(k),o=localStorage.getItem(k);
    if(o==null){localStorage.setItem(k,v);continue}
    try{const a=JSON.parse(v);if(Array.isArray(a)&&Array.isArray(n))localStorage.setItem(k,JSON.stringify([...new Set([...n,...a])]));
      else if(a&&typeof a==="object"&&n&&typeof n==="object")localStorage.setItem(k,JSON.stringify({...a,...n}))}catch{}}
  addEntries(ENT,d.entries);addEntries(GAN,d.ganjoor);location.reload();
}
const fail=()=>say("انجام نشد؛ فایل یا حافظه را بررسی کنید.");
window.atlasBackup={
  async download(){try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(await build())],{type:"application/json"}));a.download="atlas-backup.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}catch{fail()}},
  upload(){const i=document.createElement("input");i.type="file";i.accept=".json,application/json";i.onchange=async()=>{try{await apply(JSON.parse(await i.files[0].text()))}catch{fail()}};i.click()},
  async restore(){try{const d=await store("readonly",s=>s.get("latest"));if(!d)return say("هنوز نسخهٔ خودکاری ذخیره نشده است.");
    if(confirm("نسخهٔ خودکار "+new Date(d.at).toLocaleDateString("fa-IR")+" بازیابی شود؟"))await apply(d)}catch{fail()}}
};
// روزی یک نسخه، جایگزین نسخهٔ قبلی
const daily=async()=>{try{const old=await store("readonly",s=>s.get("latest"));
  if(old&&new Date(old.at).toDateString()===new Date().toDateString())return;
  const d=await build();await store("readwrite",s=>s.put(d,"latest"))}catch{}};
navigator.storage?.persist?.();
addEventListener("load",()=>setTimeout(daily,4000));
document.addEventListener("visibilitychange",()=>{if(!document.hidden)daily()});
})();
