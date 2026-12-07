/* « Dribble & duels » (dans Coach) : fiches animées pour dribbler, garder et prendre le ballon, quiz,
   et « Mon parcours dribble » (dans Jardin) : 5 niveaux de défis à valider.
   Routes : #duels, #duel-<id>, #duels-quiz, #dribble. Schémas : même format que coach.js (vue jardin). */
(function(){
const ds={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const ST=k=>window.Carte?Carte.STATS[k]:k;
const logHas=id=>(ds.get("jardin-log")||[]).some(e=>e.id===id);

const CATS={
  dri:{tab:"Dribbler",em:"🪄",hi:"Passer son défenseur",txt:"Les secrets des bons dribbleurs : le ballon collé, la tête levée, et surtout le changement de rythme.",badge:"🪄",badgeName:"Le Magicien",st:["DRI","VIT"]},
  gar:{tab:"Garder",em:"🛡️",hi:"Garder le ballon",txt:"Un adversaire te colle ? Avec ton corps, tes yeux et ta semelle, il ne te le prendra pas.",badge:"🔒",badgeName:"Le Coffre-fort",st:["CON","DRI"]},
  pre:{tab:"Prendre",em:"⚔️",hi:"Prendre le ballon",txt:"Défendre, ce n'est pas plonger : c'est être patient, bien placé, et partir au bon moment.",badge:"🧱",badgeName:"Le Mur de fer",st:["DEF","VIT"]},
};

/* Chaque fiche : 1 schéma « bien » et parfois 1 schéma « à éviter » */
const FICHES=[
/* ---------- Dribbler ---------- */
{id:"colle",cat:"dri",em:"🧲",title:"Le ballon collé au pied",
 tip:"Un bon dribbleur touche le ballon à CHAQUE pas. S'il part loin, ce n'est plus ton ballon.",
 ok:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,64],[4,50,8]]}],ball:[[0,"me"],[4,"me"]],
   arrows:[{d:[[52,61],[52,5]],t0:0,t1:4,c:"me"}],
   caps:[[0,4,"Petites touches avec l'extérieur ou l'intérieur du pied : le ballon reste à moins d'un pas de toi."]]},
 ko:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,64],[1,50,52],[3,50,36]]},{id:"D",t:"opp",lab:"",k:[[0,28,22],[1.8,45,30],[3,47,28]]}],
   ball:[[0,"me"],[1,"me"],[1.8,51,30],[2.2,"D"],[4,"D"]],bubbles:[{a:"D",txt:"Merci !",t0:2.2,t1:4}],
   caps:[[0,1,"Tu pousses le ballon beaucoup trop loin…"],[1,4,"…le défenseur n'a plus qu'à le ramasser."]]},
 steps:["Une touche à chaque pas, pas trop fort.","Le ballon reste à moins d'un pas devant toi.","Pour aller vite : l'extérieur du pied, en marchant presque sur la pointe.","Quand un défenseur est proche, encore plus petit : des touches de fourmi !"],
 err:["Une grande touche quand un défenseur est près de toi.","Toujours le même pied : travaille aussi le gauche."],
 exo:"slalom",yt:["conduite de balle enfant exercice","ball mastery kids football"]},
{id:"tete",cat:"dri",em:"👀",title:"Dribbler tête levée",
 tip:"Le ballon, tu le sens avec le pied. Tes yeux, eux, regardent le jeu.",
 ok:{view:"garden",dur:4.4,actors:[{id:"me",t:"me",k:[[0,50,64],[1.8,50,40]]},{id:"D",t:"opp",lab:"",k:[[0,48,20],[1.8,49,28]]},{id:"C",t:"mate",lab:"C",k:[[0,82,30],[1.8,84,24]]}],
   ball:[[0,"me"],[2,"me"],[2.9,"C"],[4.4,"C"]],bubbles:[{a:"me",txt:"Je regarde !",t0:0.6,t1:2}],
   arrows:[{d:[[53,37],[86,21]],t0:2,t1:2.9,c:"ball"}],
   caps:[[0,2,"Entre deux touches, tu lèves les yeux : tu vois le défenseur… ET ton copain tout seul."],[2,4.4,"Pas besoin de dribbler : passe au copain libre !"]]},
 steps:["Touche le ballon, puis lève les yeux, puis touche encore.","Regarde où sont les défenseurs ET tes copains.","Choisis : je dribble, je passe ou je tire ?","À l'entraînement, compte les doigts que papa lève pendant que tu conduis."],
 err:["Avoir le nez sur le ballon : tu fonces dans le défenseur sans le voir.","Ne pas voir le copain démarqué."],
 exo:"tete",yt:["conduite tête levée football enfant","head up dribbling drill kids"]},
{id:"attaquer",cat:"dri",em:"🎯",title:"Attaquer le défenseur",
 tip:"Va DROIT sur le défenseur : il doit s'arrêter. C'est quand il est figé que tu le passes.",
 ok:{view:"garden",dur:4.4,actors:[{id:"me",t:"me",k:[[0,50,66],[1.8,50,40],[2.1,55,39],[2.5,50,39],[3.4,38,26],[4.4,40,8]]},
     {id:"D",t:"opp",lab:"",k:[[0,50,28],[1.8,50,30],[2.2,55,31],[3,53,30]]}],
   ball:[[0,"me"],[4.4,"me"]],bubbles:[{a:"me",txt:"Feinte !",t0:1.9,t1:2.5}],
   caps:[[0,1.8,"Tu fonces DROIT sur lui : il recule et s'arrête, il est figé."],[1.8,4.4,"Tout près, une feinte… et tu passes de l'autre côté !"]]},
 ko:{view:"garden",dur:3.6,actors:[{id:"me",t:"me",k:[[0,50,66],[2,84,40],[3,90,32]]},{id:"D",t:"opp",lab:"",k:[[0,50,28],[2,78,33],[3,88,28]]}],
   ball:[[0,"me"],[2.6,"me"],[3.1,"D"],[3.6,"D"]],
   caps:[[0,3.6,"Tu fuis sur le côté : il n'a qu'à te suivre, et il te coince contre la ligne."]]},
 steps:["Conduis le ballon DROIT vers le défenseur.","Ralentis un peu à 2 ou 3 pas de lui : c'est la zone de dribble.","Fais ton geste quand il est figé, pas trop loin, pas collé.","Passe du côté où il n'a pas son poids."],
 err:["Partir sur le côté trop tôt.","Faire son geste trop loin du défenseur : il a le temps de revenir."],
 exo:"feinte",yt:["attaquer le défenseur 1 contre 1 football","1v1 attacking tips kids"]},
{id:"rythme",cat:"dri",em:"⚡",title:"Le changement de rythme",
 tip:"LE secret des grands dribbleurs : doucement… doucement… et d'un coup TRÈS vite !",
 ok:{view:"garden",dur:4.4,actors:[{id:"me",t:"me",k:[[0,50,66],[2.4,50,44],[2.9,62,32],[3.6,62,8]]},
     {id:"D",t:"opp",lab:"",k:[[0,48,26],[2.4,50,34],[3.2,52,34],[4.2,58,26]]}],
   ball:[[0,"me"],[4.4,"me"]],bubbles:[{a:"me",txt:"Doucement…",t0:0.3,t1:2.3},{a:"me",txt:"VITE !",t0:2.4,t1:3.8}],
   caps:[[0,2.4,"Tu arrives tranquille, le défenseur se calme lui aussi…"],[2.4,4.4,"…et tu exploses ! Il démarre trop tard."]]},
 steps:["Arrive vers le défenseur en marchant ou en trottinant.","Il se calme ? C'est le moment.","Une touche un peu plus longue sur le côté, et sprint !","Après 3 grandes enjambées, reprends le ballon en petites touches."],
 err:["Courir à fond tout le temps : le défenseur s'habitue.","Démarrer sans pousser le ballon."],
 exo:"rythme",yt:["changement de rythme dribble football","change of pace dribbling"]},
{id:"epaule",cat:"dri",em:"🎭",title:"La feinte de corps",
 tip:"Le geste le plus simple : ton épaule part d'un côté, toi tu pars de l'autre.",
 ok:{view:"garden",dur:4.4,actors:[{id:"me",t:"me",k:[[0,50,66],[1.8,50,42],[2.15,45,41],[2.5,50,40],[3.5,62,24],[4.3,64,8]]},
     {id:"D",t:"opp",lab:"",k:[[0,50,30],[1.8,50,32],[2.3,44,33],[3.2,46,32]]}],
   ball:[[0,"me"],[4.4,"me"]],bubbles:[{a:"me",txt:"Épaule à gauche",t0:1.8,t1:2.5}],
   caps:[[0,1.8,"Tu arrives sur le défenseur…"],[1.8,2.6,"…tu penches l'épaule à gauche, comme si tu partais : il y va !"],[2.6,4.4,"…extérieur du pied droit, tu files à droite."]]},
 steps:["Arrive face au défenseur.","Penche franchement l'épaule et la tête d'un côté, en faisant un petit pas.","Le défenseur bouge ? Pousse le ballon de l'AUTRE côté.","Accélère : c'est ça qui fait réussir la feinte."],
 err:["Une feinte trop petite : le défenseur n'y croit pas.","Oublier d'accélérer après."],
 exo:"feinte",yt:["feinte de corps football enfant","body feint football tutorial"]},
{id:"endroit",cat:"dri",em:"🗺️",title:"Dribbler au bon endroit",
 tip:"Devant, près de leur but : ose ! Devant notre but : pas de risque, on passe.",
 ok:{view:"full",dur:4,zones:[{r:[0,0,100,50],c:"good",t0:0.2,t1:99,o:.22}],marks:[{x:30,y:20,txt:"J'OSE !",c:"good",t0:0.4,t1:99}],
   actors:[{id:"me",t:"me",k:[[0,86,48],[1.6,80,36],[2,85,34],[3,74,20]]},{id:"d",t:"opp",lab:"",k:[[0,76,30],[1.6,80,32],[2.1,86,32],[3,82,28]]}],
   ball:[[0,"me"],[3,"me"],[3.6,52,1]],
   caps:[[0,4,"Près du but adverse, dans ton couloir : un dribble réussi = une occasion de but. Ose !"]]},
 ko:{view:"full",dur:4,zones:[{r:[0,100,100,50],c:"bad",t0:0.2,t1:99,o:.22}],marks:[{x:30,y:115,txt:"PAS ICI",c:"bad",t0:0.4,t1:99}],
   actors:[{id:"me",t:"me",k:[[0,50,128],[1.4,50,118]]},{id:"o",t:"opp",lab:"",k:[[0,48,104],[1.4,50,112],[2.4,50,134]]},{id:"G",t:"mate",lab:"G",k:[[0,50,144],[2.6,46,144]]}],
   ball:[[0,"me"],[1.4,"me"],[1.8,"o"],[2.4,"o"],[3,54,151]],
   caps:[[0,4,"Un dribble raté devant notre but… et c'est but pour eux. Ici, on passe ou on dégage."]]},
 steps:["Dans le dernier tiers (près de leur but) : tu as le droit de rater, tente !","Au milieu : dribble si tu as de la place derrière le défenseur.","Devant notre but : jamais de dribble, passe simple ou dégagement.","Contre 2 défenseurs : cherche plutôt la passe."],
 err:["Dribbler devant son propre but.","Vouloir dribbler toute l'équipe tout seul."],
 exo:"papa1c1",yt:["quand dribbler au football","when to dribble football kids"]},
{id:"apres",cat:"dri",em:"🚀",title:"Après le dribble : file !",
 tip:"Le dribble n'est pas fini quand tu passes : il est fini quand tu es loin devant.",
 ok:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,66],[1.6,50,42],[2,57,40],[2.6,62,30],[3.6,62,4]]},{id:"D",t:"opp",lab:"",k:[[0,50,32],[1.8,52,34],[2.4,57,33],[3.6,60,22]]}],
   ball:[[0,"me"],[4,"me"]],bubbles:[{a:"me",txt:"Je file !",t0:2.4,t1:3.6}],
   caps:[[0,4,"Tu le passes et tu accélères tout droit vers le but : il ne te rattrape pas."]]},
 ko:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,66],[1.6,50,42],[2,57,40],[2.6,62,30],[3.6,62,28]]},{id:"D",t:"opp",lab:"",k:[[0,50,32],[1.8,52,34],[2.4,57,33],[3.4,60,30]]}],
   ball:[[0,"me"],[3.2,"me"],[3.7,"D"],[4,"D"]],bubbles:[{a:"me",txt:"J'ai réussi ?",t0:2.7,t1:3.5}],
   caps:[[0,4,"Tu t'arrêtes pour regarder derrière toi… il revient et te prend le ballon."]]},
 steps:["Juste après le dribble : 3 touches rapides vers l'avant.","Passe DEVANT le défenseur (coupe sa route) pour qu'il ne revienne pas.","Lève la tête : passe, centre ou tir.","On se réjouit APRÈS le but !"],
 err:["S'arrêter pour regarder le défenseur.","Repartir sur le côté au lieu d'aller vers le but."],
 exo:"papa1c1",yt:["accélérer après dribble football","beat the defender and accelerate"]},

