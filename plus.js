/* Sons, défis de la semaine, gestes techniques animés, « Que fais-tu ? », météo du samedi, mode hors ligne. */
(function(){
const ps={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Sons (fabriqués par le téléphone, pas de fichier à télécharger) ---------- */
const Son=(()=>{
  let ctx=null;
  const on=()=>ps.get("son-off")!==true;
  const ac=()=>{try{if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C()}if(ctx.state==="suspended")ctx.resume();return ctx}catch{return null}};
  // iPhone : le son ne peut démarrer qu'après un toucher de l'écran
  addEventListener("pointerdown",()=>{if(on())ac()},{capture:true,passive:true});
  function osc(type,f,t0,d,vol,mod){
    const c=ac();if(!c)return;const s=c.currentTime+.02+t0;
    const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,s);
    if(mod){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=mod[0];lg.gain.value=mod[1];l.connect(lg);lg.connect(o.frequency);l.start(s);l.stop(s+d+.05)}
    g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(vol,s+.02);g.gain.setValueAtTime(vol,s+Math.max(.03,d-.05));g.gain.linearRampToValueAtTime(0,s+d);
    o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d+.05);
  }
  const whistle=(t0,d)=>osc("sine",2750,t0,d,.22,[38,260]); // trille du sifflet d'arbitre
  const S={
    sifflet(){if(on())whistle(0,.45)},
    finMatch(){if(on()){whistle(0,.28);whistle(.4,.28);whistle(.8,.9)}},
    bip(){if(on())osc("sine",880,0,.14,.18)},
    ding(){if(on()){osc("sine",988,0,.16,.2);osc("sine",1319,.12,.32,.2)}},
    fanfare(){if(on())[523,659,784,1047].forEach((f,i)=>osc("triangle",f,i*.13,i===3?.55:.16,.22))},
    bravo(){
      if(!on())return;S.fanfare();const c=ac();if(!c)return;
      // applaudissements : du bruit découpé en petites rafales
      const len=Math.floor(c.sampleRate*2.2),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
      for(let n=0;n<80;n++){const st=Math.floor(Math.random()*(len-4000)),L=500+Math.random()*1500,a=.25+Math.random()*.6;
        for(let i=0;i<L;i++)d[st+i]+=(Math.random()*2-1)*a*Math.exp(-i/(L/4))}
      const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),s=c.currentTime+.5;
      src.buffer=buf;f.type="bandpass";f.frequency.value=1800;f.Q.value=.6;
      g.gain.setValueAtTime(.45,s);g.gain.linearRampToValueAtTime(0,s+2.2);
      src.connect(f);f.connect(g);g.connect(c.destination);src.start(s);
    },
    on,set(v){ps.set("son-off",!v);if(v)ac()}
  };
  return S;
})();
window.Son=Son;

/* ---------- Défis de la semaine ---------- */
const drill=id=>(window.Jardin&&Jardin.DRILLS.find(d=>d.id===id))||null;
const stOf=e=>e.st||(drill(e.id)||{}).stats||[];
const isDrill=id=>!!drill(id);
const DEFIS=[
  {id:"seances",t:"Fais du foot au jardin 3 jours différents",goal:3,st:"VIT",p:L=>new Set(L.filter(e=>isDrill(e.id)).map(e=>e.date)).size},
  {id:"exos",t:"Termine 8 exercices (n'importe lesquels)",goal:8,st:"CON",p:L=>L.length},
  {id:"echauf",t:"Fais 2 échauffements complets",goal:2,st:"VIT",p:L=>L.filter(e=>e.id==="echauffement").length},
  {id:"gestes",t:"Travaille 3 gestes techniques différents",goal:3,st:"DRI",p:L=>new Set(L.filter(e=>e.id.startsWith("geste-")).map(e=>e.id)).size},
  {id:"tir",t:"Fais 3 exercices qui font monter le Tir",goal:3,st:"TIR",p:L=>L.filter(e=>stOf(e).includes("TIR")).length},
  {id:"lecon",t:"Fais l'exercice de 2 leçons du Coach",goal:2,st:"PAS",p:L=>new Set(L.filter(e=>e.id.startsWith("lecon-")).map(e=>e.id)).size},
  {id:"papa",t:"Fais 2 exercices avec papa ou maman",goal:2,st:"DEF",p:L=>L.filter(e=>(drill(e.id)||{}).who==="papa").length},
  {id:"situ",t:"Joue 2 fois à « Que fais-tu ? »",goal:2,st:"PAS",p:L=>L.filter(e=>e.id==="situations").length},
  {id:"jongles",t:"Fais les jongles 3 fois",goal:3,st:"CON",p:L=>L.filter(e=>e.id==="jongles").length},
  {id:"defense",t:"Fais 3 exercices qui font monter la Défense",goal:3,st:"DEF",p:L=>L.filter(e=>stOf(e).includes("DEF")).length},
  {id:"duels",t:"Essaie 3 fiches « Dribble & duels » différentes",goal:3,st:"DRI",p:L=>new Set(L.filter(e=>e.id.startsWith("duel-")).map(e=>e.id)).size},
  {id:"parcours",t:"Réussis 2 défis de ton parcours dribble",goal:2,st:"DRI",p:L=>L.filter(e=>e.id.startsWith("dribble-")).length},
];
function monday(){const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);d.setHours(12,0,0,0);return d}
function weekDefis(){
  const m=monday(),wk=ymd(m),n=Math.round(m.getTime()/6048e5),start=(n*3)%DEFIS.length;
  return {wk,list:[0,1,2].map(i=>DEFIS[(start+i)%DEFIS.length])};
}
function defisState(){
  const {wk,list}=weekDefis(),log=ps.get("jardin-log")||[];
  const L=log.filter(e=>e.date>=wk&&e.id!=="quiz"&&!String(e.id).startsWith("defi-"));
  return list.map(d=>({d,v:Math.min(d.goal,d.p(L)),done:log.some(e=>e.id===`defi-${wk}-${d.id}`),key:`defi-${wk}-${d.id}`}));
}
function defisHTML(){
  const S=defisState(),STATS=window.Carte?Carte.STATS:{};
  return `<section class="box"><h3>🎯 Défis de la semaine</h3><div class="defis">${S.map(s=>`
    <div class="defi ${s.done?"ok":""}"><span>${s.done?"✅ ":""}${s.d.t}</span><small>${s.v}/${s.d.goal}</small>
      <div class="bar"><i style="width:${s.v/s.d.goal*100}%"></i></div></div>`).join("")}</div>
    <p style="margin:0;color:var(--muted);font-size:.88rem">Chaque défi réussi : +4 sur ta carte (${S.map(s=>STATS[s.d.st]).join(", ")}). Nouveaux défis chaque lundi !</p></section>`;
}
function checkDefis(){
  if(!window.Carte)return;
  for(const s of defisState()) if(!s.done&&s.v>=s.d.goal){
    Carte.toast(`🎯 Défi réussi : ${s.d.t} !`);Son.fanfare();
    Carte.gain(s.key,[s.d.st,s.d.st],"Défi");
  }
}

/* ---------- Gestes techniques : vue de dessus, on voit les pieds ---------- */
// Pieds donnés par rapport au corps : [x, y, rotation] ; le joueur regarde vers le haut quand la rotation du corps vaut 0
const SL=[-5,3,0],SR=[5,3,0];
const rot=(x,y,a)=>{const r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return [x*c-y*s,x*s+y*c]};
function K(t,bx,by,br,L,R,B,lin){const l=rot(L[0],L[1],br),r=rot(R[0],R[1],br);
  return {t,lin,b:[bx,by,br],L:[bx+l[0],by+l[1],br+(L[2]||0)],R:[bx+r[0],by+r[1],br+(R[2]||0)],B}}
