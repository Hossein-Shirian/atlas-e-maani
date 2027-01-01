// پسندهای موسیقی و خوانشگران، پشتیبان تنظیمات و مرتب‌سازی ظاهر
(()=>{
const $=id=>document.getElementById(id),el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const R="atlas_reciters",M="atlas_musicfav",KEYS=["atlas_notes",R,M,"atlas_view4","atlas_per","atlas_fav_singers"];
const rcKey=n=>String(n).replace(/[\u064B-\u065F\u0670\u0654]/g,"").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u200c\s]+/g," ").replace(/استاد /g,"").replace(/محمد رضا/g,"محمدرضا").trim().split(" ").sort().join(" ");
window.atlasReciters={has:a=>read(R,[]).some(x=>rcKey(x)===rcKey(a)),
  heart(a,after){const b=el("button","rd-heart","",e=>{e.preventDefault();const on=this.has(a),l=read(R,[]).filter(x=>rcKey(x)!==rcKey(a));write(R,on?l:[a,...l]);
      for(const h of document.querySelectorAll(".rd-heart"))h.paintReciter?.();after?.()});
    b.paintReciter=()=>{const on=this.has(a);b.textContent=on?"♥":"♡";b.setAttribute("aria-label",(on?"حذف از":"افزودن به")+" خوانشگران دلخواه")};b.paintReciter();return b}};
window.atlasMusicBar=item=>{const row=el("div","rd-row"),all=()=>read(M,{}),id=item.url+"|"+item.title;
  const save=p=>{const a=all(),v={...item,...a[id],...p};v.liked||v.note?a[id]=v:delete a[id];write(M,a);paint()};
  const like=el("button","","",()=>save({liked:!all()[id]?.liked})),note=el("textarea");note.placeholder="یادداشت دربارهٔ این موسیقی…";note.value=all()[id]?.note||"";note.hidden=true;note.onchange=()=>save({note:note.value.trim()});
  const paint=()=>like.textContent=all()[id]?.liked?"♥ پسندیدم":"♡ پسندیدن";paint();
  row.append(like,el("button","","📝 یادداشت",()=>{note.hidden=!note.hidden}),note);return row};
function favs(){const o=el("div","rd-sheet"),c=el("div"),list=Object.values(read(M,{}));o.style.zIndex=10001;o.onclick=e=>{if(e.target===o)o.remove()};
  c.append(el("strong","","پسندهای موسیقی"));if(!list.length)c.append(el("p","","هنوز موسیقی‌ای نپسندیده‌اید."));
  for(const x of list){c.append(el("button","","▶ "+x.title,()=>{o.remove();window.atlasReplay(x)}));if(x.note)c.append(el("small","",x.note))}
  c.append(el("button","","بستن",()=>o.remove()));o.append(c);document.body.append(o)}
window.atlasMusicTop=(renew,myList,singer,directory)=>{const wrap=el("div"),about=el("div","rd-about");about.hidden=true;
  about.append(el("p","","آوازها، ترانه‌ها و خوانش‌هایی که در گنجور ثبت شده‌اند. صدا از سایت هر آرشیو پخش می‌شود."),renew);
  const nav=el("div","rd-tools");for(const[i,t,f]of[["♥","پسندها",favs],["🎧","خوانش‌های من",myList],["🔄","به‌روزرسانی",()=>{about.hidden=!about.hidden}]]){const b=el("button","","",f);b.append(el("b","",i),el("span","",t));nav.append(b)}
  const sb=el("button","","",singer);sb.innerHTML='<b><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6.5 9C6 1 18 1 17.5 9M7 9c0 10 10 10 10 0M7.5 10h3.5v2H8zM13 10h3.5L16 12h-3zM11 10.5h2M10.5 15q1.5 1.5 3 0M4 23c1-5 5-5 8-3 3-2 7-2 8 3"/></svg></b><span>خوانندگان مورد علاقهٔ من</span>';nav.insertBefore(sb,nav.children[2]);const dir=el("button","","",directory);dir.append(el("b","","🎙"),el("span","","لیست خوانندگان"));nav.insertBefore(dir,nav.children[3]);const pod=el("button","","",()=>window.atlasPodcasts());pod.append(el("b","","📻"),el("span","","پادکست"));nav.insertBefore(pod,nav.children[4]);nav.style.flexWrap="wrap";wrap.append(el("p","rd-lead","دسترسی به گنجینهٔ شنیداری و آوازی ادبیات فارسی"),nav,about);return wrap};