/* ---------- Garder ---------- */
{id:"bouclier",cat:"gar",em:"🛡️",title:"Le bouclier",
 tip:"Ton corps est un mur entre l'adversaire et le ballon. Il doit te faire le tour pour le toucher.",
 ok:{view:"garden",dur:4.6,actors:[{id:"me",t:"me",k:[[0,50,40],[1.5,50,40],[2.2,53,40],[3.4,47,40]]},{id:"o",t:"opp",lab:"",k:[[0,50,64],[1.5,50,49],[2.2,42,47],[3.4,58,47],[4.6,57,48]]}],
   ball:[[0,50,32],[1.5,50,32],[2.2,46,33],[3.4,54,33],[4.6,54,33]],
   bubbles:[{a:"me",txt:"Bras écartés",t0:0.5,t1:2},{a:"o",txt:"Je passe pas !",t0:3.4,t1:4.6}],
   caps:[[0,1.5,"L'adversaire arrive dans ton dos. Le ballon est de l'AUTRE côté de ton corps."],[1.5,4.6,"Il essaie à gauche, à droite : tu tournes avec lui et le ballon reste caché."]]},
 ko:{view:"garden",dur:3.4,actors:[{id:"me",t:"me",k:[[0,50,36]]},{id:"o",t:"opp",lab:"",k:[[0,50,66],[1.4,50,52],[2.4,46,62]]}],
   ball:[[0,50,45],[1.4,50,45],[1.8,"o"],[3.4,"o"]],
   caps:[[0,3.4,"Le ballon est ENTRE toi et lui : il n'a qu'à tendre le pied."]]},
 steps:["Mets-toi entre l'adversaire et le ballon.","Garde le ballon sous le pied le plus LOIN de lui.","Écarte un peu les bras pour le sentir, sans pousser ni tenir.","Il tourne ? Tu tournes aussi, et tu restes entre lui et le ballon."],
 err:["Laisser le ballon entre toi et lui.","Le pousser avec les mains : c'est faute."],
 exo:"roicarre",yt:["protéger le ballon football enfant","shielding the ball kids"]},
{id:"sumo",cat:"gar",em:"🏋️",title:"Bas comme un sumo",
 tip:"Genoux pliés, fesses basses : plus tu es bas, moins on peut te pousser.",
 ok:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,36]]},{id:"o",t:"opp",lab:"",k:[[0,50,64],[1.4,49,44],[2.2,48,42],[3.4,47,43]]}],
   ball:[[0,50,28],[4,50,28]],bubbles:[{a:"me",txt:"Bas comme un sumo !",t0:0.6,t1:2.4},{a:"o",txt:"Ça bouge pas !",t0:2.6,t1:4}],
   caps:[[0,4,"Il te pousse avec l'épaule… mais tu es bas et solide : tu ne bouges pas."]]},
 ko:{view:"garden",dur:3.6,actors:[{id:"me",t:"me",k:[[0,50,36],[1.6,50,36],[2,59,30]]},{id:"o",t:"opp",lab:"",k:[[0,50,64],[1.6,49,44],[2.6,50,32]]}],
   ball:[[0,50,28],[2,50,28],[2.6,"o"],[3.6,"o"]],bubbles:[{a:"me",txt:"Oups !",t0:2,t1:3.2}],
   caps:[[0,3.6,"Tout droit comme un piquet : une petite poussée et tu perds l'équilibre… et le ballon."]]},
 steps:["Pieds écartés de la largeur des épaules.","Genoux pliés, comme si tu allais t'asseoir.","Le poids sur l'avant des pieds, pas sur les talons.","Garde la tête haute pour voir où passer."],
 err:["Rester droit, jambes tendues.","Pieds collés l'un à l'autre."],
 exo:"roicarre",yt:["protection de balle position du corps","shield the ball body position"]},
{id:"oeil",cat:"gar",em:"👁️",title:"Le coup d'œil avant de recevoir",
 tip:"Avant que la passe arrive, regarde derrière toi : tu sauras de quel côté partir.",
 ok:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,40],[1.6,50,40],[2.4,60,46],[3.6,72,58]]},{id:"P",t:"mate",lab:"C",k:[[0,50,8]]},{id:"o",t:"opp",lab:"",k:[[0,38,56],[1.6,44,48],[2.6,50,44]]}],
   ball:[[0,"P"],[0.9,"P"],[1.7,52,37],[2.4,"me"],[4,"me"]],bubbles:[{a:"me",txt:"Coup d'œil",t0:0.1,t1:1}],
   caps:[[0,1.7,"AVANT la passe, coup d'œil par-dessus l'épaule : l'adversaire arrive par la gauche."],[1.7,4,"Alors tu contrôles vers la droite, là où c'est libre."]]},
 steps:["Ton copain va te passer le ballon ? Regarde derrière toi AVANT.","Un coup d'œil d'un côté, puis de l'autre.","Tu sais où est l'adversaire : ton contrôle part de l'autre côté.","Personne ? Retourne-toi et attaque !"],
 err:["Regarder seulement le ballon qui arrive.","Se faire surprendre dans le dos."],
 exo:"orient",yt:["regarder avant de recevoir football","scanning football kids"]},
{id:"loin",cat:"gar",em:"↗️",title:"Le contrôle loin de l'adversaire",
 tip:"Ta première touche emmène le ballon du côté opposé à l'adversaire.",
 ok:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,38],[1.4,50,38],[2.4,62,30],[3.6,66,12]]},{id:"C",t:"mate",lab:"C",k:[[0,12,24]]},{id:"o",t:"opp",lab:"",k:[[0,34,42],[1.6,40,40],[2.6,50,36],[3.6,56,24]]}],
   ball:[[0,"C"],[0.6,"C"],[1.4,50,35],[1.9,60,32],[2.4,"me"],[4,"me"]],
   caps:[[0,1.4,"La passe arrive. L'adversaire est à ta gauche…"],[1.4,4,"…ton contrôle pousse le ballon à DROITE, loin de lui. Tu es déjà parti !"]]},
 ko:{view:"garden",dur:3.4,actors:[{id:"me",t:"me",k:[[0,50,38]]},{id:"C",t:"mate",lab:"C",k:[[0,12,24]]},{id:"o",t:"opp",lab:"",k:[[0,34,42],[1.6,44,38],[2.2,48,36]]}],
   ball:[[0,"C"],[0.6,"C"],[1.4,50,35],[1.7,44,35],[2.2,"o"],[3.4,"o"]],
   caps:[[0,3.4,"Tu contrôles vers lui : il n'a qu'à prendre le ballon."]]},
 steps:["Regarde où est l'adversaire avant la passe.","Ouvre ton pied vers l'endroit où tu veux aller.","Le ballon arrive : pousse-le doucement de ce côté, sans l'arrêter.","Pars avec lui tout de suite."],
 err:["Arrêter le ballon net sous ton pied quand on te presse.","Contrôler vers l'adversaire."],
 exo:"orient",yt:["contrôle orienté football enfant","first touch away from defender"]},
{id:"semelle",cat:"gar",em:"🦶",title:"La semelle et le demi-tour",
 tip:"Bloqué devant ? Semelle sur le ballon, tu le tires en arrière, et tu repars ailleurs.",
 ok:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,62],[1.4,50,40],[1.9,50,44],[2.6,40,56],[3.6,28,62]]},{id:"o",t:"opp",lab:"",k:[[0,50,20],[1.4,50,30],[2.4,49,36],[3.6,44,42]]}],
   ball:[[0,"me"],[1.4,"me"],[1.9,51,40],[2.4,"me"],[4,"me"]],bubbles:[{a:"me",txt:"Semelle !",t0:1.3,t1:2.2}],
   caps:[[0,1.4,"Le défenseur te bloque le passage…"],[1.4,2.4,"…semelle sur le ballon, tu le tires vers toi en reculant…"],[2.4,4,"…demi-tour, et tu repars là où il y a de la place."]]},
 steps:["Pose la semelle sur le dessus du ballon.","Tire-le vers toi en reculant d'un pas.","Tourne-toi : ton corps se met entre l'adversaire et le ballon.","Repars, ou passe à un copain."],
 err:["Écraser le ballon : il faut juste le faire rouler.","Se retourner face à l'adversaire, ballon devant lui."],
 exo:"semelle",yt:["semelle demi tour football","drag back turn kids"]},
{id:"passer",cat:"gar",em:"🤝",title:"Deux contre toi ? Passe !",
 tip:"La meilleure façon de garder le ballon, c'est parfois de le donner à un copain.",
 ok:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,44]]},{id:"a",t:"opp",lab:"",k:[[0,36,24],[1.6,44,36]]},{id:"b",t:"opp",lab:"",k:[[0,64,24],[1.6,56,36]]},{id:"C",t:"mate",lab:"C",k:[[0,84,56],[1.4,86,52]]}],
   ball:[[0,"me"],[1.4,"me"],[2.2,"C"],[4,"C"]],bubbles:[{a:"C",txt:"Libre !",t0:0.2,t1:1.4}],
   arrows:[{d:[[53,41],[88,49]],t0:1.4,t1:2.2,c:"ball"}],
   caps:[[0,1.4,"Deux adversaires foncent sur toi…"],[1.4,4,"…mais ton copain est seul : une passe, et ton équipe garde le ballon !"]]},
 ko:{view:"garden",dur:3.6,actors:[{id:"me",t:"me",k:[[0,50,44],[1.6,50,36]]},{id:"a",t:"opp",lab:"",k:[[0,36,24],[1.6,46,32]]},{id:"b",t:"opp",lab:"",k:[[0,64,24],[1.6,55,32],[2.6,62,20]]},{id:"C",t:"mate",lab:"C",k:[[0,84,56]]}],
   ball:[[0,"me"],[1.6,"me"],[2,"b"],[3.6,"b"]],
   caps:[[0,3.6,"Tu veux dribbler les deux… et tu perds le ballon."]]},
 steps:["Un adversaire sur toi : tu peux protéger ou dribbler.","Deux adversaires : lève la tête et cherche le copain libre.","Passe simple, à l'intérieur du pied.","Puis bouge pour te montrer de nouveau."],
 err:["Vouloir dribbler toute l'équipe.","Garder le ballon trop longtemps."],
 exo:"copainpasses",yt:["jeu simple passe football enfant","when to pass football kids"]},

