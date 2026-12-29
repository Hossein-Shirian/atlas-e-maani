// علاقه‌مندی‌های موسیقی و خوانشگران، پشتیبان تنظیمات و مرتب‌سازی ظاهر
(()=>{
const $=id=>document.getElementById(id),el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const R="atlas_reciters",M="atlas_musicfav",KEYS=["atlas_notes",R,M,"atlas_view4","atlas_per"];
window.atlasReciters={has:a=>read(R,[]).includes(a),
  heart(a,after){const b=el("button","rd-heart","",e=>{e.preventDefault();const l=read(R,[]);write(R,l.includes(a)?l.filter(x=>x!==a):[a,...l]);paint();after?.()});
    const paint=()=>{const on=this.has(a);b.textContent=on?"♥":"♡";b.setAttribute("aria-label",(on?"حذف از":"افزودن به")+" خوانشگران دلخواه")};paint();return b}};
window.atlasMusicBar=item=>{const row=el("div","rd-row"),all=()=>read(M,{}),id=item.url+"|"+item.title;
  const save=p=>{const a=all(),v={...item,...a[id],...p};v.liked||v.note?a[id]=v:delete a[id];write(M,a);paint()};
  const like=el("button","","",()=>save({liked:!all()[id]?.liked})),note=el("textarea");note.placeholder="یادداشت دربارهٔ این موسیقی…";note.value=all()[id]?.note||"";note.hidden=true;note.onchange=()=>save({note:note.value.trim()});
  const paint=()=>like.textContent=all()[id]?.liked?"♥ پسندیدم":"♡ پسندیدن";paint();
  row.append(like,el("button","","📝 یادداشت",()=>{note.hidden=!note.hidden}),note);return row};
function favs(){const o=el("div","rd-sheet"),c=el("div"),list=Object.values(read(M,{}));o.style.zIndex=10001;o.onclick=e=>{if(e.target===o)o.remove()};
  c.append(el("strong","","علاقه‌مندی‌های موسیقی"));if(!list.length)c.append(el("p","","هنوز موسیقی‌ای نپسندیده‌اید."));
  for(const x of list){c.append(el("button","","▶ "+x.title,()=>{o.remove();window.atlasReplay(x)}));if(x.note)c.append(el("small","",x.note))}
  c.append(el("button","","بستن",()=>o.remove()));o.append(c);document.body.append(o)}
window.atlasMusicTop=(renew,myList)=>{const wrap=el("div"),about=el("div","rd-about");about.hidden=true;
  about.append(el("p","","آوازها، ترانه‌ها و خوانش‌هایی که در گنجور ثبت شده‌اند. صدا از سایت هر آرشیو پخش می‌شود."),renew);
  const nav=el("div","rd-tools");for(const[i,t,f]of[["♥","علاقه‌مندی‌ها",favs],["🎧","خوانش‌های من",myList],["🔄","به‌روزرسانی",()=>{about.hidden=!about.hidden}]]){const b=el("button","","",f);b.append(el("b","",i),el("span","",t));nav.append(b)}
  wrap.append(el("p","rd-lead","دسترسی به گنجینهٔ شنیداری و آوازی ادبیات فارسی"),nav,about);return wrap};

addEventListener("DOMContentLoaded",()=>{
  const css=el("style");css.textContent=`
.rd-tools{display:flex;justify-content:space-around}.rd-tools button{background:none;border:0;font:11px Vazirmatn,sans-serif;color:var(--text);display:flex;flex-direction:column;align-items:center;gap:2px;min-width:72px;min-height:48px}.rd-tools b{font-size:20px;color:var(--gold)}
.rd-lead{text-align:center;margin:0 0 6px;font-size:12px;color:var(--gold)}.rd-about{font-family:Vazirmatn,serif;line-height:2;text-align:center;font-size:13px;padding:8px;border-block:1px solid var(--gold)}
.gm>header h2{color:var(--gold);text-align:center;flex:1}.gm-status:empty{display:none}.rd-row textarea{width:100%;font:inherit}.rd-heart{background:none;border:0;color:#b3263b;font-size:22px;min-width:40px}
.gm-extra{display:flex!important;flex-wrap:wrap;gap:4px;align-items:center}.gm-extra>*{font-size:12px!important;margin:0!important;padding:6px 8px!important}.gm-extra>details[open]{flex-basis:100%}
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
    for(const x of document.querySelectorAll(".gm-extra")){const link=x.parentElement.querySelector(":scope > .gm-link");if(link)x.append(link)}};
  let wait;new MutationObserver(()=>{clearTimeout(wait);wait=setTimeout(tidy,120)}).observe(document.body,{childList:true,subtree:true});
  setTimeout(()=>{const p=$("rdPersonal"),back=$("rdBack");if(!p||!back)return;
    const all=[...p.children],menu=el("div","rd-row");menu.hidden=true;
    const names=["ثبت شعر","مخزن شخصی را وارد کنید (JSON)","مخزن شخصی را ذخیره کنید (JSON)","ساخت کتاب"];all.forEach((b,i)=>{if(i){b.textContent=names[i];menu.append(b)}});
    p.append(el("button","","⚙ تنظیمات مخزن شخصی",()=>{menu.hidden=!menu.hidden}),menu);
    const more=el("button","","☰ فیلتر",()=>document.body.classList.toggle("rd-more"));more.id="rdMore";const row=el("div","rd-row");row.append(more);back.after(row)},50);
});
})();
