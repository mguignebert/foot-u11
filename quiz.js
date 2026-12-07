/* L'arène des quiz (#quiz) : toutes les questions de l'appli + de nouvelles, rangées par thème.
   Modes : quiz du jour, par thème, survie, chrono 60 s, mes erreurs, duel contre papa.
   Une question est « apprise » quand elle a été réussie 2 fois, et la dernière fois. Après chaque réponse : lien vidéo YouTube. */
(function(){
const qs_={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const yt=q=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const mix=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};

/* ---------- Nouvelles questions ---------- */
const TECH=[
 {q:"Pour faire une passe précise, tu utilises…",a:["L'intérieur du pied","La pointe du pied","Le talon"],ok:0,x:"L'intérieur du pied, c'est la plus grande surface : la passe part tout droit.",v:"passe intérieur du pied tuto enfant"},
 {q:"Pour une frappe forte, tu tapes avec…",a:["Les lacets","La pointe","La semelle"],ok:0,x:"Les lacets, cheville bloquée, pointe du pied vers le bas.",v:"frappe coup de pied lacets tuto enfant"},
 {q:"Où places-tu ton pied d'appui pour frapper ?",a:["À côté du ballon","Loin derrière le ballon","Sur le ballon"],ok:0,x:"Le pied d'appui à côté du ballon, pointé vers la cible.",v:"pied d'appui frappe football"},
 {q:"Tu frappes, le ballon monte dans les nuages. Pourquoi ?",a:["Je me suis penché en arrière","J'ai regardé le ballon","J'ai bloqué ma cheville"],ok:0,x:"Penche-toi un peu au-dessus du ballon pour qu'il reste bas.",v:"comment ne pas frapper trop haut football"},
 {q:"Un ballon arrive en l'air. Pour l'amortir…",a:["Je raidis ma jambe","Je recule un peu la surface au contact, comme un coussin","Je le frappe fort"],ok:1,x:"Comme un coussin : la surface recule et le ballon s'arrête devant toi.",v:"amorti du pied tuto enfant"},
 {q:"Avec quelle partie de la tête faut-il jouer ?",a:["Le front","Le dessus du crâne","L'arrière de la tête"],ok:0,x:"Le front, yeux ouverts, et c'est toi qui vas vers le ballon.",v:"jeu de tête football enfant technique"},
 {q:"Pour conduire vite en ligne droite, tu pousses le ballon avec…",a:["L'extérieur du pied","Le talon","Le genou"],ok:0,x:"L'extérieur du pied : tu cours normalement et le ballon suit.",v:"conduite de balle extérieur du pied"},
 {q:"Pour jongler, ta cheville doit être…",a:["Bloquée, pointe un peu tendue","Toute molle","Tournée vers l'intérieur"],ok:0,x:"Cheville bloquée : le ballon remonte droit, sans tourner.",v:"apprendre à jongler football enfant"},
 {q:"Le contrôle orienté, c'est…",a:["Arrêter le ballon net","Contrôler en envoyant le ballon là où je veux aller","Laisser passer le ballon"],ok:1,x:"Ta première touche t'emmène déjà vers l'endroit libre.",v:"contrôle orienté tuto enfant"},
 {q:"Pour centrer depuis l'aile droite, tu frappes plutôt avec…",a:["L'intérieur du pied droit, sous le ballon","La pointe","Le talon"],ok:0,x:"L'intérieur du pied, un peu sous le ballon, pour qu'il se lève vers le but.",v:"centre football tuto enfant"},
 {q:"Le pied le plus important à travailler quand on est droitier ?",a:["Le gauche, pour avoir deux bons pieds","Le droit seulement","Aucun"],ok:0,x:"Un joueur à deux pieds est beaucoup plus dur à défendre.",v:"travailler son mauvais pied football enfant"},
 {q:"Une passe bien dosée, c'est une passe…",a:["Le plus fort possible","Assez forte pour arriver, assez douce pour être contrôlée","Toute molle"],ok:1,x:"Le bon dosage aide ton copain à bien contrôler.",v:"dosage passe football exercice"},
 {q:"Pour une passe au sol, tu tapes le ballon…",a:["Au milieu","Tout en bas","Tout en haut"],ok:0,x:"Au milieu du ballon : il roule bien au sol.",v:"passe au sol football technique"},
 {q:"Pour lober le gardien, tu frappes…",a:["Sous le ballon, doucement","Au milieu, très fort","Avec le talon"],ok:0,x:"Le pied passe sous le ballon pour le faire monter par-dessus le gardien.",v:"lob football tuto enfant"},
 {q:"La semelle sert surtout à…",a:["Frapper fort","Arrêter ou tirer le ballon vers soi","Faire des têtes"],ok:1,x:"La semelle bloque, tire et fait rouler le ballon.",v:"semelle football technique enfant"},
 {q:"Quand le ballon arrive vers toi, tu…",a:["Attends sans bouger","Vas à sa rencontre","Recules"],ok:1,x:"Aller vers le ballon empêche l'adversaire de le couper.",v:"aller à la rencontre du ballon football"},
 {q:"Pour une reprise de volée, le plus important est…",a:["Regarder le ballon jusqu'au contact","Fermer les yeux","Courir très vite"],ok:0,x:"Les yeux sur le ballon jusqu'au bout.",v:"reprise de volée tuto enfant"},
 {q:"La position du corps pour recevoir : …",a:["Ouverte, de trois-quarts, pour voir le jeu","Dos au jeu","Assis"],ok:0,x:"De trois-quarts, tu vois le ballon ET le terrain.",v:"position du corps réception football"},
 {q:"Pour tirer au but, tu vises…",a:["Le milieu, sur le gardien","Les coins, loin du gardien","Le ciel"],ok:1,x:"Les coins sont les plus durs à arrêter.",v:"où tirer pour marquer football enfant"},
 {q:"Pour une passe longue en l'air, tu frappes…",a:["Le bas du ballon avec les lacets ou l'intérieur","Le haut du ballon","Le ballon avec la semelle"],ok:0,x:"Taper le bas du ballon le fait monter.",v:"passe longue football tuto"},
 {q:"Pendant la conduite de balle, tes bras…",a:["T'aident à garder l'équilibre","Restent collés au corps","Sont dans les poches"],ok:0,x:"Les bras équilibrent ton corps, surtout dans les changements de direction.",v:"équilibre dribble football"},
 {q:"Après un contrôle raté, tu…",a:["Abandonnes","Fonces tout de suite récupérer le ballon","Regardes l'arbitre"],ok:1,x:"Réagis vite : souvent tu peux encore le reprendre.",v:"réaction après erreur football enfant"},
 {q:"Pour une frappe enroulée (qui tourne), tu utilises…",a:["L'intérieur du pied, sur le côté du ballon","La pointe","Le tibia"],ok:0,x:"L'intérieur du pied sur le côté du ballon le fait tourner.",v:"frappe enroulée tuto enfant"},
 {q:"Une touche de balle « de fourmi », c'est…",a:["Une toute petite touche","Une grosse frappe","Un tacle"],ok:0,x:"De toutes petites touches quand un défenseur est proche.",v:"petites touches de balle football"},
];
const TACT=[
 {q:"En attaque, l'équipe doit être…",a:["Large et en profondeur, pour avoir de la place","Toute serrée autour du ballon","Dans sa surface"],ok:0,x:"Large et en profondeur : ça crée des espaces.",v:"occupation du terrain football enfant"},
 {q:"En défense, l'équipe doit être…",a:["Groupée et compacte","Toute éparpillée","Devant le but adverse"],ok:0,x:"Groupés, il n'y a pas d'espace entre nous.",v:"bloc compact football explication"},
 {q:"Un « appel », c'est…",a:["Crier très fort","Courir dans un espace pour recevoir le ballon","Téléphoner au coach"],ok:1,x:"Tu cours vers l'espace libre avant la passe.",v:"appel de balle football enfant"},
 {q:"Le une-deux, c'est…",a:["Une passe, je cours, mon copain me la rend","Deux tirs","Deux dribbles"],ok:0,x:"Passe, démarrage, et le ballon revient : le défenseur est dépassé.",v:"une deux football exercice"},
 {q:"Pourquoi former des triangles avec les copains ?",a:["Pour toujours avoir 2 solutions de passe","Parce que c'est joli","Pour se cacher"],ok:0,x:"En triangle, le porteur a toujours deux passes possibles.",v:"jeu en triangle football"},
 {q:"Un attaquant adverse est seul derrière toi. Tu…",a:["Le laisses","Le marques : tu restes près de lui, entre lui et le but","Pars en attaque"],ok:1,x:"Marquer, c'est être entre ton adversaire et ton but.",v:"marquage football enfant"},
 {q:"La couverture, c'est…",a:["Se mettre derrière le copain qui défend, au cas où il est dribblé","Se couvrir avec une couverture","Aller tout devant"],ok:0,x:"Si ton copain est passé, tu es là pour aider.",v:"couverture défensive football"},
 {q:"On perd le ballon. L'ailier…",a:["Reste devant à attendre","Revient aider à défendre","S'assoit"],ok:1,x:"Tout le monde défend, tout le monde attaque.",v:"repli défensif ailier"},
 {q:"Au corner pour nous, où te mets-tu si tu es petit et rapide ?",a:["Près du poteau ou en retrait, pour les ballons qui traînent","Dans nos buts","Sur la ligne de touche"],ok:0,x:"Les ballons qui traînent, c'est souvent pour les plus rapides !",v:"placement corner football enfant"},
 {q:"Changer le jeu, c'est…",a:["Envoyer le ballon de l'autre côté du terrain, là où il y a de la place","Changer de maillot","Arrêter de jouer"],ok:0,x:"Si un côté est bouché, l'autre est souvent libre.",v:"changer le jeu football"},
 {q:"Le gardien a le ballon dans les mains. Que font les défenseurs ?",a:["Ils s'écartent pour lui offrir une passe","Ils restent collés à lui","Ils partent au vestiaire"],ok:0,x:"S'écarter crée des solutions de relance.",v:"relance gardien football enfant"},
 {q:"Contre-attaque : il faut…",a:["Aller vite vers le but avant que l'adversaire se replace","Ralentir","Faire 20 passes en arrière"],ok:0,x:"La contre-attaque, c'est la vitesse.",v:"contre attaque football explication"},
 {q:"Le ballon est de l'autre côté du terrain. L'ailier droit…",a:["Reste collé à sa ligne","Resserre un peu vers le milieu pour aider","Sort du terrain"],ok:1,x:"Loin du ballon, on se rapproche du jeu.",v:"placement ailier loin du ballon"},
 {q:"Un coup franc pour l'adversaire près de notre but : on fait…",a:["Un mur","Une sieste","Rien du tout"],ok:0,x:"Le mur protège une partie du but.",v:"mur coup franc football"},
 {q:"Jouer « vers l'avant », c'est…",a:["Chercher d'abord une passe qui fait avancer l'équipe","Toujours tirer","Toujours passer en arrière"],ok:0,x:"Si une passe en avant est possible et sûre, joue-la.",v:"passe vers l'avant football enfant"},
 {q:"Ton copain a le ballon et se fait presser. Tu…",a:["Te caches derrière un adversaire","Te montres, tout près, pour l'aider","Regardes ailleurs"],ok:1,x:"Se montrer, c'est offrir une solution.",v:"soutien porteur du ballon football"},
 {q:"Quand ton équipe récupère le ballon, l'ailier…",a:["Écarte et file devant","Reste en défense","Demande un changement"],ok:0,x:"Écarter le jeu donne de la place à toute l'équipe.",v:"ailier écarter le jeu"},
 {q:"Dans la surface adverse, sur un centre, tu vises…",a:["Le premier poteau, le point de penalty ou le second poteau","Le milieu de terrain","Le banc"],ok:0,x:"Ce sont les 3 zones où arrivent les centres.",v:"attaquer le centre football"},
 {q:"Qui doit parler sur le terrain ?",a:["Tout le monde","Seulement le coach","Personne"],ok:0,x:"« J'ai ! », « Seul ! », « Derrière ! » : parler aide l'équipe.",v:"communication football enfant"},
 {q:"Fermer l'axe en défense, c'est…",a:["Empêcher l'adversaire de passer par le milieu, vers notre but","Fermer la porte du vestiaire","Laisser le milieu libre"],ok:0,x:"Le milieu mène tout droit à notre but : on le ferme d'abord.",v:"fermer l'axe défense football"},
];
const CULT=[
 {q:"Combien de fois la France a-t-elle gagné la Coupe du monde ?",a:["2 fois (1998 et 2018)","1 fois","4 fois"],ok:0,x:"En 1998 à la maison, et en 2018 en Russie.",v:"France champion du monde 2018 résumé"},
 {q:"Tous les combien d'années a lieu la Coupe du monde ?",a:["Tous les 4 ans","Tous les ans","Tous les 10 ans"],ok:0,x:"Tous les 4 ans, comme les Jeux olympiques.",v:"histoire coupe du monde football enfant"},
 {q:"La Coupe du monde 2026 se joue dans quels pays ?",a:["États-Unis, Canada et Mexique","France","Brésil"],ok:0,x:"Trois pays, et pour la première fois 48 équipes !",v:"coupe du monde 2026"},
 {q:"Combien d'équipes à la Coupe du monde 2026 ?",a:["48","32","16"],ok:0,x:"48 équipes, contre 32 avant.",v:"coupe du monde 2026 48 équipes"},
 {q:"Quel est le surnom de l'équipe de France ?",a:["Les Bleus","Les Rouges","Les Lions"],ok:0,x:"Les Bleus, à cause de leur maillot.",v:"équipe de France les Bleus plus beaux buts"},
 {q:"Quel animal est sur le maillot de l'équipe de France ?",a:["Un coq","Un lion","Un aigle"],ok:0,x:"Le coq, symbole de la France.",v:"coq maillot équipe de France histoire"},
 {q:"Dans quel club joue Kylian Mbappé depuis 2024 ?",a:["Le Real Madrid","Le PSG","Monaco"],ok:0,x:"Il est parti du PSG au Real Madrid en 2024.",v:"Mbappé plus beaux buts"},
 {q:"Quel était le tout premier club de Kylian Mbappé ?",a:["L'AS Bondy","Le Real Madrid","Marseille"],ok:0,x:"Il a commencé à l'AS Bondy, comme toi dans ton club !",v:"Mbappé enfance AS Bondy"},
 {q:"Qui a gagné le Ballon d'Or 2025 ?",a:["Ousmane Dembélé","Lionel Messi","Kylian Mbappé"],ok:0,x:"Ousmane Dembélé, l'ailier du PSG et des Bleus !",v:"Dembélé ballon d'or 2025"},
 {q:"Ousmane Dembélé joue à quel poste ?",a:["Ailier, comme toi !","Gardien","Défenseur central"],ok:0,x:"Un ailier qui dribble des deux pieds : un super modèle.",v:"Dembélé dribbles"},
 {q:"Quel club a gagné la Ligue des champions 2025 ?",a:["Le Paris Saint-Germain","Le Real Madrid","Liverpool"],ok:0,x:"Le PSG a battu l'Inter Milan 5-0 en finale.",v:"PSG Inter finale 2025 résumé"},
 {q:"Le surnom du trophée de la Ligue des champions ?",a:["La coupe aux grandes oreilles","La coupe dorée","Le saladier"],ok:0,x:"À cause de ses deux grandes anses.",v:"coupe aux grandes oreilles histoire"},
 {q:"Qui détient le record de Ballons d'Or ?",a:["Lionel Messi (8)","Cristiano Ronaldo","Zinédine Zidane"],ok:0,x:"Messi en a gagné 8.",v:"Messi meilleurs dribbles"},
 {q:"Lionel Messi est de quel pays ?",a:["Argentine","Espagne","Brésil"],ok:0,x:"Argentin, champion du monde en 2022.",v:"Messi dribbles enfant"},
 {q:"Cristiano Ronaldo est de quel pays ?",a:["Portugal","Brésil","Italie"],ok:0,x:"Portugais, surnommé CR7.",v:"Cristiano Ronaldo gestes techniques"},
 {q:"Quel joueur brésilien a gagné 3 Coupes du monde ?",a:["Pelé","Neymar","Ronaldinho"],ok:0,x:"Pelé : 1958, 1962 et 1970.",v:"Pelé plus beaux buts"},
 {q:"En finale 1998, Zidane a marqué…",a:["2 buts de la tête","3 penaltys","Aucun but"],ok:0,x:"Deux têtes contre le Brésil, victoire 3-0.",v:"finale 1998 France Brésil résumé"},
 {q:"Où se trouve le Stade de France ?",a:["À Saint-Denis, près de Paris","À Marseille","À Lyon"],ok:0,x:"C'est le plus grand stade de France.",v:"Stade de France visite"},
 {q:"Le stade de l'OM (Marseille) s'appelle…",a:["Le Vélodrome","Le Parc des Princes","Le Stade Bollaert"],ok:0,x:"Le Vélodrome ! Le Parc des Princes, c'est le PSG.",v:"stade Vélodrome ambiance"},
 {q:"Le stade du PSG s'appelle…",a:["Le Parc des Princes","Le Vélodrome","Le Camp Nou"],ok:0,x:"Le Parc des Princes, à Paris.",v:"Parc des Princes ambiance"},
 {q:"Quel club est surnommé « les Verts » ?",a:["Saint-Étienne","Nantes","Lens"],ok:0,x:"L'AS Saint-Étienne, 10 fois champion de France.",v:"Saint-Étienne les Verts histoire"},
 {q:"Le plus vieux club de football de France ?",a:["Le Havre AC, en Normandie","Le PSG","Monaco"],ok:0,x:"Le Havre, fondé en 1872. La Normandie, comme nous !",v:"Le Havre AC doyen histoire"},
 {q:"Le club pro de Caen s'appelle…",a:["Le Stade Malherbe de Caen","Le FC Caen-Ville","L'Olympique de Caen"],ok:0,x:"Le SM Caen joue au stade Michel-d'Ornano.",v:"SM Caen plus beaux buts"},
 {q:"Combien de temps dure un match chez les pros ?",a:["90 minutes (2 fois 45)","60 minutes","120 minutes"],ok:0,x:"2 mi-temps de 45 minutes, plus le temps additionnel.",v:"durée match football règles"},
 {q:"Un « coup du chapeau », c'est…",a:["Marquer 3 buts dans le même match","Mettre un chapeau","Un tir de la tête"],ok:0,x:"3 buts, on dit aussi un triplé.",v:"plus beaux coups du chapeau"},
 {q:"La VAR, c'est…",a:["L'arbitrage vidéo","Un club","Un geste technique"],ok:0,x:"Des arbitres regardent la vidéo pour aider l'arbitre.",v:"VAR explication enfant"},
 {q:"Quel pays a gagné l'Euro 2024 ?",a:["L'Espagne","La France","L'Angleterre"],ok:0,x:"L'Espagne a battu l'Angleterre en finale.",v:"Euro 2024 finale résumé"},
 {q:"La France a gagné l'Euro en…",a:["1984 et 2000","1998 seulement","Jamais"],ok:0,x:"1984 avec Platini, 2000 avec Zidane.",v:"France Euro 2000 finale"},
 {q:"Le numéro 10, c'est souvent…",a:["Le meneur de jeu, le créateur","Le gardien","Le remplaçant"],ok:0,x:"Zidane, Messi, Pelé… des numéros 10 !",v:"meneur de jeu numéro 10 explication"},
 {q:"Qui a gagné la Coupe du monde 2022 ?",a:["L'Argentine","La France","Le Brésil"],ok:0,x:"L'Argentine de Messi, contre la France, aux tirs au but.",v:"finale coupe du monde 2022 résumé"},
 {q:"Michael Olise, Désiré Doué, Bradley Barcola jouent souvent…",a:["Sur les ailes","Dans les buts","En défense centrale"],ok:0,x:"Des ailiers français à regarder pour apprendre !",v:"meilleurs ailiers français dribbles"},
 {q:"Combien de joueurs dans une équipe chez les pros ?",a:["11","8","5"],ok:0,x:"11 chez les grands. Toi en U11, c'est 8.",v:"football à 11 explication"},
];
const SANTE=[
 {q:"Pendant le match, tu bois…",a:["De l'eau, par petites gorgées","Du soda","Rien du tout"],ok:0,x:"L'eau, c'est le carburant du footballeur.",v:"hydratation sport enfant"},
 {q:"Combien d'heures dort un joueur de 9-10 ans ?",a:["Environ 10 heures","5 heures","15 heures"],ok:0,x:"Entre 9 et 12 heures : c'est en dormant que le corps récupère et grandit.",v:"sommeil sportif enfant"},
 {q:"La veille d'un plateau, le soir…",a:["Je me couche tôt","Je joue aux jeux vidéo très tard","Je ne mange pas"],ok:0,x:"Bien dormir = plus d'énergie le samedi.",v:"préparer un match la veille enfant"},
 {q:"Pourquoi s'échauffer avant de jouer ?",a:["Pour préparer les muscles et éviter les blessures","Pour se fatiguer","Ça ne sert à rien"],ok:0,x:"Muscles chauds = moins de blessures et plus de vitesse.",v:"échauffement football enfant"},
 {q:"Les protège-tibias sont…",a:["Obligatoires en match","Interdits","Seulement pour le gardien"],ok:0,x:"Obligatoires : ils protègent tes jambes des coups.",v:"protège tibias football"},
 {q:"Avant un match, le repas se prend…",a:["2 à 3 heures avant","Juste 5 minutes avant","Pendant le match"],ok:0,x:"Le temps de digérer, pour ne pas avoir mal au ventre.",v:"alimentation avant match enfant"},
 {q:"Un bon goûter de sportif ?",a:["Une banane et de l'eau","Des bonbons et un soda","Rien"],ok:0,x:"Les fruits donnent de l'énergie qui dure.",v:"goûter sportif enfant"},
 {q:"Après l'effort, tu…",a:["Bois, manges un peu et te reposes","Ne bois surtout pas","Recommences tout de suite à sprinter"],ok:0,x:"Récupérer fait partie de l'entraînement.",v:"récupération après sport enfant"},
 {q:"Tu as une crampe au mollet. Tu…",a:["Étires doucement le mollet","Continues à sprinter","Sautes sur un pied"],ok:0,x:"On tire doucement la pointe du pied vers soi.",v:"crampe mollet que faire"},
 {q:"Tu prends un coup sur la jambe, ça gonfle. Le mieux ?",a:["Du froid (glace dans un linge) et le dire à un adulte","Rien","Du chaud"],ok:0,x:"Le froid calme la douleur. Et toujours prévenir un adulte.",v:"premiers soins coup sport enfant"},
 {q:"Tes lacets…",a:["Bien attachés, avec un double nœud","Défaits, c'est plus joli","Coupés"],ok:0,x:"Lacets défaits = chute assurée.",v:"bien lacer chaussures de foot"},
 {q:"Les légumes et les féculents (pâtes, riz), c'est…",a:["Bon pour l'énergie du sportif","Interdit","Seulement pour les adultes"],ok:0,x:"Les pâtes et le riz donnent de l'énergie pour courir.",v:"alimentation footballeur enfant"},
 {q:"Les écrans juste avant de dormir…",a:["Empêchent de bien s'endormir","Aident à dormir","N'ont aucun effet"],ok:0,x:"La lumière des écrans réveille le cerveau.",v:"écrans et sommeil enfant"},
 {q:"Tu as mal quelque part pendant le match. Tu…",a:["Le dis tout de suite au coach","Caches la douleur","Pleures en silence"],ok:0,x:"Le dire, c'est malin : on évite que ça s'aggrave.",v:"blessure sport enfant que faire"},
 {q:"Pour devenir plus rapide, il faut…",a:["Faire des petits sprints, bien reposé","Manger des bonbons","Ne jamais courir"],ok:0,x:"Des sprints courts et intenses, avec du repos entre.",v:"exercice vitesse enfant football"},
 {q:"S'étirer, c'est mieux…",a:["Doucement, après le sport","Très fort avant de sprinter","Jamais"],ok:0,x:"Après l'effort, doucement, sans à-coups.",v:"étirements après football enfant"},
 {q:"Par grand froid au plateau, tu…",a:["Mets un sous-maillot et restes en mouvement","Viens en short et t-shirt","Restes immobile"],ok:0,x:"Garde la chaleur : sous-maillot, gants, et tu bouges.",v:"jouer au foot quand il fait froid"},
 {q:"Il fait très chaud. Tu…",a:["Bois encore plus souvent et te mets à l'ombre à la pause","Ne bois pas","Cours au soleil sans casquette entre les matchs"],ok:0,x:"Par la chaleur, le corps a besoin de beaucoup d'eau.",v:"sport chaleur enfant conseils"},
 {q:"Pourquoi prendre une douche après le sport ?",a:["Pour être propre et détendre les muscles","Pour se fatiguer","Ça ne sert à rien"],ok:0,x:"Une douche tiède aide aussi à récupérer.",v:"hygiène sportif enfant"},
 {q:"Un petit-déjeuner de champion ?",a:["Pain ou céréales, un fruit, un laitage, de l'eau","Rien","Des chips"],ok:0,x:"Le petit-déjeuner donne l'énergie du matin.",v:"petit déjeuner sportif enfant"},
];
const MENTAL=[
 {q:"Tu rates une occasion facile. Tu…",a:["Oublies vite et te prépares pour la suivante","Pleures jusqu'à la fin","Arrêtes de tirer"],ok:0,x:"Même Mbappé rate. Les champions retentent.",v:"mental footballeur rebondir après erreur"},
 {q:"Ton copain fait une erreur. Tu…",a:["L'encourages : « Pas grave, on continue ! »","Te moques de lui","Cries sur lui"],ok:0,x:"Une équipe qui s'encourage joue mieux.",v:"esprit d'équipe football enfant"},
 {q:"L'arbitre siffle contre toi, tu n'es pas d'accord. Tu…",a:["Acceptes et te replaces","Râles très fort","Tapes dans le ballon"],ok:0,x:"L'arbitre a toujours raison sur le terrain. Respect !",v:"respect arbitre football enfant"},
 {q:"À la fin du match, on…",a:["Serre la main des adversaires et de l'arbitre","Part sans rien dire","Se moque des perdants"],ok:0,x:"Gagner ou perdre, on se serre la main.",v:"fair play football enfant"},
 {q:"Ton équipe a perdu. Tu…",a:["Félicites les adversaires et penses à ce que tu peux améliorer","Insultes l'arbitre","Jettes ton maillot"],ok:0,x:"Chaque défaite t'apprend quelque chose.",v:"apprendre de la défaite sport enfant"},
 {q:"Un adversaire est blessé par terre. Tu…",a:["Mets le ballon en touche pour qu'il soit soigné","Continues et marques","Rigoles"],ok:0,x:"C'est le fair-play, et on te rendra le ballon.",v:"fair play blessé ballon en touche"},
 {q:"Avant de tirer un penalty, tu…",a:["Respires profondément et choisis ton côté","Changes d'avis 5 fois","Fermes les yeux"],ok:0,x:"Choisis ton côté AVANT de courir, et ne change pas.",v:"comment tirer un penalty enfant"},
 {q:"Le coach te met remplaçant. Tu…",a:["Encourages l'équipe et es prêt quand tu entres","Boudes","Pars"],ok:0,x:"Tout le monde joue, chacun son tour. Sois prêt !",v:"être remplaçant football enfant"},
 {q:"Pendant le match, papa crie des conseils. Qui écoutes-tu ?",a:["Le coach","Papa","Personne"],ok:0,x:"Pendant le match, c'est le coach qui décide. Papa t'encourage !",v:"rôle parents bord du terrain football"},
 {q:"Pour progresser vite, le plus important ?",a:["S'entraîner un peu tous les jours","Jouer une fois par mois","Regarder seulement à la télé"],ok:0,x:"10 minutes par jour valent mieux qu'une heure par mois.",v:"progresser football enfant conseils"},
 {q:"Tu as peur avant un match. C'est…",a:["Normal, même les pros ont le trac","Grave","Interdit"],ok:0,x:"Un peu de stress, ça rend plus concentré.",v:"gérer le stress avant un match enfant"},
 {q:"Un adversaire te provoque. Tu…",a:["Restes calme et réponds avec le ballon","Le pousses","L'insultes"],ok:0,x:"La meilleure réponse : un beau dribble, ou un but !",v:"rester calme football enfant"},
 {q:"Tu marques un but. Tu…",a:["Fêtes avec tes copains, sans te moquer de l'adversaire","Te moques du gardien","Ne fais rien"],ok:0,x:"Fêter, oui ; se moquer, non.",v:"célébrations de but"},
 {q:"Être un bon capitaine, c'est…",a:["Encourager, montrer l'exemple et parler avec l'arbitre poliment","Crier sur tout le monde","Garder le ballon pour soi"],ok:0,x:"Le capitaine montre l'exemple.",v:"rôle du capitaine football enfant"},
 {q:"Tu as fait un beau match mais l'équipe a perdu. Tu…",a:["Es fier de tes efforts et tu gardes le sourire","Dis que c'est la faute des autres","Quittes le club"],ok:0,x:"On gagne et on perd ensemble.",v:"esprit d'équipe enfant sport"},
 {q:"Ton copain est meilleur que toi au dribble. Tu…",a:["Le regardes faire pour apprendre, et tu t'entraînes","Es jaloux","Arrêtes le foot"],ok:0,x:"Apprendre des autres, c'est malin.",v:"apprendre en regardant football"},
 {q:"Pendant le match, tu penses…",a:["À la prochaine action","À ton erreur d'il y a 5 minutes","Au goûter"],ok:0,x:"Reste dans le présent : la prochaine action est la plus importante.",v:"concentration football enfant"},
 {q:"Le meilleur joueur d'une équipe, c'est…",a:["Celui qui fait jouer les autres et ne lâche rien","Celui qui ne passe jamais","Celui qui crie le plus"],ok:0,x:"Le foot est un sport collectif.",v:"jouer collectif football enfant"},
 {q:"Fixe-toi un objectif pour samedi, par exemple…",a:["Tenter 3 dribbles et revenir défendre à chaque perte","Ne pas toucher le ballon","Marquer 10 buts sinon rien"],ok:0,x:"Un petit objectif réaliste, et tu le vérifies après le match.",v:"objectifs sportifs enfant"},
 {q:"Tu n'as pas envie d'aller à l'entraînement. Tu…",a:["Y vas quand même : tu seras content après","Restes au lit","Fais semblant d'être malade"],ok:0,x:"Les champions s'entraînent même quand c'est dur.",v:"motivation sport enfant"},
];
const GARDIEN=[
 {q:"Où le gardien peut-il prendre le ballon avec les mains ?",a:["Dans sa surface de réparation","Partout sur le terrain","Nulle part"],ok:0,x:"Seulement dans sa surface.",v:"règles gardien de but enfant"},
 {q:"Un copain fait une passe en retrait au pied au gardien. Le gardien…",a:["Doit jouer au pied, pas à la main","Peut la prendre à la main","Doit sortir du terrain"],ok:0,x:"Passe au pied d'un copain = interdit de la prendre à la main.",v:"passe en retrait gardien règle"},
 {q:"Pour arrêter un ballon au sol, le gardien…",a:["Se met derrière le ballon, mains en pelle","Le regarde passer","Le frappe"],ok:0,x:"Le corps derrière les mains, au cas où.",v:"arrêt ballon au sol gardien enfant"},
 {q:"Face à un attaquant seul, le gardien…",a:["Avance pour réduire l'angle","Recule au fond du but","Se retourne"],ok:0,x:"En avançant, il cache une plus grande partie du but.",v:"gardien face à face réduire l'angle"},
 {q:"Le latéral droit défend…",a:["Sur le côté droit, face à l'ailier gauche adverse","Au milieu","Dans les buts"],ok:0,x:"C'est souvent lui que tu aides quand tu redescends !",v:"rôle latéral football enfant"},
 {q:"Le défenseur central…",a:["Protège le milieu, devant le gardien","Joue sur l'aile","Ne défend jamais"],ok:0,x:"Il est le gardien du chemin vers le but.",v:"rôle défenseur central enfant"},
 {q:"Le milieu de terrain…",a:["Relie la défense et l'attaque","Reste dans les buts","Ne court jamais"],ok:0,x:"Il récupère et distribue : c'est le moteur.",v:"rôle milieu de terrain enfant"},
 {q:"L'avant-centre…",a:["Est le joueur le plus avancé, pour marquer","Garde les buts","Joue derrière les défenseurs"],ok:0,x:"Il se bat devant pour marquer et faire marquer.",v:"rôle avant centre enfant"},
 {q:"L'ailier droit, c'est…",a:["Toi ! Le joueur rapide du côté droit, devant","Le gardien","Le défenseur central"],ok:0,x:"Vitesse, dribble, centres… et repli défensif !",v:"rôle ailier droit football"},
 {q:"Pourquoi le gardien a-t-il un maillot de couleur différente ?",a:["Pour que l'arbitre le reconnaisse","Pour faire joli","Par hasard"],ok:0,x:"C'est le seul qui a le droit aux mains : on doit le voir.",v:"gardien maillot différent pourquoi"},
 {q:"Sur un centre, le gardien qui sort crie…",a:["« Gardien ! » ou « J'ai ! »","Rien","« Au secours ! »"],ok:0,x:"Il prévient pour éviter le choc avec ses défenseurs.",v:"sortie aérienne gardien"},
 {q:"Le gardien relance vite à la main. Pourquoi ?",a:["Pour lancer une contre-attaque avant que l'adversaire se replace","Pour se débarrasser du ballon","Pour faire peur"],ok:0,x:"Une relance rapide peut créer une occasion.",v:"relance rapide gardien"},
];

/* ---------- Thèmes (questions existantes + nouvelles) ---------- */
function themes(){
  const T=[];
  const lessons=window.Coach?Coach.LESSONS:[];
  const POS={ad:"Ailier droit",att:"Attaquant",mil:"Milieu"};
  T.push({id:"poste",em:"🧢",name:"Mon poste",desc:"Ailier, attaquant, milieu : les leçons du Coach",
    qs:lessons.flatMap(l=>l.quiz.map(q=>({q:q.q,a:q.a,ok:q.ok,x:q.fb,st:Carte.BADGE_STAT[l.n],v:(l.yt&&l.yt[0])||"",from:(POS[l.pos||"ad"])+" · "+l.title})))});
  if(window.Clubs) T.unshift({id:"clubs",em:"❤️",name:"Mes clubs",desc:"PSG, Real Madrid, OL, Bayern et Barça",qs:Clubs.QUIZ.map(q=>({...q,st:"TIR"}))});
  if(window.Ronaldinho) T.splice(1,0,{id:"r10",em:"😁",name:"Ronaldinho",desc:"La carrière du magicien brésilien",qs:Ronaldinho.QUIZ.map(q=>({...q,st:"DRI"}))});
  T.push({id:"tech",em:"🦶",name:"Technique",desc:"Passes, frappes, contrôles, jongles",qs:TECH.map(q=>({...q,st:"CON"}))});
  T.push({id:"tact",em:"🧩",name:"Tactique",desc:"Se placer, se démarquer, défendre ensemble",qs:TACT.map(q=>({...q,st:"PAS"}))});
  if(window.Duels) T.push({id:"duels",em:"⚔️",name:"Dribble & duels",desc:"Garder, dribbler, reprendre le ballon",qs:Duels.QUIZ.map(q=>({...q,v:{DRI:"dribble football enfant tuto",CON:"protéger le ballon football enfant",PAS:"jeu simple passe football enfant",DEF:"défendre 1 contre 1 enfant"}[q.st]}))});
  if(window.Extras&&Extras.RULES) T.push({id:"regles",em:"📘",name:"Règles du foot à 8",desc:"Touche, corner, hors-jeu, fautes…",qs:Extras.RULES.map(q=>({...q,st:"DEF",v:"règles football à 8 U11"}))});
  T.push({id:"postes",em:"🧤",name:"Gardien & postes",desc:"Qui fait quoi sur le terrain",qs:GARDIEN.map(q=>({...q,st:"DEF"}))});
  T.push({id:"cult",em:"🏆",name:"Culture foot",desc:"Coupe du monde, Bleus, stars et clubs",qs:CULT.map(q=>({...q,st:"TIR"}))});
  T.push({id:"sante",em:"💧",name:"Corps de champion",desc:"Dormir, boire, manger, s'échauffer",qs:SANTE.map(q=>({...q,st:"VIT"}))});
  T.push({id:"mental",em:"🧠",name:"Mental & fair-play",desc:"Rebondir, encourager, respecter",qs:MENTAL.map(q=>({...q,st:"PAS"}))});
  for(const t of T) for(const q of t.qs){q.th=t.id;q.id=t.id+":"+hash(q.q);if(!q.v)q.v=t.name+" football enfant"}
  return T;
}
let TH=null;const getTH=()=>TH||(TH=themes());
const allQ=()=>getTH().flatMap(t=>t.qs);

/* ---------- Mémoire : questions apprises ---------- */
const M=()=>qs_.get("qz-m")||{};
const learned=(m,q)=>{const r=m[q.id];return !!r&&r.ok>=2&&r.last===1};
function record(q,good){const m=M(),r=m[q.id]||{ok:0,ko:0,last:0};if(good)r.ok++;else r.ko++;r.last=good?1:0;m[q.id]=r;qs_.set("qz-m",m)}
const pctTheme=t=>{const m=M();return t.qs.length?t.qs.filter(q=>learned(m,q)).length/t.qs.length:0};
const errors=()=>{const m=M();return allQ().filter(q=>m[q.id]&&m[q.id].last===0)};
const medal=p=>p>=.8?"🥇":p>=.5?"🥈":p>=.25?"🥉":"";
// Choisir des questions : d'abord celles pas encore apprises
function pick(list,n){const m=M();const a=mix(list.filter(q=>!learned(m,q))),b=mix(list.filter(q=>learned(m,q)));return a.concat(b).slice(0,n)}
// Quiz du jour : les mêmes 5 questions toute la journée
function daily(){
  const d=new Date(),seed=d.getFullYear()*1000+d.getMonth()*40+d.getDate(),A=allQ();
  let x=seed;const rnd=()=>(x=(x*1103515245+12345)%2147483648)/2147483648;
  const out=[],used=new Set();while(out.length<5&&used.size<A.length){const i=Math.floor(rnd()*A.length);if(!used.has(i)){used.add(i);out.push(A[i])}}
  return out;
}
const todayKey=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};

/* ---------- Accueil de l'arène ---------- */
function renderHub(root){
  const T=getTH(),m=M(),A=allQ(),nL=A.filter(q=>learned(m,q)).length,er=errors().length,rec=qs_.get("qz-rec")||{};
  const dj=qs_.get("qz-daily")||{},doneDaily=dj.date===todayKey();
  root.innerHTML=`<a class="back" href="#coach">‹ Coach</a>
    <div class="arena-h"><h2>L'arène des quiz</h2>
      <p><b>${nL}</b> questions apprises sur <b>${A.length}</b></p>
      <div class="xp-bar"><i style="width:${Math.round(nL/A.length*100)}%"></i></div></div>
    <a class="qd ${doneDaily?"ok":""}" href="#quiz-jour"><span class="qd-e" aria-hidden="true">${doneDaily?"✅":"📅"}</span>
      <div><strong>Le quiz du jour</strong><small>${doneDaily?`Fait aujourd'hui : ${dj.score}/5. Reviens demain !`:"5 questions, les mêmes pour toute la famille. Bonus de points !"}</small></div></a>
    <div class="modes">
      <a href="#quiz-survie"><span aria-hidden="true">❤️</span><b>Survie</b><small>Jusqu'à la première erreur${rec.survie?` · record ${rec.survie}`:""}</small></a>
      <a href="#quiz-chrono"><span aria-hidden="true">⏱️</span><b>Chrono</b><small>60 secondes${rec.chrono?` · record ${rec.chrono}`:""}</small></a>
      <a href="#quiz-erreurs" class="${er?"":"off"}"><span aria-hidden="true">🔁</span><b>Mes erreurs</b><small>${er?er+" question"+(er>1?"s":"")+" à revoir":"Aucune pour l'instant"}</small></a>
      <a href="#quiz-duel"><span aria-hidden="true">👨‍👦</span><b>Duel papa</b><small>Chacun son tour, qui gagne ?</small></a>
    </div>
    <a class="carnet-c" href="#records"><span aria-hidden="true">👨‍👩‍👦</span><div><strong>Records de la famille</strong><small>Survie, chrono et duels : qui est le meilleur ?</small></div><i aria-hidden="true">›</i></a>
    <h2 class="sec-title">Les thèmes</h2>
    <div class="themes">${T.map(t=>{const p=pctTheme(t);return `<a href="#quiz-t-${t.id}"><span class="t-e" aria-hidden="true">${t.em}</span>
      <div><strong>${t.name} ${medal(p)}</strong><small>${t.desc}</small><div class="t-bar"><i style="width:${Math.round(p*100)}%"></i></div></div>
      <span class="t-n">${Math.round(p*100)}%</span></a>`}).join("")}</div>
    <p class="badges-txt">Une question est apprise quand tu l'as réussie 2 fois. 🥉 25 % · 🥈 50 % · 🥇 80 % d'un thème. Chaque bonne réponse du premier coup fait monter ta carte.</p>`;
}

/* ---------- Moteur de partie ---------- */
// opts : {title, back, list, n, mode:"normal"|"survie"|"chrono"|"duel", onEnd(score,total)}
function play(root,o){
  let qs=o.list.slice(),i=0,score=0,left=60,iv=null,turn=0,sc=[0,0];
  const names=o.mode==="duel"?(qs_.get("qz-duel-names")||["Moi","Papa"]):null;
  root.innerHTML=`<a class="back" href="${o.back}">‹ Retour</a>
    <div class="qz-h"><h2>${o.title}</h2><div class="qz-meta"></div></div>
    <div class="qz-prog"><i></i></div><section class="box qz" aria-live="polite"></section>`;
  const box=root.querySelector(".qz"),meta=root.querySelector(".qz-meta"),prog=root.querySelector(".qz-prog i");
  const setMeta=()=>{
    if(o.mode==="chrono") meta.innerHTML=`<span class="chip-t ${left<=10?"hot":""}">⏱️ ${left} s</span><span class="chip-t">✓ ${score}</span>`;
    else if(o.mode==="survie") meta.innerHTML=`<span class="chip-t">❤️ ${score} d'affilée</span>`;
    else if(o.mode==="duel") meta.innerHTML=`<span class="chip-t ${turn===0?"me":""}">${esc(names[0])} ${sc[0]}</span><span class="chip-t ${turn===1?"me":""}">${esc(names[1])} ${sc[1]}</span>`;
    else meta.innerHTML=`<span class="chip-t">${Math.min(i+1,qs.length)}/${qs.length}</span><span class="chip-t">✓ ${score}</span>`;
    prog.style.width=o.mode==="chrono"?(left/60*100)+"%":o.mode==="survie"?"100%":(i/qs.length*100)+"%";
  };
  const end=()=>{clearInterval(iv);prog.style.width="100%";o.onEnd(box,o.mode==="duel"?sc:score,qs.length)};
  if(o.mode==="chrono") iv=setInterval(()=>{if(!box.isConnected){clearInterval(iv);return}left--;setMeta();if(left<=0)end()},1000);
  const show=()=>{
    if(i>=qs.length){if(o.mode==="survie"||o.mode==="chrono"){qs=qs.concat(pick(allQ(),40))}else{end();return}}
    setMeta();
    const q=qs[i],ord=mix(q.a.map((_,k)=>k));
    box.innerHTML=`${o.mode==="duel"?`<p class="qz-turn">À toi, <b>${esc(names[turn])}</b> !</p>`:""}
      <p class="qz-th">${(getTH().find(t=>t.id===q.th)||{}).em||""} ${esc((getTH().find(t=>t.id===q.th)||{}).name||"")}</p>
      <div class="q"><p class="qz-q">${q.q}</p>${ord.map(k=>`<button type="button" data-k="${k}">${q.a[k]}</button>`).join("")}<div class="fb"></div></div>`;
    const d=box.querySelector(".q");
    d.addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(!b||b.disabled)return;
      const k=+b.dataset.k,good=k===q.ok;d.querySelectorAll("button[data-k]").forEach(x=>{x.disabled=true;if(+x.dataset.k===q.ok)x.classList.add("ok")});
      if(!good)b.classList.add("ko");
      if(o.mode!=="duel")record(q,good);
      let pts="";
      if(good){score++;if(o.mode==="duel")sc[turn]++;window.Son&&Son.bip();if(o.mode!=="duel"&&window.Carte)pts=Carte.bonne(q.st||"CON")}
      setMeta();
      const fb=d.querySelector(".fb");
      fb.innerHTML=`${good?"✅ Bravo !":"❌ Raté."} ${q.x||""}<a class="vid" href="${yt(q.v)}" target="_blank" rel="noopener">▶ Voir en vidéo</a>`;
      if(pts)fb.insertAdjacentHTML("afterend",`<div class="qpts-line">${pts}</div>`);
      if(o.mode==="chrono"){setTimeout(()=>{if(box.isConnected&&left>0){i++;show()}},good?500:1100);return}
      const nx=document.createElement("button");nx.className="btn";nx.type="button";
      const over=o.mode==="survie"&&!good;
      nx.textContent=over?"Voir mon score":o.mode!=="survie"&&i+1>=qs.length?"Voir mon score":"Question suivante ›";
      nx.onclick=()=>{if(over){end();return}i++;if(o.mode==="duel")turn=1-turn;show();box.scrollIntoView({behavior:"smooth",block:"start"})};
      d.appendChild(nx);nx.focus({preventScroll:true});
    });
  };
  show();
}
const winBox=(box,em,title,txt,again)=>{setTimeout(()=>window.Home&&Home.flush(),900);box.innerHTML=`<div class="win"><div class="big-badge">${em}</div><b>${title}</b>${txt}</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="${again}" data-again style="text-decoration:none">↺ Rejouer</a><a class="btn ghost" href="#quiz" style="text-decoration:none">L'arène</a></div>`;
  box.querySelector("[data-again]").onclick=e=>{if(location.hash===again){e.preventDefault();window.dispatchEvent(new HashChangeEvent("hashchange"))}}};

