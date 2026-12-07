/* Accueil (#accueil) : la carte holographique, la série de jours, le niveau, le prochain plateau, la séance du jour.
   Et le grand moment : quand la note générale monte, la carte arrive en plein écran. */
(function(){
const hs={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const iso=d=>d.toISOString().slice(0,10); // même format que jardin-log
const getLog=()=>hs.get("jardin-log")||[];
const profile=()=>Object.assign({prenom:"",numero:"7",pied:"Droit",club:""},hs.get("carte-profil")||{});
const photo=()=>{try{return localStorage.getItem("carte-photo")}catch{return null}};
const tier=o=>o>=75?"gold":o>=65?"silver":"bronze";

/* ---------- Série de jours d'entraînement ---------- */
function streak(){
  const days=new Set(getLog().map(e=>e.date));
  const d=new Date();let n=0;
  if(!days.has(iso(d))) d.setDate(d.getDate()-1); // pas encore joué aujourd'hui : la série tient encore
  while(days.has(iso(d))){n++;d.setDate(d.getDate()-1)}
  return {n,today:days.has(iso(new Date()))};
}

/* ---------- Niveau du joueur (tout ce qu'il a gagné depuis le début) ---------- */
const LEVELS=[[0,"Débutant"],[20,"Espoir"],[50,"Remplaçant"],[100,"Titulaire"],[170,"Pilier"],[260,"Capitaine"],
  [380,"Star du plateau"],[520,"Crack"],[700,"Phénomène"],[920,"Légende"]];
function xp(){
  const drills=window.Jardin?Jardin.DRILLS:[];
  let t=0;for(const e of getLog()){const st=e.st||(drills.find(d=>d.id===e.id)||{}).stats||[];t+=(e.pts||2)*Math.max(1,st.length)}
  t+=(window.Coach?Coach.won().length:0)*4;
  return t;
}
function level(x=xp()){
  let i=0;while(i+1<LEVELS.length&&x>=LEVELS[i+1][0])i++;
  const lo=LEVELS[i][0],hi=LEVELS[i+1]?LEVELS[i+1][0]:lo;
  return {n:i+1,name:LEVELS[i][1],next:LEVELS[i+1]&&LEVELS[i+1][1],pct:hi>lo?(x-lo)/(hi-lo):1,left:hi-x,x};
}

/* ---------- La carte ---------- */
function cardHTML(ovrOverride){
  const p=profile(),ph=photo(),{s,ovr}=Carte.computeStats(),o=ovrOverride??ovr,tr=tier(o);
  return `<div class="pcard ${tr}" data-tilt>
    <div class="pc-top"><div class="pc-ovr">${o}</div><div class="pc-pos">AD</div><div class="pc-num">#${esc(p.numero)}</div></div>
    <div class="pc-photo">${ph?`<img src="${ph}" alt="">`:`<span aria-hidden="true">⚽</span>`}</div>
    <div class="pc-name">${esc(p.prenom||"Ton prénom")}</div>
    <div class="pc-stats">${Object.keys(Carte.STATS).map(k=>`<div><b>${s[k]}</b> ${k}</div>`).join("")}</div>
    ${window.Clubs?`<div class="pc-clubs">${Clubs.cardFoot()}</div>`:""}
    <div class="pc-foot">${esc(p.club||"U11")} · pied ${esc(p.pied.toLowerCase())}</div>
    <div class="holo" aria-hidden="true"></div></div>`;
}
// La carte suit le doigt, ou l'inclinaison du téléphone
let orientOn=false;const tilted=new Set();
function tilt(card){
  if(!card||reduce)return;
  tilted.add(card);
  const set=(rx,ry,mx,my)=>{card.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    card.style.setProperty("--mx",mx+"%");card.style.setProperty("--my",my+"%");
    card.style.setProperty("--hx",(100-mx)+"%");card.style.setProperty("--hy",(100-my)+"%")};
  card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    card.classList.add("tilting");set((.5-y)*18,(x-.5)*22,x*100,y*100)});
  card.addEventListener("pointerleave",()=>{card.classList.remove("tilting");set(0,0,50,30)});
  card._set=set;
  if(!orientOn&&"DeviceOrientationEvent" in window){
    const start=()=>{if(orientOn)return;orientOn=true;
      addEventListener("deviceorientation",e=>{if(e.beta==null)return;
        const ry=Math.max(-20,Math.min(20,e.gamma||0)),rx=Math.max(-18,Math.min(18,(e.beta||0)-45));
        for(const c of tilted){if(!c.isConnected){tilted.delete(c);continue}c.classList.add("tilting");c._set(-rx*.6,ry*.8,50+ry*2.2,40+rx*2.2)}})};
    // iPhone : il faut demander la permission après un toucher
    if(typeof DeviceOrientationEvent.requestPermission==="function"){
      card.addEventListener("click",()=>{DeviceOrientationEvent.requestPermission().then(r=>{if(r==="granted")start()}).catch(()=>{})},{once:true});
    } else start();
  }
}

/* ---------- Le grand moment : la note générale monte ---------- */
function confetti(host){
  if(reduce)return;
  const c=document.createElement("canvas");c.className="confetti";host.appendChild(c);
  const W=c.width=innerWidth*devicePixelRatio,H=c.height=innerHeight*devicePixelRatio,ctx=c.getContext("2d");
  const cols=["#ffd23f","#ffffff","#4ade80","#5aa2ff","#ff7a2e"];
  const P=Array.from({length:120},()=>({x:W/2,y:H*.42,vx:(Math.random()-.5)*W*.022,vy:-Math.random()*H*.02-H*.006,r:Math.random()*6+4,a:Math.random()*6,va:(Math.random()-.5)*.4,c:cols[Math.random()*cols.length|0]}));
  let t0=performance.now();
  (function f(t){const k=(t-t0)/1000;ctx.clearRect(0,0,W,H);
    for(const p of P){p.vy+=H*.0006;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.a+=p.va;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.c;ctx.globalAlpha=Math.max(0,1-k/2.6);ctx.fillRect(-p.r,-p.r/3,p.r*2,p.r/1.5);ctx.restore()}
    if(k<2.6&&c.isConnected)requestAnimationFrame(f);else c.remove()})(t0);
}
function celebrate(from,to,lvl){
  const ov=document.createElement("div");ov.className="levelup";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Ta carte progresse");
  const up=tier(to)!==tier(from);
  ov.innerHTML=`<div class="lu-rays" aria-hidden="true"></div>
    <p class="lu-t">${up?(tier(to)==="gold"?"Carte OR !":"Carte ARGENT !"):lvl?"Nouveau niveau !":"Ta carte progresse"}</p>
    <div class="lu-card">${cardHTML(from)}</div>
    <p class="lu-s">${lvl?`Niveau ${lvl.n} : <b>${lvl.name}</b>`:`Note générale <b>${from}</b> ➜ <b class="lu-to">${to}</b>`}</p>
    <button class="btn" type="button">Continuer</button>`;
  document.body.appendChild(ov);
  const card=ov.querySelector(".pcard"),num=ov.querySelector(".pc-ovr");
  requestAnimationFrame(()=>ov.classList.add("on"));
  setTimeout(()=>{num.textContent=to;card.className="pcard "+tier(to);card.classList.add("bump");window.Son&&Son.fanfare();confetti(ov)},reduce?0:900);
  const close=()=>{ov.classList.remove("on");setTimeout(()=>ov.remove(),250)};
  ov.querySelector("button").onclick=close;ov.querySelector("button").focus({preventScroll:true});
  tilt(card);
}
// On écoute chaque gain de points
let pend=null;
function flush(){if(!pend||document.querySelector(".levelup"))return;const p=pend;pend=null;celebrate(p.o,p.o2,p.L)}
addEventListener("hashchange",()=>setTimeout(flush,400));
function hook(){
  if(!window.Carte||Carte._hooked)return;Carte._hooked=true;
  const g=Carte.gain,b=Carte.bonne;
  let depth=0; // un gain peut en déclencher un autre (défi de la semaine) : on ne fête qu'une fois
  const wrap=fn=>function(){const o=Carte.computeStats().ovr,l=level().n;depth++;let r;
    try{r=fn.apply(this,arguments)}finally{depth--}
    if(depth===0){const o2=Carte.computeStats().ovr,L=level();
      if(o2>o||L.n>l){
        // pendant un quiz, on garde la fête pour la fin de la partie
        pend=pend?{o:pend.o,o2,L:L.n>l?L:pend.L}:{o,o2,L:L.n>l?L:null};
        if(!/^#quiz/.test(location.hash)) setTimeout(flush,600)}}
    return r};
  Carte.gain=wrap(g);Carte.bonne=wrap(b);
}

/* ---------- Écran d'accueil ---------- */
const JOURS=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];
function nextMatch(){
  if(typeof EVENTS==="undefined")return "";
  const n=EVENTS.find(e=>!isDone(e));if(!n)return "";
  const d=parse(n.d),days=Math.round((d-today)/864e5),note=hs.get("u11-"+n.d)||{};
  const big=days<=0?"Ce week-end":days===1?"Demain":`J-${days}`;
  return `<a class="board" href="#calendrier" aria-label="Prochain rendez-vous : ${n.t}, ${big}">
    <div class="b-l"><span class="b-k">Prochain match</span><strong>${n.t}</strong>
      <span>Samedi ${d.getDate()} ${MOIS_L[d.getMonth()]}${(note.lieu||n.ville)?" à "+esc(note.lieu||n.ville):""}${(note.heure||n.fff)?", convocation "+esc(note.heure||"9h30"):""}</span></div>
    <div class="b-r">${big}</div></a>`;
}
function renderHome(root){
  hook();
  const p=profile(),st=streak(),L=level(),log=getLog(),td=iso(new Date());
  const P=window.Programme?Programme.today():{items:[],done:[]};
  const sess=P.items.filter(x=>!x.info).length?P.items:P.items;
  const nDone=P.done.filter(Boolean).length;
  const h=new Date().getHours(),hello=h<12?"Bonjour":h<18?"Salut":"Bonsoir";
  const stick=window.Album?Album.toStick():0,testM=window.Programme&&!Programme.testedThisMonth()&&new Date().getDate()>=1;
  root.innerHTML=`${window.Famille?Famille.motHTML():""}
    <header class="h-top">
      <div><p class="h-hi">${hello}${p.prenom?" "+esc(p.prenom):""} !</p>
        <p class="h-lvl">Niveau ${L.n} · ${L.name}</p></div>
      <div class="flame ${st.today?"lit":""}" title="Jours d'entraînement d'affilée"><span aria-hidden="true">🔥</span><b>${st.n}</b><small>jour${st.n>1?"s":""}</small></div>
    </header>
    <a class="h-card" href="#carte" aria-label="Voir ma carte">${cardHTML()}</a>
    <div class="xp"><div class="xp-bar"><i style="width:${Math.round(L.pct*100)}%"></i></div>
      <p>${L.next?`Encore <b>${L.left} points</b> pour devenir <b>${L.next}</b>`:"Tu es une Légende !"}</p></div>
    ${st.today?"":`<p class="h-nudge">${st.n?`Entraîne-toi aujourd'hui pour garder ta série de ${st.n} jour${st.n>1?"s":""} !`:"Fais un exercice aujourd'hui pour allumer ta flamme 🔥"}</p>`}
    ${stick?`<a class="carnet-c tell" href="#album"><span aria-hidden="true">✨</span><div><strong>${stick} vignette${stick>1?"s":""} à coller !</strong><small>Ouvre ton album et colle-la${stick>1?"s":""}.</small></div><i aria-hidden="true">›</i></a>`:""}
    ${nextMatch()}
    ${window.Clubs?Clubs.factHTML():""}
    ${window.Carnet?Carnet.homeCard():""}
    <section class="sess">
      <div class="sess-h"><h2>Mon programme du jour</h2><span>${nDone}/${sess.length}</span></div>
      ${sess.length?`<ol>${sess.map((d,i)=>`<li class="${P.done[i]?"ok":""} ${d.info?"info":""}"><a href="${d.h}"><b>${esc(d.t)}</b><small>${d.min?d.min+" min":"à lire"}</small><i aria-hidden="true">${P.done[i]?"✓":"›"}</i></a></li>`).join("")}</ol>`:""}
      ${nDone===sess.length&&sess.length?`<p class="sess-ok">Programme du jour terminé. Bravo, champion !</p>`:""}
      <a class="sess-warm" href="#programme"><span aria-hidden="true">🗓️</span> Voir toute ma semaine <small>›</small></a>
    </section>
    ${window.Plus?Plus.defisHTML():""}
    <h2 class="sec-title">Envie de quoi ?</h2>
    <div class="tiles">
      <a href="#quiz" class="big"><span aria-hidden="true">🏆</span><b>L'arène des quiz</b><small>${window.Quiz?Quiz.learnedCount()+" questions apprises sur "+Quiz.count():""}</small></a>
      <a href="#ronaldinho" class="big r10t"><span aria-hidden="true">😁</span><b>Le coin Ronaldinho</b><small>${window.Ronaldinho?Ronaldinho.nDone()+" gestes essayés sur "+Ronaldinho.total():""}</small></a>
      <a href="#album"><span aria-hidden="true">📔</span><b>Mon album</b></a>
      <a href="#tests"><span aria-hidden="true">📏</span><b>Mes tests${testM?" ⚠️":""}</b></a>
      <a href="#dribble"><span aria-hidden="true">🏅</span><b>Parcours dribble</b></a>
      <a href="#duels"><span aria-hidden="true">⚔️</span><b>Dribble &amp; duels</b></a>
      <a href="#gestes"><span aria-hidden="true">🪄</span><b>Gestes techniques</b></a>
      <a href="#situations"><span aria-hidden="true">🧠</span><b>Que fais-tu ?</b></a>
    </div>`;
  tilt(root.querySelector(".pcard"));
  if(window.Famille) Famille.bindMot(root);
}

window.Home={renderHome,tilt,celebrate,streak,level,hook,flush};
})();