/* ---------- Prendre ---------- */
{id:"debout",cat:"pre",em:"🧍",title:"Rester debout",
 tip:"Celui qui se jette au sol a perdu. Reste debout, patient, face à lui.",
 ok:{view:"garden",dur:4.6,actors:[{id:"A",t:"opp",lab:"",k:[[0,50,8],[1.8,50,28],[2.4,57,32],[2.9,58,36]]},{id:"me",t:"me",k:[[0,50,48],[1.8,50,44],[2.4,55,44],[2.9,58,46],[4.6,56,60]]}],
   ball:[[0,"A"],[2.9,"A"],[3.2,59,42],[3.5,"me"],[4.6,"me"]],
   bubbles:[{a:"me",txt:"Patient…",t0:0.5,t1:2.4},{a:"me",txt:"À moi !",t0:3.5,t1:4.6}],
   caps:[[0,2.9,"Il arrive : tu recules doucement, face à lui, sur la pointe des pieds."],[2.9,4.6,"Sa touche est trop longue : tu prends le ballon, toujours debout."]]},
 ko:{view:"garden",dur:3.6,actors:[{id:"me",t:"me",k:[[0,50,48],[1.2,50,34]]},{id:"A",t:"opp",lab:"",k:[[0,50,8],[1.2,50,24],[1.7,60,30],[3,62,58]]}],
   ball:[[0,"A"],[3.6,"A"]],bubbles:[{a:"me",txt:"Je plonge…",t0:1,t1:1.8},{a:"A",txt:"Ciao !",t0:2,t1:3.4}],
   caps:[[0,3.6,"Tu te jettes : il pousse le ballon à côté, et toi tu es par terre."]]},
 steps:["Avance vite vers l'attaquant, puis RALENTIS à 2 pas de lui.","Petits pas, genoux pliés, sur la pointe des pieds.","Regarde le ballon, pas ses pieds ni ses épaules (ses feintes !).","Tu ne te jettes que si tu es sûr de toucher le ballon."],
 err:["Plonger les pieds en avant.","Arriver à fond sur lui : il n'a qu'à te passer."],
 exo:"porte",yt:["défendre en 1 contre 1 enfant","1v1 defending tips kids"]},
{id:"biais",cat:"pre",em:"↘️",title:"De biais, vers la touche",
 tip:"Mets-toi un peu de côté : tu lui laisses UN seul chemin, celui de la ligne de touche.",
 ok:{view:"garden",dur:4.6,lines:[[[94,-6],[94,76]]],marks:[{x:97,y:66,txt:"touche",c:"info",t0:0,t1:99}],
   actors:[{id:"A",t:"opp",lab:"",k:[[0,50,10],[1.6,62,24],[2.8,80,36],[3.4,86,42]]},{id:"me",t:"me",k:[[0,44,44],[1.6,56,40],[2.8,74,42],[3.4,82,46],[4.6,82,46]]}],
   ball:[[0,"A"],[3.4,"A"],[3.9,92,46],[4.4,97,50]],
   bubbles:[{a:"me",txt:"Par là, pas au milieu !",t0:0.3,t1:2.2}],
   caps:[[0,2.8,"Tu te places de biais, côté milieu : il ne peut aller que vers la ligne."],[2.8,4.6,"Coincé contre la touche : le ballon sort. Ballon pour nous !"]]},
 steps:["Ne te mets pas pile en face : décale-toi un peu côté milieu.","Un pied devant, un pied derrière, de biais.","Il ne peut partir que vers la touche : accompagne-le en pas chassés.","Près de la ligne, il n'a plus de place : prends le ballon."],
 err:["Le laisser repiquer vers le milieu et le but.","Croiser les pieds : tu perds l'équilibre."],
 exo:"porte",yt:["orienter l'attaquant vers la touche","jockeying defending show outside"]},
{id:"moment",cat:"pre",em:"⏱️",title:"Le bon moment",
 tip:"Attends sa touche trop longue ou son mauvais contrôle : c'est LÀ que tu attaques le ballon.",
 ok:{view:"garden",dur:4,actors:[{id:"A",t:"opp",lab:"",k:[[0,50,8],[2,50,30]]},{id:"me",t:"me",k:[[0,50,52],[1.2,50,50],[1.9,50,42],[3.2,40,58]]}],
   ball:[[0,"A"],[1.2,"A"],[1.8,51,38],[2.1,"me"],[4,"me"]],bubbles:[{a:"me",txt:"MAINTENANT !",t0:1.3,t1:2.3}],
   caps:[[0,1.2,"Tu attends, bien placé…"],[1.2,4,"…il pousse le ballon trop loin : tu fonces sur LE BALLON. Gagné !"]]},
 steps:["Regarde le ballon, et seulement le ballon.","Quand il est collé à son pied : attends.","Quand il s'éloigne de son pied (touche longue, contrôle raté) : fonce !","Va sur le ballon avec le pied le plus proche, puis protège-le."],
 err:["Attaquer quand le ballon est collé à son pied.","Hésiter quand le ballon est libre."],
 exo:"chat",yt:["quand tacler football enfant","when to tackle football kids"]},
{id:"intercept",cat:"pre",em:"✂️",title:"L'interception",
 tip:"Le plus facile pour prendre le ballon : le voler pendant la passe, avant qu'il arrive.",
 ok:{view:"garden",dur:4,actors:[{id:"O1",t:"opp",lab:"",k:[[0,20,22]]},{id:"O2",t:"opp",lab:"",k:[[0,82,44]]},{id:"me",t:"me",k:[[0,58,50],[1,58,48],[1.6,54,34],[3,50,14]]}],
   ball:[[0,"O1"],[1,"O1"],[1.6,"me"],[4,"me"]],bubbles:[{a:"me",txt:"Je lis la passe",t0:0.2,t1:1.4}],
   caps:[[0,1,"Tu regardes les yeux et le pied de celui qui a le ballon : il va passer à droite."],[1,4,"Tu te glisses sur le chemin du ballon : interception, et c'est toi qui attaques !"]]},
 steps:["Regarde le joueur qui a le ballon : où regarde-t-il ?","Place-toi entre lui et son copain, un peu en retrait.","Quand il arme, démarre vers le chemin du ballon.","Contrôle et repars tout de suite vers l'avant."],
 err:["Coller ton adversaire : la passe passe derrière toi.","Courir après le ballon au lieu d'aller où il va."],
 exo:"chat",yt:["interception football enfant","how to intercept passes football"]},
{id:"pressing",cat:"pre",em:"🐝",title:"Le pressing à deux",
 tip:"Un ferme la porte, l'autre vole le ballon. À deux, c'est beaucoup plus facile !",
 ok:{view:"garden",dur:4,actors:[{id:"O",t:"opp",lab:"",k:[[0,50,24],[1.4,52,22],[2.2,56,22]]},{id:"me",t:"me",k:[[0,50,54],[1.6,48,32]]},{id:"C",t:"mate",lab:"C",k:[[0,84,36],[2.2,62,24],[3.6,66,10]]}],
   ball:[[0,"O"],[2.2,"O"],[2.6,"C"],[4,"C"]],bubbles:[{a:"me",txt:"Je ferme !",t0:0.4,t1:1.8},{a:"C",txt:"À moi !",t0:2.4,t1:3.6}],
   caps:[[0,1.6,"Tu fonces sur lui et tu lui fermes le chemin du milieu…"],[1.6,4,"…il part sur le côté, droit sur ton copain qui prend le ballon."]]},
 steps:["Le joueur le plus proche fonce et ferme un côté.","Le deuxième arrive de l'autre côté.","Ne plongez pas tous les deux en même temps !","Parle : « Je prends ! », « Je couvre ! »."],
 err:["Y aller à deux de face : il passe entre vous.","Ne rien dire au copain."],
 exo:"chat",yt:["pressing à deux football enfant","pressing in pairs football"]},
{id:"cinq",cat:"pre",em:"5️⃣",title:"Les 5 secondes après la perte",
 tip:"Tu perds le ballon ? Ne râle pas : reprends-le TOUT DE SUITE, c'est le meilleur moment.",
 ok:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,52],[1,50,38],[1.6,52,38],[2.6,60,44],[3.8,58,30]]},{id:"O",t:"opp",lab:"",k:[[0,50,28],[1.4,52,32],[2.4,60,40]]}],
   ball:[[0,"me"],[1,"me"],[1.3,"O"],[2.4,"O"],[2.8,"me"],[4,"me"]],
   bubbles:[{a:"me",txt:"Perdu…",t0:1.2,t1:1.7},{a:"me",txt:"Je le reprends !",t0:1.7,t1:3}],
   marks:[{x:22,y:12,txt:"5 s",c:"good",t0:1.3,t1:3.2}],
   caps:[[0,1.3,"Tu perds le ballon…"],[1.3,4,"…tu sprintes sur lui tout de suite : il n'a pas encore levé la tête. Récupéré !"]]},
 steps:["Tu perds le ballon : réagis dans la seconde.","Sprinte sur celui qui l'a pris.","Il n'a pas encore eu le temps de regarder : il va faire une erreur.","Si tu ne le reprends pas en 5 secondes, replace-toi."],
 err:["Râler, lever les bras, s'arrêter.","Attendre que les autres défendent."],
 exo:"chat",yt:["réaction à la perte du ballon football","counter press kids football"]},
{id:"epaule",cat:"pre",em:"💪",title:"Épaule contre épaule",
 tip:"Épaule contre épaule en courant : c'est autorisé. Les mains et le maillot : faute !",
 ok:{view:"garden",dur:4,actors:[{id:"A",t:"opp",lab:"",k:[[0,56,64],[2,57,36],[3,62,26]]},{id:"me",t:"me",k:[[0,46,62],[2,51,36],[2.6,52,28],[4,52,8]]}],
   ball:[[0,"A"],[2,"A"],[2.5,"me"],[4,"me"]],bubbles:[{a:"me",txt:"Épaule !",t0:1.2,t1:2.4}],
   marks:[{x:22,y:14,txt:"✋ = faute",c:"bad",t0:2.6,t1:99}],
   caps:[[0,2,"Tu cours à côté de lui, ton épaule contre la sienne…"],[2,4,"…tu passes devant et tu prends le ballon. Sans les mains !"]]},
 steps:["Cours à côté de lui, du côté du ballon si tu peux.","Épaule contre épaule, bras le long du corps.","Mets ton corps devant le sien pour arriver sur le ballon.","Jamais de main dans le dos, jamais tirer le maillot."],
 err:["Pousser avec les mains.","Tirer le maillot : coup franc pour eux."],
 exo:"copainduel",yt:["charge épaule contre épaule règle","shoulder to shoulder challenge football"]},
];
// identifiant unique (deux fiches s'appellent « epaule »)
FICHES.forEach(f=>f.key=f.cat+"-"+f.id);
const ofCat=c=>FICHES.filter(f=>f.cat===c);

