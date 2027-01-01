// ضرب‌المثل‌ها (دفتر کار). افزوده‌های کاربر در atlas_proverbs و داخل پشتیبان می‌مانند.
(()=>{
const LIST=`از کوزه همان برون تراود که در اوست
آب که از سر گذشت چه یک وجب چه صد وجب
آب در کوزه و ما تشنه‌لبان می‌گردیم
آدم دانا به نشیمنگه خاموشان است
آسوده کسی که خر ندارد
آنچه عیان است چه حاجت به بیان است
از این ستون به آن ستون فرج است
از تو حرکت از خدا برکت
از دل برود هر آن که از دیده رفت
با یک دست دو هندوانه نمی‌توان برداشت
با یک گل بهار نمی‌شود
بار کج به منزل نمی‌رسد
پایان شب سیه سپید است
تا تنور گرم است نان را بچسبان
تا نباشد چیزکی مردم نگویند چیزها
توانا بود هر که دانا بود
جوجه را آخر پاییز می‌شمارند
چاه‌کن همیشه ته چاه است
خواستن توانستن است
دیگ به دیگ می‌گوید رویت سیاه
دوری و دوستی
دیوار موش دارد، موش گوش دارد
زبان سرخ سر سبز می‌دهد بر باد
سحرخیز باش تا کامروا باشی
شنیدن کی بود مانند دیدن
عجله کار شیطان است
قطره قطره جمع گردد وانگهی دریا شود
کار نیکو کردن از پر کردن است
کوه به کوه نمی‌رسد، آدم به آدم می‌رسد
گر صبر کنی ز غوره حلوا سازی
مار از پونه بدش می‌آید، در لانه‌اش سبز می‌شود
مرغ همسایه غاز است
مشک آن است که خود ببوید، نه آن که عطار بگوید
نابرده رنج گنج میسر نمی‌شود
نوشدارو پس از مرگ سهراب
هر که بامش بیش برفش بیشتر
هر که طاووس خواهد جور هندوستان کشد
هر سخن جایی و هر نکته مقامی دارد
یک دست صدا ندارد`.split("\n");
const KEY="atlas_proverbs",el=(t,x,f,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(f)e.onclick=f;if(c)e.className=c;if(t==="button")e.type="button";return e};
const mine=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
const norm=s=>s.replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/[\s\u200c]/g,"");
window.atlasProverbs=()=>{
  const box=el("div",0,0,"gm"),head=el("header"),find=el("input"),add=el("input"),msg=el("small"),list=el("div");
  head.append(el("h2","📜 ضرب‌المثل‌ها"),el("button","بستن",()=>box.remove()));
  find.type="search";find.placeholder="جست‌وجو در ضرب‌المثل‌ها";add.placeholder="ضرب‌المثل تازه";
  for(const i of[find,add])i.style.cssText="width:100%;box-sizing:border-box;padding:10px 14px;margin:6px 0;font:inherit;color:inherit;background:var(--surface);border:1px solid var(--border);border-radius:14px";
  const draw=()=>{list.replaceChildren();const own=mine();
    for(const p of[...own,...LIST].filter(p=>norm(p).includes(norm(find.value)))){
      const row=el("div");row.style.cssText="display:flex;gap:6px;margin:6px 0";
      const b=el("button",p,()=>{window.atlasCopy?.(p);msg.textContent="کپی شد."},"gm-item");b.style.flex="1";row.append(b);
      if(own.includes(p))row.append(el("button","🗑",()=>{if(confirm("حذف شود؟")){localStorage.setItem(KEY,JSON.stringify(mine().filter(x=>x!==p)));draw()}}));
      list.append(row)}};
  const save=el("button","➕ افزودن",()=>{const v=add.value.trim();if(!v)return;try{localStorage.setItem(KEY,JSON.stringify([v,...mine().filter(x=>x!==v)]));add.value="";draw()}catch{msg.textContent="ذخیره نشد."}});
  find.oninput=draw;box.append(head,find,add,save,msg,list);document.body.append(box);draw();
};
})();
