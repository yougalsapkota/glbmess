// Keeps the menu working without internet. Raise VERSION after changing pictures or fonts.
const VERSION='menu-7fc3249a',FILES=["./", "menu.js", "fonts/fonts.css", "config.js", "rush.js", "manifest.webmanifest", "icons/icon-192.png", "fonts/anek-devanagari-500.woff2", "fonts/anek-devanagari-600.woff2", "fonts/anek-devanagari-700.woff2", "fonts/anek-devanagari-800.woff2", "fonts/anek-latin-500.woff2", "fonts/anek-latin-600.woff2", "fonts/anek-latin-700.woff2", "fonts/anek-latin-800.woff2", "art/0-0.webp", "art/0-1.webp", "art/0-2.webp", "art/0-3.webp", "art/1-0.webp", "art/1-1.webp", "art/1-2.webp", "art/1-3.webp", "art/2-0.webp", "art/2-1.webp", "art/2-2.webp", "art/2-3.webp", "art/3-0.webp", "art/3-1.webp", "art/3-2.webp", "art/3-3.webp", "art/4-0.webp", "art/4-1.webp", "art/4-2.webp", "art/4-3.webp", "art/5-0.webp", "art/5-1.webp", "art/5-2.webp", "art/5-3.webp", "art/6-0.webp", "art/6-1.webp", "art/6-2.webp", "art/6-3.webp", "art/empty.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const save=r=>{if(r.ok){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return r};
  if(/\/(art|fonts|icons)\//.test(u.pathname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(save)));
  else e.respondWith((/\.js$/.test(u.pathname)?fetch(e.request,{cache:'no-cache'}):fetch(e.request)).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
});