// Roulette : le joueur tourne autour du ballon, qui reste sous une semelle
function roulette(){
  const k=[K(0,50,74,0,SL,SR,[50,62]),K(.7,50,62,0,SL,[5,1,0],[52,53]),K(1.1,50,60,0,SL,[0,-7,0],[50,53])];
  for(let i=1;i<=9;i++){
    const a=-30*i,e=i/9,ball=[50+8*e,53+6*e],off=rot(0,7,a),body=[ball[0]+off[0],ball[1]+off[1]];
    const loc=rot(ball[0]-body[0],ball[1]-body[1],-a);
    k.push(K(1.1+i*.17,body[0],body[1],a,a>-135?SL:[loc[0],loc[1],0],a>-135?[loc[0],loc[1],0]:SR,ball,true));
  }
  k.push(K(3.3,60,60,-270,SL,SR,[71,59]),K(4.1,64,60,-270,SL,[5,1,0],[75,59]));
  return k;
}
const GESTES=[
{id:"passement",title:"Le passement de jambes",em:"🌀",min:5,stats:["DRI","VIT"],
 tip:"Le secret : c'est ton corps qui ment ! Penche bien les épaules du côté de la feinte.",
 keys:[K(0,50,74,0,SL,SR,[50,62]),K(.8,50,62,0,SL,[5,1,0],[50,50]),K(1.15,50,60,0,SL,[-4,-9,-25],[50,50]),
   K(1.5,52,60,12,SL,[9,-7,25],[50,50]),K(1.8,53,60,15,[-6,3,0],[9,-2,20],[50,50]),K(2.2,52,58,5,[0,-6,-15],[8,1,10],[50,50]),
   K(2.6,46,55,-25,[-5,-4,-20],[6,2,0],[36,42]),K(3.3,41,47,-30,SL,SR,[35,38]),K(4,37,41,-30,SL,[5,-1,0],[31,32])],
 def:[[0,50,24],[1.5,50,25],[1.9,58,27],[2.6,60,28],[3.5,58,27]],
 caps:[[0,.8,"Tu arrives en conduite, le ballon devant toi."],[.8,1.8,"Le pied DROIT passe PAR-DESSUS le ballon sans le toucher et se pose à droite. Ton corps penche à droite : le défenseur y croit !"],[1.8,2.7,"Tu repars de l'autre côté : l'extérieur du pied GAUCHE pousse le ballon à gauche…"],[2.7,4.4,"…et tu accélères !"]],
 steps:["Conduis le ballon vers le défenseur, pas trop vite.","À 2 pas de lui, passe le pied droit par-dessus le ballon, de l'intérieur vers l'extérieur, SANS le toucher.","Pose ton pied droit à droite du ballon et penche ton corps à droite.","Pousse le ballon à gauche avec l'extérieur du pied gauche et ACCÉLÈRE."],
 exo:"1 plot = le défenseur. 10 passements en partant à gauche, puis 10 de l'autre côté (pied gauche par-dessus, extérieur du pied droit).",
 yt:["passement de jambes tuto enfant","step over football tutorial"]},
{id:"crochet-int",title:"Le crochet intérieur",em:"↩️",min:5,stats:["DRI","CON"],
 tip:"Plie bien les genoux : plus tu es bas, plus tu changes de direction vite.",
 keys:[K(0,56,74,0,SL,SR,[56,62]),K(.8,56,62,0,SL,[5,1,0],[56,50]),K(1.15,56,60,0,SL,[6,-9,-30],[56,50]),
   K(1.5,54,59,-25,SL,[-2,-9,-70],[42,50]),K(2.2,44,54,-80,SL,SR,[32,50]),K(3,37,53,-85,SL,[5,1,0],[26,50]),K(3.7,33,53,-85,SL,SR,[22,50])],
 def:[[0,56,26],[1.4,56,30],[2.2,57,38],[3,54,42]],
 caps:[[0,.9,"Tu conduis tout droit vers le défenseur…"],[.9,1.6,"…l'INTÉRIEUR du pied droit frappe le ballon sur le côté et l'emmène à gauche…"],[1.6,3.8,"…tu changes de direction d'un coup : le défenseur continue tout droit !"]],
 steps:["Conduis le ballon en face du défenseur.","Mets ton pied droit à côté du ballon, du côté droit.","Avec l'INTÉRIEUR du pied, tire le ballon vers la gauche, devant ton pied gauche.","Pars tout de suite dans la nouvelle direction."],
 exo:"2 plots à 8 grands pas. Conduis d'un plot à l'autre : à chaque plot, crochet intérieur et retour. Pied droit, puis pied gauche.",
 yt:["crochet intérieur football enfant","inside cut football drill"]},
{id:"crochet-ext",title:"Le crochet extérieur",em:"↪️",min:5,stats:["DRI","VIT"],
 tip:"Le geste préféré des ailiers droits : tu pars vers la ligne avec ton bon pied.",
 keys:[K(0,46,74,0,SL,SR,[46,62]),K(.8,46,62,0,SL,[5,1,0],[46,50]),K(1.15,46,60,0,SL,[-3,-9,20],[46,50]),
   K(1.5,48,59,25,SL,[4,-9,60],[60,50]),K(2.2,58,54,80,SL,SR,[70,50]),K(3,65,53,85,SL,[5,1,0],[76,50]),K(3.7,69,53,85,SL,SR,[80,50])],
 def:[[0,46,26],[1.4,46,30],[2.2,45,38],[3,48,42]],
 caps:[[0,.9,"Tu conduis tout droit…"],[.9,1.6,"…l'EXTÉRIEUR du pied droit pousse le ballon vers la droite…"],[1.6,3.8,"…et tu files le long de la ligne !"]],
 steps:["Conduis le ballon en face du défenseur.","Ton pied droit vient un peu à GAUCHE du ballon, la pointe tournée vers l'intérieur.","Pousse le ballon vers la droite avec l'extérieur du pied (le côté des petits orteils).","Accélère tout de suite, le long de la ligne."],
 exo:"Slalom entre 5 plots uniquement avec l'extérieur du pied droit. Puis le même avec l'extérieur du pied gauche.",
 yt:["crochet extérieur football","outside cut football kids"]},
{id:"roulette",title:"La roulette",em:"🔄",min:5,stats:["DRI","CON"],
 tip:"Le geste de Zidane ! Commence TRÈS lentement, sans défenseur, puis accélère petit à petit.",
 keys:roulette(),
 def:[[0,50,26],[1.6,50,34],[2.5,50,40],[3.3,47,44]],
 caps:[[0,1.1,"Le défenseur arrive. Semelle du pied DROIT sur le ballon…"],[1.1,1.9,"…tu tournes en tirant le ballon avec la semelle : ton dos passe face au défenseur…"],[1.9,2.7,"…la semelle du pied GAUCHE reprend le ballon et tu finis le tour…"],[2.7,4.1,"…tu repars de l'autre côté !"]],
 steps:["Arrête le ballon avec la semelle du pied droit.","Tire-le vers toi en tournant sur toi-même : ton dos se retrouve face au défenseur.","Pose le pied droit, et reprends le ballon avec la semelle du pied gauche en continuant de tourner.","Finis le tour et accélère de l'autre côté."],
 exo:"10 roulettes lentes sur place, puis 10 en marchant, puis 5 face à un plot. Le ballon ne doit jamais s'échapper.",
 yt:["roulette marseillaise tuto enfant","roulette zidane apprendre"]},
{id:"rateau",title:"Le râteau (la semelle)",em:"🧹",min:5,stats:["DRI","CON"],
 tip:"Très utile quand un défenseur tend la jambe pour tacler : le ballon n'est plus là !",
 keys:[K(0,50,72,0,SL,SR,[50,62]),K(.7,50,62,0,SL,[5,1,0],[52,53]),K(1.1,50,62,0,SL,[3,-8,0],[53,54]),
   K(1.7,47,62,0,[-9,4,0],[-6,-8,-10],[41,54]),K(2.1,44,61,-15,[-6,-5,0],[2,3,0],[39,53]),
   K(2.5,42,58,-30,[-4,-6,-10],[5,3,0],[32,44]),K(3.2,38,50,-30,SL,SR,[32,40]),K(3.9,35,45,-30,SL,[5,-1,0],[29,35])],
 def:[[0,50,24],[1.3,50,32],[1.8,53,40],[2.6,55,42]],
 caps:[[0,1.1,"Semelle du pied DROIT sur le ballon…"],[1.1,1.8,"…tu le fais rouler sur le côté, de droite à gauche, sous ta semelle…"],[1.8,4,"…le pied gauche le pousse vers l'avant, et tu repars !"]],
 steps:["Pose la semelle du pied droit sur le dessus du ballon.","Fais-le rouler vers la gauche, devant ton pied gauche.","Pousse-le vers l'avant avec le pied gauche.","Le défenseur a tendu la jambe ? Trop tard, le ballon a bougé !"],
 exo:"20 râteaux de droite à gauche, puis 20 de gauche à droite avec la semelle gauche. Ensuite : râteau + accélération jusqu'à un plot.",
 yt:["semelle football enfant dribble","sole roll football tutorial"]},
{id:"feinte-frappe",title:"La feinte de frappe",em:"🎭",min:6,stats:["DRI","TIR"],
 tip:"Regarde le but avant : le défenseur doit vraiment croire que tu vas tirer.",
 keys:[K(0,50,72,0,SL,SR,[50,62]),K(.7,50,60,0,SL,[5,1,0],[50,50]),K(1.1,50,60,0,[-6,0,0],[6,12,0],[50,50]),
   K(1.45,50,59,0,[-6,0,0],[2,-9,0],[50,50]),K(1.8,49,58,-25,[-6,0,0],[-2,-9,-60],[38,48]),
   K(2.6,40,54,-70,SL,SR,[28,48]),K(3.3,34,53,-80,SL,[5,1,0],[24,48])],
 def:[[0,50,22],[1.1,50,28],[1.5,52,36],[1.8,56,40],[2.6,58,42]],
 caps:[[0,1,"Tu arrives face au défenseur…"],[1,1.5,"…tu armes une grosse frappe : le défenseur se jette pour la contrer !"],[1.5,2.2,"…mais tu ne frappes pas : l'intérieur du pied emmène le ballon de l'autre côté…"],[2.2,3.5,"…et tu es seul face au but !"]],
 steps:["Arrive face au défenseur, comme pour frapper.","Arme ta jambe droite bien en arrière : il faut que ce soit crédible !","Au dernier moment, ne frappe pas : passe le pied devant le ballon et emmène-le à gauche avec l'intérieur.","Frappe ou passe tout de suite."],
 exo:"1 plot = le défenseur, 2 plots = le but. 10 fois : feinte de frappe, crochet, puis VRAIE frappe.",
 yt:["feinte de frappe football","fake shot football tutorial kids"]},
{id:"elastico",title:"L'élastico (le geste de Ronaldinho)",em:"🐍",min:6,stats:["DRI","CON"],
 tip:"Le geste préféré de Ronaldinho ! Le même pied pousse le ballon dehors, puis le ramène dedans, très vite, comme un élastique.",
 keys:[K(0,50,74,0,SL,SR,[50,62]),K(.8,50,62,0,SL,[5,1,0],[50,50]),K(1.1,50,60,0,SL,[-1,-8,15],[50,51]),
   K(1.4,51,60,8,SL,[1,-8,30],[55,51]),K(1.6,52,59,12,SL,[9,-8,-15],[56,51]),K(1.85,49,58,-20,SL,[1,-9,-40],[42,50]),
   K(2.4,43,54,-35,SL,SR,[36,44]),K(3.1,38,47,-35,SL,[5,-1,0],[32,38])],
 def:[[0,50,24],[1.4,50,30],[1.7,56,33],[2.4,58,36],[3.1,56,34]],
 caps:[[0,1.1,"Tu arrives face au défenseur…"],[1.1,1.6,"…l'EXTÉRIEUR du pied droit pousse le ballon à droite : le défenseur y va…"],[1.6,2.2,"…et tout de suite l'INTÉRIEUR du même pied le ramène à gauche !"],[2.2,3.3,"…tu files de l'autre côté."]],
 steps:["Commence SANS défenseur et très lentement.","Avec l'extérieur du pied droit, pousse un peu le ballon vers la droite.","Sans poser le pied, fais le tour du ballon et ramène-le vers la gauche avec l'intérieur du même pied.","Quand c'est fluide, accélère : les deux touches doivent presque se toucher. Puis pars en sprint."],
 exo:"10 élasticos lents sur place, 10 en marchant, puis 5 face à un plot. Le ballon reste toujours près du pied.",
 yt:["élastico tuto enfant","Ronaldinho elastico compilation"]},
{id:"petitpont",title:"Le petit pont",em:"🌉",min:5,stats:["DRI","VIT"],
 tip:"Quand le défenseur écarte les jambes, le ballon passe dessous… et toi tu passes à côté pour le récupérer !",
 keys:[K(0,50,74,0,SL,SR,[50,62]),K(.9,50,62,0,SL,[5,1,0],[50,50]),K(1.3,50,58,0,SL,[2,-7,0],[50,48]),
   K(1.65,51,57,0,SL,SR,[50,30]),K(2.2,60,44,10,SL,SR,[50,22]),K(3,56,28,-20,SL,SR,[50,16]),K(3.6,52,20,-10,SL,[5,-1,0],[50,12])],
 def:[[0,50,24],[1.3,50,30],[2,50,31],[2.6,49,30]],
 caps:[[0,1.2,"Le défenseur arrive et ouvre les jambes pour tacler…"],[1.2,1.8,"…une petite touche de la pointe ou de l'intérieur : le ballon passe ENTRE ses jambes !"],[1.8,3.6,"…tu le contournes en courant et tu récupères le ballon derrière lui."]],
 steps:["Regarde les jambes du défenseur : il les écarte ?","Pousse le ballon doucement, au sol, entre ses jambes.","Contourne-le tout de suite, du côté où il ne regarde pas.","Récupère le ballon derrière lui et file."],
 exo:"Avec papa : il se met jambes écartées, tu fais 10 petits ponts au pas, puis en courant. Ensuite, papa ferme les jambes au hasard !",
 yt:["petit pont tuto enfant","Ronaldinho petit pont nutmeg"]},
];
const NS="http://www.w3.org/2000/svg";
const mk=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const lerpA=(a,b,e)=>a.map((v,i)=>v+(b[i]-v)*e);
function poseAt(m,t){
  const k=m.keys;if(t<=k[0].t)return k[0];
  for(let i=1;i<k.length;i++)if(t<=k[i].t){const a=k[i-1],b=k[i],x=(t-a.t)/(b.t-a.t),e=b.lin?x:x*x*(3-2*x);
    return {b:lerpA(a.b,b.b,e),L:lerpA(a.L,b.L,e),R:lerpA(a.R,b.R,e),B:lerpA(a.B,b.B,e)}}
  return k[k.length-1];
}
function defAt(k,t){if(t<=k[0][0])return k[0].slice(1);for(let i=1;i<k.length;i++)if(t<=k[i][0]){const a=k[i-1],b=k[i],x=(t-a[0])/(b[0]-a[0]),e=x*x*(3-2*x);return [a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e]}return k[k.length-1].slice(1)}
function makeGeste(m){
  const dur=m.keys[m.keys.length-1].t;
  const wrap=document.createElement("div");wrap.className="geste player";
  // cadrage automatique sur la zone où bougent le joueur et le ballon
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(let t=0;t<=dur;t+=.1){const p=poseAt(m,t);for(const q of [p.b,p.L,p.R,p.B,defAt(m.def,t)]){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}}
  x0-=9;y0-=9;x1+=9;y1+=9;let w=x1-x0,h=y1-y0;
  if(w/h<1.25){const nw=h*1.25;x0-=(nw-w)/2;w=nw}else{const nh=w/1.25;y0-=(nh-h)/2;h=nh}
  const svg=mk("svg",{viewBox:`${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`,role:"img","aria-label":"Geste animé : "+m.title},null);wrap.appendChild(svg);
  mk("rect",{x:x0-5,y:y0-5,width:w+10,height:h+10,style:"fill:var(--pitch)"},svg);
  for(let y=Math.floor(y0/20)*20;y<y0+h;y+=20) mk("rect",{x:x0-5,y,width:w+10,height:10,class:"f-stripe"},svg);
  const clampD=d=>[Math.max(x0+6,Math.min(x0+w-6,d[0])),Math.max(y0+6,Math.min(y0+h-6,d[1]))];
  const trail=mk("path",{class:"g-trail",d:""},svg);
  const dg=mk("g",{},svg);mk("circle",{r:5.5,class:"g-def"},dg);const dt=mk("text",{class:"a-lab opp"},dg);dt.textContent="";
  const body=mk("g",{},svg);mk("ellipse",{rx:10.5,ry:4,class:"g-body"},body);mk("circle",{r:4,class:"g-head"},body);mk("path",{d:"M0 -8L-2 -4.4H2Z",class:"g-head"},body);
  const foot=(c,t)=>{const g=mk("g",{},svg);mk("ellipse",{rx:2.9,ry:5.4,class:"g-foot "+c},g);const x=mk("text",{class:"g-flab"},g);x.textContent=t;return g};
  const fL=foot("L","G"),fR=foot("R","D");
  const ball=mk("circle",{r:3.9,class:"ball"},svg);
  const cap=document.createElement("div");cap.className="cap";wrap.appendChild(cap);
  const ctrl=document.createElement("div");ctrl.className="ctrl";
  ctrl.innerHTML=`<button type="button" class="pp">⏸ Pause</button><button type="button" class="sl" aria-pressed="false">🐢 Ralenti</button><button type="button" class="rp">↺ Revoir</button><div class="prog"><i></i></div>`;
  wrap.appendChild(ctrl);const prog=ctrl.querySelector(".prog i");
  const pts=[];for(let t=0;t<=dur+.001;t+=.05)pts.push([t,poseAt(m,t).B]);
  function draw(t){
    const p=poseAt(m,t);
    body.setAttribute("transform",`translate(${p.b[0]} ${p.b[1]}) rotate(${p.b[2]})`);
    fL.setAttribute("transform",`translate(${p.L[0]} ${p.L[1]}) rotate(${p.L[2]})`);
    fR.setAttribute("transform",`translate(${p.R[0]} ${p.R[1]}) rotate(${p.R[2]})`);
    ball.setAttribute("cx",p.B[0]);ball.setAttribute("cy",p.B[1]);
    const d=clampD(defAt(m.def,t));dg.setAttribute("transform",`translate(${d[0]} ${d[1]})`);
    trail.setAttribute("d",pts.filter(q=>q[0]<=t).map((q,i)=>(i?"L":"M")+q[1][0].toFixed(1)+" "+q[1][1].toFixed(1)).join(""));
    const c=m.caps.find(c=>t>=c[0]&&t<c[1])||m.caps[m.caps.length-1];if(cap.textContent!==c[2])cap.textContent=c[2];
    prog.style.width=Math.min(100,t/dur*100)+"%";
  }
  const st={t:reduce?dur:0,playing:!reduce,speed:1,last:0};
  const pp=ctrl.querySelector(".pp"),sl=ctrl.querySelector(".sl"),setPP=()=>pp.textContent=st.playing?"⏸ Pause":"▶ Lecture";setPP();
  pp.onclick=()=>{st.playing=!st.playing;if(st.playing&&st.t>=dur)st.t=0;setPP()};
  sl.onclick=()=>{st.speed=st.speed===1?.4:1;sl.setAttribute("aria-pressed",st.speed!==1)};
  ctrl.querySelector(".rp").onclick=()=>{st.t=0;st.playing=true;setPP()};
  function frame(ts){
    if(!wrap.isConnected&&st.last)return;
    const dt=st.last?Math.min(.1,(ts-st.last)/1000):0;st.last=ts;
    if(st.playing){st.t+=dt*st.speed;if(st.t>dur+1.2)st.t=0}
    draw(Math.min(st.t,dur));requestAnimationFrame(frame);
  }
  draw(st.t);requestAnimationFrame(frame);
  return wrap;
}
const gLegend=`<div class="legend"><span><i style="background:var(--me)"></i>Pied droit (D)</span><span><i style="background:#fff;border:1px solid #333"></i>Pied gauche (G)</span><span><i style="background:var(--opp)"></i>Défenseur</span><span>Pointillés : le trajet du ballon</span></div>`;
function renderGestes(root){
  const log=ps.get("jardin-log")||[],n=id=>log.filter(e=>e.id==="geste-"+id).length;
  root.innerHTML=`<a class="back" href="#coach">‹ Coach</a>
    <div class="lesson-head"><div class="eyebrow">${GESTES.length} gestes · vue de dessus</div><h2>Gestes techniques</h2>
      <p>Regarde bien tes pieds : le jaune, c'est ton pied droit. Commence toujours lentement, sans défenseur, puis accélère.</p></div>
    <div class="lessons">${GESTES.map(g=>`<a class="lesson-card" href="#geste-${g.id}"><div class="n" aria-hidden="true">${g.em}</div>
      <div><strong>${g.title}</strong><span>${g.min} min · ${g.stats.map(k=>window.Carte?Carte.STATS[k]:k).join(", ")}</span></div>
      <div class="st">${n(g.id)?`<span class="done-n">×${n(g.id)}</span>`:"›"}</div></a>`).join("")}</div>`;
}
function renderGeste(root,id){
  const g=GESTES.find(x=>x.id===id);if(!g){location.hash="#gestes";return}
  const i=GESTES.indexOf(g),nx=GESTES[i+1];
  root.innerHTML=`<a class="back" href="#gestes">‹ Tous les gestes</a>
    <div class="lesson-head"><div class="eyebrow">Geste ${i+1} sur ${GESTES.length} · fait monter : ${g.stats.map(k=>window.Carte?Carte.STATS[k]:k).join(", ")}</div><h2>${g.em} ${g.title}</h2><p>💡 ${g.tip}</p></div>${gLegend}`;
  root.appendChild(makeGeste(g));
  const box=document.createElement("section");box.className="box";
  box.innerHTML=`<h3>Comment faire</h3><ol>${g.steps.map(s=>`<li>${s}</li>`).join("")}</ol>
    <h3>🏡 Entraîne-toi</h3><p style="margin:0">${g.exo}</p>
    <div class="timer"><span class="t">${g.min}:00</span><button class="btn go" type="button">▶ Démarrer</button><button class="btn ghost rs" type="button">↺</button></div>
    <h3>▶️ Pour voir en vidéo</h3><p style="margin:0;color:var(--muted);font-size:.9rem">Touche une recherche pour ouvrir les vidéos sur YouTube :</p>
    <div class="yt">${g.yt.map(y=>`<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(y)}" target="_blank" rel="noopener">▶ ${y}</a>`).join("")}</div>
    ${nx?`<a class="btn" style="text-align:center;text-decoration:none" href="#geste-${nx.id}">Geste suivant ›</a>`:""}`;
  root.appendChild(box);
  chrono(box,g.min,()=>window.Carte&&Carte.gain("geste-"+g.id,g.stats,g.title));
}
function chrono(box,min,onEnd){
  let left=min*60,iv=null;const tEl=box.querySelector(".t"),go=box.querySelector(".go");
  const show=()=>tEl.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;
  go.onclick=()=>{if(iv){clearInterval(iv);iv=null;go.textContent="▶ Reprendre";return}
    if(left<=0)left=min*60;go.textContent="⏸ Pause";Son.sifflet();
    iv=setInterval(()=>{if(!tEl.isConnected){clearInterval(iv);return}left--;show();
      if(left<=0){clearInterval(iv);iv=null;tEl.textContent="Fini ! 💪";go.textContent="▶ Recommencer";
        try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch{}Son.finMatch();onEnd()}},1000)};
  box.querySelector(".rs").onclick=()=>{clearInterval(iv);iv=null;left=min*60;show();go.textContent="▶ Démarrer"};
}

/* ---------- « Que fais-tu ? » : situations de match ---------- */
const SITU=[
{t:"Au milieu de la foule",
 q:{view:"half",dur:3.5,actors:[{id:"me",t:"me",k:[[0,62,40]]},{id:"6",t:"mate",k:[[0,44,62]]},{id:"9",t:"mate",k:[[0,48,24]]},
   {id:"a",t:"opp",k:[[0,60,34]]},{id:"b",t:"opp",k:[[0,53,45]]},{id:"c",t:"opp",k:[[0,40,40]]}],ball:[[0,"6"]],
   caps:[[0,3.5,"Ton copain a le ballon. Toi, tu es au milieu, collé aux adversaires. Que fais-tu ?"]]},
 a:["Je reste là et je crie « Passe ! »","Je m'écarte vers la ligne de touche","Je recule vers notre but"],ok:1,
 x:"Large = plein de place ! Près de la ligne, tu es seul et la passe arrive facilement.",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,62,40],[1.4,94,40]]},{id:"6",t:"mate",k:[[0,44,62]]},{id:"9",t:"mate",k:[[0,48,24]]},
   {id:"a",t:"opp",k:[[0,60,34]]},{id:"b",t:"opp",k:[[0,53,45]]},{id:"c",t:"opp",k:[[0,40,40]]}],
   ball:[[0,"6"],[1.6,"6"],[2.4,"me"],[4,"me"]],arrows:[{d:[[62,40],[94,40]],t0:0,t1:1.4,c:"me"}],
   caps:[[0,4,"Tu t'écartes vers la ligne : te voilà seul, la passe arrive !"]]}},
{t:"Ton attaquant est seul",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,86,26]]},{id:"9",t:"mate",k:[[0,50,16]]},{id:"a",t:"opp",k:[[0,80,10],[3,84,19]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2]]}],ball:[[0,"me"]],
   caps:[[0,3,"Tu as le ballon. Un défenseur arrive sur toi. Ton attaquant est seul au point de penalty. Que fais-tu ?"]]},
 a:["Je dribble tout le monde","Je passe à mon attaquant","Je tire de très loin"],ok:1,
 x:"Quand un copain est seul devant le but, la passe est la meilleure solution. Une passe décisive, c'est aussi beau qu'un but !",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,86,26]]},{id:"9",t:"mate",k:[[0,50,16]]},{id:"a",t:"opp",k:[[0,84,19],[1,86,22]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2],[1.4,52,2]]}],
   ball:[[0,"me"],[0.4,"me"],[1.1,"9"],[1.6,"9"],[2.1,44,-1]],bubbles:[{a:"9",txt:"BUT !",t0:2.2,t1:4}],
   caps:[[0,4,"Passe au sol à ton attaquant… il est seul : BUT !"]]}},
{t:"Le chemin est libre",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,88,60]]},{id:"9",t:"mate",k:[[0,50,36]]},{id:"6",t:"mate",k:[[0,50,70]]},{id:"a",t:"opp",k:[[0,40,30]]},{id:"b",t:"opp",k:[[0,55,20]]}],ball:[[0,"me"]],
   caps:[[0,3,"Tu as le ballon sur ton côté. Devant toi : personne ! Que fais-tu ?"]]},
 a:["Je fonce vers l'avant avec le ballon","Je fais une passe en arrière","Je m'arrête et j'attends"],ok:0,
 x:"Espace libre = j'avance ! Grandes touches de balle, et tu lèves la tête en arrivant.",
 sol:{view:"half",dur:3.6,actors:[{id:"me",t:"me",k:[[0,88,60],[2.6,88,22]]},{id:"9",t:"mate",k:[[0,50,36],[2.6,54,22]]},{id:"6",t:"mate",k:[[0,50,70]]},{id:"a",t:"opp",k:[[0,40,30],[2.6,62,24]]},{id:"b",t:"opp",k:[[0,55,20]]}],
   ball:[[0,"me"]],arrows:[{d:[[88,60],[88,22]],t0:0,t1:2.6,c:"me"}],caps:[[0,3.6,"Tu fonces dans l'espace libre, ballon devant toi !"]]}},
{t:"On vient de perdre le ballon",
 q:{view:"half",dur:3,actors:[{id:"o",t:"opp",k:[[0,78,40]]},{id:"me",t:"me",k:[[0,84,32]]},{id:"6",t:"mate",k:[[0,50,62]]}],ball:[[0,"o"]],
   caps:[[0,3,"Oh non ! L'adversaire vient de te prendre le ballon. Que fais-tu ?"]]},
 a:["Je reviens vite pour le gêner","Je reste devant en attendant","Je m'énerve contre l'arbitre"],ok:0,
 x:"On ne lâche jamais ! Tu reviens tout de suite : à deux avec ton copain, vous récupérez le ballon.",
 sol:{view:"half",dur:4,actors:[{id:"o",t:"opp",k:[[0,78,40],[2,74,58]]},{id:"me",t:"me",k:[[0,84,32],[2,78,53]]},{id:"6",t:"mate",k:[[0,50,62],[2,68,63]]}],
   ball:[[0,"o"],[2,"o"],[2.4,"6"],[4,"6"]],caps:[[0,4,"Tu reviens le gêner, ton copain l'attend : ballon récupéré !"]]}},
{t:"Dos au but, un défenseur te colle",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,80,42]]},{id:"a",t:"opp",k:[[0,80,35]]},{id:"6",t:"mate",k:[[0,58,62],[3,62,54]]}],ball:[[0,"me"]],
   caps:[[0,3,"Tu as le ballon dos au but, un défenseur te colle. Ton copain arrive face au jeu. Que fais-tu ?"]]},
 a:["Je me retourne en force","Je redonne en une touche à mon copain","Je garde le ballon 10 secondes"],ok:1,
 x:"Ton copain voit le but, toi non. Une remise en une touche, et c'est lui qui attaque !",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,80,42]]},{id:"a",t:"opp",k:[[0,80,35]]},{id:"6",t:"mate",k:[[0,62,54],[1,66,42],[1.8,66,36]]}],
   ball:[[0,"me"],[0.3,"me"],[1,"6"],[1.8,"6"],[2.4,52,-1]],caps:[[0,4,"Remise en une touche… ton copain frappe !"]]}},
{t:"Touche pour nous",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,101,50]]},{id:"9",t:"mate",k:[[0,88,40]]},{id:"a",t:"opp",k:[[0,87,36]]},{id:"6",t:"mate",k:[[0,80,63]]},{id:"b",t:"opp",k:[[0,68,50]]}],ball:[[0,"me"]],
   caps:[[0,3,"Touche pour toi. Un copain est marqué, un autre est seul un peu plus bas. Que fais-tu ?"]]},
 a:["Je lance au copain marqué","Je lance au copain qui est seul","Je lance très loin, au hasard"],ok:1,
 x:"On lance vers le copain libre, dans ses pieds. Et après, tu rentres vite pour redemander le ballon !",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,101,50],[1.2,101,50],[2.4,92,45]]},{id:"9",t:"mate",k:[[0,88,40]]},{id:"a",t:"opp",k:[[0,87,36]]},{id:"6",t:"mate",k:[[0,80,63]]},{id:"b",t:"opp",k:[[0,68,50],[2,72,56]]}],
   ball:[[0,"me"],[0.4,"me"],[1.1,"6","air"],[1.8,"6"],[2.6,"me"],[4,"me"]],caps:[[0,4,"Touche au copain libre… il te la redonne !"]]}},
{t:"Le centre arrive de l'autre côté",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,74,30]]},{id:"7",t:"mate",k:[[0,12,22]]},{id:"9",t:"mate",k:[[0,46,16]]},{id:"a",t:"opp",k:[[0,48,12]]},{id:"b",t:"opp",k:[[0,40,14]]},{id:"g",t:"opp",lab:"G",k:[[0,46,2]]}],ball:[[0,"7"]],
   caps:[[0,3,"Ton copain de gauche va centrer. Toi, tu es loin, de l'autre côté. Que fais-tu ?"]]},
 a:["Je reste où je suis","J'attaque le second poteau","Je retourne en défense"],ok:1,
 x:"L'ailier du côté opposé doit TOUJOURS foncer au second poteau : beaucoup de buts arrivent là !",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,74,30],[1.6,62,8]]},{id:"7",t:"mate",k:[[0,12,22]]},{id:"9",t:"mate",k:[[0,46,16]]},{id:"a",t:"opp",k:[[0,48,12]]},{id:"b",t:"opp",k:[[0,40,14]]},{id:"g",t:"opp",lab:"G",k:[[0,46,2],[1.5,44,2]]}],
   ball:[[0,"7"],[0.6,"7"],[1.6,"me","air"],[2.1,56,-1]],bubbles:[{a:"me",txt:"BUT !",t0:2.2,t1:4}],
   caps:[[0,4,"Tu fonces au second poteau… le centre arrive : BUT !"]]}},
{t:"Ton gardien a le ballon",
 q:{view:"full",dur:3,actors:[{id:"G",t:"mate",lab:"G",k:[[0,50,143]]},{id:"me",t:"me",k:[[0,62,112]]},{id:"a",t:"opp",k:[[0,58,107]]},{id:"b",t:"opp",k:[[0,40,110]]},{id:"6",t:"mate",k:[[0,44,102]]}],ball:[[0,"G"]],
   caps:[[0,3,"Ton gardien a le ballon dans les mains. Toi, tu es tout près d'un adversaire. Que fais-tu ?"]]},
 a:["Je m'écarte sur le côté pour être une solution","Je me cache derrière un adversaire","Je cours me coller au gardien"],ok:0,
 x:"Tu t'écartes vers la ligne : le gardien peut te donner le ballon sans danger.",
 sol:{view:"full",dur:4,actors:[{id:"G",t:"mate",lab:"G",k:[[0,50,143]]},{id:"me",t:"me",k:[[0,62,112],[1.4,94,110]]},{id:"a",t:"opp",k:[[0,58,107]]},{id:"b",t:"opp",k:[[0,40,110]]},{id:"6",t:"mate",k:[[0,44,102]]}],
   ball:[[0,"G"],[1.4,"G"],[2.3,"me","air"],[4,"me"]],arrows:[{d:[[62,112],[94,110]],t0:0,t1:1.4,c:"me"}],caps:[[0,4,"Tu t'écartes… le gardien te donne le ballon !"]]}},
{t:"Seul face au gardien",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,55,32],[3,53,20]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2],[3,50,7]]}],ball:[[0,"me"]],
   caps:[[0,3,"Tu es seul face au gardien, il sort vers toi. Que fais-tu ?"]]},
 a:["Je tire fort, droit sur le gardien","Je regarde où il est, et je tire dans un coin, à ras de terre","Je m'arrête pour attendre un copain"],ok:1,
 x:"Regarde le gardien AVANT de frapper : vise loin de lui, à ras de terre. C'est le geste des buteurs !",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,53,20],[0.8,53,18]]},{id:"g",t:"opp",lab:"G",k:[[0,50,7],[1.2,47,7]]}],
   ball:[[0,"me"],[0.8,"me"],[1.5,57,-1]],arrows:[{d:[[53,18],[57,-1]],t0:0.8,t1:1.5,c:"ball"}],bubbles:[{a:"me",txt:"BUT !",t0:1.6,t1:4}],
   caps:[[0,4,"Tu vises le coin, loin du gardien : BUT !"]]}},
{t:"Corner contre nous",
 q:{view:"full",dur:3,actors:[{id:"c",t:"opp",k:[[0,99,149]]},{id:"a",t:"opp",k:[[0,52,138]]},{id:"b",t:"opp",k:[[0,60,133]]},{id:"6",t:"mate",k:[[0,50,140]]},
   {id:"G",t:"mate",lab:"G",k:[[0,50,147]]},{id:"me",t:"me",k:[[0,72,100]]}],ball:[[0,"c"]],
   caps:[[0,3,"Corner pour l'adversaire. Un adversaire est seul devant notre but. Toi, tu es loin. Que fais-tu ?"]]},
 a:["Je reste devant pour la contre-attaque","Je reviens vite me coller à l'adversaire qui est seul","Je vais boire de l'eau"],ok:1,
 x:"Sur un corner contre nous, tout le monde aide ! Tu te colles à l'adversaire seul, entre lui et le but.",
 sol:{view:"full",dur:4.5,actors:[{id:"c",t:"opp",k:[[0,99,149]]},{id:"a",t:"opp",k:[[0,52,138]]},{id:"b",t:"opp",k:[[0,60,133]]},{id:"6",t:"mate",k:[[0,50,140]]},
   {id:"G",t:"mate",lab:"G",k:[[0,50,147]]},{id:"me",t:"me",k:[[0,72,100],[1.6,61,137]]}],
   ball:[[0,"c"],[1.8,"c"],[2.7,"me","air"],[3.4,86,112]],arrows:[{d:[[72,100],[61,137]],t0:0,t1:1.6,c:"me"}],bubbles:[{a:"me",txt:"Dégagé !",t0:2.8,t1:4.5}],
   caps:[[0,4.5,"Tu reviens marquer l'adversaire seul… et c'est toi qui dégages le ballon !"]]}},
{t:"Le défenseur adverse monte",
 q:{view:"full",dur:3,actors:[{id:"o",t:"opp",k:[[0,88,60],[3,88,72]]},{id:"me",t:"me",k:[[0,84,55]]},{id:"2",t:"mate",k:[[0,78,112]]}],ball:[[0,"o"]],
   caps:[[0,3,"Le défenseur adverse part en attaque avec le ballon, sur ton côté. Que fais-tu ?"]]},
 a:["Je reste devant, ce n'est pas mon travail","Je cours derrière lui pour l'empêcher de centrer","Je regarde le match"],ok:1,
 x:"L'ailier aide aussi en défense : tu suis le latéral, et avec ton copain vous êtes à deux contre lui !",
 sol:{view:"full",dur:4.4,actors:[{id:"o",t:"opp",k:[[0,88,72],[2,88,98]]},{id:"me",t:"me",k:[[0,84,55],[2,86,94]]},{id:"2",t:"mate",k:[[0,78,112],[2,85,103]]}],
   ball:[[0,"o"],[2.2,"o"],[2.6,"me"],[4.4,"me"]],arrows:[{d:[[84,55],[86,94]],t0:0,t1:2,c:"me"}],bubbles:[{a:"me",txt:"Ballon !",t0:2.6,t1:4.4}],
   caps:[[0,4.4,"Tu reviens, ton copain l'attend : à deux, vous reprenez le ballon !"]]}},
{t:"Deux contre un",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,80,42]]},{id:"9",t:"mate",k:[[0,40,42]]},{id:"a",t:"opp",k:[[0,60,28]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2]]}],ball:[[0,"me"]],
   caps:[[0,3,"Tu as le ballon, ton copain est à gauche. Un seul défenseur devant vous deux. Que fais-tu ?"]]},
 a:["Je dribble le défenseur tout seul","J'avance vers le défenseur, et quand il vient sur moi, je passe à mon copain","Je fais une passe en arrière"],ok:1,
 x:"Tu attires le défenseur vers toi : ton copain se retrouve seul. C'est ça, le 2 contre 1 !",
 sol:{view:"half",dur:4.4,actors:[{id:"me",t:"me",k:[[0,80,42],[1.4,72,30]]},{id:"9",t:"mate",k:[[0,40,42],[1.4,44,28],[2.6,47,16]]},{id:"a",t:"opp",k:[[0,60,28],[1.4,68,26]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2]]}],
   ball:[[0,"me"],[1.4,"me"],[2.1,"9"],[2.6,"9"],[3.1,45,-1]],bubbles:[{a:"9",txt:"BUT !",t0:3.2,t1:4.4}],
   caps:[[0,1.4,"Tu attires le défenseur…"],[1.4,4.4,"…passe à ton copain, il est seul : BUT !"]]}},
{t:"Le ballon arrive par les airs",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,86,50]]},{id:"6",t:"mate",k:[[0,30,72]]},{id:"a",t:"opp",k:[[0,62,40]]}],ball:[[0,"6"],[0.4,"6"],[2.6,"me","air"]],
   caps:[[0,3,"Le ballon arrive vers toi par les airs. Personne autour de toi. Que fais-tu ?"]]},
 a:["Je l'amortis avec la cuisse ou le pied, pour le garder devant moi","Je le laisse rebondir n'importe où","Je le tape le plus fort possible"],ok:0,
 x:"Comme un coussin : la cuisse ou le pied recule un peu, et le ballon tombe juste devant toi. Ensuite, tu attaques !",
 sol:{view:"half",dur:3.6,actors:[{id:"me",t:"me",k:[[0,86,50],[0.8,86,50],[2.8,86,30]]},{id:"6",t:"mate",k:[[0,30,72]]},{id:"a",t:"opp",k:[[0,62,40]]}],
   ball:[[0,"me"],[3.6,"me"]],arrows:[{d:[[86,50],[86,30]],t0:0.8,t1:2.8,c:"me"}],bubbles:[{a:"me",txt:"Amorti !",t0:0,t1:1}],
   caps:[[0,3.6,"Tu amortis, le ballon reste devant toi… et tu pars à l'attaque !"]]}},
{t:"Le défenseur te ferme la ligne",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,88,42]]},{id:"a",t:"opp",k:[[0,93,32]]},{id:"9",t:"mate",k:[[0,50,22]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2]]}],ball:[[0,"me"]],
   caps:[[0,3,"Le défenseur se met côté ligne de touche : impossible d'avancer le long de la ligne. Que fais-tu ?"]]},
 a:["Je fonce quand même le long de la ligne","Je rentre vers l'intérieur pour passer ou tirer","Je sors le ballon en touche"],ok:1,
 x:"Le défenseur te ferme la ligne ? Va là où il y a de la place : vers l'intérieur. Tu peux passer à ton attaquant… ou frapper !",
 sol:{view:"half",dur:4.4,actors:[{id:"me",t:"me",k:[[0,88,42],[1.6,74,30]]},{id:"a",t:"opp",k:[[0,93,32],[1.6,85,30]]},{id:"9",t:"mate",k:[[0,50,22],[1.6,52,15]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2]]}],
   ball:[[0,"me"],[1.6,"me"],[2.3,"9"],[2.8,"9"],[3.3,46,-1]],arrows:[{d:[[88,42],[74,30]],t0:0,t1:1.6,c:"me"}],bubbles:[{a:"9",txt:"BUT !",t0:3.4,t1:4.4}],
   caps:[[0,4.4,"Tu rentres vers l'intérieur… passe à ton attaquant : BUT !"]]}},
{t:"Le défenseur te laisse la ligne",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,84,44]]},{id:"a",t:"opp",k:[[0,76,34]]},{id:"9",t:"mate",k:[[0,50,22]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2]]}],ball:[[0,"me"]],
   caps:[[0,3,"Le défenseur se place vers l'intérieur. Le long de la ligne de touche, il y a plein de place. Que fais-tu ?"]]},
 a:["Je dribble vers l'intérieur, droit sur le défenseur","Je file le long de la ligne et je centre","Je fais demi-tour"],ok:1,
 x:"Le défenseur te laisse la ligne : file le long de la touche, puis centre pour ton attaquant !",
 sol:{view:"half",dur:4.6,actors:[{id:"me",t:"me",k:[[0,84,44],[1.8,93,14]]},{id:"a",t:"opp",k:[[0,76,34],[1.8,85,20]]},{id:"9",t:"mate",k:[[0,50,22],[2.4,52,10]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2]]}],
   ball:[[0,"me"],[1.8,"me"],[2.6,"9","air"],[3.1,46,-1]],arrows:[{d:[[84,44],[93,14]],t0:0,t1:1.8,c:"me"}],bubbles:[{a:"9",txt:"BUT !",t0:3.2,t1:4.6}],
   caps:[[0,4.6,"Tu files le long de la ligne… centre… BUT de la tête !"]]}},
{t:"Tout au bout du terrain",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,93,7]]},{id:"a",t:"opp",k:[[0,86,12]]},{id:"9",t:"mate",k:[[0,52,18]]},{id:"g",t:"opp",lab:"G",k:[[0,56,3]]}],ball:[[0,"me"]],
   caps:[[0,3,"Tu es arrivé tout au bout du terrain. Ton attaquant attend vers le point de penalty. Que fais-tu ?"]]},
 a:["Je tire, même sans angle","Je fais une passe en retrait vers le point de penalty","Je garde le ballon dans le coin"],ok:1,
 x:"Au bout de la ligne, l'angle est trop petit pour tirer. La passe en retrait, c'est la passe des buts faciles !",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,93,7]]},{id:"a",t:"opp",k:[[0,86,12]]},{id:"9",t:"mate",k:[[0,52,18],[1.2,52,16]]},{id:"g",t:"opp",lab:"G",k:[[0,56,3],[2.2,52,3]]}],
   ball:[[0,"me"],[0.5,"me"],[1.3,"9"],[1.8,"9"],[2.3,45,-1]],arrows:[{d:[[93,7],[52,16]],t0:0.5,t1:1.3,c:"ball"}],bubbles:[{a:"9",txt:"BUT !",t0:2.4,t1:4}],
   caps:[[0,4,"Passe en retrait… ton attaquant n'a plus qu'à pousser le ballon : BUT !"]]}},
{t:"Ton copain est blessé",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,80,50]]},{id:"6",t:"mate",k:[[0,60,40]]},{id:"a",t:"opp",k:[[0,70,30]]}],ball:[[0,"me"]],
   bubbles:[{a:"6",txt:"Aïe, j'ai mal !",t0:0,t1:3}],
   caps:[[0,3,"Ton copain est tombé, il a très mal. Tu as le ballon. Que fais-tu ?"]]},
 a:["Je continue à attaquer","Je sors le ballon en touche pour que le jeu s'arrête","Je tire au but"],ok:1,
 x:"La santé passe avant le match. Tu sors le ballon : l'arbitre arrête le jeu et on soigne ton copain.",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,80,50]]},{id:"6",t:"mate",k:[[0,60,40]]},{id:"a",t:"opp",k:[[0,70,30]]}],
   ball:[[0,"me"],[0.4,"me"],[1.2,104,48]],arrows:[{d:[[80,50],[104,48]],t0:0.4,t1:1.2,c:"ball"}],bubbles:[{a:"6",txt:"Merci !",t0:1.6,t1:4}],
   caps:[[0,4,"Ballon en touche : on peut soigner ton copain. Bravo, c'est ça le fair-play !"]]}},
{t:"Un adversaire te bouscule",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,80,40]]},{id:"a",t:"opp",k:[[0,76,34],[1,78,38],[3,72,30]]}],ball:[[0,"me"],[1,"me"],[3,"a"]],
   bubbles:[{a:"me",txt:"Aïe !",t0:1,t1:3}],
   caps:[[0,3,"Un adversaire te bouscule et tu tombes. L'arbitre ne siffle pas. Que fais-tu ?"]]},
 a:["Je me relève vite et je continue à jouer","Je le pousse à mon tour","Je reste par terre et je râle"],ok:0,
 x:"Un champion se relève tout de suite ! Le match continue, et ton équipe a besoin de toi.",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,80,40],[0.6,80,40],[2,73,32]]},{id:"a",t:"opp",k:[[0,72,30],[2,70,28]]}],
   ball:[[0,"a"],[1.9,"a"],[2.3,"me"],[4,"me"]],bubbles:[{a:"me",txt:"Ballon !",t0:2.3,t1:4}],
   caps:[[0,4,"Tu te relèves aussitôt… et tu récupères le ballon !"]]}},
{t:"Contre-attaque adverse",
 q:{view:"full",dur:3,actors:[{id:"a",t:"opp",k:[[0,60,80],[3,58,92]]},{id:"me",t:"me",k:[[0,64,72],[3,64,82]]},{id:"4",t:"mate",k:[[0,38,120]]},{id:"G",t:"mate",lab:"G",k:[[0,50,143]]}],ball:[[0,"a"]],
   caps:[[0,3,"L'adversaire part en contre-attaque vers notre but. Tu es juste derrière lui. Que fais-tu ?"]]},
 a:["Je le tacle par derrière","Je sprinte pour revenir entre lui et notre but","Je laisse faire les défenseurs"],ok:1,
 x:"Sprint ! Tu te replaces entre lui et le but. Tacler par derrière, c'est faute, et c'est dangereux.",
 sol:{view:"full",dur:4.4,actors:[{id:"a",t:"opp",k:[[0,58,92],[1.8,56,108],[2.6,60,112]]},{id:"me",t:"me",k:[[0,64,82],[1.8,56,116]]},{id:"4",t:"mate",k:[[0,38,120],[1.8,48,118]]},{id:"G",t:"mate",lab:"G",k:[[0,50,143]]}],
   ball:[[0,"a"],[2.4,"a"],[2.8,"me"],[4.4,"me"]],arrows:[{d:[[64,82],[56,116]],t0:0,t1:1.8,c:"me"}],bubbles:[{a:"me",txt:"Récupéré !",t0:2.8,t1:4.4}],
   caps:[[0,4.4,"Tu sprintes, tu te places devant lui… et tu reprends le ballon !"]]}},
{t:"Ton copain a le ballon devant toi",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,88,58]]},{id:"6",t:"mate",k:[[0,78,46],[3,77,42]]},{id:"a",t:"opp",k:[[0,77,32]]}],ball:[[0,"6"]],
   caps:[[0,3,"Ton copain a le ballon devant toi. Un défenseur l'attend. Toi, tu es derrière. Que fais-tu ?"]]},
 a:["Je reste derrière lui","Je cours le long de la ligne pour passer devant lui et demander le ballon","Je lui prends le ballon"],ok:1,
 x:"C'est un « appel » : tu passes devant ton copain, dans l'espace. Le défenseur ne peut pas vous surveiller tous les deux !",
 sol:{view:"half",dur:4.4,actors:[{id:"me",t:"me",k:[[0,88,58],[1.8,93,28],[3.6,93,14]]},{id:"6",t:"mate",k:[[0,77,42],[1.4,75,40]]},{id:"a",t:"opp",k:[[0,77,32],[1.4,77,37]]}],
   ball:[[0,"6"],[1.4,"6"],[2.1,"me"],[4.4,"me"]],arrows:[{d:[[88,58],[93,28]],t0:0,t1:1.8,c:"me"}],bubbles:[{a:"me",txt:"Devant !",t0:0.5,t1:1.6}],
   caps:[[0,4.4,"Tu passes devant ton copain… il te donne le ballon dans la course !"]]}},
{t:"« Seul ! Tourne-toi ! »",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,86,46]]},{id:"6",t:"mate",k:[[0,70,70]]},{id:"a",t:"opp",k:[[0,60,24]]}],ball:[[0,"6"],[0.6,"6"],[1.6,"me"]],
   bubbles:[{a:"6",txt:"Seul !",t0:1.4,t1:3}],
   caps:[[0,3,"Tu reçois le ballon dos au but adverse. Ton copain te crie « Seul ! ». Personne derrière toi. Que fais-tu ?"]]},
 a:["Je redonne le ballon en arrière","Je me retourne avec le ballon et j'attaque","J'attends qu'un adversaire arrive"],ok:1,
 x:"« Seul ! » veut dire : personne ne te colle. Tu te retournes et tu attaques ! Écouter ses copains, ça aide.",
 sol:{view:"half",dur:3.6,actors:[{id:"me",t:"me",k:[[0,86,46],[2.4,88,22]]},{id:"6",t:"mate",k:[[0,70,70]]},{id:"a",t:"opp",k:[[0,60,24]]}],
   ball:[[0,"me"],[3.6,"me"]],arrows:[{d:[[86,46],[88,22]],t0:0,t1:2.4,c:"me"}],
   caps:[[0,3.6,"Tu te retournes et tu fonces vers le but !"]]}},
{t:"Juste avant la passe",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,86,46]]},{id:"6",t:"mate",k:[[0,60,64]]},{id:"a",t:"opp",k:[[0,80,38]]}],ball:[[0,"6"]],
   caps:[[0,3,"Ton copain va te faire la passe. Juste avant qu'elle arrive, que fais-tu ?"]]},
 a:["Je regarde seulement le ballon","Je jette un coup d'œil autour de moi pour voir les adversaires","Je ferme les yeux"],ok:1,
 x:"Un coup d'œil avant de recevoir : tu sais où est le défenseur, et tu peux partir du bon côté !",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,86,46],[1.4,86,46],[3.2,94,30]]},{id:"6",t:"mate",k:[[0,60,64]]},{id:"a",t:"opp",k:[[0,80,38],[2.4,83,42]]}],
   ball:[[0,"6"],[0.4,"6"],[1.4,"me"],[4,"me"]],bubbles:[{a:"me",txt:"👀",t0:0,t1:1.2}],
   caps:[[0,4,"Tu as vu le défenseur : tu contrôles du bon côté et tu files !"]]}},
{t:"Le gardien repousse",
 q:{view:"half",dur:3,actors:[{id:"me",t:"me",k:[[0,76,22]]},{id:"9",t:"mate",k:[[0,50,20]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3],[1.1,53,3]]}],
   ball:[[0,"9"],[0.5,"9"],[1.1,53,3],[1.8,62,12]],
   caps:[[0,3,"Ton copain tire, le gardien repousse le ballon. Que fais-tu ?"]]},
 a:["Je regarde ce qui se passe","Je fonce sur le ballon pour reprendre","Je lève les bras pour demander penalty"],ok:1,
 x:"Toujours suivre les tirs ! Beaucoup de buts sont marqués sur un ballon repoussé.",
 sol:{view:"half",dur:4,actors:[{id:"me",t:"me",k:[[0,76,22],[0.8,64,13]]},{id:"9",t:"mate",k:[[0,50,20]]},{id:"g",t:"opp",lab:"G",k:[[0,53,3],[1.4,50,4]]}],
   ball:[[0,62,12],[0.8,"me"],[1.4,56,-1]],arrows:[{d:[[76,22],[64,13]],t0:0,t1:0.8,c:"me"}],bubbles:[{a:"me",txt:"BUT !",t0:1.5,t1:4}],
   caps:[[0,4,"Tu as suivi le tir : tu reprends le ballon… BUT !"]]}},
{t:"Le dernier défenseur",
 q:{view:"full",dur:3,actors:[{id:"a",t:"opp",k:[[0,50,90],[3,50,102]]},{id:"me",t:"me",k:[[0,52,118]]},{id:"G",t:"mate",lab:"G",k:[[0,50,143]]}],ball:[[0,"a"]],
   caps:[[0,3,"Tu es le dernier à défendre. Un attaquant arrive sur toi avec le ballon. Que fais-tu ?"]]},
 a:["Je me jette les pieds en avant","Je recule doucement, face à lui, et je le pousse vers la ligne de touche","Je lui tourne le dos"],ok:1,
 x:"Patience ! Reste debout, face à lui, et pousse-le vers la touche. Tu ne te jettes que quand tu es sûr de prendre le ballon.",
 sol:{view:"full",dur:4.4,actors:[{id:"a",t:"opp",k:[[0,50,102],[2,68,114],[2.6,72,117]]},{id:"me",t:"me",k:[[0,52,118],[2,64,121],[2.6,70,120]]},{id:"G",t:"mate",lab:"G",k:[[0,50,143]]}],
   ball:[[0,"a"],[2.6,"a"],[3,"me"],[4.4,"me"]],bubbles:[{a:"me",txt:"À moi !",t0:3,t1:4.4}],
   caps:[[0,4.4,"Tu recules face à lui, tu le pousses vers la touche… et tu prends le ballon !"]]}},
];
function renderSituations(root){
  const best=ps.get("situ-best");
  const NB=8,mix=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
  const qs=mix(SITU).slice(0,NB).map(s=>{const o=mix(s.a.map((_,k)=>k));return {...s,a:o.map(k=>s.a[k]),ok:o.indexOf(s.ok)}});let i=0,score=0;
  root.innerHTML=`<a class="back" href="#coach">‹ Coach</a>
    <div class="lesson-head"><div class="eyebrow">${NB} situations au hasard parmi ${SITU.length}${best!=null?` · ton record : ${best}/${NB}`:""}</div><h2>🧠 Que fais-tu ?</h2>
      <p>Regarde la situation, puis choisis ce que tu ferais. ${NB} sur ${NB} = « Cerveau d'or » !</p></div>
    <div class="legend"><span><i style="background:var(--me)"></i>Toi</span><span><i style="background:var(--team)"></i>Tes copains</span><span><i style="background:var(--opp)"></i>Adversaires</span></div>
    <section class="box" id="sq"></section>`;
  const box=root.querySelector("#sq");
  const show=()=>{
    if(i>=NB){
      const nb=best==null||score>best;if(nb)ps.set("situ-best",score);
      const or=score===NB;if(or){ps.set("situ-or",true);Son.bravo()}
      box.innerHTML=`<div class="win"><div class="big-badge">${or?"🧠":score>=6?"👏":"💪"}</div><b>${score} sur ${NB}</b>${or?"Parfait : tu es Cerveau d'or !":score>=6?"Très bien joué ! Encore un essai pour le sans-faute ?":"Pas mal ! Rejoue pour bien retenir les bonnes idées."}${nb&&best!=null?"<br>Nouveau record !":""}</div>
        <button class="btn" type="button" id="sq-again">↺ Rejouer</button>`;
      box.querySelector("#sq-again").onclick=()=>renderSituations(root);
      if(score>=5&&window.Carte)Carte.gain("situations",["PAS","DRI"],"Que fais-tu ?");
      return}
    const s=qs[i];
    box.innerHTML=`<p class="eyebrow-q">Situation ${i+1} sur ${NB} · score ${score}</p><h3>${s.t}</h3>`;
    const pl=document.createElement("div");box.appendChild(pl);pl.appendChild(Coach.mountPlayer(s.q));
    const q=document.createElement("div");q.className="q";
    q.innerHTML=`<p>Que fais-tu ?</p>${s.a.map((a,k)=>`<button type="button" data-k="${k}">${a}</button>`).join("")}<div class="fb" aria-live="polite"></div>`;
    box.appendChild(q);
    q.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled||!b.dataset.k)return;
      const k=+b.dataset.k,all=q.querySelectorAll("button[data-k]");all.forEach(x=>x.disabled=true);
      let pts="";
      if(k===s.ok){b.classList.add("ok");score++;Son.bip();pts=window.Carte?Carte.bonne(["PAS","DRI"][i%2]):""}else{b.classList.add("ko");all[s.ok].classList.add("ok")}
      q.querySelector(".fb").innerHTML=(k===s.ok?"✅ ":"❌ ")+s.x+"<br><b>Regarde la bonne solution :</b>";
      if(pts) q.querySelector(".fb").insertAdjacentHTML("afterend",`<div class="qpts-line">${pts}</div>`);
      pl.innerHTML="";pl.appendChild(Coach.mountPlayer(s.sol));
      const nx=document.createElement("button");nx.className="btn";nx.type="button";nx.textContent=i+1<NB?"Situation suivante ›":"Voir mon score";
      nx.style.alignSelf="flex-start";nx.onclick=()=>{i++;show();box.scrollIntoView({behavior:"smooth",block:"start"})};q.appendChild(nx);
      pl.scrollIntoView({behavior:"smooth",block:"start"})});
  };
  show();
}

/* ---------- Météo du samedi (Open-Meteo, gratuit, sans compte) ---------- */
const WMO={0:["☀️","Grand soleil"],1:["🌤️","Plutôt ensoleillé"],2:["⛅","Quelques nuages"],3:["☁️","Nuageux"],45:["🌫️","Brouillard"],48:["🌫️","Brouillard givrant"],
  51:["🌦️","Bruine"],53:["🌦️","Bruine"],55:["🌧️","Bruine forte"],56:["🌧️","Bruine verglaçante"],57:["🌧️","Bruine verglaçante"],61:["🌦️","Petite pluie"],63:["🌧️","Pluie"],65:["🌧️","Forte pluie"],
  66:["🌧️","Pluie verglaçante"],67:["🌧️","Pluie verglaçante"],71:["🌨️","Un peu de neige"],73:["🌨️","Neige"],75:["❄️","Forte neige"],77:["🌨️","Grains de neige"],
  80:["🌦️","Averses"],81:["🌧️","Averses"],82:["⛈️","Grosses averses"],85:["🌨️","Averses de neige"],86:["🌨️","Averses de neige"],95:["⛈️","Orage"],96:["⛈️","Orage et grêle"],99:["⛈️","Orage et grêle"]};
const VILLE_DEF="Évreux";
function conseil(w){
  const c=[];
  if(w.rain>=50||[61,63,65,80,81,82].includes(w.code))c.push("prends le K-way 🧥 et des chaussettes de rechange");
  if(w.tmin<=5)c.push("gants, bonnet et sous-maillot chaud 🧤");
  else if(w.tmax<=11)c.push("un sous-maillot à manches longues");
  if(w.tmax>=25)c.push("casquette, crème solaire et une grande gourde 🧢");
  if(w.wind>=40)c.push("ça souffle fort : attention aux ballons en l'air 🌬️");
  if([95,96,99].includes(w.code))c.push("orage annoncé : vérifie avec le club que le plateau est maintenu ⚠️");
  return c.length?"Conseil : "+c.join(", ")+".":"Météo parfaite pour jouer ⚽";
}
async function meteo(ev,el){
  try{
    const [y,m,d]=ev.d.split("-").map(Number),day=new Date(y,m-1,d),now=new Date();now.setHours(0,0,0,0);
    const diff=Math.round((day-now)/864e5);if(diff<0)return;
    const div=document.createElement("div");div.className="meteo";el.appendChild(div);
    if(diff>15){div.textContent="🌦️ La météo s'affichera 15 jours avant le plateau.";return}
    const ville=ev.ville||ps.get("meteo-ville")||VILLE_DEF,key=ville+"|"+ev.d,cache=ps.get("meteo-cache");
    const paint=(w,old)=>{const [ic,lab]=WMO[w.code]||["🌡️","Météo"];
      div.innerHTML=`<b>${ic} ${lab} · ${Math.round(w.tmin)}° / ${Math.round(w.tmax)}°</b><br>Pluie : ${w.rain??"?"} % · vent ${Math.round(w.wind)} km/h · ${esc(w.ville)}${old?" (dernière météo connue)":""}<br>${conseil(w)}`};
    if(cache&&cache.key===key&&Date.now()-cache.ts<3*36e5){paint(cache.w);return}
    div.textContent="🌦️ Météo du samedi…";
    try{
      let geo=ps.get("meteo-geo");
      if(!geo||geo.q!==ville){
        const r=await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&language=fr&countryCode=FR&name="+encodeURIComponent(ville));
        const j=await r.json();if(!j.results||!j.results.length){div.textContent=`🌦️ Ville « ${ville} » introuvable. Change-la dans Ma carte › Réglages.`;return}
        geo={q:ville,lat:j.results[0].latitude,lon:j.results[0].longitude,name:j.results[0].name};ps.set("meteo-geo",geo);
      }
      const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${geo.lat}&longitude=${geo.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Europe%2FParis&start_date=${ev.d}&end_date=${ev.d}`);
      const j=await r.json(),D=j.daily;if(!D||!D.time||!D.time.length)throw new Error("vide");
      const w={code:D.weather_code[0],tmax:D.temperature_2m_max[0],tmin:D.temperature_2m_min[0],rain:D.precipitation_probability_max[0],wind:D.wind_speed_10m_max[0],ville:geo.name};
      ps.set("meteo-cache",{key,ts:Date.now(),w});paint(w);
    }catch{ if(cache&&cache.key===key)paint(cache.w,true); else div.textContent="🌦️ Météo indisponible (pas de réseau ?)."; }
  }catch{}
}

