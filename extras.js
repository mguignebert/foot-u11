/* Échauffement guidé, quiz des règles du foot à 8, sauvegarde / restauration. */

const xs={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};

/* ---------- Échauffement ---------- */
const WARMUP=[
  {e:"🏃",t:"Footing léger",s:45,tip:"Cours doucement autour du jardin. Tu dois pouvoir parler en courant."},
  {e:"🦵",t:"Montées de genoux",s:30,tip:"Lève les genoux bien haut, sur la pointe des pieds."},
  {e:"🍑",t:"Talons-fesses",s:30,tip:"Tes talons viennent toucher tes fesses, petites foulées."},
  {e:"↔️",t:"Pas chassés",s:30,tip:"De côté, sans croiser les pieds. Change de sens à mi-temps."},
  {e:"🚪",t:"Ouverture de hanches",s:30,tip:"En marchant, lève le genou devant puis ouvre-le sur le côté, comme une porte."},
  {e:"🔄",t:"Fermeture de hanches",s:30,tip:"L'inverse : le genou part sur le côté et revient devant."},
  {e:"⚽",t:"Conduite de balle tranquille",s:45,tip:"Ballon au pied, petites touches, pied droit et pied gauche."},
  {e:"👟",t:"Tic-tac sous la semelle",s:30,tip:"Fais rouler le ballon de gauche à droite sous tes semelles, vite."},
  {e:"⚡",t:"3 accélérations",s:45,tip:"3 sprints sur 10 grands pas. Retour en marchant entre chaque."},
];
function renderWarmup(root){
  const total=WARMUP.reduce((a,m)=>a+m.s,0);
  root.innerHTML=`<a class="back" href="#jardin">‹ Jardin</a>
    <div class="lesson-head"><div class="eyebrow">${WARMUP.length} mouvements · ${Math.round(total/60)} minutes</div><h2>Échauffement guidé</h2>
      <p>À faire avant chaque match, entraînement ou séance au jardin. Le téléphone vibre à chaque nouveau mouvement.</p></div>
    <section class="wu" aria-live="polite">
      <div class="wu-fig"></div><div class="wu-e" hidden></div><div class="wu-t">Prêt ?</div><div class="wu-c">${Math.floor(total/60)}:${String(total%60).padStart(2,"0")}</div>
      <p class="wu-tip">Premier mouvement : ${WARMUP[0].e} ${WARMUP[0].t}. Appuie sur Démarrer, pose le téléphone et imite le bonhomme !</p>
      <div class="wu-bar"><i></i></div><p class="wu-next"></p>
      <div class="timer" style="justify-content:center"><button class="btn go" type="button">▶ Démarrer</button><button class="btn ghost skip" type="button">Suivant ›</button><button class="btn ghost rs" type="button">↺</button></div>
    </section>
    <section class="box"><h3>Le programme</h3><p style="margin:0;color:var(--muted);font-size:.9rem">Touche un mouvement pour voir le geste.</p><ol class="wu-list">${WARMUP.map((m,i)=>`<li data-i="${i}"><button type="button" class="wu-li">${m.e} ${m.t} <span>${m.s} s</span></button></li>`).join("")}</ol></section>`;
  const $=s=>root.querySelector(s);
  let ran=0,i=-1,left=0,iv=null,lock=null,fig=null,figIdx=-1,t0=performance.now();
  const showFig=n=>{if(n===figIdx)return;figIdx=n;const box=$(".wu-fig");box.innerHTML="";box.hidden=n<0;$(".wu-e").hidden=n>=0;
    if(n>=0){fig=Bonhomme.make(n);box.appendChild(fig.el);t0=performance.now()}else fig=null};
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const anim=ts=>{if(!root.isConnected||!$(".wu"))return;if(fig&&!still)fig.draw((ts-t0)/1000);requestAnimationFrame(anim)};
  showFig(0);requestAnimationFrame(anim);
  root.querySelector(".wu-list").addEventListener("click",e=>{const b=e.target.closest(".wu-li");if(!b||iv)return;
    const n=+b.parentElement.dataset.i,m=WARMUP[n];showFig(n);$(".wu-t").textContent=m.t;$(".wu-tip").textContent=m.tip;
    root.querySelectorAll(".wu-list li").forEach(li=>li.classList.toggle("cur",+li.dataset.i===n));$(".wu").scrollIntoView({behavior:"smooth",block:"start"})});
  const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch{}};
  const paint=()=>{
    const m=WARMUP[i];
    showFig(i);$(".wu-t").textContent=m.t;$(".wu-tip").textContent=m.tip;
    $(".wu-c").textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;
    $(".wu-bar i").style.width=((m.s-left)/m.s*100)+"%";
    $(".wu-next").textContent=WARMUP[i+1]?`Ensuite : ${WARMUP[i+1].e} ${WARMUP[i+1].t}`:"Dernier mouvement !";
    root.querySelectorAll(".wu-list li").forEach(li=>{li.classList.toggle("cur",+li.dataset.i===i);li.classList.toggle("ok",+li.dataset.i<i)});
  };
  const next=()=>{i++;if(i>=WARMUP.length){finish();return}left=WARMUP[i].s;buzz(250);window.Son&&Son.bip();paint()};
  const finish=()=>{clearInterval(iv);iv=null;i=WARMUP.length;
    showFig(-1);$(".wu-e").textContent="✅";$(".wu-t").textContent="Échauffé !";$(".wu-c").textContent="";$(".wu-tip").textContent="Tes muscles sont prêts. Bois un peu d'eau, et à toi de jouer !";
    $(".wu-next").textContent="";$(".wu-bar i").style.width="100%";$(".go").textContent="▶ Recommencer";
    root.querySelectorAll(".wu-list li").forEach(li=>li.classList.add("ok"));buzz([200,100,200,100,400]);window.Son&&Son.finMatch();
    try{lock&&lock.release()}catch{}
    if(ran>=total*.6){ran=0;try{window.Carte&&Carte.gain("echauffement",["VIT","DEF"],"Échauffement")}catch{}}};
  const tick=()=>{if(!root.isConnected||!$(".wu")){clearInterval(iv);return}left--;ran++;if(left<=0)next();else paint()};
  $(".go").onclick=async()=>{
    if(iv){clearInterval(iv);iv=null;$(".go").textContent="▶ Reprendre";return}
    if(i<0||i>=WARMUP.length){i=-1;next()}
    $(".go").textContent="⏸ Pause";iv=setInterval(tick,1000);window.Son&&Son.sifflet();
    try{lock=await navigator.wakeLock?.request("screen")}catch{}
  };
  $(".skip").onclick=()=>{if(i<0){$(".go").click();return}if(i<WARMUP.length)next()};
  $(".rs").onclick=()=>{clearInterval(iv);iv=null;i=-1;renderWarmup(root)};
}

