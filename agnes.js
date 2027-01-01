// بخش اختصاصی Agnes AI در تنظیمات: مدل‌های متنی و ساخت تصویر
(()=>{const K="atlas_e_maani_ai_v1",modal=document.querySelector("#aiModal .modal");if(!modal)return;
const TEXT=[["agnes-3.0-flash","3.0 Flash (رایگان آزمایشی)"],["agnes-3.1-flash","3.1 Flash (رایگان آزمایشی)"],["agnes-3.0-pro","3.0 Pro (پولی)"],["agnes-3.1-pro","3.1 Pro (پولی)"],["agnes-2.5-pro","2.5 Pro (پولی)"],["agnes-2.5-pro-beta","2.5 Pro Beta (پولی)"],["agnes-2.5-pro-theta","2.5 Pro Theta (پولی)"]];
const IMG=["agnes-image-2.5-flash","agnes-image-2.1-flash","agnes-image-2.0-flash"];
const read=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return{}}};
const VID=[["agnes-video-2.5-flash","Video 2.5 Flash (رایگان آزمایشی)"],["agnes-video-2.5","Video 2.5 (پولی)"]],VK="atlas_agnes_video",API="https://apihub.agnes-ai.com";
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};
const select=list=>el("select",{},...list.map(([v,n])=>new Option(n,v)));
const key=el("input",{placeholder:"کلید API آگنس",autocomplete:"off",dir:"ltr"});key.style.webkitTextSecurity="disc";
const model=select(TEXT),imodel=select(IMG.map(m=>[m,m])),ratio=select(["1:1","3:4","4:3","9:16","16:9"].map(r=>[r,r]));
const vmodel=select(VID);vmodel.value=localStorage.getItem(VK)||VID[0][0];vmodel.onchange=()=>localStorage.setItem(VK,vmodel.value);
const prompt=el("textarea",{rows:3,placeholder:"تصویر دلخواه را توصیف کنید…"}),msg=el("p"),out=el("div");
const save=()=>{const k=key.value.trim();if(!k){msg.textContent="اول کلید API را وارد کنید.";return false}
 const c=read();c.keys=c.keys||{};c.keys.agnes={apiKey:k,model:model.value};c.on=[...new Set([...(c.on||["gemini"]),"agnes"])];c.provider="agnes";c.apiKey=k;c.model=model.value;c.v2=1;
 localStorage.setItem(K,JSON.stringify(c));return true};
const use=el("button",{type:"button",textContent:"ذخیره و استفاده در دستیار"});
use.onclick=()=>{if(!save())return;document.getElementById("openAiSettingsBtn").click();msg.textContent="Agnes فعال شد ✓"};
const make=el("button",{type:"button",textContent:"🎨 ساخت تصویر"});
make.onclick=async()=>{const k=key.value.trim(),p=prompt.value.trim();if(!k||!p){msg.textContent="کلید API و توصیف تصویر لازم است.";return}
 make.disabled=true;msg.textContent="در حال ساخت تصویر… (ممکن است تا چند دقیقه طول بکشد)";
 try{const r=await fetch("https://apihub.agnes-ai.com/v1/images/generations",{method:"POST",signal:AbortSignal.timeout(360000),headers:{"Content-Type":"application/json",Authorization:"Bearer "+k},body:JSON.stringify({model:imodel.value,prompt:p,size:"1K",ratio:ratio.value,extra_body:{response_format:"url"}})});
  if(!r.ok)throw Error("خطای "+r.status);const u=(await r.json()).data?.[0]?.url;if(!u)throw Error("تصویری دریافت نشد.");
  out.replaceChildren(el("img",{src:u,alt:p}),el("a",{href:u,target:"_blank",rel:"noopener",textContent:"باز کردن و ذخیرهٔ تصویر"}));msg.textContent=""}
 catch(e){msg.textContent="ساخت تصویر ناموفق بود: "+e.message}make.disabled=false};
const box=el("details",{className:"agnes-box"},el("summary",{textContent:"🧩 Agnes AI"}),
 el("p",{},"کلید را از ",el("a",{href:"https://www.agnes-ai.com/",target:"_blank",rel:"noopener",textContent:"agnes-ai.com"})," بگیرید. قیمت‌ها ممکن است تغییر کنند."),
 key,el("strong",{textContent:"مدل متنی"}),model,use,el("strong",{textContent:"ساخت تصویر"}),imodel,ratio,prompt,make,msg,out,el("strong",{textContent:"مدل ویدیو"}),vmodel);
