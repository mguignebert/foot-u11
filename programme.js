/* Programme de la semaine (#programme) : 7 jours construits sur ses notes les plus basses et sur son dernier bilan de match.
   Tests de niveau (#tests, #test-<id>) : une fois par mois, on mesure et on trace les courbes. */
(function(){
const ps={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const iso=d=>d.toISOString().slice(0,10);
const loc=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const log=()=>ps.get("jardin-log")||[];
const JOURS=["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];
function monday(){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d}
const dayOf=(m,i)=>{const d=new Date(m);d.setDate(d.getDate()+i);return d};

/* ---------- Tests de niveau ---------- */
const TESTS=[
 {id:"slalom",em:"〰️",t:"Slalom chronométré",kind:"chrono",unit:"s",lower:true,st:["DRI","VIT"],
  how:"5 plots en ligne, 2 grands pas entre chaque. Aller-retour en slalom, ballon au pied. Papa lance et arrête le chrono.",exo:"slalom"},
 {id:"sprint",em:"⚡",t:"Sprint 20 pas",kind:"chrono",unit:"s",lower:true,st:["VIT"],
  how:"Un plot de départ, un plot à 20 grands pas. Sprint sans ballon. Papa dit « Partez ! » et arrête au passage du plot.",exo:"navettes"},
 {id:"conduite",em:"🏃",t:"Sprint avec ballon",kind:"chrono",unit:"s",lower:true,st:["DRI","VIT"],
  how:"Les mêmes 20 pas, mais ballon au pied. Le ballon doit passer le plot d'arrivée avec toi.",exo:"rythme"},
 {id:"touches",em:"👟",t:"Intérieur-intérieur",kind:"count",secs:30,unit:"touches",st:["DRI","CON"],
  how:"30 secondes : le ballon passe d'un pied à l'autre, sur place. Papa compte les touches.",exo:"touches"},
 {id:"jongles",em:"🤹",t:"Jongles",kind:"count",unit:"jongles",st:["CON"],
  how:"Ton meilleur score sur 3 essais, sans que le ballon touche le sol.",exo:"jongles"},
 {id:"mur",em:"🧱",t:"Passes au mur",kind:"count",secs:30,unit:"passes",st:["PAS","CON"],
  how:"À 4 grands pas d'un mur : passes à l'intérieur du pied pendant 30 secondes, pied droit et gauche. Compte les passes.",exo:"passe"},
 {id:"tirs",em:"🥅",t:"Tirs dans la porte",kind:"count",unit:"buts sur 10",st:["TIR"],
  how:"2 plots à 3 pas = le but. 10 tirs à 8 grands pas. Combien passent entre les plots ?",exo:"frappe"},
 {id:"gauche",em:"🦶",t:"Pied gauche",kind:"count",unit:"buts sur 10",st:["TIR","CON"],
  how:"Le même test de tirs, mais seulement du pied gauche.",exo:"frappe"},
];
const tests=()=>ps.get("tests")||[];
const ofT=id=>tests().filter(r=>r.id===id).sort((a,b)=>a.date<b.date?-1:1);
const best=t=>{const r=ofT(t.id);if(!r.length)return null;return r.reduce((a,b)=>t.lower?(b.v<a.v?b:a):(b.v>a.v?b:a)).v};
const monthKey=d=>loc(d).slice(0,7);
const testedThisMonth=()=>tests().some(r=>r.date.slice(0,7)===monthKey(new Date()));
const fmtV=(t,v)=>t.kind==="chrono"?v.toFixed(1).replace(".",",")+" s":v+" "+t.unit;
const fmtD=s=>{const [y,m,d]=s.split("-");return `${+d}/${+m}`};

function sparkline(t){
  const r=ofT(t.id);if(r.length<2)return "";
  const vs=r.map(x=>x.v),mn=Math.min(...vs),mx=Math.max(...vs),W=280,H=70,p=18;
  const y=v=>mx===mn?H/2:t.lower?p+(v-mn)/(mx-mn)*(H-2*p):H-p-(v-mn)/(mx-mn)*(H-2*p);
  const x=i=>p+i*(W-2*p)/(r.length-1);
  const pts=r.map((q,i)=>`${x(i).toFixed(1)},${y(q.v).toFixed(1)}`).join(" ");
  return `<svg class="spark" viewBox="0 0 ${W} ${H+16}" role="img" aria-label="Évolution : ${r.map(q=>fmtV(t,q.v)).join(", ")}">
    <polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    ${r.map((q,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(q.v).toFixed(1)}" r="4" fill="var(--accent)"/><text x="${x(i).toFixed(1)}" y="${H+13}" text-anchor="middle" font-size="10" fill="var(--muted)">${fmtD(q.date)}</text>`).join("")}</svg>`;
}
function progressTxt(t){
  const r=ofT(t.id);if(r.length<2)return "";
  const a=r[0].v,b=best(t),d=t.lower?a-b:b-a;
  if(d<=0)return `<span class="prog-ok">Continue : la prochaine fois sera la bonne !</span>`;
  return `<span class="prog-ok">${t.lower?`${d.toFixed(1).replace(".",",")} s plus rapide`:`+${d} ${t.unit}`} depuis ton premier test ! 📈</span>`;
}
function renderTests(root){
  const done=testedThisMonth();
  root.innerHTML=`<a class="back" href="#jardin">‹ Jardin</a>
    <div class="lesson-head"><h2>📏 Mes tests</h2><p>Une fois par mois, avec papa, tu fais ces tests. Les courbes te montrent tes progrès.</p></div>
    <div class="carnet-c ${done?"":"tell"}"><span aria-hidden="true">${done?"✅":"📅"}</span><div><strong>${done?"Tests faits ce mois-ci":"C'est le mois des tests !"}</strong>
      <small>${done?"Tu peux en refaire si tu veux, ou attendre le mois prochain.":"Fais-en au moins 3 aujourd'hui ou ce week-end."}</small></div><i></i></div>
    <div class="lessons">${TESTS.map(t=>{const b=best(t),n=ofT(t.id).length;return `<a class="lesson-card" href="#test-${t.id}"><div class="n" aria-hidden="true">${t.em}</div>
      <div><strong>${t.t}</strong><span>${b!=null?"Record : "+fmtV(t,b)+" · "+n+" mesure"+(n>1?"s":""):"Pas encore testé"}</span></div><div class="st">›</div></a>`}).join("")}</div>`;
}
function renderTest(root,id){
  const t=TESTS.find(x=>x.id===id);if(!t){location.hash="#tests";return}
  const b=best(t),r=ofT(t.id);
  root.innerHTML=`<a class="back" href="#tests">‹ Mes tests</a>
    <div class="lesson-head"><h2>${t.em} ${t.t}</h2><p>${t.how}</p></div>
    <section class="box">
      ${t.kind==="chrono"?`<div class="sw"><span class="sw-t">0,0</span><button class="btn sw-go" type="button">▶ Partez !</button><button class="btn ghost sw-rs" type="button">↺</button></div>`
        :t.secs?`<div class="sw"><span class="sw-t">${t.secs}</span><button class="btn sw-go" type="button">▶ ${t.secs} secondes</button></div>`:""}
      <label class="rec" for="tv">Mon résultat (${t.unit})<input id="tv" type="number" inputmode="decimal" step="${t.kind==="chrono"?"0.1":"1"}" min="0" placeholder="${t.kind==="chrono"?"ex. 18,5":"ex. 12"}"></label>
      <button class="btn finish" type="button" id="tsave">✓ Enregistrer</button><div class="t-out" aria-live="polite"></div>
    </section>
    <section class="box"><h3>📈 Mes résultats</h3>
      ${r.length?`<p style="margin:0">Record : <b>${fmtV(t,b)}</b>. ${progressTxt(t)}</p>${sparkline(t)}
        <ul class="t-hist">${r.slice().reverse().map(q=>`<li><span>${fmtD(q.date)}</span><b>${fmtV(t,q.v)}</b></li>`).join("")}</ul>`:`<p class="lvl-tip">Ton premier résultat apparaîtra ici.</p>`}
      ${t.exo?`<p style="margin:0">Pour progresser : <a href="#exo-${t.exo}">l'exercice du Jardin</a></p>`:""}
    </section>`;
  const inp=root.querySelector("#tv"),tEl=root.querySelector(".sw-t"),go=root.querySelector(".sw-go");
  if(t.kind==="chrono"){let t0=0,iv=null;
    go.onclick=()=>{if(iv){clearInterval(iv);iv=null;const v=(performance.now()-t0)/1000;tEl.textContent=v.toFixed(1).replace(".",",");inp.value=v.toFixed(1);go.textContent="▶ Partez !";window.Son&&Son.bip();return}
      t0=performance.now();window.Son&&Son.sifflet();go.textContent="⏹ Stop !";iv=setInterval(()=>{if(!tEl.isConnected){clearInterval(iv);return}tEl.textContent=((performance.now()-t0)/1000).toFixed(1).replace(".",",")},100)};
    root.querySelector(".sw-rs").onclick=()=>{location.hash="#test-"+t.id;renderTest(root,id)};
  } else if(t.secs){let iv=null;
    go.onclick=()=>{if(iv)return;let left=t.secs;window.Son&&Son.sifflet();go.disabled=true;
      iv=setInterval(()=>{if(!tEl.isConnected){clearInterval(iv);return}left--;tEl.textContent=left;
        if(left<=0){clearInterval(iv);iv=null;go.disabled=false;tEl.textContent="Fini !";window.Son&&Son.finMatch();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch{}inp.focus()}},1000)};
  }
  root.querySelector("#tsave").onclick=()=>{
    const v=parseFloat(String(inp.value).replace(",","."));
    if(isNaN(v)||v<0){root.querySelector(".t-out").innerHTML=`<p class="lvl-tip">Écris ton résultat dans la case, puis enregistre.</p>`;return}
    const old=best(t),L=tests();const today=loc(new Date());
    L.push({id:t.id,date:today,v:t.kind==="chrono"?Math.round(v*10)/10:Math.round(v)});ps.set("tests",L);
    const rec=old==null||(t.lower?v<old:v>old);
    if(window.Carte&&!log().some(e=>e.id==="test-"+t.id&&e.date.slice(0,7)===today.slice(0,7)))Carte.gain("test-"+t.id,t.st,t.t);
    if(rec&&old!=null){window.Son&&Son.fanfare()}
    renderTest(root,id);
    root.querySelector(".t-out").innerHTML=`<div class="win"><div class="big-badge">${rec?"🏆":"💪"}</div><b>${rec&&old!=null?"Nouveau record !":old==null?"Premier test enregistré !":"C'est noté !"}</b>${fmtV(t,v)}</div>`;
  };
}

/* ---------- Programme de la semaine ---------- */
const STN={VIT:"Vitesse",DRI:"Dribble",PAS:"Passe",TIR:"Tir",CON:"Contrôle",DEF:"Défense"};
const QTH={DRI:"duels",CON:"tech",PAS:"tact",TIR:"tech",VIT:"sante",DEF:"regles"};
function focus(){
  // 1) ce qu'il a écrit vouloir travailler / l'objectif raté au dernier match ; 2) sinon ses 2 notes les plus basses
  const s=window.Carte?Carte.computeStats().s:{};
  const low=Object.keys(STN).sort((a,b)=>(s[a]-s[b])||(a<b?-1:1));
  let f=low[0],why=`ta note la plus basse est ${STN[f]} (${s[f]})`;
  const keys=Object.keys(localStorage).filter(k=>k.startsWith("carnet-")).sort();
  for(let i=keys.length-1;i>=0;i--){const c=ps.get(keys[i])||{};if(!c.bilan)continue;
    const miss=(c.obj||[]).filter(o=>!(c.bilan.faits||[]).includes(o));
    const OST={dribble:"DRI",repli:"DEF",centre:"PAS",tete:"CON",tir:"TIR",appel:"VIT",gauche:"CON",parler:"PAS",proteger:"CON",patient:"DEF"};
    if(miss.length&&OST[miss[0]]){f=OST[miss[0]];why=`au dernier match, tu n'as pas réussi « ${miss[0]==="dribble"?"tenter 3 dribbles":miss[0]==="repli"?"revenir défendre":miss[0]==="centre"?"faire 2 centres":miss[0]==="tete"?"regarder avant de recevoir":miss[0]==="tir"?"tirer près du but":miss[0]==="appel"?"faire des appels":miss[0]==="gauche"?"utiliser ton pied gauche":miss[0]==="parler"?"parler aux copains":miss[0]==="proteger"?"protéger le ballon":"défendre debout"} »`}
    break}
  const f2=low.find(k=>k!==f);
  return {f,f2,why};
}
function drillsFor(st,n,salt){
  const D=(window.Jardin?Jardin.DRILLS:[]).filter(d=>d.stats.includes(st));
  return D.length?Array.from({length:n},(_,i)=>D[(salt+i)%D.length]):[];
}
function build(){
  const m=monday(),wk=loc(m),{f,f2,why}=focus(),salt=Math.round(m.getTime()/6048e5);
  const sat=loc(dayOf(m,5)),match=typeof EVENTS!=="undefined"?EVENTS.find(e=>e.d===sat):null;
  const A=drillsFor(f,6,salt),B=drillsFor(f2,3,salt);
  const G=window.Plus?Plus.GESTES:[],F=window.Duels?Duels.FICHES:[];
  const geste=G[salt%Math.max(1,G.length)];
  const FC=f==="DEF"?F.filter(x=>x.cat==="pre"):f==="CON"?F.filter(x=>x.cat==="gar"):F.filter(x=>x.cat==="dri");
  const fiche=FC[salt%Math.max(1,FC.length)]||F[0],fiche2=FC[(salt+1)%Math.max(1,FC.length)]||fiche;
  const it={
    warm:{k:"warm",t:"Échauffement guidé",h:"#echauffement",id:"echauffement",min:5},
    exo:d=>d&&{k:"exo",t:d.title,h:"#exo-"+d.id,id:d.id,min:d.min},
    geste:g=>g&&{k:"geste",t:"Geste : "+g.title,h:"#geste-"+g.id,id:"geste-"+g.id,min:g.min},
    fiche:x=>x&&{k:"fiche",t:"Fiche : "+x.title,h:"#duel-"+x.key,id:"duel-"+x.key,min:5},
    quiz:th=>({k:"quiz",t:"Quiz "+({duels:"Dribble & duels",tech:"Technique",tact:"Tactique",sante:"Corps de champion",regles:"Règles",mental:"Mental"}[th]),h:"#quiz-t-"+th,id:"quiz-"+th,min:5,anyQuiz:true}),
    jour:{k:"quiz",t:"Le quiz du jour",h:"#quiz-jour",id:"quiz-jour",min:3},
    test:{k:"test",t:"Tests du mois",h:"#tests",id:"test-",min:15,prefix:true},
    carnet:{k:"carnet",t:"Choisis tes objectifs pour demain",h:match?"#carnet-"+match.d:"#carnet",min:2,carnet:match&&match.d,obj:true},
    bilan:{k:"carnet",t:"Fais ton bilan de match",h:match?"#carnet-"+match.d:"#carnet",min:3,carnet:match&&match.d,bilan:true},
    match:{k:"match",t:match?match.t+" ! Joue tes objectifs":"",h:"#calendrier",min:0,info:true},
    papa:{k:"exo",t:"1 contre 1 contre papa",h:"#exo-papa1c1",id:"papa1c1",min:6},
    repos:{k:"repos",t:"Repos : regarde une vidéo de ton geste",h:geste?"#geste-"+geste.id:"#gestes",min:0,info:true},
  };
  const days=[
    [it.warm,it.exo(A[0]),it.exo(A[1])],
    [it.geste(f==="DRI"||f==="VIT"?geste:null)||it.fiche(fiche),it.exo(B[0]),it.quiz(QTH[f])],
    [it.warm,it.exo(A[2]),it.exo(B[1]),it.jour],
    [it.fiche(fiche2),it.quiz("mental")],
    [testedThisMonth()?it.exo(A[3]):it.test,match?it.carnet:it.exo(A[4])],
    match?[it.warm,it.match]:[it.papa,it.exo(A[5])],
    match?[it.bilan,it.repos]:[it.repos,it.jour],
  ].map(d=>d.filter(Boolean));
  return {wk,f,f2,why,days,match};
}
function isDone(item,date){
  const L=log();
  if(item.info)return false;
  if(item.carnet){const c=ps.get("carnet-"+item.carnet)||{};return item.bilan?!!c.bilan:(c.obj||[]).length>0}
  if(item.k==="test")return tests().some(r=>r.date===date);
  if(item.id==="quiz-jour")return (ps.get("qz-daily")||{}).date===date;
  return L.some(e=>e.date===date&&(e.id===item.id||(item.anyQuiz&&e.id==="quiz")));
}
// Les dates du journal sont en UTC (toISOString) : on compare avec la même chose
const keyOf=d=>iso(new Date(d.getFullYear(),d.getMonth(),d.getDate(),12));
function today(){const P=build(),i=(new Date().getDay()+6)%7,d=keyOf(new Date());return {P,items:P.days[i],date:d,done:P.days[i].map(x=>isDone(x,d))}}
function render(root){
  const P=build(),m=monday(),ti=(new Date().getDay()+6)%7;
  const total=P.days.flat().filter(x=>!x.info).length,done=P.days.reduce((a,d,i)=>a+d.filter(x=>isDone(x,keyOf(dayOf(m,i)))).length,0);
  root.innerHTML=`<a class="back" href="#jardin">‹ Jardin</a>
    <div class="lesson-head"><h2>🗓️ Mon programme</h2><p>Cette semaine, on travaille surtout <b>${STN[P.f]}</b>, parce que ${esc(P.why)}. Et un peu de ${STN[P.f2]}.</p></div>
    <div class="xp"><div class="xp-bar"><i style="width:${total?Math.round(done/total*100):0}%"></i></div><p><b>${done}</b> sur ${total} faits cette semaine</p></div>
    <div class="week">${P.days.map((d,i)=>{const dt=dayOf(m,i),k=keyOf(dt),past=i<ti,cur=i===ti;
      return `<section class="day ${cur?"cur":""} ${past?"past":""}"><h3>${JOURS[i]} <small>${dt.getDate()}/${dt.getMonth()+1}${cur?" · aujourd'hui":""}</small></h3>
      <ul>${d.map(x=>{const ok=isDone(x,k);return `<li class="${ok?"ok":""} ${x.info?"info":""}"><a href="${x.h}"><i aria-hidden="true">${ok?"✓":x.info?"ℹ️":"○"}</i><span>${esc(x.t)}</span>${x.min?`<small>${x.min} min</small>`:""}</a></li>`}).join("")}</ul></section>`}).join("")}</div>
    <p class="badges-txt">Le programme change chaque lundi, en fonction de ta carte et de ton dernier bilan de match.</p>`;
}
window.Programme={render,today,renderTests,renderTest,TESTS,testedThisMonth,best,ofT,fmtV};
})();