/* ---------- Quiz des règles (foot à 8, U11) ---------- */
const RULES=[
  {q:"En foot à 8, combien de joueurs dans chaque équipe sur le terrain ?",a:["8, gardien compris","8, plus le gardien","11"],ok:0,
   x:"8 joueurs en tout : 1 gardien et 7 joueurs de champ."},
  {q:"Comment fait-on une touche ?",a:["Au pied, comme une passe","À deux mains, ballon derrière la tête, les deux pieds au sol","À une main, en courant"],ok:1,
   x:"Deux mains, ballon qui part de derrière la tête, et les deux pieds touchent le sol au moment du lancer."},
  {q:"Un adversaire tire à côté de notre but. Le ballon sort derrière la ligne. Qu'est-ce qu'on fait ?",a:["Un corner pour eux","Une touche","Un coup de pied de but pour nous"],ok:2,
   x:"Le dernier à toucher le ballon était un adversaire : c'est un coup de pied de but (« 6 mètres ») pour nous."},
  {q:"Un de nos défenseurs envoie le ballon derrière NOTRE ligne de but. Qu'est-ce qu'il se passe ?",a:["Corner pour l'adversaire","Coup de pied de but pour nous","Penalty"],ok:0,
   x:"Le dernier à toucher était de notre équipe : c'est corner pour l'autre équipe."},
  {q:"Ton copain fait une passe AU PIED à votre gardien. Le gardien peut-il prendre le ballon à la main ?",a:["Oui, toujours","Non, il doit jouer au pied","Oui, s'il est dans ses buts"],ok:1,
   x:"C'est la règle de la passe en retrait : sur une passe volontaire du pied d'un coéquipier, le gardien joue au pied."},
  {q:"Le gardien peut-il prendre le ballon à la main en dehors de sa surface ?",a:["Oui","Non"],ok:1,
   x:"Hors de sa surface, le gardien est un joueur comme les autres : pas de main !"},
  {q:"Un défenseur touche volontairement le ballon de la main dans sa propre surface. L'arbitre siffle…",a:["Une touche","Un penalty","Rien du tout"],ok:1,
   x:"Une faute de main dans sa propre surface, c'est penalty."},
  {q:"Pour tirer un corner, où pose-t-on le ballon ?",a:["N'importe où sur la ligne","Dans le petit quart de cercle du coin, du côté où il est sorti","Au point de penalty"],ok:1,
   x:"Le ballon se pose dans l'arc de cercle du poteau de coin, du côté où il est sorti."},
  {q:"Après un but, comment reprend le jeu ?",a:["Engagement au milieu du terrain par l'équipe qui a encaissé le but","Coup de pied de but","Touche"],ok:0,
   x:"L'équipe qui vient d'encaisser le but engage au centre du terrain."},
  {q:"Un adversaire est blessé et l'arbitre arrête le jeu alors que TON équipe avait le ballon. Quand le jeu reprend, le fair-play c'est…",a:["Garder le ballon et attaquer","Rendre le ballon à l'équipe qui l'avait","Tirer au but tout de suite"],ok:1,
   x:"Fair-play : on rend le ballon. Un grand joueur respecte toujours l'adversaire."},
  {q:"L'arbitre siffle une faute contre toi et tu n'es pas d'accord. Tu fais quoi ?",a:["Je lui crie dessus","Je respecte sa décision et je me replace vite","Je pars du terrain"],ok:1,
   x:"On ne discute pas les décisions de l'arbitre. Se replacer vite, c'est aussi aider son équipe."},
  {q:"Pour qu'il y ait but, le ballon doit…",a:["Toucher la ligne de but","Avoir ENTIÈREMENT franchi la ligne, entre les poteaux et sous la barre","Toucher le filet"],ok:1,
   x:"Tant qu'un petit bout du ballon est encore sur la ligne, il n'y a pas but !"},
  {q:"Le ballon roule SUR la ligne de touche, sans la dépasser complètement. Il est…",a:["Sorti","Toujours en jeu"],ok:1,
   x:"La ligne fait partie du terrain : le ballon est sorti seulement quand il l'a ENTIÈREMENT dépassée."},
  {q:"Peut-on marquer directement sur un corner, sans que personne ne touche le ballon ?",a:["Oui, le but compte","Non, il faut une autre touche"],ok:0,
   x:"Oui ! Un corner qui rentre directement dans le but, le but compte."},
  {q:"Peut-on marquer directement sur une touche, en lançant le ballon dans le but adverse ?",a:["Oui","Non, le but ne compte pas"],ok:1,
   x:"Non : sur une touche lancée directement dans le but adverse, l'arbitre donne un coup de pied de but."},
  {q:"Peut-on être hors-jeu sur une touche ?",a:["Oui","Non"],ok:1,
   x:"Pas de hors-jeu sur une touche, un corner ou un coup de pied de but. Profites-en pour te démarquer devant !"},
  {q:"Peut-on être hors-jeu directement sur un corner ?",a:["Non","Oui"],ok:0,
   x:"Jamais de hors-jeu directement sur un corner."},
  {q:"Tu es dans ton propre camp quand ton copain te fait la passe. Peux-tu être hors-jeu ?",a:["Oui","Non, jamais dans son camp"],ok:1,
   x:"On n'est jamais hors-jeu dans sa propre moitié de terrain."},
  {q:"Au moment de la passe, tu es derrière le ballon (le ballon est plus près du but adverse que toi). Peux-tu être hors-jeu ?",a:["Non","Oui"],ok:0,
   x:"Si tu es derrière le ballon au moment de la passe, tu n'es pas hors-jeu."},
  {q:"En foot à 8, où le hors-jeu est-il sifflé ?",a:["Partout sur le terrain","Seulement près du but adverse, dans la zone des 13 mètres","Jamais"],ok:1,
   x:"En foot à 8, le hors-jeu ne compte que dans la zone des 13 derniers mètres, près du but adverse."},
  {q:"Tu fais ta touche mais un pied se soulève du sol. Qu'est-ce qui se passe ?",a:["Rien, c'est bon","Touche pour l'autre équipe","Penalty"],ok:1,
   x:"Touche mal faite = la touche est donnée à l'adversaire. Les deux pieds restent au sol !"},
  {q:"Pendant une touche, où doivent être tes pieds ?",a:["Sur la ligne ou derrière la ligne","Dans le terrain","Où je veux"],ok:0,
   x:"Les pieds sont sur la ligne ou derrière, jamais dans le terrain."},
  {q:"Qui fait la touche quand le ballon sort sur le côté ?",a:["L'équipe qui l'a touché en dernier","L'équipe qui ne l'a PAS touché en dernier","Toujours l'équipe qui attaque"],ok:1,
   x:"Le dernier qui touche le ballon « le perd » : c'est l'autre équipe qui fait la touche."},
  {q:"Le ballon touche l'arbitre et file directement dans le but. Le but compte-t-il ?",a:["Oui","Non, l'arbitre fait une balle à terre"],ok:1,
   x:"Si le ballon touche l'arbitre et va dans le but, l'arbitre arrête le jeu et fait une balle à terre."},
  {q:"Au coup d'envoi, peut-on faire la passe en arrière ?",a:["Non, toujours en avant","Oui, dans n'importe quelle direction"],ok:1,
   x:"Au coup d'envoi, le ballon peut partir dans n'importe quelle direction."},
  {q:"Peut-on marquer directement sur le coup d'envoi ?",a:["Oui, si ça rentre dans le but adverse","Non, jamais"],ok:0,
   x:"Oui : un but marqué directement depuis le coup d'envoi compte… mais c'est rare !"},
  {q:"Quand l'arbitre lève le bras en sifflant un coup franc, ça veut dire…",a:["Coup franc indirect : un 2e joueur doit toucher le ballon avant un but","Il y a penalty","La mi-temps"],ok:0,
   x:"Bras levé = coup franc indirect. Si tu tires directement dans le but, il ne compte pas."},
  {q:"Sur un coup franc direct, on peut…",a:["Seulement faire une passe","Tirer directement au but"],ok:1,
   x:"Coup franc direct : tu peux tirer au but tout de suite !"},
  {q:"Où sont les autres joueurs pendant un penalty ?",a:["Où ils veulent","En dehors de la surface, derrière le point de penalty","Dans le but"],ok:1,
   x:"Seuls le tireur et le gardien sont dans la surface. Les autres attendent dehors, prêts à suivre le ballon."},
  {q:"Pendant un penalty, où doit être le gardien quand le ballon est frappé ?",a:["N'importe où dans sa surface","Au moins un pied sur la ligne de but","Sur le point de penalty"],ok:1,
   x:"Le gardien doit avoir au moins un pied sur sa ligne de but au moment de la frappe."},
  {q:"En foot à 8, le point de penalty est à…",a:["11 mètres du but","9 mètres du but","2 mètres du but"],ok:1,
   x:"En foot à 8, le terrain est plus petit : le penalty se tire à 9 mètres (11 mètres à 11 contre 11)."},
  {q:"Quelle taille de ballon pour les U11 ?",a:["Taille 3","Taille 4","Taille 5"],ok:1,
   x:"Les U11 jouent avec un ballon taille 4. Le taille 5, c'est pour les plus grands."},
  {q:"En foot à 8, combien de changements de joueurs peut-on faire ?",a:["3 maximum","Autant qu'on veut, et un joueur sorti peut revenir","Aucun"],ok:1,
   x:"En foot à 8, les changements sont libres : on peut sortir et rentrer plusieurs fois. Comme ça, tout le monde joue !"},
  {q:"Les protège-tibias sont…",a:["Obligatoires","Interdits","Seulement pour le gardien"],ok:0,
   x:"Obligatoires, et cachés sous les chaussettes. Ils protègent tes jambes."},
  {q:"Peut-on jouer un match avec une montre, un bracelet ou une chaîne ?",a:["Oui","Non, les bijoux sont interdits"],ok:1,
   x:"Pas de bijoux sur le terrain : c'est dangereux pour toi et pour les autres."},
  {q:"Tu pousses un adversaire avec les mains dans le dos. L'arbitre siffle…",a:["Rien","Un coup franc pour l'adversaire","Une touche"],ok:1,
   x:"Pousser, tirer le maillot, faire un croche-pied : c'est faute, coup franc pour l'autre équipe."},
  {q:"Tu fais un croche-pied à un attaquant DANS ta propre surface. C'est…",a:["Un coup franc","Un penalty","Un corner"],ok:1,
   x:"Une faute dans ta propre surface, c'est penalty. Défends sans faute !"},
  {q:"Le ballon te touche le bras collé contre ton corps, sans le faire exprès. C'est faute ?",a:["Oui, toujours","Non, en général pas faute","Oui, carton rouge"],ok:1,
   x:"Bras collé au corps et pas exprès : en général pas faute. Mais si tu écartes les bras pour prendre plus de place, c'est main !"},
  {q:"Que veut dire un carton jaune ?",a:["Un avertissement","Exclusion du match","Bravo, bien joué"],ok:0,
   x:"Le jaune, c'est un avertissement. Deux jaunes dans le même match = rouge."},
  {q:"Que veut dire un carton rouge ?",a:["Changement de joueur","Le joueur est exclu et doit quitter le terrain","Fin de la mi-temps"],ok:1,
   x:"Rouge = exclusion. L'équipe joue avec un joueur de moins."},
  {q:"Le ballon sort derrière le but. Le dernier à l'avoir touché est un attaquant. C'est…",a:["Coup de pied de but pour l'équipe qui défend","Corner pour l'équipe qui attaque"],ok:0,
   x:"Attaquant en dernier = coup de pied de but pour l'équipe qui défend."},
  {q:"Où pose-t-on le ballon pour un coup de pied de but ?",a:["Au milieu du terrain","Sur la ligne de touche","N'importe où dans la surface de réparation"],ok:2,
   x:"Le ballon peut être posé n'importe où dans la surface de réparation."},
  {q:"Sur le coup de pied de but de l'adversaire, où dois-tu attendre ?",a:["Dans leur surface, tout près du ballon","En dehors de la surface, jusqu'à ce que le ballon soit joué"],ok:1,
   x:"Les adversaires restent hors de la surface tant que le ballon n'est pas joué. Ensuite, presse !"},
  {q:"Le gardien tient le ballon dans ses mains. Peux-tu essayer de le lui prendre ?",a:["Oui, en tapant dedans","Non, c'est faute"],ok:1,
   x:"Quand le gardien tient le ballon à la main, on ne le touche plus. Sinon c'est faute."},
  {q:"Qui peut toucher le ballon avec les mains pendant le jeu ?",a:["Personne","Le gardien, dans sa surface","Le capitaine"],ok:1,
   x:"Seul le gardien, et seulement dans sa propre surface de réparation."},
  {q:"Un coéquipier fait une passe à votre gardien… DE LA TÊTE. Le gardien peut-il la prendre à la main ?",a:["Oui","Non"],ok:0,
   x:"Oui ! L'interdiction ne concerne que les passes volontaires faites avec le pied (et les touches)."},
  {q:"Ton coéquipier fait une touche directement vers votre gardien. Le gardien peut-il la prendre à la main ?",a:["Oui","Non"],ok:1,
   x:"Non : sur une touche d'un coéquipier, le gardien n'a pas le droit de prendre le ballon à la main."},
  {q:"À la mi-temps, que se passe-t-il ?",a:["On change de côté de terrain","On rentre à la maison","On change d'arbitre"],ok:0,
   x:"À la mi-temps, les équipes changent de côté, et c'est l'autre équipe qui donne le coup d'envoi."},
  {q:"Qui a le dernier mot sur le terrain ?",a:["Le capitaine","Les parents","L'arbitre"],ok:2,
   x:"C'est l'arbitre qui décide. Même s'il se trompe parfois, on respecte sa décision."},
  {q:"À la fin du match, on…",a:["Part sans rien dire","Serre la main des adversaires et de l'arbitre","Se moque de l'équipe qui a perdu"],ok:1,
   x:"Gagné ou perdu, on serre les mains : c'est ça, être un vrai sportif."},
  {q:"Un coéquipier rate une passe. Qu'est-ce que tu lui dis ?",a:["« T'es nul ! »","« C'est pas grave, la prochaine ! »","Rien, je boude"],ok:1,
   x:"Encourager ses copains, ça les aide à mieux jouer. Une équipe qui s'encourage joue mieux !"},
  {q:"Combien de temps dure une mi-temps chez les pros ?",a:["30 minutes","45 minutes","60 minutes"],ok:1,
   x:"Chez les adultes, 2 mi-temps de 45 minutes. Chez les U11, c'est beaucoup moins long."},
  {q:"En coupe, si le match se termine à égalité, on peut faire…",a:["Une séance de tirs au but","Un pierre-feuille-ciseaux","Un autre match le lendemain"],ok:0,
   x:"En coupe, il faut un gagnant : on fait souvent une séance de tirs au but."},
  {q:"Combien de joueurs par équipe dans un match à 11, gardien compris ?",a:["10","11","12"],ok:1,
   x:"11 joueurs, dont 1 gardien. Tu y joueras quand tu seras plus grand !"},
  {q:"Le ballon est crevé pendant le match. Que fait l'arbitre ?",a:["Il arrête le jeu et reprend avec un autre ballon","Le match est perdu","On continue avec le ballon crevé"],ok:0,
   x:"On change de ballon, puis le jeu reprend par une balle à terre."},
  {q:"Pour un coup franc adverse, à quoi sert le « mur » ?",a:["À cacher le but et bloquer le tir","À faire joli","À parler à l'arbitre"],ok:0,
   x:"Les joueurs du mur se mettent côte à côte pour bloquer le tir. Et les adversaires du mur doivent rester à distance du ballon."},
  {q:"Un adversaire tire sur ton maillot pour t'empêcher de courir. C'est…",a:["Autorisé","Une faute"],ok:1,
   x:"Tirer le maillot, c'est faute : coup franc pour toi."},
  {q:"Un joueur de ton équipe tombe et se fait mal. Qui peut arrêter le jeu ?",a:["L'arbitre","N'importe quel joueur en prenant le ballon à la main","Les parents"],ok:0,
   x:"Seul l'arbitre arrête le jeu. Toi, tu peux sortir le ballon en touche pour qu'il le remarque."},
  {q:"L'adversaire a sorti le ballon en touche exprès parce que ton copain était blessé. À la reprise, tu…",a:["Gardes le ballon et attaques","Rends le ballon à l'adversaire","Tires au but"],ok:1,
   x:"Fair-play : il a été sympa, on lui rend le ballon."},
];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function renderRules(root){
  const best=xs.get("regles-best");
  const qs=shuffle(RULES).slice(0,8).map(r=>{const o=r.a.length===2?[0,1]:shuffle(r.a.map((_,k)=>k));return {...r,a:o.map(k=>r.a[k]),ok:o.indexOf(r.ok)}});let i=0,score=0;
  root.innerHTML=`<a class="back" href="#coach">‹ Coach</a>
    <div class="lesson-head"><div class="eyebrow">8 questions au hasard${best!=null?` · ton record : ${best}/8`:""}</div><h2>Quiz des règles</h2>
      <p>${RULES.length} questions sur les règles du foot à 8 : à chaque partie, 8 tirées au hasard. Fais 8 sur 8 pour devenir « Arbitre d'or » !</p></div>
    <section class="box" id="rq"></section>`;
  const box=root.querySelector("#rq");
  const show=()=>{
    if(i>=qs.length){
      const nb=best==null||score>best; if(nb) xs.set("regles-best",score);
      if(score===qs.length){xs.set("regles-or",true);window.Son&&Son.bravo()}
      box.innerHTML=`<div class="win"><div class="big-badge">${score===qs.length?"🧑‍⚖️":score>=6?"👏":"💪"}</div>
        <b>${score} sur ${qs.length}</b>${score===qs.length?"Parfait : tu es Arbitre d'or !":score>=6?"Très bien ! Encore un essai pour le sans-faute ?":"Pas mal ! Rejoue pour apprendre les règles."}${nb&&best!=null?"<br>Nouveau record !":""}</div>
        <button class="btn" type="button" id="rq-again">↺ Rejouer</button>`;
      box.querySelector("#rq-again").onclick=()=>renderRules(root);return}
    const q=qs[i];
    box.innerHTML=`<div class="q"><p class="eyebrow-q">Question ${i+1} sur ${qs.length} · score ${score}</p><p>${q.q}</p>
      ${q.a.map((a,k)=>`<button type="button" data-k="${k}">${a}</button>`).join("")}<div class="fb" aria-live="polite"></div></div>`;
    box.querySelector(".q").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled||!b.dataset.k)return;
      const k=+b.dataset.k,all=box.querySelectorAll(".q button[data-k]");all.forEach(x=>x.disabled=true);
      let pts="";
      if(k===q.ok){b.classList.add("ok");score++;pts=window.Carte?Carte.bonne(["DEF","PAS","CON","VIT","DRI","TIR"][i%6]):""}else{b.classList.add("ko");all[q.ok].classList.add("ok")}
      box.querySelector(".fb").innerHTML=(k===q.ok?"✅ ":"❌ ")+q.x;
      if(pts) box.querySelector(".fb").insertAdjacentHTML("afterend",`<div class="qpts-line">${pts}</div>`);
      const nx=document.createElement("button");nx.className="btn";nx.type="button";nx.textContent=i+1<qs.length?"Question suivante ›":"Voir mon score";
      nx.style.alignSelf="flex-start";nx.onclick=()=>{i++;show()};box.querySelector(".q").appendChild(nx);nx.focus()});
  };
  show();
}

