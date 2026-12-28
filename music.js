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
  // حافظهٔ دائمی (IndexedDB): فهرست در «kv» و متن شعرها در «t»؛ با به‌روزرسانی سایت پاک نمی‌شود
  let dbp;
  const db=()=>dbp||=new Promise((ok,no)=>{const o=indexedDB.open("atlas-golha",1);o.onupgradeneeded=()=>{o.result.createObjectStore("kv");o.result.createObjectStore("t",{keyPath:"path"})};o.onsuccess=()=>ok(o.result);o.onerror=()=>{dbp=null;no(o.error)}});
  const run=async(store,mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction(store,mode),r=fn(t.objectStore(store));t.oncomplete=()=>ok(r.result);t.onabort=t.onerror=()=>no(t.error)})};
  const readList=()=>run("kv","readonly",s=>s.get("list")).catch(()=>undefined);
  const writeList=v=>run("kv","readwrite",s=>s.put(v,"list")).catch(()=>{});
  const savedPaths=async()=>new Set(await run("t","readonly",s=>s.getAllKeys()).catch(()=>[]));
  async function fetchList(){
    const old=await readList();
    if(old&&Date.now()-old.at<WEEK)return old.poems;
    try{
      const r=await fetch(API+"/page?url="+encodeURIComponent("/mundex/bypoet"));
      if(!r.ok)throw Error("HTTP "+r.status);
      const poems=parse((await r.json()).htmlText||"");
      if(!poems.length)throw Error("فهرستی پیدا نشد");
      await writeList({at:Date.now(),poems});
      return poems;
    }catch(e){if(old)return old.poems;throw e}
  }
  const emptyPaths=async()=>new Set(await run("kv","readonly",s=>s.get("empty")).catch(()=>[])||[]);
  const markEmpty=async path=>{const set=await emptyPaths();set.add(path);await run("kv","readwrite",s=>s.put([...set],"empty")).catch(()=>{})};
  // متن شعر: اول از حافظه، وگرنه از گنجور و سپس ذخیره
  async function verses(p){
    const have=await run("t","readonly",s=>s.get(p.path)).catch(()=>undefined);
    if(have)return have.verses;
    const r=await fetch(API+"/poem?url="+encodeURIComponent(p.path)+"&catInfo=false&rhymes=false&recitations=false&images=false&songs=false&comments=false&navigation=false");
    if(r.status===404)await markEmpty(p.path);
    if(!r.ok)throw Error("HTTP "+r.status);
    const list=((await r.json()).verses||[]).map(v=>v.text);
    if(!list.length){await markEmpty(p.path);throw Error("متنی نیست")}
    await run("t","readwrite",s=>s.put({path:p.path,title:p.title,verses:list})).catch(()=>{});
    return list;
  }
  // برای خروجی و ورودی JSON مخزن شخصی
  async function dump(){
    const list=await readList(),texts=await run("t","readonly",s=>s.getAll()).catch(()=>[]);
    return{list,texts};
  }
  async function merge(data){
    const list=data?.list;
    if(Array.isArray(list?.poems)){
      const poems=list.poems.filter(p=>typeof p?.path==="string"&&typeof p.title==="string"&&Array.isArray(p.tracks))
        .map(p=>({path:p.path,title:p.title,tracks:p.tracks.filter(t=>typeof t?.info==="string"&&golhaUrl(t.url)).map(t=>({info:t.info,url:golhaUrl(t.url)}))}));
      const old=await readList();
      if(poems.length&&(!old||old.at<list.at))await writeList({at:Number(list.at)||0,poems});
    }
    for(const t of Array.isArray(data?.texts)?data.texts:[])
      if(typeof t?.path==="string"&&Array.isArray(t.verses))await run("t","readwrite",s=>s.put({path:t.path,title:String(t.title||""),verses:t.verses.map(String)})).catch(()=>{});
  }
  window.atlasGolha={dump,merge};
  // دستگاه و آواز از متن داخل پرانتز مشخصات اجرا خوانده می‌شود
  const SYSTEMS=[["شور",["ابوعطا","بیات ترک","افشاری","دشتی"]],["ماهور",[]],["سه‌گاه",[]],["چهارگاه",[]],["همایون",["بیات اصفهان"]],["نوا",[]],["راست‌پنجگاه",[]]];
  const tight=s=>norm(s).replace(/ /g,"");
  const ALIAS={"بیاتترک":["بیاتترک","بیاتزند"],"بیاتاصفهان":["اصفهان"],"راستپنجگاه":["راستپنجگاه","راست"]};
  const modes=info=>{
    const found=new Set(),inside=[...info.matchAll(/\(([^()]*)\)/g)].map(m=>tight(m[1])).join("|");
    for(const[system,subs]of SYSTEMS)for(const name of[system,...subs]){
      const k=tight(name);
      // «سه‌گاه» و «چهارگاه» و «راست‌پنجگاه» با هم اشتباه نمی‌شوند؛ «نوا» فقط نام کامل است
      const hit=name==="نوا"?/(^|\||و|،)(دستگاه)?نوا($|\||و|،)/.test(inside):(ALIAS[k]||[k]).some(a=>inside.includes(a));
      if(hit){found.add(name);found.add(system)}
    }
    return found;
  };
  const END="(?=\\s*(?:سراینده|مطلع|نوازندگان|خواننده|گوینده|آهنگساز|ترانه|تنظیم|رهبر)|$)";
  const fields=(info,label)=>[...info.matchAll(new RegExp(label+"\\s*:\\s*(.*?)"+END,"g"))].map(m=>m[1].trim()).filter(Boolean);
  const singers=info=>fields(info,"خواننده(?: آواز| ترانه)?");
  const poemPath=u=>{try{return new URL(u,"https://ganjoor.net").pathname.replace(/\/+$/,"")}catch{return""}};
  const plain=s=>norm(s).replace(/[^\u0621-\u06D3]/g,"").replace(/[ءٔ]/g,"");
  if(typeof document==="undefined"){globalThis.parseGolha=parse;globalThis.golhaInfo={modes,singers,poemPath};return}

  const fa=n=>n.toLocaleString("fa-IR");
  const el=(tag,cls,text,click)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;if(click)e.onclick=click;return e};
  const poet=p=>p.title.split(" » ")[0];

  // زمان آغاز و پایان اجرا، اگر در مشخصات قطعه آمده باشد
  const times=info=>info.match(/([0-9۰-۹]{1,2}(?::[0-9۰-۹]{2}){1,2})\s*[-–]\s*([0-9۰-۹]{1,2}(?::[0-9۰-۹]{2}){1,2})/);
  const when=info=>{const m=times(info);return m?"از "+m[1]+" تا "+m[2]:""};
  // قاب سایت بیرونی: بزرگ‌نمایی و جابه‌جایی. محتوای سایت دیگر قابل تغییر نیست،
  // پس کاربر یک بار قاب را روی بخش صدا تنظیم می‌کند و برای همان سایت به خاطر می‌ماند.
  function zoomFrame(url,title){
    const wrap=el("div","gm-zoom"),stage=el("div","gm-stage"),frame=el("iframe"),shield=el("div","gm-shield"),bar=el("div","gm-zbar");
    frame.src=url;frame.title=title;frame.allow="autoplay";
    frame.setAttribute("sandbox","allow-scripts allow-same-origin allow-forms");
    const key="atlas_frame_"+new URL(url).hostname;
    let v={s:1,x:0,y:0};
    try{const old=JSON.parse(localStorage.getItem(key));if(old&&[old.s,old.x,old.y].every(Number.isFinite))v=old}catch{}
    const keep=()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};
    const apply=()=>{
      const W=stage.clientWidth,H=stage.clientHeight;if(!W)return;
      v.s=Math.min(4,Math.max(.4,v.s));
      const w=W/Math.min(1,v.s),h=Math.max(1600,H/v.s);
      v.x=Math.min(0,Math.max(W-w*v.s,v.x));v.y=Math.min(0,Math.max(H-h*v.s,v.y));
      frame.style.width=w+"px";frame.style.height=h+"px";
      frame.style.transform="translate("+v.x+"px,"+v.y+"px) scale("+v.s+")";
    };
    // بزرگ‌نمایی حول نقطهٔ (cx,cy)
    const zoom=(f,cx=stage.clientWidth/2,cy=stage.clientHeight/2)=>{
      const s=Math.min(4,Math.max(.4,v.s*f)),k=s/v.s;v={s,x:cx-(cx-v.x)*k,y:cy-(cy-v.y)*k};apply();
    };
    const points=new Map();
    const middle=()=>{const p=[...points.values()],r=stage.getBoundingClientRect(),a=p[0],b=p[1]||p[0];return{x:(a.x+b.x)/2-r.left,y:(a.y+b.y)/2-r.top,d:Math.hypot(a.x-b.x,a.y-b.y)}};
    shield.onpointerdown=e=>{shield.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY})};
    shield.onpointermove=e=>{
      if(!points.has(e.pointerId))return;
      const a=middle();points.set(e.pointerId,{x:e.clientX,y:e.clientY});const b=middle();
      v.x+=b.x-a.x;v.y+=b.y-a.y;
      if(a.d&&b.d)zoom(b.d/a.d,b.x,b.y);else apply();
    };
    shield.onpointerup=shield.onpointercancel=e=>{points.delete(e.pointerId);keep()};
    shield.hidden=true;
    const mode=el("button","","✋ تنظیم قاب",()=>{shield.hidden=!shield.hidden;mode.textContent=shield.hidden?"✋ تنظیم قاب":"✓ تمام شد";wrap.classList.toggle("moving",!shield.hidden)});
    const btn=(text,label,fn)=>{const b=el("button","",text,()=>{fn();keep()});b.setAttribute("aria-label",label);return b};
    bar.append(mode,btn("＋","بزرگ‌تر",()=>zoom(1.2)),btn("－","کوچک‌تر",()=>zoom(1/1.2)),btn("↺","اندازهٔ اول",()=>{v={s:1,x:0,y:0};apply()}));
    stage.append(frame,shield);wrap.append(stage,bar);
    new ResizeObserver(apply).observe(stage);
    return wrap;
  }
  // صفحهٔ خود برنامه با پخش‌کنندهٔ سایت گل‌ها، داخل اپ
  function view(url,current,poems){
    document.querySelector(".gm-view")?.remove();
    const box=el("div","atlas-favs gm gm-view"),head=el("header"),frame=zoomFrame(url,"صفحهٔ برنامه در سایت گل‌ها"),out=el("a","","اگر صفحه یا صدا نیامد، اینجا بزنید");
    head.append(el("h2","","پخش برنامهٔ گل‌ها"),el("button","","بازگشت",()=>box.remove()));
    out.href=url;out.target="_blank";out.rel="noopener noreferrer";
    const at=when(current.info),parts=el("details","gm-card");
    const all=poems.flatMap(p=>p.tracks.filter(t=>t.url===url).map(t=>({p,t}))).sort((a,b)=>(times(a.t.info)?.[1]||"").localeCompare(times(b.t.info)?.[1]||"","fa",{numeric:true}));
    const block=(p,label,isOpen)=>{
      const d=el("details","gm-part"),text=el("div","gm-poem");
      d.append(el("summary","",label),text);d.ontoggle=()=>{if(d.open)fill(p,text)};d.open=isOpen;return d;
    };
    const mine=poems.find(p=>p.tracks.some(t=>t.info===current.info&&t.url===url))||all.find(x=>x.t.info===current.info)?.p;
    parts.append(el("summary","","بخش‌های ثبت‌شدهٔ این برنامه ("+fa(all.length)+")"));
    for(const{p,t}of all)parts.append(block(p,(when(t.info)||t.info)+" · "+p.title,false));
    box.append(head,el("p","gm-now",at?"این شعر: "+at+" — نوار پخش را به همین زمان ببرید.":current.info),frame,el("small","","برای بزرگ و کوچک کردن با دو انگشت، «تنظیم قاب» را بزنید."),out);
    if(mine){const now=block(mine,"📜 "+mine.title,true);now.classList.add("gm-card");box.append(now)}
    box.append(parts);upButton(box);
    // ابتدای body تا دکمهٔ بازگشت گوشی اول همین پنجره را ببندد
    document.body.prepend(box);
  }

  // ثبت در مخزن شخصی با همان پنجرهٔ ثبت سایت (باید بالای این صفحه دیده شود)
  function save(p,text,bucket){
    for(const[id,z]of[["addModal",10002],["aiModal",10003],["toast",10004]]){const m=document.getElementById(id);if(m)m.style.zIndex=z}
    const parts=p.title.split(" » ");
    window.openModal({id:"",bucket,kind:"شعر",source:parts[0],edition:parts.slice(1).join(" » "),text,traits:[]});
  }
  // متن شعر به همراه ابزارها؛ با زدن روی هر مصرع، ابزارها فقط روی مصرع‌های انتخاب‌شده کار می‌کنند
  async function fill(p,box){
    if(box.dataset.state)return;box.dataset.state="loading";
    box.textContent="در حال دریافت متن…";
    try{
      const lines=await verses(p);
      box.textContent="";
      const picked=new Set();
      const d={title:p.title,get text(){return lines.filter((v,i)=>!picked.size||picked.has(i)).join("\n")}};
      const tools=window.atlasFav?.tools(d,add=>{
        add("➕ گزیده‌ها",()=>save(p,d.text,"excerpts"));
        add("➕ شعر کامل",()=>save(p,lines.join("\n"),"full"));
      });
      box.append(el("small","","برای انتخاب، روی مصرع‌ها بزنید."));
      lines.forEach((v,i)=>{const line=el("div","gm-line",v,()=>{picked.has(i)?picked.delete(i):picked.add(i);line.classList.toggle("on",picked.has(i))});box.append(line)});
      if(tools){tools.classList.add("gm-tools");box.append(tools)}
      box.dataset.state="done";
    }catch{
      delete box.dataset.state;box.textContent="متن این شعر هنوز ذخیره نشده و دریافتش ممکن نشد. ";
      box.append(el("button","","تلاش دوباره",()=>fill(p,box)));
    }
  }
  function poemText(p,box){
    if(box.dataset.state)box.hidden=!box.hidden;else{box.hidden=false;fill(p,box)}
  }
  function upButton(box){
    const up=el("button","gm-up","↑",()=>box.scrollTo({top:0,behavior:"smooth"}));
    up.setAttribute("aria-label","بازگشت به بالا");up.hidden=true;
    box.onscroll=()=>{up.hidden=box.scrollTop<400};
    box.append(up);
  }

  function card(p,poems){
    const c=el("div","gm-card"),text=el("div","gm-poem"),show=el("button","","متن شعر");
    show.onclick=()=>poemText(p,text);
    c.append(el("strong","",p.title));
    for(const t of p.tracks){
      const row=el("div","gm-track");
      row.append(el("span","",t.info),el("button","gm-play","▶ گوش دادن",()=>view(t.url,t,poems)));c.append(row);
    }
    c.append(show,text);return c;
  }
  function open(only){
    // کلاس atlas-favs تا دکمهٔ بازگشت گوشی همین پنجره را ببندد (offline.js)
    const box=el("div","atlas-favs gm"),head=el("header"),find=el("input"),msg=el("p","","در حال دریافت فهرست از گنجور…"),main=el("div"),keep=el("button"),note=el("p");
    head.append(el("h2","","🎵 شعر و موسیقی"),el("button","","بستن",()=>box.remove()));
    find.type="search";find.placeholder="واژه، مصرع، خواننده، شاعر یا برنامه (چند مورد با «،»)";find.hidden=true;
    const panel=el("div"),tabs=el("div");
    box.append(head,el("small","","شعرهای خوانده‌شده در برنامهٔ گل‌ها که در گنجور ثبت شده‌اند (فهرست کامل نیست). صدا در سایت گل‌ها پخش می‌شود."),find,panel,tabs,msg,keep,note,main);
    upButton(box);document.body.append(box);
    let poems=[],shown=[],timer,auto,job=0,running=false;
    keep.hidden=true;navigator.storage?.persist?.();
    // متن‌ها یکی‌یکی دریافت و ذخیره می‌شوند؛ «ادامه» فقط ذخیره‌نشده‌ها را می‌گیرد
    const remaining=async items=>{const have=await savedPaths(),none=await emptyPaths();return items.filter(p=>!have.has(p.path)&&!none.has(p.path))};
    async function refresh(){
      const mine=job,items=shown,todo=await remaining(items);
      if(mine!==job||running)return;
      keep.hidden=!items.length;keep.disabled=!todo.length;
      keep.textContent=!todo.length?"✓ متن این شعرها ذخیره شده است":todo.length<items.length?"▶ ادامهٔ ذخیره ("+fa(todo.length)+" شعر مانده)":"💾 ذخیرهٔ متن این شعرها برای بدون اینترنت";
    }
    function halt(){job++;running=false;note.textContent=""}
    async function store(){
      const mine=++job;running=true;keep.disabled=false;keep.textContent="⏸ توقف";
      const todo=await remaining(shown);
      let done=0,bad=0,row=0;
      for(const p of todo){
        if(mine!==job||!box.isConnected)return;
        note.textContent="در حال ذخیرهٔ متن: "+fa(done+bad+1)+" از "+fa(todo.length);
        try{remember(p.path,await verses(p));done++;row=0}catch{bad++;if(++row>=3)break}
      }
      if(mine!==job)return;
      running=false;note.textContent=bad?fa(bad)+" شعر دریافت نشد.":"";refresh();
    }
    keep.onclick=async()=>{
      clearTimeout(auto);
      if(running){halt();refresh();return}
      const n=(await remaining(shown)).length;
      if(n>200&&!confirm("متن "+fa(n)+" شعر دریافت شود؟ ممکن است چند دقیقه طول بکشد."))return;
      store();
    };
    // دسته‌بندی شعرهای یک شاعر (غزلیات، رباعیات، …) و نمایش صفحه‌به‌صفحه
    const kindOf=p=>p.title.split(" » ").slice(1,-1).join(" » ")||"سایر";
    let size="20";
    try{size=localStorage.getItem("atlas_music_size")||size}catch{}
    const list=(into,items)=>{
      const bar=el("div","gm-chips"),body=el("div");let from=0;
      const paint=()=>{
        bar.textContent="";body.textContent="";bar.append(el("small","","نمایش:"));
        for(const n of["10","20","50","all"])bar.append(el("button",n===size?"on":"",n==="all"?"همه":fa(+n),()=>{size=n;from=0;try{localStorage.setItem("atlas_music_size",n)}catch{}paint()}));
        const step=size==="all"?items.length:+size;
        for(const p of items.slice(from,from+step))body.append(card(p,poems));
        const nav=el("div","gm-chips");
        const go=to=>()=>{from=to;paint();bar.scrollIntoView({block:"nearest"})};
        if(from>0)nav.append(el("button","","→ قبلی",go(Math.max(0,from-step))));
        if(items.length>step)nav.append(el("small","",fa(from+1)+" تا "+fa(Math.min(items.length,from+step))+" از "+fa(items.length)));
        if(from+step<items.length)nav.append(el("button","","بعدی ←",go(from+step)));
        body.append(nav);
      };
      paint();into.append(bar,body);
    };
    const kinds=(into,items)=>{
      const groups=new Map();
      for(const p of items){const k=kindOf(p);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p)}
      const chips=el("div","gm-chips"),body=el("div");
      const show=(name,set,b)=>{for(const x of chips.children)x.classList.toggle("on",x===b);body.textContent="";list(body,set)};
      const chip=(name,set)=>{const b=el("button","",name+" ("+fa(set.length)+")",()=>show(name,set,b));chips.append(b);return[name,set,b]};
      const sorted=[...groups].sort((a,b)=>b[1].length-a[1].length);
      const first=sorted.map(([k,set])=>chip(k,set))[0];
      if(sorted.length>1)chip("همه",items);
      into.append(chips,body);show(...first);
    };
    // ابزارهای جست‌وجو: مضمون، شاعر، خواننده، دستگاه و آواز
    const picks={theme:new Set(),poet:new Set(),singer:new Set()};
    const THEMES=["عشق","یار","فراق","وصال","می","ساقی","بهار","گل","بلبل","شب","سحر","صبر","امید","غم","حیرت","وفا","دل","جان"];
    const LABEL={theme:"✨ مضمون‌ها",poet:"🪶 شاعر",singer:"🎤 خواننده"};
    let system="",sub="",openPick="",pickTerm="",all="or",texts=new Map(),focus=only;
    const active=()=>focus||system||norm(find.value)||Object.values(picks).some(x=>x.size);
    const clear=()=>{focus=null;system=sub=openPick=pickTerm="";find.value="";for(const x of Object.values(picks))x.clear()};
    const options=kind=>{
      if(kind==="theme")return THEMES.map(t=>[t,0]);
      const n=new Map();
      for(const p of poems)for(const name of kind==="poet"?[poet(p)]:new Set(p.tracks.flatMap(t=>t.singers)))n.set(name,(n.get(name)||0)+1);
      return[...n].sort((a,b)=>b[1]-a[1]);
    };
    const tools=()=>{
      panel.textContent="";
      const bar=el("div","gm-chips");
      for(const kind of["theme","poet","singer"])bar.append(el("button",openPick===kind?"on":"",LABEL[kind],()=>{openPick=openPick===kind?"":kind;pickTerm="";tools()}));
      bar.append(el("button","","🎲 تصادفی",()=>{
        if(!poems.length)return;clear();focus=new Set([poems[Math.random()*poems.length|0].path]);tools();draw();
      }));
      panel.append(bar);
      if(openPick){
        const kind=openPick,box=el("div","gm-card"),search=el("input"),chips=el("div","gm-chips gm-scroll");
        search.type="search";search.placeholder="جست‌وجوی سریع…";search.value=pickTerm;
        const fill=()=>{
          chips.textContent="";pickTerm=search.value;const q=norm(pickTerm);
          for(const[name,n]of options(kind).filter(([name])=>norm(name).includes(q)).slice(0,80))
            chips.append(el("button",picks[kind].has(name)?"on":"",name+(n?" ("+fa(n)+")":""),()=>{picks[kind].has(name)?picks[kind].delete(name):picks[kind].add(name);focus=null;tools();draw()}));
        };
        search.oninput=fill;box.append(search,chips);
        if(kind==="theme")box.append(el("small","","مضمون و متنِ مصرع در شعرهایی پیدا می‌شود که متنشان ذخیره شده؛ برای پوشش کامل، «ذخیرهٔ متن» را بزنید."));
        fill();panel.append(box);
      }
      const chosen=el("div","gm-chips");
      for(const[kind,set]of Object.entries(picks))for(const name of set)chosen.append(el("button","on",name+" ✕",()=>{set.delete(name);tools();draw()}));
      if(picks.theme.size>1)chosen.append(el("button","",all==="and"?"ترکیب: و":"ترکیب: یا",()=>{all=all==="and"?"or":"and";tools();draw()}));
      if(active())chosen.append(el("button","","پاک کردن همه",()=>{clear();tools();draw()}));
      panel.append(chosen);
    };
    const draw=()=>{
      main.textContent="";halt();clearTimeout(auto);tabs.textContent="";
      const terms=find.value.split(/[،,]+/).map(plain).filter(Boolean);
      // همه‌چیز به‌جز دستگاه
      const base=[];
      for(const p of poems){
        if(focus&&!focus.has(p.path))continue;
        if(picks.poet.size&&!picks.poet.has(poet(p)))continue;
        const body=texts.get(p.path)||{plain:"",words:""};
        if(picks.theme.size){
          const has=t=>body.words.includes(" "+t)||p.words.includes(" "+t);
          if(![...picks.theme][all==="and"?"every":"some"](has))continue;
        }
        const tracks=p.tracks.filter(t=>(!picks.singer.size||t.singers.some(n=>picks.singer.has(n)))&&terms.every(w=>t.plain.includes(w)||body.plain.includes(w)));
        if(tracks.length)base.push({...p,tracks});
      }
      const only=(set,name)=>set.map(p=>({...p,tracks:p.tracks.filter(t=>t.modes.has(name))})).filter(p=>p.tracks.length);
      const tab=(row,label,n,on,fn)=>row.append(el("button",on?"on":"",label+" ("+fa(n)+")",()=>{fn();tools();draw()}));
      const row=el("div","gm-tabs");
      tab(row,"همهٔ دستگاه‌ها",base.length,!system,()=>{system=sub=""});
      for(const[name]of SYSTEMS)tab(row,name,only(base,name).length,system===name,()=>{system=name;sub=""});
      tabs.append(row);
      let found=system?only(base,system):base;
      const subs=SYSTEMS.find(x=>x[0]===system)?.[1]||[];
      if(subs.length){
        const second=el("div","gm-tabs");
        tab(second,"همهٔ "+system,found.length,!sub,()=>{sub=""});
        for(const name of subs)tab(second,"آواز "+name,only(base,name).length,sub===name,()=>{sub=name});
        tabs.append(second);
        if(sub)found=only(base,sub);
      }
      shown=found;keep.hidden=!found.length;refresh();
      if(active()){
        msg.textContent=fa(found.length)+" شعر پیدا شد";if(found.length)poetTabs(found);
        if(terms.length&&found.length&&found.length<=100)auto=setTimeout(()=>{if(!running)store()},1500);
        return;
      }
      const groups=new Map();
      for(const p of poems){if(!groups.has(poet(p)))groups.set(poet(p),[]);groups.get(poet(p)).push(p)}
      msg.textContent=fa(poems.length)+" شعر از "+fa(groups.size)+" شاعر";
      for(const[name,items]of[...groups].sort((a,b)=>b[1].length-a[1].length)){
        const d=el("details","gm-card");d.append(el("summary","",name+" ("+fa(items.length)+")"));
        d.ontoggle=()=>{if(d.open&&d.childNodes.length===1)kinds(d,items)};
        main.append(d);
      }
    };
    // نتایج به تفکیک شاعر، در زبانه‌ها
    const poetTabs=items=>{
      const groups=new Map();
      for(const p of items){if(!groups.has(poet(p)))groups.set(poet(p),[]);groups.get(poet(p)).push(p)}
      if(groups.size<2){list(main,items);return}
      const row=el("div","gm-tabs"),body=el("div");
      const add=(label,set)=>{const b=el("button","",label+" ("+fa(set.length)+")",()=>{for(const x of row.children)x.classList.toggle("on",x===b);body.textContent="";list(body,set)});row.append(b)};
      add("همه",items);for(const[name,set]of[...groups].sort((a,b)=>b[1].length-a[1].length))add(name,set);
      main.append(row,body);row.firstChild.click();
    };
    const remember=(path,lines)=>{const t=lines.join(" ");texts.set(path,{plain:plain(t),words:" "+norm(t)})};
    find.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{focus=null;tools();draw()},300)};
    const start=()=>fetchList().then(all=>{
      return run("t","readonly",s=>s.getAll()).catch(()=>[]).then(saved=>{
        for(const t of saved)remember(t.path,t.verses);
        poems=all.map(p=>({...p,words:" "+norm(p.title+" "+p.tracks.map(t=>t.info).join(" ")),tracks:p.tracks.map(t=>({...t,plain:plain(p.title+" "+t.info),modes:modes(t.info),singers:singers(t.info)}))}));
        find.hidden=false;tools();draw();
      });
    }).catch(()=>{msg.textContent="فهرست دریافت نشد. اتصال اینترنت را بررسی کنید. ";msg.append(el("button","","تلاش دوباره",()=>{msg.textContent="در حال دریافت…";start()}))});
    start();
  }
  // دکمهٔ «اجرای آوازی» زیر نتایج جست‌وجو و شعرهای مخزن
  let index;
  const buildIndex=()=>index||=fetchList().then(all=>{
    const paths=new Set(all.map(p=>poemPath(p.path))),openings=[];
    for(const p of all)for(const t of p.tracks)for(const m of fields(t.info,"مطلع شعر(?: آواز| ترانه)?")){const k=plain(m);if(k.length>=14)openings.push([k,p.path])}
    return{all,paths,openings};
  }).catch(e=>{index=null;throw e});
  const matches=(ix,entry)=>{
    const path=entry.url?poemPath(entry.url):"";
    if(path&&ix.paths.has(path))return ix.all.filter(p=>poemPath(p.path)===path).map(p=>p.path);
    if(path)return[];
    // شعرهای مخزن که نشانی گنجور ندارند: با مطلع شعر آواز
    const body=plain(entry.fullText||entry.text||"");
    return[...new Set(ix.openings.filter(([k])=>body.includes(k)).map(x=>x[1]))];
  };
  async function link(grid){
    const cards=[...grid.querySelectorAll("article")].filter(a=>!a.dataset.music);
    if(!cards.length)return;
    for(const a of cards)a.dataset.music="1";
    let ix;try{ix=await buildIndex()}catch{for(const a of cards)delete a.dataset.music;return}
    for(const a of cards){
      const entry=window.atlasEntry?.(a.querySelector("[data-fav]")?.dataset.fav);
      if(!entry)continue;
      const paths=matches(ix,entry);
      if(paths.length)a.append(el("button","gm-link","🎵 اجرای آوازی این شعر را بشنوید",()=>open(new Set(paths))));
    }
  }
  addEventListener("DOMContentLoaded",()=>{
    const grid=document.getElementById("entriesGrid");
    if(grid){new MutationObserver(()=>link(grid)).observe(grid,{childList:true});link(grid)}
    document.head.append(el("style","",`.gm-link{width:100%;border:1.5px solid var(--gold);font-weight:700}.gm .gm-tabs{display:flex;gap:4px;overflow-x:auto;margin:8px 0 0;padding-bottom:2px;border-bottom:2px solid #2c4a3e}
.gm .gm-tabs button{flex:0 0 auto;border-radius:12px 12px 0 0;font-size:.82rem;padding:6px 12px;border-bottom:3px solid var(--border)}.gm .gm-tabs button.on{background:#2c4a3e!important;color:#fff!important;border-bottom-color:var(--gold)}
.gm .gm-scroll{max-height:30vh;overflow-y:auto}
.gm .gm-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}.gm .gm-chips button{font-size:.8rem;padding:3px 10px;border-radius:16px}.gm .gm-chips button.on{background:#2c4a3e!important;color:#fff!important}
.gm .gm-tools{gap:4px!important}.gm .gm-tools button{font-size:.72rem!important;padding:3px 9px!important;min-height:0}
.gm-zoom{position:sticky;top:0;z-index:1;background:var(--bg)}.gm-stage{position:relative;height:45vh;overflow:hidden;direction:ltr;border:1px solid var(--border);border-radius:12px;background:#fff}
.gm-zoom.moving .gm-stage{border:2px solid var(--gold)}.gm-stage iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0;background:#fff}.gm-shield{position:absolute;inset:0;touch-action:none;cursor:move}
.gm-zbar{display:flex;gap:6px;justify-content:center;padding:4px 0}.gm-zbar button{font-size:.8rem;padding:3px 12px}
.gm{position:fixed;inset:0;z-index:9998;overflow:auto;direction:rtl;padding:14px;background:var(--bg);color:var(--text)}
.gm header{display:flex;justify-content:space-between;align-items:center}.gm h2{margin:0;font-size:1.2rem}.gm input{margin-top:8px;border:2px solid var(--gold)}.gm [hidden]{display:none}
.gm-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px;margin:8px 0}.gm summary{font-weight:700;cursor:pointer}
.gm-track{display:flex;justify-content:space-between;align-items:center;gap:8px;border-top:1px dashed var(--border);padding:8px 0;font-size:.82rem}
.gm .gm-play{flex-shrink:0;background:#2c4a3e;color:#fff;border-radius:18px;padding:4px 12px}
.gm .gm-up{position:fixed;bottom:20px;right:16px;width:46px;height:46px;border-radius:50%;padding:0;font-size:22px;background:#2c4a3e;color:#fff;border:1px solid var(--gold)}
.gm-view{z-index:9999;display:flex;flex-direction:column;gap:6px}.gm-now{margin:0;font-weight:700}
.gm-part{border-top:1px dashed var(--border);padding:6px 0}.gm-line{cursor:pointer;border-radius:8px}.gm-line.on{background:var(--accent-soft);font-weight:700}
.gm-poem{text-align:center;font-family:'Noto Naskh Arabic',serif;line-height:2.2}`));
    const b=el("button","","🎵 شعر و موسیقی",()=>open());b.type="button";b.style.fontWeight="700";
    (document.querySelector(".hero-toolbar-right")||document.body).append(b);
  });
})();