/* ---------- Quiz « Garder ou prendre ? » ---------- */
const QUIZ=[
 {q:"Un adversaire arrive dans ton dos. Où mets-tu le ballon ?",a:["Sous le pied le plus loin de lui","Entre lui et moi","Loin devant moi"],ok:0,x:"Le ballon caché derrière ton corps : il doit te faire le tour.",st:"CON"},
 {q:"Pour protéger le ballon, tu te tiens…",a:["Droit comme un piquet","Genoux pliés, bas comme un sumo","Sur un pied"],ok:1,x:"Bas et solide, on ne peut pas te pousser.",st:"CON"},
 {q:"Avec tes bras, quand tu protèges le ballon…",a:["Je tiens son maillot","Je les écarte un peu pour le sentir, sans pousser","Je les croise"],ok:1,x:"Tu le sens arriver, sans faire faute.",st:"CON"},
 {q:"Avant de recevoir une passe, tu…",a:["Jettes un coup d'œil derrière toi","Regardes seulement le ballon","Fermes les yeux"],ok:0,x:"Tu sais où est l'adversaire, et tu contrôles de l'autre côté.",st:"CON"},
 {q:"Deux adversaires foncent sur toi. Le mieux ?",a:["Dribbler les deux","Passer à un copain libre","Me laisser tomber"],ok:1,x:"La passe, c'est aussi garder le ballon… pour l'équipe !",st:"PAS"},
 {q:"Pour dribbler un défenseur, tu…",a:["Fuis sur le côté","Vas droit sur lui pour le figer, puis changes de direction","T'arrêtes devant lui"],ok:1,x:"Un défenseur figé est un défenseur facile à passer.",st:"DRI"},
 {q:"Le secret n°1 des bons dribbleurs ?",a:["Le changement de rythme : doucement puis TRÈS vite","Faire 10 passements de jambes","Courir à fond tout le temps"],ok:0,x:"C'est l'accélération qui fait la différence.",st:"DRI"},
 {q:"Où ose-t-on dribbler ?",a:["Devant, près du but adverse","Devant notre but","Partout, tout le temps"],ok:0,x:"Devant notre but, une perte de balle = un but pour eux.",st:"DRI"},
 {q:"Tu viens de passer le défenseur. Tu…",a:["Te retournes pour le regarder","Accélères tout de suite vers le but","T'arrêtes"],ok:1,x:"Le dribble est fini quand tu es loin devant lui.",st:"DRI"},
 {q:"Quand tu conduis le ballon, tu regardes…",a:["Seulement le ballon","Le ballon ET le jeu, entre deux touches","Le ciel"],ok:1,x:"Touche, regarde, touche : tu vois les défenseurs et les copains.",st:"DRI"},
 {q:"Pendant un dribble, le ballon doit rester…",a:["À moins d'un pas de toi","À 5 mètres devant","Dans tes mains"],ok:0,x:"Petites touches : le ballon reste à toi.",st:"DRI"},
 {q:"Un attaquant fonce sur toi avec le ballon. Tu…",a:["Te jettes les pieds en avant","Restes debout, patient, face à lui","Lui tournes le dos"],ok:1,x:"Debout, tu peux toujours réagir à ses feintes.",st:"DEF"},
 {q:"Pour défendre, tu te places…",a:["Pile en face, pieds collés","Un peu de biais, pour le pousser vers la touche","Derrière lui"],ok:1,x:"De biais, tu lui laisses un seul chemin : la ligne de touche.",st:"DEF"},
 {q:"Le meilleur moment pour prendre le ballon ?",a:["Quand il est collé à son pied","Quand il le pousse trop loin","Jamais"],ok:1,x:"Ballon loin de son pied = ballon pour toi !",st:"DEF"},
 {q:"Pour intercepter une passe, tu…",a:["Cours derrière le ballon","Te places sur le chemin de la passe et anticipes","Attends qu'il arrive à son copain"],ok:1,x:"Lis la passe avant qu'elle parte.",st:"DEF"},
 {q:"Tu viens de perdre le ballon. Tu…",a:["Râles","Essaies de le reprendre tout de suite","Marches"],ok:1,x:"Les 5 premières secondes, c'est le meilleur moment pour le reprendre.",st:"DEF"},
 {q:"Qu'est-ce qui est autorisé ?",a:["Épaule contre épaule","Tirer le maillot","Pousser avec les mains"],ok:0,x:"Épaule contre épaule, en jouant le ballon : c'est permis.",st:"DEF"},
 {q:"Pressing à deux : comment faire ?",a:["L'un ferme le passage, l'autre prend le ballon","Les deux plongent en même temps","Personne ne bouge"],ok:0,x:"À deux, chacun son travail : fermer et voler.",st:"DEF"},
 {q:"Quand a-t-on le droit de tacler ?",a:["Quand on est sûr de toucher le ballon, en dernier recours","À chaque fois","Par derrière"],ok:0,x:"Le tacle, c'est le dernier recours. Debout, c'est mieux !",st:"DEF"},
];