addEventListener("DOMContentLoaded",()=>{
  const css=el("style");css.textContent=`
.gm-src{display:flex;width:max-content;max-width:100%;align-items:center;gap:6px;margin:2px 0 10px;margin-inline-start:auto;padding:1px 10px;border-radius:999px;border:1px solid rgba(176,141,87,.35);font:11px/1.9 Vazirmatn,sans-serif;color:var(--text);opacity:.8}
.gm-src::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--src)}
.rd-tools{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0}
.rd-tools button{justify-content:flex-start!important;padding:10px 4px!important;min-width:0!important;min-height:78px!important;margin:0!important;border:1px solid rgba(176,141,87,.4)!important;border-radius:14px!important;background:var(--surface)!important;line-height:1.6;text-align:center}
.rd-tools b{display:flex;align-items:center;justify-content:center;height:28px}.rd-tools button{background:none;border:0;font:11px Vazirmatn,sans-serif;color:var(--text);display:flex;flex-direction:column;align-items:center;gap:2px;min-width:72px;min-height:48px}.rd-tools b{font-size:20px;color:var(--gold)}
.rd-lead{text-align:center;margin:0 0 6px;font-size:12px;color:var(--gold)}.rd-about{font-family:Vazirmatn,serif;line-height:2;text-align:center;font-size:13px;padding:8px;border-block:1px solid var(--gold)}
.gm>header h2{color:var(--gold);text-align:center;flex:1}.gm-status:empty{display:none}.rd-row textarea{width:100%;font:inherit}.rd-heart{background:none;border:0;color:#b3263b;font-size:22px;min-width:40px}
.rd-row[hidden]{display:none!important}
.gm-extra{display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;gap:4px!important;align-items:stretch}
.gm-extra>*{flex:1 1 0!important;width:auto!important;min-width:0!important;margin:0!important;padding:8px 2px!important;font-size:11.5px!important;text-align:center;white-space:nowrap}
.gm-extra>details[open]{flex:1 0 100%!important;order:9;white-space:normal}
.rd-line{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px}.rd-line .rd-dup{display:none!important}.rd-line .source-meta{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:12px}.rd-line .source-meta *{margin:0!important;font-size:12px!important}.rd-line .ganjoor-badge-row{margin:0!important}
.ganjoor-result-card .source-box{margin-top:4px!important}.ganjoor-result-card .source-row{display:block!important}
.ganjoor-result-card .atlas-foot,.ganjoor-result-card .source-row-btns{display:flex!important;flex-wrap:nowrap!important;gap:4px!important;width:100%;margin:0!important}
.ganjoor-result-card .atlas-foot button{flex:1 1 auto;margin:0!important;padding:6px 4px!important;font-size:11.5px!important;white-space:nowrap}.ganjoor-result-card .source-row-btns{flex:3 1 0}
#smartForm #rdMore{flex:none;border:0;background:none;font:inherit;font-size:13px;color:inherit;padding:0 10px;cursor:pointer}
.atlas-foot{display:flex;flex-wrap:wrap;gap:4px;align-items:center}.atlas-foot .more[open]{flex-basis:100%}
body:not(.rd-more) #smart .smart-picks,body.rd-personal:not(.rd-more) #smartKinds,body.rd-personal .guide,body.rd-personal .stats-panel{display:none!important}
body:not(.rd-personal):not(.rd-search) #rdMore{display:none}#rdPersonal{position:relative}#rdList details{border:1px solid var(--border);border-radius:14px;background:var(--surface);padding:10px}#rdList summary{font-weight:700;cursor:pointer}#rdList details>.p{margin-top:8px;width:100%}`;
  document.head.append(css);
  const exp=$("exportPersonalJsonBtn"),imp=$("importFileInput");
  if(exp)exp.onclick=async()=>{const settings={};for(const k of KEYS){const v=localStorage.getItem(k);if(v!=null)settings[k]=v}
    downloadJson("atlas-personal.json",{scope:"personal",entries:state.entries,favorites:window.atlasFav?.all()||[],golha:await window.atlasGolha?.dump(),settings});showToast("مخزن شخصی ذخیره شد.")};
  imp?.addEventListener("change",async()=>{const f=imp.files?.[0];if(!f)return;let s;try{s=JSON.parse(await f.text()).settings}catch{return}if(!s)return;
    for(const k of KEYS){if(typeof s[k]!=="string")continue;try{const n=JSON.parse(s[k]),o=read(k,null);
      if(k===R)write(k,[...new Set([...(o||[]),...n])]);else if(k===M||k==="atlas_notes")write(k,{...n,...o});else if(o==null)localStorage.setItem(k,s[k])}catch{if(localStorage.getItem(k)==null)localStorage.setItem(k,s[k])}}});
  const tidy=()=>{for(const a of document.querySelectorAll("#entriesGrid article,.card")){const foot=a.querySelector(".atlas-foot");if(!foot)continue;
      for(const x of a.querySelectorAll(":scope > details.more,:scope > .card-actions,:scope > * > details.more,:scope > * > .card-actions"))foot.append(x);
      for(const b of a.querySelectorAll(".gm-extra button"))if(b.textContent.includes("یادداشت"))foot.append(b)}
    for(const x of document.querySelectorAll(".gm-extra")){const link=x.parentElement.querySelector(":scope > .gm-link");if(link){link.textContent="🎵 آواز و موسیقی مرتبط با این شعر";x.append(link)}}
    for(const a of document.querySelectorAll("article.ganjoor-result-card")){const line=a.querySelector(".tags"),meta=a.querySelector(".source-meta"),btns=a.querySelector(".source-row-btns");
      if(line&&meta&&meta.parentElement!==line){line.classList.add("rd-line");for(const t of line.querySelectorAll(".tag-btn"))if(t.textContent.trim()==="گنجور")t.classList.add("rd-dup");
        const badges=a.querySelector(".ganjoor-badge-row");if(badges)line.prepend(badges);line.append(meta)}
      const note=[...a.querySelectorAll(".atlas-foot > button")].find(b=>b.textContent.includes("یادداشت"));if(note&&btns)btns.append(note)}};
  let wait;new MutationObserver(()=>{clearTimeout(wait);wait=setTimeout(tidy,120)}).observe(document.body,{childList:true,subtree:true});
  setTimeout(()=>{const p=$("rdPersonal"),back=$("rdBack");if(!p||!back)return;
    const all=[...p.children],menu=el("div","rd-row");menu.hidden=true;
    all.forEach((b,i)=>{if(i>1)menu.append(b)});
    const tile=(b,t,d)=>{b.className="rd-tile";b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg><span>'+t+'</span>';return b},make=(t,d,f)=>tile(el("button","","",f),t,d);
    const box=el("div","rd-row");box.id="rdTools";box.hidden=true;
    box.append(make("یادداشت‌ها","M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",()=>window.atlasNotes?.()),
      make("خوانش‌های من","M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8",()=>window.atlasMyReads?.()),
      tile(all[1],"ساخت کتاب","M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"),
      make("تنظیمات مخزن","M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4",()=>{menu.hidden=!menu.hidden}),menu);
    p.append(make("صفحهٔ اصلی","M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6",()=>window.atlasHome()),
      tile(all[0],"ثبت شعر","M12 5v14M5 12h14"),
      make("ابزار و تنظیمات","M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",()=>{box.hidden=!box.hidden}),box);
    const st=document.createElement("style");st.textContent="body.rd-personal #rdBack{display:none!important}#rdPersonal .rd-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:100%;min-width:0;min-height:84px;margin:0;padding:6px 2px;border-radius:16px;font-size:13px;font-weight:700;text-align:center}.rd-tile svg{width:26px;height:26px;fill:none;stroke:var(--gold,#b08d57);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}#rdTools:not([hidden]){display:grid!important;grid-template-columns:1fr 1fr;gap:8px}#rdTools>.rd-row{grid-column:1/-1}#rdTools>.rd-row[hidden]{display:none!important}";document.head.append(st);
    document.body.classList.add("rd-more")},50);
});
})();

