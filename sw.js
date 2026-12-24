/* Saitenzoo: Offline-Betrieb. Die App-Datei kommt zuerst aus dem Netz (damit Updates sofort da sind),
   ohne Netz aus dem Speicher. Stimme, Bilder und Schrift werden einmal geladen und dann aus dem Speicher genommen. */
const V='saitenzoo-0.108',VC='saitenzoo-stimme';
const CORE=['./','index.html','app.css','app.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','apple-touch-icon.png'];
/* 'reload': am Zwischenspeicher des Browsers vorbei, sonst landet die alte Fassung im neuen Offline-Speicher */
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
/* Die Stimme liegt in einem eigenen Speicher, den ein Update nicht löscht. Aus älteren Speichern wird sie vorher umgezogen. */
async function keepVoice(old){const c=await caches.open(old),vc=await caches.open(VC);for(const q of await c.keys())if(/\/(names-)?grady\.mp3$/.test(new URL(q.url).pathname)&&!(await vc.match(q))){const r=await c.match(q);if(r)await vc.put(q,r)}}
/* Dateien der früheren Stimme (Thorsten) passen nicht zu den neuen Satzpositionen und werden entfernt. */
async function dropOldVoice(){const vc=await caches.open(VC);for(const q of await vc.keys())if(/\/(voice|names)\.mp3$/.test(new URL(q.url).pathname))await vc.delete(q)}
self.addEventListener('activate',e=>{e.waitUntil(dropOldVoice().catch(()=>{}).then(()=>caches.keys()).then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==VC).map(k=>keepVoice(k).catch(()=>{}).then(()=>caches.delete(k))))).then(()=>self.clients.claim()))});
const put=async(req,res)=>{if(!res||res.status!==200)return;const c=await caches.open(V);await c.put(req,res)};
async function netFirst(req){try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),4000);const r=await fetch(req,{signal:ctl.signal});clearTimeout(t);if(r.ok)put(new Request('index.html'),r.clone());return r}
 catch(e){const c=await caches.open(V);return (await c.match('index.html'))||(await c.match('./'))||Response.error()}}
/* App-Code (app.js, app.css): zuerst aus dem Netz, damit Updates sofort da sind, ohne Netz aus dem Speicher */
async function netFirstAsset(req,key){try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),5000);const r=await fetch(req,{signal:ctl.signal});clearTimeout(t);if(r.ok){const c=await caches.open(V);c.put(key,r.clone())}return r}catch(e){const c=await caches.open(V);return (await c.match(key))||(await c.match(req,{ignoreSearch:true}))||Response.error()}}
async function cacheFirst(req,dropOld){const c=await caches.open(VC);const hit=await c.match(req);if(hit)return hit;const any=await caches.match(req);if(any){c.put(req,any.clone());return any}const r=await fetch(req);if(r.status===200){if(dropOld){const p=new URL(req.url).pathname;for(const k of await c.keys())if(new URL(k.url).pathname===p&&k.url!==req.url)c.delete(k)}c.put(req,r.clone())}return r}
async function swr(req){const c=await caches.open(V);const hit=await c.match(req);const net=fetch(req).then(r=>{if(r.status===200||r.type==='opaque')c.put(req,r.clone());return r}).catch(()=>hit);return hit||net}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/'))return e.respondWith(netFirst(r));
  const nm=u.pathname.split('/').pop();if(nm==='app.js'||nm==='app.css')return e.respondWith(netFirstAsset(r,nm));
  if(/\.(mp3)$/.test(u.pathname))return e.respondWith(cacheFirst(r,true));
  if(/\.(png|svg|webmanifest)$/.test(u.pathname))return e.respondWith(swr(r));
  return}
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')return e.respondWith(swr(r))});
