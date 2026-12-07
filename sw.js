/* Mode hors ligne : on prend la version en ligne si possible (pour avoir les mises à jour),
   sinon celle gardée sur le téléphone. */
const CACHE="foot-u11-v25";
const FILES=["./","index.html","coach.js","coach.css","jardin.js","bonhomme.js","extras.js","plus.js","duels.js","home.js","quiz.js","clubs.js","ronaldinho.js","carnet.js","stats.js","sync.js","programme.js","album.js","famille.js","theme.css","home.css",
  "manifest.webmanifest","apple-touch-icon-fcrn.png","icon-fcrn-192.png","icon-fcrn-512.png","fcrn.png"];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  const same=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!same&&!font)return; // la météo passe directement par internet
  if(u.pathname.endsWith("donnees.enc"))return; // les résultats partagés : toujours frais
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const cached=await c.match(r,{ignoreSearch:true})||(r.mode==="navigate"?await c.match("./"):undefined);
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque"))c.put(r,res.clone());return res});
    if(!cached)return net.catch(()=>Response.error());
    if(font)return cached;
    // réseau lent au stade : au bout de 3 s on prend la version du téléphone
    return Promise.race([net.catch(()=>cached),new Promise(ok=>setTimeout(()=>ok(cached),3000))]);
  })());
});
