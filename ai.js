// دستیار هوش مصنوعی: Gemini، DeepSeek و OpenAI. کلیدها فقط روی همین گوشی می‌مانند.
(()=>{const K="atlas_e_maani_ai_v1",$=id=>document.getElementById(id);
const P={gemini:{n:"Gemini",m:"gemini-2.5-flash-lite",g:["به aistudio.google.com بروید و با حساب گوگل وارد شوید.","روی Get API key بزنید، کلید تازه بسازید و کپی کنید."]},
 deepseek:{n:"DeepSeek",m:"deepseek-flash",u:"https://api.deepseek.com/chat/completions",g:["به platform.deepseek.com بروید و حساب بسازید.","از بخش API keys کلید تازه بسازید و همان موقع کپی کنید.","API دیپ‌سیک پولی است؛ حساب باید اعتبار داشته باشد."]},
 openai:{n:"OpenAI",m:"gpt-4o-mini",u:"https://api.openai.com/v1/chat/completions",g:["به platform.openai.com بروید و وارد شوید.","از بخش API keys کلید تازه بسازید و کپی کنید.","API جدا از اشتراک ChatGPT است و اعتبار (Billing) می‌خواهد."]}};
const cfg=()=>{let c={};try{c=JSON.parse(localStorage.getItem(K))||{}}catch{}c.provider=P[c.provider]?c.provider:"gemini";c.keys=c.keys||{};if(c.apiKey&&!c.keys[c.provider])c.keys[c.provider]={apiKey:c.apiKey,model:c.model};return c};
const store=c=>{const a=c.keys[c.provider]||{};c.apiKey=a.apiKey||"";c.model=a.model||P[c.provider].m;localStorage.setItem(K,JSON.stringify(c))};
const use=p=>{const c=cfg();c.provider=p;store(c)};
async function ask(p,msgs){const a=cfg().keys[p]||{};if(!a.apiKey)throw Error("کلید "+P[p].n+" هنوز در تنظیمات وارد نشده است.");const model=a.model||P[p].m,g=p==="gemini";
 const r=await fetch(g?"https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(model)+":generateContent":P[p].u,{method:"POST",signal:AbortSignal.timeout(90000),headers:{"Content-Type":"application/json",...(g?{"x-goog-api-key":a.apiKey}:{Authorization:"Bearer "+a.apiKey})},body:JSON.stringify(g?{contents:msgs.map(m=>({role:m.role==="assistant"?"model":"user",parts:[{text:m.content}]}))}:{model,messages:msgs})});
 if(!r.ok)throw Error(P[p].n+" پاسخ نداد (خطای "+r.status+").");const d=await r.json(),t=g?d.candidates?.[0]?.content?.parts?.map(x=>x.text||"").join(""):d.choices?.[0]?.message?.content;if(!t)throw Error("پاسخی دریافت نشد.");return t}
const el=(t,x,f)=>{const e=document.createElement(t);if(x)e.textContent=x;if(f)e.onclick=f;if(t==="button")e.type="button";return e};
const chips=(onPick)=>{const w=el("div");w.className="ai-chips";const paint=()=>[...w.children].forEach(b=>b.classList.toggle("on",b.dataset.p===cfg().provider));for(const[p,v]of Object.entries(P)){const b=el("button",v.n,e=>{e.preventDefault();use(p);document.querySelectorAll(".ai-chips button").forEach(x=>x.classList.toggle("on",x.dataset.p===p));onPick?.(p)});b.dataset.p=p;w.append(b)}paint();return w};
function open(poem){document.getElementById("aiChat")?.remove();const o=el("div"),c=el("div"),log=el("div"),q=el("textarea"),send=el("button","ارسال"),msgs=[];o.id="aiChat";o.dir="rtl";log.className="ai-log";
 q.rows=6;q.value=(poem?poem+"\n\n":"")+"در مورد مفهوم این شعر توضیح بده.";
 const add=(x,k)=>{const d=el("div",x);d.className=k;log.append(d);log.scrollTop=log.scrollHeight;return d};
 send.onclick=async()=>{const text=q.value.trim();if(!text)return;const p=cfg().provider;send.disabled=true;const wait=add("در حال دریافت پاسخ از "+P[p].n+"…","ai-a");
  try{const t=await ask(p,[...msgs,{role:"user",content:text}]);msgs.push({role:"user",content:text},{role:"assistant",content:t});wait.before(Object.assign(el("div",text),{className:"ai-q"}));wait.textContent=t;wait.append(el("button","📋 کپی",()=>navigator.clipboard.writeText(t)));q.value="";q.rows=2;q.placeholder="پرسش بعدی…"}
  catch(e){wait.textContent=(e.message.includes("fetch")?"ارتباط برقرار نشد.":e.message)+" می‌توانید دستیار دیگری را انتخاب کنید."}send.disabled=false};
 const head=el("div");head.className="ai-head";head.append(el("strong","✨ دستیار هوش مصنوعی"),el("button","✕",()=>o.remove()));
 c.append(head,chips(),log,q,send);o.append(c);document.body.append(o)}
window.atlasAI={ask,open};
document.head.append(Object.assign(el("style"),{textContent:`#aiChat{position:fixed;inset:0;z-index:20040;background:#0009;display:grid;place-items:center;padding:10px}#aiChat>div{box-sizing:border-box;width:min(100%,560px);max-height:92dvh;display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:20px;background:var(--bg,#f6f3ec);color:var(--text,#1f1d1a);font:15px/2 Vazirmatn,sans-serif}.ai-head{display:flex;justify-content:space-between;align-items:center}.ai-log{overflow:auto;min-height:0;flex:1;display:grid;gap:8px;align-content:start}.ai-log>div{white-space:pre-wrap;border:1px solid var(--border,#dfd7c8);border-radius:12px;padding:8px 12px}.ai-q{background:var(--surface,#fffdf9)}#aiChat textarea{font:inherit;width:100%;box-sizing:border-box;border-radius:12px;padding:8px;flex:none;max-height:35dvh}#aiChat button,.ai-chips button{font:inherit;min-height:40px;border-radius:12px;border:1px solid var(--gold,#b08d57);background:var(--surface,#fffdf9);color:var(--text,#1f1d1a);padding:4px 14px;flex:none}.ai-chips{display:flex;gap:6px;margin:6px 0}.ai-chips button{flex:1}.ai-chips button.on{background:var(--gold,#b08d57)!important;color:#fff!important;font-weight:700}`}));
// تنظیمات: راهنمای هر ارائه‌دهنده و کلید جداگانه
const sel=$("aiProvider"),guide=document.querySelector("#aiModal .ai-guide-box");
const show=p=>{const a=cfg().keys[p]||{};sel.value=p;$("aiModel").value=a.model||P[p].m;$("aiKey").value=a.apiKey||"";guide.replaceChildren(el("strong","راهنمای دریافت کلید "+P[p].n+":"),...P[p].g.map((t,i)=>el("p",(i+1).toLocaleString("fa-IR")+". "+t)),el("p","کلید را پایین بچسبانید و «ذخیره» را بزنید."))};
sel.onchange=()=>show(sel.value);
$("openAiSettingsBtn").onclick=()=>{show(cfg().provider);$("aiModal").classList.add("open")};
$("saveAiBtn").onclick=()=>{const c=cfg();c.provider=sel.value;c.keys[c.provider]={apiKey:$("aiKey").value.trim(),model:$("aiModel").value.trim()};store(c);$("aiModal").classList.remove("open")};
const s=$("aiSuggestTraitsBtn");s?.before(chips());
})();
