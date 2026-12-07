/* Partage des résultats entre le téléphone du fils et l'iPhone de papa, sans compte ni mot de passe.
   Ce qui est partagé : les plateaux (u11-<date> : scores, lieu, souvenir, mes stats) et le carnet (carnet-<date>).
   - Tout est chiffré (AES-GCM) avec une clé secrète que seuls les deux téléphones connaissent :
     dans cle.js sur Android (mis dans l'APK, jamais publié), donnée une fois par QR code (#cle=…) sur l'iPhone.
   - Un changement part tout de suite par ntfy.sh (messagerie gratuite, chiffrée ici, gardée 12 h là-bas).
   - Toutes les heures, une tâche GitHub (.github/workflows/garde.yml) range tout dans donnees.enc sur ce site : rien ne se perd.
   Chaque clé a sa date de modification : la plus récente gagne. */
(function(){
const RE=/^(u11-\d{4}-\d\d-\d\d|carnet-\d{4}-\d\d-\d\d)$/;
const SITE="https://mguignebert.github.io/foot-u11/donnees.enc";
const LS=window.localStorage,raw=Storage.prototype.setItem;
const getJ=(k,d)=>{try{return JSON.parse(LS.getItem(k)||"null")??d}catch{return d}};
const setJ=(k,v)=>raw.call(LS,k,JSON.stringify(v));

// la clé arrive par le QR code : on la garde et on l'efface de l'adresse
const m=location.hash.match(/^#cle=([A-Za-z0-9_-]{40,})$/);
if(m){raw.call(LS,"sync-cle",m[1]);history.replaceState(null,"",location.pathname+location.search+"#calendrier");setTimeout(()=>toast("✅ Téléphone relié : les résultats arrivent tout seuls"),800)}
const cle=()=>window.SYNC_CLE||LS.getItem("sync-cle")||"";

/* ---------- chiffrement ---------- */
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const unb64u=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
let K=null;
async function keys(){
  if(K&&K.s===cle())return K;
  const s=cle(),bytes=unb64u(s);
  const aes=await crypto.subtle.importKey("raw",bytes,"AES-GCM",false,["encrypt","decrypt"]);
  const h=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("foot-u11-sujet:"+s)));
  K={s,aes,topic:"fu11-"+[...h.slice(0,12)].map(x=>x.toString(16).padStart(2,"0")).join("")};
  return K;
}
async function enc(obj){const {aes}=await keys(),iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},aes,new TextEncoder().encode(JSON.stringify(obj)));
  const out=new Uint8Array(12+ct.byteLength);out.set(iv);out.set(new Uint8Array(ct),12);return b64u(out)}
async function dec(s){const {aes}=await keys(),b=unb64u(s.trim());
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},aes,b.slice(12))))}

/* ---------- chaque changement d'un plateau ou du carnet est daté, puis envoyé ---------- */
let applying=false,timer=0;
const ts=()=>getJ("sync-ts",{});
Storage.prototype.setItem=function(k,v){
  raw.call(this,k,v);
  if(this===LS&&!applying&&RE.test(k)){const t=ts();t[k]=Date.now();setJ("sync-ts",t);clearTimeout(timer);timer=setTimeout(sync,2000)}
};