box.ontoggle=()=>{if(!box.open)return;const a=read().keys?.agnes;if(a){key.value=a.apiKey||"";if(TEXT.some(t=>t[0]===a.model))model.value=a.model}};
modal.querySelector(".modal-actions").before(box);
// حالت‌های گفتگو / تصویر / ویدیو در پنجرهٔ دستیار (فقط Agnes)
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const api=async(k,path,body)=>{const r=await fetch(API+path,{method:body?"POST":"GET",signal:AbortSignal.timeout(360000),headers:{Authorization:"Bearer "+k,...(body&&{"Content-Type":"application/json"})},body:body&&JSON.stringify(body)});
 if(!r.ok)throw Error(r.status===503?"صف سرویس پر است؛ کمی بعد دوباره امتحان کنید.":"خطای "+r.status);return r.json()};
window.agnesAttach=(card,before,q)=>{
 const ratio=select([["1:1","مربع ۱:۱"],["16:9","افقی ۱۶:۹"],["3:4","عمودی ۳:۴"]]),sec=select([["5","۵ ثانیه"],["10","۱۰ ثانیه"]]);
 const bar=el("div",{className:"ag-mode"}),opts=el("div",{className:"ag-opts"},ratio,sec);
 const set=m=>{bar.dataset.m=m;[...bar.children].forEach(b=>b.classList.toggle("on",b.dataset.m===m));opts.hidden=m==="chat";sec.hidden=m!=="video";
  if(m!=="chat")q.value=q.value.replace("در مورد مفهوم این شعر توضیح بده.","").trim()};
 for(const[m,t]of[["chat","💬 گفتگو"],["image","🎨 تصویر"],["video","🎬 ویدیو"]]){const b=el("button",{type:"button",textContent:t,onclick:()=>set(m)});b.dataset.m=m;bar.append(b)}
 const wrap=el("div",{className:"ag-wrap"},bar,opts);before.before(wrap);set("chat");
 const sync=()=>{wrap.hidden=read().provider!=="agnes"};sync();card.addEventListener("click",()=>setTimeout(sync))};
window.agnesMedia=(p,text,add,send,q)=>{
 const bar=document.querySelector("#aiChat .ag-mode"),m=bar?.dataset.m;if(p!=="agnes"||!m||m==="chat")return false;
 const k=read().keys?.agnes?.apiKey,[ratio,sec]=bar.nextElementSibling.children;
 const note=add(text,"ai-q"),res=add("در حال ساخت…","ai-a");
 (async()=>{send.disabled=true;try{
  if(!k)throw Error("کلید Agnes هنوز در تنظیمات وارد نشده است.");
  let url;
  if(m==="image")url=(await api(k,"/v1/images/generations",{model:imodel.value,prompt:text,size:"1K",ratio:ratio.value,extra_body:{response_format:"url"}})).data?.[0]?.url;
  else{const model=vmodel.value,j=await api(k,"/v1/videos",{model,prompt:text,mode:"text",seconds:sec.value,size:"720P",aspect_ratio:ratio.value}),id=j.video_id||j.task_id||j.id;
   for(let i=0;i<60&&res.isConnected;i++){await wait(15000);const s=await api(k,"/agnesapi?video_id="+encodeURIComponent(id)+"&model_name="+model);
    if(s.status==="failed")throw Error("ساخت ویدیو ناموفق بود.");if(s.status==="completed"){url=s.video_url;break}
    res.textContent="در حال ساخت ویدیو… "+(s.progress?s.progress+"٪":"")+" پنجره را نبندید."}}
  if(!url)throw Error("نتیجه‌ای دریافت نشد.");
  res.replaceChildren(el(m==="image"?"img":"video",{src:url,controls:true,playsInline:true,className:"ag-media"}),el("a",{href:url,target:"_blank",rel:"noopener",textContent:"باز کردن و ذخیره"}));q.value=""
 }catch(e){res.textContent=/fetch|abort|timed/i.test(e.message)?"ارتباط با Agnes برقرار نشد.":e.message}send.disabled=false})();
 return true};
document.head.append(el("style",{textContent:`.agnes-box{border:1px solid var(--gold,#b08d57);border-radius:12px;padding:8px 12px;margin:10px 0}.agnes-box summary{font-weight:700;min-height:36px;cursor:pointer}.agnes-box :is(input,select,textarea,button){box-sizing:border-box;width:100%;min-height:42px;margin:4px 0;font:inherit;border-radius:10px;border:1px solid var(--border,#dfd7c8);background:var(--surface,#fffdf9);color:var(--text,#1f1d1a);padding:6px 10px}.agnes-box img,.ag-media{width:100%;border-radius:12px;margin-top:8px}.ag-wrap,.ag-wrap[hidden],.ag-opts[hidden],.ag-opts [hidden]{flex:none}.ag-wrap[hidden],.ag-opts[hidden],.ag-opts [hidden]{display:none}.ag-mode,.ag-opts{display:flex;gap:6px;margin-top:4px}.ag-mode button{flex:1}.ag-mode button.on{background:var(--gold,#b08d57)!important;color:#fff!important}.ag-opts select{flex:1;min-height:38px;border-radius:10px;font:inherit}`}));
})();