// دربارهٔ ما و حمایت
(()=>{
const el=(t,x,f)=>{const e=document.createElement(t);if(x)e.textContent=x;if(f){e.type="button";e.onclick=f}return e};
function sheet(nodes){const o=el("div"),c=el("div");o.className="rd-sheet";o.onclick=e=>{if(e.target===o)o.remove()};c.style.lineHeight="2";c.append(...nodes,el("button","بستن",()=>o.remove()));o.append(c);document.body.append(o)}
const links=()=>{const w=document.createElement("div");w.className="about-links";
  for(const[t,v,u]of[["✉️ Gmail","h.shirian@gmail.com","mailto:h.shirian@gmail.com"],["📷 اینستاگرام","hossein_shirian","https://www.instagram.com/hossein_shirian"]]){const a=document.createElement("a"),x=document.createElement("span"),y=document.createElement("span");x.textContent=t;y.textContent=v;a.href=u;a.target="_blank";a.rel="noopener";a.append(x,y);w.append(a)}return w};
window.atlasAbout=()=>sheet([el("button","📤 ارسال اطلس معانی به دوستان",()=>window.atlasSend()),el("h3","درباره اطلس معانی"),...`اطلس معانی؛ کتابخانه‌ای برای کشف جهان شعر، ادب، موسیقی و اندیشه
اطلس معانی تلاشی است برای گردآوری، حفظ و فراهم‌آوردن دسترسی آسان به گنجینه‌ای از میراث ادبی، هنری و فکری؛ جایی برای آن‌ها که در واژه‌ها، نغمه‌ها و اندیشه‌ها به دنبال معنایی فراتر از روزمرگی می‌گردند.
در این مجموعه، شعر فارسی و آثار شاعران بزرگ، در کنار موسیقی و نغمه‌های پیوندخورده با شعر قرار گرفته‌اند. همچنین آثاری از ادبیات عرفانی و فلسفی، کتاب‌ها، حکمت‌ها و سخنان بزرگان، بخشی از جهان گسترده‌ای هستند که اطلس معانی در پی گردآوری و معرفی آن است.
هدف ما تنها جمع‌آوری آثار نیست؛ بلکه فراهم‌کردن بستری برای جست‌وجو، کشف، مطالعه و شنیدن است؛ بستری که در آن بتوان میان یک بیت شعر، یک قطعه موسیقی، یک کتاب و یک اندیشه پیوند برقرار کرد.
اطلس معانی، دعوتی است به مکث، تأمل و بازکشف آنچه در میراث فرهنگی و معنوی ما به یادگار مانده است.
از شعر تا موسیقی، از ادبیات تا عرفان، و از حکمت گذشتگان تا اندیشه‌های ماندگار؛ اینجا تلاشی است برای کنار هم نشاندن جهان‌های گوناگون معنا.
اطلس معانی؛ گنجینه‌ای برای خواندن، شنیدن و اندیشیدن.`.split("\n").map(t=>el("p",t)),el("strong","سازنده: حسین شیریان"),el("br"),links()]);
window.atlasDonate=()=>{
  const secret=(label,value,hint)=>{const box=el("div"),out=el("div");out.hidden=true;
    const code=el("p",value);code.dir="ltr";code.style.cssText="word-break:break-all;user-select:all;text-align:center";
    const copy=el("button","📋 کپی",async()=>{try{await navigator.clipboard.writeText(value);copy.textContent="✓ کپی شد"}catch{copy.textContent="نشانی را لمس و نگه دارید"}});
    out.append(code,el("small",hint),copy);box.append(el("button",label,()=>{out.hidden=!out.hidden}),out);return box};
  sheet([el("h3","حمایت از اطلس معانی"),el("p","کمک شما صرف نگهداری و بهبود اطلس معانی می‌شود: افزودن آثار و امکانات تازه و رفع اشکال‌ها. با حمایت شما می‌توانیم بهترین‌ها را انجام دهیم."),
    secret("₮ تتر (USDT)","0xFf57A0735Ce6Aa2F96eb2734d911dC68a09De932","فقط روی شبکه‌های سازگار با اتریوم (ERC-20). روی شبکهٔ ترون (TRC-20) نفرستید. "),
    secret("🏦 شمارهٔ شبا","IR190170000000364988905009","به نام حسین شیریان ")])};
})();

