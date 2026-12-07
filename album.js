/* Album de vignettes (#album) : chaque badge, médaille ou exploit débloque une vignette, qu'il faut « coller » d'un toucher.
   Ma saison (#saison) : le récapitulatif à garder, de septembre à juin. */
(function(){
const as={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const log=()=>as.get("jardin-log")||[];
const carnets=()=>Object.keys(localStorage).filter(k=>k.startsWith("carnet-")).map(k=>({d:k.slice(7),c:as.get(k)||{}})).sort((a,b)=>a.d<b.d?-1:1);
const bilans=()=>carnets().filter(x=>x.c.bilan);
const recs=()=>as.get("jardin-records")||{};
const exos=()=>log().filter(e=>e.id!=="quiz"&&!String(e.id).startsWith("badge-")&&!String(e.id).startsWith("defi-"));

function pages(){
  const won=window.Coach?Coach.won():[],L=window.Coach?Coach.LESSONS:[];
  const P=[];
  P.push({id:"coach",t:"Le vestiaire du Coach",em:"🧢",v:L.map(l=>({id:"c"+l.n,em:l.badge,t:l.badgeName,how:"Réussis le quiz de la leçon « "+l.title+" »",on:won.includes(l.n)}))});
  const db=window.Duels?Duels.badges():[];
  const lv=window.Duels?Duels.NIVEAUX:[];
  P.push({id:"duels",t:"Les duels",em:"⚔️",v:[...db.map(b=>({id:"d"+b.k,em:b.em,t:b.name,how:b.why,on:b.on})),
    ...lv.map(n=>({id:"n"+n.n,em:n.em,t:"Niveau "+n.n+" : "+n.title,how:"Réussis 3 défis du niveau "+n.n+" du parcours dribble",on:Duels.lvlDone(n)>=3}))]});
  const th=window.Quiz?Quiz.themes():[];
  P.push({id:"quiz",t:"L'arène",em:"🏆",v:[
    ...th.map(t=>({id:"q"+t.id,em:t.em,t:t.name,how:"Apprends 50 % des questions « "+t.name+" »",on:t.p>=.5,gold:t.p>=.8})),
    {id:"qregles",em:"🧑‍⚖️",t:"Arbitre d'or",how:"8 sur 8 au quiz des règles",on:!!as.get("regles-or")},
    {id:"qsitu",em:"🧠",t:"Cerveau d'or",how:"8 sur 8 à « Que fais-tu ? »",on:!!as.get("situ-or")},
    {id:"qsurv",em:"❤️",t:"Survivant",how:"15 bonnes réponses d'affilée en Survie",on:((as.get("qz-rec")||{}).survie||0)>=15},
    {id:"qchr",em:"⏱️",t:"Éclair",how:"12 bonnes réponses au Chrono",on:((as.get("qz-rec")||{}).chrono||0)>=12},
    {id:"q100",em:"📚",t:"Encyclopédie",how:"100 questions apprises",on:(window.Quiz?Quiz.learnedCount():0)>=100}]});
  const n=exos().length,days=new Set(log().map(e=>e.date)).size,st=window.Home?Home.streak().n:0,best=as.get("best-streak")||0;
  if(st>best)as.set("best-streak",st);
  const bs=Math.max(st,best),tc=window.Programme?new Set((as.get("tests")||[]).map(r=>r.date.slice(0,7))).size:0;
  P.push({id:"jardin",t:"Le jardin",em:"🏡",v:[
    {id:"j1",em:"🌱",t:"Premier entraînement",how:"Termine un exercice",on:n>=1},
    {id:"j25",em:"🌿",t:"25 entraînements",how:"Termine 25 exercices",on:n>=25},
    {id:"j100",em:"🌳",t:"100 entraînements",how:"Termine 100 exercices",on:n>=100},
    {id:"s3",em:"🔥",t:"Série de 3 jours",how:"Entraîne-toi 3 jours d'affilée",on:bs>=3},
    {id:"s7",em:"☄️",t:"Semaine de feu",how:"7 jours d'affilée",on:bs>=7},
    {id:"s14",em:"🌋",t:"Inarrêtable",how:"14 jours d'affilée",on:bs>=14},
    {id:"j30",em:"📆",t:"30 jours de foot",how:"Entraîne-toi 30 jours différents",on:days>=30},
    {id:"t1",em:"📏",t:"Premier test",how:"Fais un test de niveau",on:tc>=1},
    {id:"t3",em:"📈",t:"Suivi de champion",how:"Fais des tests 3 mois différents",on:tc>=3},
    {id:"rj",em:"🤹",t:"Jongleur",how:"Fais 20 jongles (record au Jardin)",on:(recs().jongles||0)>=20}]});
  const b=bilans(),ok=b.reduce((a,x)=>a+(x.c.bilan.faits||[]).length,0);
  const lvl=window.Home?Home.level():{n:1};
  P.push({id:"champion",t:"Le champion",em:"👑",v:[
    {id:"r10",em:"😁",t:"Joga bonito",how:"Essaie tous les gestes du coin Ronaldinho",on:!!window.Ronaldinho&&Ronaldinho.nDone()>=Ronaldinho.total()},
    {id:"b1",em:"📝",t:"Premier bilan",how:"Fais le bilan d'un match",on:b.length>=1},
    {id:"b5",em:"📒",t:"Carnet de pro",how:"5 bilans de match",on:b.length>=5},
    {id:"o10",em:"🎯",t:"Tireur d'élite",how:"Réussis 10 objectifs de match",on:ok>=10},
    {id:"l4",em:"🎽",t:"Titulaire",how:"Atteins le niveau 4",on:lvl.n>=4},
    {id:"l6",em:"🎖️",t:"Capitaine",how:"Atteins le niveau 6",on:lvl.n>=6},
    {id:"l10",em:"🌟",t:"Légende",how:"Atteins le niveau 10",on:lvl.n>=10},
    {id:"silver",em:"🥈",t:"Carte argent",how:"65 de note générale",on:(window.Carte?Carte.computeStats().ovr:0)>=65},
    {id:"gold",em:"🥇",t:"Carte or",how:"75 de note générale",on:(window.Carte?Carte.computeStats().ovr:0)>=75}]});
  return P;
}
const colle=()=>as.get("album-colle")||[];
const toStick=()=>pages().flatMap(p=>p.v).filter(v=>v.on&&!colle().includes(v.id)).length;

function renderAlbum(root){
  const P=pages(),C=colle(),all=P.flatMap(p=>p.v),nOn=all.filter(v=>C.includes(v.id)).length;
  root.innerHTML=`<a class="back" href="#carte">‹ Ma carte</a>
    <div class="album-h"><h2>Mon album</h2><p><b>${nOn}</b> vignettes collées sur <b>${all.length}</b></p>
      <div class="xp-bar"><i style="width:${Math.round(nOn/all.length*100)}%"></i></div>
      ${toStick()?`<p class="a-new">✨ ${toStick()} nouvelle${toStick()>1?"s":""} vignette${toStick()>1?"s":""} à coller ! Touche une vignette brillante pour la coller.</p>`:""}</div>
    ${P.map(p=>`<section class="apage"><h3>${p.em} ${p.t} <small>${p.v.filter(v=>C.includes(v.id)).length}/${p.v.length}</small></h3>
      <div class="stickers">${p.v.map(v=>{const st=C.includes(v.id),ready=v.on&&!st;
        return `<button type="button" class="stk ${st?"on":""} ${ready?"ready":""} ${v.gold&&st?"gold":""}" data-v="${v.id}" ${ready?"":"aria-disabled=\"true\""} aria-label="${esc(v.t)} : ${st?"collée":ready?"à coller":esc(v.how)}">
          <span class="stk-e" aria-hidden="true">${st||ready?v.em:"?"}</span><span class="stk-t">${st||ready?esc(v.t):esc(v.how)}</span></button>`}).join("")}</div></section>`).join("")}`;
  root.querySelectorAll(".stk.ready").forEach(b=>b.onclick=()=>{
    const L=colle();L.push(b.dataset.v);as.set("album-colle",L);
    b.classList.remove("ready");b.classList.add("on","stuck");window.Son&&Son.ding();try{navigator.vibrate&&navigator.vibrate(40)}catch{}
    setTimeout(()=>{const y=scrollY;renderAlbum(root);scrollTo(0,y)},650)});
}

function renderSaison(root){
  const p=Object.assign({prenom:""},as.get("carte-profil")||{}),st=window.Carte?Carte.computeStats():{s:{},ovr:55};
  const n=exos().length,days=new Set(log().map(e=>e.date)).size,b=bilans();
  const ok=b.reduce((a,x)=>a+(x.c.bilan.faits||[]).length,0),tot=b.reduce((a,x)=>a+(x.c.obj||[]).length+(x.c.perso?1:0),0);
  const lvl=window.Home?Home.level():{n:1,name:""},C=colle().length,all=pages().flatMap(q=>q.v).length;
  const tp=window.Programme?Programme.TESTS.map(t=>{const r=Programme.ofT(t.id);return r.length>=1?{t,a:r[0].v,b:Programme.best(t),n:r.length}:null}).filter(Boolean):[];
  const tops=b.filter(x=>x.c.bilan.top).slice(-8);
  const sTxt=Object.keys(st.s).map(k=>`<div><b>${st.s[k]}</b><small>${(window.Carte?Carte.STATS[k]:k)}</small></div>`).join("");
  root.innerHTML=`<a class="back" href="#carte">‹ Ma carte</a>
    <div class="saison-h"><p class="s-k">Saison 2026-2027</p><h2>${esc(p.prenom||"Mon")}${p.prenom?", ta saison":" ma saison"}</h2>
      <p class="s-ovr"><b>${st.ovr}</b> de note générale · niveau ${lvl.n}, ${esc(lvl.name)}</p></div>
    <div class="c-stats"><div><b>${n}</b><small>entraînements</small></div><div><b>${days}</b><small>jours de foot</small></div><div><b>${b.length}</b><small>matchs racontés</small></div></div>
    <div class="c-stats"><div><b>${ok}/${tot}</b><small>objectifs réussis</small></div><div><b>${window.Quiz?Quiz.learnedCount():0}</b><small>questions apprises</small></div><div><b>${C}/${all}</b><small>vignettes</small></div></div>
    <section class="box"><h3>🃏 Mes notes</h3><div class="c-stats six">${sTxt}</div></section>
    ${tp.length?`<section class="box"><h3>📈 Mes progrès aux tests</h3><ul class="t-hist">${tp.map(x=>`<li><span>${x.t.em} ${x.t.t}</span><b>${Programme.fmtV(x.t,x.a)}${x.n>1?` ➜ ${Programme.fmtV(x.t,x.b)}`:""}</b></li>`).join("")}</ul></section>`:""}
    ${tops.length?`<section class="box"><h3>⭐ Mes meilleurs moments</h3><ul>${tops.map(x=>`<li><b>${x.d.slice(8)}/${x.d.slice(5,7)}</b> : ${esc(x.c.bilan.top)}</li>`).join("")}</ul></section>`:""}
    <section class="box"><h3>🎁 À garder</h3><p style="margin:0">En juin, montre cette page à ton coach et à ta famille. Tu peux aussi l'enregistrer en PDF.</p>
      <button class="btn" type="button" id="s-print">🖨️ Enregistrer ou imprimer</button></section>`;
  root.querySelector("#s-print").onclick=()=>window.AndroidApp?AndroidApp.print():window.print();
}
window.Album={renderAlbum,renderSaison,toStick};
})();
