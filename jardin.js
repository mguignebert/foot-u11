/* Onglets « Jardin » (exercices avec plots) et « Ma carte » (carte de joueur).
   Vue jardin : x 0 → 100, y 0 (fond du jardin / mur) → 70 (départ). */

const STATS={VIT:"Vitesse",DRI:"Dribble",PAS:"Passe",TIR:"Tir",CON:"Contrôle",DEF:"Défense"};
const BADGE_STAT={1:"DEF",2:"PAS",3:"VIT",4:"CON",5:"DRI",6:"TIR",7:"DEF",8:"PAS",9:"PAS",10:"TIR",11:"CON",12:"DEF",13:"PAS",
  14:"TIR",15:"VIT",16:"TIR",17:"CON",18:"TIR",19:"DEF",20:"PAS",21:"PAS",22:"CON",23:"PAS",24:"PAS",25:"DEF"};
const WHO={seul:"🙋 Tout seul",mur:"🧱 Contre un mur",papa:"👨 Avec papa ou maman",copain:"🧒 Avec un copain"};
const whoOf=d=>d.who||(d.anim.wall?"mur":"seul");

// Slalom : le joueur zigzague entre les plots, contourne le dernier et revient
function slalomAnim(){
  const ys=[56,46,36,26,16], k=[[0,50,66]];
  ys.forEach((y,i)=>k.push([0.9+i*0.75,i%2?58:42,y]));
  k.push([4.9,50,6],[5.6,70,10],[7.4,70,62],[8.2,50,66]);
  return {view:"garden",dur:8.2,cones:ys.map(y=>[50,y]),
    actors:[{id:"me",t:"me",k}],ball:[[0,"me"]],
    arrows:[{d:k.map(p=>[p[1],p[2]]),t0:0,t1:8.2,c:"me"}],
    caps:[[0,4.9,"Petites touches, le ballon reste collé au pied entre les plots."],[4.9,8.2,"Tu contournes le dernier plot et tu reviens en accélérant !"]]};
}