// چیدمان دکمه‌های زیر شعر، آیکون خوانش‌های گنجور و هایلایت بیت
(()=>{const s=document.createElement("style"),F="#entriesGrid article.ganjoor-result-card .atlas-foot";
s.textContent=`
${F}{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important;overflow:visible!important}
${F} .source-row-btns,${F} .card-actions{display:contents!important}
${F}>*,${F} .card-actions>*,${F} .source-row-btns>*{grid-column:1/-1;min-width:0!important;width:auto!important}
${F}>[data-fav],${F} [data-copy],${F} [data-share],${F} .source-row-btns>button{grid-column:span 1!important}
${F} [data-send-excerpt],${F} [data-send-full]{grid-column:span 2!important}
${F} button{white-space:normal!important;overflow-wrap:normal!important;word-break:keep-all;margin:0!important;padding:8px 2px!important;font-size:11.5px!important;line-height:1.7}
.gm-extra>details.gm-rec:not([open]){padding:0!important;border:0!important;background:none!important;box-shadow:none!important}
.gm-extra>button,.gm-extra>details.gm-rec>summary{box-sizing:border-box;min-height:44px;display:flex;align-items:center;justify-content:center;border:1px solid var(--gold,#b08d57)!important;border-radius:12px!important;box-shadow:none!important;list-style:none}
.gm-extra>details.gm-rec>summary::-webkit-details-marker{display:none}
html{-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%;text-size-adjust:100%}
#entriesGrid .verse-wrap,.al-line,.gm-line{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#entriesGrid .verse-wrap:hover{background:none!important;border-color:transparent!important}
#entriesGrid .verse-line{cursor:pointer;border-right:3px solid transparent}
#entriesGrid .verse-line.selected-line:not(.hit){font-weight:400!important}
.al-line.on:not(.al-hitline),.gm-line.on:not(.al-hitline):not(.now){font-weight:inherit!important}
#entriesGrid .verse-line.selected-line{background:#fbeec4!important;border-radius:6px}
`;document.head.append(s)})();
// دکمهٔ «صفحهٔ اصلی» داخل سربرگ صفحه‌های شعر و موسیقی
(()=>{
  const home=()=>{
    document.querySelector(".gm-view:not(.min) .gm-minimize")?.click();
    document.querySelectorAll(".gm:not(.gm-view),.sj").forEach(n=>n.remove());
    const works=document.querySelector(".of");if(works)works.hidden=true;
    window.atlasHome?.();
  };
  const sync=()=>{for(const page of document.querySelectorAll(".gm,.sj")){
    const head=page.querySelector(":scope>header");
    if((head||page).querySelector(":scope>.atlas-home"))continue;
    const b=document.createElement("button");b.type="button";b.className="atlas-home";b.textContent="🏠 صفحهٔ اصلی";b.onclick=home;
    b.style.cssText="flex:0 0 auto;width:auto;display:block;margin:0 0 6px;margin-inline-start:auto;font:inherit;font-size:12px;padding:6px 10px;border-radius:999px;border:1px solid var(--gold,#b08d57);background:var(--surface,#fff);color:var(--text,#222)";
    if(head){b.style.margin="0";head.style.flexWrap="wrap";head.append(b)}else page.prepend(b);
  }};
  const watch=()=>new MutationObserver(sync).observe(document.body,{childList:true,subtree:true});
  document.body?watch():addEventListener("DOMContentLoaded",watch);
})();

