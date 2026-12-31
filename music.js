// بخش «شعر و موسیقی»: شعرهای خوانده‌شده در برنامهٔ گل‌ها (داده از نمایهٔ موسیقی گنجور)
(()=>{
  const API="https://api.ganjoor.net/api/ganjoor",STORE="atlas-golha",KEY="golha.json",WEEK=6048e5;
  const norm=s=>String(s).replace(/[\u064B-\u065F\u0670\u0654]/g,"").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u200c\s]+/g," ").trim();
  const clean=s=>String(s).replace(/\s+/g," ").trim();
  // هر آرشیو تازه با یک سطر در این فهرست، دستهٔ خودش را پیدا می‌کند
  const ARCHIVES=[["golha","گل‌ها",/(^|\.)golha\.co\.uk$/],["beeptunes","بیپ‌تونز",/(^|\.)beeptunes\.com$/],["khosousi","اجراهای خصوصی",/(^|\.)khosousi\.com$/],["spotify","اسپاتیفای",/^open\.spotify\.com$/],["youtube","یوتیوب",/(^|\.)(youtube\.com|youtu\.be)$/],["soundcloud","ساندکلاد",/(^|\.)soundcloud\.com$/],["apple","اپل موزیک",/^(music|itunes)\.apple\.com$/],["other","سایر",/(^|\.)(radiojavan\.com|iheart\.com)$|^music\.amazon\./]];
  const archiveOf=u=>{try{const h=new URL(u).hostname;return ARCHIVES.find(a=>a[2].test(h))?.[0]||""}catch{return""}};
  const safeUrl=u=>{u=String(u).trim().replace(/^http:/i,"https:");return/^https:\/\//i.test(u)&&archiveOf(u)?u:""};
  function parse(html){
    const poems=new Map();
    for(const li of new DOMParser().parseFromString(html,"text/html").querySelectorAll("li")){
      const links=li.querySelectorAll("a"),first=links[0],last=links[links.length-1];
      if(links.length<2)continue;
      const text=clean(li.textContent),title=clean(first.textContent),rest=clean(text.slice(title.length)),url=safeUrl(last.getAttribute("href")||"");
      if(!url||!rest.startsWith("در "))continue;
      const path=first.getAttribute("href"),info=clean(rest.replace(/^در\s+(گلها\s*»)?/,""));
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
  async function fetchList(force){
    const old=await readList();
    if(!force&&old&&old.v===2&&Date.now()-old.at<WEEK)return old.poems;
    try{
      const r=await fetch(API+"/page?url="+encodeURIComponent("/mundex/bypoet"));
      if(!r.ok)throw Error("HTTP "+r.status);
      const poems=parse((await r.json()).htmlText||"");
      if(!poems.length)throw Error("فهرستی پیدا نشد");
      const all=new Map((old?.poems||[]).map(p=>[p.path,p]));
      for(const p of poems){const had=all.get(p.path);all.set(p.path,had?{...p,tracks:[...new Map([...had.tracks,...p.tracks].map(t=>[t.url+t.info,t])).values()]}:p)}
      const merged=[...all.values()];
      await writeList({at:Date.now(),v:2,poems:merged});
      return merged;
    }catch(e){if(old&&!force)return old.poems;throw e}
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
  async function dump(full){
    const list=await readList(),texts=await run("t","readonly",s=>s.getAll()).catch(()=>[]);
    const downloads=[];
    if(full)for(const k of (await run("kv","readonly",s=>s.getAllKeys())).filter(k=>String(k).startsWith("dl:"))){const{blob,...v}=await kvGet(k);downloads.push({k,v,audio:blob?await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(blob)}):null})}
    return{downloads,list,texts,recits:await run("kv","readonly",s=>s.get("recits")).catch(()=>undefined)};
  }
  async function merge(data){
    for(const{k,v,audio}of data?.downloads||[])if(String(k).startsWith("dl:")&&!(await kvGet(k)))await run("kv","readwrite",s0=>s0.put(audio?{...v,blob:null}:v,k)).then(async()=>{if(audio){const blob=await(await fetch(audio)).blob();await run("kv","readwrite",s0=>s0.put({...v,blob},k))}});
    const list=data?.list;
    if(Array.isArray(list?.poems)){
      const poems=list.poems.filter(p=>typeof p?.path==="string"&&typeof p.title==="string"&&Array.isArray(p.tracks))
        .map(p=>({path:p.path,title:p.title,tracks:p.tracks.filter(t=>typeof t?.info==="string"&&safeUrl(t.url||"")).map(t=>({info:t.info,url:safeUrl(t.url)}))}));
      const old=await readList();
      if(poems.length){const all=new Map((old?.poems||[]).map(p=>[p.path,p]));for(const p of poems){const had=all.get(p.path);all.set(p.path,had?{...had,tracks:[...new Map([...p.tracks,...had.tracks].map(t=>[t.url+t.info,t])).values()]}:p)}await writeList({at:Math.max(old?.at||0,Number(list.at)||0),v:old?.v||list.v,poems:[...all.values()]})}
    }
    if(Array.isArray(data?.recits?.items)){const old=await run("kv","readonly",s=>s.get("recits")).catch(()=>undefined);const all=new Map([...data.recits.items,...(old?.items||[])].map(x=>[x.id,x]));await run("kv","readwrite",s=>s.put({...(old||data.recits),items:[...all.values()]},"recits")).catch(()=>{})}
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
  // بیرون از گل‌ها مشخصات آزاد است (خواننده » آلبوم » قطعه)؛ واژه‌های دوپهلو فقط با پیشوند پذیرفته می‌شوند
  const freeModes=info=>{
    const text=norm(info.split("»").slice(1).join(" » ")),found=new Set(),before="(^|[^\\u0621-\\u06D3])",after="($|[^\\u0621-\\u06D3])";
    const has=(word,strict)=>new RegExp(before+(strict?"(?:(?:دستگاه|آواز|مایه|ضربی)\\s+|\\(\\s*)":"")+word+after).test(text);
    for(const[system,subs]of SYSTEMS)for(const name of[system,...subs]){
      const word=norm(name).replace(/ /g," ?");
      if(has(word,["شور","نوا","همایون"].includes(name))||(name==="بیات اصفهان"&&has("اصفهان",true))){found.add(name);found.add(system)}
    }
    return found;
  };
  const END="(?=\\s*(?:سراینده|مطلع|نوازندگان|خواننده|گوینده|آهنگساز|ترانه|تنظیم|رهبر)|$)";
  const fields=(info,label)=>[...info.matchAll(new RegExp(label+"\\s*:\\s*(.*?)"+END,"g"))].map(m=>m[1].trim()).filter(Boolean);
  const singers=info=>fields(info,"خواننده(?: آواز| ترانه)?");
  const poemPath=u=>{try{return new URL(u,"https://ganjoor.net").pathname.replace(/\/+$/,"")}catch{return""}};
  const plain=s=>norm(s).replace(/[^\u0621-\u06D3]/g,"").replace(/[ءٔ]/g,"");
  if(typeof document==="undefined"){globalThis.parseGolha=parse;globalThis.golhaInfo={modes,freeModes,singers,poemPath,archiveOf};return}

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
  // پخش‌کننده جدا از پنجره‌ها می‌ماند: «کوچک کن» صدا را قطع نمی‌کند (قاب نباید جابه‌جا یا حذف شود)
  function player(title){
    document.querySelector(".gm-view")?.remove();
    document.body.classList.add("has-player");
    const box=el("div","gm gm-view"),head=el("header"),mini=el("div","gm-mini"),label=el("span","",title),actions=el("div","gm-actions");
    const stop=()=>{box.remove();document.body.classList.remove("has-player","has-mini")};
    const size=min=>{if(min)box.scrollTop=box.scrollLeft=0;box.classList.toggle("min",min);document.body.classList.toggle("has-mini",min)};
    actions.append(el("button","gm-minimize","▾ کوچک کن",()=>size(true)),el("button","","✕ توقف",stop));
    head.append(el("h2","","در حال پخش"),actions);
    mini.append(el("button","","▲ باز کن",()=>size(false)),label,el("button","","✕",stop));
    mini.lastChild.setAttribute("aria-label","توقف پخش");
    box.append(mini,head);
    size(false);
    // ابتدای body تا پنجره‌های ثبت و اشتراک روی آن دیده شوند
    document.body.prepend(box);
    return box;
  }
  // نشانی قاب آمادهٔ پخش برای سایت‌هایی که آن را دارند
  function embedUrl(url){
    const u=new URL(url),arch=archiveOf(url);
    if(arch==="spotify"){const m=u.pathname.match(/\/(track|album|episode|playlist)\/(\w+)/);return m?"https://open.spotify.com/embed/"+m[1]+"/"+m[2]:""}
    if(arch==="youtube"){const id=u.searchParams.get("v")||(u.hostname==="youtu.be"?u.pathname.slice(1):"");return/^[\w-]{6,}$/.test(id)?"https://www.youtube.com/embed/"+id:""}
    if(arch==="soundcloud")return"https://w.soundcloud.com/player/?url="+encodeURIComponent(url);
    if(arch==="apple")return"https://embed.music.apple.com"+u.pathname+u.search;
    return"";
  }
  // اجراهای خصوصی: ویدیوی متناظر از فهرست کانال یوتیوب (khosousi.json) پخش می‌شود
  async function khosousiPlayer(url,info,holder){
    let list;
    try{list=await(await fetch("khosousi.json")).json()}catch{holder.textContent="فهرست کانال هنوز ساخته نشده است (khosousi.yml را در گیت‌هاب اجرا کنید).";return}
    const words=s=>new Set(norm(s).replace(/[^\u0621-\u06D3]+/g," ").split(" ").filter(w=>w.length>1));
    const sets=list.map(v=>words(v[1])),df=new Map();
    for(const set of sets)for(const w of set)df.set(w,(df.get(w)||0)+1);
    const want=words(info);
    // واژه‌های کمیاب (مثل نام اثر) امتیاز بیشتری دارند
    const best=list.map((v,i)=>[v,[...sets[i]].reduce((n,w)=>n+(want.has(w)?Math.log(1+list.length/df.get(w)):0),0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]);
    const key="atlas_kh_"+url,stage=el("div"),find=el("input"),found=el("div");
    const play=([id,title])=>{const f=el("iframe","gm-embed");f.src="https://www.youtube.com/embed/"+id;f.title=title;f.allow="autoplay; encrypted-media; fullscreen";stage.textContent="";stage.append(el("small","",title),f)};
    const pick=v=>el("button","gm-item",v[1],()=>{try{localStorage.setItem(key,v[0])}catch{}play(v)});
    let saved;try{saved=list.find(v=>v[0]===localStorage.getItem(key))}catch{}
    const first=saved||best[0];
    if(first)play(first);
    find.type="search";find.placeholder="ویدیو درست نیست؟ نام اثر را جست‌وجو کنید";find.style.width="100%";
    const draw=()=>{const q=plain(find.value);found.textContent="";found.append(...(q?list.filter(v=>plain(v[1]).includes(q)).slice(0,20):best).map(pick))};
    find.oninput=draw;draw();
    const more=el("details","gm-card");more.append(el("summary","","انتخاب ویدیوی دیگر از کانال"),find,found);more.open=!first;
    holder.textContent="";holder.append(stage,more);
  }
  function view(url,current,poems){
    const owner=poems.find(p=>p.tracks.some(t=>t.info===current.info&&t.url===url));
    const box=player(owner?.title||current.info),embed=embedUrl(url),out=el("a","","اگر صفحه یا صدا نیامد، اینجا بزنید");
    let frame;
    if(embed){
      frame=el("iframe","gm-embed");frame.src=embed;frame.title="پخش‌کننده";frame.allow="autoplay; encrypted-media";
      frame.setAttribute("sandbox","allow-scripts allow-same-origin allow-forms allow-popups");
    }else if(archiveOf(url)==="khosousi"){frame=el("div","","در حال دریافت پخش‌کنندهٔ یوتیوب…");khosousiPlayer(url,current.info,frame)}
    else frame=zoomFrame(url,"صفحهٔ این اجرا");
    out.href=url;out.target="_blank";out.rel="noopener noreferrer";
    if(archiveOf(url)==="khosousi"){const go=el("a","gm-link","↗ باز کردن این اجرا در سایت خصوصی");go.href=url.split("#")[0]+"#:~:text="+encodeURIComponent("پخش آنلاین از آرشیو");go.target="_blank";go.rel="noopener noreferrer";box.append(go)}
    const at=when(current.info),parts=el("details","gm-card");
    const all=poems.flatMap(p=>p.tracks.filter(t=>t.url===url).map(t=>({p,t}))).sort((a,b)=>(times(a.t.info)?.[1]||"").localeCompare(times(b.t.info)?.[1]||"","fa",{numeric:true}));
    const block=(p,label,isOpen)=>{
      const d=el("details","gm-part"),text=el("div","gm-poem");
      d.append(el("summary","",label),text);d.ontoggle=()=>{if(d.open)fill(p,text)};d.open=isOpen;return d;
    };
    const mine=owner||all.find(x=>x.t.info===current.info)?.p;
    parts.append(el("summary","","بخش‌های ثبت‌شدهٔ این برنامه ("+fa(all.length)+")"));
    for(const{p,t}of all)parts.append(block(p,(when(t.info)||t.info)+" · "+p.title,false));
    box.append(el("p","gm-now",at?"این شعر: "+at+" — نوار پخش را به همین زمان ببرید.":current.info),frame);
    if(!embed&&archiveOf(url)!=="khosousi")box.append(el("small","","برای بزرگ و کوچک کردن با دو انگشت، «تنظیم قاب» را بزنید."));
    box.append(window.atlasMusicBar({url,title:(owner?.title?owner.title+" · ":"")+current.info,info:current.info}),out);
    {const card=el("div","gm-card"),row=(k,v)=>v&&card.append(el("p","",k+": "+v)),first=el("p","","");
      row("برنامه",current.info);row("دستگاه / آواز",[...modes(current.info)].join("، "));row("شعر",mine?.title);card.append(first);box.append(card);
      if(mine)verses(mine).then(l=>{if(l[0])first.textContent="مطلع شعر: "+l[0]}).catch(()=>{})}
    if(mine){const now=block(mine,"📜 "+mine.title,true);now.classList.add("gm-card");box.append(poemLink(mine),now)}
    if(archiveOf(url)==="golha")box.append(parts);
    upButton(box);
  }

  // ثبت در مخزن شخصی با همان پنجرهٔ ثبت سایت (باید بالای این صفحه دیده شود)
  function save(p,text,bucket){
    for(const[id,z]of[["addModal",10007],["aiModal",10008],["toast",10009]]){const m=document.getElementById(id);if(m)m.style.zIndex=z}
    const parts=p.title.split(" » ");
    window.openModal({id:"",bucket,kind:"شعر",source:parts[0],edition:parts.slice(1).join(" » "),text,traits:[]});
  }
  // متن شعر به همراه ابزارها؛ با زدن روی هر مصرع، ابزارها فقط روی مصرع‌های انتخاب‌شده کار می‌کنند
  // برجسته‌کردن واژه یا مصرعِ جست‌وجوشده در متن شعر
  let hits=[];
  // مصرع‌های دو بیتی که عبارت جست‌وجو در آن است (حتی اگر عبارت از مصرع اول به دوم برسد)
  function hitLines(lines){
    const parts=lines.map(plain),all=parts.join(""),found=new Set();
    for(const w of hits){
      if(w.length<2)continue;
      for(let a=all.indexOf(w);a>=0;a=all.indexOf(w,a+w.length)){
        let from=0;
        parts.forEach((s,i)=>{const to=from+s.length;if(from<a+w.length&&to>a){const first=i-i%2;found.add(first);found.add(first+1)}from=to});
      }
    }
    return found;
  }
  const poemLink=p=>{const b=el("button","gm-link","📖 برو به صفحهٔ آثار "+poet(p)+" در مخزن شعر ↗",()=>goPoem(p));b.style.cssText="display:block;width:100%;margin:8px 0;padding:10px;font-weight:700;border:1px solid var(--gold,#b08d57);border-radius:12px";return b};
  // از صفحهٔ موسیقی به همان شعر در «آثار» شاعر
  async function goPoem(p){
    try{
      await window.atlasOpenPoet({name:poet(p)},p.path);
      const kept=[...document.querySelectorAll(".gm:not(.gm-view),.sj,.atlas-favs.gm-top")].map(n=>[n,n.scrollTop]);
      kept.forEach(([n])=>n.remove());
      const works=document.querySelector(".of:not([hidden])");
      const back=e=>{
        if(e.target.closest("button")!==works.querySelector("header button"))return;
        e.stopPropagation();works.removeEventListener("click",back,true);works.hidden=true;
        kept.forEach(([n,top])=>{document.body.append(n);n.scrollTop=top});
      };
      if(works&&kept.length){works.atlasUnhook?.();works.addEventListener("click",back,true);works.atlasUnhook=()=>works.removeEventListener("click",back,true)}
      document.querySelector(".gm-view:not(.min) .gm-minimize")?.click();
    }catch{alert("آثار این شاعر دریافت نشد. اتصال اینترنت را بررسی کنید.")}
  }
  const mainQuery=()=>["personalQueryInput","ganjoorQueryInput","searchInput"].map(id=>document.getElementById(id)?.value.trim()).filter(Boolean).join("،");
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
      const marked=hitLines(lines);
      lines.forEach((v,i)=>{const line=el("div","gm-line",v,()=>{picked.has(i)?picked.delete(i):picked.add(i);line.classList.toggle("on",picked.has(i))});if(marked.has(i))line.classList.add("al-hitline");box.append(line)});
      if(tools){tools.classList.add("gm-tools");box.append(tools)}
      box.append(window.atlasPoemTools?.("https://ganjoor.net"+p.path,p.title,lines)||"");
      box.dataset.state="done";
      setTimeout(()=>{if(document.activeElement?.type!=="search")box.querySelector(".al-hitline")?.scrollIntoView({block:"center",behavior:"smooth"})},100);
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

  const AUDIO="https://api.ganjoor.net/api/audio";
  const THEMES=["عشق","یار","فراق","وصال","می","ساقی","بهار","گل","بلبل","شب","سحر","صبر","امید","غم","حیرت","وفا","دل","جان"];
  const kvGet=k=>run("kv","readonly",s=>s.get(k)).catch(()=>undefined);
  const kvPut=(k,v)=>run("kv","readwrite",s=>s.put(v,k));
  const getJson=async u=>{const r=await fetch(u);if(!r.ok)throw Error("HTTP "+r.status);return r.json()};
  // فقط دادهٔ لازم هر خوانش نگه داشته می‌شود؛ مضمون‌ها به صورت بیت‌های یک عدد
  const slim=x=>{const words=" "+norm((x.poemFullTitle||"")+" "+(x.plainText||""));return{id:x.id,title:x.poemFullTitle||x.audioTitle||"خوانش",url:x.poemFullUrl||"",artist:clean(x.audioArtist||"نامشخص"),mp3:x.mp3Url,th:THEMES.reduce((m,t,i)=>words.includes(" "+t)?m|1<<i:m,0)}};
  let syncing;
  // صفحه‌ها از تازه‌ترین می‌آیند؛ هر صفحه فوراً ذخیره می‌شود و چیزی از قبل حذف نمی‌شود
  const syncRecits=say=>syncing||=(async()=>{
    const old=await kvGet("recits")||{items:[],page:1,done:false},map=new Map(old.items.map(x=>[x.id,x])),resume=!old.done;
    for(let page=resume?old.page:1;;page++){
      const got=await getJson(AUDIO+"/published?PageNumber="+page+"&PageSize=500&searchTerm=");
      let fresh=0;for(const x of got){if(!map.has(x.id))fresh++;map.set(x.id,slim(x))}
      const done=!got.length||(!resume&&!fresh);
      await kvPut("recits",{items:[...map.values()],page:done?1:page+1,done});
      say("در حال دریافت خوانش‌ها… "+fa(map.size));
      if(done)return;
    }
  })().finally(()=>syncing=null);

  async function recite(r){
    const src=String(r.mp3Url||r.mp3||"").replace(/^http:/i,"https:"),title=r.poemFullTitle||r.title||r.audioTitle||"خوانش",artist=r.audioArtist||r.artist||"";
    const box=player(title+" · "+artist),audio=el("audio"),text=el("div","gm-poem");
    audio.controls=true;audio.autoplay=true;audio.src=src;
    const bar=window.atlasMusicBar({url:src,title:title+" · "+artist,artist,poem:title});
    if("mediaSession"in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title,artist});
    const pause=el("button","","⏯",()=>audio.paused?audio.play():audio.pause());pause.setAttribute("aria-label","پخش یا مکث");
    box.querySelector(".gm-mini").lastChild.before(pause);
    box.append(el("p","gm-now",title),el("p","","خوانش: "+artist),window.atlasReciters.heart(artist),bar,audio,text);
    const dkey="dl:"+(r.id??src),keep=el("button","","⬇ ذخیره خوانش",async()=>{keep.disabled=true;keep.textContent="در حال ذخیره…";
      try{const res=await fetch(src);if(!res.ok)throw 0;await kvPut(dkey,{id:r.id??src,path:r.url?poemPath(r.url):"",title,artist,blob:await res.blob()});keep.textContent="✓ ذخیره شد"}
      catch{keep.textContent="⚠ دوباره";keep.disabled=false}});
    bar.insertBefore(keep,bar.querySelector("textarea"));
    kvGet(dkey).then(x=>{if(x){keep.textContent="✓ ذخیره شد";keep.disabled=true}});
    let sync=await kvGet("sync:"+r.id);
    if(!sync)try{sync=await getJson(AUDIO+"/verses/"+r.id);await kvPut("sync:"+r.id,sync)}catch{sync=[]}
    await fill({path:r.poemFullUrl||r.url,title},text);
    // هماهنگی ابیات با صدا
    let last;
    audio.ontimeupdate=()=>{
      let n=0;for(const v of sync){if(v.audioStartMilliseconds>audio.currentTime*1000)break;n=v.verseOrder}
      const line=text.querySelectorAll(".gm-line")[n-1];
      if(line===last)return;
      last?.classList.remove("now");last=line;
      if(line){line.classList.add("now");if(!box.classList.contains("min"))line.scrollIntoView({block:"center",behavior:"smooth"})}
    };
  }
  const recitRow=(x,withTitle)=>{const c=el("div","gm-card"),row=el("div","gm-track");row.append(window.atlasReciters.heart(x.artist,()=>window.atlasReciters.has(x.artist)&&c.parentNode?.prepend(c)),el("span","","خوانش: "+x.artist),el("button","gm-play","▶ گوش دادن",()=>recite(x)));if(withTitle)c.append(el("strong","",x.title));c.append(row);return c};
  // یکی‌کردن «نام نام‌خانوادگی» و «نام‌خانوادگی نام»؛ پرتکرارترین شکل نمایش داده می‌شود
  // کلید نام: کاما، فاصله، جابه‌جایی نام و نام‌خانوادگی و تفاوت‌های نوشتاری نادیده گرفته می‌شود
  const nameKey=n=>norm(String(n).normalize("NFKC").replace(/[\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff\u0640]/g,""))
    .replace(/[أإآٱ]/g,"ا").replace(/ؤ/g,"و").replace(/ئ/g,"ی").replace(/[ةۀہەھ]/g,"ه").replace(/ء/g,"")
    .replace(/[^\p{L}\p{N}]+/gu," ").replace(/(^| )استاد(?= )/g,"$1")
    .replace(/(^| )(محمد|علی|غلام|امیر|حسین|عبد) (رضا|حسین|اکبر|اصغر|علی|الله|الوهاب)(?= |$)/g,"$1$2$3")
    .split(" ").filter(Boolean).sort().join(" ");
  // نام نمایشی: اول شکل بدون کاما، سپس پرتکرارترین
  const unify=names=>{const c=new Map(),best=new Map(),odd=n=>/[،,_]/.test(n)?1:0;for(const n of names)c.set(n,(c.get(n)||0)+1);for(const[n]of[...c].sort((a,b)=>odd(a[0])-odd(b[0])||b[1]-a[1])){const k=nameKey(n);if(!best.has(k))best.set(k,n)}return n=>best.get(nameKey(n))||n};
  // متن شعرها از epubهای مخزن خود سایت
  async function fromEpubs(all,remember,say){
    const lib=window.atlasLib;if(!lib)return;
    const have=await savedPaths(),want=new Map(all.filter(p=>!have.has(p.path)).map(p=>[poemPath(p.path),p]));
    const slug=c=>(c.slug||c.file.replace(/\.epub$/,"")).replace(/^\//,"");
    const need=new Set([...want.keys()].map(u=>u.split("/")[1]));
    const books=(await lib.catalog()||[]).filter(c=>need.has(slug(c)));
    let n=0,bad=0;
    for(const c of books){
      try{
        const m=(await lib.metas()).find(x=>lib.key(x.name)===lib.key(c.name));
        say((m?"📖 خواندن از کتاب‌های همین گوشی: ":"")+fa(++n)+" از "+fa(books.length)+" ("+c.name+")");
        if(!m)continue;const book=await lib.load(m.id);
        for(const v of book.poems){
          const p=want.get(poemPath(v.fullUrl));if(!p||!v.verses.length)continue;
          await run("t","readwrite",s=>s.put({path:p.path,title:p.title,verses:v.verses}));remember(p.path,v.verses);want.delete(poemPath(v.fullUrl));
        }
      }catch{bad++}
    }
    if(!localStorage.getItem("atlas_saved_msg")){localStorage.setItem("atlas_saved_msg","1");say(want.size?"✅ متن "+fa(all.length-want.size)+" شعر از "+fa(all.length)+" آماده‌ی آفلاین است"+(bad?" (دریافت "+fa(bad)+" کتاب ناموفق بود؛ دوباره وارد شوید)":"؛ بقیه در کتاب‌های مخزن نبود"):"✅ متن شعرهای این فهرست روی گوشی ذخیره شد و بدون اینترنت هم خوانده می‌شود");setTimeout(()=>say(""),6000)}else say("");
  }
  function recitations(){
    const box=el("div"),find=el("input"),panel=el("div"),tabs=el("div"),msg=el("p"),body=el("div");
    let items=[],poetSel="",artists=new Set(),themes=new Set(),openPick="",from=0,random=null,timer,folder=[],folderOf="";
    find.type="search";find.placeholder="شاعر، خوانشگر یا عنوان شعر (چند مورد با «،»)";
    const update=el("button","","🔄 به‌روزرسانی از سایت گنجور",async()=>{
      update.disabled=true;
      try{await syncRecits(t=>msg.textContent=t);await load()}
      catch{await load();msg.textContent="دریافت کامل نشد؛ آنچه گرفته شده ذخیره است. دوباره بزنید تا ادامه یابد."}
      update.disabled=false;
    });
    box.append(update,find,panel,tabs,msg,body);
    const who=x=>x.title.split(" » ")[0];
    const count=(list,key)=>{const m=new Map();for(const x of list)m.set(key(x),(m.get(key(x))||0)+1);return[...m].sort((a,b)=>b[1]-a[1])};
    const toggle=(set,v)=>()=>{set.has(v)?set.delete(v):set.add(v);from=0;random=null;draw()};
    function draw(){
      const terms=find.value.split(/[،,]+/).map(plain).filter(Boolean),mask=[...themes].reduce((m,i)=>m|1<<i,0);
      const base=items.filter(x=>(!artists.size||artists.has(x.artist))&&(!mask||x.th&mask)&&terms.every(w=>x.p.includes(w)));
      const found=random?[random]:base.filter(x=>!poetSel||who(x)===poetSel).sort((a,b)=>window.atlasReciters.has(b.artist)-window.atlasReciters.has(a.artist));
      if(folderOf!==poetSel){folder=[];folderOf=poetSel}
      let shown=found,subs=[];
      if(poetSel&&!random){
        const parts=x=>x.title.split(" » ").slice(1,-1),ORDER=["گلستان","بوستان","دیوان اشعار","مواعظ"],rank=n=>ORDER.indexOf(n)+1||99;
        const inside=found.filter(x=>folder.every((s,i)=>parts(x)[i]===s));
        subs=count(inside.filter(x=>parts(x).length>folder.length),x=>parts(x)[folder.length]).sort((a,b)=>rank(a[0])-rank(b[0]));
        shown=inside.filter(x=>parts(x).length<=folder.length);
      }
      // ۱) طبقه‌بندی شاعران
      const scroll=tabs.firstChild?.scrollLeft||0,row=el("div","gm-tabs");
      const tab=(label,v,n)=>row.append(el("button",poetSel===v?"on":"",label+" ("+fa(n)+")",()=>{poetSel=v;from=0;random=null;draw()}));
      tab("همهٔ شاعران","",base.length);for(const[name,n]of count(base,who))tab(name,name,n);
      tabs.textContent="";tabs.append(row);row.scrollLeft=scroll;
      // ۲) ابزارها
      panel.textContent="";const bar=el("div","gm-chips");
      for(const[id,label]of[["artist","🎤 خوانشگر"],["theme","✨ مضمون‌ها"]])bar.append(el("button",openPick===id?"on":"",label,()=>{openPick=openPick===id?"":id;draw()}));
      bar.append(el("button","","🎲 تصادفی",()=>{random=found.length?items.filter(x=>found.includes(x))[Math.random()*found.length|0]:null;draw()}));
      if(poetSel||artists.size||themes.size||random||find.value)bar.append(el("button","","پاک کردن همه",()=>{poetSel="";find.value="";artists.clear();themes.clear();random=null;from=0;draw()}));
      panel.append(bar);
      if(openPick){
        const card=el("div","gm-card"),q=el("input"),chips=el("div","gm-chips gm-scroll");q.type="search";q.placeholder="جست‌وجوی سریع…";
        const paint=()=>{chips.textContent="";
          if(openPick==="theme")THEMES.forEach((t,i)=>{if(t.includes(norm(q.value)))chips.append(el("button",themes.has(i)?"on":"",t,toggle(themes,i)))});
          else{const fav=a=>+window.atlasReciters.has(a);for(const[name,n]of count(items,x=>x.artist).filter(([a])=>norm(a).includes(norm(q.value))).sort((a,b)=>fav(b[0])-fav(a[0])).slice(0,100))chips.append(el("button",artists.has(name)?"on":"",(fav(name)?"♥ ":"")+name+" ("+fa(n)+")",toggle(artists,name)))}
        };
        q.oninput=paint;paint();card.append(q,chips);panel.append(card);
      }
      const chosen=el("div","gm-chips");for(const a of artists)chosen.append(el("button","on",a+" ✕",toggle(artists,a)));panel.append(chosen);
      msg.textContent=items.length?fa(found.length)+" خوانش":"هنوز فهرستی ذخیره نشده؛ «به‌روزرسانی» را بزنید (بار اول ممکن است چند دقیقه طول بکشد).";
      body.textContent="";
      if(folder.length){const n=window.atlasCrumbBar([poetSel,...folder].map((s,i)=>[s,()=>{folder.length=i;from=0;draw()}]));n.classList.add("local");body.append(n)}
      for(const[name,n]of subs)body.append(el("button","gm-item","📖 "+name+" ("+fa(n)+")",()=>{folder.push(name);from=0;draw();tabs.scrollIntoView()}));
      for(const x of shown.slice(from,from+20))body.append(recitRow(x,true));
      const nav=el("div","gm-chips"),go=d=>()=>{from+=d;draw();tabs.scrollIntoView()};
      if(from)nav.append(el("button","","→ قبلی",go(-20)));
      if(from+20<shown.length)nav.append(el("button","","بعدی ←",go(20)));
      body.append(nav);
    }
    async function load(){
      items=((await kvGet("recits"))?.items||[]).map(x=>({...x,p:plain(x.title+" "+x.artist)}));const u=unify(items.map(x=>x.artist));for(const x of items)x.artist=u(x.artist);draw();
    }
    find.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{from=0;random=null;draw()},400)};
    load().then(async()=>{if(!(await kvGet("recits"))?.done&&navigator.onLine)update.click()});
    return box;
  }

  // «خوانش من»: صدای کاربر فقط روی همین دستگاه
  let vdb;
  const voice=async(mode,fn)=>{const d=await(vdb||=new Promise((ok,no)=>{const o=indexedDB.open("atlas-myvoice",1);o.onupgradeneeded=()=>o.result.createObjectStore("v");o.onsuccess=()=>ok(o.result);o.onerror=()=>{vdb=null;no(o.error)}}));return new Promise((ok,no)=>{const t=d.transaction("v",mode),r=fn(t.objectStore("v"));t.oncomplete=()=>ok(r.result);t.onabort=t.onerror=()=>no(t.error)})};
  const sheet=title=>{const box=el("div","atlas-favs gm gm-top"),head=el("header");box.style.zIndex=10004;head.append(el("h2","",title),el("button","","بستن",()=>box.remove()));box.append(head);document.body.append(box);return box};
  const linesOf=t=>String(t||"").split("\n").map(x=>x.trim()).filter(Boolean);
  function myVoice(key,name,lines,auto){
    const box=sheet("🎙 خوانش من"),audio=el("audio"),msg=el("p"),pick=el("input"),rec=el("button","","⏺ شروع ضبط"),time=el("button","","⏱ زمان‌بندی مصرع‌ها"),next=el("button","gm-next"),del=el("button","","حذف خوانش من"),poem=el("div","gm-poem"),bar=el("div","gm-recbar");
    audio.controls=true;audio.autoplay=!!auto;pick.type="file";pick.accept="audio/*";
    let editing=false,data,media,marks=null,at=0,clock,shown=lines,els=[],last;
    const paint=()=>{poem.textContent="";els=shown.map((v,i)=>{const d=el("div","gm-line",v,()=>{if(marks)mark(i);else if(data?.marks?.[i]!=null){audio.currentTime=data.marks[i]/1000;audio.play()}});poem.append(d);
      if(editing&&data&&!marks){const t=el("div","gm-track"),out=el("span"),txt=()=>out.textContent=data.marks?.[i]!=null?fa(Math.round(data.marks[i]/100)/10)+" ثانیه":"—";
        const set=async ms=>{const got=[...(data.marks||[])];got[i]=Math.max(0,Math.round(ms));data={...data,marks:got,lines:shown,name};await voice("readwrite",s=>s.put(data,key));txt()};
        const step=n=>{if(data.marks?.[i]!=null)set(data.marks[i]+n)};
        t.append(el("button","","⏪ زودتر",()=>step(-500)),out,el("button","","دیرتر ⏩",()=>step(500)),el("button","","📍 همین لحظه",()=>set(audio.currentTime*1000)));txt();poem.append(t)}
      return d})};
    const light=i=>{if(els[i]===last)return;last?.classList.remove("now");last=els[i];last?.classList.add("now");last?.scrollIntoView({block:"center",behavior:"smooth"})};
    // زمان‌بندی: با شروع هر مصرع، کاربر دکمه (یا خود مصرع) را می‌زند
    const mark=i=>{marks[i]=Math.round(clock());light(i);at=i+1;label()};
    const label=()=>{next.hidden=!marks;next.disabled=at>=shown.length;next.textContent=at>=shown.length?"همهٔ مصرع‌ها ثبت شد":"⬇ شروع مصرع "+fa(at+1)};
    next.onclick=()=>mark(at);
    const jump=n=>()=>{audio.currentTime=Math.max(0,audio.currentTime+n)};
    bar.append(next,rec,time,el("button","","✏️ ویرایش",()=>{editing=!editing;paint()}),el("button","","۵ ثانیه عقب",jump(-5)),el("button","","۵ ثانیه جلو",jump(5)));
    const save3=el("button","","⬇ ذخیرهٔ MP3 در گوشی",async()=>{
      if(!data){msg.textContent="اول خوانش را ضبط یا انتخاب کنید.";return}
      msg.textContent="در حال ساخت MP3…";
      try{if(!window.lamejs)await new Promise((ok,no)=>{const s=document.createElement("script");s.src="lame.min.js";s.onload=ok;s.onerror=no;document.head.append(s)});
        const ctx=new AudioContext({sampleRate:44100}),buf=await ctx.decodeAudioData(await data.blob.arrayBuffer());ctx.close();
        const n=buf.length,pcm=new Int16Array(n),ch=[...Array(buf.numberOfChannels)].map((_,i)=>buf.getChannelData(i));
        for(let i=0;i<n;i++){let v=0;for(const c of ch)v+=c[i];pcm[i]=Math.max(-1,Math.min(1,v/ch.length))*32767}
        const enc=new lamejs.Mp3Encoder(1,buf.sampleRate,128),out=[];
        for(let i=0;i<n;i+=1152){const d=enc.encodeBuffer(pcm.subarray(i,i+1152));if(d.length)out.push(d);if(i%(1152*200)===0)await new Promise(r=>setTimeout(r))}
        out.push(enc.flush());
        const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(out,{type:"audio/mpeg"}));a.download=name.replace(/[\\/:*?"<>|»]+/g," ").trim().slice(0,80)+".mp3";document.body.append(a);a.click();a.remove();
        msg.textContent="فایل MP3 در پوشهٔ دانلودها (Download) ذخیره شد."}catch{msg.textContent="ساخت MP3 انجام نشد."}});
    box.append(save3,el("strong","",name),audio,msg,el("small","","هنگام ضبط، در آغاز هر مصرع دکمهٔ «شروع مصرع» یا خود آن مصرع را بزنید."),poem,el("p","","یا انتخاب فایل ضبط‌شده از گوشی (بعد «زمان‌بندی» را بزنید):"),pick,del,bar);
    const show=async()=>{const v=await voice("readonly",s=>s.get(key));data=v instanceof Blob?{blob:v}:v;audio.hidden=del.hidden=time.hidden=!data;if(audio.src)URL.revokeObjectURL(audio.src);if(data)audio.src=URL.createObjectURL(data.blob);else audio.removeAttribute("src");shown=data?.lines||lines;paint();label()};
    const put=async v=>{await voice("readwrite",s=>s.put({...v,name},key));navigator.storage?.persist?.();msg.textContent="ذخیره شد.";await show();window.atlasBackup?.recorded()};
    const save=async v=>{try{if(data&&!confirm("خوانش قبلی جایگزین شود؟"))return;await put(v);if(String(key).startsWith("desk:")){box.remove();window.atlasDeskBack?.()}}catch{msg.textContent="ذخیره نشد؛ شاید حافظه پر است."}};
    audio.ontimeupdate=()=>{if(marks||!data?.marks)return;let n=-1,best=-1;data.marks.forEach((m,i)=>{if(m!=null&&m<=audio.currentTime*1000&&m>best){best=m;n=i}});light(n)};
    time.onclick=async()=>{
      if(marks){const got=marks;marks=null;audio.pause();time.textContent="⏱ زمان‌بندی مصرع‌ها";await put({...data,marks:got,lines:shown});return}
      marks=[];at=0;clock=()=>audio.currentTime*1000;time.textContent="✓ پایان زمان‌بندی";label();audio.currentTime=0;audio.play();
    };
    pick.onchange=()=>pick.files[0]&&save({blob:pick.files[0]});
    del.onclick=async()=>{if(confirm("خوانش شما حذف شود؟")){await voice("readwrite",s=>s.delete(key));show()}};
    rec.onclick=async()=>{
      if(media){media.stop();return}
      rec.disabled=true;
      try{
        const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}}),parts=[];
        // گرم‌شدن میکروفون و شمارش معکوس پیش از ضبط
        for(let s=3;s>0&&box.isConnected;s--){rec.textContent="آماده… "+fa(s);msg.textContent="پس از شمارش، مصرع اول را بخوانید.";await new Promise(r=>setTimeout(r,1000))}
        if(!box.isConnected){stream.getTracks().forEach(t=>t.stop());return}
        media=new MediaRecorder(stream);media.ondataavailable=e=>parts.push(e.data);
        const watch=setInterval(()=>{if(!box.isConnected)media?.stop()},500);
        media.onstop=()=>{clearInterval(watch);stream.getTracks().forEach(t=>t.stop());const type=media.mimeType,got=marks;media=marks=null;rec.textContent="⏺ شروع ضبط";msg.textContent="";label();save({blob:new Blob(parts,{type}),marks:got,lines})};
        audio.pause();shown=lines;paint();media.start();const t0=performance.now();clock=()=>performance.now()-t0;marks=[];at=0;time.hidden=true;if(shown.length)mark(0);else label();navigator.vibrate?.(80);
        rec.textContent="⏹ پایان و ذخیره";msg.textContent="🔴 بخوانید — مصرع اول ثبت شد؛ از مصرع دوم دکمه را بزنید.";
      }catch{msg.textContent="دسترسی به میکروفون ممکن نشد."}
      rec.disabled=false;
    };
    show();
  }

  // یادداشت‌های حاشیهٔ شعر
  const notes=()=>{try{return JSON.parse(localStorage.getItem("atlas_notes"))||{}}catch{return{}}};
  const keyOf=(path,lines)=>path||plain(lines.join("\n")).slice(0,150);
  function noteBox(key,name,lines){
    const box=sheet("📝 یادداشت من"),area=el("textarea"),msg=el("p");area.rows=8;area.value=notes()[key]?.note||"";
    box.append(el("strong","",name),area,el("button","","ذخیره",()=>{const all=notes(),note=area.value.trim();if(note)all[key]={name,note,lines};else delete all[key];try{localStorage.setItem("atlas_notes",JSON.stringify(all));msg.textContent="ذخیره شد."}catch{msg.textContent="حافظه پر است."}}),msg);
  }
  const tools=(path,name,lines)=>{const row=el("div","gm-extra"),key=keyOf(path,lines);
    row.append(el("button","","🎙 خوانش من",()=>myVoice(key,name,lines)),el("button","","📝 یادداشت",()=>noteBox(key,name,lines)));
    if(path){const d=el("details","gm-card gm-rec");d.append(el("summary","","🎧 خوانش‌های گنجور"));d.ontoggle=()=>{if(d.open&&!d.dataset.done){d.dataset.done=1;poemRecitations(path,name,d)}};row.append(d)}return row};
  window.atlasReplay=x=>x.info?view(x.url,{info:x.info,url:x.url},[]):recite({mp3:x.url,title:x.poem,artist:x.artist});
  window.atlasSave=save;window.atlasMyReads=()=>myList();window.atlasMyVoice=(k,n,l)=>myVoice(k,n,l,true);window.atlasPoemTools=(url,name,lines)=>tools(url?poemPath(url):"",name,lines);

  // شاعران و نویسندگان؛ پاسخ‌ها برای استفادهٔ بدون اینترنت نگه داشته می‌شوند
  const cached=async u=>{let d=await kvGet("c:"+u);if(d)return d;d=await getJson(API+u);kvPut("c:"+u,d).catch(()=>{});return d};
  function poets(){
    const box=el("div","atlas-favs gm"),head=el("header"),title=el("h2"),back=el("button"),main=el("div");
    head.append(title,back);box.append(head,main);document.body.append(box);
    let job=0;
    const screen=(t,up)=>{box.atlasTrail=null;job++;title.textContent=t;back.textContent=up?"بازگشت":"بستن";back.onclick=up||(()=>box.remove());main.textContent="";box.scrollTop=0};
    const item=(into,text,click)=>into.append(el("button","gm-item",text,click));
    const load=async(into,fn)=>{const mine=job,wait=el("p","","در حال دریافت…");into.append(wait);try{await fn(()=>mine===job&&into.isConnected);wait.remove()}catch{wait.textContent="دریافت نشد؛ اینترنت را بررسی کنید."}};
    const CEN="اول دوم سوم چهارم پنجم ششم هفتم هشتم نهم دهم یازدهم دوازدهم سیزدهم چهاردهم".split(" ");
    const pref=(k,v)=>{try{if(v)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}};
    const L=window.atlasLib,localOf=async p=>(await L.metas()).find(x=>L.key(x.name)===L.key(p.name));
    function home(){
      screen("✒️ شاعران/نویسندگان");
      const bar=el("div","gm-bar"),find=el("input"),msg=el("small"),list=el("div");find.type="search";find.placeholder="نام شاعر یا نویسنده";main.append(bar,msg,list);
      load(list,async alive=>{
        const all=await getJson(API+"/poets"),have=new Set((await L.metas()).map(x=>L.key(x.name))),files=new Map((await L.catalog()||[]).map(c=>[L.key(c.name),c]));
        if(!alive())return;
        const card=p=>{const k=L.key(p.name),c=el("div","gm-poet");if(p.imageUrl){const i=el("img","gm-face");i.loading="lazy";i.alt="";i.src=new URL(p.imageUrl,API).href;i.onclick=()=>poetPage(p);i.onerror=()=>i.remove();c.append(i)}c.append(el("button","gm-name",p.name,()=>poetPage(p)));
          if(have.has(k))c.append(el("span","gm-ok","✓ ذخیره"));
          else if(files.has(k)){const b=el("button","gm-dl","⬇ ذخیره",async()=>{b.disabled=true;b.textContent="…";try{await L.grab(files.get(k));have.add(k);b.replaceWith(el("span","gm-ok","✓ ذخیره"))}catch{b.disabled=false;b.textContent="⬇ دوباره"}});c.append(b)}
          return c};
        const grid=set=>{const g=el("div","gm-"+(pref("atlas_view2")||"tiles"));for(const p of set)g.append(card(p));return g};
        const open=new Set();let setOpen=false;
        const renew=el("button","","↻ به‌روزرسانی فهرست",async()=>{renew.disabled=true;try{await L.refresh();home()}catch{msg.textContent="به‌روزرسانی نشد؛ اینترنت را بررسی کنید."}});
        const draw=()=>{
          const sort=pref("atlas_sort")||"imp",view=pref("atlas_view2")||"tiles";bar.textContent="";const set_=el("details","gm-card gm-set");set_.open=setOpen;set_.ontoggle=()=>setOpen=set_.open;set_.append(el("summary","","⚙ تنظیمات"));
          const opt=(k,v,cur,t)=>set_.append(el("button",cur===v?"on":"",t,()=>{pref(k,v);draw()}));
          opt("atlas_sort","imp",sort,"⭐ اهمیت");opt("atlas_sort","cen",sort,"🕰 قرن");
          opt("atlas_view2","list",view,"☰ لیست");opt("atlas_view2","tiles",view,"▦ مربعی");opt("atlas_view2","small",view,"⠿ فشرده");
          set_.append(renew);bar.append(find,set_);list.textContent="";
          const set=all.filter(p=>norm(p.name).includes(norm(find.value))).sort((a,b)=>window.atlasRank(a.name)-window.atlasRank(b.name)||a.name.localeCompare(b.name,"fa"));
          if(sort==="imp"){list.append(grid(set));return}
          const groups=new Map();for(const p of set){const c=window.atlasCentury?.(p.name)||"سایر";if(!groups.has(c))groups.set(c,[]);groups.get(c).push(p)}
          const no=c=>{const i=CEN.indexOf(c.replace("قرن ",""));return i<0?99:i};
          for(const[c,g]of[...groups].sort((a,b)=>no(a[0])-no(b[0]))){const d=el("details","gm-card");d.open=!!find.value||open.has(c);d.ontoggle=()=>d.open?open.add(c):open.delete(c);d.append(el("summary","",c+" ("+fa(g.length)+")"),grid(g));list.append(d)}
        };
        find.oninput=()=>{draw();find.focus()};draw();
      });
    }
    // آثار ذخیره‌شده، بدون اینترنت
    async function localWorks(p,x,into,path){
      const poems=(await L.load(x.id)).poems.map(q=>({...q,path:q.fullTitle.split(" » ").slice(1,-1).join(" - ").split(" - ").filter(Boolean)}));
      const trail=path=>[...base(p),...path.map((s,i)=>[s,()=>{screen(s,()=>poetPage(p));box.atlasTrail=trail(path.slice(0,i+1));folder(main,path.slice(0,i+1))}])];
      const folder=(into,path)=>{
        const inside=poems.filter(q=>path.every((s,i)=>q.path[i]===s)),subs=new Set(inside.map(q=>q.path[path.length]).filter(Boolean));
        for(const s of subs)item(into,"📖 "+s,()=>{screen(s,()=>path.length?(screen(path.at(-1),()=>poetPage(p)),folder(main,path)):poetPage(p));box.atlasTrail=trail([...path,s]);folder(main,[...path,s])});
        for(const q of inside.filter(q=>q.path.length===path.length))item(into,q.title+" — "+(q.verses[0]||"").slice(0,30),()=>{
          screen(q.title,()=>{screen(path.at(-1)||p.name,()=>poetPage(p));box.atlasTrail=trail(path);folder(main,path)});box.atlasTrail=[...trail(path),[q.title]];
          show1(q.fullTitle,poemPath(q.fullUrl),q.verses)});
      };
      folder(into,path);
    }
    function show1(name,path,lines){
      const text=lines.join("\n");
      main.append(window.atlasFav?.tools({title:name,text},add=>add("➕ مخزن",()=>save({title:name},text,"full")))||"",tools(path,name,lines));
      for(const v of lines)main.append(el("div","gm-poem",v));
    }
    function poetPage(p,start="works"){
      screen(p.name,home);box.atlasTrail=base(p);const tabs=el("div","gm-tabs"),body=el("div");main.append(tabs,body);
      const views={works:["📚 آثار",()=>load(body,async alive=>{const x=await localOf(p);if(x){if(alive())await localWorks(p,x,body,[]);return}const d=await cached("/poet/"+p.id);if(alive())category(p,d.cat,body,()=>poetPage(p))})],
        bio:["👤 زندگینامه",()=>load(body,async alive=>{const d=await cached("/poet/"+p.id);if(alive())body.append(el("p","gm-bio",d.poet?.description||"زندگینامه‌ای ثبت نشده است."))})],
        search:["🔍 جستجو",()=>{const find=el("input"),out=el("div");find.type="search";find.placeholder="جستجو در آثار "+p.name+" (سپس Enter)";body.append(find,out);
          find.onchange=()=>{out.textContent="";if(find.value.trim())load(out,async alive=>{const r=await cached("/Poems/Search?term="+encodeURIComponent(find.value.trim())+"&poetId="+p.id+"&PageNumber=1&PageSize=50"),set=r.items||r;if(!alive()||!out.isConnected)return;if(!set.length)out.append(el("p","","چیزی پیدا نشد."));for(const m of set)item(out,m.fullTitle||m.title,()=>poem(p,m.id,()=>poetPage(p,"search")))})}}],
        fav:["♥ مورد علاقه",()=>saved((window.atlasFav?.all()||[]).filter(f=>f.title.includes(p.name)).map(f=>({name:f.title,lines:linesOf(f.text)})))],
        notes:["📝 یادداشت‌ها",()=>saved(Object.values(notes()).filter(n=>n.name.includes(p.name)))]};
      const saved=set=>{if(!set.length)body.append(el("p","","هنوز چیزی ثبت نشده است."));for(const x of set){const d=el("details","gm-card");d.append(el("summary","",x.name));if(x.note)d.append(el("p","gm-bio",x.note));for(const v of x.lines)d.append(el("div","gm-poem",v));d.append(tools("",x.name,x.lines));body.append(d)}};
      const show=id=>{job++;body.textContent="";[...tabs.children].forEach(b=>b.classList.toggle("on",b.dataset.id===id));views[id][1]()};
      for(const[id,[label]]of Object.entries(views)){const b=el("button","",label,()=>show(id));b.dataset.id=id;tabs.append(b)}
      show(start);
    }
    const base=p=>[["شاعران/نویسندگان",home],[p.name,()=>poetPage(p)]];
    function category(p,cat,into,up,chain=[]){
      const open=c=>{const next=[...chain,[c.title,()=>open(c)]];screen(c.title,up);box.atlasTrail=[...base(p),...next];load(main,async alive=>{const d=await cached("/cat/"+c.id+"?poems=true&mainSections=false");if(alive())category(p,d.cat,main,()=>open(c),next)})};
      for(const c of cat?.children||[])item(into,"📖 "+c.title,()=>open(c));
      for(const m of cat?.poems||[])item(into,m.title+(m.excerpt?" — "+m.excerpt:""),()=>poem(p,m.id,up,chain));
    }
    function poem(p,id,up,chain=[]){
      screen(p.name,up);box.atlasTrail=[...base(p),...chain,["شعر"]];
      load(main,async alive=>{
        const d=await cached("/poem/"+id);if(!alive())return;
        const lines=(d.verses||[]).map(v=>v.text),name=d.fullTitle||p.name,path=poemPath(d.fullUrl||""),text=lines.join("\n");
        title.textContent=d.title||p.name;box.atlasTrail=[...base(p),...chain,[d.title||"شعر"]];
        show1(name,path,lines);
      });
    }
    home();
  }

  async function poemRecitations(path,name,box){
    const msg=el("p","","در حال دریافت…");box.append(msg);
    const saved=(await Promise.all((await run("kv","readonly",s=>s.getAllKeys())).filter(k=>String(k).startsWith("dl:")).map(kvGet))).filter(x=>x.path===path);
    let list=await kvGet("rl:"+path)||((await kvGet("recits"))?.items||[]).filter(x=>poemPath(x.url)===path);
    try{if(!await kvGet("rl:"+path)){const r=(await getJson(API+"/poem?url="+encodeURIComponent(path)+"&catInfo=false&rhymes=false&recitations=true&images=false&songs=false&comments=false&navigation=false")).recitations||[];
      if(r.length){list=r.map(x=>({id:x.id,artist:x.audioArtist,mp3:x.mp3Url}));await kvPut("rl:"+path,list)}}}catch{}
    for(const x of saved)if(!list.some(y=>y.id===x.id))list.push(x);
   const liked=x=>+window.atlasReciters.has(x.artist);list=[...list].sort((a,b)=>liked(b)-liked(a));
    msg.textContent=list.length?"":"خوانشی دریافت نشد.";if(!list.length)delete box.dataset.done;
    for(const x of list){
      const row=el("div","gm-track gm-rc"),own=saved.find(y=>y.id===x.id),url=String(x.mp3||"").replace(/^http:/i,"https:");let blob=own?.blob;
      const dl=el("button","",blob?"✓":"⬇",async()=>{dl.disabled=true;dl.textContent="…";
        try{const r=await fetch(url);if(!r.ok)throw 0;blob=await r.blob();await kvPut("dl:"+x.id,{id:x.id,path,title:name,artist:x.artist,blob});dl.textContent="✓"}
        catch{dl.textContent="⚠";dl.disabled=false}});
      dl.disabled=!!blob;
      dl.title="ذخیره";row.append(el("span","",x.artist),dl,el("button","gm-play","▶",()=>recite({id:x.id,artist:x.artist,title:name,url:path,mp3:blob?URL.createObjectURL(blob):url})),window.atlasReciters.heart(x.artist,()=>window.atlasReciters.has(x.artist)&&box.querySelector(".gm-track")?.before(row)));box.append(row);
    }
  }

  // همهٔ خوانش‌های ضبط‌شده و ذخیره‌شده
  async function myList(){
    const box=sheet("🎧 خوانش‌های من"),keys=await voice("readonly",s=>s.getAllKeys());
    box.append(el("h3","","🎙 ضبط‌های خودم"));
    for(const k of keys){const v=await voice("readonly",s=>s.get(k)),lines=v.lines||[],name=v.name||lines[0]||String(k);item0(box,name,()=>myVoice(k,name,lines,true))}
    if(!keys.length)box.append(el("p","","هنوز ضبطی ندارید."));
    box.append(el("h3","","⬇ خوانش‌های ذخیره‌شده"));
    const mine=await Promise.all((await run("kv","readonly",s=>s.getAllKeys())).filter(k=>String(k).startsWith("dl:")).map(async k=>[k,await kvGet(k)]));
    for(const[k,x]of mine.sort((a,b)=>window.atlasReciters.has(b[1].artist)-window.atlasReciters.has(a[1].artist))){
      const d=el("div","gm-card"),a=el("audio");a.controls=true;a.src=URL.createObjectURL(x.blob);
      d.append(el("strong","",x.title+" · "+x.artist),window.atlasReciters.heart(x.artist),a,el("button","","حذف",async()=>{if(confirm("حذف شود؟")){await run("kv","readwrite",s=>s.delete(k));d.remove()}}));box.append(d)}
  }
  const item0=(into,text,click)=>into.append(el("button","gm-item",text,click));
  function extras(grid){
    for(const a of grid.querySelectorAll("article")){
      if(a.dataset.voice)continue;
      const e=window.atlasEntry?.(a.querySelector("[data-fav]")?.dataset.fav);if(!e)continue;
      a.dataset.voice="1";
      const path=e.url?poemPath(e.url):"",name=[e.source,e.edition].filter(Boolean).join(" » ")||"شعر";
      a.append(tools(path,name,linesOf(e.fullText||e.text)));
    }
  }

  // نشان کوچک منبع پخش زیر هر اجرا
  const SRC_COLOR={golha:"#b0506a",beeptunes:"#c8862b",khosousi:"#6a5a9c",spotify:"#2f8f5b",youtube:"#b3362f",soundcloud:"#d2691e",apple:"#8a5a7a"};
  const sourceTag=url=>{const id=archiveOf(url),a=ARCHIVES.find(x=>x[0]===id),s=el("small","gm-src",!a||id==="other"?"شنیدن در سایت بیرونی":"شنیدن در "+(id==="golha"?"سایت گل‌ها":a[1]));s.style.setProperty("--src",SRC_COLOR[id]||"#b08d57");return s};
  function card(p,poems){
    const c=el("div","gm-card"),text=el("div","gm-poem"),show=el("button","","متن شعر");
    show.onclick=()=>poemText(p,text);
    c.append(el("strong","",p.title),poemLink(p));
    for(const t of p.tracks){
      const row=el("div","gm-track");
      row.append(el("span","",t.info),el("button","gm-play","▶ گوش دادن",()=>view(t.url,t,poems)));c.append(row,sourceTag(t.url));
    }
    c.append(show,text);return c;
  }
  function open(only,query="",text=""){
    // کلاس atlas-favs تا دکمهٔ بازگشت گوشی همین پنجره را ببندد (offline.js)
    const box=el("div","atlas-favs gm"),head=el("header"),find=el("input"),msg=el("p","","در حال دریافت فهرست از گنجور…"),main=el("div"),keep=el("button"),note=el("p");
    head.append(el("h2","","🎵 شعر و موسیقی"),el("button","","بستن",()=>box.remove()));
    find.type="search";find.placeholder="واژه، مصرع، خواننده، شاعر یا برنامه (چند مورد با «،»)";find.hidden=true;find.value=text;
    const panel=el("div"),tabs=el("div"),arcs=el("div"),reading=el("div");
    const renew=el("button","","🔄 به‌روزرسانی فهرست موسیقی از گنجور",async()=>{renew.disabled=true;renew.textContent="در حال دریافت…";try{await fetchList(true);index=null;box.remove();open()}catch{renew.disabled=false;renew.textContent="نشد؛ دوباره بزنید (داده‌های قبلی محفوظ است)"}});
    const status=el("p","gm-status");
    box.append(head,window.atlasMusicTop(renew,myList,()=>window.atlasShajarian(box,singerDir,favSingers(),verseSearch),()=>singerDir()),status,arcs,find,panel,tabs,msg,keep,note,main,reading);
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
        // هنگام تایپ، کارت‌ها صفحه‌به‌صفحه ساخته می‌شوند تا صفحه کند نشود
        const max=find.value?20:items.length,step=Math.min(size==="all"?items.length:+size,max)||1;
        for(const p of items.slice(from,from+step))body.append(card(p,poems));
        // اولین شعری که عبارت جست‌وجو در متنش هست، خودکار باز می‌شود
        const words=[...find.value.split(/[،,]+/).map(plain),...asked].filter(w=>w.length>1);
        const first=words.length?items.slice(from,from+step).findIndex(p=>asked.length||words.some(w=>texts.get(p.path)?.plain.includes(w))):-1;
        if(first>=0){const c=body.children[first];poemText(items[from+first],c.querySelector(".gm-poem"))}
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
    const LABEL={theme:"✨ مضمون‌ها",poet:"🪶 شاعر",singer:"🎤 خواننده"};
    let archive="",system="",sub="",openPick="",pickTerm="",all="or",texts=new Map(),focus=only,asked=query.split(/[،,]+/).map(plain).filter(Boolean);
    const active=()=>focus||archive||system||norm(find.value)||Object.values(picks).some(x=>x.size);
    const clear=()=>{focus=null;asked=[];archive=system=sub=openPick=pickTerm="";find.value="";for(const x of Object.values(picks))x.clear()};
    const options=kind=>{
      if(kind==="theme")return THEMES.map(t=>[t,0]);
      const n=new Map();
      for(const p of poems)for(const name of !p.tracks.some(t=>!archive||t.arch===archive)?[]:kind==="poet"?[poet(p)]:new Set(p.tracks.filter(t=>!archive||t.arch===archive).flatMap(t=>t.singers)))n.set(name,(n.get(name)||0)+1);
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
    // دستهٔ آرشیوها؛ «خوانش‌ها» فهرست و جست‌وجوی خودش را دارد
    let speaking=false;
    const archives=()=>{
      arcs.textContent="";const row=el("div","gm-tabs gm-arcs");
      const tab=(label,on,fn)=>row.append(el("button",on?"on":"",label,()=>{fn();for(const k of["poet","singer"]){const ok=new Set(options(k).map(x=>x[0]));for(const v of picks[k])if(!ok.has(v))picks[k].delete(v)}swap();if(!speaking){tools();draw()}}));
      tab("همهٔ موسیقی",!speaking&&!archive,()=>{speaking=false;archive=""});
      for(const[id,name]of ARCHIVES){const n=poems.filter(p=>p.tracks.some(t=>t.arch===id)).length;if(n)tab(name+" ("+fa(n)+")",!speaking&&archive===id,()=>{speaking=false;archive=id});if(id==="golha")tab("🎙 خوانش‌ها",speaking,()=>{speaking=true;halt();clearTimeout(auto)})}
      arcs.append(row);
    };
    const swap=()=>{
      for(const node of[renew,find,panel,tabs,msg,keep,note,main])node.classList.toggle("gm-off",speaking);
      reading.classList.toggle("gm-off",!speaking);
      if(speaking){if(!reading.firstChild)reading.append(recitations());archives()}
    };
    const draw=()=>{
      main.textContent="";halt();clearTimeout(auto);tabs.textContent="";
      const terms=find.value.split(/[،,]+/).map(plain).filter(Boolean);
      archives();
      hits=[...terms,...asked,...[...picks.theme].map(plain)];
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
        const tracks=p.tracks.filter(t=>(!archive||t.arch===archive)&&(!picks.singer.size||t.singers.some(n=>picks.singer.has(n)))&&terms.every(w=>t.plain.includes(w)||body.plain.includes(w)));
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
        if(terms.length&&found.length&&found.length<=100)auto=setTimeout(()=>{if(!running)store()},4000);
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
    find.onkeydown=e=>{if(e.key==="Enter"){find.blur();clearTimeout(timer);focus=null;asked=[];tools();draw()}};
    find.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(norm(find.value).length===1)return;focus=null;asked=[];tools();draw()},650)};
    // «منبع خوانندگان»: همهٔ خوانندگان همین فهرست موسیقی، دسته‌بندی‌شده
    // نام‌های ذخیره‌شدهٔ قدیمی هم به نام یکی‌شده نگاشته می‌شوند
    let canon=n=>n;
    const favSingers=()=>{try{const v=JSON.parse(localStorage.getItem("atlas_fav_singers"));return Array.isArray(v)?[...new Set(v.map(canon))]:[]}catch{return[]}};
    const heart=s=>{const b=el("button","rd-heart","",()=>{const l=favSingers();try{localStorage.setItem("atlas_fav_singers",JSON.stringify(l.includes(s)?l.filter(x=>x!==s):[...l,s]))}catch{}paint()});
      const paint=()=>{const on=favSingers().includes(s);b.textContent=on?"♥":"♡";b.setAttribute("aria-label",(on?"حذف از":"افزودن به")+" خوانندگان محبوب: "+s)};paint();return b};
    let verseQuery="";
    // شعری که در فهرست اجراها پیدا نشود: نتایج جست‌وجوی صفحهٔ «شعر و موسیقی»
    const showSearch=q=>{open(null,"",q);const w=[...document.querySelectorAll(".gm")].pop();if(w)w.style.zIndex=10002};
    const showPoem=(p,q)=>{open(new Set([p.path]),q);const w=[...document.querySelectorAll(".gm")].pop();if(w)w.style.zIndex=10002};
    // شعرِ بیت را در فهرست اجراها پیدا می‌کند و نتیجه را نگه می‌دارد تا با لمس فوری باز شود
    const found=new Map(),searchUrl=t=>API+"/poems/search?term="+encodeURIComponent(t)+"&pageNumber=1&pageSize=50";
    const inList=(res,test)=>{for(const r of res){if(!test(r))continue;const p=poems.find(x=>poemPath(x.path)===poemPath(r.fullUrl));if(p)return p}};
    const locate=(l,search)=>{
      const key=l.join("|");
      if(!found.has(key))found.set(key,(async()=>{
        const res=await search.catch(()=>[]),has=r=>l.some(m=>plain(m).length>8&&plain(r.plainText||"").includes(plain(m)));
        let p=inList(res,has);
        for(const term of l){if(p)break;try{p=inList(await getJson(searchUrl(term)),()=>true)}catch{}}
        if(!p)setTimeout(()=>found.delete(key));
        return p;
      })());
      return found.get(key);
    };
    const openBeyt=async(l,fallback,search,btn)=>{
      btn.style.opacity=".5";
      const p=await locate(l,search);btn.style.opacity="";
      p?showPoem(p,[verseQuery,...l].join("،")):fallback();
    };
    const verseSearch=()=>{
      const wrap=el("div"),f=el("input"),out=el("div");f.type="search";f.placeholder="🔎 بیت، مصرع یا واژه‌های شعر";f.value=verseQuery;f.style.width="100%";wrap.append(f,out);
      let timer,token=0;
      const run=async(scroll)=>{
        const q=verseQuery=f.value.trim(),my=++token;out.textContent="";if(plain(q).length<3)return;
        const words=norm(q).split(" ").map(plain).filter(w=>w.length>1);
        const match=s=>{const t=plain(s);return t.includes(plain(q))||(words.length>1&&words.every(w=>t.includes(w)))};
        const card=(who,title,beyt,go)=>{const b=el("button","gm-item","",go);b.style.display="block";const m=el("mark","",beyt);m.style.cssText="display:block;background:#fbeec4;color:#3d3515;border-radius:6px;padding:4px";b.append(el("strong","","🎙 "+who),el("small","",title),m);b.children[1].style.display="block";return b};
        const status=el("p","","در حال جست‌وجو…");out.append(status);
        let first=true,count=0;
        const add=n=>{out.append(n);count++;if(first&&scroll){first=false;n.scrollIntoView({block:"center",behavior:"smooth"})}};
        const search=getJson(API+"/poems/search?term="+encodeURIComponent(q)+"&pageNumber=1&pageSize=100"),early=[];search.catch(()=>{});
        try{
          const data=await(await fetch("shajarian.json?v=3")).json();if(my!==token)return;
          for(const a of data)for(const t of a.tracks){const l=t.lines.find(x=>match(x.join(" ")));if(!l)continue;
            add(card(a.cat==="همایون"?"همایون شجریان":"محمدرضا شجریان",a.name+" · "+t.kind+": "+t.title,l.join("  /  "),e=>openBeyt(l,()=>showSearch(q),search,e.currentTarget)));if(early.length<8)early.push(l)}
        }catch{}
        try{
          const res=await search;if(my!==token)return;
          for(const r of res){const p=poems.find(x=>poemPath(x.path)===poemPath(r.fullUrl));if(!p)continue;
            const lines=String(r.plainText||"").split("\n").filter(Boolean);let beyt="";
            for(let i=0;i<lines.length&&!beyt;i+=2){const s=lines.slice(i,i+2).join("  /  ");if(match(s))beyt=s}
            add(card([...new Set(p.tracks.flatMap(t=>t.singers))].join("، ")||"خوانندهٔ نامشخص",p.title,beyt||q,()=>showPoem(p,q)))}
          (async()=>{for(const l of early){if(my!==token)break;await locate(l,search)}})();
          status.textContent=count?fa(count)+" نتیجه":"در آثار اجراشده چیزی پیدا نشد.";
        }catch{if(my===token)status.textContent=fa(count)+" نتیجه از آثار شجریان؛ برای بقیهٔ خوانندگان اینترنت لازم است."}
      };
      f.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>run(true),700)};
      if(verseQuery)run(false);
      return wrap;
    };
    const singerDir=start=>{
      const o=el("div","atlas-favs gm gm-top"),head=el("header"),body=el("div");
      const view=(title,back,...nodes)=>{head.textContent="";head.append(el("button","","→ بازگشت",back),el("h2","",title));body.textContent="";body.append(...nodes);o.scrollTop=0};
      const all=new Map();
      const seen=new Set();
      for(const p of poems)for(const t of p.tracks)for(const s of t.singers){const key=[s,p.path,t.url||t.info,when(t.info)].join("|");if(seen.has(key))continue;seen.add(key);if(!all.has(s))all.set(s,[]);all.get(s).push({p,t})}
      start=start&&canon(start);
      const group=(items,key)=>{const m=new Map();for(const x of items)for(const k of new Set(key(x))){if(!m.has(k))m.set(k,[]);m.get(k).push(x)}return[...m].sort((a,b)=>b[1].length-a[1].length)};
      const fold=(title,fill)=>{const d=el("details","gm-card");d.append(el("summary","",title));d.ontoggle=()=>{if(d.open&&d.childNodes.length===1)fill(d)};return d};
      const track=({p,t})=>{const b=el("button","gm-item",p.title,()=>{open(new Set([p.path]));const w=[...document.querySelectorAll(".gm")].pop();if(w)w.style.zIndex=10002});b.append(el("small","",t.info));b.lastChild.style.display="block";return b};
      let query="",abc=false,listTop=0;
      const home=()=>{
        const f=el("input"),bar=el("div","gm-chips"),list=el("div");f.type="search";f.placeholder="نام خواننده";f.value=query;f.style.width="100%";
        const draw=()=>{query=f.value;bar.textContent="";list.textContent="";
          for(const[v,n]of[[false,"بیشترین آثار"],[true,"الفبا"]])bar.append(el("button",abc===v?"on":"",n,()=>{abc=v;draw()}));
          const hit=[...all].filter(([s])=>plain(s).includes(plain(query))).sort((a,b)=>abc?a[0].localeCompare(b[0],"fa"):b[1].length-a[1].length);
          list.append(el("p","",fa(hit.length)+" خواننده · با ♡ به محبوب‌ها اضافه کنید"),...hit.map(([s,items])=>{const row=el("div");row.style.cssText="display:flex;align-items:center;gap:6px";const b=el("button","gm-item","🎙 "+s+" ("+fa(items.length)+")",()=>{listTop=o.scrollTop;singer(s,items)});b.style.flex="1";row.append(b,heart(s));return row}))};
        f.oninput=draw;view("لیست خوانندگان",()=>o.remove(),...(all.size?[verseSearch(),f,bar,list]:[el("p","","فهرست هنوز دریافت نشده؛ چند لحظه بعد دوباره وارد شوید.")]));if(all.size)draw();o.scrollTop=listTop};
      const singer=(name,items)=>{
        const arch=x=>[ARCHIVES.find(a=>a[0]===x.t.arch)?.[1]||"سایر"];
        const cats=[["📚 آرشیوها",arch],["✒️ شاعران",x=>[poet(x.p)]],["🎼 دستگاه و آواز",x=>[...x.t.modes]],["🎹 آهنگسازان",x=>fields(x.t.info,"آهنگساز(?: آواز| ترانه)?")],["🎻 نوازندگان",x=>fields(x.t.info,"نوازندگان(?: آواز| ترانه)?")]];
        view(name,home,heart(name),el("p","",fa(items.length)+" اجرا · "+fa(new Set(items.map(x=>x.p.path)).size)+" شعر"),
          ...cats.map(([title,key])=>[title,group(items,key)]).filter(c=>c[1].length).map(([title,g])=>fold(title+" ("+fa(g.length)+")",d=>d.append(...g.map(([k,set])=>fold(k+" ("+fa(set.length)+")",e=>e.append(...set.map(track))))))))};
      o.append(head,body);document.body.append(o);all.has(start)?singer(start,all.get(start)):home();
    };
    const start=()=>fetchList().then(all=>{
      return run("t","readonly",s=>s.getAll()).catch(()=>[]).then(saved=>{
        for(const t of saved)remember(t.path,t.verses);
        poems=all.map(p=>({...p,words:" "+norm(p.title+" "+p.tracks.map(t=>t.info).join(" ")),tracks:p.tracks.map(t=>({...t,plain:plain(p.title+" "+t.info),arch:archiveOf(t.url),modes:archiveOf(t.url)==="golha"?modes(t.info):freeModes(t.info),singers:archiveOf(t.url)==="golha"?singers(t.info):[t.info.split("»")[0].trim()].filter(Boolean)}))}));
        const u=unify(poems.flatMap(p=>p.tracks.flatMap(t=>t.singers)));
        for(const p of poems)for(const t of p.tracks)t.singers=[...new Set(t.singers.map(u))];
        canon=u;
        find.hidden=false;tools();draw();
        fromEpubs(all,remember,t=>status.textContent=t).then(()=>refresh()).catch(()=>status.textContent="دریافت متن‌ها کامل نشد؛ دوباره وارد شوید.");
      });
    }).catch(()=>{arcs.textContent="";arcs.append(el("button","","🎙 خوانش‌ها",()=>{arcs.textContent="";msg.textContent="";reading.append(recitations())}));msg.textContent="فهرست دریافت نشد. اتصال اینترنت را بررسی کنید. ";msg.append(el("button","","تلاش دوباره",()=>{msg.textContent="در حال دریافت…";start()}))});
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
  window.atlasMusicFor=async(url,after,d)=>{try{const ix=await buildIndex(),paths=matches(ix,{url,text:""});
    if(paths.length&&after.isConnected)after.before(el("button","gm-link","🎵 آواز و موسیقی مرتبط با این شعر",()=>{
      // مصرع‌های انتخاب‌شده، وگرنه بیت اول شعر، در صفحهٔ موسیقی زرد می‌شود
      const lines=(d?.text||"").split("\n").filter(Boolean),all=plain(lines.join("")),main=mainQuery();
      const found=main.split(/[،,]+/).map(plain).some(w=>w.length>1&&all.includes(w));
      open(new Set(paths),found?main:lines.slice(0,2).join("،"));const w=[...document.querySelectorAll(".gm")].pop();if(w)w.style.zIndex=10002}))}catch{}};
  // از یک بیت (مثلاً صفحهٔ قطعهٔ شجریان): اجراهای همان شعر، وگرنه جست‌وجوی همان متن
  window.atlasMusicVerse=async(q,lines)=>{let paths=[];
    try{const ix=await buildIndex();
      for(const l of lines.filter(x=>plain(x).length>8).slice(0,4)){
        const res=await(await fetch(API+"/poems/search?term="+encodeURIComponent(l)+"&pageNumber=1&pageSize=100")).json();
        const r=res.find(x=>ix.paths.has(poemPath(x.fullUrl))&&plain(x.plainText||"").includes(plain(l)));
        if(r){paths=matches(ix,{url:r.fullUrl});break}}}catch{}
    if(paths.length)open(new Set(paths),q);else open(null,"",q);
    const w=[...document.querySelectorAll(".gm")].pop();if(w)w.style.zIndex=10002};
  window.atlasMusicData=async()=>{const{all}=await buildIndex(),list=all.flatMap(p=>p.tracks.map(t=>({poem:p.title,path:p.path,info:t.info,url:t.url,singers:archiveOf(t.url)==="golha"?singers(t.info):[t.info.split("»")[0].trim()].filter(Boolean)}))),u=unify(list.flatMap(x=>x.singers));for(const x of list)x.singers=[...new Set(x.singers.map(u))];return list};
  window.atlasPlayTrack=x=>view(x.url,{info:x.info,url:x.url},[{path:x.path,title:x.poem,tracks:[{info:x.info,url:x.url}]}]);
  async function link(grid){
    const cards=[...grid.querySelectorAll("article")].filter(a=>!a.dataset.music);
    if(!cards.length)return;
    for(const a of cards)a.dataset.music="1";
    let ix;try{ix=await buildIndex()}catch{for(const a of cards)delete a.dataset.music;return}
    for(const a of cards){
      const entry=window.atlasEntry?.(a.querySelector("[data-fav]")?.dataset.fav);
      if(!entry)continue;
      const paths=matches(ix,entry);
      if(paths.length)a.append(el("button","gm-link","🎵 آواز و موسیقی این شعر را بشنوید",()=>open(new Set(paths),mainQuery())));
    }
  }
  addEventListener("DOMContentLoaded",()=>{
    const grid=document.getElementById("entriesGrid");
    if(grid){const each=()=>{extras(grid);link(grid)};new MutationObserver(each).observe(grid,{childList:true});each()}
    document.head.append(el("style","",`.gm-home{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0;width:100%}.gm-home button{margin:0;min-height:46px}.gm-face{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;cursor:pointer}.gm-set{flex:1 1 100%}.gm-set button{margin:3px}.gm-extra{flex-wrap:wrap}.gm-rec{flex:1 1 100%}.gm button.gm-item{display:block;width:100%;text-align:right;margin:8px 0;padding:13px 16px;border-radius:14px;border:1px solid var(--border,#dfd7c8);border-right:4px solid var(--gold,#b08d57);background:var(--surface,#fffdf9);color:var(--text,#1f1d1a);line-height:1.9;box-shadow:0 2px 8px #0001}.gm-view audio{position:sticky;top:0;z-index:3;width:100%;flex-shrink:0}.gm .gm-off{display:none}.gm-view{z-index:10003!important}
.gm .gm-mini{display:none}.gm header .gm-actions{display:flex;gap:6px}.gm .gm-embed{width:100%;height:360px;flex:0 0 auto;border:0;border-radius:12px}.gm audio{width:100%;flex:0 0 auto}
.gm.gm-view.min{top:auto;bottom:8px;left:8px;right:8px;height:58px;overflow:hidden;padding:8px;border:2px solid var(--gold);border-radius:16px;box-shadow:0 8px 24px #0005}
.gm-view.min>:not(.gm-mini){position:absolute!important;left:-9999px;width:360px}
.gm.gm-view.min>.gm-mini{display:flex;align-items:center;gap:8px}.gm-mini span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.82rem;font-weight:700}
body.has-mini{padding-bottom:74px}body.has-mini .gm-up,body.has-mini [aria-label="بازگشت به بالا"]{bottom:80px!important}body.has-mini .of,body.has-mini .gm:not(.gm-view){padding-bottom:80px}
.gm-link{width:100%;border:1.5px solid var(--gold);font-weight:700}.gm .gm-tabs{display:flex;gap:4px;overflow-x:auto;margin:8px 0 0;padding-bottom:2px;border-bottom:2px solid #2c4a3e}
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
.gm.gm-view{z-index:10002;display:flex;flex-direction:column;gap:6px}.gm-now{margin:0;font-weight:700}
.gm-part{border-top:1px dashed var(--border);padding:6px 0}.gm-line{cursor:pointer;border-radius:8px}.gm-line.on{background:var(--accent-soft);font-weight:700}
.gm-line.al-hitline{background:#ffe866;color:#2a2118;font-weight:700}.gm-line.now{background:#f3dfa6;color:#2a2118;font-weight:700}.gm-extra{display:flex;gap:8px;margin-top:8px}.gm-extra button{flex:1}.gm.gm-top{z-index:10002}.gm-bar{position:sticky;top:-14px;z-index:2;background:var(--bg);display:flex;flex-wrap:wrap;gap:4px;padding:6px 0}.gm-bar .on{background:var(--accent,#2c4a3e);color:#fff}.gm-bar input{width:100%}.gm-poet{display:flex;gap:6px;align-items:center;justify-content:space-between;border:1px solid var(--border,#dfd7c8);border-radius:12px;padding:6px;margin:4px 0;background:var(--surface,#fffdf9)}.gm-poet .gm-name{flex:1;min-width:0;border:0;background:none;padding:4px;overflow-wrap:anywhere}.gm-poet button{min-width:0;max-width:100%}.gm-ok{font-size:12px}.gm-tiles,.gm-small{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.gm-small{grid-template-columns:repeat(4,minmax(0,1fr));font-size:12px}.gm-tiles .gm-poet,.gm-small .gm-poet{flex-direction:column;justify-content:center;aspect-ratio:1;margin:0;text-align:center}.gm .gm-item{display:block;width:100%;text-align:right;margin:4px 0}.gm-bio{white-space:pre-wrap;line-height:2}.gm textarea{width:100%;box-sizing:border-box;font:inherit}.gm-recbar{position:sticky;bottom:0;background:var(--bg);display:flex;gap:6px;flex-wrap:wrap;padding:8px 0}.gm-recbar button{flex:1}.gm-next{flex-basis:100%!important;font-weight:700;border:2px solid var(--gold)}
.gm-track{display:grid!important;grid-template-columns:1fr auto auto;gap:8px;align-items:center;padding:8px 10px;margin:6px 0;border:1px solid rgba(160,130,60,.3);border-radius:12px}.gm-track>button{min-width:5.5em;height:38px;margin:0;white-space:nowrap}
.gm-status{margin:6px 0;padding:8px 12px;border-radius:12px;border-inline-start:4px solid var(--gold);background:rgba(160,130,60,.12)}.gm-status:empty{display:none}
.gm .gm-card{border-radius:16px;box-shadow:0 3px 12px rgba(0,0,0,.08)}.gm .gm-chips>button,.gm .gm-tabs>button{border-radius:999px}
.gm-poem{text-align:center;font-family:'Noto Naskh Arabic',serif;line-height:2.2}`));
    const b=el("button","","🎵 شعر و موسیقی",()=>open());b.type="button";b.style.fontWeight="700";
    (document.querySelector(".hero-toolbar-right")||document.body).append(b);
        const fav=[...document.querySelectorAll("button")].find(x=>x.textContent.includes("علاقه‌مندی"));
    const mine=el("button","","🎧 خوانش‌های من",myList);mine.type="button";const top=document.querySelector(".hero-toolbar-right"),ref=top?.querySelector("button");
    if(top){const g=el("div","gm-home");for(const x of[b,mine]){x.className=ref?.className||"";x.style.fontWeight="700";g.append(x)}(top.closest(".hero-toolbar")||top).after(g)}else b.after(mine);
  });
})();