/* ---------- Sauvegarde ---------- */
const KEY_OK=k=>/^(u11-|coach-|jardin-|carte-|regles-|situ-|son-|meteo-ville)/.test(k)&&k!=="u11-filter";
function collect(){const data={};try{for(let n=0;n<localStorage.length;n++){const k=localStorage.key(n);if(KEY_OK(k))data[k]=localStorage.getItem(k)}}catch{}return data}
function backupFile(){
  const payload={app:"foot-u11",v:1,date:new Date().toISOString(),data:collect()};
  const d=new Date(),name=`foot-u11-sauvegarde-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}.json`;
  return new File([JSON.stringify(payload)],name,{type:"application/json"});
}
function renderBackup(container){
  const last=xs.get("carte-lastbackup");
  const days=last?Math.floor((Date.now()-new Date(last))/864e5):null;
  container.innerHTML=`<h3>💾 Sauvegarde</h3>
    <p style="margin:0">${last?`Dernière sauvegarde : il y a ${days===0?"moins d'un jour":days+" jour"+(days>1?"s":"")}.`:"Aucune sauvegarde pour l'instant."}
      ${days==null||days>30?`<b style="color:var(--bad)"> Pense à sauvegarder ta progression !</b>`:""}</p>
    <p style="margin:0;color:var(--muted);font-size:.9rem">Badges, notes, records, photo et notes du calendrier sont dans un seul fichier. Envoie-le à papa ou garde-le : il permet de tout récupérer sur un nouveau téléphone.</p>
    <div class="timer"><button class="btn" type="button" id="bk-share">📤 Envoyer ma sauvegarde</button><button class="btn ghost" type="button" id="bk-dl">⬇️ Télécharger</button></div>
    <label class="btn ghost" for="bk-file" style="text-align:center;cursor:pointer">📂 Restaurer une sauvegarde<input id="bk-file" type="file" accept=".json,application/json" hidden></label>
    <div class="bk-msg" aria-live="polite"></div>`;
  const msg=(h)=>container.querySelector(".bk-msg").innerHTML=h;
  const done=()=>{xs.set("carte-lastbackup",new Date().toISOString())};
  const download=f=>{if(window.AndroidApp){f.text().then(t=>{const ok=AndroidApp.save(f.name,t);if(ok){done();msg("✅ Fichier enregistré dans les Téléchargements.")}else msg("❌ Enregistrement impossible.")});return}const u=URL.createObjectURL(f),a=document.createElement("a");a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);done();msg("✅ Fichier enregistré dans les Téléchargements.")};
  container.querySelector("#bk-share").onclick=async()=>{
    const f=backupFile();
    if(window.AndroidApp){f.text().then(t=>{if(AndroidApp.share(f.name,t)){done();msg("✅ Choisis où envoyer ta sauvegarde.")}else download(f)});return}
    if(navigator.canShare&&navigator.canShare({files:[f]})){
      try{await navigator.share({files:[f],title:"Sauvegarde Foot U11"});done();msg("✅ Sauvegarde envoyée.");}
      catch(e){if(e&&e.name!=="AbortError") download(f)}}
    else download(f)};
  container.querySelector("#bk-dl").onclick=()=>download(backupFile());
  container.querySelector("#bk-file").addEventListener("change",e=>{
    const f=e.target.files&&e.target.files[0];if(!f)return;
    f.text().then(txt=>{
      let p;try{p=JSON.parse(txt)}catch{p=null}
      if(!p||p.app!=="foot-u11"||typeof p.data!=="object"){msg("❌ Ce fichier n'est pas une sauvegarde Foot U11.");return}
      const n=Object.keys(p.data).length, when=new Date(p.date).toLocaleDateString("fr-FR");
      msg(`Sauvegarde du ${when} (${n} éléments). Elle va <b>remplacer</b> ce qu'il y a sur ce téléphone.
        <div class="timer" style="margin-top:8px"><button class="btn" type="button" id="bk-yes">Oui, restaurer</button><button class="btn ghost" type="button" id="bk-no">Annuler</button></div>`);
      container.querySelector("#bk-no").onclick=()=>{msg("");e.target.value=""};
      container.querySelector("#bk-yes").onclick=()=>{
        try{Object.keys(collect()).forEach(k=>localStorage.removeItem(k));for(const [k,v] of Object.entries(p.data)) if(KEY_OK(k)) localStorage.setItem(k,v);
          msg("✅ Tout est restauré !");setTimeout(()=>location.reload(),900)}
        catch{msg("❌ La restauration n'a pas pu se faire (mémoire du téléphone pleine ?).")}};
    });
  });
}

window.Extras={renderWarmup,renderRules,renderBackup,RULES};