/* ---------- Réglages (dans Ma carte) ---------- */
function renderSettings(box){
  const off=!Son.on(),sw="serviceWorker" in navigator&&navigator.serviceWorker.controller;
  box.innerHTML=`<h3>⚙️ Réglages</h3>
    <div class="toggle-row"><span>🔊 Sons (sifflet, bravo…) : <b>${off?"coupés":"activés"}</b></span>
      <span><button class="btn ghost" type="button" id="st-test">Tester</button> <button class="btn" type="button" id="st-son">${off?"Activer":"Couper"}</button></span></div>
    <p style="margin:0;color:var(--muted);font-size:.88rem">Sur iPhone, enlève le mode silencieux (le petit bouton sur le côté) pour entendre les sons.</p>
    <div class="form" style="grid-template-columns:1fr"><label for="st-ville">🌦️ Ville du club, pour la météo du samedi<input id="st-ville" value="${esc(ps.get("meteo-ville")||VILLE_DEF)}" maxlength="40" autocomplete="off"></label></div>
    <p style="margin:0;font-size:.92rem">📶 ${sw?"L'appli marche aussi sans internet ✅":"L'appli marchera sans internet après la prochaine ouverture (avec du réseau)."}</p>`;
  box.querySelector("#st-son").onclick=()=>{Son.set(off);if(off)Son.ding();renderSettings(box)};
  box.querySelector("#st-test").onclick=()=>{const was=Son.on();if(!was)Son.set(true);Son.sifflet();if(!was)setTimeout(()=>Son.set(false),600)};
  box.querySelector("#st-ville").addEventListener("change",e=>{const v=e.target.value.trim();ps.set("meteo-ville",v||VILLE_DEF);ps.set("meteo-cache",null);
    e.target.insertAdjacentHTML("afterend",'<span style="font-size:.88rem;color:var(--muted)">Enregistré ✓ (visible dans l\'onglet Calendrier)</span>')});
}

/* ---------- Mode hors ligne ---------- */
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="127.0.0.1"||location.hostname==="localhost")) addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

window.Plus={defisHTML,checkDefis,renderGestes,renderGeste,renderSituations,meteo,renderSettings,GESTES};
})();
