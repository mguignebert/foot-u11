/* Coach Max : leçons par poste (ailier droit, attaquant, milieu) avec schémas animés.
   Champ pos : "att" ou "mil" ; sans pos = ailier droit.
   Terrain vertical, on attaque vers le HAUT. x : 0 (touche gauche) → 100 (touche droite).
   Vue "half" : y 0 (but adverse) → 90 (ligne médiane). Vue "full" : y 0 → 150 (notre but en bas).
   Keyframes acteurs : [t, x, y]. Ballon : [t, x, y] ou [t, "idJoueur"], 4e élément "air" = ballon en l'air. */

const LESSONS = [
{
  n:1, badge:"🧭", badgeName:"Le Boussole", title:"Le rôle de l'ailier droit",
  intro:"Ton poste, c'est le côté droit, devant. Tu aides à attaquer… et aussi à défendre.",
  steps:[
    {h:"Ton couloir", p:"Imagine le terrain coupé en 3 grandes parts, comme une pizza. Toi, ta part, c'est celle de droite.",
     anim:{view:"half",dur:6,
      lines:[[[33.3,0],[33.3,90]],[[66.7,0],[66.7,90]]],
      zones:[{r:[66.7,0,33.3,90],c:"good",t0:1.8,t1:99,o:.22}],
      actors:[
        {id:"me",t:"me",k:[[0,85,70],[2.2,85,22],[4.2,85,70],[6,85,50]]},
        {id:"9",t:"mate",k:[[0,50,32]]},{id:"7",t:"mate",k:[[0,15,50]]},{id:"6",t:"mate",k:[[0,50,64]]},
        {id:"a",t:"opp",k:[[0,30,24]]},{id:"b",t:"opp",k:[[0,58,40]]}],
      ball:[[0,"6"]],
      caps:[[0,2,"Le terrain, c'est une pizza coupée en 3 couloirs."],[2,6,"Ton couloir à toi : celui de DROITE. Tu le parcours de haut en bas."]]}},
    {h:"On a le ballon : je file devant", p:"Quand ton équipe a le ballon, tu pars vers l'avant, le long de la ligne. Tu deviens une solution de passe.",
     anim:{view:"half",dur:6.6,
      actors:[
        {id:"me",t:"me",k:[[0,84,66],[2,90,32],[2.8,90,32],[4.5,90,14]]},
        {id:"6",t:"mate",k:[[0,45,70],[2,48,62]]},
        {id:"9",t:"mate",k:[[0,50,40],[4.3,52,22],[5.3,50,11]]},
        {id:"a",t:"opp",k:[[0,70,40],[2,74,38],[4.5,80,22]]},{id:"b",t:"opp",k:[[0,45,25],[5,46,15]]},
        {id:"g",t:"opp",lab:"G",k:[[0,50,3],[5.4,47,3]]}],
      ball:[[0,"6"],[1.8,"6"],[2.8,"me"],[4.5,"me"],[5.3,"9","air"],[6,52,-1]],
      arrows:[{d:[[84,66],[90,32],[90,14]],t0:0,t1:4.5,c:"me"},{d:[[48,62],[90,32]],t0:1.8,t1:2.8,c:"ball"},{d:[[90,14],[50,11]],t0:4.5,t1:5.3,c:"ball"}],
      bubbles:[{a:"9",txt:"BUT !",t0:6,t1:6.6}],
      caps:[[0,1.8,"Ton copain a le ballon : tu files devant, le long de la ligne."],[1.8,4.5,"Tu reçois et tu avances avec le ballon."],[4.5,6.6,"Tu lèves la tête et tu passes à ton attaquant. BUT ! ⚽"]]}},
    {h:"On perd le ballon : je reviens aider", p:"Un ailier ne reste pas planté devant. Quand l'autre équipe a le ballon, tu redescends aider.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,88,25],[0.8,88,25],[3.6,78,72]]},
        {id:"o",t:"opp",k:[[0,62,35],[3.6,72,79]]},
        {id:"6",t:"mate",k:[[0,45,55],[3,62,82]]},{id:"9",t:"mate",k:[[0,48,22]]}],
      ball:[[0,"o"]],
      arrows:[{d:[[88,25],[78,72]],t0:0.8,t1:3.6,c:"me"}],
      marks:[{x:50,y:86,txt:"↓ vers notre but",c:"info",t0:0,t1:99}],
      caps:[[0,1.2,"Oh non, l'adversaire a pris le ballon !"],[1.2,5,"Tu ne restes pas devant : tu reviens vite aider tes copains."]]}}
  ],
  exo:{title:"Les allers-retours du couloir",min:6,steps:[
    "Pose 2 objets (bouteilles, chaussures) à 15 grands pas l'un de l'autre, le long d'une ligne droite.",
    "Aller : tu conduis le ballon pied droit, en restant près de la ligne.",
    "Retour : tu laisses le ballon et tu reviens en courant vite (comme quand on perd le ballon).",
    "Fais-le 6 fois. Repose-toi 30 secondes entre chaque."]},
  quiz:[
    {q:"Ton équipe a le ballon. Tu vas où ?",a:["Devant, sur le côté droit","Au milieu, avec tout le monde","Je reste derrière"],ok:0,
     fb:"Oui ! Devant et sur le côté : tu es une solution de passe."},
    {q:"L'adversaire récupère le ballon. Tu fais quoi ?",a:["J'attends devant","Je reviens aider","Je m'assois"],ok:1,
     fb:"Exactement : un bon ailier revient aider l'équipe."},
    {q:"Ton couloir à toi, l'ailier droit, c'est…",a:["Le côté droit du terrain","Le côté gauche","Le milieu"],ok:0,
     fb:"Oui ! Ailier DROIT : ton couloir, c'est la droite."},
    {q:"Ton copain de droite (le défenseur) a le ballon. Tu…",a:["Viens tout près de lui","Te montres devant lui, sur la ligne, pour recevoir","Pars à gauche"],ok:1,
     fb:"Bien vu ! Tu te montres devant lui, le long de la ligne : il a une passe facile."},
    {q:"Le gardien adverse dégage loin. Tu…",a:["Restes immobile","Te replaces vite, prêt à aider","Pars en attaque tout seul"],ok:1,
     fb:"Exactement : tu te replaces pour aider l'équipe."}],
  recap:["Ton couloir, c'est celui de droite.","Ballon pour nous : je file devant, sur le côté.","Ballon pour eux : je reviens aider."],
  yt:["rôle ailier football enfant","placement ailier droit foot à 8"]
},
{
  n:2, badge:"📏", badgeName:"Le Large", title:"Rester large",
  intro:"Le secret de l'ailier : rester près de la ligne de touche. Ça crée de la place pour toute l'équipe.",
  steps:[
    {h:"Pas d'embouteillage !", p:"Si tout le monde court vers le ballon, il n'y a plus de place. L'adversaire récupère facilement.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,88,50],[2.4,58,47]]},
        {id:"6",t:"mate",k:[[0,48,58]]},{id:"9",t:"mate",k:[[0,50,30],[2,52,44]]},{id:"7",t:"mate",k:[[0,14,50],[2,40,52]]},
        {id:"a",t:"opp",k:[[0,62,38],[2,55,48]]},{id:"b",t:"opp",k:[[0,38,40],[2,45,48]]},{id:"c",t:"opp",k:[[0,52,70],[2,51,63]]}],
      ball:[[0,"6"],[3,"6"],[3.5,"a"]],
      zones:[{r:[36,38,28,30],c:"bad",t0:2.2,t1:99,o:.22}],
      marks:[{x:50,y:30,txt:"✗",c:"bad",t0:3.6,t1:99}],
      caps:[[0,2.4,"Tout le monde court vers le ballon…"],[2.4,5,"Embouteillage ! L'adversaire récupère facilement."]]}},
    {h:"Large = plein de place", p:"Tes crampons presque sur la ligne de touche. Tu es loin des adversaires, la passe arrive facilement.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,80,50],[1.2,95,46],[3,95,46],[4.6,94,26]]},
        {id:"6",t:"mate",k:[[0,48,58]]},{id:"9",t:"mate",k:[[0,50,28]]},
        {id:"a",t:"opp",k:[[0,54,46]]},{id:"b",t:"opp",k:[[0,40,44]]},{id:"c",t:"opp",k:[[0,62,28],[4.6,72,24]]}],
      ball:[[0,"6"],[2,"6"],[3,"me"],[5,"me"]],
      zones:[{r:[84,26,16,34],c:"good",t0:1.2,t1:99,o:.25}],
      arrows:[{d:[[48,58],[95,46]],t0:2,t1:3,c:"ball"}],
      marks:[{x:88,y:18,txt:"✓",c:"good",t0:3,t1:99}],
      caps:[[0,1.4,"Crampons près de la ligne de touche !"],[1.4,5,"Tu es seul, avec plein d'espace : la passe arrive facilement."]]}},
    {h:"Ballon à gauche ? Le 2e poteau !", p:"Quand le ballon est de l'autre côté, tu rentres vers le but adverse. Le centre peut arriver pour toi.",
     anim:{view:"half",dur:6,
      actors:[
        {id:"7",t:"mate",k:[[0,12,50],[2.5,10,16]]},
        {id:"me",t:"me",k:[[0,92,45],[3,64,10]]},
        {id:"9",t:"mate",k:[[0,50,35],[3,42,10]]},
        {id:"a",t:"opp",k:[[0,55,30],[3,44,14]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3],[3.2,42,4]]}],
      ball:[[0,"7"],[2.5,"7"],[3.6,"me","air"],[4.3,58,-1]],
      arrows:[{d:[[92,45],[64,10]],t0:0,t1:3,c:"me"},{d:[[10,16],[64,10]],t0:2.5,t1:3.6,c:"ball"}],
      bubbles:[{a:"me",txt:"BUT !",t0:4.4,t1:6}],
      caps:[[0,2.5,"Le ballon est à gauche. Tu ne restes pas seul sur ta ligne…"],[2.5,6,"…tu rentres vers le but : le 2e poteau ! Le centre arrive pour toi."]]}}
  ],
  exo:{title:"Le mur et l'épaule",min:6,steps:[
    "Mets-toi à 4 grands pas d'un mur.",
    "Passe le ballon contre le mur, pied droit.",
    "Avant que le ballon revienne, regarde par-dessus ton épaule droite (comme pour voir la ligne de touche).",
    "Contrôle et recommence. 20 passes, puis 20 avec le pied gauche."]},
  quiz:[
    {q:"Le ballon est à gauche. Tu te places où ?",a:["Je cours vers le ballon","Je reste à droite mais je m'approche du but adverse","Je m'arrête et je regarde"],ok:1,
     fb:"Bravo : c'est le 2e poteau, l'endroit où arrivent les centres !"},
    {q:"Où sont tes crampons quand tu attends le ballon ?",a:["Près de la ligne de touche","Au milieu du terrain","Dans notre surface"],ok:0,
     fb:"Oui ! Large = plein de place pour recevoir."},
    {q:"Pourquoi rester large ?",a:["Pour écarter les défenseurs et créer de la place","Pour ne pas toucher le ballon","Pour se reposer"],ok:0,
     fb:"Oui ! Si tu es large, les défenseurs s'écartent et il y a plus de place au milieu."},
    {q:"Tout le monde court vers le ballon. Toi, l'ailier…",a:["Tu y vas aussi","Tu restes sur ton côté, en solution","Tu sors du terrain"],ok:1,
     fb:"Bravo : un ailier qui reste large, c'est une solution que personne ne surveille."},
    {q:"Tu es large, mais un adversaire est entre toi et le ballon. Tu…",a:["Bouges pour que ton copain puisse te voir","Restes caché derrière lui","Lèves la main sans bouger"],ok:0,
     fb:"Oui : le copain doit pouvoir te voir et te faire la passe. Bouge un peu !"}],
  recap:["Je reste large, près de la ligne.","Pas d'embouteillage autour du ballon.","Ballon à gauche : je vais au 2e poteau."],
  yt:["ailier rester large football explication","second poteau centre football enfant"]
},
{
  n:3, badge:"👻", badgeName:"Le Fantôme", title:"Le démarquage",
  intro:"Se démarquer, c'est se libérer de son défenseur pour recevoir le ballon tranquille.",
  steps:[
    {h:"La feinte d'appel", p:"Tu fais semblant de venir vers le ballon, puis tu sprintes dans le dos du défenseur.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,86,46],[1,80,55],[2.5,91,22],[3.8,92,10]]},
        {id:"d",t:"opp",k:[[0,82,41],[1.2,78,50],[2.7,86,33]]},
        {id:"6",t:"mate",k:[[0,50,68]]}],
      ball:[[0,"6"],[1.4,"6"],[2.6,"me"],[3.8,"me"]],
      arrows:[{d:[[86,46],[80,55]],t0:0,t1:1,c:"me"},{d:[[80,55],[91,22]],t0:1,t1:2.5,c:"me"},{d:[[50,68],[91,22]],t0:1.4,t1:2.6,c:"ball"}],
      bubbles:[{a:"me",txt:"Hop !",t0:1,t1:1.8}],
      caps:[[0,1.1,"Le défenseur te colle. Tu fais semblant de venir chercher le ballon…"],[1.1,5,"…et HOP, tu sprintes dans son dos ! Trop tard pour lui."]]}},
    {h:"L'appel-contre-appel", p:"L'inverse : tu pars vers l'avant, le défenseur te suit… et tu reviens d'un coup vers le ballon.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,86,50],[1.2,89,30],[2.2,85,49],[3.6,80,56]]},
        {id:"d",t:"opp",k:[[0,84,44],[1.4,87,27],[2.6,86,38]]},
        {id:"6",t:"mate",k:[[0,50,68]]}],
      ball:[[0,"6"],[1.8,"6"],[2.6,"me"],[5,"me"]],
      arrows:[{d:[[86,50],[89,30],[85,49]],t0:0,t1:2.2,c:"me"},{d:[[50,68],[85,49]],t0:1.8,t1:2.6,c:"ball"}],
      caps:[[0,1.2,"Tu pars vers l'avant : le défenseur te suit."],[1.2,5,"Tu reviens d'un coup vers ton copain : tu es seul pour recevoir !"]]}}
  ],
  exo:{title:"Feinte et sprint",min:5,steps:[
    "Pose un objet devant toi (c'est le défenseur).",
    "Fais 2 petits pas vers la gauche, puis sprinte 5 mètres vers la droite.",
    "Reviens en marchant. Puis l'inverse : 2 pas à droite, sprint à gauche.",
    "6 fois de chaque côté. Le plus important : le changement de vitesse !"]},
  quiz:[
    {q:"Un défenseur te colle. Que fais-tu ?",a:["Je reste collé à lui","Je fais une feinte puis je sprinte dans l'espace","Je crie très fort"],ok:1,
     fb:"Super ! Feinte, puis sprint : tu deviens un fantôme."},
    {q:"Le plus important dans un démarquage, c'est…",a:["Le changement de vitesse","Courir tout le temps","Rester immobile"],ok:0,
     fb:"Oui : lent puis TRÈS vite, c'est ça qui surprend."},
    {q:"Avant de partir dans l'espace, tu…",a:["Regardes où est la place libre","Fermes les yeux","Attends que le défenseur parte"],ok:0,
     fb:"Oui ! On regarde d'abord, puis on part dans l'espace."},
    {q:"Un « appel », c'est…",a:["Une course pour demander le ballon dans l'espace","Un coup de téléphone","Un cri très fort"],ok:0,
     fb:"Exactement : une course pour dire « Mets-la là ! »."},
    {q:"Ton appel n'a pas marché, tu n'as pas reçu le ballon. Tu…",a:["Boudes","Recommences un peu plus tard","Arrêtes de bouger"],ok:1,
     fb:"Bravo : un bon ailier refait des appels encore et encore !"}],
  recap:["Je fais semblant d'aller d'un côté.","Puis je sprinte de l'autre.","Lent puis très vite : c'est ça le secret."],
  yt:["démarquage football enfant exercice","appel contre appel football tuto"]
},
{
  n:4, badge:"🧲", badgeName:"L'Aimant", title:"Le contrôle orienté",
  intro:"Ta première touche de balle doit déjà t'emmener quelque part, loin de l'adversaire.",
  steps:[
    {h:"Contrôle arrêté = danger", p:"Si tu arrêtes le ballon sous ton pied et que tu attends, l'adversaire a le temps d'arriver.",
     anim:{view:"half",dur:4.6,
      actors:[
        {id:"me",t:"me",k:[[0,86,50]]},
        {id:"6",t:"mate",k:[[0,50,66]]},
        {id:"o",t:"opp",k:[[0,72,36],[2.4,84,47],[4,70,66]]}],
      ball:[[0,"6"],[0.6,"6"],[1.6,"me"],[2.3,"me"],[2.6,"o"],[4.6,"o"]],
      arrows:[{d:[[50,66],[86,50]],t0:0.6,t1:1.6,c:"ball"},{d:[[72,36],[84,47]],t0:0,t1:2.4,c:"opp"}],
      marks:[{x:86,y:40,txt:"✗",c:"bad",t0:2.7,t1:99}],
      caps:[[0,1.6,"Le ballon arrive…"],[1.6,4.6,"Tu l'arrêtes sous le pied et tu attends : l'adversaire te le prend !"]]}},
    {h:"Contrôle orienté = je file", p:"Tu regardes AVANT de recevoir. Ta première touche pousse le ballon dans l'espace libre.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,86,50],[1.7,86,50],[2.8,92,34],[4.2,93,16]]},
        {id:"6",t:"mate",k:[[0,50,66]]},
        {id:"o",t:"opp",k:[[0,72,36],[2.4,82,46],[3.6,87,42]]}],
      ball:[[0,"6"],[0.6,"6"],[1.6,"me"],[1.8,"me"],[2.3,91,40],[2.8,"me"],[5,"me"]],
      arrows:[{d:[[50,66],[86,50]],t0:0.6,t1:1.6,c:"ball"},{d:[[86,50],[92,34],[93,16]],t0:1.7,t1:4.2,c:"me"}],
      bubbles:[{a:"me",txt:"👀",t0:0.2,t1:1.3}],
      marks:[{x:78,y:22,txt:"✓",c:"good",t0:3,t1:99}],
      caps:[[0,1.4,"Avant que le ballon arrive, tu regardes autour de toi."],[1.4,2.6,"Ta 1re touche pousse le ballon dans l'espace, loin de l'adversaire…"],[2.6,5,"…et tu es déjà parti !"]]}}
  ],
  exo:{title:"Contrôle d'une touche au mur",min:8,steps:[
    "Face au mur, à 4 grands pas. Pose une bouteille à ta droite et une à ta gauche, à 3 pas.",
    "Passe contre le mur. Quand le ballon revient, contrôle-le en le poussant vers la bouteille de DROITE avec l'intérieur du pied.",
    "Va jusqu'à la bouteille en conduisant le ballon, reviens, recommence.",
    "10 fois vers la droite, 10 fois vers la gauche. Regarde la bouteille AVANT de recevoir !"]},
  quiz:[
    {q:"Le ballon arrive et un adversaire est derrière toi, à gauche. Tu contrôles…",a:["Sous le pied et j'attends","Vers la droite / devant, loin de lui","Je laisse passer le ballon"],ok:1,
     fb:"Parfait ! Ta 1re touche t'éloigne du danger."},
    {q:"Quand dois-tu regarder autour de toi ?",a:["Après avoir reçu le ballon","Avant que le ballon arrive","Jamais, je regarde le ballon"],ok:1,
     fb:"Oui ! Regarder avant = savoir où aller."},
    {q:"Un contrôle orienté, c'est…",a:["Arrêter le ballon sous le pied","Contrôler le ballon vers là où tu veux aller","Laisser le ballon passer"],ok:1,
     fb:"Oui ! Tu gagnes du temps : le contrôle t'emmène déjà vers l'espace libre."},
    {q:"Avec quelle partie du pied contrôles-tu le plus souvent ?",a:["L'intérieur du pied","Le talon","La pointe"],ok:0,
     fb:"Oui : l'intérieur du pied, c'est la plus grande surface, le plus facile."},
    {q:"Quand le ballon arrive, ton pied doit être…",a:["Tout dur, comme un mur","Souple, il recule un peu","En l'air le plus haut possible"],ok:1,
     fb:"Bravo : un pied souple amortit le ballon, comme un coussin."}],
  recap:["Je regarde avant de recevoir.","Ma 1re touche pousse le ballon vers l'espace.","Je ne l'arrête pas pour attendre."],
  yt:["contrôle orienté football enfant","exercice contrôle orienté mur seul"]
},
{
  n:5, badge:"⚡", badgeName:"L'Éclair", title:"Le dribble et l'accélération",
  intro:"Pour passer un défenseur, il faut le tromper… puis partir très vite.",
  steps:[
    {h:"Feinte et accélération", p:"Tu ralentis devant le défenseur, tu fais semblant d'aller à l'intérieur, puis tu pousses le ballon le long de la ligne.",
     anim:{view:"half",dur:5.6,
      actors:[
        {id:"me",t:"me",k:[[0,85,74],[1.8,85,47],[2.3,81,45],[2.7,85,44],[3.6,94,28],[5,93,10]]},
        {id:"d",t:"opp",k:[[0,85,34],[1.8,85,38],[2.5,79,40],[3.6,82,37]]}],
      ball:[[0,"me"],[2.7,"me"],[3.2,95,31],[3.6,"me"],[5.6,"me"]],
      arrows:[{d:[[85,44],[94,28],[93,10]],t0:2.7,t1:5,c:"me"}],
      bubbles:[{a:"me",txt:"Feinte !",t0:1.9,t1:2.7}],
      caps:[[0,1.8,"Tu avances vers le défenseur, ballon collé au pied."],[1.8,2.8,"Tu fais semblant de partir à l'intérieur…"],[2.8,5.6,"…il se fait avoir ! Tu pousses le ballon le long de la ligne et tu ACCÉLÈRES."]]}},
    {h:"Le crochet", p:"Si le défenseur bloque la ligne, tu changes de direction d'un coup vers l'intérieur.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,93,62],[1.8,93,38],[2.6,86,40],[3.8,73,32]]},
        {id:"d",t:"opp",k:[[0,88,24],[1.8,92,32],[2.7,93,34],[3.8,87,35]]},
        {id:"g",t:"opp",lab:"G",k:[[0,50,3],[4,55,3]]}],
      ball:[[0,"me"],[3.8,"me"],[4.6,46,-1]],
      arrows:[{d:[[93,62],[93,38],[86,40],[73,32]],t0:0,t1:3.8,c:"me"},{d:[[73,32],[46,-1]],t0:3.8,t1:4.6,c:"ball"}],
      bubbles:[{a:"me",txt:"Crochet !",t0:1.9,t1:2.8}],
      caps:[[0,1.8,"Le défenseur te bloque le long de la ligne…"],[1.8,5,"Crochet ! Tu coupes vers l'intérieur et tu tentes ta chance."]]}}
  ],
  exo:{title:"Le slalom éclair",min:8,steps:[
    "Aligne 5 objets à 2 pas d'écart.",
    "Slalom pied droit à l'aller, pied gauche au retour, petites touches.",
    "Au dernier objet : fais une feinte de corps, puis pousse le ballon loin devant et sprinte 5 mètres.",
    "6 allers-retours. Essaie d'aller un peu plus vite à chaque fois, sans perdre le ballon."]},
  quiz:[
    {q:"Devant le défenseur, quand faut-il accélérer ?",a:["Bien avant d'arriver sur lui","Juste après la feinte","Jamais"],ok:1,
     fb:"Oui ! Feinte, il bouge, et là tu ACCÉLÈRES."},
    {q:"Le défenseur bloque la ligne de touche. Tu fais…",a:["Un crochet vers l'intérieur","Je fonce dans lui","Je fais demi-tour et je pleure"],ok:0,
     fb:"Bien vu : le crochet, c'est l'arme parfaite."},
    {q:"Pendant ton dribble, le ballon doit rester…",a:["Très loin devant toi","Proche de ton pied","Derrière toi"],ok:1,
     fb:"Oui : ballon proche, le défenseur ne peut pas te le prendre."},
    {q:"Quand il y a beaucoup d'espace devant toi, tu…",a:["Fais de grandes touches de balle et tu cours","Fais des petits pas sur place","T'arrêtes"],ok:0,
     fb:"Exactement : espace libre = grandes touches, pleine vitesse !"},
    {q:"Une feinte, ça sert à…",a:["Tromper le défenseur","Faire rire le public","Perdre du temps"],ok:0,
     fb:"Oui ! Le défenseur part d'un côté, toi tu pars de l'autre."}],
  recap:["Je ralentis devant le défenseur.","Je fais une feinte.","Je pousse le ballon et j'accélère fort."],
  yt:["feinte de corps football tuto enfant","crochet intérieur football apprendre"]
},
{
  n:6, badge:"🎯", badgeName:"Le Sniper", title:"Le centre et la frappe",
  intro:"Arrivé près du but, l'ailier a 3 choix : centrer, donner en retrait, ou frapper.",
  steps:[
    {h:"Le centre", p:"Tu files jusqu'au bout du terrain, tu lèves la tête et tu envoies le ballon devant le but.",
     anim:{view:"half",dur:5.6,
      actors:[
        {id:"me",t:"me",k:[[0,90,50],[2.5,93,10]]},
        {id:"9",t:"mate",k:[[0,50,40],[3,52,18],[3.6,50,10]]},
        {id:"10",t:"mate",k:[[0,62,52],[3.6,62,24]]},
        {id:"d",t:"opp",k:[[0,56,30],[3,57,19]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3],[4,55,3]]}],
      ball:[[0,"me"],[2.5,"me"],[3.6,"9","air"],[4.2,46,-1]],
      arrows:[{d:[[90,50],[93,10]],t0:0,t1:2.5,c:"me"},{d:[[93,10],[50,10]],t0:2.5,t1:3.6,c:"ball"}],
      bubbles:[{a:"9",txt:"BUT !",t0:4.3,t1:5.6}],
      caps:[[0,2.5,"Tu files jusqu'au bout du terrain, presque sur la ligne."],[2.5,5.6,"Tu lèves la tête et tu centres devant le but. Ton attaquant marque !"]]}},
    {h:"Le centre en retrait", p:"Quand tout le monde court devant le but, la place libre est souvent derrière, vers le point de penalty.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,88,32],[1.8,88,6]]},
        {id:"9",t:"mate",k:[[0,50,30],[2,48,7]]},
        {id:"d",t:"opp",k:[[0,56,20],[2,50,9]]},
        {id:"10",t:"mate",k:[[0,62,46],[2.6,62,19]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3],[3,46,3]]}],
      ball:[[0,"me"],[1.8,"me"],[2.6,"10"],[3.3,54,-1]],
      arrows:[{d:[[88,6],[62,19]],t0:1.8,t1:2.6,c:"ball"}],
      bubbles:[{a:"10",txt:"BUT !",t0:3.4,t1:5}],
      caps:[[0,1.8,"Tu arrives au bout. Tout le monde court devant le but…"],[1.8,5,"…alors tu donnes en arrière à ton copain qui arrive. Il est seul pour frapper !"]]}},
    {h:"Rentrer et frapper", p:"Si tu as de la place, rentre vers le milieu et frappe vers le poteau le plus loin du gardien.",
     anim:{view:"half",dur:4.6,
      actors:[
        {id:"me",t:"me",k:[[0,90,40],[2,72,26]]},
        {id:"d",t:"opp",k:[[0,86,28],[2,82,24]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3],[2.6,55,3]]}],
      ball:[[0,"me"],[2,"me"],[2.8,42,-1]],
      arrows:[{d:[[90,40],[72,26]],t0:0,t1:2,c:"me"},{d:[[72,26],[42,-1]],t0:2,t1:2.8,c:"ball"}],
      caps:[[0,2,"Tu rentres vers le milieu avec le ballon…"],[2,4.6,"…et tu frappes avec les lacets, vers le poteau le plus loin du gardien."]]}}
  ],
  exo:{title:"La cible au mur",min:8,steps:[
    "Scotche une feuille (ou un carton) sur un mur, dans un coin bas : c'est la lucarne… du bas !",
    "À 6 grands pas, frappe avec les LACETS : pied d'appui à côté du ballon, la pointe du pied tendue vers le bas.",
    "10 frappes pied droit. Compte combien tu touches la cible.",
    "Bonus : conduis le ballon, rentre vers l'intérieur, et frappe sans t'arrêter. 5 fois."]},
  quiz:[
    {q:"Tu arrives près de la ligne de but adverse. D'abord…",a:["Je frappe tout de suite sans regarder","Je lève la tête pour voir mes copains","Je garde le ballon"],ok:1,
     fb:"Oui ! Lever la tête, c'est choisir la bonne solution."},
    {q:"Tout le monde est devant le but. Où est la place libre ?",a:["Derrière, vers le point de penalty","Dans les buts","Près du poteau de corner"],ok:0,
     fb:"Exact : c'est le centre en retrait !"},
    {q:"Pour une frappe forte, tu tapes avec…",a:["La pointe du pied","Les lacets","Le talon"],ok:1,
     fb:"Les lacets : puissant et précis !"},
    {q:"Pour une frappe précise, à ras de terre, tu tapes avec…",a:["L'intérieur du pied","Le talon","Le genou"],ok:0,
     fb:"Oui ! L'intérieur du pied, c'est la précision. Les lacets, c'est la puissance."},
    {q:"Ton pied d'appui (celui qui ne frappe pas) se place…",a:["À côté du ballon","Très loin derrière","Sur le ballon"],ok:0,
     fb:"Bravo : pied d'appui à côté du ballon, et tu frappes au milieu."}],
  recap:["Je lève la tête avant de centrer.","Le centre en retrait, c'est souvent la meilleure idée.","Je frappe avec les lacets, vers le poteau opposé."],
  yt:["centre en retrait football","frappe lacets enfant tuto football"]
},
{
  n:7, badge:"🛡️", badgeName:"Le Bouclier", title:"Défendre quand on perd le ballon",
  intro:"Perdre le ballon, ça arrive à tout le monde. Ce qui compte, c'est ce que tu fais juste après.",
  steps:[
    {h:"La règle des 5 secondes", p:"Juste après avoir perdu le ballon, tu fonces sur l'adversaire pour le gêner. Souvent, il rate sa passe.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,88,40],[0.7,88,40],[2,80,51]]},
        {id:"o",t:"opp",k:[[0,86,35],[0.7,86,38],[2,78,56]]},
        {id:"6",t:"mate",k:[[0,58,72],[3,66,66]]},{id:"b",t:"opp",k:[[0,50,60]]}],
      ball:[[0,"me"],[0.4,"me"],[0.7,"o"],[2,"o"],[2.6,68,64],[3.1,"6"],[5,"6"]],
      arrows:[{d:[[88,40],[80,51]],t0:0.7,t1:2,c:"me"}],
      bubbles:[{a:"me",txt:"Je presse !",t0:0.8,t1:2}],
      marks:[{x:66,y:76,txt:"✓",c:"good",t0:3.2,t1:99}],
      caps:[[0,0.8,"Aïe, tu perds le ballon."],[0.8,2.4,"Pas grave ! Tu fonces sur lui tout de suite."],[2.4,5,"Il panique et rate sa passe : ton copain récupère !"]]}},
    {h:"Entre lui et notre but", p:"Si tu n'as pas récupéré, tu reviens te placer entre l'adversaire et notre but, comme un bouclier.",
     anim:{view:"full",dur:5,
      actors:[
        {id:"o",t:"opp",k:[[0,70,60],[4,72,108]]},
        {id:"me",t:"me",k:[[0,86,32],[4,74,120]]},
        {id:"4",t:"mate",k:[[0,55,118],[4,58,122]]},{id:"g",t:"mate",lab:"G",k:[[0,50,146]]}],
      ball:[[0,"o"]],
      arrows:[{d:[[86,32],[74,120]],t0:0,t1:4,c:"me"}],
      marks:[{x:50,y:140,txt:"notre but",c:"info",t0:0,t1:99},{x:50,y:9,txt:"leur but",c:"info",t0:0,t1:99}],
      caps:[[0,2,"L'adversaire part vers notre but."],[2,5,"Tu sprintes pour te mettre entre lui et notre but. Comme un bouclier !"]]}}
  ],
  exo:{title:"Les navettes des 5 secondes",min:5,steps:[
    "Pose 2 objets à 10 grands pas.",
    "Au signal (« Perdu ! » crié par papa ou maman), sprinte jusqu'à l'autre objet, touche-le, reviens.",
    "Le plus vite possible : compte « 1, 2, 3, 4, 5 » dans ta tête.",
    "6 navettes, 30 secondes de repos entre chaque."]},
  quiz:[
    {q:"Tu viens de perdre le ballon. Que fais-tu ?",a:["Je baisse les bras","Je fonce pour le récupérer tout de suite","Je râle contre l'arbitre"],ok:1,
     fb:"Bravo ! Les 5 secondes juste après, c'est le meilleur moment pour récupérer."},
    {q:"Pour défendre, tu te places…",a:["Entre l'adversaire et notre but","Derrière l'adversaire","Loin de tout le monde"],ok:0,
     fb:"Oui, comme un bouclier devant notre but !"},
    {q:"Tu défends sur un adversaire qui a le ballon. Tu regardes…",a:["Le ballon","Ses bras","Le public"],ok:0,
     fb:"Oui : regarde le ballon, pas ses feintes !"},
    {q:"Ton copain va presser l'adversaire. Toi, tu…",a:["Couvres derrière lui, au cas où il est dribblé","Restes loin","Presses le même joueur collé à ton copain"],ok:0,
     fb:"Exactement : à deux, l'un presse, l'autre couvre."},
    {q:"Pour défendre, il vaut mieux être…",a:["Bien debout, genoux un peu pliés","Par terre","Les bras croisés"],ok:0,
     fb:"Bravo : debout et genoux pliés, tu réagis plus vite !"}],
  recap:["Ballon perdu : je presse tout de suite (5 secondes).","Sinon, je reviens vite.","Je me place entre l'adversaire et notre but."],
  yt:["pressing après perte de balle enfant","repli défensif ailier football"]
},
{
  n:8, badge:"📣", badgeName:"Le Capitaine", title:"Parler avec les copains",
  intro:"Une équipe qui se parle joue mieux. Quelques mots suffisent, mais il faut les dire fort !",
  steps:[
    {h:"« Seul ! »", p:"Tu es libre ? Dis-le pour que ton copain te voie.",
     anim:{view:"half",dur:4.6,
      actors:[
        {id:"me",t:"me",k:[[0,88,46],[1,90,36]]},
        {id:"6",t:"mate",k:[[0,50,62]]},{id:"a",t:"opp",k:[[0,60,46]]},{id:"b",t:"opp",k:[[0,42,52],[1.6,47,58]]}],
      ball:[[0,"6"],[1.8,"6"],[2.8,"me"],[4.6,"me"]],
      arrows:[{d:[[50,62],[90,36]],t0:1.8,t1:2.8,c:"ball"}],
      bubbles:[{a:"me",txt:"Seul !",t0:0.6,t1:2.2}],
      caps:[[0,1.8,"Tu es libre ? Dis-le fort !"],[1.8,4.6,"Ton copain t'entend et te fait la passe."]]}},
    {h:"« Derrière ! »", p:"Un adversaire arrive dans le dos d'un copain ? Préviens-le.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"6",t:"mate",k:[[0,55,55]]},{id:"o",t:"opp",k:[[0,45,72],[2.2,52,60],[3.4,56,57]]},
        {id:"me",t:"me",k:[[0,88,46]]}],
      ball:[[0,"6"],[2.4,"6"],[3.2,"me"],[5,"me"]],
      arrows:[{d:[[45,72],[52,60]],t0:0,t1:2.2,c:"opp"},{d:[[55,55],[88,46]],t0:2.4,t1:3.2,c:"ball"}],
      bubbles:[{a:"me",txt:"Derrière !",t0:1,t1:2.4}],
      caps:[[0,1,"Un adversaire arrive dans le dos de ton copain. Il ne le voit pas !"],[1,5,"Tu cries « Derrière ! » : il joue vite et te donne le ballon."]]}},
    {h:"Encourager", p:"Un copain rate ? On l'encourage. Ça donne de la force à toute l'équipe.",
     anim:{view:"half",dur:4.4,
      actors:[
        {id:"9",t:"mate",k:[[0,50,24]]},{id:"me",t:"me",k:[[0,84,34],[1.2,70,30]]},{id:"6",t:"mate",k:[[0,46,56]]},
        {id:"g",t:"opp",lab:"G",k:[[0,50,3]]}],
      ball:[[0,"9"],[0.3,"9"],[1,70,-1]],
      bubbles:[{a:"9",txt:"Raté…",t0:0.9,t1:1.8},{a:"me",txt:"Pas grave, la prochaine !",t0:1.8,t1:4.4},{a:"6",txt:"Allez !",t0:2.4,t1:4.4}],
      caps:[[0,1.8,"Ton attaquant rate son tir…"],[1.8,4.4,"On l'encourage : une équipe qui se parle gagne plus !"]]}}
  ],
  exo:{title:"Le jeu des mots magiques",min:5,steps:[
    "Joue avec papa, maman ou un copain, avec un ballon.",
    "Il crie un mot, tu fais l'action : « Seul ! » = tu tends la main et tu reçois. « Derrière ! » = tu joues vite en une touche. « Tourne ! » = tu contrôles et tu te retournes.",
    "Puis on inverse : c'est TOI qui cries les mots.",
    "5 minutes, et on rigole !"]},
  quiz:[
    {q:"Ton copain a un adversaire dans le dos et ne le voit pas. Tu cries…",a:["« Passe ! »","« Derrière ! »","Rien"],ok:1,
     fb:"Oui ! « Derrière ! » le prévient du danger."},
    {q:"Un copain rate une occasion. Tu dis…",a:["« Nul ! »","Rien du tout","« Pas grave, la prochaine ! »"],ok:2,
     fb:"Super, tu es un vrai capitaine !"},
    {q:"Tu es seul et tu veux le ballon. Tu cries…",a:["« Seul ! » ou ton prénom","« Au secours ! »","Rien"],ok:0,
     fb:"Oui : on donne une info courte et claire."},
    {q:"Ton copain a le ballon et personne derrière lui. Tu lui cries…",a:["« Derrière ! »","« Tourne ! »","« Arrête ! »"],ok:1,
     fb:"Bien joué : « Tourne ! » veut dire qu'il est libre de se retourner."},
    {q:"Quand l'arbitre te parle, tu…",a:["Lui réponds poliment","Te moques de lui","Pars sans écouter"],ok:0,
     fb:"Bravo : on respecte toujours l'arbitre."}],
  recap:["« Seul ! » quand je suis libre.","« Derrière ! » pour prévenir un copain.","J'encourage toujours mes coéquipiers."],
  yt:["communication football enfant","mots à dire sur un terrain de foot"]
},
{
  n:9, badge:"🌈", badgeName:"L'Arc-en-ciel", title:"Les 3 centres de l'ailier",
  intro:"Centrer, ce n'est pas taper au hasard devant le but. Il existe 3 centres : à toi de choisir le bon.",
  steps:[
    {h:"Le centre en retrait", p:"Quand les défenseurs reculent vers leur but, passe le ballon EN ARRIÈRE, au sol, vers le point de penalty. Ton copain arrive lancé.",
     anim:{view:"half",dur:5.6,
      actors:[
        {id:"me",t:"me",k:[[0,86,50],[2.4,88,13]]},
        {id:"9",t:"mate",k:[[0,52,30],[2.4,58,7]]},{id:"7",t:"mate",k:[[0,38,46],[3,50,20]]},
        {id:"a",t:"opp",k:[[0,60,27],[2.4,57,9]]},{id:"b",t:"opp",k:[[0,80,30],[2.4,84,15]]},
        {id:"g",t:"opp",lab:"G",k:[[0,50,2],[2.4,56,2]]}],
      ball:[[0,"me"],[2.4,"me"],[3,"7"],[3.6,"7"],[4.2,46,-1]],
      zones:[{r:[41,14,18,11],c:"good",t0:2,t1:99,o:.25}],
      arrows:[{d:[[90,10],[52,17]],t0:2.4,t1:3,c:"ball"},{d:[[52,17],[46,-1]],t0:3.6,t1:4.2,c:"ball"}],
      bubbles:[{a:"7",txt:"BUT !",t0:4.3,t1:5.6}],
      caps:[[0,2.4,"Tu files jusqu'au bout. Les défenseurs reculent vers leur but…"],[2.4,5.6,"…alors tu passes EN ARRIÈRE, au sol, vers le point de penalty. Ton copain arrive lancé : BUT !"]]}},
    {h:"Le centre au premier poteau", p:"Ton attaquant fonce vers le poteau le plus proche de toi. Centre tendu et fort : il n'a qu'à pousser le ballon.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,86,42],[2.2,88,20]]},
        {id:"9",t:"mate",k:[[0,48,26],[2.2,58,12],[2.9,58,6]]},
        {id:"a",t:"opp",k:[[0,52,18],[2.9,53,10]]},{id:"g",t:"opp",lab:"G",k:[[0,50,2],[2.9,52,2]]}],
      ball:[[0,"me"],[2.2,"me"],[2.9,"9"],[3.5,54,-1]],
      arrows:[{d:[[90,17],[60,3]],t0:2.2,t1:2.9,c:"ball"}],
      bubbles:[{a:"9",txt:"Je coupe !",t0:1,t1:2.6},{a:"9",txt:"BUT !",t0:3.6,t1:5}],
      caps:[[0,2.2,"Ton attaquant fonce vers le premier poteau, celui qui est de ton côté."],[2.2,5,"Centre tendu, fort et au ras du sol : il pousse le ballon au fond !"]]}},
    {h:"Le centre au second poteau", p:"Ton attaquant est entouré ? Lève la tête : un copain arrive peut-être de l'autre côté. Centre en l'air, loin, au second poteau.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,86,42],[2,88,22]]},
        {id:"9",t:"mate",k:[[0,52,26],[3,56,11]]},{id:"7",t:"mate",k:[[0,20,42],[3,36,10]]},
        {id:"a",t:"opp",k:[[0,56,19],[3,58,9]]},{id:"b",t:"opp",k:[[0,44,22],[3,50,11]]},
        {id:"g",t:"opp",lab:"G",k:[[0,50,2],[2.2,57,2],[3,50,2]]}],
      ball:[[0,"me"],[2,"me"],[3,"7","air"],[3.6,40,-1]],
      arrows:[{d:[[90,19],[38,7]],t0:2,t1:3,c:"ball"}],
      bubbles:[{a:"7",txt:"BUT !",t0:3.7,t1:5}],
      caps:[[0,2,"Lève la tête : ton attaquant est entouré de défenseurs…"],[2,5,"…alors centre en l'air au second poteau, pour le copain qui arrive de l'autre côté !"]]}}
  ],
  exo:{title:"Les 3 centres",min:7,steps:[
    "2 plots au fond du jardin = le but. 1 plot devant = le point de penalty. Tu pars du côté droit, ballon au pied.",
    "Centre en retrait, au sol, vers le plot du penalty : 5 fois.",
    "Centre fort au premier poteau (le plus proche de toi) : 5 fois.",
    "Centre en l'air vers le poteau le plus loin : 5 fois.",
    "Lève TOUJOURS la tête avant de centrer !"]},
  quiz:[
    {q:"Les défenseurs reculent tous vers leur but. Quel centre ?",a:["Le centre en retrait, au sol","Un centre en l'air au milieu des défenseurs","Je tire du coin"],ok:0,
     fb:"Oui ! Le ballon va là où les défenseurs ne sont plus."},
    {q:"Juste avant de centrer, tu dois…",a:["Fermer les yeux et taper","Lever la tête pour voir les copains","Attendre l'arbitre"],ok:1,
     fb:"Exactement : on regarde d'abord, on centre ensuite."},
    {q:"Les défenseurs sont bien placés et ton attaquant est grand. Quel centre ?",a:["Un centre en l'air","Pas de centre","Un tir du coin"],ok:0,
     fb:"Oui : un centre en l'air, ton attaquant peut le reprendre de la tête."},
    {q:"Où vise-t-on souvent un centre ?",a:["Le second poteau ou le point de penalty","Le poteau de corner","Les tribunes"],ok:0,
     fb:"Exactement : là où tes copains arrivent en courant."},
    {q:"Ton centre a été raté. Tu…",a:["Baisses les bras","Te replaces vite pour défendre","Te disputes avec ton copain"],ok:1,
     fb:"Bravo : un raté, ça arrive. Le plus important, c'est la suite !"}],
  recap:["Défenseurs qui reculent : centre en retrait.","Attaquant qui coupe : centre tendu au premier poteau.","Attaquant entouré : centre en l'air au second poteau."],
  yt:["centre en retrait football","apprendre à centrer football enfant"]
},
{
  n:10, badge:"🦶", badgeName:"Le Deux-Pieds", title:"Le pied gauche aussi",
  intro:"Un ailier qui joue des deux pieds, c'est un cauchemar pour les défenseurs : ils ne savent jamais de quel côté tu vas partir.",
  steps:[
    {h:"Quand le défenseur ferme à droite", p:"Le défenseur te bloque la ligne ? Rentre vers l'intérieur et frappe ou passe du pied gauche, sans perdre de temps.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,88,50],[1.8,88,32],[2.5,74,26],[3.1,66,22]]},
        {id:"a",t:"opp",k:[[0,88,18],[1.8,90,27],[2.5,84,25],[3.1,78,22]]},
        {id:"g",t:"opp",lab:"G",k:[[0,50,2],[3.4,55,2]]}],
      ball:[[0,"me"],[3.1,"me"],[3.7,44,-1]],
      arrows:[{d:[[88,50],[88,32],[66,22]],t0:0,t1:3.1,c:"me"},{d:[[68,19],[44,-1]],t0:3.1,t1:3.7,c:"ball"}],
      bubbles:[{a:"me",txt:"Pied gauche !",t0:2.9,t1:4.4}],
      caps:[[0,1.8,"Le défenseur te bloque la ligne : impossible d'aller tout droit."],[1.8,3.1,"Tu rentres vers l'intérieur…"],[3.1,5,"…et tu frappes du pied GAUCHE, sans perdre de temps !"]]}},
    {h:"La passe du gauche", p:"Ton copain est à ta gauche ? Passe avec l'intérieur du pied gauche : c'est plus rapide que de remettre le ballon sur ton pied droit.",
     anim:{view:"half",dur:4.5,
      actors:[
        {id:"me",t:"me",k:[[0,80,46]]},
        {id:"6",t:"mate",k:[[0,36,52],[1.4,32,46]]},
        {id:"a",t:"opp",k:[[0,92,38],[1.4,85,43]]}],
      ball:[[0,"me"],[1.4,"me"],[2.2,"6"],[4.5,"6"]],
      arrows:[{d:[[82,43],[35,43]],t0:1.4,t1:2.2,c:"ball"}],
      bubbles:[{a:"me",txt:"Gauche !",t0:1,t1:2.2}],
      caps:[[0,1.4,"Un adversaire arrive sur ta droite, ton copain est à gauche…"],[1.4,4.5,"…passe tout de suite avec l'intérieur du pied GAUCHE !"]]}}
  ],
  exo:{title:"La semaine du pied gauche",min:6,steps:[
    "Conduis le ballon autour du jardin, seulement du pied gauche.",
    "20 passes contre un mur du pied gauche (intérieur du pied).",
    "10 frappes du pied gauche dans une porte de 2 plots.",
    "Astuce : la précision d'abord, la force ensuite."]},
  quiz:[
    {q:"Le défenseur te bloque le côté droit. Tu fais quoi ?",a:["Je force tout droit","Je rentre et je joue du pied gauche","Je m'arrête"],ok:1,
     fb:"Bravo ! Les deux pieds, c'est deux fois plus de solutions."},
    {q:"Pour devenir fort du pied gauche, il faut…",a:["Ne jamais l'utiliser","S'entraîner un peu tous les jours","Avoir de la chance"],ok:1,
     fb:"Oui : 5 minutes par jour, et dans un mois tu verras la différence !"},
    {q:"Pour faire une passe du pied gauche, ton pied d'appui (droit) se met…",a:["À côté du ballon","Sur le ballon","Très loin"],ok:0,
     fb:"Oui : pied d'appui à côté du ballon, comme avec le pied droit."},
    {q:"Pourquoi c'est bien d'avoir deux bons pieds ?",a:["Le défenseur ne sait pas de quel côté tu vas partir","Pour avoir deux chaussures","Ça ne sert à rien"],ok:0,
     fb:"Exactement : avec deux pieds, tu es beaucoup plus dur à arrêter !"},
    {q:"À l'entraînement au jardin, avec le pied gauche…",a:["Je ne fais rien","Je fais un peu de jongles, passes et conduites","Je joue seulement du droit"],ok:1,
     fb:"Bravo : un peu de pied gauche à chaque séance, et il deviendra fort."}],
  recap:["Défenseur à droite : je rentre et je joue du gauche.","Copain à gauche : passe du pied gauche.","Un peu de pied gauche tous les jours."],
  yt:["exercice pied faible football enfant","frappe pied gauche football"]
},
{
  n:11, badge:"🧱", badgeName:"Le Mur", title:"Jouer dos au but",
  intro:"Parfois tu reçois le ballon dos au but adverse, avec un défenseur collé derrière toi. Pas de panique : il y a 3 solutions.",
  steps:[
    {h:"Protéger le ballon", p:"Mets-toi entre l'adversaire et le ballon : genoux pliés, bras écartés (sans pousser), ballon loin de lui.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,80,42],[1.6,80,42],[3.2,83,42]]},
        {id:"a",t:"opp",k:[[0,80,34],[1.6,79,36],[3.2,82,36]]},
        {id:"6",t:"mate",k:[[0,55,64]]}],
      ball:[[0,"6"],[0.6,"6"],[1.4,"me"],[5,"me"]],
      arrows:[{d:[[58,61],[82,39]],t0:0.6,t1:1.4,c:"ball"}],
      bubbles:[{a:"me",txt:"Je protège !",t0:1.6,t1:4.2}],
      caps:[[0,1.4,"Ton copain te passe le ballon. Un adversaire est collé dans ton dos."],[1.4,5,"Tu te mets entre lui et le ballon. Il ne peut pas l'attraper !"]]}},
    {h:"Remiser en une touche", p:"Un copain arrive face au jeu ? Redonne-lui le ballon tout de suite, en une touche. Lui, il voit le but !",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,80,42]]},
        {id:"a",t:"opp",k:[[0,80,35]]},
        {id:"6",t:"mate",k:[[0,58,64],[1.4,62,52],[2.4,66,40],[3.2,66,34]]}],
      ball:[[0,"6"],[0.6,"6"],[1.3,"me"],[1.6,"me"],[2.4,"6"],[3.2,"6"],[3.8,52,-1]],
      bubbles:[{a:"me",txt:"Une touche !",t0:1.3,t1:2.5},{a:"6",txt:"BUT !",t0:3.9,t1:5}],
      caps:[[0,1.3,"Tu reçois dos au but, l'adversaire te colle…"],[1.3,2.4,"…tu redonnes le ballon EN UNE TOUCHE à ton copain qui arrive…"],[2.4,5,"…il est face au but : il frappe !"]]}},
    {h:"Se retourner si tu es seul", p:"Personne dans ton dos ? Ton copain te crie « Tourne ! ». Contrôle en te retournant et fonce vers le but.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,80,42],[1.4,80,42],[1.9,79,39],[3.4,70,16]]},
        {id:"a",t:"opp",k:[[0,58,22],[3.4,62,14]]},
        {id:"6",t:"mate",k:[[0,56,64]]}],
      ball:[[0,"6"],[0.4,"6"],[1.2,"me"],[3.4,"me"],[4,52,-1]],
      bubbles:[{a:"6",txt:"Tourne !",t0:0.6,t1:1.8}],
      caps:[[0,1.2,"Personne dans ton dos ? Ton copain te crie « Tourne ! »"],[1.2,5,"Tu contrôles en te retournant et tu fonces vers le but !"]]}}
  ],
  exo:{title:"Le mur avec papa",min:5,steps:[
    "Papa (ou maman) se met juste derrière toi. Toi, tu es dos à lui, face à un mur.",
    "Passe contre le mur. Quand le ballon revient, contrôle-le en te mettant entre papa et le ballon.",
    "Garde le ballon en comptant jusqu'à 5, puis repasse au mur en une touche.",
    "10 fois. Papa pousse un tout petit peu, sans faire tomber !"]},
  quiz:[
    {q:"Un adversaire te colle dans le dos. Tu…",a:["Te mets entre lui et le ballon","Lui laisses le ballon","Te retournes en le bousculant"],ok:0,
     fb:"Oui ! Ton corps est un mur entre lui et le ballon."},
    {q:"Ton copain crie « Tourne ! ». Ça veut dire…",a:["Il y a un adversaire derrière toi","Tu es seul, tu peux te retourner","Tu dois tourner en rond"],ok:1,
     fb:"Exactement : personne derrière, tu te retournes et tu attaques."},
    {q:"Dos au but, tu reçois le ballon. Ton corps…",a:["Protège le ballon, entre l'adversaire et lui","Se met de côté","Saute en l'air"],ok:0,
     fb:"Oui : ton corps est un bouclier, l'adversaire ne voit pas le ballon."},
    {q:"Une remise, c'est…",a:["Redonner le ballon à un copain qui arrive face au jeu","Remettre son maillot","Arrêter le match"],ok:0,
     fb:"Exactement : tu remets à un copain qui voit le but."},
    {q:"Dos au but, tes bras…",a:["S'écartent un peu pour sentir l'adversaire, sans pousser","Poussent fort l'adversaire","Restent dans le dos"],ok:0,
     fb:"Bravo : les bras t'aident à sentir où il est, mais on ne pousse pas !"}],
  recap:["Défenseur dans le dos : je protège le ballon.","Copain face au jeu : je remise en une touche.","« Tourne ! » : je me retourne et j'attaque."],
  yt:["protéger le ballon dos au but enfant","remise en une touche football"]
},
{
  n:12, badge:"🚧", badgeName:"La Barrière", title:"Défendre face au latéral",
  intro:"Quand l'adversaire attaque de ton côté, c'est souvent son latéral (son défenseur de côté) qui monte. Toi, l'ailier, tu es le premier à le gêner.",
  steps:[
    {h:"Je reviens entre lui et notre but", p:"Reviens en passant par l'intérieur, et place-toi entre lui et ton but. Il ne peut plus aller tout droit.",
     anim:{view:"half",dur:5,
      actors:[
        {id:"me",t:"me",k:[[0,82,26],[1,74,40],[2.4,86,56]]},
        {id:"l",t:"opp",k:[[0,90,36],[2.4,90,46]]},
        {id:"6",t:"mate",k:[[0,58,70]]}],
      ball:[[0,"l"]],
      arrows:[{d:[[82,26],[74,40],[86,56]],t0:0,t1:2.4,c:"me"}],
      marks:[{x:50,y:86,txt:"↓ notre but",c:"info",t0:0,t1:99}],
      caps:[[0,2.4,"Le latéral adverse a le ballon. Tu reviens… en passant par l'intérieur !"],[2.4,5,"Te voilà entre lui et ton but. Il ne peut plus aller tout droit."]]}},
    {h:"Je le pousse vers la touche", p:"Place-toi un peu vers l'intérieur : la seule route qui lui reste, c'est le long de la ligne. Ne plonge pas, accompagne-le.",
     anim:{view:"half",dur:5.6,
      actors:[
        {id:"me",t:"me",k:[[0,84,58],[1.6,86,60],[3,91,66]]},
        {id:"l",t:"opp",k:[[0,90,46],[1.6,94,54],[3,97,62],[3.6,97,64]]},
        {id:"6",t:"mate",k:[[0,60,72],[3,74,66]]}],
      ball:[[0,"l"],[3,"l"],[3.6,104,63]],
      marks:[{x:84,y:78,txt:"✓",c:"good",t0:3.7,t1:99}],
      bubbles:[{a:"me",txt:"Touche pour nous !",t0:3.8,t1:5.6}],
      caps:[[0,1.6,"Tu te places un peu à l'intérieur : la seule route libre, c'est le long de la touche."],[1.6,3.6,"Tu l'accompagnes sans plonger, sur la pointe des pieds…"],[3.6,5.6,"…le ballon sort : touche pour nous !"]]}}
  ],
  exo:{title:"Le miroir",min:5,steps:[
    "2 plots derrière toi = la ligne à protéger. Papa (ou un copain) a le ballon, face à toi.",
    "Il essaie de passer la ligne en conduite. Toi, tu restes face à lui, en pas chassés.",
    "Ne plonge pas ! Pousse-le vers le côté, jamais vers le milieu.",
    "30 secondes à chaque fois, 6 fois. Puis on échange les rôles !"]},
  quiz:[
    {q:"Pour défendre sur le latéral, tu te places…",a:["Entre lui et notre but","Derrière lui","Très loin de lui"],ok:0,
     fb:"Oui ! Entre lui et ton but, il ne peut plus avancer tout droit."},
    {q:"Tu le pousses vers…",a:["Le milieu du terrain","La ligne de touche","Notre but"],ok:1,
     fb:"Bravo : vers la touche, il n'a presque plus de place."},
    {q:"Le latéral arrive vite avec le ballon. Tu…",a:["Te jettes tout de suite","Recules en restant face à lui","Lui tournes le dos"],ok:1,
     fb:"Oui : patience ! Tu recules face à lui et tu attends le bon moment."},
    {q:"Quand peux-tu essayer de prendre le ballon ?",a:["Quand il le pousse un peu trop loin de son pied","Jamais","Quand il te regarde"],ok:0,
     fb:"Exactement : ballon trop loin de son pied = c'est le moment !"},
    {q:"Après avoir récupéré le ballon, tu…",a:["Le gardes les yeux fermés","Lèves la tête et passes ou attaques","Le donnes à l'adversaire"],ok:1,
     fb:"Bravo : ballon récupéré, on repart à l'attaque !"}],
  recap:["Je reviens par l'intérieur.","Je me place entre lui et notre but.","Je le pousse vers la touche, sans plonger."],
  yt:["défendre en un contre un enfant football","repli défensif ailier football"]
},
{
  n:13, badge:"🙌", badgeName:"Le Lanceur", title:"La touche qui fait mal",
  intro:"L'ailier droit tire beaucoup de touches. Une touche bien faite, c'est une attaque qui commence !",
  steps:[
    {h:"Lancer dans les pieds", p:"Ton copain fait une feinte : il part, puis revient vers toi. Lance vite, dans ses pieds. Deux mains, ballon derrière la tête, pieds au sol !",
     anim:{view:"half",dur:4.6,
      actors:[
        {id:"me",t:"me",k:[[0,101,40]]},
        {id:"9",t:"mate",k:[[0,84,30],[1,82,23],[1.8,88,36]]},
        {id:"a",t:"opp",k:[[0,84,26],[1,83,21],[1.8,85,27]]}],
      ball:[[0,"me"],[1.8,"me"],[2.5,"9","air"],[4.6,"9"]],
      bubbles:[{a:"me",txt:"Deux mains !",t0:0.2,t1:1.8}],
      caps:[[0,1.8,"Ton copain fait une feinte : il part, puis revient vers toi."],[1.8,4.6,"Tu lances vite, dans ses pieds. Deux mains, ballon derrière la tête, pieds au sol !"]]}},
    {h:"Lance et redemande", p:"Après ta touche, ne reste pas dehors ! Rentre vite sur le terrain : ton copain te redonne le ballon devant.",
     anim:{view:"half",dur:5.6,
      actors:[
        {id:"me",t:"me",k:[[0,101,44],[1.4,101,44],[2.2,96,38],[3.8,90,22]]},
        {id:"9",t:"mate",k:[[0,88,36],[1.3,88,38]]},
        {id:"a",t:"opp",k:[[0,86,32],[1.4,87,35]]}],
      ball:[[0,"me"],[0.6,"me"],[1.3,"9","air"],[2.2,"9"],[3,92,26],[3.8,"me"],[5.6,"me"]],
      arrows:[{d:[[96,38],[90,22]],t0:2.2,t1:3.8,c:"me"}],
      bubbles:[{a:"me",txt:"Redonne !",t0:1.4,t1:2.4}],
      caps:[[0,1.3,"Tu lances la touche à ton copain…"],[1.3,2.4,"…tu rentres vite sur le terrain…"],[2.4,5.6,"…il te redonne le ballon devant : tu es parti !"]]}}
  ],
  exo:{title:"10 touches parfaites",min:5,steps:[
    "Pieds écartés, les deux pieds bien au sol.",
    "Ballon tenu à deux mains, il part de DERRIÈRE la tête.",
    "Vise les pieds de papa (ou un plot) à 5 grands pas.",
    "10 touches : papa compte les parfaites. Ensuite, recule d'un pas !"]},
  quiz:[
    {q:"Pendant une touche, tes pieds…",a:["Restent tous les deux au sol","Sautent","Un seul reste au sol"],ok:0,
     fb:"Oui ! Si un pied décolle, la touche est pour l'adversaire."},
    {q:"Après ta touche, tu…",a:["Restes dehors","Rentres vite pour redemander le ballon","Vas boire"],ok:1,
     fb:"Bravo : lance et redemande, c'est une arme !"},
    {q:"Le ballon doit partir de…",a:["Derrière la tête, avec les deux mains","D'une seule main","Devant le ventre"],ok:0,
     fb:"Oui ! Deux mains, et le ballon part de derrière la tête."},
    {q:"Tu lances la touche vers…",a:["Un copain libre, dans ses pieds","Un copain bien marqué","Le ciel"],ok:0,
     fb:"Exactement : vers le copain libre, pour qu'il contrôle facilement."},
    {q:"Faut-il faire la touche vite ?",a:["Oui, avant que l'adversaire se replace","Non, il faut attendre longtemps"],ok:0,
     fb:"Bravo : une touche rapide surprend l'adversaire !"}],
  recap:["Deux mains, ballon derrière la tête, pieds au sol.","Je lance vite, dans les pieds.","Je rentre et je redemande le ballon."],
  yt:["comment faire une touche football enfant","combinaison sur touche football"]
},
{
  n:14, pos:"att", badge:"🦁", badgeName:"Le Lion", title:"Le rôle de l'attaquant",
  intro:"Tu es le joueur le plus près du but adverse. Ton travail : marquer, faire marquer… et gêner les défenseurs.",
  steps:[
    {h:"Le plus haut de l'équipe", p:"Quand ton équipe a le ballon, tu restes devant, entre les défenseurs adverses, prêt à recevoir.",
     anim:{view:"half",dur:5.6,
      zones:[{r:[30,4,40,26],c:"good",t0:1,t1:99,o:.2}],
      actors:[{id:"me",t:"me",k:[[0,50,46],[2,52,24]]},{id:"6",t:"mate",k:[[0,46,72]]},{id:"7",t:"mate",k:[[0,86,50]]},
        {id:"a",t:"opp",k:[[0,38,26]]},{id:"b",t:"opp",k:[[0,64,26]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3],[5,46,3]]}],
      ball:[[0,"6"],[2.2,"6"],[3.1,"me"],[3.6,"me"],[4.3,56,-1]],
      arrows:[{d:[[50,46],[52,24]],t0:0,t1:2,c:"me"},{d:[[46,72],[52,24]],t0:2.2,t1:3.1,c:"ball"}],
      bubbles:[{a:"me",txt:"BUT !",t0:4.4,t1:5.6}],
      caps:[[0,2.2,"Ton équipe a le ballon : tu montes tout devant, entre les défenseurs."],[2.2,5.6,"La passe arrive, tu es près du but : BUT !"]]}},
    {h:"On perd le ballon : je gêne", p:"Tu es le premier défenseur ! Quand l'adversaire a le ballon, tu cours vers son défenseur pour le gêner.",
     anim:{view:"half",dur:5,
      actors:[{id:"me",t:"me",k:[[0,50,26],[2.2,44,13]]},{id:"a",t:"opp",k:[[0,40,10]]},{id:"b",t:"opp",k:[[0,66,12]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3]]}],
      ball:[[0,"a"],[2.6,"a"],[3.1,"me"],[5,"me"]],
      arrows:[{d:[[50,26],[44,13]],t0:0,t1:2.2,c:"me"}],bubbles:[{a:"me",txt:"À moi !",t0:3.1,t1:5}],
      caps:[[0,2.2,"L'adversaire a le ballon : tu fonces sur son défenseur…"],[2.2,5,"…il panique, et tu récupères le ballon tout près du but !"]]}},
    {h:"Je reste prêt pour la contre-attaque", p:"Quand ton équipe défend près de son but, tu ne descends pas tout en bas : tu restes vers le milieu, prêt à partir.",
     anim:{view:"full",dur:5,
      actors:[{id:"me",t:"me",k:[[0,50,70],[3.4,58,40]]},{id:"4",t:"mate",k:[[0,46,122]]},{id:"o",t:"opp",k:[[0,54,112]]},{id:"x",t:"opp",k:[[0,40,80]]}],
      ball:[[0,"o"],[1,"o"],[1.4,"4"],[1.8,"4"],[3,"me","air"],[5,"me"]],
      arrows:[{d:[[50,70],[58,40]],t0:1.8,t1:3.4,c:"me"}],
      caps:[[0,1.8,"Ton copain récupère le ballon près de notre but…"],[1.8,5,"…toi, tu étais prêt au milieu : il te lance, contre-attaque !"]]}}
  ],
  exo:{title:"Sprint et frappe",min:6,steps:[
    "Pose 2 plots pour faire un but (ou utilise un vrai but).",
    "Place le ballon à 12 grands pas du but. Toi, recule de 5 pas derrière.",
    "Au signal (papa, ou tu comptes « 3, 2, 1 »), sprinte, et frappe sans arrêter le ballon.",
    "10 fois. Compte tes buts !"]},
  quiz:[
    {q:"Ton équipe a le ballon. Où te places-tu ?",a:["Tout devant, entre les défenseurs adverses","Dans notre surface","Sur le banc"],ok:0,fb:"Oui ! L'attaquant est le joueur le plus haut, prêt à recevoir."},
    {q:"Le défenseur adverse a le ballon. Tu…",a:["Le regardes","Cours le gêner","Rentres au vestiaire"],ok:1,fb:"Bravo : l'attaquant est le premier défenseur de l'équipe !"},
    {q:"Le travail de l'attaquant, c'est…",a:["Seulement marquer","Marquer, faire marquer et gêner les défenseurs","Garder les buts"],ok:1,fb:"Exactement : un attaquant complet fait tout ça !"},
    {q:"Ton équipe défend près de son but. L'attaquant…",a:["Reste vers le milieu, prêt pour la contre-attaque","Descend dans les buts","Part s'asseoir"],ok:0,fb:"Oui : tu restes prêt à recevoir le ballon pour repartir vite."},
    {q:"Tu rates une occasion. Tu…",a:["Pleures","Oublies vite et te prépares pour la prochaine","Arrêtes de tirer"],ok:1,fb:"Bravo : les grands buteurs ratent aussi. Ils retentent toujours !"}],
  recap:["Je suis le plus haut de l'équipe.","On perd le ballon : je gêne le défenseur.","Je rate ? Pas grave, je retente !"],
  yt:["rôle attaquant football enfant","avant-centre foot à 8 conseils"]
},
{
  n:15, pos:"att", badge:"🦊", badgeName:"Le Renard", title:"Se démarquer devant le but",
  intro:"Un bon attaquant ne reste pas collé à son défenseur. Il bouge pour se retrouver seul.",
  steps:[
    {h:"L'appel en profondeur", p:"Tu pars dans l'espace DERRIÈRE les défenseurs, au moment où ton copain va passer. Attention au hors-jeu : pars au moment de la passe.",
     anim:{view:"half",dur:5.4,
      actors:[{id:"me",t:"me",k:[[0,52,30],[1.2,52,30],[3,50,10]]},{id:"6",t:"mate",k:[[0,50,62]]},
        {id:"a",t:"opp",k:[[0,40,28],[3,44,18]]},{id:"b",t:"opp",k:[[0,62,28],[3,58,18]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3],[3.4,50,7]]}],
      ball:[[0,"6"],[1.2,"6"],[2.8,50,12],[3,"me"],[3.6,"me"],[4.2,44,-1]],
      arrows:[{d:[[52,30],[50,10]],t0:1.2,t1:3,c:"me"},{d:[[50,62],[50,12]],t0:1.2,t1:2.8,c:"ball"}],
      bubbles:[{a:"me",txt:"BUT !",t0:4.3,t1:5.4}],
      caps:[[0,1.2,"Tu es entre les deux défenseurs, ton copain lève la tête…"],[1.2,3,"…au moment de la passe, tu files derrière eux !"],[3,5.4,"Seul face au gardien : BUT !"]]}},
    {h:"Le décrochage", p:"Parfois, tu viens au-devant du ballon pour le recevoir dans les pieds, puis tu le donnes à un copain.",
     anim:{view:"half",dur:5,
      actors:[{id:"me",t:"me",k:[[0,50,22],[1.6,50,42]]},{id:"a",t:"opp",k:[[0,50,16],[1.6,50,32]]},{id:"6",t:"mate",k:[[0,40,70]]},{id:"7",t:"mate",k:[[0,86,50],[3.6,88,24]]}],
      ball:[[0,"6"],[1.6,"6"],[2.3,"me"],[2.7,"me"],[3.6,"7"],[5,"7"]],
      arrows:[{d:[[50,22],[50,42]],t0:0,t1:1.6,c:"me"},{d:[[50,42],[88,24]],t0:2.7,t1:3.6,c:"ball"}],
      caps:[[0,1.6,"Tu viens au-devant du ballon, le défenseur te suit…"],[1.6,5,"…et ça libère de la place pour ton ailier : passe !"]]}}
  ],
  exo:{title:"Le départ au signal",min:5,steps:[
    "Papa se place avec le ballon à 15 grands pas de toi. Toi, tu es face à lui.",
    "Tu fais 2 petits pas vers lui, puis tu pars en sprint vers l'arrière, sur le côté.",
    "Papa te passe le ballon dans la course : contrôle et frappe dans le but (2 plots).",
    "10 fois, en changeant de côté à chaque fois."]},
  quiz:[
    {q:"Un « appel en profondeur », c'est…",a:["Courir dans l'espace derrière les défenseurs","Appeler sa maman","Reculer vers son but"],ok:0,fb:"Oui ! Tu files derrière les défenseurs pour recevoir face au but."},
    {q:"Quand dois-tu partir pour ne pas être hors-jeu ?",a:["Bien avant la passe","Au moment où ton copain fait la passe","Jamais"],ok:1,fb:"Exactement : tu pars quand ton copain frappe le ballon."},
    {q:"Pourquoi venir au-devant du ballon (décrocher) ?",a:["Pour le recevoir dans les pieds et libérer de la place","Pour se reposer","Pour aider le gardien"],ok:0,fb:"Bravo : le défenseur te suit, et ça laisse de la place aux copains."},
    {q:"Un défenseur te colle. Tu…",a:["Restes collé","Fais une feinte de course, puis tu pars de l'autre côté","Abandonnes"],ok:1,fb:"Oui : feinte, puis accélération, et tu es seul !"},
    {q:"Avant de faire ton appel, tu regardes…",a:["Le ciel","Ton copain qui a le ballon et les défenseurs","Le banc"],ok:1,fb:"Bravo : tu dois voir le ballon ET les défenseurs."}],
  recap:["Je pars derrière les défenseurs au moment de la passe.","Je peux aussi venir au-devant du ballon.","Feinte, puis accélération !"],
  yt:["appel en profondeur football enfant","démarquage attaquant exercice"]
},
{
  n:16, pos:"att", badge:"⚽", badgeName:"Le Buteur", title:"La finition",
  intro:"Marquer, c'est surtout être calme et viser au bon endroit.",
  steps:[
    {h:"Regarde le gardien, vise loin de lui", p:"Avant de frapper, un coup d'œil au gardien. Il est d'un côté ? Tu vises l'autre coin, à ras de terre.",
     anim:{view:"half",dur:4.6,
      zones:[{r:[42,-3,6,3],c:"bad",t0:0.6,t1:99,o:.4},{r:[52,-3,6,3],c:"good",t0:0.6,t1:99,o:.5}],
      actors:[{id:"me",t:"me",k:[[0,50,30],[1.4,50,20]]},{id:"g",t:"opp",lab:"G",k:[[0,46,3],[2,48,3]]}],
      ball:[[0,"me"],[1.4,"me"],[2,56,-1]],
      arrows:[{d:[[50,20],[56,-1]],t0:1.4,t1:2,c:"ball"}],
      bubbles:[{a:"me",txt:"BUT !",t0:2.1,t1:4.6}],
      caps:[[0,1.4,"Le gardien est un peu à gauche…"],[1.4,4.6,"…alors tu vises le coin droit, à ras de terre : BUT !"]]}},
    {h:"Le plat du pied quand tu es proche", p:"Près du but, pas besoin de taper fort : l'intérieur du pied, c'est plus précis. Comme une passe… dans le filet !",
     anim:{view:"half",dur:4.4,
      actors:[{id:"me",t:"me",k:[[0,50,14]]},{id:"7",t:"mate",k:[[0,88,10]]},{id:"g",t:"opp",lab:"G",k:[[0,54,3],[1.4,50,3]]}],
      ball:[[0,"7"],[0.4,"7"],[1.3,"me"],[1.8,44,-1]],
      arrows:[{d:[[88,10],[50,14]],t0:0.4,t1:1.3,c:"ball"}],bubbles:[{a:"me",txt:"BUT !",t0:1.9,t1:4.4}],
      caps:[[0,4.4,"Le ballon arrive, tu le poses du plat du pied, en douceur, dans le coin. BUT !"]]}}
  ],
  exo:{title:"Les 4 coins",min:6,steps:[
    "Fais un but avec 2 plots. Pose une bouteille ou une chaussure dans chaque coin, au sol.",
    "Frappe du plat du pied depuis 8 grands pas : vise une bouteille.",
    "Puis frappe avec les lacets depuis 12 grands pas.",
    "Compte combien de bouteilles tu touches en 20 tirs (10 pied droit, 10 pied gauche)."]},
  quiz:[
    {q:"Avant de frapper, tu regardes…",a:["Le gardien, pour voir où il est","Tes chaussures","L'arbitre"],ok:0,fb:"Oui ! Tu vises loin du gardien."},
    {q:"Le meilleur endroit pour marquer, souvent, c'est…",a:["Au milieu, en hauteur, sur le gardien","Dans un coin, à ras de terre","Au-dessus de la barre"],ok:1,fb:"Exactement : au ras du sol dans le coin, c'est très dur pour le gardien."},
    {q:"Tu es tout près du but. Tu frappes avec…",a:["L'intérieur du pied, pour être précis","La pointe, le plus fort possible","Le talon"],ok:0,fb:"Bravo : près du but, la précision compte plus que la force."},
    {q:"Le gardien sort vers toi. Tu…",a:["Paniques","Restes calme et tu le contournes ou tu tires à côté de lui","Lui donnes le ballon"],ok:1,fb:"Oui : du calme ! Tu peux le dribbler ou tirer à côté de lui."},
    {q:"Pour frapper fort, ton pied d'appui est…",a:["À côté du ballon","Loin derrière","Sur le ballon"],ok:0,fb:"Bravo : pied d'appui à côté du ballon, et tu frappes avec les lacets."}],
  recap:["Je regarde le gardien avant de frapper.","Je vise un coin, à ras de terre.","Près du but : plat du pied, en douceur."],
  yt:["finition football enfant exercice","comment tirer au but football enfant"]
},
{
  n:17, pos:"att", badge:"🗿", badgeName:"Le Pivot", title:"Jouer en pivot",
  intro:"Dos au but, tu gardes le ballon pour que ton équipe monte. Tu es le point d'appui de l'attaque.",
  steps:[
    {h:"Protéger le ballon", p:"Ton corps entre le défenseur et le ballon, genoux pliés, bras un peu écartés. Il ne peut pas l'atteindre.",
     anim:{view:"half",dur:4.6,
      actors:[{id:"me",t:"me",k:[[0,50,30]]},{id:"a",t:"opp",k:[[0,50,24],[1.4,46,25],[2.6,54,25],[4,50,24]]},{id:"6",t:"mate",k:[[0,44,66],[4.4,56,42]]}],
      ball:[[0,50,34],[1.4,46,34],[2.6,54,34],[4,50,34]],
      bubbles:[{a:"a",txt:"Grrr…",t0:2,t1:4}],
      caps:[[0,4.6,"Le défenseur essaie à gauche, à droite… ton corps protège le ballon, pendant que tes copains montent."]]}},
    {h:"Remiser ou se retourner", p:"Un copain arrive face au jeu ? Tu lui remets le ballon. Personne derrière toi ? Tu te retournes et tu attaques.",
     anim:{view:"half",dur:5,
      actors:[{id:"me",t:"me",k:[[0,50,30],[1.6,50,30],[2.6,58,20]]},{id:"a",t:"opp",k:[[0,50,24]]},{id:"6",t:"mate",k:[[0,46,56],[1,48,42],[1.8,54,36]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3]]}],
      ball:[[0,"me"],[0.8,"me"],[1.4,"6"],[1.9,"6"],[2.7,"me"],[3.3,"me"],[3.9,54,-1]],
      arrows:[{d:[[50,30],[58,20]],t0:1.6,t1:2.6,c:"me"}],bubbles:[{a:"me",txt:"BUT !",t0:4,t1:5}],
      caps:[[0,1.9,"Tu remets à ton copain qui arrive face au jeu…"],[1.9,5,"…et tu repars dans le dos du défenseur : une-deux, BUT !"]]}}
  ],
  exo:{title:"Le mur qui renvoie",min:6,steps:[
    "Dos au mur, à 4 grands pas. Papa (ou toi-même) lance le ballon contre le mur.",
    "Le ballon revient : contrôle-le en te mettant bien devant, comme si un défenseur était dans ton dos.",
    "Remise en une touche contre le mur, puis contrôle, puis demi-tour avec le ballon.",
    "15 fois. Bonus : papa joue le défenseur doucement dans ton dos."]},
  quiz:[
    {q:"Jouer en pivot, c'est…",a:["Garder le ballon dos au but pour faire monter l'équipe","Tourner sur soi-même","Jouer dans les buts"],ok:0,fb:"Oui ! Tu es le point d'appui de ton équipe."},
    {q:"Pour protéger le ballon, tu mets…",a:["Ton corps entre le défenseur et le ballon","Le ballon devant le défenseur","Tes mains sur le ballon"],ok:0,fb:"Exactement : il ne peut pas l'atteindre !"},
    {q:"Un copain arrive face au jeu. Tu…",a:["Gardes le ballon pour toi","Lui remets le ballon","Tires dans le dos"],ok:1,fb:"Bravo : il voit le but, toi non. La remise, c'est le bon choix."},
    {q:"Personne derrière toi ! Tu…",a:["Te retournes et attaques","Fais une passe en arrière quand même","Attends"],ok:0,fb:"Oui : pas de défenseur, alors fonce vers le but !"},
    {q:"Pour être solide dos au but, tes genoux sont…",a:["Tout raides","Un peu pliés","Par terre"],ok:1,fb:"Bravo : genoux pliés, tu es plus fort et plus équilibré."}],
  recap:["Mon corps protège le ballon.","Un copain face au jeu : je remise.","Personne derrière : je me retourne !"],
  yt:["jouer en pivot football enfant","protection du ballon exercice football"]
},
{
  n:18, pos:"att", badge:"🐆", badgeName:"Le Chasseur", title:"Suivre les tirs et les centres",
  intro:"Beaucoup de buts sont marqués par l'attaquant qui était au bon endroit, au bon moment.",
  steps:[
    {h:"Suivre chaque tir", p:"Quand un copain tire, tu cours vers le but. Si le gardien repousse, tu es là pour reprendre.",
     anim:{view:"half",dur:4.8,
      actors:[{id:"me",t:"me",k:[[0,46,30],[1.6,48,12]]},{id:"7",t:"mate",k:[[0,78,26]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3],[1,56,3]]}],
      ball:[[0,"7"],[0.4,"7"],[1,56,3],[1.6,"me"],[2.1,44,-1]],
      arrows:[{d:[[46,30],[48,12]],t0:0.4,t1:1.6,c:"me"}],bubbles:[{a:"me",txt:"BUT !",t0:2.2,t1:4.8}],
      caps:[[0,1,"Ton ailier tire, toi tu fonces vers le but…"],[1,4.8,"…le gardien repousse : tu es là ! BUT !"]]}},
    {h:"Attaquer le premier poteau", p:"Sur un centre, tu fonces vers le poteau le plus proche du ballon. Tu arrives avant le défenseur !",
     anim:{view:"half",dur:4.6,
      actors:[{id:"me",t:"me",k:[[0,50,22],[1.6,58,8]]},{id:"7",t:"mate",k:[[0,92,10]]},{id:"a",t:"opp",k:[[0,54,14],[1.6,56,12]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3],[1.6,54,3]]}],
      ball:[[0,"7"],[0.6,"7"],[1.7,"me"],[2.1,52,-1]],
      arrows:[{d:[[50,22],[58,8]],t0:0,t1:1.6,c:"me"}],bubbles:[{a:"me",txt:"BUT !",t0:2.2,t1:4.6}],
      caps:[[0,4.6,"Le centre part : tu fonces au premier poteau, devant ton défenseur… BUT !"]]}}
  ],
  exo:{title:"Le rebond",min:5,steps:[
    "Face à un mur, à 8 grands pas. Frappe le ballon contre le mur.",
    "Le ballon revient vite : n'attends pas, fonce dessus !",
    "Reprends-le du premier coup (sans contrôle) contre le mur.",
    "Compte combien de reprises tu enchaînes sans rater. Ton record ?"]},
  quiz:[
    {q:"Ton copain tire au but. Toi, tu…",a:["Regardes le tir","Cours vers le but pour reprendre si le gardien repousse","Te retournes vers ton but"],ok:1,fb:"Oui ! Toujours suivre les tirs."},
    {q:"Sur un centre, attaquer le premier poteau, c'est…",a:["Courir vers le poteau le plus proche du ballon","Attendre derrière","Toucher le poteau de corner"],ok:0,fb:"Exactement : tu arrives avant le défenseur !"},
    {q:"Pourquoi suivre les tirs ?",a:["Parce que beaucoup de buts arrivent sur un ballon repoussé","Pour faire du sport","Ça ne sert à rien"],ok:0,fb:"Bravo : les renards des surfaces marquent souvent comme ça."},
    {q:"Le ballon arrive près de toi devant le but. Tu…",a:["Prends 3 touches pour bien le contrôler","Le reprends vite, en une touche si tu peux","Le laisses passer"],ok:1,fb:"Oui : devant le but, il faut aller vite, le gardien arrive !"},
    {q:"Tu suis un tir mais le ballon ne revient pas vers toi. Tu…",a:["Es fâché","Recommences au prochain tir","Arrêtes de suivre"],ok:1,fb:"Bravo : 9 fois rien, et la 10e fois, BUT !"}],
  recap:["Je suis TOUS les tirs.","Sur un centre : j'attaque le premier poteau.","Devant le but : je reprends vite."],
  yt:["suivre les tirs football enfant","attaquer le premier poteau football"]
},
{
  n:19, pos:"att", badge:"🐝", badgeName:"L'Abeille", title:"Le premier défenseur",
  intro:"Quand l'adversaire relance, c'est toi qui commences à défendre. Comme une abeille : tu bourdonnes autour du ballon !",
  steps:[
    {h:"Fermer la passe", p:"Tu cours vers le défenseur qui a le ballon, en te plaçant pour lui fermer la passe vers son copain.",
     anim:{view:"half",dur:5,
      actors:[{id:"me",t:"me",k:[[0,46,30],[2,36,15]]},{id:"a",t:"opp",k:[[0,30,10]]},{id:"b",t:"opp",k:[[0,66,10]]},{id:"g",t:"opp",lab:"G",k:[[0,50,3]]},{id:"7",t:"mate",k:[[0,14,40],[2.4,16,22]]}],
      ball:[[0,"a"],[2.4,"a"],[3.2,16,26],[3.4,"7"],[5,"7"]],
      zones:[{r:[34,6,32,10],c:"bad",t0:2,t1:99,o:.18}],
      arrows:[{d:[[46,30],[36,15]],t0:0,t1:2,c:"me"}],marks:[{x:50,y:12,txt:"✗",c:"bad",t0:2,t1:99}],
      caps:[[0,2,"Tu cours sur le défenseur en coupant la passe vers son copain…"],[2,5,"…il doit jouer le long de la ligne, et ton copain récupère !"]]}}
  ],
  exo:{title:"Le chat et la souris",min:6,steps:[
    "Papa a le ballon et 2 portes (2 plots chacune) à droite et à gauche, à 6 pas.",
    "Papa essaie de passer la balle dans une porte. Toi, tu cours pour lui fermer le chemin.",
    "Place-toi pour qu'il ne puisse viser qu'UNE porte… et défends-la !",
    "5 tours, puis on échange les rôles."]},
  quiz:[
    {q:"Qui est le premier défenseur de l'équipe ?",a:["Le gardien","L'attaquant","L'arbitre"],ok:1,fb:"Oui ! Tu es le plus près des défenseurs adverses."},
    {q:"Quand tu presses un défenseur, tu cours…",a:["En lui fermant la passe vers son copain","N'importe comment","Vers ton propre but"],ok:0,fb:"Exactement : il n'a plus qu'une solution, et tes copains l'attendent."},
    {q:"Le défenseur adverse a le ballon et hésite. Tu…",a:["Le laisses tranquille","Accélères pour le gêner","T'arrêtes"],ok:1,fb:"Bravo : quand il hésite, c'est le moment de presser !"},
    {q:"Tu presses, il fait la passe quand même. Tu…",a:["Abandonnes","Continues à suivre le ballon et à gêner","Te disputes"],ok:1,fb:"Oui : une abeille ne s'arrête jamais !"},
    {q:"Tu récupères le ballon tout près du but adverse. C'est…",a:["Une super occasion de marquer !","Pas important","Faute"],ok:0,fb:"Bravo : un ballon récupéré devant leur but, c'est souvent un but !"}],
  recap:["Je suis le premier défenseur.","Je presse en fermant une passe.","Ballon récupéré devant : occasion de but !"],
  yt:["pressing attaquant football enfant","premier défenseur football exercice"]
},
{
  n:20, pos:"mil", badge:"🔄", badgeName:"Le Moteur", title:"Le rôle du milieu",
  intro:"Le milieu, c'est le cœur de l'équipe : tu relies les défenseurs et les attaquants. Tu cours beaucoup, et tu touches beaucoup de ballons !",
  steps:[
    {h:"Le pont entre la défense et l'attaque", p:"Ton défenseur a le ballon ? Tu te montres pour le recevoir. Puis tu le donnes vers l'avant.",
     anim:{view:"full",dur:5.4,
      actors:[{id:"me",t:"me",k:[[0,50,90],[1.2,46,96]]},{id:"4",t:"mate",k:[[0,50,128]]},{id:"9",t:"mate",k:[[0,52,38],[3.4,52,30]]},{id:"7",t:"mate",k:[[0,86,70],[3.6,88,48]]},
        {id:"a",t:"opp",k:[[0,56,96]]},{id:"b",t:"opp",k:[[0,40,70]]}],
      ball:[[0,"4"],[1.2,"4"],[2,"me"],[2.6,"me"],[3.6,"7"],[5.4,"7"]],
      arrows:[{d:[[50,128],[46,96]],t0:1.2,t1:2,c:"ball"},{d:[[46,96],[88,48]],t0:2.6,t1:3.6,c:"ball"}],
      caps:[[0,2,"Ton défenseur a le ballon : tu te montres, il te le donne…"],[2,5.4,"…tu lèves la tête et tu donnes vers l'avant à ton ailier !"]]}},
    {h:"Partout au milieu, mais pas tous au ballon", p:"Tu bouges beaucoup, mais tu restes dans ta zone, au milieu du terrain. Pas besoin de courir derrière le ballon partout.",
     anim:{view:"full",dur:5,
      zones:[{r:[15,50,70,50],c:"good",t0:0.8,t1:99,o:.18}],
      actors:[{id:"me",t:"me",k:[[0,50,75],[1.6,64,64],[3.2,40,82],[5,50,75]]},{id:"9",t:"mate",k:[[0,50,30]]},{id:"4",t:"mate",k:[[0,50,125]]}],
      ball:[[0,"9"]],
      caps:[[0,5,"Ta zone à toi : le milieu du terrain. Tu y bouges tout le temps pour aider."]]}}
  ],
  exo:{title:"Le carré du milieu",min:6,steps:[
    "Fais un carré avec 4 plots, de 5 grands pas de côté.",
    "Conduis le ballon d'un plot à l'autre. À chaque plot : regarde derrière toi, puis repars.",
    "Change de pied à chaque côté (droit, gauche, droit, gauche).",
    "5 tours dans un sens, 5 tours dans l'autre."]},
  quiz:[
    {q:"Le milieu, c'est…",a:["Le joueur qui relie la défense et l'attaque","Le joueur qui reste dans les buts","Le remplaçant"],ok:0,fb:"Oui ! Tu es le pont de l'équipe."},
    {q:"Ton défenseur a le ballon. Tu…",a:["Te caches derrière un adversaire","Te montres pour qu'il te le donne","Pars tout devant"],ok:1,fb:"Exactement : tu es une solution de passe pour lui."},
    {q:"Tu reçois le ballon au milieu. En priorité, tu cherches…",a:["Une passe vers l'avant","À dribbler toute l'équipe","À tirer de 40 mètres"],ok:0,fb:"Bravo : le milieu fait avancer le ballon."},
    {q:"Ta zone principale, c'est…",a:["Le milieu du terrain","Le poteau de corner","La surface adverse seulement"],ok:0,fb:"Oui ! Tu bouges beaucoup, mais tu restes au milieu."},
    {q:"Le milieu doit-il aussi défendre ?",a:["Oui, bien sûr","Non, jamais"],ok:0,fb:"Bravo : le milieu attaque ET défend, c'est le moteur !"}],
  recap:["Je suis le pont entre défense et attaque.","Je me montre pour recevoir.","Je fais avancer le ballon."],
  yt:["rôle milieu de terrain football enfant","milieu foot à 8 conseils"]
},
{
  n:21, pos:"mil", badge:"👋", badgeName:"Le Disponible", title:"Toujours se montrer",
  intro:"Un bon milieu est toujours là où le copain peut lui faire une passe : dans un « trou », entre les adversaires.",
  steps:[
    {h:"Se placer dans le trou", p:"Si un adversaire est entre toi et le ballon, ton copain ne peut pas te passer. Tu te décales de quelques pas : maintenant, la passe est possible !",
     anim:{view:"full",dur:5,
      actors:[{id:"me",t:"me",k:[[0,50,90],[1.6,62,92]]},{id:"4",t:"mate",k:[[0,50,128]]},{id:"a",t:"opp",k:[[0,50,108]]},{id:"b",t:"opp",k:[[0,74,96]]}],
      ball:[[0,"4"],[2,"4"],[2.9,"me"],[5,"me"]],
      zones:[{r:[44,92,12,30],c:"bad",t0:0,t1:1.6,o:.2}],
      arrows:[{d:[[50,90],[62,92]],t0:0,t1:1.6,c:"me"},{d:[[50,128],[62,92]],t0:2,t1:2.9,c:"ball"}],
      caps:[[0,1.6,"Un adversaire te cache : la passe est impossible…"],[1.6,5,"…tu te décales dans le trou, entre deux adversaires : la passe arrive !"]]}},
    {h:"Les triangles", p:"Avec deux copains, formez un triangle. Celui qui a le ballon a toujours deux solutions de passe.",
     anim:{view:"full",dur:5.4,
      lines:[[[30,110],[50,85],[70,110],[30,110]]],
      actors:[{id:"me",t:"me",k:[[0,50,85]]},{id:"2",t:"mate",k:[[0,30,110]]},{id:"3",t:"mate",k:[[0,70,110]]},{id:"a",t:"opp",k:[[0,46,100],[2,58,100],[4,40,100]]}],
      ball:[[0,"2"],[0.6,"2"],[1.5,"me"],[2.4,"me"],[3.3,"3"],[4,"3"],[4.9,"2"]],
      caps:[[0,5.4,"Un triangle : l'adversaire ne peut pas couper toutes les passes !"]]}}
  ],
  exo:{title:"La passe et je bouge",min:6,steps:[
    "Face à un mur, à 5 grands pas. Pose 2 plots à côté de toi, à 3 pas à droite et à gauche.",
    "Passe contre le mur, puis déplace-toi vers un plot.",
    "Contrôle le ballon qui revient, là où tu es arrivé.",
    "20 passes : tu ne restes JAMAIS au même endroit après ta passe !"]},
  quiz:[
    {q:"Un adversaire est entre toi et ton copain qui a le ballon. Tu…",a:["Restes caché derrière","Te décales de quelques pas pour être visible","Cries très fort sans bouger"],ok:1,fb:"Oui ! Tu sors de l'ombre de l'adversaire."},
    {q:"Le « trou », c'est…",a:["L'espace libre entre deux adversaires","Un trou dans la pelouse","Le but"],ok:0,fb:"Exactement : tu te places dans l'espace libre."},
    {q:"Pourquoi faire des triangles avec les copains ?",a:["Pour avoir toujours deux solutions de passe","Pour faire joli","Pour se reposer"],ok:0,fb:"Bravo : l'adversaire ne peut pas tout couper !"},
    {q:"Tu viens de faire une passe. Tu…",a:["Restes immobile","Bouges pour te montrer à nouveau","Rentres au vestiaire"],ok:1,fb:"Oui : passe, et je bouge !"},
    {q:"Pour demander le ballon, tu peux…",a:["Tendre la main vers où tu le veux et appeler","Te cacher","Te coucher par terre"],ok:0,fb:"Bravo : ton copain sait où tu veux le ballon."}],
  recap:["Je me place dans le trou, entre les adversaires.","Triangles : toujours deux solutions.","Passe, et je bouge !"],
  yt:["se démarquer milieu football enfant","jeu en triangle football exercice"]
},
{
  n:22, pos:"mil", badge:"👀", badgeName:"Le Radar", title:"Regarder avant de recevoir",
  intro:"Les meilleurs milieux regardent autour d'eux AVANT que le ballon arrive. Comme ça, ils savent déjà quoi faire.",
  steps:[
    {h:"Le coup d'œil", p:"Pendant que la passe arrive, tu tournes la tête à droite et à gauche. Tu vois où sont les adversaires et les copains.",
     anim:{view:"full",dur:5,
      actors:[{id:"me",t:"me",k:[[0,50,80]]},{id:"4",t:"mate",k:[[0,50,125]]},{id:"a",t:"opp",k:[[0,40,72],[3,44,74]]},{id:"7",t:"mate",k:[[0,86,56]]}],
      ball:[[0,"4"],[1,"4"],[2.8,"me"],[3.2,"me"],[4.2,"7"],[5,"7"]],
      bubbles:[{a:"me",txt:"👀 ←",t0:0.6,t1:1.4},{a:"me",txt:"→ 👀",t0:1.5,t1:2.4}],
      arrows:[{d:[[50,80],[86,56]],t0:3.2,t1:4.2,c:"ball"}],
      caps:[[0,2.8,"Le ballon arrive : coup d'œil à gauche… coup d'œil à droite…"],[2.8,5,"…tu sais déjà que ton ailier est libre : passe directe !"]]}},
    {h:"Le contrôle pour jouer vers l'avant", p:"Tu as vu un adversaire d'un côté ? Contrôle de l'autre côté, vers l'avant, avec l'intérieur du pied.",
     anim:{view:"full",dur:4.6,
      actors:[{id:"me",t:"me",k:[[0,50,80],[1.6,50,80],[3,58,66]]},{id:"4",t:"mate",k:[[0,50,125]]},{id:"a",t:"opp",k:[[0,40,74],[3,48,72]]}],
      ball:[[0,"4"],[0.4,"4"],[1.6,"me"],[4.6,"me"]],
      arrows:[{d:[[50,80],[58,66]],t0:1.6,t1:3,c:"me"}],
      caps:[[0,4.6,"L'adversaire est à gauche : tu contrôles à droite, vers l'avant, et tu files !"]]}}
  ],
  exo:{title:"Papa montre les doigts",min:5,steps:[
    "Papa est derrière toi, à 5 pas. Un mur (ou un copain) est devant toi.",
    "Passe contre le mur. Pendant que le ballon revient, tourne la tête vers papa.",
    "Papa montre un nombre de doigts : dis-le à voix haute AVANT de contrôler le ballon.",
    "20 fois. Puis papa montre une direction : contrôle vers ce côté !"]},
  quiz:[
    {q:"Quand regardes-tu autour de toi ?",a:["Avant que le ballon arrive","Seulement après l'avoir contrôlé","Jamais"],ok:0,fb:"Oui ! Tu sais déjà quoi faire quand le ballon arrive."},
    {q:"Un adversaire arrive par la gauche. Tu contrôles…",a:["Vers lui","De l'autre côté, vers l'avant","Sous le pied sans bouger"],ok:1,fb:"Exactement : loin de lui, vers l'avant."},
    {q:"Pourquoi regarder avant ?",a:["Pour gagner du temps et faire le bon choix","Pour voir ses parents","Ça ne sert à rien"],ok:0,fb:"Bravo : un bon coup d'œil, c'est déjà la moitié de la passe !"},
    {q:"Combien de fois peux-tu regarder autour de toi avant de recevoir ?",a:["Une seule fois","Plusieurs fois, à droite et à gauche","Aucune"],ok:1,fb:"Oui : les meilleurs regardent plusieurs fois !"},
    {q:"Tu as vu que personne n'est derrière toi. Tu…",a:["Contrôles en te retournant vers l'avant","Rends le ballon en arrière","Attends"],ok:0,fb:"Bravo : tu as vu, donc tu te retournes direct !"}],
  recap:["Coup d'œil AVANT de recevoir.","Je contrôle loin de l'adversaire.","Je joue vers l'avant dès que je peux."],
  yt:["prise d'information football enfant","contrôle orienté milieu exercice"]
},
{
  n:23, pos:"mil", badge:"🏹", badgeName:"L'Archer", title:"La passe qui fait avancer",
  intro:"La plus belle passe du milieu : celle qui arrive DEVANT ton copain, dans sa course.",
  steps:[
    {h:"Passer devant, pas dans les pieds", p:"Ton ailier court vers l'avant ? Tu passes là où il VA, pas là où il est.",
     anim:{view:"full",dur:5,
      actors:[{id:"me",t:"me",k:[[0,50,82]]},{id:"7",t:"mate",k:[[0,82,72],[2.6,88,44]]},{id:"a",t:"opp",k:[[0,80,62],[2.6,84,52]]}],
      ball:[[0,"me"],[1,"me"],[2.6,"7"],[5,"7"]],
      zones:[{r:[82,38,12,10],c:"good",t0:0.4,t1:2.6,o:.3}],
      arrows:[{d:[[82,72],[88,44]],t0:0,t1:2.6,c:"me"},{d:[[50,82],[88,44]],t0:1,t1:2.6,c:"ball"}],
      caps:[[0,1,"Ton ailier part en courant…"],[1,5,"…tu passes DEVANT lui, dans l'espace : il récupère sans s'arrêter !"]]}},
    {h:"La passe entre deux adversaires", p:"Quand deux adversaires laissent un trou entre eux, ta passe file au milieu, vers ton attaquant.",
     anim:{view:"full",dur:4.6,
      actors:[{id:"me",t:"me",k:[[0,50,82]]},{id:"9",t:"mate",k:[[0,50,44],[1.8,52,38]]},{id:"a",t:"opp",k:[[0,38,62]]},{id:"b",t:"opp",k:[[0,62,62]]}],
      ball:[[0,"me"],[0.6,"me"],[1.8,"9"],[4.6,"9"]],
      arrows:[{d:[[50,82],[52,38]],t0:0.6,t1:1.8,c:"ball"}],
      caps:[[0,4.6,"Il y a un trou entre les deux adversaires : ta passe file au milieu !"]]}}
  ],
  exo:{title:"La porte qui avance",min:6,steps:[
    "Fais une petite porte avec 2 plots (2 pas de large), à 8 grands pas de toi.",
    "Fais 10 passes à travers la porte, pied droit puis pied gauche.",
    "Ensuite, papa marche derrière la porte : vise devant lui, là où il va.",
    "Compte tes passes réussies sur 20."]},
  quiz:[
    {q:"Ton copain court vers l'avant. Tu passes…",a:["Dans ses pieds, là où il est","Devant lui, là où il va","Derrière lui"],ok:1,fb:"Oui ! Comme ça, il n'a pas besoin de s'arrêter."},
    {q:"Deux adversaires laissent un trou entre eux. Tu…",a:["Passes dans le trou vers ton attaquant","Passes sur un adversaire","Ne fais rien"],ok:0,fb:"Exactement : la passe qui casse les lignes !"},
    {q:"Pour une passe précise, tu utilises…",a:["L'intérieur du pied","La pointe","Le genou"],ok:0,fb:"Bravo : l'intérieur du pied, c'est le plus précis."},
    {q:"Une passe vers l'avant n'est pas possible. Tu…",a:["Forces quand même","Gardes le ballon ou fais une passe sûre sur le côté","Tires de très loin"],ok:1,fb:"Oui : on garde le ballon, et on attend la bonne occasion."},
    {q:"Ta passe doit être…",a:["Toute molle","Assez forte et à ras de terre","Très haute"],ok:1,fb:"Bravo : au sol et assez forte, elle arrive vite et elle est facile à contrôler."}],
  recap:["Je passe là où mon copain VA.","La passe entre deux adversaires casse les lignes.","Pas de passe vers l'avant ? Je garde le ballon."],
  yt:["passe dans la course football enfant","passe en profondeur milieu exercice"]
},
{
  n:24, pos:"mil", badge:"🔀", badgeName:"Le Chef d'orchestre", title:"Changer le jeu",
  intro:"Quand il y a plein d'adversaires d'un côté, l'autre côté est souvent libre. Le milieu envoie le ballon là-bas !",
  steps:[
    {h:"Côté plein, côté vide", p:"Tous les adversaires sont à gauche ? Ton copain de droite est seul. Envoie-lui le ballon !",
     anim:{view:"full",dur:5.4,
      zones:[{r:[0,40,40,50],c:"bad",t0:0.6,t1:99,o:.16},{r:[64,40,36,50],c:"good",t0:1.4,t1:99,o:.2}],
      actors:[{id:"me",t:"me",k:[[0,44,84]]},{id:"3",t:"mate",k:[[0,16,80]]},{id:"7",t:"mate",k:[[0,86,62],[4.4,88,40]]},
        {id:"a",t:"opp",k:[[0,22,72]]},{id:"b",t:"opp",k:[[0,34,70]]},{id:"c",t:"opp",k:[[0,28,58]]}],
      ball:[[0,"3"],[0.6,"3"],[1.4,"me"],[2,"me"],[3.4,"7","air"],[5.4,"7"]],
      arrows:[{d:[[44,84],[86,62]],t0:2,t1:3.4,c:"ball"}],
      caps:[[0,2,"Tous les adversaires sont à gauche…"],[2,5.4,"…tu changes de côté : ton ailier de droite est seul !"]]}}
  ],
  exo:{title:"Gauche, droite !",min:5,steps:[
    "Pose 2 portes de 2 plots, une à gauche et une à droite, à 10 grands pas de toi.",
    "Papa crie « Gauche ! » ou « Droite ! » : passe dans la bonne porte.",
    "Essaie les passes longues avec les lacets, à ras de terre.",
    "20 passes : compte celles qui passent dans la bonne porte."]},
  quiz:[
    {q:"Tous les adversaires sont du même côté. L'autre côté est…",a:["Souvent libre","Interdit","Toujours plein"],ok:0,fb:"Oui ! C'est là qu'il faut envoyer le ballon."},
    {q:"Changer le jeu, c'est…",a:["Envoyer le ballon de l'autre côté du terrain","Changer de maillot","Changer d'arbitre"],ok:0,fb:"Exactement : on attaque là où il y a de la place."},
    {q:"Avant de changer le jeu, tu…",a:["Regardes si ton copain de l'autre côté est seul","Fermes les yeux","Tires au but"],ok:0,fb:"Bravo : un coup d'œil d'abord !"},
    {q:"Pour une passe longue, tu frappes avec…",a:["Les lacets ou l'intérieur bien appuyé","Le talon","La pointe"],ok:0,fb:"Oui : les lacets pour la force, ou un intérieur du pied bien appuyé."},
    {q:"Le côté est trop encombré, aucune passe longue possible. Tu…",a:["Fais une passe en arrière à un copain qui, lui, peut changer","Forces au milieu des adversaires","Arrêtes de jouer"],ok:0,fb:"Bravo : parfois on passe par l'arrière pour aller de l'autre côté !"}],
  recap:["Côté plein = l'autre côté est libre.","Je change le jeu vers le copain seul.","Je regarde avant de passer."],
  yt:["changer le jeu football enfant","passe longue football exercice enfant"]
},
{
  n:25, pos:"mil", badge:"🧹", badgeName:"L'Aspirateur", title:"Le milieu défend aussi",
  intro:"Quand on perd le ballon, le milieu se place devant ses défenseurs pour couper les passes et récupérer le ballon.",
  steps:[
    {h:"Entre le ballon et notre but", p:"L'adversaire a le ballon ? Tu reviens vite te placer entre lui et notre but.",
     anim:{view:"full",dur:5,
      actors:[{id:"me",t:"me",k:[[0,56,64],[2.2,50,98]]},{id:"o",t:"opp",k:[[0,48,74],[2.6,50,90]]},{id:"4",t:"mate",k:[[0,50,124]]},{id:"G",t:"mate",lab:"G",k:[[0,50,143]]}],
      ball:[[0,"o"],[2.6,"o"],[3,"me"],[5,"me"]],
      arrows:[{d:[[56,64],[50,98]],t0:0,t1:2.2,c:"me"}],bubbles:[{a:"me",txt:"Récupéré !",t0:3,t1:5}],
      caps:[[0,2.2,"L'adversaire part avec le ballon : tu reviens entre lui et notre but…"],[2.2,5,"…il arrive sur toi, et tu récupères le ballon !"]]}},
    {h:"Couper la passe", p:"Tu te places sur le chemin de la passe. Quand elle part, tu l'interceptes !",
     anim:{view:"full",dur:4.6,
      actors:[{id:"me",t:"me",k:[[0,58,92],[1.6,52,88]]},{id:"o",t:"opp",k:[[0,30,96]]},{id:"p",t:"opp",k:[[0,76,80]]}],
      ball:[[0,"o"],[1,"o"],[1.8,"me"],[4.6,"me"]],
      arrows:[{d:[[58,92],[52,88]],t0:0.8,t1:1.6,c:"me"}],bubbles:[{a:"me",txt:"Coupé !",t0:1.9,t1:4.6}],
      caps:[[0,4.6,"Tu te places entre les deux adversaires : la passe arrive sur toi. Interception !"]]}}
  ],
  exo:{title:"L'interception",min:6,steps:[
    "Papa et un copain (ou maman) se font des passes à 8 grands pas l'un de l'autre.",
    "Toi, tu es au milieu, sur le côté. Essaie de couper leurs passes.",
    "Ne te jette pas trop tôt : attends que la passe parte, puis fonce dessus.",
    "Compte tes interceptions en 3 minutes, puis on change de rôle."]},
  quiz:[
    {q:"On perd le ballon. Le milieu…",a:["Reste devant","Revient vite entre le ballon et notre but","S'assoit"],ok:1,fb:"Oui ! Tu protèges ta défense."},
    {q:"Intercepter, c'est…",a:["Couper une passe de l'adversaire","Faire une faute","Sortir du terrain"],ok:0,fb:"Exactement : tu prends le ballon pendant la passe."},
    {q:"Pour couper une passe, tu te places…",a:["Sur le chemin entre les deux adversaires","Derrière notre but","Loin de tout"],ok:0,fb:"Bravo : sur le chemin du ballon !"},
    {q:"Quand dois-tu foncer sur la passe ?",a:["Bien avant qu'elle parte","Quand elle part, pas avant","Jamais"],ok:1,fb:"Oui : si tu pars trop tôt, l'adversaire change d'idée !"},
    {q:"Tu récupères le ballon. Tu…",a:["Lèves la tête et tu relances l'attaque","Le dégages n'importe où","Le gardes sans bouger"],ok:0,fb:"Bravo : ballon récupéré, on repart à l'attaque !"}],
  recap:["On perd le ballon : je reviens entre le ballon et le but.","Je me place sur le chemin des passes.","Ballon récupéré : je relance l'attaque."],
  yt:["milieu défensif football enfant","interception football exercice"]
}];