const DRILLS=[
{id:"slalom",title:"Le slalom",cones:5,min:5,stats:["DRI","CON"],
 setup:"5 plots en ligne droite, espacés de 2 grands pas.",
 steps:["Slalom entre les plots en petites touches, pied droit.","Au dernier plot, contourne-le et reviens en ligne droite en accélérant.","Au 2e passage, pied gauche seulement.","Au 3e : pied droit ET pied gauche, une touche chacun.","Fais 6 passages. Repos 30 secondes entre chaque."],
 anim:slalomAnim()},
{id:"navettes",title:"Les navettes",cones:4,min:5,stats:["VIT","DEF"],
 setup:"4 plots en ligne : le départ, puis un plot à 5, 10 et 15 grands pas.",
 steps:["Sprinte jusqu'au 1er plot, touche-le avec la main, reviens au départ.","Puis le 2e plot et retour, puis le 3e et retour.","Sans ballon : c'est pour devenir rapide !","3 séries. Repos 1 minute entre chaque série."],
 anim:{view:"garden",dur:7,cones:[[50,64],[50,50],[50,34],[50,18]],
   actors:[{id:"me",t:"me",k:[[0,50,68],[1,50,53],[1.9,50,67],[3.1,50,37],[4.2,50,67],[5.7,50,21],[7,50,67]]}],
   caps:[[0,1.9,"Plot n°1 et retour…"],[1.9,4.2,"…plot n°2 et retour…"],[4.2,7,"…et le plus loin ! Tu touches chaque plot avec la main."]]}},
{id:"carre",title:"Le carré magique",cones:4,min:6,stats:["DRI","CON"],
 setup:"4 plots en carré, 6 grands pas de côté.",
 steps:["Conduis le ballon autour du carré.","À chaque plot, change de surface : intérieur du pied, puis extérieur, puis semelle.","Change de sens toutes les 2 tours.","Le défi : faire le tour le plus vite possible sans toucher un plot."],
 anim:{view:"garden",dur:6,cones:[[28,18],[72,18],[72,56],[28,56]],
   actors:[{id:"me",t:"me",k:[[0,24,60],[1.5,76,60],[3,76,14],[4.5,24,14],[6,24,60]]}],ball:[[0,"me"]],
   bubbles:[{a:"me",txt:"Intérieur",t0:1.2,t1:2.2},{a:"me",txt:"Extérieur",t0:2.8,t1:3.8},{a:"me",txt:"Semelle",t0:4.3,t1:5.3}],
   caps:[[0,6,"Tu tournes autour du carré. À chaque plot, une nouvelle surface du pied !"]]}},
{id:"feinte",title:"Feinte et porte",cones:3,min:6,stats:["DRI","VIT"],
 setup:"1 plot au milieu = le défenseur. 2 plots plus loin, à 2 pas l'un de l'autre = la porte (mets-la un peu à droite).",
 steps:["Conduis le ballon vers le plot « défenseur ».","Juste avant lui, fais une feinte de corps vers la gauche.","Pousse le ballon à droite et ACCÉLÈRE pour passer la porte.","10 fois. Puis 10 fois dans l'autre sens (porte à gauche)."],
 anim:{view:"garden",dur:5,cones:[[50,34,"r"],[62,14],[74,14]],
   actors:[{id:"me",t:"me",k:[[0,50,66],[1.8,50,42],[2.3,45,40],[2.7,50,40],[3.4,64,28],[4.4,68,6]]}],
   ball:[[0,"me"],[2.7,"me"],[3.1,62,30],[3.4,"me"],[5,"me"]],
   bubbles:[{a:"me",txt:"Feinte !",t0:1.9,t1:2.7}],
   caps:[[0,1.8,"Tu arrives sur le plot « défenseur »…"],[1.8,2.8,"…feinte à gauche…"],[2.8,5,"…ballon à droite et accélération à travers la porte !"]]}},
{id:"couloir",title:"Le couloir de l'ailier",cones:6,min:7,stats:["VIT","PAS"],
 setup:"4 plots en ligne le long d'une haie ou d'un mur = la ligne de touche. 2 plots au fond, à gauche = le but de ton attaquant.",
 steps:["Pars du bas, conduis le ballon VITE le long des plots, sans t'éloigner de la « touche ».","Arrivé en haut, lève la tête.","Fais un centre (ou une passe forte) entre les 2 plots du fond.","8 fois. Compte combien de centres passent entre les plots."],
 record:"Centres réussis sur 8",
 anim:{view:"garden",dur:5,cones:[[96,60],[96,45],[96,30],[96,15],[30,8],[44,8]],
   actors:[{id:"me",t:"me",k:[[0,88,66],[3,88,12]]}],
   ball:[[0,"me"],[3,"me"],[4,37,6,"air"]],
   arrows:[{d:[[88,66],[88,12]],t0:0,t1:3,c:"me"},{d:[[88,12],[37,6]],t0:3,t1:4,c:"ball"}],
   caps:[[0,3,"Tu files le long de la touche, ballon au pied."],[3,5,"Tête levée, et tu centres entre les plots !"]]}},
{id:"frappe",title:"Frappe dans la porte",cones:2,min:6,stats:["TIR"],
 setup:"2 plots à 3 grands pas l'un de l'autre = le but (ou un vrai petit but). Toi, à 8 grands pas.",
 steps:["Pied d'appui à côté du ballon, la pointe tendue vers le bas.","Frappe avec les LACETS, le corps un peu penché en avant.","10 frappes du pied droit, puis 5 du pied gauche.","Note combien tu en mets entre les plots !"],
 record:"Buts sur 10 frappes",
 anim:{view:"garden",dur:4,cones:[[40,8],[60,8]],
   actors:[{id:"me",t:"me",k:[[0,60,64],[1.6,52,46]]}],
   ball:[[0,50,44],[1.6,50,44],[2.2,47,5]],
   arrows:[{d:[[50,44],[47,5]],t0:1.6,t1:2.2,c:"ball"}],
   bubbles:[{a:"me",txt:"Lacets !",t0:1.3,t1:2.4}],
   caps:[[0,1.6,"Petite course d'élan, en biais…"],[1.6,4,"…et frappe avec les lacets, entre les plots !"]]}},
{id:"passe",title:"Passe précise au mur",cones:2,min:5,stats:["PAS","CON"],
 setup:"Face à un mur. 2 plots à 1 grand pas l'un de l'autre, à mi-chemin = la porte.",
 steps:["Passe avec l'intérieur du pied pour que le ballon passe entre les plots.","Contrôle le retour, et recommence.","Pied droit, puis pied gauche.","Compte ta meilleure série de passes réussies d'affilée."],
 record:"Passes d'affilée",
 anim:{view:"garden",wall:true,dur:4.8,cones:[[46,30],[54,30]],
   actors:[{id:"me",t:"me",k:[[0,50,58]]}],
   ball:[[0,"me"],[0.4,"me"],[1.2,50,1],[2,"me"],[2.6,"me"],[3.4,50,1],[4.2,"me"]],
   caps:[[0,4.8,"Intérieur du pied : le ballon passe entre les plots, tape le mur et revient."]]}},
{id:"orient",title:"Contrôle orienté au mur",cones:2,min:6,stats:["CON","PAS"],
 setup:"Face à un mur, à 4 grands pas. 1 plot à ta droite et 1 à ta gauche, à 3 pas.",
 steps:["Passe contre le mur.","Quand le ballon revient, contrôle-le EN LE POUSSANT vers le plot de droite.","Va jusqu'au plot, reviens au centre, recommence.","10 fois à droite, 10 fois à gauche. Regarde le plot avant de recevoir !"],
 anim:{view:"garden",wall:true,dur:5,cones:[[22,42],[78,42]],
   actors:[{id:"me",t:"me",k:[[0,50,44],[1.9,50,44],[3,74,48],[4.2,50,44]]}],
   ball:[[0,"me"],[0.3,"me"],[1,50,1],[1.8,"me"],[2.2,64,44],[3,"me"],[5,"me"]],
   caps:[[0,1.8,"Passe au mur…"],[1.8,5,"…et ta 1re touche envoie le ballon vers le plot. Tu files !"]]}},
{id:"t",title:"Le T du défenseur",cones:4,min:5,stats:["DEF","VIT"],
 setup:"4 plots en forme de T : 1 en bas, 1 au milieu à 6 pas, et 1 de chaque côté du milieu à 3 pas.",
 steps:["Sprinte du bas jusqu'au plot du milieu.","Pas chassés (sans croiser les pieds) jusqu'au plot de gauche, puis jusqu'à celui de droite.","Retour au milieu en pas chassés, puis recule jusqu'en bas.","6 fois. Reste bien sur la pointe des pieds, comme un défenseur."],
 anim:{view:"garden",dur:6,cones:[[50,62],[50,32],[26,32],[74,32]],
   actors:[{id:"me",t:"me",k:[[0,50,66],[1.2,50,36],[2.2,28,36],[3.8,72,36],[4.7,50,36],[6,50,66]]}],
   bubbles:[{a:"me",txt:"Pas chassés",t0:1.4,t1:4.6},{a:"me",txt:"Je recule",t0:4.8,t1:6}],
   caps:[[0,1.2,"Sprint jusqu'au milieu…"],[1.2,4.7,"…pas chassés à gauche, puis à droite…"],[4.7,6,"…et tu recules face au jeu."]]}},
{id:"jongles",title:"Les jongles",cones:0,min:5,stats:["CON"],
 setup:"Juste un ballon !",
 steps:["Laisse rebondir le ballon une fois, puis tape-le avec le pied, pas trop fort.","Le ballon ne doit pas tourner : tape-le bien au milieu, cheville bloquée.","Essaie : pied, rebond, pied, rebond… puis sans rebond.","Note ton record !"],
 record:"Record de jongles",
 anim:(()=>{const b=[[0,51.5,34]];for(let i=1;i<=8;i++)b.push([i*0.5,51.5,34,"air"]);
   return {view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,40]]}],ball:b,
   caps:[[0,4,"Pied, pied, pied… cheville bloquée, petit coup au milieu du ballon."]]}})()},
{id:"unedeux",title:"Le une-deux avec le mur",cones:3,min:6,stats:["PAS","VIT"],
 setup:"Face à un mur, à 5 grands pas. 1 plot rouge devant toi = le défenseur. 2 plots plus loin sur le côté = la porte.",
 steps:["Passe contre le mur, en biais, à côté du plot rouge.","Cours VITE de l'autre côté du plot rouge.","Le mur te rend le ballon : contrôle-le en courant et passe la porte.","10 fois par la droite, 10 fois par la gauche."],
 anim:{view:"garden",wall:true,dur:4.4,cones:[[50,30,"r"],[72,14],[84,14]],
   actors:[{id:"me",t:"me",k:[[0,40,56],[0.6,40,56],[2.1,70,24],[3.3,78,8]]}],
   ball:[[0,"me"],[0.6,"me"],[1.3,56,1],[2.1,"me"],[4.4,"me"]],
   arrows:[{d:[[40,56],[70,24],[78,8]],t0:0.6,t1:3.3,c:"me"}],
   bubbles:[{a:"me",txt:"Une-deux !",t0:0.4,t1:1.6}],
   caps:[[0,1.3,"Passe au mur, à côté du plot rouge…"],[1.3,2.1,"…sprint de l'autre côté…"],[2.1,4.4,"…le mur te rend le ballon : tu passes la porte !"]]}},
{id:"papa1c1",who:"papa",title:"Le 1 contre 1 contre papa",cones:4,min:6,stats:["DRI","VIT"],
 setup:"2 plots au fond = la porte de papa. 2 plots derrière toi = ta porte. 10 grands pas entre les deux.",
 steps:["Tu attaques : marque en passant la porte de papa, ballon au pied.","Papa défend en marchant : il n'a pas le droit de courir !","Utilise ta feinte et accélère.","Premier à 5 buts. Ensuite c'est papa qui attaque, et toi qui défends."],
 record:"Buts marqués contre papa",
 anim:{view:"garden",dur:4.6,cones:[[40,6],[60,6],[40,66],[60,66]],
   actors:[{id:"me",t:"me",k:[[0,50,62],[1.6,50,42],[2,57,40],[2.4,52,40],[3.4,40,22],[4.4,47,4]]},
     {id:"P",t:"opp",lab:"P",k:[[0,50,22],[1.6,50,32],[2.1,56,33],[3,51,30]]}],
   ball:[[0,"me"],[4.4,"me"]],
   bubbles:[{a:"me",txt:"Feinte !",t0:1.7,t1:2.4},{a:"P",txt:"Raté !",t0:3,t1:4.2}],
   caps:[[0,1.6,"Tu attaques papa, ballon au pied…"],[1.6,2.4,"…feinte à droite : papa y croit…"],[2.4,4.6,"…tu pars à gauche et tu passes sa porte. BUT !"]]}},
{id:"lance",who:"papa",title:"Papa lance, je contrôle",cones:0,min:5,stats:["CON"],
 setup:"Papa (ou maman) à 5 grands pas, le ballon dans les mains.",
 steps:["Papa lance le ballon à la main et annonce : « Pied ! », « Cuisse ! » ou « Poitrine ! ».","Amortis : la partie du corps recule un peu quand le ballon arrive, comme un coussin.","Le ballon doit retomber juste devant toi. Rends-le à papa au pied.","10 lancers : compte tes contrôles réussis."],
 record:"Contrôles réussis sur 10",
 anim:{view:"garden",dur:5.2,
   actors:[{id:"P",t:"mate",lab:"P",k:[[0,50,14]]},{id:"me",t:"me",k:[[0,50,52]]}],
   ball:[[0,"P"],[0.4,"P"],[1.3,"me","air"],[2,"me"],[2.6,"P"],[3,"P"],[3.9,"me","air"],[4.6,"me"],[5.2,"P"]],
   bubbles:[{a:"P",txt:"Cuisse !",t0:0.1,t1:1.2},{a:"P",txt:"Poitrine !",t0:2.7,t1:3.8}],
   caps:[[0,2,"Papa lance et annonce la partie du corps. Tu amortis comme un coussin…"],[2,5.2,"…le ballon tombe devant toi, et tu le rends au pied."]]}},
{id:"gardien",who:"papa",title:"Tirs contre papa gardien",cones:2,min:6,stats:["TIR"],
 setup:"2 plots à 4 grands pas l'un de l'autre = le but, papa au milieu. Toi, à 8 grands pas.",
 steps:["Regarde où est papa AVANT de frapper.","Vise un coin, loin de lui, au ras du sol.","5 tirs du pied droit, 5 du pied gauche.","Compte tes buts !"],
 record:"Buts contre papa sur 10",
 anim:{view:"garden",dur:4,cones:[[34,6],[66,6]],
   actors:[{id:"P",t:"opp",lab:"P",k:[[0,50,9],[1.7,50,9],[2.1,45,9]]},{id:"me",t:"me",k:[[0,48,62],[1.5,51,42]]}],
   ball:[[0,53,38],[1.5,53,38],[2.1,62,4]],
   arrows:[{d:[[53,38],[62,4]],t0:1.5,t1:2.1,c:"ball"}],
   bubbles:[{a:"me",txt:"Dans le coin !",t0:0.6,t1:1.8}],
   marks:[{x:62,y:14,txt:"⚽",c:"good",t0:2.2,t1:99}],
   caps:[[0,1.5,"Tu regardes où est papa…"],[1.5,4,"…et tu frappes dans le coin, loin de lui. BUT !"]]}},
{id:"copainpasses",who:"copain",title:"Les passes en mouvement",cones:4,min:6,stats:["PAS","CON"],
 setup:"2 rangées de plots face à face, à 6 grands pas : chacun son couloir.",
 steps:["Vous avancez ensemble, chacun dans son couloir, en vous faisant des passes.","Passe DEVANT ton copain, là où il va, pas dans ses pieds.","Contrôle en avançant, et repasse.","6 allers-retours. Le défi : ne jamais arrêter le ballon."],
 anim:{view:"garden",dur:4.8,cones:[[26,66],[26,6],[74,66],[74,6]],
   actors:[{id:"me",t:"me",k:[[0,32,62],[4.6,32,10]]},{id:"C",t:"mate",lab:"C",k:[[0,68,62],[4.6,68,10]]}],
   ball:[[0,"me"],[0.6,"me"],[1.4,"C"],[2,"C"],[2.8,"me"],[3.4,"me"],[4.2,"C"],[4.8,"C"]],
   caps:[[0,4.8,"Vous avancez ensemble : chaque passe arrive devant le copain, là où il court."]]}},
{id:"copainduel",who:"copain",title:"Le duel du copain",cones:4,min:8,stats:["DRI","DEF"],
 setup:"Un petit terrain de 10 pas sur 6, avec une porte de 2 plots à chaque bout.",
 steps:["1 contre 1 : marque en passant la porte du copain, ballon au pied.","Tu perds le ballon ? Défends tout de suite !","Matchs de 2 minutes, puis 1 minute de repos.","Note combien de matchs tu gagnes !"],
 record:"Matchs gagnés",
 anim:{view:"garden",dur:4,cones:[[44,4],[56,4],[44,66],[56,66]],
   actors:[{id:"me",t:"me",k:[[0,50,56],[1.2,50,40],[1.6,58,36],[2.8,51,14],[3.4,50,4]]},
     {id:"C",t:"opp",lab:"C",k:[[0,50,24],[1.2,50,32],[1.6,46,33],[2.4,52,26]]}],
   ball:[[0,"me"],[3.4,"me"]],
   caps:[[0,1.6,"Tu attaques ton copain…"],[1.6,4,"…tu le passes en accélérant et tu marques dans sa porte !"]]}},