/* ---------- Mon parcours dribble : 5 niveaux, 4 défis chacun ---------- */
const NIVEAUX=[
 {n:1,em:"🐣",title:"Le ballon est mon copain",conseil:"Tous les jours 5 minutes, même dans le salon avec un ballon en mousse : c'est comme ça que les pros ont commencé.",
  defis:[
   {id:"tictac",t:"Tic-tac semelle : 30 touches du dessus du ballon, pied droit puis pied gauche, sans le perdre.",exo:"touches"},
   {id:"intint",t:"Intérieur-intérieur : 40 touches en 30 secondes, le ballon passe d'un pied à l'autre.",exo:"touches"},
   {id:"tour",t:"Faire le tour du ballon avec la semelle (le ballon tourne sous ton pied), dans les 2 sens.",exo:"semelle"},
   {id:"conduite",t:"Conduire 20 pas avec une touche à chaque pas : pied droit, puis pied gauche.",exo:"slalom"}]},
 {n:2,em:"🐜",title:"Les petites touches",conseil:"Plus le défenseur est près, plus les touches sont petites. Loin de tout le monde, tu peux aller plus vite.",
  defis:[
   {id:"slalom20",t:"Slalom 5 plots, aller-retour, sans toucher un plot, en moins de 20 secondes (papa chronomètre).",exo:"slalom",st:["DRI","VIT"]},
   {id:"slalomg",t:"Le même slalom avec le pied GAUCHE seulement, sans toucher de plot.",exo:"slalom"},
   {id:"tete5",t:"Tête levée : pendant la conduite, papa lève des doigts. 5 bonnes réponses sur un aller.",exo:"tete"},
   {id:"carre2",t:"Carré magique : 2 tours en changeant de surface à chaque plot (intérieur, extérieur, semelle).",exo:"carre"}]},
 {n:3,em:"🪄",title:"Mes premiers gestes",conseil:"Un geste s'apprend lentement, sans défenseur. Quand il est facile, tu accélères. Puis tu essaies contre papa.",
  defis:[
   {id:"pass10",t:"10 passements de jambes d'affilée devant un plot, sans perdre le ballon.",geste:"passement"},
   {id:"crochets",t:"5 crochets intérieurs et 5 crochets extérieurs réussis de chaque côté.",geste:"crochet-int"},
   {id:"roul5",t:"5 roulettes réussies en marchant.",geste:"roulette"},
   {id:"feinte10",t:"10 feintes de corps + accélération jusqu'à la porte de plots.",exo:"feinte",st:["DRI","VIT"]}]},
 {n:4,em:"⚡",title:"Le dribble rapide",conseil:"Un geste lent ne passe personne. C'est l'accélération juste après qui fait gagner le duel.",
  defis:[
   {id:"slalom15",t:"Slalom 5 plots aller-retour en moins de 15 secondes.",exo:"slalom",st:["DRI","VIT"]},
   {id:"rythme6",t:"Lent – vite ! : 6 changements de rythme au signal de papa, sans perdre le ballon.",exo:"rythme",st:["DRI","VIT"]},
   {id:"geste4",t:"Ton geste préféré + sprint jusqu'à la porte en moins de 4 secondes, 5 fois.",exo:"feinte",st:["DRI","VIT"]},
   {id:"gauche",t:"Les deux pieds : réussis chaque geste du niveau 3 aussi avec le pied gauche.",geste:"crochet-ext"}]},
 {n:5,em:"👑",title:"Le dribbleur en match",conseil:"En match, tente ! Un dribble raté devant n'est pas grave. Le coach préfère un joueur qui ose.",
  defis:[
   {id:"papa3",t:"1 contre 1 contre papa qui défend en marchant : passe-le 3 fois sur 5.",exo:"papa1c1",st:["DRI","VIT"]},
   {id:"papacourt",t:"Contre papa qui a le droit de courir : passe-le 2 fois sur 5.",exo:"papa1c1",st:["DRI","VIT"]},
   {id:"roi20",t:"Le roi du carré : garde le ballon 20 secondes contre papa, 3 fois.",exo:"roicarre",st:["DRI","CON"]},
   {id:"match",t:"En plateau : réussis un dribble et raconte-le à papa !",st:["DRI","DRI"]}]},
];
const okList=()=>ds.get("dribble-ok")||[];
const lvlDone=lv=>lv.defis.filter(d=>okList().includes(d.id)).length;
const lvlOpen=i=>i===0||lvlDone(NIVEAUX[i-1])>=3;
const kingDone=()=>NIVEAUX.every(lv=>lvlDone(lv)>=3);