/* ---------- Moteur d'animation ---------- */
const NS="http://www.w3.org/2000/svg";
const el=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;

function kfPos(k,t){
  if(t<=k[0][0]||k.length===1) return [k[0][1],k[0][2]];
  for(let i=1;i<k.length;i++){const a=k[i-1],b=k[i];
    if(t<=b[0]){const e=ease((t-a[0])/(b[0]-a[0]));return [a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e]}}
  const l=k[k.length-1];return [l[1],l[2]];
}
function makePlayer(anim){
  const garden=anim.view==="garden";
  const H=anim.view==="full"?150:garden?70:90;
  const wrap=document.createElement("div");wrap.className="player";
  const svg=el("svg",{viewBox:`-6 -6 112 ${H+12}`,role:"img","aria-label":garden?"Schéma animé de l'exercice":"Schéma animé du terrain"});
  wrap.appendChild(svg);
  // terrain (ou pelouse du jardin, sans lignes)
  for(let y=-6;y<H+6;y+=20) el("rect",{x:-6,y,width:112,height:10,class:"f-stripe"},svg);
  const L=(d)=>el("path",{d,class:"f-line"},svg);
  if(garden){
    if(anim.wall){el("rect",{x:-6,y:-6,width:112,height:5,class:"g-wall"},svg);
      const t=el("text",{x:50,y:-3.5,class:"mark info"},svg);t.textContent="mur";}
    if(anim.goal){el("rect",{x:anim.goal[0],y:anim.goal[1],width:anim.goal[2],height:2.5,class:"f-goal"},svg)}
  } else {
    L(`M0 0H100V${H}H0Z`);
    const box=(top)=>{ if(top){L("M20 0V22H80V0");L("M36 0V8H64V0");el("circle",{cx:50,cy:15,r:.7,fill:"#fff"},svg);el("rect",{x:42,y:-3,width:16,height:3,class:"f-goal"},svg)}
      else{L(`M20 ${H}V${H-22}H80V${H}`);L(`M36 ${H}V${H-8}H64V${H}`);el("circle",{cx:50,cy:H-15,r:.7,fill:"#fff"},svg);el("rect",{x:42,y:H,width:16,height:3,class:"f-goal"},svg)} };
    box(true);
    if(anim.view==="full"){box(false);L("M0 75H100");el("circle",{cx:50,cy:75,r:12,class:"f-line"},svg)}
    else L(`M38 ${H}A12 12 0 0 1 62 ${H}`);
  }
  // plots (cônes) : [x, y] ou [x, y, "r"] pour un plot rouge
  for(const c of anim.cones||[]) el("path",{d:`M${c[0]} ${c[1]-2.6}L${c[0]+2.2} ${c[1]+1.6}H${c[0]-2.2}Z`,class:"cone"+(c[2]==="r"?" red":"")},svg);
  for(const d of anim.lines||[]) el("path",{d:"M"+d.map(p=>p.join(" ")).join("L"),class:"f-lane"},svg);
  // zones, flèches, marques
  const zones=(anim.zones||[]).map(z=>({z,e:el("rect",{x:z.r[0],y:z.r[1],width:z.r[2],height:z.r[3],class:"zone "+z.c,opacity:0},svg)}));
  // Flèches : tracé qui se dessine progressivement (le trajet du ballon en plus fin)
  const arrows=(anim.arrows||[]).map(a=>{const e=el("path",{d:"M"+a.d.map(p=>p.join(" ")).join("L"),class:"arr "+a.c,pathLength:1},svg);
    e.style.strokeDasharray="1 1";e.style.strokeDashoffset="1";return {a,e}});
  const marks=(anim.marks||[]).map(m=>({m,e:Object.assign(el("text",{x:m.x,y:m.y,class:"mark "+m.c,opacity:0},svg),{textContent:m.txt})}));
  // acteurs
  const actors={};
  for(const a of anim.actors){
    const g=el("g",{},svg);
    const r=a.t==="me"?4.6:3.9;
    el("circle",{r,class:"a-"+a.t},g);
    const tx=el("text",{class:"a-lab "+a.t},g);tx.textContent=a.t==="me"?"TOI":(a.lab??(a.t==="mate"?a.id:""));
    actors[a.id]={a,g};
  }
  const sh=el("ellipse",{rx:1.6,ry:.8,class:"ball-sh"},svg);
  const ball=el("circle",{r:1.7,class:"ball"},svg);
  if(!(anim.ball||[]).length){sh.style.display="none";ball.style.display="none"}
  const bubs=(anim.bubbles||[]).map(b=>{const g=el("g",{class:"bub",opacity:0},svg);
    const w=Math.max(10,b.txt.length*2.05+5);const rc=el("rect",{x:-w/2,y:-4,width:w,height:8,rx:3},g);
    const t=el("text",{},g);t.textContent=b.txt;return {b,g,w}});
  const cap=document.createElement("div");cap.className="cap";wrap.appendChild(cap);
  const ctrl=document.createElement("div");ctrl.className="ctrl";
  ctrl.innerHTML=`<button type="button" class="pp">⏸ Pause</button><button type="button" class="sl" aria-pressed="false">🐢 Ralenti</button><button type="button" class="rp">↺ Revoir</button><div class="prog"><i></i></div>`;
  wrap.appendChild(ctrl);
  const prog=ctrl.querySelector(".prog i");

  const posOf=(id,t)=>kfPos(actors[id].a.k,t);
  const bk=anim.ball||[];
  const bAt=(f,t)=>typeof f[1]==="string"?(()=>{const p=posOf(f[1],t);return [p[0]+2.6,p[1]-3.4]})():[f[1],f[2]];
  function ballPos(t){
    if(!bk.length) return null;
    if(t<=bk[0][0]) return {p:bAt(bk[0],t),air:0};
    for(let i=1;i<bk.length;i++){const a=bk[i-1],b=bk[i];
      if(t<=b[0]){
        if(typeof a[1]==="string"&&a[1]===b[1]) return {p:bAt(a,t),air:0};
        const pa=typeof a[1]==="string"?bAt(a,a[0]):bAt(a), pb=typeof b[1]==="string"?bAt(b,b[0]):bAt(b);
        const e=(t-a[0])/(b[0]-a[0]), air=(b[2]==="air"||b[3]==="air")?Math.sin(Math.PI*e):0;
        const ee=ease(e);return {p:[pa[0]+(pb[0]-pa[0])*ee,pa[1]+(pb[1]-pa[1])*ee],air}}}
    return {p:bAt(bk[bk.length-1],t),air:0};
  }
  const vis=(o,t)=>t>=o.t0&&t<o.t1;
  function draw(t){
    for(const id in actors){const [x,y]=posOf(id,t);actors[id].g.setAttribute("transform",`translate(${x} ${y})`)}
    const b=ballPos(t);
    if(b){const s=1+b.air*0.9;ball.setAttribute("cx",b.p[0]);ball.setAttribute("cy",b.p[1]-b.air*4);ball.setAttribute("r",1.7*s);
      sh.setAttribute("cx",b.p[0]);sh.setAttribute("cy",b.p[1]+1.2);}
    for(const o of zones) o.e.setAttribute("opacity",vis(o.z,t)?(o.z.o??.25):0);
    for(const o of marks) o.e.setAttribute("opacity",vis(o.m,t)?1:0);
    for(const o of arrows){const a=o.a;const p=a.t1<=a.t0?1:Math.max(0,Math.min(1,(t-a.t0)/(a.t1-a.t0)));o.e.style.strokeDashoffset=String(1-p)}
    for(const o of bubs){const on=vis(o.b,t);o.g.setAttribute("opacity",on?1:0);
      if(on){const [x,y]=posOf(o.b.a,t);const bx=Math.max(o.w/2-5,Math.min(105-o.w/2,x));o.g.setAttribute("transform",`translate(${bx} ${Math.max(-1,y-9.5)})`)}}
    const c=(anim.caps||[]).find(c=>t>=c[0]&&t<c[1])||anim.caps?.[anim.caps.length-1];
    if(c&&cap.textContent!==c[2]) cap.textContent=c[2];
    prog.style.width=Math.min(100,t/anim.dur*100)+"%";
  }

  const st={t:reduceMotion?anim.dur:0,playing:!reduceMotion,speed:1,visible:false,last:0};
  const pp=ctrl.querySelector(".pp"),sl=ctrl.querySelector(".sl");
  const setPP=()=>pp.textContent=st.playing?"⏸ Pause":"▶ Lecture";
  setPP();
  pp.onclick=()=>{st.playing=!st.playing;if(st.playing&&st.t>=anim.dur)st.t=0;setPP()};
  sl.onclick=()=>{st.speed=st.speed===1?.45:1;sl.setAttribute("aria-pressed",st.speed!==1)};
  ctrl.querySelector(".rp").onclick=()=>{st.t=0;st.playing=true;setPP();draw(0)};
  draw(st.t);
  return {el:wrap,st,anim,draw};
}
// Boucle unique : n'anime que les schémas visibles
const players=new Set();
let rafOn=false;
function loop(ts){
  for(const p of players){
    if(!p.el.isConnected){players.delete(p);continue}
    const dt=p.st.last?Math.min(.1,(ts-p.st.last)/1000):0;p.st.last=ts;
    if(!p.st.visible||!p.st.playing) continue;
    p.st.t+=dt*p.st.speed;
    if(p.st.t>p.anim.dur+1.4) p.st.t=0; // petite pause puis on recommence
    p.draw(Math.min(p.st.t,p.anim.dur));
  }
  if(players.size) requestAnimationFrame(loop); else rafOn=false;
}
const io=new IntersectionObserver(es=>es.forEach(e=>{const p=[...players].find(p=>p.el===e.target);if(p)p.st.visible=e.isIntersecting}),{threshold:.25});
function mountPlayer(anim){
  const p=makePlayer(anim);players.add(p);io.observe(p.el);
  if(!rafOn){rafOn=true;requestAnimationFrame(loop)}
  return p.el;
}

