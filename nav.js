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