/* Dribble & duels (fiches de duels.js) */
{id:"touches",title:"Les touches de balle",cones:0,min:5,stats:["DRI","CON"],
 setup:"Juste un ballon, sur une surface plate (herbe rase, terrasse).",
 steps:["Tic-tac : touche le dessus du ballon avec la semelle, pied droit, pied gauche, sans le faire rouler. 30 secondes.","Intérieur-intérieur : le ballon passe d'un pied à l'autre, sur place. 30 secondes, compte tes touches.","Semelle qui roule : fais rouler le ballon sous ta semelle de gauche à droite, puis d'avant en arrière.","Recommence 3 fois. Essaie de faire tout ça en regardant devant toi !"],
 record:"Touches intérieur-intérieur en 30 s",
 anim:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,40]]}],
   ball:[[0,46,34],[0.4,54,34],[0.8,46,34],[1.2,54,34],[1.6,46,34],[2,54,34],[2.4,46,34],[2.8,54,34],[3.2,46,34],[3.6,54,34],[4,46,34]],
   caps:[[0,4,"Intérieur droit, intérieur gauche : le ballon fait des petits allers-retours entre tes pieds."]]}},
{id:"semelle",title:"Semelle express",cones:2,min:5,stats:["DRI","CON"],
 setup:"2 plots à 6 grands pas l'un de l'autre.",
 steps:["Conduis le ballon jusqu'au plot d'en face.","Juste avant le plot : semelle sur le ballon, tire-le vers toi et fais demi-tour.","Reviens au départ, et refais pareil.","Compte combien d'allers-retours tu fais en 1 minute. Pied droit, puis pied gauche !"],
 record:"Allers-retours en 1 minute",
 anim:{view:"garden",dur:4.4,cones:[[50,62],[50,16]],
   actors:[{id:"me",t:"me",k:[[0,50,60],[1.6,50,24],[2.1,50,28],[2.4,48,30],[4.2,48,58]]}],
   ball:[[0,"me"],[1.6,"me"],[2,51,22],[2.4,"me"],[4.4,"me"]],
   bubbles:[{a:"me",txt:"Semelle !",t0:1.5,t1:2.3}],
   caps:[[0,1.6,"Tu conduis jusqu'au plot…"],[1.6,4.4,"…semelle, demi-tour, et tu repars !"]]}},
{id:"rythme",title:"Lent – vite !",cones:5,min:5,stats:["DRI","VIT"],
 setup:"3 plots en ligne espacés de 2 pas (la zone lente), puis 2 plots à 8 pas plus loin (l'arrivée).",
 steps:["Dans la zone lente : petites touches, en marchant, tête levée.","Au dernier plot : une touche un peu plus longue et SPRINT jusqu'à l'arrivée.","Reprends le ballon en petites touches à l'arrivée.","8 fois. Avec papa : il siffle ou crie « Vite ! » quand tu dois accélérer."],
 anim:{view:"garden",dur:4.6,cones:[[40,62],[40,52],[40,42],[34,10],[66,10]],
   actors:[{id:"me",t:"me",k:[[0,50,66],[2.6,50,40],[3.8,50,14],[4.6,50,8]]}],
   ball:[[0,"me"],[4.6,"me"]],
   bubbles:[{a:"me",txt:"Doucement…",t0:0.3,t1:2.4},{a:"me",txt:"VITE !",t0:2.6,t1:3.8}],
   caps:[[0,2.6,"Zone lente : tu marches, ballon collé."],[2.6,4.6,"Au dernier plot : TU ACCÉLÈRES jusqu'à l'arrivée !"]]}},
{id:"tete",who:"papa",title:"Tête levée",cones:5,min:5,stats:["DRI","CON"],
 setup:"5 plots en slalom. Papa se met au bout, face à toi.",
 steps:["Fais le slalom en petites touches.","Pendant ce temps, papa lève 1, 2, 3, 4 ou 5 doigts.","Tu dois crier le bon nombre… sans perdre le ballon !","Compte tes bonnes réponses sur un aller-retour."],
 record:"Bonnes réponses sur un aller-retour",
 anim:{view:"garden",dur:5,cones:[[50,58],[50,48],[50,38],[50,28],[50,18]],
   actors:[{id:"P",t:"mate",lab:"P",k:[[0,50,4]]},{id:"me",t:"me",k:[[0,50,66],[0.9,42,58],[1.7,58,48],[2.5,42,38],[3.3,58,28],[4.1,42,18]]}],
   ball:[[0,"me"],[5,"me"]],
   bubbles:[{a:"P",txt:"✋ Combien ?",t0:0.6,t1:2},{a:"me",txt:"Cinq !",t0:2,t1:3.2}],
   caps:[[0,5,"Tu dribbles entre les plots ET tu regardes papa : tes yeux ne sont pas collés au ballon."]]}},
{id:"roicarre",who:"papa",title:"Le roi du carré",cones:4,min:5,stats:["DRI","CON"],
 setup:"4 plots en carré, 5 grands pas de côté. Toi et papa dedans, tu as le ballon.",
 steps:["Garde le ballon dans le carré pendant 20 secondes : papa essaie de te le prendre.","Utilise ton corps : toujours entre papa et le ballon, genoux pliés, bras écartés.","Semelle et demi-tour quand papa arrive d'un côté.","5 manches. Ensuite, papa marche, puis il a le droit de courir !"],
 record:"Manches gagnées sur 5",
 anim:{view:"garden",dur:4.6,cones:[[30,14],[70,14],[70,56],[30,56]],
   actors:[{id:"me",t:"me",k:[[0,50,36],[1.5,50,36],[2.2,53,36],[3.4,47,36]]},{id:"P",t:"opp",lab:"P",k:[[0,50,54],[1.5,50,45],[2.2,42,43],[3.4,58,43]]}],
   ball:[[0,50,28],[1.5,50,28],[2.2,46,29],[3.4,54,29],[4.6,54,29]],
   bubbles:[{a:"P",txt:"Je le veux !",t0:0.4,t1:1.6},{a:"me",txt:"20 secondes !",t0:3.4,t1:4.6}],
   caps:[[0,4.6,"Papa tourne autour de toi : tu tournes aussi, et le ballon reste derrière ton corps."]]}},
{id:"porte",who:"papa",title:"La porte du défenseur",cones:4,min:6,stats:["DEF","VIT"],
 setup:"2 plots = ta porte (derrière toi). 2 plots à 10 grands pas = le départ de papa.",
 steps:["Papa attaque avec le ballon, en marchant vite. Il veut passer ta porte.","Avance vers lui, puis ralentis à 2 pas : debout, de biais, sur la pointe des pieds.","Pousse-le vers le côté, loin de la porte.","Il pousse le ballon trop loin ? Prends-le ! 10 attaques, compte tes ballons gagnés."],
 record:"Ballons gagnés sur 10",
 anim:{view:"garden",dur:4.6,cones:[[42,66],[58,66],[42,6],[58,6]],
   actors:[{id:"P",t:"opp",lab:"P",k:[[0,50,10],[1.6,54,28],[2.8,70,40],[3.3,74,44]]},{id:"me",t:"me",k:[[0,50,58],[1.2,50,44],[1.6,52,44],[2.8,66,46],[3.3,72,48],[4.6,62,58]]}],
   ball:[[0,"P"],[3,"P"],[3.3,76,46],[3.6,"me"],[4.6,"me"]],
   bubbles:[{a:"me",txt:"De biais…",t0:1.2,t1:2.6},{a:"me",txt:"À moi !",t0:3.6,t1:4.6}],
   caps:[[0,2.8,"Tu ralentis, de biais : papa est obligé d'aller sur le côté…"],[2.8,4.6,"…sa touche est trop longue : tu prends le ballon !"]]}},
{id:"chat",who:"papa",title:"Le chat et la souris",cones:4,min:5,stats:["DEF","VIT"],
 setup:"Un carré de 4 plots, 8 grands pas de côté. Papa a le ballon, toi tu es le chat.",
 steps:["Papa conduit le ballon dans le carré, en marchant.","Au signal (« Go ! »), tu as 5 secondes pour toucher le ballon. Papa compte à voix haute.","Gagné en moins de 5 secondes : 1 point. Sinon, point pour papa.","Inverse les rôles : tu es la souris, garde le ballon 5 secondes !"],
 record:"Ballons pris en moins de 5 s (sur 10)",
 anim:{view:"garden",dur:4.4,cones:[[22,10],[78,10],[78,62],[22,62]],
   actors:[{id:"P",t:"opp",lab:"P",k:[[0,40,30],[1.4,50,24],[2.4,60,30],[3,62,34]]},{id:"me",t:"me",k:[[0,60,56],[1.4,58,42],[2.4,62,38],[3.4,58,40]]}],
   ball:[[0,"P"],[2.4,"P"],[2.8,"me"],[4.4,"me"]],
   marks:[{x:30,y:52,txt:"5 s",c:"good",t0:0.2,t1:2.8}],
   bubbles:[{a:"me",txt:"Go !",t0:0.1,t1:1},{a:"me",txt:"Attrapé !",t0:2.8,t1:4.2}],
   caps:[[0,4.4,"Tu sprintes sur papa dès le « Go ! » et tu prends le ballon avant la fin des 5 secondes."]]}},