function renderTheme(root,id){
  const t=getTH().find(x=>x.id===id);if(!t){location.hash="#quiz";return}
  const before=medal(pctTheme(t));
  play(root,{title:`${t.em} ${t.name}`,back:"#quiz",list:pick(t.qs,10),mode:"normal",onEnd:(box,s,n)=>{
    const p=pctTheme(t),m=medal(p);
    if(m&&m!==before){window.Son&&Son.fanfare();window.Carte&&Carte.toast(`${m} Médaille « ${t.name} » !`)}
    if(s>=7&&window.Carte)Carte.gain("quiz-"+t.id,[t.qs[0].st||"CON"],"Quiz "+t.name);
    winBox(box,s===n?"🏆":s>=7?"👏":"💪",`${s} sur ${n}`,`${s===n?"Sans faute !":s>=7?"Très bien joué !":"Rejoue : les questions ratées reviennent en premier."}<br>${t.name} : ${Math.round(p*100)} % appris ${m}`,"#quiz-t-"+t.id)}});
}
function renderDaily(root){
  const dj=qs_.get("qz-daily")||{},k=todayKey();
  play(root,{title:"📅 Le quiz du jour",back:"#quiz",list:daily(),mode:"normal",onEnd:(box,s)=>{
    const first=dj.date!==k;if(first){qs_.set("qz-daily",{date:k,score:s});if(window.Carte)Carte.gain("quiz-jour",["CON","PAS"],"Quiz du jour")}
    winBox(box,s===5?"🌟":"📅",`${s} sur 5`,first?"Quiz du jour terminé : bonus sur ta carte ! Demande à papa de faire le même.":"Tu l'as déjà fait aujourd'hui. Reviens demain pour un nouveau !","#quiz-jour")}});
}
function renderSurvie(root){
  const rec=qs_.get("qz-rec")||{};
  play(root,{title:"❤️ Survie",back:"#quiz",list:pick(allQ(),40),mode:"survie",onEnd:(box,s)=>{
    const nb=s>(rec.survie||0);if(nb){rec.survie=s;qs_.set("qz-rec",rec);if(s>=5)window.Son&&Son.fanfare()}
    if(s>=8&&window.Carte)Carte.gain("quiz-survie",["DEF"],"Survie");
    winBox(box,nb?"🏆":"❤️",`${s} d'affilée`,nb?"Nouveau record !":`Ton record : ${rec.survie||0}`,"#quiz-survie");window.Famille&&Famille.whoPlayed(box,"survie",s)}});
}
function renderChrono(root){
  const rec=qs_.get("qz-rec")||{};
  play(root,{title:"⏱️ Chrono 60 s",back:"#quiz",list:pick(allQ(),40),mode:"chrono",onEnd:(box,s)=>{
    const nb=s>(rec.chrono||0);if(nb){rec.chrono=s;qs_.set("qz-rec",rec);window.Son&&Son.finMatch()}
    if(s>=8&&window.Carte)Carte.gain("quiz-chrono",["VIT"],"Chrono");
    winBox(box,nb?"🏆":"⏱️",`${s} bonnes réponses`,nb?"Nouveau record !":`Ton record : ${rec.chrono||0}`,"#quiz-chrono");window.Famille&&Famille.whoPlayed(box,"chrono",s)}});
}
function renderErreurs(root){
  const er=mix(errors()).slice(0,10);
  if(!er.length){root.innerHTML=`<a class="back" href="#quiz">‹ Retour</a><div class="win"><div class="big-badge">🎯</div><b>Aucune erreur à revoir</b>Joue des quiz : les questions ratées reviendront ici.</div>`;return}
  play(root,{title:"🔁 Mes erreurs",back:"#quiz",list:er,mode:"normal",onEnd:(box,s,n)=>
    winBox(box,"🔁",`${s} sur ${n} corrigées`,errors().length?`Encore ${errors().length} à revoir.`:"Plus aucune erreur : bravo !","#quiz-erreurs")});
}
function renderDuel(root){
  const nm=qs_.get("qz-duel-names")||[(JSON.parse(localStorage.getItem("carte-profil")||"{}").prenom)||"Moi","Papa"];
  root.innerHTML=`<a class="back" href="#quiz">‹ Retour</a>
    <div class="qz-h"><h2>👨‍👦 Duel papa</h2></div>
    <section class="box"><p style="margin:0">10 questions chacun, à tour de rôle, sur le même téléphone. Celui qui a le plus de bonnes réponses gagne !</p>
      <div class="form"><label for="d1">Joueur 1<input id="d1" value="${esc(nm[0])}" maxlength="12"></label><label for="d2">Joueur 2<input id="d2" value="${esc(nm[1])}" maxlength="12"></label></div>
      <button class="btn" type="button" id="dgo">Coup d'envoi !</button></section>`;
  root.querySelector("#dgo").onclick=()=>{
    qs_.set("qz-duel-names",[root.querySelector("#d1").value.trim()||"Joueur 1",root.querySelector("#d2").value.trim()||"Joueur 2"]);
    const n=qs_.get("qz-duel-names");window.Son&&Son.sifflet();
    play(root,{title:"👨‍👦 Duel",back:"#quiz",list:mix(allQ()).slice(0,20),mode:"duel",onEnd:(box,sc)=>{
      const w=sc[0]===sc[1]?null:sc[0]>sc[1]?0:1;window.Son&&Son.finMatch();window.Famille&&Famille.saveDuel(n,sc);
      winBox(box,w===null?"🤝":"🏆",w===null?`Égalité ${sc[0]} - ${sc[1]}`:`${esc(n[w])} gagne ${Math.max(...sc)} - ${Math.min(...sc)} !`,"Revanche ?","#quiz-duel")}});
  };
}
function route(root,h){
  if(h==="quiz")renderHub(root);else if(h==="quiz-jour")renderDaily(root);else if(h==="quiz-survie")renderSurvie(root);
  else if(h==="quiz-chrono")renderChrono(root);else if(h==="quiz-erreurs")renderErreurs(root);else if(h==="quiz-duel")renderDuel(root);
  else if(h.startsWith("quiz-t-"))renderTheme(root,h.slice(7));else renderHub(root);
}
const count=()=>allQ().length;
window.Quiz={route,count,daily,themes:()=>getTH().map(t=>({id:t.id,em:t.em,name:t.name,p:pctTheme(t)})),learnedCount:()=>{const m=M();return allQ().filter(q=>learned(m,q)).length}};
})();