/* ---------- Écrans ---------- */
const cstore={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const won=()=>cstore.get("coach-badges")||[];
const legendHTML=`<div class="legend"><span><i style="background:var(--me)"></i>Toi</span><span><i style="background:var(--team)"></i>Tes copains</span><span><i style="background:var(--opp)"></i>Adversaires</span><span><i style="background:#fff;border:1px solid #333"></i>Ballon</span></div>`;

const POSTES={
  ad:{tab:"Ailier droit",hi:"Salut, ailier droit !",txt:"Une leçon par semaine, 10 minutes, et tu deviens un super ailier.",fin:"un vrai ailier droit"},
  att:{tab:"Attaquant",hi:"Salut, attaquant !",txt:"Apprends à te démarquer, à marquer et à gêner les défenseurs.",fin:"un vrai buteur"},
  mil:{tab:"Milieu",hi:"Salut, milieu !",txt:"Le cœur de l'équipe : se montrer, regarder, faire avancer le ballon… et défendre.",fin:"un vrai chef du milieu"}};
const posOf=l=>l.pos||"ad";
const ofPos=p=>LESSONS.filter(l=>posOf(l)===p);
const curPos=()=>POSTES[cstore.get("coach-poste")]?cstore.get("coach-poste"):"ad";

function renderCoachHome(root){
  const w=won(),P=curPos(),PL=ofPos(P),wp=PL.filter(l=>w.includes(l.n)).length;
  root.innerHTML=`
    <div class="pos-tabs" role="tablist" aria-label="Choisis ton poste">${Object.keys(POSTES).map(k=>`<button type="button" role="tab" data-p="${k}" aria-selected="${k===P}">${POSTES[k].tab}</button>`).join("")}</div>
    <div class="coach-hero"><div class="avatar" aria-hidden="true">🧢</div>
      <div><p class="hi">${POSTES[P].hi}</p><p>Je suis Coach Max. ${POSTES[P].txt}</p></div></div>
    <div class="badges" aria-label="Mes badges">${PL.map(l=>`<div class="badge ${w.includes(l.n)?"on":""}" title="${l.badgeName}">${l.badge}</div>`).join("")}</div>
    <p class="badges-txt">${wp} badge${wp>1?"s":""} sur ${PL.length}. Réussis le quiz d'une leçon pour gagner son badge.</p>
    <div class="lessons">${PL.map((l,i)=>`<a class="lesson-card" href="#lecon-${l.n}"><div class="n">${i+1}</div>
      <div><strong>${l.title}</strong><span>${l.steps.length} schéma${l.steps.length>1?"s":""} animé${l.steps.length>1?"s":""} · exercice ${l.exo.min} min</span></div>
      <div class="st" aria-label="${w.includes(l.n)?"Badge gagné":"À faire"}">${w.includes(l.n)?l.badge:"›"}</div></a>`).join("")}</div>
    <a class="lesson-card arena" href="#quiz"><div class="n" aria-hidden="true">🏆</div>
      <div><strong>L'arène des quiz</strong><span>${window.Quiz?Quiz.count()+" questions · ":""}quiz du jour, survie, chrono, duel papa</span></div><div class="st">›</div></a>
    <a class="lesson-card r10" href="#ronaldinho"><div class="n" aria-hidden="true">😁</div>
      <div><strong>Le coin Ronaldinho</strong><span>Élastico, petit pont, passe sans regarder… apprends ses gestes</span></div><div class="st">›</div></a>
    <a class="lesson-card" href="#modeles"><div class="n" aria-hidden="true">⭐</div>
      <div><strong>Mes modèles</strong><span>Les joueurs de tes clubs à copier</span></div><div class="st">›</div></a>
    <a class="lesson-card warm" href="#duels"><div class="n" aria-hidden="true">⚔️</div>
      <div><strong>Dribble &amp; duels</strong><span>Dribbler, garder le ballon, le reprendre : fiches animées et quiz</span></div><div class="st">›</div></a>
    <a class="lesson-card warm" href="#gestes"><div class="n" aria-hidden="true">🪄</div>
      <div><strong>Gestes techniques</strong><span>Passement de jambes, crochets, roulette… animés</span></div><div class="st">›</div></a>
    <a class="lesson-card warm" href="#situations"><div class="n" aria-hidden="true">🧠</div>
      <div><strong>Que fais-tu ?</strong><span>${cstore.get("situ-best")!=null?"Ton record : "+cstore.get("situ-best")+"/8":"8 situations de match au hasard · deviens Cerveau d'or"}</span></div><div class="st">${cstore.get("situ-or")?"🧠":"›"}</div></a>
    <a class="lesson-card" href="#regles"><div class="n" aria-hidden="true">📘</div>
      <div><strong>Quiz des règles du foot à 8</strong><span>${cstore.get("regles-best")!=null?"Ton record : "+cstore.get("regles-best")+"/8":"8 questions · deviens Arbitre d'or"}</span></div><div class="st">${cstore.get("regles-or")?"🧑‍⚖️":"›"}</div></a>`;
  root.querySelector(".pos-tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
    cstore.set("coach-poste",b.dataset.p);renderCoachHome(root);window.scrollTo(0,0)});
}