/* ---------- 🏠 À la maison : chambre ou couloir, le soir (nuit, froid). Ballon en mousse, peu de bruit. ---------- */
{id:"m-jongles",maison:true,title:"Jongles en douceur",cones:0,min:5,stats:["CON"],
 setup:"Un ballon en mousse (ou un petit ballon un peu dégonflé). Au milieu de la chambre, rien de fragile autour.",
 steps:["Niveau 1 : lâche le ballon des mains, une touche du pied (les lacets), et rattrape-le.","Niveau 2 : deux touches avant de rattraper. Puis trois !","Niveau 3 : pied droit, pied gauche, pied droit… chacun son tour.","Bonus : une touche de cuisse, puis une du pied.","Compte ton meilleur score : chaque soir, essaie de le battre."],
 record:"Jongles sans que le ballon touche le sol",
 yt:["apprendre à jongler football enfant","jongles football débutant exercice"],
 anim:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,44]]}],
   ball:[[0,50,36],[0.5,50,22,"air"],[1,50,36],[1.5,50,22,"air"],[2,50,36],[2.5,50,22,"air"],[3,50,36],[3.5,50,22,"air"],[4,50,36]],
   bubbles:[{a:"me",txt:"1… 2… 3…",t0:0.3,t1:3.8}],
   caps:[[0,4,"Petites touches avec les lacets, le ballon ne monte pas plus haut que ta tête."]]}},
{id:"m-pieds",maison:true,title:"Les pieds de feu",cones:0,min:5,stats:["VIT"],
 setup:"Pose 5 chaussettes par terre en ligne, à un pied d'écart (ou des bandes de scotch) : c'est ton échelle. Sans ballon.",
 steps:["Les 2 pieds dans chaque case, le plus vite possible, sur la pointe des pieds.","Retour : de côté, en pas chassés, un pied après l'autre dans chaque case.","Sur place : touche le dessus du ballon (ou un coussin) avec la pointe, pied droit, pied gauche, 20 secondes.","3 tours. Vite… mais sans bruit : tu marches sur des œufs (les voisins dorment) !"],
 record:"Touches de pointe en 20 s",
 yt:["exercice échelle de rythme football enfant","appuis rapides football U11"],
 anim:{view:"garden",dur:4,cones:[[50,60],[50,50],[50,40],[50,30],[50,20]],
   actors:[{id:"me",t:"me",k:[[0,50,68],[0.6,50,55],[1.2,50,45],[1.8,50,35],[2.4,50,25],[3,50,12],[4,50,12]]}],
   bubbles:[{a:"me",txt:"Pointe des pieds !",t0:0.2,t1:2.8}],
   caps:[[0,4,"Petits pas très rapides dans chaque case de l'échelle, sans faire de bruit."]]}},
{id:"m-slalom",maison:true,title:"Le slalom du couloir",cones:5,min:5,stats:["DRI","CON"],
 setup:"Dans le couloir : 5 bouteilles en plastique (ou des chaussons), à un grand pas l'une de l'autre. Ballon en mousse.",
 steps:["Slalom entre les bouteilles en toutes petites touches, intérieur et extérieur du pied droit.","Au bout : semelle sur le ballon, demi-tour, et tu reviens en slalom.","2e fois : pied gauche seulement.","3e fois : tête levée, tu regardes le bout du couloir et pas tes pieds.","Compte tes allers-retours en 1 minute sans faire tomber de bouteille."],
 record:"Allers-retours en 1 minute",
 yt:["slalom ballon petit espace exercice enfant","conduite de balle intérieur extérieur exercice"],
 anim:{view:"garden",dur:6,cones:[[50,58],[50,48],[50,38],[50,28],[50,18]],
   actors:[{id:"me",t:"me",k:[[0,50,68],[0.6,44,58],[1.2,56,48],[1.8,44,38],[2.4,56,28],[3,44,18],[3.5,50,9],[4,56,18],[4.6,44,28],[5.2,56,40],[6,50,66]]}],
   ball:[[0,"me"],[6,"me"]],
   bubbles:[{a:"me",txt:"Semelle !",t0:3.2,t1:4}],
   caps:[[0,3.5,"Petites touches entre les bouteilles…"],[3.5,6,"…semelle, demi-tour, et tu reviens en slalom."]]}},
{id:"m-mur",maison:true,title:"Passe et contrôle au mur",cones:0,min:5,stats:["PAS","CON"],
 setup:"Face au mur du couloir (ou le bas d'une porte fermée), à 2 grands pas. Ballon en mousse obligatoire !",
 steps:["Passe douce avec l'intérieur du pied droit. Le ballon revient : arrête-le avec la semelle.","Puis contrôle orienté : avec l'intérieur, pousse le ballon un peu sur le côté et repasse tout de suite.","Pareil avec le pied gauche.","Défi : passes en une touche, sans arrêter le ballon. Compte tes passes d'affilée."],
 record:"Passes d'affilée sans rater",
 yt:["passe contre un mur exercice football enfant","contrôle orienté exercice seul"],
 anim:{view:"garden",wall:true,dur:4.4,actors:[{id:"me",t:"me",k:[[0,50,34],[2.2,56,34],[4.4,50,34]]}],
   ball:[[0,50,28],[0.6,50,1],[1.2,50,28],[1.6,55,29],[2.2,56,28],[2.8,54,1],[3.4,56,28],[4.4,50,28]],
   bubbles:[{a:"me",txt:"Douce…",t0:0,t1:0.8},{a:"me",txt:"Orienté !",t0:1.3,t1:2.2}],
   caps:[[0,4.4,"Passe douce, contrôle orienté sur le côté, et tu repasses. Le ballon ne doit pas taper fort."]]}},
{id:"m-bowling",maison:true,title:"Le bowling du footballeur",cones:3,min:5,stats:["PAS","TIR"],
 setup:"Au bout du couloir : 3 bouteilles en plastique vides, côte à côte (les quilles). Toi à 4 grands pas, ballon en mousse.",
 steps:["Pied d'appui à côté du ballon, et passe avec l'INTÉRIEUR du pied, ballon au sol.","Vise les bouteilles : chaque bouteille tombée = 1 point.","10 passes du pied droit, puis 5 du pied gauche.","Plus fort : un contrôle d'abord, puis la passe, sans t'arrêter."],
 record:"Bouteilles tombées en 10 passes",
 yt:["passe intérieur du pied technique enfant","précision passe football exercice"],
 anim:{view:"garden",dur:3.6,cones:[[44,8],[50,8],[56,8]],
   actors:[{id:"me",t:"me",k:[[0,52,66],[1.2,52,52]]}],
   ball:[[0,50,50],[1.2,50,50],[2.2,50,9]],
   arrows:[{d:[[50,50],[50,9]],t0:1.2,t1:2.2,c:"ball"}],
   bubbles:[{a:"me",txt:"Strike !",t0:2.3,t1:3.6}],
   caps:[[0,1.2,"Pied d'appui à côté du ballon…"],[1.2,3.6,"…passe avec l'intérieur, bien au sol, et les quilles tombent !"]]}},
{id:"m-gestes",maison:true,title:"Les gestes de pro",cones:0,min:6,stats:["DRI"],
 setup:"Devant un miroir ou la porte de l'armoire. Ballon en mousse, un petit carré de place suffit.",
 steps:["La roulette : semelle sur le ballon, tu le fais rouler sur le côté et tu tournes. 10 fois de chaque côté.","Le crochet intérieur : tu fais semblant d'aller à droite, et l'intérieur du pied ramène le ballon à gauche. 10 fois.","Le crochet extérieur : pareil, mais avec l'extérieur du pied. 10 fois.","Le passement de jambes : ton pied fait le tour du ballon SANS le toucher, puis tu pousses de l'autre côté. 10 fois.","Lentement d'abord. Quand c'est facile : plus vite, et regarde-toi dans le miroir."],
 yt:["passement de jambes tuto enfant","crochet intérieur extérieur football tuto","roulette football tuto débutant"],
 anim:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,40],[1,47,40],[2,53,40],[3,47,40],[4,50,40]]}],
   ball:[[0,50,33],[1,44,33],[2,56,33],[3,44,33],[4,50,33]],
   bubbles:[{a:"me",txt:"Crochet !",t0:0.6,t1:1.6},{a:"me",txt:"Passement !",t0:2.2,t1:3.4}],
   caps:[[0,4,"Un geste à la fois, 10 fois de chaque côté. Les feintes de l'ailier se travaillent tous les soirs."]]}},
{id:"m-gainage",maison:true,title:"Le gainage du footballeur",cones:0,min:5,stats:["DEF","TIR"],
 setup:"Sur le tapis de la chambre, sans ballon. Pas un bruit !",
 steps:["La planche : sur les avant-bras et la pointe des pieds, le corps tout droit comme une planche. 20 secondes.","La planche de côté : 15 secondes à droite, 15 secondes à gauche.","La chaise : dos contre le mur, genoux pliés comme si tu étais assis. 20 secondes.","Le flamant rose : debout sur un pied, les bras écartés, 20 secondes. Puis les yeux fermés ! Ça rend ton pied d'appui solide pour frapper.","2 tours. Un corps solide, c'est gagner les duels épaule contre épaule."],
 record:"Secondes de planche",
 yt:["gainage enfant football exercices","équilibre sur un pied exercice enfant sport"],
 anim:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,40]]}],
   bubbles:[{a:"me",txt:"Planche : 20 s",t0:0,t1:2},{a:"me",txt:"Flamant rose !",t0:2,t1:4}],
   caps:[[0,4,"Le gainage sans bruit : planche, planche de côté, la chaise contre le mur, et l'équilibre sur un pied."]]}},
{id:"m-lancer",maison:true,who:"papa",title:"Contrôle au lancer",cones:0,min:5,stats:["CON"],
 setup:"Papa assis au bout du couloir avec le ballon en mousse. Toi debout à 3 grands pas.",
 steps:["Papa lance le ballon à la main, doucement, vers tes pieds : arrête-le avec l'intérieur du pied et rends-le d'une passe.","Puis papa le lance plus haut : contrôle de la cuisse, puis du pied.","Avant le lancer, papa montre un côté du doigt : ton contrôle pousse le ballon de CE côté.","10 lancers. Compte tes contrôles où le ballon reste près de toi."],
 record:"Contrôles réussis sur 10",
 yt:["contrôle de balle cuisse enfant football","contrôle orienté exercice enfant"],
 anim:{view:"garden",dur:4,actors:[{id:"P",t:"mate",lab:"P",k:[[0,50,8]]},{id:"me",t:"me",k:[[0,50,48],[2.2,56,46],[4,56,46]]}],
   ball:[[0,"P"],[0.3,"P"],[1.3,50,42,"air"],[1.6,50,42],[2.2,56,40],[3.2,50,10],[4,"P"]],
   bubbles:[{a:"P",txt:"👉 À droite !",t0:0,t1:1.2},{a:"me",txt:"Contrôlé !",t0:1.8,t1:3}],
   caps:[[0,4,"Papa lance, tu contrôles du côté qu'il a montré, et tu lui rends le ballon."]]}},
{id:"m-protege",maison:true,who:"papa",title:"Protège ton ballon",cones:0,min:5,stats:["DRI","DEF"],
 setup:"Dans la chambre (sur le tapis), papa À GENOUX. Toi debout avec le ballon en mousse.",
 steps:["Tu dois garder le ballon 10 secondes : papa, à genoux, essaie de le toucher.","Ton corps entre papa et le ballon, genoux pliés, un bras écarté pour sentir où il est.","Semelle pour tirer le ballon et tourner quand papa arrive d'un côté.","5 manches, puis on inverse : toi à genoux, papa protège !"],
 record:"Manches gagnées sur 5",
 yt:["protection de balle football exercice enfant","protéger le ballon dos au défenseur"],
 anim:{view:"garden",dur:4.6,actors:[{id:"me",t:"me",k:[[0,50,36],[1.5,50,36],[2.2,53,36],[3.4,47,36]]},{id:"P",t:"opp",lab:"P",k:[[0,50,50],[1.5,50,44],[2.2,43,42],[3.4,57,42]]}],
   ball:[[0,50,29],[1.5,50,29],[2.2,46,30],[3.4,54,30],[4.6,54,30]],
   bubbles:[{a:"P",txt:"Je l'ai presque !",t0:0.4,t1:1.6},{a:"me",txt:"10 secondes !",t0:3.4,t1:4.6}],
   caps:[[0,4.6,"Toujours ton corps entre papa et le ballon : il ne peut pas le toucher."]]}},
{id:"m-baudruche",maison:true,title:"Le ballon de baudruche",cones:0,min:5,stats:["CON"],
 setup:"Un ballon de baudruche gonflé. Dans la chambre : il ne casse rien et il ne fait aucun bruit !",
 steps:["Garde le ballon en l'air avec les pieds seulement : droit, gauche, droit…","Puis tout le corps sauf les mains : pied, genou, tête, épaule.","Défi : pied – genou – tête, toujours dans cet ordre.","Compte tes touches sans que le ballon touche le sol. Il descend lentement : tu as le temps de bien placer ton pied !"],
 record:"Touches sans que le ballon tombe",
 yt:["jongle ballon de baudruche enfant football","coordination enfant ballon baudruche"],
 anim:{view:"garden",dur:4,actors:[{id:"me",t:"me",k:[[0,50,44],[2,46,44],[4,50,44]]}],
   ball:[[0,50,36],[1,50,18,"air"],[2,46,36],[3,48,16,"air"],[4,50,36]],
   bubbles:[{a:"me",txt:"Pied !",t0:0,t1:1},{a:"me",txt:"Genou !",t0:1.8,t1:2.8},{a:"me",txt:"Tête !",t0:3,t1:4}],
   caps:[[0,4,"Le ballon de baudruche descend doucement : tu as le temps de choisir ta surface."]]}},
{id:"m-gauche",maison:true,title:"Le pied faible devient fort",cones:2,min:5,stats:["DRI","PAS"],
 setup:"Dans le couloir, ballon en mousse, 2 chaussons au bout. Règle d'or : uniquement ton MAUVAIS pied (le gauche si tu es droitier) !",
 steps:["Tic-tac semelle du pied gauche seulement : 20 fois.","Conduis le ballon jusqu'aux chaussons avec l'intérieur et l'extérieur du gauche, demi-tour semelle, retour.","10 passes au mur du gauche, contrôle du gauche.","Un ailier qui joue des deux pieds, le défenseur ne sait jamais de quel côté il va partir !"],
 record:"Passes du pied gauche réussies sur 10",
 yt:["travailler son mauvais pied football enfant","exercice pied faible football"],
 anim:{view:"garden",dur:4.4,cones:[[44,10],[56,10]],
   actors:[{id:"me",t:"me",k:[[0,50,64],[2,50,22],[2.4,50,22],[4.4,50,62]]}],
   ball:[[0,"me"],[4.4,"me"]],
   bubbles:[{a:"me",txt:"Que le gauche !",t0:0.2,t1:2}],
   caps:[[0,4.4,"Tout l'exercice avec ton mauvais pied : il va devenir fort lui aussi."]]}},
{id:"m-jacques",maison:true,who:"papa",title:"Jacques a dit… du footballeur",cones:0,min:5,stats:["DRI","CON"],
 setup:"Toi avec le ballon en mousse au milieu de la chambre. Papa donne les ordres.",
 steps:["Papa crie des gestes : « Jacques a dit : semelle ! », « Jacques a dit : roulette ! », « Jacques a dit : intérieur-intérieur ! »…","Tu fais le geste le plus vite possible, sans perdre le ballon.","Piège : si papa ne dit pas « Jacques a dit », tu ne bouges pas !","Une erreur = 1 point pour papa. Le premier à 5 a gagné. Ensuite, c'est toi qui donnes les ordres."],
 record:"Ordres réussis d'affilée",
 anim:{view:"garden",dur:4,actors:[{id:"P",t:"mate",lab:"P",k:[[0,50,8]]},{id:"me",t:"me",k:[[0,50,44],[1.4,46,44],[2.4,54,44],[4,50,44]]}],
   ball:[[0,50,37],[1.4,44,37],[2.4,56,37],[4,50,37]],
   bubbles:[{a:"P",txt:"Jacques a dit : roulette !",t0:0,t1:1.6},{a:"P",txt:"Semelle !",t0:2.4,t1:3.6},{a:"me",txt:"Pas bougé 😎",t0:2.8,t1:4}],
   caps:[[0,4,"Tu réagis vite… mais seulement quand papa dit « Jacques a dit » !"]]}},
{id:"m-gardien",maison:true,who:"papa",title:"Le gardien du couloir",cones:2,min:5,stats:["TIR","PAS"],
 setup:"Papa à genoux au bout du couloir entre 2 chaussons (le but, 1 grand pas de large). Toi à 4 grands pas avec le ballon en mousse.",
 steps:["Frappe à RAS DU SOL, avec l'intérieur du pied : on vise les coins, pas le gardien.","Regarde où est papa juste avant de frapper, et choisis le côté où il n'est pas.","Avant la frappe, une feinte de frappe… puis tu frappes de l'autre côté !","10 tirs du droit, 5 du gauche. Compte tes buts."],
 record:"Buts sur 10 tirs",
 yt:["frappe intérieur du pied placée enfant","tirer dans le coin football enfant"],
 anim:{view:"garden",dur:3.6,cones:[[40,6],[60,6]],
   actors:[{id:"P",t:"opp",lab:"G",k:[[0,50,9],[1.6,50,9],[2.1,44,9]]},{id:"me",t:"me",k:[[0,52,64],[1.4,52,48]]}],
   ball:[[0,50,46],[1.4,50,46],[2.2,58,6]],
   arrows:[{d:[[50,46],[58,6]],t0:1.4,t1:2.2,c:"ball"}],
   bubbles:[{a:"me",txt:"Dans le coin !",t0:2.2,t1:3.6}],
   caps:[[0,3.6,"Tu regardes le gardien, et tu frappes au sol dans le coin où il n'est pas."]]}},
{id:"m-miroir",maison:true,who:"papa",title:"Le jeu du miroir",cones:0,min:5,stats:["DEF","VIT"],
 setup:"Face à face avec papa dans le couloir, à 2 pas. Sans ballon. Un chausson de chaque côté = la largeur du couloir.",
 steps:["Papa se déplace à droite, à gauche, avance, recule. Toi tu es son miroir : tu restes toujours en face de lui.","Position du défenseur : genoux pliés, sur la pointe des pieds, pas chassés (les pieds ne se croisent pas).","20 secondes, puis repos. 5 fois.","Ensuite c'est toi le chef : papa doit te copier !"],
 anim:{view:"garden",dur:4,actors:[{id:"P",t:"opp",lab:"P",k:[[0,50,24],[1,36,24],[2,62,24],[3,44,24],[4,50,24]]},{id:"me",t:"me",k:[[0,50,44],[1.2,36,44],[2.2,62,44],[3.2,44,44],[4,50,44]]}],
   bubbles:[{a:"me",txt:"Pas chassés !",t0:0.4,t1:2.4}],
   caps:[[0,4,"Tu restes toujours en face de papa, genoux pliés : c'est comme ça qu'on défend sur un attaquant."]]}},
{id:"m-regarde",maison:true,who:"papa",title:"Regarde avant de recevoir",cones:0,min:5,stats:["CON","PAS"],
 setup:"Papa à 3 pas devant toi avec le ballon en mousse. Toi dos au mur du couloir.",
 steps:["Juste avant chaque passe, papa lève 1 ou 2 doigts SUR LE CÔTÉ (pas devant lui).","Tu tournes la tête pour regarder : 1 doigt = contrôle orienté à droite, 2 doigts = à gauche.","Après ton contrôle, rends-lui la passe.","10 passes. Les grands joueurs regardent TOUJOURS avant que le ballon arrive !"],
 record:"Bons contrôles sur 10",
 yt:["scanning football enfant regarder avant de recevoir","prise d'information football exercice"],
 anim:{view:"garden",wall:true,dur:4.4,actors:[{id:"P",t:"mate",lab:"P",k:[[0,50,46]]},{id:"me",t:"me",k:[[0,50,10],[2,58,10],[4.4,58,10]]}],
   ball:[[0,"P"],[0.9,"P"],[1.7,50,14],[2.1,58,14],[3,"P"],[4.4,"P"]],
   bubbles:[{a:"P",txt:"☝️ 1 !",t0:0,t1:1},{a:"me",txt:"Droite !",t0:1.2,t1:2.4}],
   caps:[[0,4.4,"Tu regardes les doigts de papa avant que le ballon arrive, et ton contrôle part du bon côté."]]}}
];

