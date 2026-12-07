/* Carnet de match : avant le plateau, je choisis mes objectifs ; après, je fais mon bilan.
   Et « Mes progrès » (dans Ma carte) : l'activité semaine par semaine et ce que j'ai appris.
   Données : carnet-<date du plateau> = {obj:[...], perso, bilan:{faits:[...], etoiles, top, travail, date}} */
(function(){
const cs={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const OBJ=[
 {id:"dribble",t:"Tenter au moins 3 dribbles devant",st:"DRI"},
 {id:"repli",t:"Revenir défendre à chaque ballon perdu",st:"DEF"},
 {id:"centre",t:"Faire 2 centres",st:"PAS"},
 {id:"tete",t:"Regarder avant de recevoir le ballon",st:"CON"},
 {id:"tir",t:"Tirer dès que je suis près du but",st:"TIR"},
 {id:"appel",t:"Faire des appels dans le dos du défenseur",st:"VIT"},
 {id:"gauche",t:"Utiliser aussi mon pied gauche",st:"CON"},
 {id:"parler",t:"Parler et encourager les copains",st:"PAS"},
 {id:"proteger",t:"Protéger le ballon quand on me presse",st:"CON"},
 {id:"patient",t:"Défendre debout, sans plonger",st:"DEF"},
];
const TRAVAIL={DRI:["#dribble","Mon parcours dribble"],DEF:["#duels","Dribble & duels : Prendre"],PAS:["#exo-copainpasses","Les passes en mouvement"],
  CON:["#exo-orient","Contrôle orienté au mur"],TIR:["#exo-frappe","Frappe dans la porte"],VIT:["#exo-rythme","Lent – vite !"]};
const ev=()=>typeof EVENTS!=="undefined"?EVENTS:[];
const dnum=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const now=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const fmt=s=>{const d=dnum(s);return `${d.getDate()} ${["janv.","févr.","mars","avril","mai","juin","juil.","août","sept.","oct.","nov.","déc."][d.getMonth()]}`};
// Le plateau « à préparer » (dans les 7 jours) et celui « à raconter » (joué il y a moins de 10 jours, sans bilan)
function current(){
  const t=now(),pm=new Date().getHours()>=12;
  // un plateau est « joué » à partir de midi le samedi
  const played=e=>{const d=Math.round((t-dnum(e.d))/864e5);return d>0||(d===0&&pm)};
  const toTell=ev().filter(e=>played(e)&&(t-dnum(e.d))/864e5<=10&&!(cs.get("carnet-"+e.d)||{}).bilan).at(-1);
  const toPrep=ev().find(e=>!played(e)&&(dnum(e.d)-t)/864e5<=7);
  return {toTell,toPrep};
}

/* ---------- Carte sur l'accueil ---------- */
function homeCard(){
  const {toTell,toPrep}=current();
  if(toTell){
    const c=cs.get("carnet-"+toTell.d)||{};
    return `<a class="carnet-c tell" href="#carnet-${toTell.d}"><span aria-hidden="true">📝</span><div><strong>Raconte ton match du ${fmt(toTell.d)}</strong>
      <small>${c.obj&&c.obj.length?"As-tu réussi tes objectifs ? ":""}Ton bilan te fait gagner des points.</small></div><i aria-hidden="true">›</i></a>`;
  }
  if(toPrep){
    const c=cs.get("carnet-"+toPrep.d)||{},n=(c.obj||[]).length;
    return `<a class="carnet-c" href="#carnet-${toPrep.d}"><span aria-hidden="true">🎯</span><div><strong>${n?"Mes objectifs pour samedi":"Choisis tes objectifs pour samedi"}</strong>
      <small>${n?(c.obj.map(id=>(OBJ.find(o=>o.id===id)||{}).t).filter(Boolean).join(" · ")):"2 ou 3 objectifs : tu les vérifieras après le match."}</small></div><i aria-hidden="true">›</i></a>`;
  }
  return "";
}

/* ---------- Page d'un match ---------- */
function renderMatch(root,date){
  const e=ev().find(x=>x.d===date);if(!e){location.hash="#carnet";return}
  const c=cs.get("carnet-"+date)||{obj:[]},dd=Math.round((now()-dnum(date))/864e5),played=dd>0||(dd===0&&new Date().getHours()>=12);
  c.obj=c.obj||[];
  const objHTML=`<section class="box"><h3>🎯 Mes objectifs</h3>
      <p class="lvl-tip">Choisis 2 ou 3 choses à réussir pendant le match.</p>
      <div class="obj">${OBJ.map(o=>`<button type="button" class="o ${c.obj.includes(o.id)?"on":""}" data-o="${o.id}" aria-pressed="${c.obj.includes(o.id)}">${o.t}</button>`).join("")}</div>
      <label class="rec" for="c-perso">Mon objectif à moi<input id="c-perso" maxlength="60" value="${esc(c.perso)}" placeholder="ex. marquer de la tête"></label></section>`;
  const b=c.bilan||{};
  const bilanHTML=played?`<section class="box"><h3>📝 Mon bilan</h3>
      ${c.obj.length||c.perso?`<p class="lvl-tip">Coche les objectifs réussis :</p><div class="obj">${c.obj.map(id=>{const o=OBJ.find(x=>x.id===id);return o?`<button type="button" class="o chk ${(b.faits||[]).includes(id)?"on":""}" data-f="${id}" aria-pressed="${(b.faits||[]).includes(id)}">${(b.faits||[]).includes(id)?"✅ ":""}${o.t}</button>`:""}).join("")}${c.perso?`<button type="button" class="o chk ${(b.faits||[]).includes("perso")?"on":""}" data-f="perso" aria-pressed="${(b.faits||[]).includes("perso")}">${(b.faits||[]).includes("perso")?"✅ ":""}${esc(c.perso)}</button>`:""}</div>`:`<p class="lvl-tip">Tu n'avais pas choisi d'objectifs. La prochaine fois, choisis-les avant le match !</p>`}
      <p class="lvl-tip">Comment tu t'es senti ?</p>
      <div class="stars" role="group" aria-label="Note de ton match">${[1,2,3,4,5].map(n=>`<button type="button" data-s="${n}" aria-label="${n} étoile${n>1?"s":""}" class="${(b.etoiles||0)>=n?"on":""}">★</button>`).join("")}</div>
      <label class="rec" for="c-top">Mon meilleur moment<input id="c-top" maxlength="80" value="${esc(b.top)}" placeholder="ex. mon dribble sur le n°5"></label>
      <label class="rec" for="c-tra">Ce que je veux travailler<input id="c-tra" maxlength="80" value="${esc(b.travail)}" placeholder="ex. mes centres du pied droit"></label>
      <button class="btn finish" type="button" id="c-save">${b.date?"✓ Mettre à jour mon bilan":"✓ Enregistrer mon bilan"}</button>
      <div class="c-out" aria-live="polite"></div></section>`:`<p class="lvl-tip" style="text-align:center">Après le match, reviens ici pour faire ton bilan.</p>`;
  root.innerHTML=`<a class="back" href="#carnet">‹ Mon carnet</a>
    <div class="lesson-head"><div class="eyebrow">Samedi ${fmt(date)}</div><h2>${e.t}</h2></div>
    ${objHTML}${bilanHTML}`;
  const save=()=>cs.set("carnet-"+date,c);
  root.querySelector(".obj").addEventListener("click",ev_=>{const x=ev_.target.closest("button[data-o]");if(!x)return;
    const id=x.dataset.o,i=c.obj.indexOf(id);if(i>=0)c.obj.splice(i,1);else{if(c.obj.length>=3){Carte.toast("3 objectifs maximum : enlèves-en un d'abord.");return}c.obj.push(id)}
    save();window.Son&&Son.bip();renderMatch(root,date)});
  root.querySelector("#c-perso").addEventListener("change",ev_=>{c.perso=ev_.target.value.trim();save();renderMatch(root,date)});
  if(!played)return;
  b.faits=b.faits||[];
  root.querySelectorAll("button[data-f]").forEach(x=>x.onclick=()=>{const id=x.dataset.f,i=b.faits.indexOf(id);if(i>=0)b.faits.splice(i,1);else b.faits.push(id);
    x.classList.toggle("on");x.setAttribute("aria-pressed",x.classList.contains("on"));x.textContent=(x.classList.contains("on")?"✅ ":"")+x.textContent.replace(/^✅ /,"")});
  root.querySelectorAll(".stars button").forEach(x=>x.onclick=()=>{b.etoiles=+x.dataset.s;root.querySelectorAll(".stars button").forEach(y=>y.classList.toggle("on",+y.dataset.s<=b.etoiles))});
  root.querySelector("#c-save").onclick=()=>{
    b.top=root.querySelector("#c-top").value.trim();b.travail=root.querySelector("#c-tra").value.trim();
    const first=!b.date;b.date=new Date().toISOString().slice(0,10);c.bilan=b;save();
    const ok=b.faits.filter(f=>f!=="perso").map(f=>OBJ.find(o=>o.id===f)).filter(Boolean);
    const miss=c.obj.filter(id=>!b.faits.includes(id)).map(id=>OBJ.find(o=>o.id===id)).filter(Boolean);
    if(first&&window.Carte){Carte.gain("carnet-"+date,ok.length?ok.map(o=>o.st):["PAS"],"Bilan de match");window.Son&&Son.fanfare()}
    const tw=miss.length?TRAVAIL[miss[0].st]:null;
    root.querySelector(".c-out").innerHTML=`<div class="win"><div class="big-badge">${ok.length===c.obj.length&&c.obj.length?"🏆":"💪"}</div>
      <b>${ok.length} objectif${ok.length>1?"s":""} réussi${ok.length>1?"s":""} sur ${c.obj.length+(c.perso?1:0)}</b>
      ${tw?`Cette semaine, travaille : <a href="${tw[0]}">${tw[1]}</a>`:"Bravo ! Choisis des objectifs plus durs pour le prochain match."}</div>`;
  };
}

/* ---------- Le carnet : tous les matchs ---------- */
function renderList(root){
  const t=now(),E=ev();
  const rows=E.map(e=>({e,c:cs.get("carnet-"+e.d)||{},past:dnum(e.d)<=t}));
  const done=rows.filter(r=>r.c.bilan);
  const reussis=done.reduce((a,r)=>a+(r.c.bilan.faits||[]).length,0),total=done.reduce((a,r)=>a+(r.c.obj||[]).length+(r.c.perso?1:0),0);
  root.innerHTML=`<a class="back" href="#calendrier">‹ Matchs</a>
    <div class="lesson-head"><h2>📒 Mon carnet de match</h2><p>Avant chaque plateau : mes objectifs. Après : mon bilan. C'est comme ça que les pros progressent.</p></div>
    ${done.length?`<div class="c-stats"><div><b>${done.length}</b><small>bilans</small></div><div><b>${reussis}/${total}</b><small>objectifs réussis</small></div>
      <div><b>${(done.reduce((a,r)=>a+(r.c.bilan.etoiles||0),0)/done.length).toFixed(1)}★</b><small>moyenne</small></div></div>`:""}
    <div class="lessons">${rows.filter(r=>r.past||(dnum(r.e.d)-t)/864e5<=21).reverse().map(r=>`<a class="lesson-card" href="#carnet-${r.e.d}">
      <div class="n" aria-hidden="true">${r.c.bilan?"★".repeat(r.c.bilan.etoiles||0)||"✓":r.past?"📝":"🎯"}</div>
      <div><strong>${r.e.t} · ${fmt(r.e.d)}</strong><span>${r.c.bilan?(r.c.bilan.top?esc(r.c.bilan.top):`${(r.c.bilan.faits||[]).length} objectif(s) réussi(s)`):r.past?"Bilan à faire":(r.c.obj||[]).length?"Objectifs choisis":"Choisis tes objectifs"}</span></div>
      <div class="st">›</div></a>`).join("")||`<p class="lvl-tip">Ton premier match arrive bientôt !</p>`}</div>`;
}

/* ---------- Mes progrès (dans Ma carte) ---------- */
function progressHTML(){
  const log=(cs.get("jardin-log")||[]).filter(e=>e.id!=="quiz");
  const mon=d=>{const x=new Date(d);x.setDate(x.getDate()-(x.getDay()+6)%7);return x.toISOString().slice(0,10)};
  const weeks=[];const d=new Date();for(let i=7;i>=0;i--){const x=new Date(d);x.setDate(x.getDate()-i*7);weeks.push(mon(x))}
  const cnt=weeks.map(w=>log.filter(e=>mon(e.date)===w).length),mx=Math.max(4,...cnt);
  const qL=window.Quiz?Quiz.learnedCount():0,qT=window.Quiz?Quiz.count():0;
  const lab=w=>{const x=new Date(w);return `${x.getDate()}/${x.getMonth()+1}`};
  return `<h3>📈 Mes progrès</h3>
    <p class="lvl-tip">Mes entraînements, semaine par semaine :</p>
    <div class="chart" role="img" aria-label="Entraînements des 8 dernières semaines : ${cnt.join(", ")}">${cnt.map((c,i)=>`<div class="col ${i===7?"now":""}"><span>${c||""}</span><i style="height:${Math.round(c/mx*100)}%"></i><small>${i===7?"cette sem.":lab(weeks[i])}</small></div>`).join("")}</div>
    <div class="c-stats"><div><b>${log.length}</b><small>entraînements en tout</small></div><div><b>${qL}</b><small>questions apprises sur ${qT}</small></div><div><b>${window.Home?Home.streak().n:0}🔥</b><small>jours d'affilée</small></div></div>`;
}
window.Carnet={homeCard,renderMatch,renderList,progressHTML};
})();
