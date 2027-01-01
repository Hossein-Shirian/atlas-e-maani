// وقتی جست‌وجو نتیجه ندارد: دانلود از کتابخانه یا جست‌وجوی آنلاین در گنجور
addEventListener("DOMContentLoaded",()=>setTimeout(()=>{
const src=document.getElementById("ganjoorStatusText"),at=document.getElementById("smartStatus"),form=document.getElementById("smartForm");
if(!src||!at||!form)return;
let own=false;
document.addEventListener("submit",e=>{if(e.target===form)window.atlasOnline=own},true);
const card=document.createElement("div");card.hidden=true;card.style.cssText="text-align:center;margin:12px 0;padding:16px;border:2px solid var(--gold,#b08d57);border-radius:18px;background:var(--surface,#fffdf9)";
const text=document.createElement("p");
const btn=(label,fn)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.style.margin="4px";b.onclick=fn;return b};
const online=btn("🌐 جست‌وجوی آنلاین در گنجور",()=>{card.hidden=true;own=true;form.requestSubmit();own=false});
card.append(text,btn("📚 دانلود شاعران از کتابخانه",()=>window.atlasOpenLib()),online);at.after(card);
const check=()=>{const s=src.textContent,none=s.startsWith("نتیجه‌ای")||s.startsWith("خطا در جست‌وجوی");
  card.hidden=!none;if(!none)return;
  online.hidden=!navigator.onLine||!!window.atlasOnline;
  text.textContent=window.atlasOnline?"در گنجور هم چیزی پیدا نشد. واژه‌ها را کوتاه‌تر کنید.":"چیزی پیدا نشد. می‌توانید شاعر را دانلود کنید"+(online.hidden?".":" یا آنلاین جست‌وجو کنید.")};
new MutationObserver(check).observe(src,{childList:true,characterData:true,subtree:true});
},500));