/* ---------- Badges ---------- */
const faits=()=>ds.get("duels-faits")||[];
function badges(){
  const f=faits(),out=[];
  for(const c in CATS) out.push({k:c,em:CATS[c].badge,name:CATS[c].badgeName,on:ofCat(c).every(x=>f.includes(x.key)),why:`Essaie les ${ofCat(c).length} fiches « ${CATS[c].tab} »`});
  out.push({k:"quiz",em:"⚔️",name:"Duelliste d'or",on:!!ds.get("duels-or"),why:"8 sur 8 au quiz"});
  out.push({k:"roi",em:"👑",name:"Roi du dribble",on:kingDone(),why:"Réussis les 5 niveaux du parcours"});
  return out;
}
// Un badge gagné = +4 sur la carte, une seule fois
function checkBadges(){
  if(!window.Carte)return;
  for(const b of badges()) if(b.on&&!logHas("badge-duel-"+b.k)){
    const st=b.k==="pre"?["DEF","DEF"]:b.k==="gar"?["CON","CON"]:["DRI","DRI"];
    Carte.toast(`${b.em} Badge « ${b.name} » gagné !`);window.Son&&Son.fanfare();
    Carte.gain("badge-duel-"+b.k,st,b.name);
  }
}
const footIcons=()=>badges().filter(b=>b.on).map(b=>b.em).join("");

