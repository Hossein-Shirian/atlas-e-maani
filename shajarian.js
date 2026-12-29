// خوانندهٔ مورد علاقهٔ من
(()=>{
const el=(t,c,x,f)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const css=el("style");css.textContent=`.sj{position:fixed;inset:0;z-index:10005;overflow:auto;background:var(--bg);color:var(--text);padding:12px}.sj>div{max-width:700px;margin:auto}.sj button,.sj a{display:block;width:100%;font:inherit;text-align:center;margin:5px 0;padding:8px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:var(--text);text-decoration:none}.sj .bt{display:flex;flex-wrap:wrap;justify-content:center;gap:0 14px;cursor:pointer;margin:6px 0;font-family:"Noto Naskh Arabic",serif}.sj small{display:block;color:var(--muted)}.sj h3{color:var(--gold);text-align:center}`;
let data;
window.atlasShajarian=async music=>{
  document.head.append(css);
  const o=el("div","atlas-favs sj"),c=el("div");o.append(c);document.body.append(o);
  const view=(title,back,...nodes)=>{c.textContent="";c.append(el("button","","→ بازگشت",back),el("h3","",title),...nodes);o.scrollTop=0};
  const home=()=>view("خوانندهٔ مورد علاقهٔ من",()=>o.remove(),el("button","","🎙 محمدرضا شجریان · استاد آواز ایران",singer));
  const singer=()=>{const f=el("input"),list=el("div");f.type="search";f.placeholder="آلبوم، قطعه، شاعر، دستگاه یا بخشی از شعر";f.style.cssText="width:100%;font:inherit;padding:8px";
    const draw=()=>{const q=f.value.trim();list.textContent="";
      for(const a of data){if(q&&!JSON.stringify(a).includes(q)&&!a.tracks.some(t=>t.lines.some(l=>l.join(" ").includes(q))))continue;
        const b=el("button","",a.name,()=>album(a));b.append(el("small","",Object.values(a.meta).join(" · ")));list.append(b)}};
    f.oninput=draw;view("آلبوم‌ها",home,f,list);draw()};
  const album=a=>view(a.name,singer,...Object.entries(a.meta).map(([k,v])=>el("small","",k+": "+v)),...a.tracks.map(t=>{const b=el("button","",t.kind+": "+t.title,()=>track(a,t));if(t.poet)b.append(el("small","","کلام: "+t.poet));return b}));
  const track=(a,t)=>{const info=[["آلبوم",a.name],...Object.entries(a.meta),["شاعر",t.poet]].filter(x=>x[1]).map(([k,v])=>el("small","",k+": "+v));
    const lines=t.lines.map(l=>{const d=el("div","bt","",()=>act(a,t,l.join(" ")));d.append(...l.map(x=>el("span","",x)));return d});
    view(t.kind+": "+t.title,()=>album(a),...info,el("button","","🔎 جست‌وجو و شنیدن این قطعه",()=>act(a,t,t.title.replace(/\(.*?\)/g,"").trim())),...lines,el("small","",lines.length?"روی هر بیت بزنید.":"متنی برای این قطعه در فایل نیست."))};
  const act=(a,t,text)=>{const s=el("div","rd-sheet"),p=el("div"),q=el("input");s.style.zIndex=10006;q.value=text.split(" ").slice(0,6).join(" ");q.style.cssText="width:100%;font:inherit;padding:8px";
    const yt=el("a","","▶ شنیدن با صدای شجریان (یوتیوب)");yt.target="_blank";yt.rel="noopener";yt.onclick=()=>yt.href="https://www.youtube.com/results?search_query="+encodeURIComponent("شجریان "+a.name+" "+t.title);yt.onclick();
    const atlas=el("button","","🔎 جست‌وجو در گنجینهٔ اطلس",()=>{s.remove();o.remove();music?.remove();const f=document.querySelector("#rdHome form");f.querySelector("input").value=q.value;f.requestSubmit()});
    const golha=el("button","","🎵 جست‌وجو در شعر و موسیقی",()=>{const f=music?.querySelector("input[type=search]");if(!f)return;s.remove();o.remove();f.hidden=false;f.value=q.value;f.dispatchEvent(new Event("input"));f.scrollIntoView()});
    p.className="sj-p";p.style.padding="14px";p.append(el("small","","عبارت جست‌وجو (قابل ویرایش):"),q,atlas,golha,yt,el("button","","بستن",()=>s.remove()));s.append(p);o.append(s)};
  view("در حال بارگذاری…",()=>o.remove());
  try{data??=await(await fetch("shajarian.json?v=2")).json();home()}catch{view("بارگذاری نشد",()=>o.remove())}
};
})();
