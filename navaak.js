// «پخش از نواک»: اولین گزینه زیر هر کادر جست‌وجوی «شعر و موسیقی»
(()=>{
const SEL=".atlas-favs.gm input[type=search]";
const css=document.createElement("style");css.textContent=`.nvk{display:flex;gap:6px;width:100%;flex:0 0 auto;margin:6px 0;direction:rtl;font:12px/1.8 Vazirmatn,sans-serif}.nvk[hidden]{display:none}
.nvk a{padding:6px 10px;border-radius:10px;border:1.5px solid var(--gold,#b08d57);background:var(--surface,#fffdf9);color:var(--text,#1f1d1a);text-decoration:none}.nvk a:first-child{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;
document.head.append(css);
const cards=new WeakMap();
const update=i=>{
  if(!i.matches?.(SEL)||i.closest(".pod,.hub"))return;
  const q=i.value.trim();let c=cards.get(i);
  if(!c){if(!q)return;c=document.createElement("div");c.className="nvk";
    for(let n=0;n<2;n++){const a=document.createElement("a");a.target="_blank";a.rel="noopener";c.append(a)}
    c.lastChild.href="https://navaak.com/";c.lastChild.textContent="سایت نواک ↗";cards.set(i,c)}
  c.hidden=!q;c.firstChild.textContent="🎵 پخش «"+q+"» از نواک";
  c.firstChild.href="https://www.google.com/search?q="+encodeURIComponent("site:navaak.com "+q);
  if(!c.isConnected)(i.closest("form")||i).after(c)};
const all=()=>document.querySelectorAll(SEL).forEach(update);
document.addEventListener("input",e=>update(e.target),true);
// انتخاب از پیشنهادها و برچسب‌ها
document.addEventListener("click",()=>setTimeout(all,150),true);
})();
