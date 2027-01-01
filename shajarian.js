// خوانندگان مورد علاقهٔ من
(()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const css=el("style");css.textContent=`.sj{position:fixed;inset:0;z-index:10000;overflow:auto;background:var(--bg);color:var(--text);padding:12px}.sj>div{max-width:700px;margin:auto}.sj button,.sj a{display:block;width:100%;font:inherit;text-align:center;margin:5px 0;padding:8px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:var(--text);text-decoration:none}.sj .bt{display:flex;flex-wrap:wrap;justify-content:center;gap:0 14px;cursor:pointer;margin:6px 0;font-family:"Noto Naskh Arabic",serif}.sj div[style*="wrap"] button{display:inline-block;width:auto;margin:0;padding:4px 12px;font-size:13px}.sj small{display:block;color:var(--muted)}.sj summary{cursor:pointer;padding:10px;margin:6px 0;border:1px solid var(--gold);border-radius:12px;font-weight:700}.sj button.on{border-color:var(--gold);font-weight:700}.sj>div{padding-bottom:55vh}.sj h3{color:var(--gold);text-align:center}`;
let data;
window.atlasShajarian=async(music,openSinger,favs=[],search,goto)=>{
  document.head.append(css);
  const o=el("div","atlas-favs sj"),c=el("div");o.append(c);document.body.append(o);
  // همیشه بالاتر از صفحهٔ «شعر و موسیقی» باز شود
  o.style.zIndex=goto?10002:Math.max(10000,(music&&+getComputedStyle(music).zIndex)||0);
  let pop;
  const view=(title,back,...nodes)=>{c.textContent="";c.append(el("button","","→ بازگشت",back),el("h3","",title),...nodes);o.scrollTop=0;pop?.remove()};
  const icon={آواز:"🎤",تصنیف:"🎶",ساز:"🎻"},fa=n=>n.toLocaleString("fa-IR");
  const label=a=>a.cat==="رادیو"?"برنامهٔ رادیویی":a.cat==="تک"?"قطعه":"آلبوم";
  const home=()=>view("خوانندگان مورد علاقهٔ من",()=>o.remove(),search?.()||"",el("button","","🎙 محمدرضا شجریان · استاد آواز ایران",()=>pick(false)),el("button","","🎙 همایون شجریان",()=>pick(true)),...favs.map(n=>el("button","","♥ "+n,()=>openSinger(n))));
  let order="year",query="",opened=new Set(),son=false,direct=false; // direct: آلبوم از جست‌وجو باز شده
  const pick=v=>{son=v;query="";opened=new Set(v?["همایون"]:[]);singer()};
  const singer=()=>{const f=el("input"),bar=el("div"),list=el("div");f.type="search";f.value=query;f.placeholder="آلبوم، قطعه، شاعر، دستگاه یا بخشی از شعر";f.style.cssText="width:100%;font:inherit;padding:8px";bar.style.cssText="display:flex;gap:6px";
    const draw=()=>{query=f.value.trim();list.textContent="";bar.textContent="";
      for(const[k,n]of[["year","بر اساس سال اجرا"],["abc","بر اساس الفبا"]])bar.append(el("button",order===k?"on":"",n,()=>{order=k;draw()}));
      for(const[cat,name]of[["آلبوم","💿 آلبوم‌ها"],["سایر","📀 سایر آثار و کنسرت‌ها"],["تک","🎵 تک‌اجراها"],["رادیو","📻 برنامه‌های رادیویی (گل‌ها)"],["خصوصی","🏠 اجراهای خصوصی"],["همایون","💿 آثار"]].filter(c=>(c[0]==="همایون")===son)){
        const hit=data.filter(a=>a.cat===cat&&(!query||[a.name,...Object.values(a.meta),...a.tracks.flatMap(t=>[t.title,t.poet,...t.lines.map(l=>l.join(" "))])].join(" ").includes(query)));
        const year=a=>+a.meta["سال اجرا"]||9999;hit.sort((x,y)=>(order==="year"&&year(x)-year(y))||x.name.localeCompare(y.name,"fa"));
        const g=el("details"),h=el("summary","",name+" ("+fa(hit.length)+")");g.append(h);g.open=opened.has(cat)||(!!query&&hit.length>0);h.onclick=()=>g.open?opened.delete(cat):opened.add(cat);
        for(const a of hit){const b=el("button","",a.name,()=>album(a)),info=[a.meta["سال اجرا"],a.meta["دستگاه"],fa(a.tracks.length)+" قطعه"].filter(Boolean);b.append(el("small","",info.join(" · ")));g.append(b)}
        if(cat==="خصوصی")g.append(el("small","","در فایل PDF اجرای خصوصی ثبت نشده است."));
        list.append(g)}};
    f.oninput=draw;view(son?"همایون شجریان":"آثار استاد",home,f,bar,list);draw()};
  const album=a=>{const who=a.meta["آهنگساز"],count=["آواز","تصنیف","ساز"].map(k=>[k,a.tracks.filter(t=>t.kind.includes(k)).length]).filter(x=>x[1]).map(([k,n])=>icon[k]+" "+fa(n)+" "+k);
    view(label(a)+": "+a.name,direct?()=>o.remove():singer,...[a.meta["دستگاه"]&&"دستگاه و آواز: "+a.meta["دستگاه"],who&&"آهنگساز: "+who,a.meta["سال اجرا"]&&"سال اجرا: "+a.meta["سال اجرا"],a.meta["سال انتشار"]&&"سال انتشار: "+a.meta["سال انتشار"],count.join("  ")].filter(Boolean).map(x=>el("small","",x)),
      ...[["▶ شنیدن کل آلبوم (یوتیوب)","https://www.youtube.com/results?search_query="],["▶ شنیدن کل آلبوم (آپارات)","https://www.aparat.com/search/"]].map(([t,u])=>{const x=el("a","",t);x.href=u+encodeURIComponent((a.cat==="همایون"?"همایون ":"")+"شجریان "+a.name);x.target="_blank";x.rel="noopener";return x}),
      ...a.tracks.map(t=>{const b=el("button","",(icon[t.kind]||"🎵")+" "+t.kind+": "+t.title+(t.lines.length?" 📜":""),()=>track(a,t));if(t.poet)b.append(el("small","","کلام: "+t.poet));if(t.lines[0])b.append(el("small","",t.lines[0][0]+" …"));return b}))};
  const track=(a,t)=>{const info=[[label(a),a.name],...Object.entries(a.meta),["شاعر",t.poet]].filter(x=>x[1]).map(([k,v])=>el("small","",k+": "+v));
    const lines=t.lines.map(l=>{const d=el("div","bt","",()=>act(a,t,l.join("\n")));d.append(...l.map(x=>el("span","",x)));return d});
    view("قطعه: "+t.title,()=>album(a),...info,el("button","act","🔎 جست‌وجو و شنیدن این قطعه",()=>act(a,t,t.title.replace(/\(.*?\)/g,"").trim())),lines.length&&window.atlasFav?window.atlasFav.tools({title:a.name+" » "+t.title,text:t.lines.map(l=>l.join("\n")).join("\n")}):"",...lines,el("small","",lines.length?"روی هر بیت بزنید.":"متنی برای این قطعه در فایل نیست."))};
  const shut=()=>{pop?.remove();pop=null};
  o.addEventListener("click",e=>{if(pop&&!pop.contains(e.target)&&!e.target.closest(".bt,.act"))shut()});
  const act=(a,t,text)=>{shut();const q=el("input"),d={title:"شجریان » "+a.name+" » "+t.title,text};q.value=text.split(/\s+/).slice(0,6).join(" ");q.style.cssText="width:100%;font:inherit;padding:6px";
    pop=el("div");pop.style.cssText="position:fixed;bottom:0;left:0;right:0;max-height:55vh;overflow:auto;background:var(--bg);border-top:2px solid var(--gold);padding:8px 12px;z-index:2";
    const yt=el("a","","▶ شنیدن (یوتیوب)");yt.target="_blank";yt.rel="noopener";yt.href="https://www.youtube.com/results?search_query="+encodeURIComponent((a.cat==="همایون"?"همایون ":"")+"شجریان "+a.name+" "+t.title);
    const atlas=el("button","","🔎 گنجینهٔ اطلس",()=>{window.atlasTherapyAway?.();o.remove();music?.remove();const f=document.querySelector("#rdHome form");f.querySelector("input").value=q.value;f.requestSubmit()});
    const golha=el("button","","🎵 شعر و موسیقی",async()=>{const own=text.split("\n"),verse=t.lines.some(l=>l.join("\n")===text);golha.disabled=true;golha.textContent="⏳ در حال جست‌وجو…";
      await window.atlasMusicVerse?.(q.value.trim(),verse?own:t.lines.flat());golha.disabled=false;golha.textContent="🎵 شعر و موسیقی"});
    const row=el("div");row.style.cssText="display:flex;gap:6px";row.append(atlas,golha,yt);
    const ai=el("button","","✨ دستیار هوش مصنوعی",()=>window.atlasAI?.open(d.title+"\n"+d.text));ai.className="ai-open";
    pop.append(q,row,ai,window.atlasFav?.tools(d)||"",window.atlasPoemTools?.("",d.title,text.split("\n"))||"");o.append(pop)};
  view("در حال بارگذاری…",()=>o.remove());
  try{data??=await(await fetch("shajarian.json?v=3")).json();
    const a=goto&&data.find(x=>x.name===goto.album&&(!goto.track||x.tracks.some(t=>t.title===goto.track)));
    if(!a)return home();
    son=a.cat==="همایون";if(!goto.track){direct=true;album(a);return}track(a,a.tracks.find(t=>t.title===goto.track));
    c.querySelector("button").onclick=()=>o.remove(); // بازگشت: مستقیم به نتایج جست‌وجو
    let hit;for(const d of c.querySelectorAll(".bt"))if(goto.match(d.textContent)||goto.match([...d.children].map(x=>x.textContent).join(" "))){d.style.cssText="background:#fbeec4;color:#3d3515;border-radius:6px";hit??=d}
    hit?.scrollIntoView({block:"center",behavior:"smooth"})}catch{view("بارگذاری نشد",()=>o.remove())}
};
})();