/* ---------- Données locales ---------- */
const js={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const getLog=()=>js.get("jardin-log")||[];
const isQuiz=e=>e.id==="quiz";
const getRec=()=>js.get("jardin-records")||{};
const getProfile=()=>Object.assign({prenom:"",numero:"7",pied:"Droit",club:""},js.get("carte-profil")||{});
const getPhoto=()=>{try{return localStorage.getItem("carte-photo")}catch{return null}};
const esc2=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function computeStats(){
  const s={};for(const k in STATS) s[k]=55;
  for(const e of getLog()){const d=DRILLS.find(x=>x.id===e.id),st=e.st||(d&&d.stats)||[];st.forEach(k=>{if(k in s)s[k]+=e.pts||PTS})}
  for(const n of Coach.won()) s[BADGE_STAT[n]]+=4;
  for(const k in s) s[k]=Math.min(99,s[k]);
  const ovr=Math.round(Object.values(s).reduce((a,b)=>a+b,0)/6);
  return {s,ovr};
}
/* Gagner des points : chaque entraînement terminé ajoute PTS aux notes concernées (max 3 fois par jour pour le même) */
const PTS=2, MAXJOUR=3;
function gain(id,stats,label){
  const today=new Date().toISOString().slice(0,10),log=getLog();
  if(log.filter(e=>e.id===id&&e.date===today).length>=MAXJOUR){toast(`Déjà ${MAXJOUR} fois aujourd'hui pour « ${label} » : les points reviennent demain 😉`);return ""}
  const before=computeStats();
  log.push({id,date:today,st:stats});js.set("jardin-log",log);
  const after=computeStats();
  const ups=Object.keys(STATS).filter(k=>after.s[k]>before.s[k]).map(k=>`+${after.s[k]-before.s[k]} ${STATS[k]}`).join(", ");
  toast(ups?`⭐ ${ups} sur ta carte !${after.ovr>before.ovr?` Note générale : ${after.ovr}`:""}`:"Tes notes sont déjà au maximum !");
  if(ups&&window.Son) Son.ding();
  if(window.Plus&&!String(id).startsWith("defi-")) setTimeout(()=>Plus.checkDefis(),50);
  return ups;
}
/* Bonne réponse à un quiz : +1 sur une note (max QMAX points de quiz par jour) */
const QMAX=20;
function bonne(stat){
  const today=new Date().toISOString().slice(0,10),log=getLog();
  if(log.filter(e=>isQuiz(e)&&e.date===today).length>=QMAX) return `<span class="qpts off">Points des quiz : maximum atteint pour aujourd'hui, ils reviennent demain 😉</span>`;
  const b=computeStats().s[stat];
  log.push({id:"quiz",date:today,st:[stat],pts:1});js.set("jardin-log",log);
  if(computeStats().s[stat]<=b) return "";
  window.Son&&Son.ding();
  return `<span class="qpts">⭐ +1 ${STATS[stat]} sur ta carte !</span>`;
}
function toast(t){
  let el=document.getElementById("toast");
  if(!el){el=document.createElement("div");el.id="toast";el.setAttribute("role","status");
    el.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);max-width:min(92vw,420px);background:#1f7a3a;color:#fff;padding:12px 16px;border-radius:14px;font-weight:700;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.3);z-index:99;transition:opacity .3s";
    document.body.appendChild(el)}
  toastQ.push(t);if(toastQ.length===1) showToast(el);
}
const toastQ=[];
function showToast(el){
  el.textContent=toastQ[0];el.style.opacity="1";
  setTimeout(()=>{toastQ.shift();if(toastQ.length) showToast(el); else el.style.opacity="0"},3400);
}
window.Carte={gain,bonne,toast,STATS,BADGE_STAT,computeStats};
const tier=o=>o>=75?"gold":o>=65?"silver":"bronze";