/* ---------- Écrans ---------- */
const legend=`<div class="legend"><span><i style="background:var(--me)"></i>Toi</span><span><i style="background:var(--team)"></i>Ton copain</span><span><i style="background:var(--opp)"></i>Adversaire</span></div>`;
const exoLink=f=>{
  if(f.geste){const g=window.Plus&&Plus.GESTES.find(x=>x.id===f.geste);return g?`<a href="#geste-${g.id}">${g.em} ${g.title}</a>`:""}
  const d=window.Jardin&&Jardin.DRILLS.find(x=>x.id===f.exo);return d?`<a href="#exo-${d.id}">🏡 ${d.title}</a>`:""};

function renderHome(root){
  const c=CATS[ds.get("duels-cat")]?ds.get("duels-cat"):"dri",f=faits(),B=badges(),best=ds.get("duels-best");
  root.innerHTML=`<a class="back" href="#coach">‹ Coach</a>
    <div class="pos-tabs" role="tablist" aria-label="Choisis">${Object.keys(CATS).map(k=>`<button type="button" role="tab" data-c="${k}" aria-selected="${k===c}">${CATS[k].em} ${CATS[k].tab}</button>`).join("")}</div>
    <div class="coach-hero"><div class="avatar" aria-hidden="true">${CATS[c].em}</div>
      <div><p class="hi">${CATS[c].hi}</p><p>${CATS[c].txt}</p></div></div>
    <div class="badges" aria-label="Mes badges duels">${B.map(b=>`<div class="badge ${b.on?"on":""}" title="${b.name} : ${b.why}">${b.em}</div>`).join("")}</div>
    <p class="badges-txt">${B.filter(b=>b.on).length} badge${B.filter(b=>b.on).length>1?"s":""} sur ${B.length}. Touche « J'ai essayé » au bas de chaque fiche pour la cocher.</p>
    <div class="lessons">${ofCat(c).map((x,i)=>`<a class="lesson-card" href="#duel-${x.key}"><div class="n" aria-hidden="true">${x.em}</div>
      <div><strong>${i+1}. ${x.title}</strong><span>${x.ko?"Bien / à éviter · ":""}fait monter : ${CATS[c].st.map(ST).join(", ")}</span></div>
      <div class="st">${f.includes(x.key)?"✅":"›"}</div></a>`).join("")}</div>
    ${c==="dri"?`<a class="lesson-card warm" href="#gestes"><div class="n" aria-hidden="true">🧰</div><div><strong>Ma boîte à gestes</strong><span>Passement, crochets, roulette, râteau… vus de dessus</span></div><div class="st">›</div></a>
    <a class="lesson-card warm" href="#dribble"><div class="n" aria-hidden="true">🏅</div><div><strong>Mon parcours dribble</strong><span>${NIVEAUX.reduce((a,l)=>a+lvlDone(l),0)} défis réussis sur 20 · 5 niveaux</span></div><div class="st">${kingDone()?"👑":"›"}</div></a>`:""}
    <a class="lesson-card" href="#duels-quiz"><div class="n" aria-hidden="true">⚔️</div>
      <div><strong>Quiz : garder ou prendre ?</strong><span>${best!=null?"Ton record : "+best+"/8":"8 questions · deviens Duelliste d'or"}</span></div><div class="st">${ds.get("duels-or")?"⚔️":"›"}</div></a>`;
  root.querySelector(".pos-tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;ds.set("duels-cat",b.dataset.c);renderHome(root)});
}

function renderFiche(root,key){
  const f=FICHES.find(x=>x.key===key);if(!f){location.hash="#duels";return}
  ds.set("duels-cat",f.cat);
  const L=ofCat(f.cat),i=L.indexOf(f),nx=L[i+1],C=CATS[f.cat];
  root.innerHTML=`<a class="back" href="#duels">‹ ${C.em} ${C.tab}</a>
    <div class="lesson-head"><div class="eyebrow">${C.tab} · fiche ${i+1} sur ${L.length} · fait monter : ${C.st.map(ST).join(", ")}</div><h2>${f.em} ${f.title}</h2><p>💡 ${f.tip}</p></div>${legend}`;
  const add=(h,cls,anim)=>{const s=document.createElement("section");s.className="step";s.innerHTML=`<h3 class="${cls}">${h}</h3>`;s.appendChild(Coach.mountPlayer(anim));root.appendChild(s)};
  add("✅ Comme ça","vs-ok",f.ok);
  if(f.ko) add("❌ À éviter","vs-ko",f.ko);
  const box=document.createElement("section");box.className="box";
  const done=faits().includes(f.key),ex=exoLink(f);
  box.innerHTML=`<h3>Comment faire</h3><ol>${f.steps.map(s=>`<li>${s}</li>`).join("")}</ol>
    <h3>⚠️ Les erreurs à éviter</h3><ul>${f.err.map(s=>`<li>${s}</li>`).join("")}</ul>
    ${ex?`<h3>🏡 Pour t'entraîner</h3><p style="margin:0">${ex}</p>`:""}
    <button class="btn finish" type="button">${done?"✓ Je l'ai encore essayé":"✓ Je l'ai essayé au jardin"}</button>
    <div class="fb-done" aria-live="polite"></div>
    <h3>▶️ Pour voir en vidéo</h3><p style="margin:0;color:var(--muted);font-size:.9rem">Touche une recherche pour ouvrir les vidéos sur YouTube :</p>
    <div class="yt">${f.yt.map(y=>`<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(y)}" target="_blank" rel="noopener">▶ ${y}</a>`).join("")}</div>
    ${nx?`<a class="btn" style="text-align:center;text-decoration:none" href="#duel-${nx.key}">Fiche suivante ›</a>`:`<a class="btn" style="text-align:center;text-decoration:none" href="#duels-quiz">Faire le quiz ⚔️</a>`}`;
  root.appendChild(box);
  box.querySelector(".finish").onclick=e=>{
    const b=e.currentTarget;b.disabled=true;b.textContent="✓ Bravo !";
    const F=faits();if(!F.includes(f.key)){F.push(f.key);ds.set("duels-faits",F)}
    const ups=window.Carte?Carte.gain("duel-"+f.key,C.st,f.title):"";
    box.querySelector(".fb-done").innerHTML=`<div class="win"><div class="big-badge">${f.em}</div><b>Bien joué !</b>${ups?ups+" sur ta carte.":""}${L.every(x=>faits().includes(x.key))?`<br>Toutes les fiches « ${C.tab} » sont faites !`:""}</div>`;
    setTimeout(checkBadges,400);
  };
}

function renderQuiz(root){
  const NB=8,best=ds.get("duels-best"),mix=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
  const qs=mix(QUIZ).slice(0,NB).map(q=>{const o=mix(q.a.map((_,k)=>k));return {...q,a:o.map(k=>q.a[k]),ok:o.indexOf(q.ok)}});
  let i=0,score=0;
  root.innerHTML=`<a class="back" href="#duels">‹ Dribble & duels</a>
    <div class="lesson-head"><div class="eyebrow">${NB} questions au hasard parmi ${QUIZ.length}${best!=null?` · ton record : ${best}/${NB}`:""}</div><h2>⚔️ Garder ou prendre ?</h2>
      <p>Dribble, protection, défense : ${NB} sur ${NB} = « Duelliste d'or » !</p></div><section class="box" id="dq"></section>`;
  const box=root.querySelector("#dq");
  const show=()=>{
    if(i>=NB){
      const nb=best==null||score>best;if(nb)ds.set("duels-best",score);
      const or=score===NB;if(or){ds.set("duels-or",true);window.Son&&Son.bravo()}
      box.innerHTML=`<div class="win"><div class="big-badge">${or?"⚔️":score>=6?"👏":"💪"}</div><b>${score} sur ${NB}</b>${or?"Parfait : tu es Duelliste d'or !":score>=6?"Très bien ! Encore un essai pour le sans-faute ?":"Relis les fiches et rejoue !"}${nb&&best!=null?"<br>Nouveau record !":""}</div>
        <button class="btn" type="button" id="dq-again">↺ Rejouer</button>`;
      box.querySelector("#dq-again").onclick=()=>renderQuiz(root);
      setTimeout(checkBadges,400);return}
    const q=qs[i];
    box.innerHTML=`<p class="eyebrow-q">Question ${i+1} sur ${NB} · score ${score}</p>
      <div class="q"><p>${q.q}</p>${q.a.map((a,k)=>`<button type="button" data-k="${k}">${a}</button>`).join("")}<div class="fb" aria-live="polite"></div></div>`;
    const d=box.querySelector(".q");
    d.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled||!b.dataset.k)return;
      const k=+b.dataset.k,all=d.querySelectorAll("button[data-k]");all.forEach(x=>x.disabled=true);
      let pts="";
      if(k===q.ok){b.classList.add("ok");score++;window.Son&&Son.bip();pts=window.Carte?Carte.bonne(q.st):""}else{b.classList.add("ko");all[q.ok].classList.add("ok")}
      d.querySelector(".fb").innerHTML=(k===q.ok?"✅ ":"❌ ")+q.x;
      if(pts)d.querySelector(".fb").insertAdjacentHTML("afterend",`<div class="qpts-line">${pts}</div>`);
      const nx=document.createElement("button");nx.className="btn";nx.type="button";nx.textContent=i+1<NB?"Question suivante ›":"Voir mon score";
      nx.style.alignSelf="flex-start";nx.onclick=()=>{i++;show()};d.appendChild(nx)});
  };
  show();
}

