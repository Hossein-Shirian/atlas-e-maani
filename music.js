// بخش «شعر و موسیقی»: شعرهای خوانده‌شده در برنامهٔ گل‌ها (داده از نمایهٔ موسیقی گنجور)
(()=>{
  const API="https://api.ganjoor.net/api/ganjoor",STORE="atlas-golha",KEY="golha.json",WEEK=6048e5;
  const norm=s=>String(s).replace(/[\u064B-\u065F\u0670\u0654]/g,"").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u200c\s]+/g," ").trim();
  const clean=s=>String(s).replace(/\s+/g," ").trim();
  const golhaUrl=u=>/^https?:\/\/(www\.)?golha\.co\.uk\//i.test(u)?u.replace(/^http:/i,"https:"):"";
  function parse(html){
    const poems=new Map();
    for(const li of new DOMParser().parseFromString(html,"text/html").querySelectorAll("li")){
      const links=li.querySelectorAll("a"),first=links[0],last=links[links.length-1];
      if(links.length<2)continue;
      const text=clean(li.textContent),title=clean(first.textContent),rest=clean(text.slice(title.length)),url=golhaUrl(last.getAttribute("href")||"");
      if(!url||!rest.startsWith("در گلها"))continue;
      const path=first.getAttribute("href"),info=clean(rest.replace(/^در گلها\s*»?/,""));
      if(!poems.has(path))poems.set(path,{path,title,tracks:[]});
      poems.get(path).tracks.push({info,url});
    }
    return[...poems.values()];
  }
  async function fetchList(){
    let cache,old;
    try{cache=await caches.open(STORE);old=await(await cache.match(KEY))?.json()}catch{}
    if(old&&Date.now()-old.at<WEEK)return old.poems;
    try{
      const r=await fetch(API+"/page?url="+encodeURIComponent("/mundex/bypoet"));
      if(!r.ok)throw Error("HTTP "+r.status);
      const poems=parse((await r.json()).htmlText||"");
      if(!poems.length)throw Error("فهرستی پیدا نشد");
      try{await cache.put(KEY,new Response(JSON.stringify({at:Date.now(),poems})))}catch{}
      return poems;
    }catch(e){if(old)return old.poems;throw e}
  }
  if(typeof document==="undefined"){globalThis.parseGolha=parse;return}

  const fa=n=>n.toLocaleString("fa-IR");
  const el=(tag,cls,text,click)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;if(click)e.onclick=click;return e};
  const poet=p=>p.title.split(" » ")[0];

  async function poemText(p,box,btn){
    if(box.childNodes.length){box.hidden=!box.hidden;return}
    btn.disabled=true;
    try{
      const r=await fetch(API+"/poem?url="+encodeURIComponent(p.path)+"&catInfo=false&rhymes=false&recitations=false&images=false&songs=false&comments=false&navigation=false");
      if(!r.ok)throw Error();
      const verses=((await r.json()).verses||[]).map(v=>v.text);
      if(!verses.length)throw Error();
      if(window.atlasFav)box.append(window.atlasFav.tools({title:p.title,text:verses.join("\n")}));
      for(const v of verses)box.append(el("div","",v));
    }catch{alert("متن شعر دریافت نشد. اتصال اینترنت را بررسی کنید.")}
    btn.disabled=false;
  }
  function card(p){
    const c=el("div","gm-card"),text=el("div","gm-poem"),show=el("button","","متن شعر");
    show.onclick=()=>poemText(p,text,show);
    c.append(el("strong","",p.title));
    for(const t of p.tracks){
      const row=el("div","gm-track"),a=el("a","","▶ گوش دادن");
      a.href=t.url;a.target="_blank";a.rel="noopener noreferrer";
      row.append(el("span","",t.info),a);c.append(row);
    }
    c.append(show,text);return c;
  }
  function open(){
    // کلاس atlas-favs تا دکمهٔ بازگشت گوشی همین پنجره را ببندد (offline.js)
    const box=el("div","atlas-favs gm"),head=el("header"),find=el("input"),msg=el("p","","در حال دریافت فهرست از گنجور…"),main=el("div");
    head.append(el("h2","","🎵 شعر و موسیقی"),el("button","","بستن",()=>box.remove()));
    find.type="search";find.placeholder="خواننده، شاعر، برنامه یا عنوان شعر";find.hidden=true;
    box.append(head,el("small","","شعرهای خوانده‌شده در برنامهٔ گل‌ها که در گنجور ثبت شده‌اند (فهرست کامل نیست). صدا در سایت گل‌ها پخش می‌شود."),find,msg,main);
    document.body.append(box);
    let poems=[],timer;
    const list=(into,items,limit=50)=>{
      for(const p of items.slice(0,limit))into.append(card(p));
      if(items.length>limit){const more=el("button","","موارد بیشتر…",()=>{more.remove();list(into,items.slice(limit))});into.append(more)}
    };
    const draw=()=>{
      main.textContent="";
      const words=norm(find.value).split(" ").filter(Boolean);
      if(words.length){
        // فقط اجراهایی که همهٔ واژه‌ها را دارند نشان داده می‌شود
        const found=[];
        for(const p of poems){const tracks=p.tracks.filter(t=>words.every(w=>t.key.includes(w)));if(tracks.length)found.push({...p,tracks})}
        msg.textContent=fa(found.length)+" شعر پیدا شد";list(main,found);return;
      }
      const groups=new Map();
      for(const p of poems){if(!groups.has(poet(p)))groups.set(poet(p),[]);groups.get(poet(p)).push(p)}
      msg.textContent=fa(poems.length)+" شعر از "+fa(groups.size)+" شاعر";
      for(const[name,items]of[...groups].sort((a,b)=>b[1].length-a[1].length)){
        const d=el("details","gm-card");d.append(el("summary","",name+" ("+fa(items.length)+")"));
        d.ontoggle=()=>{if(d.open&&d.childNodes.length===1)list(d,items)};
        main.append(d);
      }
    };
    find.oninput=()=>{clearTimeout(timer);timer=setTimeout(draw,250)};
    const start=()=>fetchList().then(all=>{
      poems=all;for(const p of poems)for(const t of p.tracks)t.key=norm(p.title+" "+t.info);
      find.hidden=false;draw();
    }).catch(()=>{msg.textContent="فهرست دریافت نشد. اتصال اینترنت را بررسی کنید. ";msg.append(el("button","","تلاش دوباره",()=>{msg.textContent="در حال دریافت…";start()}))});
    start();
  }
  addEventListener("DOMContentLoaded",()=>{
    document.head.append(el("style","",`.gm{position:fixed;inset:0;z-index:9998;overflow:auto;direction:rtl;padding:14px;background:var(--bg);color:var(--text)}
.gm header{display:flex;justify-content:space-between;align-items:center}.gm h2{margin:0;font-size:1.2rem}.gm input{margin-top:8px;border:2px solid var(--gold)}.gm [hidden]{display:none}
.gm-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px;margin:8px 0}.gm summary{font-weight:700;cursor:pointer}
.gm-track{display:flex;justify-content:space-between;align-items:center;gap:8px;border-top:1px dashed var(--border);padding:8px 0;font-size:.82rem}
.gm-track a{flex-shrink:0;text-decoration:none;background:#2c4a3e;color:#fff;border-radius:18px;padding:4px 12px}
.gm-poem{text-align:center;font-family:'Noto Naskh Arabic',serif;line-height:2.2}`));
    const b=el("button","","🎵 شعر و موسیقی",open);b.type="button";b.style.fontWeight="700";
    (document.querySelector(".hero-toolbar-right")||document.body).append(b);
  });
})();
