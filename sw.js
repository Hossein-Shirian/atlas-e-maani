const C="atlas-v97";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","offline.js","crumbs.js","podcasts.js","therapy.js","reader.js","nav.js","game.js","fav.js","desk.js","music.js","redesign.js","extras.js","backup.js","lame.min.js","shajarian.js","shajarian.js?v=10","msearch.js","navaak.js","ai.js","ai.js?v=8","agnes.js","proverbs.js","searchhelp.js","agnes.js?v=2","shajarian.json?v=3"].map(u=>new Request(u,{cache:"reload"})))));});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^atlas-v\d+$/.test(n)&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.url.includes("/api/ganjoor/poet/image/")){e.respondWith(caches.open("atlas-faces").then(async c=>await c.match(r)||fetch(r).then(res=>{c.put(r,res.clone());return res})));return;}
  if(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.url)){e.respondWith(caches.open("atlas-fonts").then(async c=>await c.match(r)||fetch(r).then(res=>{c.put(r,res.clone());return res})));return;}
  // فهرست خوانندهٔ محبوب: اول از حافظه
  if(r.url.includes("shajarian.json?v=")){e.respondWith(caches.open(C).then(async c=>await c.match(r)||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res})));return;}
  if(r.method!=="GET"||r.url.endsWith(".epub")||new URL(r.url).origin!==location.origin||r.url.includes("check="))return;
  const net=()=>fetch(r.url,{cache:"no-cache"}).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy));}return res;});
  const own=o=>caches.open(C).then(c=>c.match(r,o));
  const old=()=>own().then(x=>x||own({ignoreSearch:true}));
  // فایل‌های نسخه‌دار: اول از حافظه
  if(/\.js\?v=\d+$/.test(r.url)){e.respondWith(own().then(c=>c||net().catch(old)));return;}
  // بقیه: اگر شبکه تا ۲ ثانیه جواب ندهد، نسخهٔ ذخیره‌شده
  const n=net();e.waitUntil(n.catch(()=>{}));
  e.respondWith(new Promise((ok,no)=>{const t=setTimeout(()=>old().then(c=>c&&ok(c)),4000);n.then(x=>{clearTimeout(t);ok(x)},()=>{clearTimeout(t);old().then(c=>c?ok(c):no(Error("offline")))})}));
});