function renderLesson(root,n){
  const l=LESSONS.find(x=>x.n===n); if(!l){location.hash="#coach";return}
  const P=posOf(l),PL=ofPos(P),idx=PL.indexOf(l),nxt=PL[idx+1];cstore.set("coach-poste",P);
  root.innerHTML="";
  const top=document.createElement("div");top.style.cssText="display:flex;flex-direction:column;gap:14px";
  top.innerHTML=`<a class="back" href="#coach">‹ Toutes les leçons</a>
    <div class="lesson-head"><div class="eyebrow">${POSTES[P].tab} · Leçon ${idx+1} sur ${PL.length} · Badge ${l.badge} ${l.badgeName}</div><h2>${l.title}</h2><p>${l.intro}</p></div>${legendHTML}`;
  root.appendChild(top);
  l.steps.forEach(s=>{const d=document.createElement("section");d.className="step";
    d.innerHTML=`<h3>${s.h}</h3>`;d.appendChild(mountPlayer(s.anim));
    const p=document.createElement("p");p.textContent=s.p;d.appendChild(p);root.appendChild(d)});
  // Exercice
  const ex=document.createElement("section");ex.className="box";
  ex.innerHTML=`<h3>🏡 Exercice du jardin : ${l.exo.title}</h3><ol>${l.exo.steps.map(s=>`<li>${s}</li>`).join("")}</ol>
    <div class="timer"><span class="t" id="tm-${l.n}">${l.exo.min}:00</span><button class="btn" id="tm-go-${l.n}" type="button">▶ Démarrer</button><button class="btn ghost" id="tm-rs-${l.n}" type="button">↺</button></div>`;
  root.appendChild(ex);
  let left=l.exo.min*60,iv=null;const tEl=ex.querySelector(".t"),go=ex.querySelector(".btn"),rs=ex.querySelector(".btn.ghost");
  const show=()=>tEl.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;
  go.onclick=()=>{if(iv){clearInterval(iv);iv=null;go.textContent="▶ Reprendre";return}
    if(left<=0)left=l.exo.min*60;go.textContent="⏸ Pause";window.Son&&Son.sifflet();
    iv=setInterval(()=>{if(!tEl.isConnected){clearInterval(iv);return}left--;show();
      if(left<=0){clearInterval(iv);iv=null;tEl.textContent="Bravo ! 💪";go.textContent="▶ Recommencer";try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch{}window.Son&&Son.finMatch();
        try{window.Carte&&Carte.gain("lecon-"+l.n,[Carte.BADGE_STAT[l.n]],l.exo.title)}catch{}}},1000)};
  rs.onclick=()=>{clearInterval(iv);iv=null;left=l.exo.min*60;show();go.textContent="▶ Démarrer"};
  // Quiz
  const qz=document.createElement("section");qz.className="box";qz.innerHTML=`<h3>❓ Le petit quiz</h3>`;
  const good=new Set();
  const winBox=document.createElement("div");
  l.quiz.forEach((q,qi)=>{const d=document.createElement("div");d.className="q";
    d.innerHTML=`<p>${qi+1}. ${q.q}</p>${q.a.map((a,i)=>i).sort(()=>Math.random()-.5).map(i=>`<button type="button" data-i="${i}">${q.a[i]}</button>`).join("")}<div class="fb" aria-live="polite"></div>`;
    let essai=0;
    d.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const i=+b.dataset.i,fb=d.querySelector(".fb");essai++;
      if(i===q.ok){b.classList.add("ok");fb.textContent="✅ "+q.fb;good.add(qi);
        if(essai===1&&window.Carte){const pts=Carte.bonne(Carte.BADGE_STAT[l.n]);if(pts)fb.insertAdjacentHTML("afterend",`<div class="qpts-line">${pts}</div>`)}
        d.querySelectorAll("button").forEach(x=>x.disabled=true);
        if(good.size===l.quiz.length){const w=won();if(!w.includes(l.n)){w.push(l.n);cstore.set("coach-badges",w)}window.Son&&Son.bravo();
          winBox.innerHTML=`<div class="win"><div class="big-badge">${l.badge}</div><b>Badge « ${l.badgeName} » gagné !</b>${PL.every(x=>won().includes(x.n))?`Tu as tous les badges ${POSTES[P].tab.toLowerCase()} : tu es ${POSTES[P].fin} ! 🏆`:"Bravo champion, à la semaine prochaine pour la suite !"}</div>`}}
      else{b.classList.add("ko");fb.textContent="Presque ! Réessaie 😉"}});
    qz.appendChild(d)});
  qz.appendChild(winBox);root.appendChild(qz);
  // Résumé + vidéos
  const rc=document.createElement("section");rc.className="box";
  rc.innerHTML=`<h3>📝 À retenir</h3><ul>${l.recap.map(r=>`<li>${r}</li>`).join("")}</ul>
    <h3>▶️ Pour voir en vidéo</h3><p style="margin:0;color:var(--muted);font-size:.9rem">Touche une recherche pour ouvrir les vidéos sur YouTube :</p>
    <div class="yt">${l.yt.map(y=>`<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(y)}" target="_blank" rel="noopener">▶ ${y}</a>`).join("")}</div>
    ${nxt?`<a class="btn" style="text-align:center;text-decoration:none" href="#lecon-${nxt.n}">Leçon suivante ›</a>`:""}`;
  root.appendChild(rc);
}

window.Coach={renderCoachHome,renderLesson,makePlayer,mountPlayer,LESSONS,won,POSTES};
