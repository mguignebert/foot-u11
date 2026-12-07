/* Partage des résultats entre le téléphone du fils et l'iPhone de papa.
   Les plateaux (u11-<date> : scores, lieu, souvenir, mes stats) et le carnet (carnet-<date>) sont copiés dans un fichier
   d'un dépôt GitHub privé. Chaque téléphone envoie ce qu'il a changé et reprend ce que l'autre a changé (le plus récent gagne).
   La clé d'accès : sur Android, dans cle.js (mis dans l'APK, jamais publié) ; sur iPhone, donnée une fois par le QR code (#cle=…). */
(function(){
const API="https://api.github.com/repos/mguignebert/foot-u11-donnees/contents/resultats.json";
const RE=/^(u11-\d{4}-\d\d-\d\d|carnet-\d{4}-\d\d-\d\d)$/;
const LS=window.localStorage,raw=Storage.prototype.setItem;
const getJ=(k,d)=>{try{return JSON.parse(LS.getItem(k)||"null")??d}catch{return d}};
const setJ=(k,v)=>raw.call(LS,k,JSON.stringify(v));

// la clé arrive par le QR code : on la garde et on l'efface de l'adresse
const m=location.hash.match(/^#cle=([A-Za-z0-9_]+)$/);
if(m){raw.call(LS,"sync-cle",m[1]);history.replaceState(null,"",location.pathname+location.search+"#calendrier");setTimeout(()=>toast("✅ Téléphone relié : les résultats arrivent tout seuls"),800)}
const cle=()=>window.SYNC_CLE||LS.getItem("sync-cle")||"";

// chaque changement d'un plateau ou du carnet est daté, puis envoyé
let applying=false,timer=0;
const ts=()=>getJ("sync-ts",{});
Storage.prototype.setItem=function(k,v){
  raw.call(this,k,v);
  if(this===LS&&!applying&&RE.test(k)){const t=ts();t[k]=Date.now();setJ("sync-ts",t);clearTimeout(timer);timer=setTimeout(sync,2500)}
};

const b64e=s=>btoa(unescape(encodeURIComponent(s))),b64d=s=>decodeURIComponent(escape(atob(s.replace(/\s/g,""))));
const head=()=>({Authorization:"Bearer "+cle(),Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"});
function toast(t){if(window.Carte&&Carte.toast)Carte.toast(t)}
function etat(o){setJ("sync-etat",Object.assign(getJ("sync-etat",{}),o));const el=document.getElementById("sync-line");if(el)el.innerHTML=line()}
const MOIS=["janv.","févr.","mars","avril","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
const fmtD=k=>{const [y,mo,d]=k.slice(-10).split("-").map(Number);return d+" "+MOIS[mo-1]};

let busy=false,again=false;
async function sync(){
  if(!cle()||!navigator.onLine)return;
  if(busy){again=true;return}busy=true;
  try{
    for(let essai=0;essai<3;essai++){
      const r=await fetch(API+"?ref=main",{headers:head(),cache:"no-store"});
      if(r.status===401||r.status===403){etat({err:"clé refusée",at:Date.now()});return}
      let sha=null,dist={v:1,d:{}};
      if(r.ok){const j=await r.json();sha=j.sha;try{dist=JSON.parse(b64d(j.content))}catch{}}
      else if(r.status!==404){etat({err:"réseau ("+r.status+")",at:Date.now()});return}
      dist.d=dist.d||{};
      const t=ts(),recus=[];let aEnvoyer=false;
      const cles=new Set(Object.keys(dist.d));
      for(let i=0;i<LS.length;i++){const k=LS.key(i);if(RE.test(k))cles.add(k)}
      applying=true;
      for(const k of cles){
        const L=t[k]||(LS.getItem(k)!=null?1:0),R=(dist.d[k]||{}).t||0;
        if(R>L){raw.call(LS,k,dist.d[k].v);t[k]=R;recus.push(k)}
        else if(L>R){dist.d[k]={t:L,v:LS.getItem(k)};aEnvoyer=true}
      }
      applying=false;setJ("sync-ts",t);
      if(recus.length){
        const scores=recus.filter(k=>k.startsWith("u11-")).sort();
        if(scores.length) toast("📲 Résultats reçus : plateau du "+scores.map(fmtD).join(", "));
        if(typeof renderAll==="function")try{renderAll()}catch{}
        if(typeof route==="function"&&!/^#(cle=|carnet-|stats-)/.test(location.hash))try{route()}catch{}
      }
      if(!aEnvoyer){etat({ok:Date.now(),err:""});return}
      dist.maj=new Date().toISOString();
      const p=await fetch(API,{method:"PUT",headers:Object.assign(head(),{"Content-Type":"application/json"}),
        body:JSON.stringify({message:"Résultats mis à jour",branch:"main",content:b64e(JSON.stringify(dist,null,1)),...(sha?{sha}:{})})});
      if(p.ok){etat({ok:Date.now(),err:""});return}
      if(p.status!==409&&p.status!==422){etat({err:"envoi refusé ("+p.status+")",at:Date.now()});return}
      // l'autre téléphone a écrit en même temps : on relit et on recommence
    }
  }catch(e){applying=false;etat({err:"pas de réseau",at:Date.now()})}
  finally{busy=false;if(again){again=false;setTimeout(sync,500)}}
}
function line(){
  if(!cle()) return "🔗 Pas encore relié à l'autre téléphone";
  const e=getJ("sync-etat",{});
  if(e.err) return "⚠️ Synchro : "+e.err+" · nouvel essai bientôt";
  if(!e.ok) return "🔄 Synchro en cours…";
  const min=Math.round((Date.now()-e.ok)/60000);
  return "🔄 Résultats partagés avec "+(window.SYNC_CLE?"papa":"le téléphone du joueur")+" · "+(min<1?"à l'instant":min<60?"il y a "+min+" min":"il y a "+Math.round(min/60)+" h");
}
addEventListener("visibilitychange",()=>{if(!document.hidden)sync()});
addEventListener("online",()=>sync());
setInterval(()=>{if(!document.hidden)sync()},60000);
setTimeout(sync,1200);
window.Sync={sync,line,relie:()=>!!cle()};
})();