/* ---------- Jardin ---------- */
function todaysSession(){
  const d=new Date(),start=new Date(d.getFullYear(),0,0),day=Math.floor((d-start)/864e5);
  const G=DRILLS.filter(x=>!x.maison);
  return [0,1,2].map(i=>G[(day*3+i)%G.length]);
}
function eveningSession(){   // 🏠 3 exercices de la maison, différents chaque soir : 2 avec ballon + 1 sans ballon
  const d=new Date(),start=new Date(d.getFullYear(),0,0),day=Math.floor((d-start)/864e5);
  const M=DRILLS.filter(x=>x.maison&&x.who!=="papa"),calme=M.filter(x=>x.id==="m-pieds"||x.id==="m-gainage"),ball=M.filter(x=>!calme.includes(x));
  return [ball[(day*2)%ball.length],ball[(day*2+1)%ball.length],calme[day%calme.length]];
}
function renderJardinHome(root){
  const log=getLog().filter(e=>!isQuiz(e)), sess=todaysSession();
  const count=id=>log.filter(e=>e.id===id).length;
  root.innerHTML=`
    <div class="coach-hero"><div class="avatar" aria-hidden="true">🏡</div>
      <div><p class="hi">Entraînement au jardin… ou à la maison</p><p>Sors tes plots, ou ton ballon en mousse le soir ! Chaque exercice terminé fait monter les notes de ta carte de joueur.</p></div></div>
    ${maisonHTML()}
    ${window.Plus?Plus.defisHTML():""}
    <a class="lesson-card warm" href="#echauffement"><div class="n" aria-hidden="true">🔥</div>
      <div><strong>Échauffement guidé</strong><span>5 min · avant chaque match ou séance</span></div><div class="st">›</div></a>
    <a class="lesson-card arena" href="#programme"><div class="n" aria-hidden="true">🗓️</div>
      <div><strong>Mon programme de la semaine</strong><span>7 jours préparés pour toi, selon ta carte et ton dernier match</span></div><div class="st">›</div></a>
    <a class="lesson-card" href="#tests"><div class="n" aria-hidden="true">📏</div>
      <div><strong>Mes tests du mois</strong><span>Slalom, sprint, jongles… et tes courbes de progrès</span></div><div class="st">›</div></a>
    <a class="lesson-card warm" href="#dribble"><div class="n" aria-hidden="true">🏅</div>
      <div><strong>Mon parcours dribble</strong><span>5 niveaux de défis pour devenir Roi du dribble</span></div><div class="st">›</div></a>
    <section class="box"><h3>⭐ La séance du jour (${sess.reduce((a,d)=>a+d.min,0)} min)</h3>
      <div class="lessons">${sess.map(d=>drillCard(d,count(d.id))).join("")}</div></section>
    <h2 class="sec-title">Tous les exercices</h2>
    ${Object.keys(WHO).map(w=>`<h3 class="grp-title">${WHO[w]}</h3><div class="lessons">${DRILLS.filter(d=>!d.maison&&whoOf(d)===w).map(d=>drillCard(d,count(d.id))).join("")}</div>`).join("")}
    <h3 class="grp-title" id="maison">🏠 À la maison (chambre, couloir)</h3><div class="lessons">${DRILLS.filter(d=>d.maison).map(d=>drillCard(d,count(d.id))).join("")}</div>
    <p class="badges-txt">${log.length} exercice${log.length>1?"s":""} terminé${log.length>1?"s":""} depuis le début. Continue !</p>`;
}
function maisonHTML(){   // le soir (17 h → 8 h) : « Ce soir, à la maison » ; en journée : « Trop froid ou il pleut ? »
  const h=new Date().getHours(),soir=h>=17||h<8,ev=eveningSession(),L=getLog();
  return `<section class="box maison-box"><h3>${soir?"🌙 Ce soir, à la maison":"🏠 Trop froid ou il pleut ? À la maison"} (${ev.reduce((a,d)=>a+d.min,0)} min)</h3>
    <p class="maison-tip">Ballon en mousse, on pousse les objets fragiles, et on joue en douceur : pas de grosses frappes, pas de sauts. Pas après 20 h 30 pour les voisins !</p>
    <div class="lessons">${ev.map(d=>drillCard(d,L.filter(e=>e.id===d.id).length)).join("")}</div>
    <p class="maison-tip"><a href="#jardin" class="maison-all">Tous les exercices de la maison ›</a></p></section>`;
}
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest(".maison-all");if(!a)return;
  e.preventDefault();const t=document.getElementById("maison");t&&t.scrollIntoView({behavior:"smooth",block:"start"})});
