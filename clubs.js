/* Ses clubs : PSG, Real Madrid, Olympique lyonnais, Bayern, FC Barcelone. Quiz « Mes clubs », « Le savais-tu ? » du jour, « Mes modèles » (#modeles).
   Pas de logos (ce sont des marques) : juste les noms et les couleurs. Faits vérifiés jusqu'à la saison 2025-2026. */
(function(){
const cs={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const yt=q=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const CLUBS={
  psg:{name:"Paris Saint-Germain",short:"PSG",c1:"#004170",c2:"#da291c",em:"🔵🔴"},
  real:{name:"Real Madrid",short:"Real",c1:"#ffffff",c2:"#febe10",em:"⚪"},
  ol:{name:"Olympique lyonnais",short:"OL",c1:"#ffffff",c2:"#1d3e8a",em:"🦁"},
  bayern:{name:"Bayern Munich",short:"FCB",c1:"#dc052d",c2:"#ffffff",em:"🔴"},
  barca:{name:"FC Barcelone",short:"Barça",c1:"#004d98",c2:"#a50044",em:"🔵🔴"},
};
const FACTS=[
 ["psg","Le PSG a été créé en 1970. C'est un club tout jeune comparé au Real Madrid (1902) !"],
 ["psg","En 2025, le PSG a gagné sa première Ligue des champions en battant l'Inter Milan 5-0 en finale."],
 ["psg","Ousmane Dembélé, l'ailier du PSG, a gagné le Ballon d'Or 2025."],
 ["psg","Kylian Mbappé est le meilleur buteur de toute l'histoire du PSG."],
 ["psg","Ronaldinho, un des plus grands dribbleurs de l'histoire, a joué au PSG avant de partir à Barcelone."],
 ["psg","Achraf Hakimi, le latéral du PSG, a été formé au Real Madrid. Il relie tes deux clubs !"],
 ["real","Le Real Madrid est le club qui a gagné le plus de Ligues des champions de l'histoire."],
 ["real","Le stade du Real Madrid s'appelle le Santiago-Bernabéu."],
 ["real","Zinédine Zidane a gagné 3 Ligues des champions d'affilée comme entraîneur du Real (2016, 2017, 2018)."],
 ["real","Cristiano Ronaldo est le meilleur buteur de l'histoire du Real Madrid."],
 ["real","Le match entre le Real Madrid et le FC Barcelone s'appelle « el Clásico »."],
 ["real","On surnomme les joueurs du Real « les Merengues », à cause de leur maillot tout blanc."],
 ["ol","Lyon a été champion de France 7 fois d'affilée, de 2002 à 2008. Un record !"],
 ["ol","Karim Benzema a été formé à Lyon avant de devenir une star du Real Madrid et Ballon d'Or 2022."],
 ["ol","Juninho, le Brésilien de Lyon, était un magicien des coups francs."],
 ["ol","On appelle les Lyonnais « les Gones », un mot lyonnais qui veut dire « les enfants »."],
 ["ol","L'équipe féminine de Lyon a gagné la Ligue des champions 8 fois, plus que n'importe quel autre club."],
 ["ol","Le lion est l'emblème de Lyon, et le stade de l'OL est à Décines, juste à côté de Lyon."],
 ["bayern","Le stade du Bayern, l'Allianz Arena, s'allume en rouge les soirs de match. On dirait une bouée géante !"],
 ["bayern","Le Bayern est le club qui a gagné le plus de championnats d'Allemagne, et de très loin."],
 ["bayern","Le Bayern a gagné 6 Ligues des champions. En 2020, en finale… contre le PSG (1-0) !"],
 ["bayern","Franck Ribéry, un ailier français, a joué 12 saisons au Bayern. Une légende là-bas !"],
 ["bayern","Robert Lewandowski a marqué 41 buts en une saison de championnat avec le Bayern (2020-2021) : un record."],
 ["bayern","La devise du Bayern, c'est « Mia san mia » : « Nous sommes ce que nous sommes », en bavarois."],
 ["barca","La devise du Barça, c'est « Més que un club » : « Plus qu'un club », en catalan."],
 ["barca","Lionel Messi est le meilleur buteur de l'histoire du Barça : 672 buts !"],
 ["barca","Lamine Yamal, l'ailier droit du Barça, a gagné l'Euro 2024 avec l'Espagne à seulement 16 ans."],
 ["barca","L'école de foot du Barça s'appelle la Masia. Messi, Iniesta, Xavi et Lamine Yamal y ont grandi."],
 ["barca","Ronaldinho a gagné la Ligue des champions 2006 avec le Barça. Il a même été applaudi par le public du Real, au Bernabéu !"],
 ["barca","Ousmane Dembélé a joué 6 saisons au Barça (2017-2023) avant de venir au PSG et de gagner le Ballon d'Or."],
];
const QUIZ=[
 {q:"En quelle année le PSG a-t-il été créé ?",a:["1970","1902","2000"],ok:0,x:"En 1970, par la fusion de deux clubs.",v:"histoire du PSG"},
 {q:"Comment s'appelle le stade du PSG ?",a:["Le Parc des Princes","Le Santiago-Bernabéu","Le Vélodrome"],ok:0,x:"Le Parc des Princes, à Paris.",v:"Parc des Princes ambiance"},
 {q:"Contre qui le PSG a-t-il gagné la finale de la Ligue des champions 2025 ?",a:["L'Inter Milan, 5-0","Le Real Madrid","Arsenal"],ok:0,x:"5-0 : le plus gros score de l'histoire pour une finale !",v:"PSG Inter 5-0 finale résumé"},
 {q:"Quel joueur du PSG a gagné le Ballon d'Or 2025 ?",a:["Ousmane Dembélé","Achraf Hakimi","Marquinhos"],ok:0,x:"Dembélé, ailier qui dribble des deux pieds.",v:"Dembélé ballon d'or 2025"},
 {q:"Qui est le meilleur buteur de l'histoire du PSG ?",a:["Kylian Mbappé","Zlatan Ibrahimović","Neymar"],ok:0,x:"Mbappé, avant son départ au Real en 2024.",v:"tous les buts Mbappé PSG"},
 {q:"Quelles sont les couleurs du PSG ?",a:["Bleu, rouge et blanc","Vert et blanc","Jaune et noir"],ok:0,x:"Le bleu et le rouge de Paris, avec du blanc.",v:"histoire maillot PSG"},
 {q:"Quel grand dribbleur brésilien a joué au PSG au début des années 2000 ?",a:["Ronaldinho","Pelé","Kaká"],ok:0,x:"Ronaldinho, le roi du sourire et des gestes techniques.",v:"Ronaldinho PSG dribbles"},
 {q:"Achraf Hakimi (PSG) a été formé dans quel club ?",a:["Le Real Madrid","Lyon","Marseille"],ok:0,x:"Au Real ! Il relie tes deux clubs préférés.",v:"Hakimi skills"},
 {q:"Désiré Doué et Bradley Barcola jouent au PSG à quel poste ?",a:["Ailiers","Gardiens","Défenseurs centraux"],ok:0,x:"Deux ailiers français à regarder pour apprendre.",v:"Désiré Doué dribbles"},
 {q:"Comment s'appelle le stade du Real Madrid ?",a:["Le Santiago-Bernabéu","Le Camp Nou","Le Parc des Princes"],ok:0,x:"Le Bernabéu, en plein cœur de Madrid.",v:"stade Santiago Bernabéu"},
 {q:"Le Real Madrid est le club qui a gagné…",a:["Le plus de Ligues des champions","Le plus de Coupes de France","Aucun trophée"],ok:0,x:"Le recordman de la Ligue des champions.",v:"Real Madrid toutes les finales ligue des champions"},
 {q:"De quelle couleur est le maillot du Real Madrid ?",a:["Blanc","Rouge","Vert"],ok:0,x:"Tout blanc : d'où le surnom « los Blancos ».",v:"histoire maillot Real Madrid"},
 {q:"Le match Real Madrid – FC Barcelone s'appelle…",a:["El Clásico","Le derby du Rhône","Le Classique"],ok:0,x:"El Clásico, un des matchs les plus regardés du monde.",v:"el clasico plus beaux buts"},
 {q:"Qui est le meilleur buteur de l'histoire du Real Madrid ?",a:["Cristiano Ronaldo","Karim Benzema","Zinédine Zidane"],ok:0,x:"Cristiano Ronaldo, plus de 450 buts avec le Real.",v:"Cristiano Ronaldo Real Madrid buts"},
 {q:"Quel Français a entraîné le Real et gagné 3 Ligues des champions d'affilée ?",a:["Zinédine Zidane","Didier Deschamps","Thierry Henry"],ok:0,x:"Zidane, en 2016, 2017 et 2018.",v:"Zidane entraîneur Real Madrid"},
 {q:"Dans quel club Kylian Mbappé joue-t-il depuis 2024 ?",a:["Le Real Madrid","Lyon","Le PSG"],ok:0,x:"Il est parti du PSG au Real Madrid.",v:"Mbappé Real Madrid buts"},
 {q:"Vinícius Júnior, du Real Madrid, est de quel pays ?",a:["Brésil","Espagne","France"],ok:0,x:"Brésilien, ailier gauche ultra-rapide et dribbleur.",v:"Vinicius Jr dribbles"},
 {q:"Jude Bellingham, milieu du Real, est de quel pays ?",a:["Angleterre","Portugal","Brésil"],ok:0,x:"Anglais, un milieu qui marque beaucoup.",v:"Bellingham Real Madrid skills"},
 {q:"Le Real Madrid vient de quelle ville ?",a:["Madrid, la capitale de l'Espagne","Barcelone","Lisbonne"],ok:0,x:"Madrid, capitale de l'Espagne.",v:"Real Madrid histoire du club"},
 {q:"Quel est le surnom des Lyonnais ?",a:["Les Gones","Les Verts","Les Canaris"],ok:0,x:"Les Gones, ça veut dire « les enfants » en lyonnais.",v:"Olympique lyonnais histoire"},
 {q:"Combien de titres de champion de France d'affilée Lyon a-t-il gagnés de 2002 à 2008 ?",a:["7","3","10"],ok:0,x:"7 d'affilée : un record en France.",v:"Lyon 7 titres champion de France"},
 {q:"Quel animal est l'emblème de Lyon ?",a:["Le lion","Le coq","L'aigle"],ok:0,x:"Le lion, comme le nom de la ville.",v:"Olympique lyonnais lion"},
 {q:"Quelle star du Real Madrid a été formée à Lyon ?",a:["Karim Benzema","Cristiano Ronaldo","Vinícius Júnior"],ok:0,x:"Benzema, formé à l'OL, Ballon d'Or 2022 avec le Real.",v:"Benzema Lyon débuts"},
 {q:"Juninho, à Lyon, était célèbre pour…",a:["Ses coups francs","Ses arrêts de gardien","Ses tacles"],ok:0,x:"Le magicien des coups francs !",v:"Juninho coups francs"},
 {q:"Le stade de Lyon se trouve à…",a:["Décines, à côté de Lyon","Paris","Madrid"],ok:0,x:"À Décines-Charpieu, à l'est de Lyon.",v:"stade Olympique lyonnais Décines"},
 {q:"L'équipe féminine de Lyon a gagné la Ligue des champions…",a:["8 fois, un record","Jamais","Une seule fois"],ok:0,x:"8 fois : l'OL est le roi de la Ligue des champions féminine.",v:"OL féminin ligue des champions"},
 {q:"Le grand derby de Lyon se joue contre…",a:["Saint-Étienne","Le Real Madrid","Lille"],ok:0,x:"Le derby Lyon – Saint-Étienne, les voisins.",v:"derby Lyon Saint-Étienne"},
 {q:"Comment s'appelle le stade du Bayern Munich ?",a:["L'Allianz Arena","Le Santiago-Bernabéu","Le Parc des Princes"],ok:0,x:"L'Allianz Arena, qui s'illumine en rouge.",v:"Allianz Arena ambiance"},
 {q:"Le Bayern Munich est un club de quel pays ?",a:["Allemagne","Autriche","Suisse"],ok:0,x:"Munich, en Bavière, dans le sud de l'Allemagne.",v:"Bayern Munich histoire du club"},
 {q:"Quelle est la couleur principale du maillot du Bayern ?",a:["Rouge","Vert","Jaune"],ok:0,x:"Rouge (et blanc) : on les surnomme « die Roten », les Rouges.",v:"histoire maillot Bayern"},
 {q:"Contre qui le Bayern a-t-il gagné la finale de la Ligue des champions 2020 ?",a:["Le PSG, 1-0","Le Real Madrid","Lyon"],ok:0,x:"1-0 contre le PSG… avec un but de Kingsley Coman, formé au PSG !",v:"finale 2020 Bayern PSG résumé"},
 {q:"Combien de Ligues des champions le Bayern a-t-il gagnées ?",a:["6","1","15"],ok:0,x:"6 : en 1974, 1975, 1976, 2001, 2013 et 2020.",v:"Bayern ligue des champions victoires"},
 {q:"Quel ailier français est une légende du Bayern ?",a:["Franck Ribéry","Thierry Henry","Zinédine Zidane"],ok:0,x:"Ribéry, 12 saisons au Bayern, un dribbleur incroyable.",v:"Franck Ribéry dribbles Bayern"},
 {q:"Quel attaquant a marqué 41 buts en une saison de championnat avec le Bayern ?",a:["Robert Lewandowski","Harry Kane","Thomas Müller"],ok:0,x:"Lewandowski, en 2020-2021 : un record en Allemagne.",v:"Lewandowski 41 buts"},
 {q:"Harry Kane, l'attaquant du Bayern, est de quel pays ?",a:["Angleterre","Allemagne","France"],ok:0,x:"Anglais, capitaine de l'Angleterre.",v:"Harry Kane Bayern buts"},
 {q:"Michael Olise, l'ailier du Bayern, joue pour quelle équipe nationale ?",a:["La France","L'Allemagne","L'Angleterre"],ok:0,x:"La France ! Un ailier droit gaucher, comme Robben.",v:"Michael Olise skills Bayern"},
 {q:"Que veut dire « Mia san mia », la devise du Bayern ?",a:["« Nous sommes ce que nous sommes »","« Allez les Rouges »","« On gagne toujours »"],ok:0,x:"C'est du bavarois : ça montre la fierté du club.",v:"Bayern Munich mia san mia"},
 {q:"En quelle année le FC Barcelone a-t-il été créé ?",a:["1899","1970","2007"],ok:0,x:"En 1899 : il est encore plus vieux que le Real Madrid (1902).",v:"histoire du FC Barcelone"},
 {q:"Comment s'appelle le stade du Barça ?",a:["Le Camp Nou","Le Santiago-Bernabéu","L'Allianz Arena"],ok:0,x:"Le Camp Nou, le plus grand stade d'Europe.",v:"Camp Nou ambiance"},
 {q:"Quelles sont les couleurs du Barça ?",a:["Bleu et grenat","Blanc et or","Rouge et blanc"],ok:0,x:"Bleu et grenat : on dit « blaugrana » en catalan.",v:"histoire maillot FC Barcelone"},
 {q:"Qui est le meilleur buteur de l'histoire du Barça ?",a:["Lionel Messi","Ronaldinho","Neymar"],ok:0,x:"Messi, 672 buts avec le Barça.",v:"Messi tous ses buts Barça"},
 {q:"Lamine Yamal joue à quel poste au Barça ?",a:["Ailier droit","Gardien","Défenseur central"],ok:0,x:"Ailier droit… et gaucher. Comme toi à droite : à regarder !",v:"Lamine Yamal dribbles"},
 {q:"Comment s'appelle le centre de formation du Barça ?",a:["La Masia","La Fábrica","Clairefontaine"],ok:0,x:"La Masia : Messi, Xavi, Iniesta et Lamine Yamal y ont appris le foot.",v:"La Masia Barcelone"},
 {q:"Que veut dire « Més que un club » ?",a:["« Plus qu'un club »","« Allez le Barça »","« On gagne toujours »"],ok:0,x:"C'est du catalan, la langue de Barcelone.",v:"FC Barcelone més que un club"},
 {q:"Barcelone est une ville de quel pays ?",a:["L'Espagne","L'Italie","Le Portugal"],ok:0,x:"En Catalogne, dans le nord-est de l'Espagne.",v:"FC Barcelone histoire du club"},
 {q:"Avec quel club Ronaldinho a-t-il gagné la Ligue des champions 2006 ?",a:["Le FC Barcelone","Le PSG","Le Real Madrid"],ok:0,x:"Avec le Barça, après être passé par le PSG.",v:"Ronaldinho Barcelone 2006"},
 {q:"Quel joueur du PSG a joué au Barça de 2017 à 2023 ?",a:["Ousmane Dembélé","Désiré Doué","Marquinhos"],ok:0,x:"Dembélé, avant de gagner le Ballon d'Or 2025 avec le PSG.",v:"Dembélé Barcelone dribbles"},
 {q:"Lequel de ces joueurs n'a JAMAIS joué au PSG ?",a:["Zinédine Zidane","Ronaldinho","Kylian Mbappé"],ok:0,x:"Zidane a joué à Bordeaux, à la Juventus et au Real, mais jamais au PSG.",v:"Zidane carrière"},
 {q:"Quel joueur a joué au PSG ET au Real Madrid ?",a:["Kylian Mbappé","Karim Benzema","Juninho"],ok:0,x:"Mbappé : le PSG jusqu'en 2024, puis le Real. Hakimi a fait le chemin inverse.",v:"Mbappé PSG Real"},
 {q:"Quel joueur a joué à Lyon ET au Real Madrid ?",a:["Karim Benzema","Ousmane Dembélé","Ronaldinho"],ok:0,x:"Benzema, de Lyon au Real en 2009.",v:"Benzema plus beaux buts"},
];
// Les modèles : des ailiers et des dribbleurs à regarder (clubs de la saison 2025-2026)
const MODELES=[
 {club:"psg",n:"Ousmane Dembélé",p:"Ailier · Ballon d'Or 2025",copie:["Il dribble aussi bien du pied droit que du gauche.","Il change de rythme d'un coup : lent, puis explosif.","Il presse les défenseurs dès que le PSG perd le ballon."],v:"Dembélé dribbles skills"},
 {club:"psg",n:"Désiré Doué",p:"Ailier, jeune Français",copie:["Il ose le 1 contre 1, même contre les meilleurs.","Ses petites touches de balle collées au pied.","Il rentre vers le but pour frapper."],v:"Désiré Doué skills"},
 {club:"psg",n:"Bradley Barcola",p:"Ailier rapide",copie:["Ses courses en profondeur dans le dos des défenseurs.","Il accélère après son dribble.","Il centre fort au ras du sol."],v:"Bradley Barcola skills"},
 {club:"psg",n:"Khvicha Kvaratskhelia",p:"Ailier dribbleur",copie:["Ses feintes de corps : il fait bouger le défenseur avant de partir.","Il protège le ballon avec son corps.","Il tente toujours quelque chose devant."],v:"Kvaratskhelia dribbles"},
 {club:"real",n:"Vinícius Júnior",p:"Ailier · Brésil",copie:["Ses passements de jambes avant d'accélérer.","Il attaque le défenseur DROIT dans les yeux.","Il ne lâche jamais, même après un dribble raté."],v:"Vinicius Jr dribbles"},
 {club:"real",n:"Kylian Mbappé",p:"Attaquant · France",copie:["Ses accélérations : 3 touches et il est parti.","Sa frappe dans les coins, au ras du sol.","Ses appels dans le dos de la défense."],v:"Mbappé dribbles vitesse"},
 {club:"real",n:"Rodrygo",p:"Ailier droit · Brésil",copie:["Il joue à droite et rentre sur son pied gauche… comme un ailier complet !","Ses petits crochets courts.","Il marque dans les grands matchs : il reste concentré."],v:"Rodrygo skills"},
 {club:"bayern",n:"Michael Olise",p:"Ailier droit · France",copie:["Il joue à droite avec son pied gauche : il rentre vers le but pour frapper ou passer.","Il garde le ballon très près du pied, même au milieu de 3 adversaires.","Il fait des passes décisives : il lève la tête avant de dribbler."],v:"Michael Olise dribbles"},
 {club:"bayern",n:"Jamal Musiala",p:"Milieu offensif · Allemagne",copie:["Il dribble dans les petits espaces avec des toutes petites touches.","Il change de direction en un instant.","Il garde son équilibre quand on le pousse."],v:"Musiala dribbles"},
 {club:"bayern",n:"Franck Ribéry",p:"Légende française du Bayern",copie:["Ses accélérations sur l'aile, ballon collé.","Il ne lâche jamais un défenseur.","Il centre et il fait marquer les autres."],v:"Franck Ribéry skills"},
 {club:"bayern",n:"Arjen Robben",p:"Légende du Bayern",copie:["Son geste fétiche : il part de la droite, rentre sur son pied gauche et frappe enroulé.","Tout le monde savait ce qu'il allait faire… et il réussissait quand même !","Il travaillait ce geste tous les jours."],v:"Arjen Robben signature move"},
 {club:"barca",n:"Lamine Yamal",p:"Ailier droit · Espagne",copie:["Il joue à droite avec son pied gauche : il rentre dans l'axe pour frapper ou faire la passe.","Il ralentit, attend que le défenseur bouge… puis accélère.","Sa frappe enroulée du gauche, vers le petit filet opposé."],v:"Lamine Yamal dribbles"},
 {club:"barca",n:"Raphinha",p:"Ailier · Brésil",copie:["Il presse le défenseur dès que son équipe perd le ballon.","Il frappe de loin sans hésiter.","Ses appels en profondeur dans le dos de la défense."],v:"Raphinha skills Barcelone"},
 {club:"barca",n:"Lionel Messi",p:"Légende du Barça",copie:["Le ballon ne quitte jamais son pied : des toutes petites touches.","Il dribble en restant bas, le corps penché en avant.","Il lève la tête et fait la passe au bon moment."],v:"Messi dribbles Barcelone"},
 {club:"ol",n:"Malick Fofana",p:"Ailier · Belgique",copie:["Sa vitesse avec le ballon.","Il élimine son adversaire en 1 contre 1.","Il revient défendre."],v:"Malick Fofana skills"},
 {club:"ol",n:"Karim Benzema",p:"Légende formée à Lyon",copie:["Il joue simple et fait marquer les autres.","Son premier contrôle parfait.","Il garde son calme devant le but."],v:"Benzema skills"},
 {club:"ol",n:"Juninho",p:"Légende de Lyon",copie:["Ses coups francs : regarde son pied d'appui et sa frappe.","Sa vision du jeu.","Il s'entraînait tous les jours ses coups francs."],v:"Juninho coup franc technique"},
];
// Le Bayern est arrivé après : on l'ajoute une fois aux clubs déjà choisis
(()=>{const F=cs.get("clubs-fav");if(F&&!cs.get("clubs-v2")){if(!F.includes("bayern"))F.push("bayern");cs.set("clubs-fav",F)}cs.set("clubs-v2",true)})();
// Pareil pour le Barça
(()=>{const F=cs.get("clubs-fav");if(F&&!cs.get("clubs-v3")){if(!F.includes("barca"))F.push("barca");cs.set("clubs-fav",F)}cs.set("clubs-v3",true)})();
const fav=()=>cs.get("clubs-fav")||["psg","real","ol","bayern","barca"];
const chip=id=>{const c=CLUBS[id];return `<span class="club" style="--c1:${c.c1};--c2:${c.c2}">${c.short}</span>`};

function factHTML(){
  const F=FACTS.filter(f=>fav().includes(f[0]));if(!F.length)return "";
  const d=new Date(),i=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%F.length,f=F[i];
  return `<div class="fact"><div class="fact-h">${chip(f[0])}<small>Le savais-tu ?</small></div><p>${esc(f[1])}</p></div>`;
}
function formHTML(){
  const cur=cs.get("app-club")||"";
  return `<div class="clubs-pick"><p class="lvl-tip">Couleurs de l'appli :</p>
    <div class="themes-pick">${THEMES.map(([k,n,b,a])=>`<button type="button" data-theme-club="${k}" aria-pressed="${cur===k}" class="${cur===k?"on":""}"><i style="background:${b}"><b style="background:${a}"></b></i>${n}</button>`).join("")}</div>
    <button type="button" class="o ${cs.get("fond-fcrn")===false?"":"on"}" data-fond aria-pressed="${cs.get("fond-fcrn")!==false}">Logo du FCRN en fond d'écran</button>
    <p class="lvl-tip">Mes clubs préférés :</p><div class="obj">${Object.keys(CLUBS).map(k=>`<button type="button" class="o ${fav().includes(k)?"on":""}" data-club="${k}" aria-pressed="${fav().includes(k)}">${CLUBS[k].name}</button>`).join("")}</div></div>`;
}
const THEMES=[["","❤️ Mes clubs","linear-gradient(135deg,#0b1a4a 50%,#e4002b 50% 65%,#fff 65% 75%,#ffd23f 75%)","#ffd23f"],["nuit","🌙 Soir de match","#0b2e21","#ffd23f"],["psg","PSG","#08163a","#e4002b"],["real","Real Madrid","#f3f4f7","#c99a1e"],["ol","OL","#0c1d4f","#ffffff"],["bayern","Bayern","#4a0715","#ffffff"],["barca","Barça","linear-gradient(90deg,#004d98 50%,#a50044 50%)","#edbb00"],["fcrn","⚫⚪ FCRN","repeating-linear-gradient(90deg,#111 0 6px,#fff 6px 12px)","#ffd23f"]];
const META={"":"#0b1a4a",nuit:"#0b2e21",bayern:"#4a0715",barca:"#0a1f4f",fcrn:"#111111",psg:"#08163a",real:"#f3f4f7",ol:"#0c1d4f"};
function applyTheme(k){if(k)document.documentElement.dataset.club=k;else delete document.documentElement.dataset.club;
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=META[k||""]}
applyTheme(cs.get("app-club")||"");
function applyFond(){if(cs.get("fond-fcrn")===false)document.documentElement.dataset.fond="off";else delete document.documentElement.dataset.fond}
applyFond();
function bindForm(root,rerender){root.querySelectorAll("[data-club]").forEach(b=>b.onclick=()=>{const F=fav(),k=b.dataset.club,i=F.indexOf(k);if(i>=0)F.splice(i,1);else F.push(k);cs.set("clubs-fav",F);rerender()});
  root.querySelectorAll("[data-fond]").forEach(b=>b.onclick=()=>{const on=cs.get("fond-fcrn")===false;cs.set("fond-fcrn",on);applyFond();window.Son&&Son.ding();rerender()});
  root.querySelectorAll("[data-theme-club]").forEach(b=>b.onclick=()=>{const k=b.dataset.themeClub;cs.set("app-club",k||null);applyTheme(k);window.Son&&Son.ding();rerender()})}
const cardFoot=()=>fav().map(chip).join("");
function renderModeles(root){
  const F=fav(),M=MODELES.filter(m=>F.includes(m.club));
  root.innerHTML=`<a class="back" href="#coach">‹ Coach</a>
    <div class="lesson-head"><h2>⭐ Mes modèles</h2><p>Les joueurs de tes clubs à regarder pour progresser. Regarde une vidéo, puis essaie de copier UN détail au jardin.</p></div>
    <a class="lesson-card r10" href="#ronaldinho"><div class="n" aria-hidden="true">😁</div><div><strong>Ronaldinho, le magicien</strong><span>Ton modèle n°1 pour la technique : tout un coin rien que pour lui</span></div><div class="st">›</div></a>
    ${M.map(m=>`<section class="box modele"><div class="m-h">${chip(m.club)}<div><h3>${esc(m.n)}</h3><small>${esc(m.p)}</small></div></div>
      <p class="lvl-tip">Ce que tu peux lui copier :</p><ul>${m.copie.map(c=>`<li>${esc(c)}</li>`).join("")}</ul>
      <div class="yt"><a href="${yt(m.v)}" target="_blank" rel="noopener">▶ ${esc(m.n)} en vidéo</a></div></section>`).join("")||`<p class="lvl-tip">Choisis tes clubs dans « Ma carte ».</p>`}
    <p class="badges-txt">Les joueurs changent parfois de club : ces clubs sont ceux de la saison 2025-2026.</p>`;
}
window.Clubs={CLUBS,QUIZ,factHTML,formHTML,bindForm,cardFoot,renderModeles,fav};
})();