function toast(t){if(window.Carte&&Carte.toast)Carte.toast(t)}
function etat(o){setJ("sync-etat",Object.assign(getJ("sync-etat",{}),o));const el=document.getElementById("sync-line");if(el)el.innerHTML=line()}
const MOIS=["janv.","févr.","mars","avril","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
const fmtD=k=>{const [y,mo,d]=k.slice(-10).split("-").map(Number);return d+" "+MOIS[mo-1]};

// ce qui est en ligne : le rangement du site + les messages des 12 dernières heures
async function lireDistant(){
  const {topic}=await keys(),d={};
  const prendre=x=>{for(const [k,e] of Object.entries((x&&x.d)||{})) if(RE.test(k)&&e&&(!d[k]||e.t>d[k].t)) d[k]=e};
  const r=await fetch(SITE+"?t="+Date.now(),{cache:"no-store"});
  if(r.ok){const t=(await r.text()).trim();if(t)try{prendre(await dec(t))}catch{}}
  const n=await fetch("https://ntfy.sh/"+topic+"/json?poll=1&since=all",{cache:"no-store"});
  if(!n.ok) throw new Error("ntfy "+n.status);
  for(const l of (await n.text()).split("\n")){if(!l.trim())continue;let j;try{j=JSON.parse(l)}catch{continue}
    if(j.event==="message"&&j.message)try{prendre(await dec(j.message))}catch{}}
  return d;
}

let busy=false,again=false;
async function sync(){
  if(!cle()||!navigator.onLine||!window.crypto||!crypto.subtle)return;
  if(busy){again=true;return}busy=true;
  try{
    const dist=await lireDistant(),t=ts(),sent=getJ("sync-sent",{}),recus=[],envoi={};
    const cles=new Set(Object.keys(dist));
    for(let i=0;i<LS.length;i++){const k=LS.key(i);if(RE.test(k))cles.add(k)}
    applying=true;
    for(const k of cles){
      const L=t[k]||(LS.getItem(k)!=null?1:0),R=(dist[k]||{}).t||0;
      if(R>L){raw.call(LS,k,dist[k].v);t[k]=R;recus.push(k)}
      else if(L>R&&L>(sent[k]||0)) envoi[k]={t:L,v:LS.getItem(k)};
    }
    applying=false;setJ("sync-ts",t);
    if(recus.length){
      const sc=recus.filter(k=>k.startsWith("u11-")).sort();
      if(sc.length) toast("📲 Résultats reçus : plateau du "+sc.map(fmtD).join(", "));
      if(typeof renderAll==="function")try{renderAll()}catch{}
      if(typeof route==="function"&&!/^#(cle=|carnet-|stats-)/.test(location.hash))try{route()}catch{}
    }
    // envoi par paquets (un message ntfy fait au plus 4 Ko)
    const {topic}=await keys();let paquet={},taille=0;
    const partir=async()=>{if(!Object.keys(paquet).length)return;
      const r=await fetch("https://ntfy.sh/"+topic,{method:"POST",body:await enc({d:paquet})});
      if(!r.ok) throw new Error("envoi "+r.status);
      for(const [k,e] of Object.entries(paquet)) sent[k]=e.t;setJ("sync-sent",sent);paquet={};taille=0};
    for(const [k,e] of Object.entries(envoi)){const n=k.length+e.v.length+30;if(taille+n>2600)await partir();paquet[k]=e;taille+=n}
    await partir();
    etat({ok:Date.now(),err:""});
  }catch(e){applying=false;etat({err:navigator.onLine?"serveur injoignable":"pas de réseau",at:Date.now()})}
  finally{busy=false;if(again){again=false;setTimeout(sync,500)}}
}
function line(){
  if(!cle()) return "🔗 Pas encore relié à l'autre téléphone";
  const e=getJ("sync-etat",{});
  if(e.err) return "⚠️ Partage : "+e.err+" · nouvel essai bientôt";
  if(!e.ok) return "🔄 Partage en cours…";
  const min=Math.round((Date.now()-e.ok)/60000);
  return "🔄 Résultats partagés avec "+(window.SYNC_CLE?"papa":"le téléphone du joueur")+" · "+(min<1?"à l'instant":min<60?"il y a "+min+" min":"il y a "+Math.round(min/60)+" h");
}
addEventListener("visibilitychange",()=>{if(!document.hidden)sync()});
addEventListener("online",()=>sync());
setInterval(()=>{if(!document.hidden)sync()},60000);
setTimeout(sync,1200);
window.Sync={sync,line,relie:()=>!!cle(),_dec:dec,_enc:enc,_keys:keys};
})();