function drillCard(d,n){
  return `<a class="lesson-card" href="#exo-${d.id}"><div class="n cones-n" aria-label="${d.maison?"À la maison":d.cones+" plots"}">${d.maison?"🏠":d.cones?d.cones+"<small>plots</small>":"⚽"}</div>
    <div><strong>${d.title}</strong><span>${d.who==="papa"?"👨 Avec papa · ":d.who==="copain"?"🧒 Avec un copain · ":""}${d.min} min · ${d.stats.map(k=>STATS[k]).join(", ")}</span></div>
    <div class="st">${n?`<span class="done-n">×${n}</span>`:"›"}</div></a>`;
}
function renderDrill(root,id){
  const d=DRILLS.find(x=>x.id===id); if(!d){location.hash="#jardin";return}
  root.innerHTML="";
  const head=document.createElement("div");head.style.cssText="display:flex;flex-direction:column;gap:14px";
  head.innerHTML=`<a class="back" href="#jardin">‹ Tous les exercices</a>
    <div class="lesson-head"><div class="eyebrow">${d.maison?"🏠 À la maison"+(d.who==="papa"?" · 👨 avec papa":""):WHO[whoOf(d)]+" · "+(d.cones?d.cones+" plots":"Sans plot")} · ${d.min} min · fait monter : ${d.stats.map(k=>STATS[k]).join(", ")}</div><h2>${d.title}</h2><p>🔶 <b>Installation :</b> ${d.setup}</p></div>`;
  root.appendChild(head);
  root.appendChild(Coach.mountPlayer(d.anim));
  const box=document.createElement("section");box.className="box";
  const rec=getRec()[d.id];
  box.innerHTML=`<h3>Comment faire</h3><ol>${d.steps.map(s=>`<li>${s}</li>`).join("")}</ol>
    <div class="timer"><span class="t">${d.min}:00</span><button class="btn go" type="button">▶ Démarrer</button><button class="btn ghost rs" type="button">↺</button></div>
    ${d.record?`<label class="rec" for="rec-${d.id}">${d.record}${rec!=null?` · ton record : <b>${rec}</b>`:""}<input id="rec-${d.id}" type="number" inputmode="numeric" min="0" placeholder="Ton score aujourd'hui"></label>`:""}
    <button class="btn finish" type="button">✓ J'ai fini l'exercice</button>
    <div class="fb-done" aria-live="polite"></div>
    <h3>▶️ Voir des exemples en vidéo</h3>
    <div class="yt">${(d.yt||[d.title+" exercice football enfant",d.stats.map(k=>STATS[k]).join(" ")+" exercice football U11"]).map(y=>`<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(y)}" target="_blank" rel="noopener">▶ ${y}</a>`).join("")}</div>`;
  root.appendChild(box);
  // chrono
  let left=d.min*60,iv=null;const tEl=box.querySelector(".t"),go=box.querySelector(".go");
  const show=()=>tEl.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;
  go.onclick=()=>{if(iv){clearInterval(iv);iv=null;go.textContent="▶ Reprendre";return}
    if(left<=0)left=d.min*60;go.textContent="⏸ Pause";window.Son&&Son.sifflet();
    iv=setInterval(()=>{if(!tEl.isConnected){clearInterval(iv);return}left--;show();
      if(left<=0){clearInterval(iv);iv=null;tEl.textContent="Fini ! 💪";go.textContent="▶ Recommencer";try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch{}window.Son&&Son.finMatch();finishFn()}},1000)};
  box.querySelector(".rs").onclick=()=>{clearInterval(iv);iv=null;left=d.min*60;show();go.textContent="▶ Démarrer"};
  // terminer
  let credited=false;
  const finishFn=()=>{
    const fin=box.querySelector(".finish");if(credited)return;credited=true;fin.disabled=true;fin.textContent="✓ Points gagnés";
    let msg="";
    if(d.record){const v=parseInt(box.querySelector("input").value,10);
      if(!isNaN(v)){const r=getRec();if(r[d.id]==null||v>r[d.id]){r[d.id]=v;js.set("jardin-records",r);msg=` Nouveau record : ${v} ! 🏆`}}}
    const ups=Carte.gain(d.id,d.stats,d.title);
    box.querySelector(".fb-done").innerHTML=`<div class="win"><div class="big-badge">💪</div><b>Bravo !</b>${ups?ups+" sur ta carte.":""}${msg}<br><a href="#carte">Voir ma carte ›</a></div>`;
  };
  box.querySelector(".finish").onclick=finishFn;
  box.querySelector(".rs").addEventListener("click",()=>{credited=false;const fin=box.querySelector(".finish");fin.disabled=false;fin.textContent="✓ J'ai fini l'exercice"});
}

