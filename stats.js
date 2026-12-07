/* Mes stats de match : ses stats à lui sur chaque plateau (buts, passes décisives, dribbles, ballons récupérés),
   les résultats de FCRN 3, des trophées et un message d'encouragement.
   Données : dans u11-<date> (la même clé que les scores), champ moi = {b, pd, dr, rec}. Routes #stats et #stats-<date>. */
(function(){
const cs={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOIS=["janv.","févr.","mars","avril","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
const dnum=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const fmt=s=>{const d=dnum(s);return `${d.getDate()} ${MOIS[d.getMonth()]}`};
// un plateau compte à partir de midi le jour même
const played=e=>{const n=new Date(),d=dnum(e.d);d.setHours(12);return n>=d};
const ACT=[
  {k:"b",i:"⚽",n:"Buts",un:"but",st:"TIR"},
  {k:"pd",i:"🎯",n:"Passes décisives",un:"passe décisive",st:"PAS"},
  {k:"dr",i:"🌀",n:"Dribbles réussis",un:"dribble réussi",st:"DRI"},
  {k:"rec",i:"🛡️",n:"Ballons récupérés",un:"ballon récupéré",st:"DEF"},
];
const pl=(n,w)=>n+" "+(n>1?w.split(" ").map(x=>x+"s").join(" "):w);

/* ---------- les données de la saison ---------- */
function data(){
  const E=(typeof EVENTS!=="undefined"?EVENTS:[]).filter(e=>e.fff);
  const rows=E.map(e=>{const note=cs.get("u11-"+e.d)||{};
    const m=e.fff.vs.map(([k,n])=>{const s=(note.sc||{})[k+"-"+n];const ok=s&&s[0]!==""&&s[1]!==""&&s[0]!=null&&s[1]!=null;
      return {k,n,a:ok?+s[0]:null,b:ok?+s[1]:null,r:ok?(+s[0]>+s[1]?"V":+s[0]<+s[1]?"D":"N"):null}});
    const moi=note.moi&&ACT.some(a=>note.moi[a.k]!=null)?note.moi:null;
    return {e,d:e.d,played:played(e),m,moi}});
  const P=rows.filter(r=>r.played);
  const matchs=P.flatMap(r=>r.m.filter(x=>x.r).map(x=>({...x,d:r.d})));
  const tot={};ACT.forEach(a=>tot[a.k]=P.reduce((t,r)=>t+(r.moi?+r.moi[a.k]||0:0),0));
  return {rows,P,matchs,tot,withMoi:P.filter(r=>r.moi)};
}
const team=matchs=>{const V=matchs.filter(x=>x.r==="V").length,N=matchs.filter(x=>x.r==="N").length,D=matchs.filter(x=>x.r==="D").length;
  const bp=matchs.reduce((t,x)=>t+x.a,0),bc=matchs.reduce((t,x)=>t+x.b,0);
  let serie=0;for(let i=matchs.length-1;i>=0&&matchs[i].r!=="D";i--)serie++;
  let best=null;for(const x of matchs) if(x.r==="V"&&(!best||x.a-x.b>best.a-best.b||(x.a-x.b===best.a-best.b&&x.a>best.a))) best=x;
  return {J:matchs.length,V,N,D,bp,bc,serie,best}};

/* ---------- trophées ---------- */
function trophees(dt){
  const W=dt.withMoi,v=(r,k)=>r.moi?+r.moi[k]||0:0,maxOn=k=>Math.max(0,...W.map(r=>v(r,k)));
  let dec=0,decMax=0;for(const r of dt.P){if(r.moi&&(v(r,"b")+v(r,"pd")>0)){dec++;decMax=Math.max(decMax,dec)}else if(r.moi)dec=0}
  const T=team(dt.matchs);
  return [
    {i:"⚽",n:"Premier but",d:"Marquer un but",ok:dt.tot.b>=1},
    {i:"✌️",n:"Doublé",d:"2 buts sur un plateau",ok:maxOn("b")>=2},
    {i:"🎩",n:"Triplé",d:"3 buts sur un plateau",ok:maxOn("b")>=3},
    {i:"🎯",n:"Passeur",d:"3 passes décisives",ok:dt.tot.pd>=3},
    {i:"🌀",n:"Dribbleur",d:"10 dribbles réussis",ok:dt.tot.dr>=10},
    {i:"🧱",n:"Le mur",d:"10 ballons récupérés",ok:dt.tot.rec>=10},
    {i:"🔥",n:"Décisif",d:"But ou passe D 3 plateaux de suite",ok:decMax>=3},
    {i:"📒",n:"Régulier",d:"Stats remplies 3 fois",ok:W.length>=3},
    {i:"🛡️",n:"Invaincus",d:"FCRN 3 : 4 matchs sans défaite",ok:T.serie>=4||(()=>{let s=0,m=0;for(const x of dt.matchs){s=x.r==="D"?0:s+1;m=Math.max(m,s)}return m>=4})()},
    {i:"💯",n:"Buteur",d:"10 buts dans la saison",ok:dt.tot.b>=10},
  ];
}

/* ---------- le message qui encourage (toujours du positif) ---------- */
function message(dt){
  const W=dt.withMoi,last=W.at(-1),prev=W.at(-2),T=team(dt.matchs),v=(r,k)=>r&&r.moi?+r.moi[k]||0:0;
  const out=[];
  if(last){
    if(v(last,"b")>=2) out.push(`${v(last,"b")} buts le ${fmt(last.d)} ! Tu es un vrai buteur 🔥`);
    else if(v(last,"b")===1) out.push(`Tu as marqué le ${fmt(last.d)} ⚽ Continue à tirer dès que tu es près du but !`);
    if(v(last,"pd")>0) out.push(`${pl(v(last,"pd"),"passe décisive")} le ${fmt(last.d)} : tu fais marquer les copains 🎯`);
    for(const a of ACT){const mx=Math.max(...W.map(r=>v(r,a.k)));if(W.length>=2&&v(last,a.k)>0&&v(last,a.k)===mx&&W.filter(r=>v(r,a.k)===mx).length===1) out.push(`Nouveau record : ${pl(mx,a.un)} sur un plateau ! 🏆`)}
    if(prev){const s=r=>ACT.reduce((t,a)=>t+v(r,a.k),0);if(s(last)>s(prev)) out.push(`Plus d'actions réussies qu'au plateau d'avant (${s(last)} contre ${s(prev)}) : tu progresses 📈`)}
    if(v(last,"rec")>=3) out.push(`${v(last,"rec")} ballons récupérés : un ailier qui défend, les coachs adorent 🛡️`);
    if(v(last,"dr")>=3) out.push(`${v(last,"dr")} dribbles réussis : tu oses, c'est comme ça qu'on devient fort 🌀`);
  }
  if(T.serie>=2) out.push(`FCRN 3 n'a pas perdu depuis ${T.serie} matchs 💪`);
  if(T.V>=1&&!out.length) out.push(`${pl(T.V,"victoire")} pour FCRN 3 cette saison ! 🏆`);
  if(!out.length) out.push(dt.P.length?"Chaque plateau te fait progresser. Remplis tes stats après le match pour voir tes progrès 💪":"Ton premier plateau arrive : après le match, remplis tes stats ici !");
  return out;
}

/* ---------- carte sur l'accueil ---------- */
function homeCard(){
  const dt=data();if(!dt.P.length)return "";
  const todo=dt.P.filter(r=>!r.moi&&(new Date()-dnum(r.d))/864e5<=10).at(-1);
  if(todo) return `<a class="carnet-c tell" href="#stats-${todo.d}"><span aria-hidden="true">📊</span><div><strong>Mes stats du ${fmt(todo.d)}</strong><small>Buts, passes, dribbles, ballons récupérés : remplis-les en 1 minute !</small></div><i aria-hidden="true">›</i></a>`;
  return `<a class="carnet-c" href="#stats"><span aria-hidden="true">📊</span><div><strong>Mes stats de match</strong><small>${esc(message(dt)[0])}</small></div><i aria-hidden="true">›</i></a>`;
}

/* ---------- page des stats ---------- */
function dots(r){return r.m.map(x=>`<i class="st-dot ${x.r||"x"}" title="${esc(CLUBS[x.k].n)} ${x.n}">${x.r?x.a+"-"+x.b:"?"}</i>`).join("")}
function render(root){
  const dt=data(),T=team(dt.matchs),TR=trophees(dt),msg=message(dt),nT=TR.filter(t=>t.ok).length;
  const W=dt.withMoi,mx=Math.max(1,...W.map(r=>ACT.reduce((t,a)=>t+(+r.moi[a.k]||0),0)));
  const forme=dt.matchs.slice(-8);
  root.innerHTML=`<a class="back" href="#calendrier">‹ Matchs</a>
  <div class="lesson-head"><h2>📊 Mes stats de match</h2><p>Saison 2026-2027 · FCRN 3</p></div>
  <section class="win st-msg"><div class="big-badge">${msg[0].match(/\p{Extended_Pictographic}/u)?.[0]||"💪"}</div><b>${esc(msg[0].replace(/\s*\p{Extended_Pictographic}️?$/u,""))}</b>${msg.slice(1,3).map(m=>`<p>${esc(m)}</p>`).join("")}</section>

  <section class="box st-box"><h3>⭐ Moi, sur le terrain</h3>
    <div class="st-tiles">${ACT.map(a=>`<div><span>${a.i}</span><b>${dt.tot[a.k]}</b><small>${a.n}</small>${W.length?`<em>${(dt.tot[a.k]/W.length).toFixed(1).replace(".",",")} / plateau</em>`:""}</div>`).join("")}</div>
    ${W.length?`<p class="lvl-tip">Mes actions réussies, plateau par plateau :</p>
    <div class="chart st-chart">${W.slice(-8).map(r=>{const s=ACT.reduce((t,a)=>t+(+r.moi[a.k]||0),0);return `<div class="col"><span>${s||""}</span><i style="height:${Math.round(s/mx*100)}%"></i><small>${fmt(r.d)}</small></div>`}).join("")}</div>`
    :`<p class="lvl-tip">Après chaque plateau, touche « Remplir mes stats » en bas de cette page.</p>`}
  </section>

  <section class="box st-box"><h3>🏆 Mes trophées <small>${nT}/${TR.length}</small></h3>
    <div class="st-tro">${TR.map(t=>`<div class="${t.ok?"on":""}"><span>${t.i}</span><b>${esc(t.n)}</b><small>${esc(t.d)}</small></div>`).join("")}</div></section>

  <section class="box st-box"><h3>👕 FCRN 3</h3>
    ${T.J?`<div class="c-stats"><div><b>${T.J}</b><small>matchs joués</small></div><div><b>${T.bp}</b><small>buts marqués</small></div><div><b>${Math.round((T.V+T.N)/T.J*100)} %</b><small>sans défaite</small></div></div>
    <div class="st-vnd"><i class="V" style="flex:${T.V}">${T.V?T.V+" V":""}</i><i class="N" style="flex:${T.N}">${T.N?T.N+" N":""}</i><i class="D" style="flex:${T.D}">${T.D?T.D+" D":""}</i></div>
    <p class="lvl-tip">Forme (derniers matchs) : ${forme.map(x=>`<i class="st-dot ${x.r}">${x.r}</i>`).join("")}</p>
    ${T.best?`<p class="lvl-tip">Plus belle victoire : <b>${T.best.a} – ${T.best.b}</b> contre ${esc(CLUBS[T.best.k].n)} ${T.best.n} (${fmt(T.best.d)})</p>`:""}
    <p class="lvl-tip">${T.bc} buts encaissés · ${T.serie?`${pl(T.serie,"match")} sans défaite en ce moment`:"on repart de zéro au prochain match !"}</p>`
    :`<p class="lvl-tip">Les scores se notent dans l'onglet Matchs, sur chaque plateau.</p>`}
  </section>

  <section class="box st-box"><h3>📝 Remplir mes stats</h3>
    <div class="lessons">${dt.P.slice().reverse().map(r=>`<a class="lesson-card" href="#stats-${r.d}"><div class="n" aria-hidden="true">${r.moi?"✓":"✏️"}</div>
      <div><strong>${esc(r.e.t)} · ${fmt(r.d)}</strong><span>${r.moi?ACT.filter(a=>+r.moi[a.k]).map(a=>a.i+" "+r.moi[a.k]).join("  ")||"Stats remplies":"À remplir"}</span><span class="st-dots">${dots(r)}</span></div><div class="st">›</div></a>`).join("")||`<p class="lvl-tip">Aucun plateau joué pour l'instant.</p>`}</div>
  </section>`;
}

/* ---------- remplir les stats d'un plateau ---------- */
function renderPlateau(root,date){
  const e=(typeof EVENTS!=="undefined"?EVENTS:[]).find(x=>x.d===date);if(!e||!e.fff){location.hash="#stats";return}
  const key="u11-"+date,note=cs.get(key)||{},moi=Object.assign({b:0,pd:0,dr:0,rec:0},note.moi||{}),first=!note.moi;
  const r={e,m:e.fff.vs.map(([k,n])=>{const s=(note.sc||{})[k+"-"+n];const ok=s&&s[0]!==""&&s[1]!=="";return {k,n,a:ok?+s[0]:null,b:ok?+s[1]:null,r:ok?(+s[0]>+s[1]?"V":+s[0]<+s[1]?"D":"N"):null}})};
  root.innerHTML=`<a class="back" href="#stats">‹ Mes stats</a>
  <div class="lesson-head"><div class="eyebrow">${esc(e.t)} · ${fmt(date)}</div><h2>Mes stats du plateau</h2><p>Sur tout le plateau (tous les matchs). Sois honnête : c'est pour voir tes progrès.</p></div>
  <section class="box st-box"><div class="st-step">${ACT.map(a=>`<div data-k="${a.k}"><span>${a.i}</span><b>${a.n}</b><button type="button" data-d="-1" aria-label="moins">−</button><output>${moi[a.k]}</output><button type="button" data-d="1" aria-label="plus">+</button></div>`).join("")}</div>
  <button class="btn finish" type="button" id="st-save">✓ Enregistrer</button><div class="c-out" aria-live="polite"></div></section>
  <section class="box st-box"><h3>Les scores de FCRN 3</h3><p class="lvl-tip">${dots(r)}</p><p class="lvl-tip"><a href="#calendrier">Écrire ou corriger les scores dans Matchs ›</a></p></section>`;
  root.querySelectorAll(".st-step button").forEach(b=>b.onclick=()=>{const row=b.closest("[data-k]"),k=row.dataset.k;moi[k]=Math.max(0,Math.min(30,moi[k]+ +b.dataset.d));row.querySelector("output").textContent=moi[k];window.Son&&Son.bip&&Son.bip()});
  root.querySelector("#st-save").onclick=()=>{
    const n=cs.get(key)||{};n.moi=moi;cs.set(key,n);
    if(first&&window.Carte){const sts=ACT.filter(a=>moi[a.k]>0).map(a=>a.st);Carte.gain("stats-"+date,sts.length?sts:["PAS"],"Mes stats de match");window.Son&&Son.fanfare&&Son.fanfare()}
    const msg=message(data());
    root.querySelector(".c-out").innerHTML=`<div class="win"><div class="big-badge">📊</div><b>Stats enregistrées !</b>${esc(msg[0])}<p><a href="#stats">Voir toutes mes stats ›</a></p></div>`;
  };
}

const css=document.createElement("style");css.textContent=`
.st-box{padding:16px;display:grid;gap:10px}.st-box h3{display:flex;justify-content:space-between;align-items:baseline}.st-box h3 small{color:var(--muted);font-weight:600}
.st-msg{padding:18px;text-align:center;display:grid;gap:6px}.st-msg p{margin:0;color:var(--muted)}
.st-tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.st-tiles div{background:var(--bg-2);border:1px solid var(--line);border-radius:16px;padding:10px;display:grid;justify-items:center;gap:2px;text-align:center}
.st-tiles span{font-size:1.5rem}.st-tiles b{font-size:2rem;line-height:1;color:var(--me)}.st-tiles small{font-size:.75rem;color:var(--muted)}.st-tiles em{font-size:.7rem;color:var(--muted);font-style:normal}
.st-tro{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.st-tro div{border:1px solid var(--line);border-radius:14px;padding:8px 10px;display:grid;grid-template-columns:auto 1fr;column-gap:8px;opacity:.45;filter:grayscale(1)}
.st-tro div.on{opacity:1;filter:none;border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent)}
.st-tro span{grid-row:span 2;font-size:1.6rem;align-self:center}.st-tro b{font-size:.85rem}.st-tro small{font-size:.7rem;color:var(--muted)}
.st-vnd{display:flex;height:26px;border-radius:10px;overflow:hidden;gap:2px}.st-vnd i{display:grid;place-items:center;font-style:normal;font-weight:800;font-size:.8rem;min-width:0}
.st-vnd .V,.st-dot.V{background:#22c55e;color:#04210f}.st-vnd .N,.st-dot.N{background:#facc15;color:#2a2100}.st-vnd .D,.st-dot.D{background:#ef4444;color:#fff}
.st-dot{display:inline-block;font-style:normal;font-size:.72rem;font-weight:800;padding:2px 6px;border-radius:8px;margin:2px 3px 0 0}.st-dot.x{background:var(--bg-2);color:var(--muted)}
.st-dots{display:block}
.st-step{display:grid;gap:10px}
.st-step div{display:grid;grid-template-columns:auto 1fr 52px 48px 52px;align-items:center;gap:8px;background:var(--bg-2);border:1px solid var(--line);border-radius:16px;padding:8px 10px}
.st-step span{font-size:1.5rem}.st-step b{font-size:.95rem}
.st-step button{height:48px;border-radius:14px;border:1px solid var(--line);background:var(--card-2);color:var(--fg);font-size:1.6rem;font-weight:800}
.st-step output{text-align:center;font-size:1.8rem;font-weight:900;color:var(--me)}
`;document.head.appendChild(css);

window.Stats={render,renderPlateau,homeCard,message,data};
// la carte des stats s'ajoute sous celle du carnet sur l'accueil
if(window.Carnet){const old=Carnet.homeCard;Carnet.homeCard=()=>old()+homeCard()}
})();
