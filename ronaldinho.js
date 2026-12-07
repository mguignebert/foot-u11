/* Le coin Ronaldinho (#ronaldinho, #r10-<id>) : ses gestes, comment les apprendre, ses vidéos, et un quiz sur lui.
   Les gestes animés (élastico, petit pont, passement…) sont dans plus.js ; ici, les autres. */
(function(){
const rs={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const yt=q=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const log=()=>rs.get("jardin-log")||[];

// Gestes animés existants qu'il faisait souvent
const ANIMES=[["elastico","Son geste n°1"],["petitpont","Il adorait ça"],["passement","En pleine course"],["roulette","Pour se sortir du pressing"],["feinte-frappe","Pour figer le gardien"]];
// Ses autres gestes, expliqués
const FICHES=[
 {id:"nolook",em:"🙈",t:"La passe sans regarder",st:["PAS","CON"],
  why:"Ronaldinho regardait à droite… et passait à gauche. Les défenseurs ne savaient jamais où allait le ballon.",
  steps:["D'abord, repère ton copain AVANT de recevoir le ballon (coup d'œil).","Au moment de passer, tourne la tête de l'autre côté.","Passe à l'intérieur du pied vers le copain repéré.","Commence contre un mur : vise un plot à côté du mur sans le regarder."],
  exo:"Contre un mur : 2 plots, un à gauche et un à droite. Regarde un plot, et passe vers l'autre. 10 de chaque côté.",
  v:["no look pass tuto football","Ronaldinho no look pass"]},
 {id:"chapeau",em:"🎩",t:"Le chapeau (le sombrero)",st:["DRI","CON"],
  why:"Il faisait passer le ballon par-dessus la tête du défenseur, et le récupérait derrière lui.",
  steps:["Le défenseur arrive face à toi, tout près.","Mets la pointe du pied sous le ballon.","Soulève-le doucement par-dessus sa tête (pas trop fort !).","Contourne-le et contrôle le ballon derrière lui."],
  exo:"Sans défenseur : soulève le ballon par-dessus un plot haut (ou un seau), et récupère-le avant le 2e rebond. 10 fois.",
  v:["sombrero football tuto enfant","Ronaldinho sombrero"]},
 {id:"pointu",em:"👉",t:"Le pointu sans élan",st:["TIR"],
  why:"Contre Chelsea en 2005, il a marqué d'un pointu presque arrêté : le gardien n'a même pas eu le temps de bouger.",
  steps:["Le pointu, c'est pour SURPRENDRE, quand on n'a pas le temps d'armer.","Pas d'élan : un petit mouvement de jambe, très rapide.","Tape le milieu du ballon avec le bout de la chaussure.","Vise un coin. La surprise compte plus que la force."],
  exo:"5 tirs du pointu sans élan entre 2 plots, puis 5 tirs normaux. Lequel surprend le plus papa dans les buts ?",
  v:["Ronaldinho but Chelsea 2005 pointu","toe poke finish football"]},
 {id:"coupfranc",em:"🎯",t:"Le coup franc lobé",st:["TIR","PAS"],
  why:"En Coupe du monde 2002, contre l'Angleterre, il a lobé le gardien sur coup franc, de très loin.",
  steps:["Regarde où est le gardien : s'il est trop avancé, c'est le moment.","Frappe sous le ballon avec l'intérieur du pied.","Le ballon doit monter puis redescendre juste sous la barre.","Ne frappe pas trop fort : c'est un geste de précision."],
  exo:"Papa se met dans le but, un peu avancé. Essaie de le lober 10 fois depuis 12 grands pas.",
  v:["Ronaldinho coup franc Angleterre 2002","tuto coup franc enfant"]},
 {id:"jongles",em:"🤹",t:"Les jongles de magicien",st:["CON"],
  why:"Il jonglait avec tout : la tête, les épaules, la nuque, les talons… C'est pour ça que le ballon lui obéissait.",
  steps:["Commence par les jongles pied, cuisse, pied.","Puis essaie : pied droit, pied gauche, cuisse droite, cuisse gauche.","Ensuite, la tête : 1 jongle de tête au milieu de tes jongles pied.","Le plus important : jongler un peu TOUS les jours."],
  exo:"Chaque jour, essaie de battre ton record de jongles. Note-le dans l'exercice « Les jongles » du Jardin.",
  v:["Ronaldinho freestyle jongles","apprendre à jongler enfant tuto"]},
 {id:"sourire",em:"😁",t:"Jouer avec le sourire",st:["PAS","DEF"],
  why:"Ronaldinho souriait tout le temps sur le terrain. Pour lui, le foot c'était d'abord un jeu, et c'est pour ça qu'il osait tout.",
  steps:["Avant le match : rappelle-toi que tu joues parce que tu aimes ça.","Tu rates un geste ? Souris et réessaie, comme lui.","Ose tenter un geste devant, même si tu as peur de rater.","Félicite tes copains : la joie, ça se partage."],
  exo:"Au prochain plateau, choisis l'objectif « Tenter au moins 3 dribbles devant » dans ton carnet de match.",
  v:["Ronaldinho joie sourire football","Ronaldinho joga bonito"]},
];
const QUIZ=[
 {q:"De quel pays est Ronaldinho ?",a:["Brésil","Argentine","Portugal"],ok:0,x:"Brésilien, né à Porto Alegre en 1980.",v:"Ronaldinho histoire enfance"},
 {q:"Quel est le vrai nom de Ronaldinho ?",a:["Ronaldo de Assis Moreira","Ronaldo Nazário","Cristiano Ronaldo"],ok:0,x:"« Ronaldinho » veut dire « le petit Ronaldo ».",v:"Ronaldinho biographie"},
 {q:"En quelle année Ronaldinho a-t-il gagné le Ballon d'Or ?",a:["2005","1998","2018"],ok:0,x:"En 2005, quand il jouait à Barcelone.",v:"Ronaldinho ballon d'or 2005"},
 {q:"Ronaldinho a été champion du monde en…",a:["2002","2014","1998"],ok:0,x:"En 2002, avec Ronaldo et Rivaldo.",v:"Ronaldinho coupe du monde 2002"},
 {q:"Dans quel club français a joué Ronaldinho ?",a:["Le PSG","Lyon","Marseille"],ok:0,x:"Au PSG, de 2001 à 2003, avant Barcelone.",v:"Ronaldinho PSG best of"},
 {q:"Avec quel club a-t-il gagné la Ligue des champions 2006 ?",a:["Le FC Barcelone","Le PSG","Le Real Madrid"],ok:0,x:"Avec le Barça, en 2006.",v:"Ronaldinho Barcelone 2006"},
 {q:"En 2005, au stade du Real Madrid, les supporters du Real ont…",a:["Applaudi Ronaldinho debout","Sifflé Ronaldinho","Quitté le stade"],ok:0,x:"Après ses 2 buts pour le Barça, même les fans du Real l'ont applaudi. C'est très rare !",v:"Ronaldinho Bernabeu ovation 2005"},
 {q:"Le geste le plus célèbre de Ronaldinho ?",a:["L'élastico","Le tacle glissé","Le dégagement du gardien"],ok:0,x:"L'élastico : le même pied pousse dehors, puis ramène dedans.",v:"Ronaldinho elastico"},
 {q:"Contre l'Angleterre, en 2002, Ronaldinho a marqué…",a:["Un coup franc lobé","Un penalty","De la tête"],ok:0,x:"Un coup franc de loin, par-dessus le gardien.",v:"Ronaldinho coup franc Angleterre"},
 {q:"Petit, Ronaldinho jouait beaucoup…",a:["Au futsal, sur un petit terrain","Au tennis","Au basket"],ok:0,x:"Le futsal, avec un petit ballon et peu d'espace : idéal pour la technique.",v:"Ronaldinho futsal"},
 {q:"Qu'est-ce que Ronaldinho faisait tout le temps sur le terrain ?",a:["Sourire","Se disputer avec l'arbitre","Bouder"],ok:0,x:"Le sourire : il jouait pour le plaisir.",v:"Ronaldinho sourire"},
 {q:"La passe préférée de Ronaldinho pour tromper les défenseurs ?",a:["La passe sans regarder","La passe en retrait au gardien","La touche"],ok:0,x:"Il regardait d'un côté et passait de l'autre.",v:"Ronaldinho no look pass"},
 {q:"Après Barcelone, Ronaldinho est parti à…",a:["L'AC Milan","Lyon","Liverpool"],ok:0,x:"À l'AC Milan, en Italie, en 2008.",v:"Ronaldinho Milan"},
 {q:"Comment Ronaldinho a-t-il marqué contre Chelsea en 2005 ?",a:["D'un pointu presque sans élan","D'une reprise de volée","De la tête"],ok:0,x:"Un pointu surprise : le gardien n'a pas bougé.",v:"Ronaldinho Chelsea toe poke"},
];
const done=()=>rs.get("r10-faits")||[];
const allIds=()=>[...ANIMES.map(a=>"geste-"+a[0]),...FICHES.map(f=>"r10-"+f.id)];
const nDone=()=>{const L=log(),D=done();return allIds().filter(id=>L.some(e=>e.id===id)||D.includes(id)).length};

function renderHome(root){
  const L=log(),D=done(),has=id=>L.some(e=>e.id===id)||D.includes(id),G=window.Plus?Plus.GESTES:[];
  root.innerHTML=`<a class="back" href="#coach">‹ Coach</a>
    <div class="r10-h"><div class="r10-n" aria-hidden="true">10</div>
      <div><h2>Le coin Ronaldinho</h2><p>Le magicien brésilien : Ballon d'Or 2005, champion du monde 2002, passé par le PSG. Apprends ses gestes, un par un.</p></div></div>
    <div class="xp"><div class="xp-bar"><i style="width:${Math.round(nDone()/allIds().length*100)}%"></i></div>
      <p><b>${nDone()}</b> gestes essayés sur ${allIds().length}${nDone()===allIds().length?" : tu es un vrai magicien ! 😁":""}</p></div>
    <h2 class="sec-title">Ses gestes animés</h2>
    <div class="lessons">${ANIMES.map(([id,why])=>{const g=G.find(x=>x.id===id);return g?`<a class="lesson-card" href="#geste-${id}"><div class="n" aria-hidden="true">${g.em}</div>
      <div><strong>${g.title.replace(" (le geste de Ronaldinho)","")}</strong><span>${why}</span></div><div class="st">${has("geste-"+id)?"✅":"›"}</div></a>`:""}).join("")}</div>
    <h2 class="sec-title">Ses secrets</h2>
    <div class="lessons">${FICHES.map(f=>`<a class="lesson-card" href="#r10-${f.id}"><div class="n" aria-hidden="true">${f.em}</div>
      <div><strong>${f.t}</strong><span>${esc(f.why.split(".")[0])}.</span></div><div class="st">${has("r10-"+f.id)?"✅":"›"}</div></a>`).join("")}</div>
    <a class="lesson-card arena" href="#quiz-t-r10"><div class="n" aria-hidden="true">❓</div><div><strong>Le quiz Ronaldinho</strong><span>${QUIZ.length} questions sur sa carrière</span></div><div class="st">›</div></a>
    <section class="box"><h3>▶️ Ses plus belles vidéos</h3>
      <div class="yt">${["Ronaldinho meilleurs gestes techniques","Ronaldinho PSG best of","Ronaldinho Barcelone dribbles","Ronaldinho freestyle"].map(q=>`<a href="${yt(q)}" target="_blank" rel="noopener">▶ ${q}</a>`).join("")}</div>
      <p class="lvl-tip">Le meilleur moyen d'apprendre : regarde une vidéo, choisis UN geste, et essaie-le tout de suite au jardin.</p></section>`;
}
function renderFiche(root,id){
  const f=FICHES.find(x=>x.id===id);if(!f){location.hash="#ronaldinho";return}
  const i=FICHES.indexOf(f),nx=FICHES[i+1];
  root.innerHTML=`<a class="back" href="#ronaldinho">‹ Le coin Ronaldinho</a>
    <div class="lesson-head"><div class="eyebrow">Le secret de Ronaldinho n°${i+1}</div><h2>${f.em} ${f.t}</h2><p>${esc(f.why)}</p></div>
    <section class="box"><h3>Comment faire</h3><ol>${f.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
      <h3>🏡 Au jardin</h3><p style="margin:0">${esc(f.exo)}</p>
      <button class="btn finish" type="button">✓ J'ai essayé</button><div class="r-out" aria-live="polite"></div>
      <h3>▶️ En vidéo</h3><div class="yt">${f.v.map(q=>`<a href="${yt(q)}" target="_blank" rel="noopener">▶ ${q}</a>`).join("")}</div>
      ${nx?`<a class="btn" style="text-align:center;text-decoration:none" href="#r10-${nx.id}">Secret suivant ›</a>`:`<a class="btn" style="text-align:center;text-decoration:none" href="#quiz-t-r10">Faire le quiz Ronaldinho</a>`}</section>`;
  root.querySelector(".finish").onclick=e=>{e.currentTarget.disabled=true;const D=done();if(!D.includes("r10-"+f.id)){D.push("r10-"+f.id);rs.set("r10-faits",D)}
    const ups=window.Carte?Carte.gain("r10-"+f.id,f.st,f.t):"";
    root.querySelector(".r-out").innerHTML=`<div class="win"><div class="big-badge">😁</div><b>Joga bonito !</b>${ups?ups+" sur ta carte.":""}</div>`};
}
window.Ronaldinho={renderHome,renderFiche,QUIZ,FICHES,nDone,total:()=>allIds().length};
})();