/* ---------- Ma carte ---------- */
function renderCarte(root){
  const p=getProfile(), photo=getPhoto(), {s,ovr}=computeStats(), tr=tier(ovr);
  const recs=getRec(), log=getLog().filter(e=>!isQuiz(e));
  root.innerHTML=`
    <div class="pcard ${tr}">
      <div class="pc-top"><div class="pc-ovr">${ovr}</div><div class="pc-pos">AD</div><div class="pc-num">#${esc2(p.numero)}</div></div>
      <div class="pc-photo">${photo?`<img src="${photo}" alt="Photo du joueur">`:`<span aria-hidden="true">⚽</span>`}</div>
      <div class="pc-name">${esc2(p.prenom||"Ton prénom")}</div>
      <div class="pc-stats">${Object.keys(STATS).map(k=>`<div><b>${s[k]}</b> ${k}</div>`).join("")}</div>
      ${window.Clubs?`<div class="pc-clubs">${Clubs.cardFoot()}</div>`:""}<div class="pc-foot">${js.get("regles-or")?"🧑‍⚖️ ":""}${js.get("situ-or")?"🧠 ":""}${window.Duels&&Duels.footIcons()?Duels.footIcons()+" ":""}${esc2(p.club||"U11")} · pied ${esc2(p.pied.toLowerCase())}</div>
    </div>
    <p class="badges-txt" style="text-align:center">Carte ${tr==="gold"?"OR 🥇":tr==="silver"?"ARGENT 🥈":"BRONZE 🥉"} · ${tr==="gold"?"tu es au top !":tr==="silver"?"encore un effort pour la carte or (75) !":"passe en argent à 65 de moyenne !"}</p>

    <section class="box"><h3>📈 Faire monter mes notes</h3>
      <ul class="howto">${Object.keys(STATS).map(k=>`<li><b>${STATS[k]} ${s[k]}</b> : ${DRILLS.filter(d=>d.stats.includes(k)).map(d=>`<a href="#exo-${d.id}">${d.title}</a>`).join(", ")}</li>`).join("")}</ul>
      <p style="margin:0;color:var(--muted);font-size:.9rem">+2 à chaque exercice terminé (Jardin, leçon du Coach, geste technique, fiche Dribble & duels, défi du parcours dribble, échauffement, « Que fais-tu ? »), +4 pour chaque badge (Coach, Dribble & duels) et pour chaque défi de la semaine, +1 pour chaque bonne réponse du premier coup aux quiz. Les points restent sur ce téléphone.</p></section>

    ${Object.keys(recs).length?`<section class="box"><h3>🏆 Mes records</h3><ul>${Object.entries(recs).map(([id,v])=>{const d=DRILLS.find(x=>x.id===id);return d?`<li>${d.record} : <b>${v}</b></li>`:""}).join("")}</ul></section>`:""}

    <section class="box"><h3>✏️ Modifier ma carte</h3>
      <div class="form">
        <label for="pc-prenom">Prénom<input id="pc-prenom" value="${esc2(p.prenom)}" maxlength="14" autocomplete="off"></label>
        <label for="pc-numero">Numéro<input id="pc-numero" value="${esc2(p.numero)}" maxlength="2" inputmode="numeric"></label>
        <label for="pc-pied">Pied fort<select id="pc-pied"><option${p.pied==="Droit"?" selected":""}>Droit</option><option${p.pied==="Gauche"?" selected":""}>Gauche</option><option${p.pied==="Les deux"?" selected":""}>Les deux</option></select></label>
        <label for="pc-club">Club<input id="pc-club" value="${esc2(p.club)}" maxlength="18" autocomplete="off"></label>
        <div style="grid-column:1/-1">${window.Clubs?Clubs.formHTML():""}</div>
        <label class="photo-btn" for="pc-photo">📷 ${photo?"Changer la photo":"Ajouter ma photo"}<input id="pc-photo" type="file" accept="image/*" hidden></label>
        <div class="pc-msg" aria-live="polite"></div>
      </div></section>
    <div class="tiles">
      <a href="#album" class="big"><span aria-hidden="true">📔</span><b>Mon album de vignettes</b>${window.Album&&Album.toStick()?`<small>✨ ${Album.toStick()} à coller !</small>`:""}</a>
      <a href="#saison"><span aria-hidden="true">🏆</span><b>Ma saison</b></a>
      <a href="#parent"><span aria-hidden="true">👨‍👦</span><b>Espace parent</b></a>
    </div>
    <section class="box">${window.Carnet?Carnet.progressHTML():""}</section>
    <section class="box" id="reglages"></section>
    <section class="box" id="backup"></section>
    <p class="badges-txt">${log.length} exercice${log.length>1?"s":""} au jardin · ${Coach.won().length} badge${Coach.won().length>1?"s":""} sur ${Coach.LESSONS.length}</p>`;
  if(window.Plus) Plus.renderSettings(root.querySelector("#reglages"));
  if(window.Clubs) Clubs.bindForm(root,()=>{const y=scrollY;renderCarte(root);scrollTo(0,y);window.Home&&Home.tilt(root.querySelector(".pcard"))});
  Extras.renderBackup(root.querySelector("#backup"));
  const save=()=>{js.set("carte-profil",{prenom:root.querySelector("#pc-prenom").value.trim(),numero:root.querySelector("#pc-numero").value.trim()||"7",
    pied:root.querySelector("#pc-pied").value,club:root.querySelector("#pc-club").value.trim()});renderCarte(root)};
  ["pc-prenom","pc-numero","pc-pied","pc-club"].forEach(id=>root.querySelector("#"+id).addEventListener("change",save));
  root.querySelector("#pc-photo").addEventListener("change",e=>{
    const f=e.target.files&&e.target.files[0];if(!f)return;
    const img=new Image(),url=URL.createObjectURL(f);
    img.onload=()=>{const S=360,c=document.createElement("canvas");c.width=c.height=S;const m=Math.min(img.width,img.height);
      c.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2.6,m,m,0,0,S,S);URL.revokeObjectURL(url);
      try{localStorage.setItem("carte-photo",c.toDataURL("image/jpeg",.82));renderCarte(root)}
      catch{root.querySelector(".pc-msg").textContent="La photo n'a pas pu être enregistrée. Essaie une autre photo."}};
    img.onerror=()=>{root.querySelector(".pc-msg").textContent="Ce fichier n'est pas une image lisible. Choisis une photo."};
    img.src=url;});
}

window.Jardin={renderJardinHome,renderDrill,renderCarte,DRILLS,todaysSession,eveningSession};
