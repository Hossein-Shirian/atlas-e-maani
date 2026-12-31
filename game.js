// حدس شعر: حفظ کردن با جای خالی
addEventListener("DOMContentLoaded",()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;return e};
document.head.append(el("style","",`#gg{position:fixed;inset:0;z-index:1000;overflow:auto;direction:rtl;background:var(--bg,Canvas);color:var(--accent,CanvasText);padding:14px 16px 80px;line-height:2.2;text-align:center}#gg button{font:inherit;color:inherit;background:none;border:1px solid var(--border,#8884);border-radius:20px;padding:2px 14px;margin:3px}#gg input{font:inherit;text-align:center;color:inherit;background:transparent;border:0;border-bottom:2px dashed var(--gold,#b08d57);width:100%;max-width:340px}#gg input.bad{background:#6a9f6a14}#gg input.ok{background:#3c9d5c33;border-bottom:2px solid #3c9d5c;border-radius:8px;animation:ggpop .5s}@keyframes ggpop{50%{transform:scale(1.07)}}#gg .b{border-bottom:1px solid var(--border,#8883);padding:8px 0}#gg .chips button{opacity:.75;font-size:.9em}`));
let box;
const screen=(title,...k)=>{if(!box?.isConnected){box=el("div");box.id="gg";document.body.append(box)}box.replaceChildren(el("button","","✕ بستن",()=>box.remove()),el("h2","",title),...k);box.scrollTop=0};
const api=async u=>{const r=await fetch("https://api.ganjoor.net/api/ganjoor/"+u);if(!r.ok)throw 0;return r.json()};
const split=t=>String(t).split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
const norm=t=>t.replace(/[\u064B-\u065F\u0670]/g,"").replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/[أإ]/g,"ا").replace(/ۀ|هٔ/g,"ه").replace(/[\s\u200c.،؛؟!:«»]/g,"");
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const fail=()=>screen("حدس شعر",el("p","","شعر دریافت نشد؛ اینترنت را بررسی کنید."),el("button","","برگشت",start));
const list=(title,items)=>screen(title,...(items.length?items.map(([t,l])=>{const b=el("button","",t,()=>mode(t,l));b.style.display="block";b.style.width="100%";return b}):[el("p","","موردی پیدا نشد.")]),el("button","","برگشت",start));
const start=()=>{const q=el("input");q.placeholder="واژه یا مصرعی از شعر…";
 const find=async()=>{if(!q.value.trim())return;screen("در حال جست‌وجو…");try{list("کدام شعر؟",(await api("poems/search?pageNumber=1&pageSize=12&term="+encodeURIComponent(q.value.trim()))).map(x=>[x.fullTitle,split(x.plainText)]))}catch{fail()}};
 let poets=[];try{poets=JSON.parse(localStorage.getItem("atlas_poets"))||[]}catch{}
 if(!poets.length)poets=[{id:2,name:"حافظ"},{id:7,name:"سعدی"},{id:5,name:"مولانا"},{id:4,name:"فردوسی"},{id:3,name:"خیام"}];
 screen("حدس شعر",q,el("button","","جست‌وجو",find),el("p","","یا"),el("button","","♡ از علاقه‌مندی‌ها",()=>list("علاقه‌مندی‌ها",(window.atlasFav?.all()||[]).map(f=>[f.title,split(f.text)]))),el("p","","یا یک شعر تصادفی از:"),...poets.slice(0,20).map(p=>el("button","",p.nickname||p.name,async()=>{screen("…");try{const x=await api("poem/random?poetId="+p.id);mode(x.fullTitle,split(x.plainText))}catch{fail()}})))};
const mode=(title,l)=>screen(title,el("p","","چه چیزی حذف شود؟"),...[["مصرع‌های اول",0],["مصرع‌های دوم",1],["بخشی از کلمات",2]].map(([t,m])=>el("button","",t,()=>play(title,l,m))),el("br"),el("button","","شعر دیگر",start));
const play=(title,all,m,from=0)=>{const l=all.slice(from,from+8),words=l.join(" ").split(/\s+/);let left=0;const done=el("h3");
 const rows=l.map((line,i)=>{const d=el("div","b");let ans=line,before="",after="";
  if(m<2&&i%2!==m){d.textContent=line;return d}
  if(m===2){const w=line.split(/\s+/),n=w.length>3?2:1,s=Math.random()*(w.length-n+1)|0;ans=w.slice(s,s+n).join(" ");before=w.slice(0,s).join(" ");after=w.slice(s+n).join(" ")}
  left++;const inp=el("input"),chips=el("div","chips");inp.placeholder="…";
  const wrong=m<2?mix(all.filter((x,j)=>j%2===m&&x!==ans)):mix([...new Set(words.filter((_,j)=>j+1<words.length).map((w,j)=>ans.includes(" ")?w+" "+words[j+1]:w))].filter(x=>x!==ans));
  const check=final=>{const ok=norm(inp.value)===norm(ans);inp.classList.toggle("ok",ok);inp.classList.toggle("bad",!ok&&final&&!!inp.value);if(ok&&!inp.readOnly){inp.readOnly=true;chips.remove();if(!--left)done.textContent="🌟 آفرین! همه درست بود."}};
  inp.oninput=()=>check(false);inp.onchange=()=>check(true);
  mix([ans,...wrong.slice(0,2)]).forEach(t=>chips.append(el("button","",t,()=>{inp.value=t;check(true)})));
  d.append(el("div","",before),inp,el("div","",after),chips);return d});
 screen(title,...rows,done,...(from+8<all.length?[el("button","","بیت‌های بعدی",()=>play(title,all,m,from+8))]:[]),el("button","","تغییر حالت",()=>mode(title,all)),el("button","","شعر دیگر",start))};
window.atlasGame=start;
setTimeout(()=>{const back=window.atlasBack;window.atlasBack=()=>box?.isConnected?(box.remove(),true):!!back?.()},0);
});