function renderParcours(root){
  const ok=okList();
  root.innerHTML=`<a class="back" href="#jardin">‹ Jardin</a>
    <div class="lesson-head"><div class="eyebrow">5 niveaux · ${NIVEAUX.reduce((a,l)=>a+lvlDone(l),0)} défis réussis sur 20</div><h2>🏅 Mon parcours dribble</h2>
      <p>Réussis 3 défis d'un niveau pour ouvrir le suivant. Chaque défi réussi fait monter ton Dribble. Au bout : 👑 Roi du dribble !</p></div>
    <a class="lesson-card" href="#duels"><div class="n" aria-hidden="true">🪄</div><div><strong>Les secrets du dribble</strong><span>Fiches animées : ballon collé, tête levée, changement de rythme…</span></div><div class="st">›</div></a>
    <div class="lvls" style="display:flex;flex-direction:column;gap:14px">${NIVEAUX.map((lv,li)=>{const open=lvlOpen(li),n=lvlDone(lv);
      return `<section class="box lvl ${open?"":"locked"}"><h3>${lv.em} Niveau ${lv.n} : ${lv.title} <small>${n}/4</small></h3>
      ${open?`<p class="lvl-tip">🧢 ${lv.conseil}</p>${lv.defis.map(d=>{const y=ok.includes(d.id),ex=exoLink(d);
        return `<div class="dch ${y?"ok":""}"><div><span>${y?"✅ ":""}${d.t}</span>${ex?`<small>Exercice : ${ex}</small>`:""}</div>
          <button type="button" class="btn ${y?"ghost":""}" data-id="${d.id}">${y?"Annuler":"Réussi ✓"}</button></div>`}).join("")}`
      :`<p class="lvl-tip">🔒 Réussis 3 défis du niveau ${lv.n-1} pour l'ouvrir.</p>`}</section>`}).join("")}</div>
    ${kingDone()?`<div class="win"><div class="big-badge">👑</div><b>Roi du dribble !</b>Tu as réussi tout le parcours. Maintenant : ose en match !</div>`:""}`;
  // un seul gestionnaire, rattaché à la liste des niveaux (recréée à chaque affichage)
  root.querySelector(".lvls").addEventListener("click",e=>{const b=e.target.closest("button[data-id]");if(!b)return;
    const id=b.dataset.id,L=okList(),j=L.indexOf(id);
    if(j>=0){L.splice(j,1);ds.set("dribble-ok",L)}
    else{L.push(id);ds.set("dribble-ok",L);
      const d=NIVEAUX.flatMap(l=>l.defis).find(x=>x.id===id),lv=NIVEAUX.find(l=>l.defis.includes(d));
      window.Son&&Son.bip();
      // les points ne sont donnés qu'une fois par défi (même si on annule puis revalide)
      if(window.Carte&&!logHas("dribble-"+id))Carte.gain("dribble-"+id,d.st||["DRI"],"Parcours dribble");
      if(lvlDone(lv)===3&&NIVEAUX[lv.n]){Carte.toast(`🔓 Niveau ${lv.n+1} débloqué : ${NIVEAUX[lv.n].title} !`);window.Son&&Son.fanfare()}
      setTimeout(checkBadges,400)}
    const y=window.scrollY;renderParcours(root);window.scrollTo(0,y)});
}

window.Duels={renderHome,renderFiche,renderQuiz,renderParcours,footIcons,FICHES,NIVEAUX,QUIZ,badges,lvlDone};
})();
