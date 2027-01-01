// دستیار هوش مصنوعی: Gemini، DeepSeek و OpenAI. کلیدها فقط روی همین گوشی می‌مانند.
(()=>{const K="atlas_e_maani_ai_v1",$=id=>document.getElementById(id);
const P={gemini:{n:"Gemini",free:1,m:"gemini-3.5-flash-lite",g:["به aistudio.google.com بروید و با حساب گوگل وارد شوید.","روی Get API key بزنید، کلید تازه بسازید و کپی کنید."]},
 groq:{n:"Groq",free:1,m:"openai/gpt-oss-120b",u:"https://api.groq.com/openai/v1/chat/completions",g:["به console.groq.com بروید و حساب بسازید.","از بخش API Keys کلید تازه بسازید و همان موقع کپی کنید."]},
 openrouter:{n:"OpenRouter",free:1,m:"openrouter/free",u:"https://openrouter.ai/api/v1/chat/completions",g:["به openrouter.ai بروید و حساب بسازید.","از بخش Keys کلید تازه بسازید و همان موقع کپی کنید."]},
 agnes:{n:"Agnes AI",free:1,m:"agnes-3.0-flash",u:"https://apihub.agnes-ai.com/v1/chat/completions",g:["به agnes-ai.com بروید و حساب بسازید.","در کنسول، بخش API Key، کلید تازه بسازید و کپی کنید."]},
 deepseek:{n:"DeepSeek",m:"deepseek-flash",u:"https://api.deepseek.com/chat/completions",g:["به platform.deepseek.com بروید و حساب بسازید.","از بخش API keys کلید تازه بسازید و همان موقع کپی کنید.","از بخش Top up حساب را شارژ کنید."]},
 openai:{n:"OpenAI",m:"gpt-4o-mini",u:"https://api.openai.com/v1/chat/completions",g:["به platform.openai.com بروید و وارد شوید.","از بخش API keys کلید تازه بسازید و کپی کنید.","API جدا از اشتراک ChatGPT است و اعتبار (Billing) می‌خواهد."]}};
const D={...P},GURL="https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent";
// پیام کوچک شیشه‌ای برای سرویس‌های پولی
const paid=p=>{if(P[p].free||P[p].custom||cfg().keys[p]?.apiKey)return;document.getElementById("aiPaid")?.remove();const d=document.createElement("div");d.id="aiPaid";d.dir="rtl";d.textContent="💳 برای استفاده از "+P[p].n+" باید کلید آن خریداری شود.";d.onclick=()=>d.remove();document.body.append(d);setTimeout(()=>d.remove(),3500)};
const cfg=()=>{let c={};try{c=JSON.parse(localStorage.getItem(K))||{}}catch{}for(const p in D)P[p]={...D[p],...c.edit?.[p]};for(const x of c.custom||[])P[x.id]={n:x.n,m:x.m,u:x.u,custom:1,g:["دستیار دستی شما: "+x.u]};c.on=["gemini",...(c.on||[]).filter(p=>p!=="gemini"&&P[p])];c.provider=c.on.includes(c.provider)?c.provider:"gemini";c.keys=c.keys||{};if(c.apiKey&&!c.keys[c.provider])c.keys[c.provider]={apiKey:c.apiKey,model:c.model};for(const a of Object.values(c.keys))if(a.model==="gemini-2.5-flash-lite")a.model=P.gemini.m;if(!c.v2){c.v2=1;c.provider="gemini";store(c)}return c};
const store=c=>{const a=c.keys[c.provider]||{};c.apiKey=a.apiKey||"";c.model=a.model||P[c.provider].m;localStorage.setItem(K,JSON.stringify(c))};
const next=p=>{const l=cfg().on;return l.length>1?l[(l.indexOf(p)+1)%l.length]:null};
const use=p=>{const c=cfg();c.provider=p;store(c);paid(p)};
async function ask(p,msgs){try{return await call(p,msgs)}catch(e){const m=/fetch|abort|timed/i.test(e.message)?"ارتباط با "+P[p].n+" برقرار نشد.":e.message;const n=next(p);throw Error(m+(n?" پیشنهاد: "+P[n].n+" را امتحان کنید.":""))}}
async function call(p,msgs){const a=cfg().keys[p]||{};if(!a.apiKey)throw Error("کلید "+P[p].n+" هنوز در تنظیمات وارد نشده است.");const model=a.model||P[p].m,g=p==="gemini";
 const r=await fetch(g?(P[p].u||GURL).replace("{model}",encodeURIComponent(model)):P[p].u,{method:"POST",signal:AbortSignal.timeout(90000),headers:{"Content-Type":"application/json",...(g?{"x-goog-api-key":a.apiKey}:{Authorization:"Bearer "+a.apiKey})},body:JSON.stringify(g?{contents:msgs.map(m=>({role:m.role==="assistant"?"model":"user",parts:[{text:m.content}]}))}:{model,messages:msgs})});
 if(!r.ok){let why="";try{const j=await r.json(),e=(Array.isArray(j)?j[0]:j).error;why=String(e?.message||e||"").slice(0,200)}catch{}throw Error(P[p].n+" پاسخ نداد (خطای "+r.status+")"+(why?": "+why:"")+".")}const d=await r.json(),t=g?d.candidates?.[0]?.content?.parts?.map(x=>x.text||"").join(""):d.choices?.[0]?.message?.content;if(!t)throw Error("پاسخی دریافت نشد.");return t}
const el=(t,x,f)=>{const e=document.createElement(t);if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const chips=(onPick)=>{const w=el("div");w.className="ai-chips";const paint=()=>[...w.children].forEach(b=>b.classList.toggle("on",b.dataset.p===cfg().provider));for(const p of cfg().on){const v=P[p],b=el("button",v.n,e=>{e.preventDefault();use(p);document.querySelectorAll(".ai-chips button").forEach(x=>x.classList.toggle("on",x.dataset.p===p));onPick?.(p)});b.dataset.p=p;b.append(Object.assign(document.createElement("small"),{textContent:v.custom?" AI+":v.free?" رایگان":" پولی"}));w.append(b)}paint();return w};
function open(poem){document.getElementById("aiChat")?.remove();const o=el("div"),c=el("div"),log=el("div"),q=el("textarea"),send=el("button","ارسال"),msgs=[];o.id="aiChat";o.dir="rtl";log.className="ai-log";
 q.rows=6;q.value=poem?poem+"\n\nدر مورد مفهوم این شعر توضیح بده.":"";q.placeholder="شعر یا پرسش خود را بنویسید…";
 const add=(x,k)=>{const d=el("div",x);d.className=k;log.append(d);log.scrollTop=log.scrollHeight;return d};
 send.onclick=async()=>{const text=q.value.trim();if(!text)return;const p=cfg().provider;if(window.agnesMedia?.(p,text,add,send,q))return;send.disabled=true;const wait=add("در حال دریافت پاسخ از "+P[p].n+"…","ai-a");
  try{const t=await ask(p,[...msgs,{role:"user",content:text}]);msgs.push({role:"user",content:text},{role:"assistant",content:t});wait.before(Object.assign(el("div",text),{className:"ai-q"}));wait.textContent=t;wait.append(el("button","📋 کپی",()=>navigator.clipboard.writeText(t)));q.value="";q.rows=2;q.placeholder="پرسش بعدی…"}
  catch(e){const n=next(p);wait.textContent=e.message;if(n)wait.append(el("button","امتحان با "+P[n].n,()=>{use(n);document.querySelectorAll(".ai-chips button").forEach(x=>x.classList.toggle("on",x.dataset.p===n));wait.remove();send.disabled=false;send.click()}))}send.disabled=false};
 const head=el("div");head.className="ai-head";head.append(el("strong","✨ دستیار هوش مصنوعی"),el("button","✕",()=>o.remove()));
 c.append(head,chips(),log,q,send);o.append(c);document.body.append(o);window.agnesAttach?.(c,log,q)}
window.atlasAI={ask,open};
document.head.append(Object.assign(el("style"),{textContent:`#aiChat{position:fixed;inset:0;z-index:20040;background:#0009;display:grid;place-items:center;padding:10px}#aiChat>div{box-sizing:border-box;width:min(100%,560px);max-height:92dvh;display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:20px;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);font:15px/2 Vazirmatn,sans-serif}.ai-head{display:flex;justify-content:space-between;align-items:center}.ai-log{overflow:auto;min-height:0;flex:1;display:grid;gap:8px;align-content:start}.ai-log>div{white-space:pre-wrap;border:1px solid var(--border,#dfd7c8);border-radius:12px;padding:8px 12px}.ai-q{background:var(--surface,#fffdf9)}#aiChat textarea{font:inherit;width:100%;box-sizing:border-box;border-radius:12px;padding:8px;flex:none;max-height:35dvh}#aiChat button,.ai-chips button{font:inherit;min-height:40px;border-radius:12px;border:1px solid var(--gold,#b08d57);background:var(--surface,#fffdf9);color:var(--text,#1f1d1a);padding:4px 14px;flex:none}#aiPaid{position:fixed;top:18%;left:50%;transform:translateX(-50%);z-index:20060;width:max-content;max-width:86vw;padding:8px 14px;border-radius:14px;font:13px/1.9 Vazirmatn,sans-serif;color:#fff;background:rgba(31,58,49,.78);backdrop-filter:blur(12px);border:1px solid #fff5;text-align:center}.ai-chips small{font-size:10px;opacity:.75;display:block;line-height:1.2}.ai-pick{display:grid;gap:4px;margin-bottom:10px}.ai-pick label{display:flex;align-items:center;gap:8px;min-height:40px}.ai-pick label input{width:20px!important;height:20px;flex:none}.ai-edit{display:grid;gap:4px;border:1px solid var(--gold,#b08d57);border-radius:12px;padding:8px}.ai-edit[hidden]{display:none}.ai-edit input{width:100%;box-sizing:border-box;min-height:40px}.ai-pick label>span{flex:1}.ai-pick details input{width:100%;box-sizing:border-box;margin:4px 0}#aiModal .modal{max-height:90dvh;overflow:auto}.ai-chips{flex-wrap:wrap;display:flex;gap:6px;margin:6px 0}.ai-chips button{flex:1 1 28%;padding:4px 2px}.ai-chips button.on{background:var(--gold,#b08d57)!important;color:#fff!important;font-weight:700}`}));
// تنظیمات: راهنمای هر ارائه‌دهنده و کلید جداگانه
const sel=$("aiProvider"),guide=document.querySelector("#aiModal .ai-guide-box");
const show=p=>{const a=cfg().keys[p]||{};sel.value=p;$("aiModel").value=a.model||P[p].m;$("aiKey").value=a.apiKey||"";guide.replaceChildren(el("p",P[p].custom?"➕ دستیار دستی (هزینه با سرویس خودتان)":P[p].free?"🟢 رایگان (با سقف درخواست)":"💳 پولی (نیاز به خرید اعتبار)"),el("strong","راهنمای دریافت کلید "+P[p].n+":"),...P[p].g.map((t,i)=>el("p",(i+1).toLocaleString("fa-IR")+". "+t)),el("p","کلید را پایین بچسبانید و «ذخیره» را بزنید."))};
const box=el("div");box.className="ai-pick";guide.before(box);
// فرم ویرایش نام، نشانی، مدل و کلید هر دستیار
const editForm=p=>{const c=cfg(),v=P[p],a=c.keys[p]||{},w=el("div");w.className="ai-edit";w.hidden=true;
 const f=[["نام دستیار",v.n],["نشانی API (URL)",v.u||(p==="gemini"?GURL:"")],["نام مدل",a.model||v.m],["کلید API",a.apiKey||""]].map(([h,x],i)=>{const l=el("span",h),e=el("input");e.value=x;e.dir=i?"ltr":"rtl";e.autocomplete="off";if(i===3)e.style.webkitTextSecurity="disc";w.append(l,e);return e}),msg=el("p");
 w.append(el("button","ذخیرهٔ تغییرات",()=>{const[n,u,m,k]=f.map(e=>e.value.trim());if(!n||!m||!u.startsWith("https://")){msg.textContent="نام و مدل را پر کنید؛ نشانی باید با https شروع شود.";return}
  const d=cfg();if(v.custom)d.custom=d.custom.map(y=>y.id===p?{id:p,n,u,m}:y);else d.edit={...d.edit,[p]:{n,u}};d.keys[p]={apiKey:k,model:m};store(d);cfg();redraw();show(cfg().provider);refresh()}));
 if(!v.custom)w.append(el("button","بازگشت به پیش‌فرض",()=>{const d=cfg();delete d.edit?.[p];if(d.keys[p])delete d.keys[p].model;P[p]={...D[p]};store(d);redraw();show(cfg().provider);refresh()}));
 w.append(el("small","کلید شما به همین نشانی فرستاده می‌شود؛ فقط نشانی مطمئن وارد کنید."),msg);return w};
const redraw=()=>{const c=cfg();sel.replaceChildren(...c.on.map(p=>new Option(P[p].n,p)));
 const rows=Object.entries(P).map(([p,v])=>{const l=el("label"),t=el("input");t.type="checkbox";t.checked=c.on.includes(p);t.disabled=p==="gemini";
  t.onchange=()=>{const d=cfg();d.on=t.checked?[...d.on,p]:d.on.filter(y=>y!==p);if(!d.on.includes(d.provider))d.provider="gemini";store(d);redraw();show(t.checked?p:cfg().provider);if(t.checked)paid(p);refresh()};
  l.append(t,el("span",v.n+(p==="gemini"?" (پیش‌فرض، رایگان)":v.custom?" (AI+)":v.free?" (رایگان)":" (پولی)")));
  if(v.custom)l.append(el("button","🗑",e=>{e.preventDefault();const d=cfg();d.custom=d.custom.filter(y=>y.id!==p);d.on=d.on.filter(y=>y!==p);delete d.keys[p];delete P[p];if(d.provider===p)d.provider="gemini";store(d);redraw();show(cfg().provider);refresh()}));const form=editForm(p);l.append(el("button","✏️",e=>{e.preventDefault();form.hidden=!form.hidden}));return[l,form]}).flat();
 const plus=el("details"),f=["نام دستیار","نشانی API (…/chat/completions)","نام مدل","کلید API"].map((h,i)=>{const e=el("input");e.placeholder=h;e.dir=i?"ltr":"rtl";e.autocomplete="off";if(i===3)e.style.webkitTextSecurity="disc";return e}),msg=el("p");
 plus.append(el("summary","➕ AI+ (افزودن دستیار دلخواه)"),el("p","فقط سرویس‌های سازگار با OpenAI. کلید شما به همین نشانی فرستاده می‌شود؛ فقط نشانی مطمئن وارد کنید."),...f,el("button","افزودن",()=>{const[n,u,m,k]=f.map(e=>e.value.trim());if(!n||!m||!k||!u.startsWith("https://")){msg.textContent="همهٔ خانه‌ها را پر کنید؛ نشانی باید با https شروع شود.";return}
  const d=cfg(),id="x"+Date.now();d.custom=[...(d.custom||[]),{id,n,u,m}];P[id]={n,m,u,custom:1,g:["دستیار دستی شما: "+u]};d.on.push(id);d.keys[id]={apiKey:k,model:m};d.provider=id;store(d);redraw();show(id);refresh()}),msg);
 box.replaceChildren(el("strong","دستیارهای فعال در سایت:"),...rows,plus)};
const refresh=()=>document.querySelectorAll(".ai-chips").forEach(w=>w.replaceWith(chips()));
sel.onchange=()=>{show(sel.value);paid(sel.value)};
$("openAiSettingsBtn").onclick=()=>{redraw();show(cfg().provider);$("aiModal").classList.add("open")};
$("saveAiBtn").onclick=()=>{const c=cfg();c.provider=sel.value;c.keys[c.provider]={apiKey:$("aiKey").value.trim(),model:$("aiModel").value.trim()};store(c);$("aiModal").classList.remove("open")};
const s=$("aiSuggestTraitsBtn");s?.before(chips());
})();

// دکمهٔ دستیار در همهٔ صفحه‌های شعر، و کاشی آن در مخزن شخصی
(()=>{
document.head.append(Object.assign(document.createElement("style"),{textContent:`.ai-open{box-sizing:border-box;display:block;width:100%;min-height:46px;margin:8px 0;padding:4px 8px;border-radius:12px;border:1px solid var(--gold,#b08d57);background:none;color:inherit;font:700 14px/1.8 Vazirmatn,sans-serif;text-align:center;cursor:pointer;flex:none}
#rdPersonal{grid-template-columns:repeat(4,minmax(0,1fr))!important;align-items:stretch!important}`}));
const text=nodes=>[...nodes].map(n=>n.textContent.trim()).filter(Boolean).join("\n");
const put=(after,get,inside)=>{if(after.atlasAiBtn?.isConnected||after.nextElementSibling?.classList.contains("ai-open"))return;
  const b=document.createElement("button");b.type="button";b.className="ai-open";b.textContent="✨ دستیار هوش مصنوعی";
  b.onclick=e=>{e.preventDefault();e.stopPropagation();window.atlasAI.open(get())};after.atlasAiBtn=b;if(inside)after.append(b);else after.after(b)};
const each=(q,f)=>document.querySelectorAll(q).forEach(f);
const sync=()=>{
  // آثار شاعران و پسندها
  each(".al-poem:not(.poem)",p=>{if(p.querySelector(".al-line"))put(p,()=>text(p.querySelectorAll(".al-line")),true)});
  // شعر و موسیقی: متن یک‌جا (خط‌های gm-line) یا خط‌به‌خط (gm-poem پشت سر هم)
  each(".gm-poem",p=>{
    if(p.querySelector(".gm-line"))return put(p,()=>text(p.querySelectorAll(".gm-line")));
    if(p.children.length||p.nextElementSibling?.classList.contains("gm-poem")||!p.textContent.trim()||/^(در حال|دریافت|متنی)/.test(p.textContent.trim()))return;
    put(p,()=>{const l=[p];while(l[0].previousElementSibling?.matches(".gm-poem"))l.unshift(l[0].previousElementSibling);return text(l)})});
  // فال حافظ
  each(".fal .sheet",s=>{if(!s.querySelector(":scope>.ai-open")){const end=s.lastElementChild;if(end)put(end,()=>text(s.querySelectorAll(":scope>h3,:scope>div:not([class]):not(:has(*))")))}});
  // شعردرمانی: بیت‌ها و متن کامل
  each("#th .th-v",v=>put(v,()=>v.textContent.trim()));
  each(".ax-fullpoem",v=>{if(!/^در حال/.test(v.textContent))put(v,()=>v.textContent.trim())});
  // بازی با شعر: فقط نمایش شعر، نه پرسش‌ها
  each("#gg .paper",p=>put(p,()=>text(p.querySelectorAll(".poem-line"))));
  // مخزن شخصی
  const box=document.getElementById("rdTools");
  if(box&&!document.getElementById("rdAi")){const b=document.createElement("button");b.type="button";b.id="rdAi";b.className="rd-tile";
    b.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4zM12 7.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/></svg><span>هوش مصنوعی</span>';
    b.onclick=()=>window.atlasAI.open("");box.before(b)}
};
let wait;new MutationObserver(()=>{if(!wait)wait=setTimeout(()=>{wait=0;sync()},150)}).observe(document.body,{childList:true,subtree:true});
sync();
})();