// زیر شعرهای صفحهٔ اصلی و پیشرفته: ابزارهای پرکاربرد بیرون، بقیه داخل بخش بازشوی 🎧 (مثل شعردرمانی)
addEventListener("DOMContentLoaded",()=>{
  const F="#entriesGrid article.ganjoor-result-card .atlas-foot",s=document.createElement("style");
  s.textContent=`
${F}{grid-template-columns:repeat(3,minmax(0,1fr))!important}
${F}>.gm-extra{display:flex!important;flex-direction:column;gap:6px;margin:0!important}
${F}>.gm-extra>*{flex:none!important;width:100%!important;margin:0!important}
${F}>.ax-more{grid-column:1/-1}
${F}>.ax-more>summary{cursor:pointer;padding:8px 2px;font-size:13px;white-space:normal}
${F}>.ax-top{grid-column:1/-1;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:stretch;gap:5px;width:100%;min-width:0}
${F}>.ax-top>*{box-sizing:border-box;flex:1 1 0!important;width:0!important;min-width:0!important;min-height:44px!important;height:auto!important;margin:0!important;display:flex!important;align-items:center;justify-content:center;text-align:center;padding:4px 1px!important;font-size:clamp(10px,3vw,12.5px)!important;line-height:1.5!important;white-space:nowrap!important;overflow:hidden}
#entriesGrid article.ganjoor-result-card .line-pick-btn{display:none!important}
#entriesGrid article.ganjoor-result-card .verse-line{max-width:100%;box-sizing:border-box;cursor:pointer}
#entriesGrid article.ganjoor-result-card .verse-line-text{min-width:0;overflow-wrap:break-word}
.of .poem{counter-reset:beyt}
.of .poem p.al-line{position:relative;padding-inline:30px!important}
.of .poem p.al-line:nth-of-type(odd){counter-increment:beyt}
.of .poem p.al-line:nth-of-type(odd)::before{content:counter(beyt,persian);position:absolute;inset-inline-start:4px;top:50%;transform:translateY(-50%);font:12px Vazirmatn,sans-serif;opacity:.55}
${F} .ax-body{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
${F} .ax-body>*,${F} .ax-body .card-actions>*{grid-column:1/-1;min-width:0}
${F} .ax-body>.ax-3{grid-column:span 2!important;order:-1;min-height:46px!important;font-size:11px!important;padding:4px 2px!important;overflow-wrap:normal!important}
${F} .ax-body [data-send-excerpt],${F} .ax-body [data-send-full]{grid-column:span 3!important}
#shareModal .modal-actions{display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px;align-items:stretch}
#shareModal .modal-actions>div{display:contents!important}
#shareModal .modal-actions button{box-sizing:border-box;width:100%;min-width:0!important;min-height:48px!important;margin:0!important;padding:4px 2px!important;font-size:11px!important;line-height:1.6!important;white-space:normal!important}`;
  document.head.append(s);
  const move=(x,to)=>{if(x&&x.parentElement!==to)to.append(x)};
  const tidy=()=>{for(const a of document.querySelectorAll("#entriesGrid article.ganjoor-result-card")){
    const foot=a.querySelector(".atlas-foot");if(!foot)continue;
    let more=foot.querySelector(":scope>.ax-more");
    if(!more){more=document.createElement("details");more.className="ax-more";
      const h=document.createElement("summary"),body=document.createElement("div");h.textContent="🎧 خوانش من، یادداشت و ابزارهای دیگر";body.className="ax-body";more.append(h,body);foot.append(more)}
    const body=more.lastElementChild,extra=a.querySelector(".gm-extra");
    let top=foot.querySelector(":scope>.ax-top");
    if(!top){top=document.createElement("div");top.className="ax-top";foot.insertBefore(top,foot.querySelector(":scope>.gm-extra,:scope>.ax-more"))}
    // دکمهٔ دستیار هوش مصنوعی زیر ابزارهای هر شعر
    if(!foot.querySelector(":scope>.ai-open")){const ai=document.createElement("button");ai.type="button";ai.className="ai-open";ai.textContent="✨ دستیار هوش مصنوعی";
      ai.style.cssText="grid-column:1/-1;width:100%;min-height:46px;margin:6px 0;border-radius:12px;border:1px solid var(--gold,#b08d57);background:none;color:inherit;font:inherit;font-weight:700";
      ai.onclick=()=>{const c=ai.closest("article").cloneNode(true);c.querySelectorAll(".verse-num,button").forEach(n=>n.remove());window.atlasAI?.open([...c.querySelectorAll("h2,h3,.card-title,.verse-line")].map(n=>n.textContent.trim()).filter(Boolean).join("\n"))};
      top.after(ai)}
    for(const q of [".gj-link","[data-share]","[data-copy]","[data-fav]"]){const b=a.querySelector(q);if(b&&b.parentElement!==top)top.prepend(b)}
    if(extra){
      if(extra.parentElement!==foot)foot.insertBefore(extra,more);
      // پادکست مرتبط، اگر زیر این شعر نبود
      if(window.atlasPodSection&&!extra.querySelector(".pod")){const p=(a.querySelector(".source-meta strong")?.textContent||"").split(/\s*[»·.]\s+/);
        extra.prepend(window.atlasPodSection(()=>p.length>1?p[0]+" "+p.at(-1):p[0]))}
      for(const b of extra.querySelectorAll(":scope>button:not(.gm-link)"))body.append(b)}
    for(const b of a.querySelectorAll(".atlas-foot>button,.source-row-btns>button"))if(!b.matches("[data-fav],[data-copy],[data-share],.gm-link"))body.append(b);
    for(const x of foot.querySelectorAll(":scope>.card-actions,:scope>details.more"))body.append(x);
    for(const b of body.querySelectorAll(":scope>button"))if(/خوانش من|حدس شعر|یادداشت/.test(b.textContent))b.classList.add("ax-3");
  }};
  let wait;new MutationObserver(()=>{clearTimeout(wait);wait=setTimeout(tidy,200)}).observe(document.body,{childList:true,subtree:true});
  tidy();
});

// پخش آنلاین داخل سایت: بخش باز و بسته‌شوی که در آپارات می‌گردد و همین‌جا پخش می‌کند
(()=>{
  const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
  const s=el("style");s.textContent=`.ax-listen{box-sizing:border-box;width:100%;border:1px solid var(--gold,#b08d57);border-radius:14px;padding:4px 10px;margin:8px 0;background:var(--surface,#fffdf9);color:var(--text,#222)}
.ax-listen>summary{cursor:pointer;min-height:40px;line-height:40px;font-weight:700}.ax-row{display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid #8883}.ax-row span{flex:1;min-width:0;font-size:13px;overflow-wrap:anywhere}
.ax-listen .ax-row button{flex:none;width:46px!important;min-height:40px;margin:0!important}.ax-listen a{display:block;text-align:center;font-size:13px;padding:6px;color:var(--accent,#2c4a3e)}
@media(prefers-color-scheme:dark){.ax-listen a{color:var(--gold,#b08d57)}}`;document.head.append(s);
  const norm=t=>String(t).replace(/[ي]/g,"ی").replace(/ك/g,"ک").replace(/آ/g,"ا").replace(/\u200c/g," ");
  window.atlasListen=query=>{
    const d=el("details","ax-listen"),out=el("div");d.append(el("summary","","▶ پخش آنلاین «"+query+"»"),out);
    let busy=false,done=false;
    const load=async()=>{if(busy||done)return;busy=true;out.textContent="در حال جست‌وجو…";
      try{const r=await fetch("https://www.aparat.com/etc/api/videoBySearch/text/"+encodeURIComponent(query)+"/perpage/30");if(!r.ok)throw 0;
        const all=(await r.json()).videobysearch||[],words=norm(query).split(/\s+/).filter(w=>w.length>1),
          near=all.filter(v=>words.every(w=>norm(v.title).includes(w))),list=(near.length?near:all).slice(0,10);
        out.textContent="";done=true;
        if(!list.length)out.append(el("small","","در آپارات چیزی پیدا نشد."));
        else if(!near.length)out.append(el("small","","عنوان دقیق پیدا نشد؛ نتایج نزدیک:"));
        for(const v of list){const row=el("div","ax-row");row.append(el("span","",v.title),el("button","","▶",()=>window.atlasPlay?.(v.title,"https://www.aparat.com/video/video/embed/videohash/"+encodeURIComponent(v.uid)+"/vt/frame",true)));out.append(row)}
      }catch{out.textContent="جست‌وجو انجام نشد؛ اینترنت را بررسی کنید و دوباره باز کنید."}
      const g=el("a","","جست‌وجو در گوگل (بیرون از سایت)");g.href="https://www.google.com/search?q="+encodeURIComponent(query+" پخش آنلاین");g.target="_blank";g.rel="noopener noreferrer";out.append(g);busy=false};
    d.addEventListener("toggle",()=>{if(d.open)load()});return d};
  // در صفحه‌های آثار شجریان، بالای پیوند یوتیوب
  const add=()=>{for(const a of document.querySelectorAll('.sj a[href^="https://www.youtube.com/results"]')){
    const host=a.parentElement.style.display==="flex"?a.parentElement:a;
    if(host.previousElementSibling?.classList.contains("ax-listen"))continue;
    host.before(window.atlasListen(new URL(a.href).searchParams.get("search_query")))}};
  addEventListener("DOMContentLoaded",()=>new MutationObserver(add).observe(document.body,{childList:true,subtree:true}));
})();

// ترتیب ابزارهای زیر شعر: خوانش‌های گنجور، آواز و موسیقی، پادکست‌ها
document.head.append(Object.assign(document.createElement("style"),{textContent:`.gm-extra{display:flex;flex-direction:column}.gm-extra>.gm-rec{order:1!important}.gm-extra>.gm-link{order:2!important}.gm-extra>.pod{order:3!important}
.about-links{display:grid;gap:8px;margin-top:10px}.about-links a{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px;border:1px solid var(--gold,#b08d57);border-radius:14px;color:inherit;text-decoration:none;font-weight:700}.about-links a span:last-child{direction:ltr;font-weight:400;overflow-wrap:anywhere}`}));
