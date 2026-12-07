/* Me filmer (sous chaque geste, fiche et exercice), records de la famille (#records) et espace parent (#parent).
   La vidéo ne quitte pas le téléphone et n'est pas gardée par l'appli. */
(function(){
const fs={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const log=()=>fs.get("jardin-log")||[];

/* ---------- Me filmer ---------- */
function filmFor(h){
  if(h.startsWith("geste-")&&window.Plus){const g=Plus.GESTES.find(x=>x.id===h.slice(6));if(g)return {id:"geste-"+g.id,t:g.title,checks:g.steps,st:g.stats}}
  if(h.startsWith("duel-")&&window.Duels){const f=Duels.FICHES.find(x=>x.key===h.slice(5));if(f)return {id:"duel-"+f.key,t:f.title,checks:f.steps,st:["DRI","CON"]}}
  if(h.startsWith("r10-")&&window.Ronaldinho){const f=Ronaldinho.FICHES.find(x=>x.id===h.slice(4));if(f)return {id:"r10-"+f.id,t:f.t,checks:f.steps,st:f.st}}
  if(h.startsWith("exo-")&&window.Jardin){const d=Jardin.DRILLS.find(x=>x.id===h.slice(4));if(d)return {id:"exo-"+d.id,t:d.title,checks:d.steps,st:d.stats}}
  return null;
}
function attachFilm(root,h){
  const f=filmFor(h);if(!f||root.querySelector(".film"))return;
  const s=document.createElement("section");s.className="box film";
  s.innerHTML=`<h3>🎥 Me filmer</h3>
    <p style="margin:0">Papa te filme pendant que tu fais « ${esc(f.t)} ». Ensuite, regarde au ralenti et compare avec le schéma.</p>
    <label class="btn film-btn">📹 Filmer ou choisir une vidéo<input type="file" accept="video/*" capture="environment" hidden></label>
    <div class="film-v" hidden><video playsinline loop muted controls></video>
      <div class="film-sp" role="group" aria-label="Vitesse"><button type="button" data-r="1" aria-pressed="true">Normal</button><button type="button" data-r="0.5" aria-pressed="false">🐢 Ralenti</button><button type="button" data-r="0.25" aria-pressed="false">🐌 Super ralenti</button></div>
      <p class="lvl-tip">Regarde bien ta vidéo. Coche ce que tu as bien fait :</p>
      <div class="obj">${f.checks.map((c,i)=>`<button type="button" class="o chk" data-c="${i}" aria-pressed="false">${esc(c)}</button>`).join("")}</div>
      <button class="btn finish" type="button">✓ J'ai analysé ma vidéo</button><div class="film-out" aria-live="polite"></div></div>`;
  root.appendChild(s);
  const inp=s.querySelector("input"),v=s.querySelector("video"),box=s.querySelector(".film-v");let url=null;
  inp.onchange=()=>{const file=inp.files&&inp.files[0];if(!file)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(file);v.src=url;box.hidden=false;v.play().catch(()=>{});
    s.querySelector(".film-btn").firstChild.textContent="📹 Refaire une vidéo";box.scrollIntoView({behavior:"smooth",block:"start"})};
  s.querySelector(".film-sp").onclick=e=>{const b=e.target.closest("button");if(!b)return;v.playbackRate=+b.dataset.r;s.querySelectorAll(".film-sp button").forEach(x=>x.setAttribute("aria-pressed",x===b))};
  s.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{b.classList.toggle("on");b.setAttribute("aria-pressed",b.classList.contains("on"));b.textContent=(b.classList.contains("on")?"✅ ":"")+b.textContent.replace(/^✅ /,"")});
  s.querySelector(".finish").onclick=e=>{const ok=s.querySelectorAll("[data-c].on").length,n=f.checks.length;e.currentTarget.disabled=true;
    const ups=window.Carte?Carte.gain("film-"+f.id,f.st,"Analyse vidéo"):"";
    const miss=[...s.querySelectorAll("[data-c]:not(.on)")].map(b=>b.textContent)[0];
    s.querySelector(".film-out").innerHTML=`<div class="win"><div class="big-badge">${ok===n?"🎬":"🔍"}</div><b>${ok} sur ${n} bien faits</b>${ok===n?"Parfait : essaie plus vite maintenant !":`À corriger la prochaine fois : « ${esc(miss)} »`}${ups?"<br>"+ups+" sur ta carte.":""}</div>`};
  // la vidéo est libérée quand on quitte l'écran
  addEventListener("hashchange",()=>{if(url){URL.revokeObjectURL(url);url=null}},{once:true});
}

/* ---------- Records de la famille ---------- */
const fam=()=>fs.get("qz-famille")||{};
const names=()=>{const p=(fs.get("carte-profil")||{}).prenom,d=fs.get("qz-duel-names")||[],F=Object.keys(fam());
  return [...new Set([p||"Moi","Papa","Maman",...d,...F].filter(Boolean))].slice(0,6)};
function whoPlayed(box,mode,score){
  const w=document.createElement("div");w.className="who";
  w.innerHTML=`<p class="lvl-tip">Qui a joué ? (pour les records de la famille)</p><div class="obj">${names().map(n=>`<button type="button" class="o" data-n="${esc(n)}">${esc(n)}</button>`).join("")}</div>`;
  box.appendChild(w);
  w.onclick=e=>{const b=e.target.closest("button[data-n]");if(!b)return;const F=fam(),n=b.dataset.n,r=F[n]||{};
    const nb=score>(r[mode]||0);if(nb)r[mode]=score;F[n]=r;fs.set("qz-famille",F);
    w.innerHTML=`<p class="lvl-tip">${nb?`🏆 Nouveau record de ${esc(n)} !`:`C'est noté pour ${esc(n)}.`} <a href="#records">Voir les records de la famille</a></p>`};
}
function saveDuel(n,sc){const H=fs.get("qz-duels")||[];H.push({d:new Date().toISOString().slice(0,10),n,sc});fs.set("qz-duels",H.slice(-50))}
function renderRecords(root){
  const F=fam(),H=fs.get("qz-duels")||[];
  const row=m=>Object.entries(F).filter(([,r])=>r[m]).sort((a,b)=>b[1][m]-a[1][m]);
  const tab=(m,t,em)=>{const R=row(m);return `<section class="box"><h3>${em} ${t}</h3>${R.length?`<ol class="podium">${R.map(([n,r],i)=>`<li class="${i===0?"first":""}"><span>${i===0?"🥇":i===1?"🥈":i===2?"🥉":i+1+"."}</span><b>${esc(n)}</b><em>${r[m]}</em></li>`).join("")}</ol>`:`<p class="lvl-tip">Personne encore. <a href="#quiz-${m}">Joue !</a></p>`}</section>`};
  const wins={};for(const x of H){if(x.sc[0]===x.sc[1])continue;const w=x.sc[0]>x.sc[1]?x.n[0]:x.n[1];wins[w]=(wins[w]||0)+1}
  root.innerHTML=`<a class="back" href="#quiz">‹ L'arène</a>
    <div class="lesson-head"><h2>👨‍👩‍👦 Records de la famille</h2><p>Qui est le plus fort à la maison ?</p></div>
    ${tab("survie","Survie","❤️")}${tab("chrono","Chrono 60 s","⏱️")}
    <section class="box"><h3>👨‍👦 Duels</h3>${H.length?`<ol class="podium">${Object.entries(wins).sort((a,b)=>b[1]-a[1]).map(([n,w],i)=>`<li class="${i===0?"first":""}"><span>${i===0?"🏆":"⚽"}</span><b>${esc(n)}</b><em>${w} victoire${w>1?"s":""}</em></li>`).join("")}</ol>
      <ul class="t-hist">${H.slice(-6).reverse().map(x=>`<li><span>${x.d.slice(8)}/${x.d.slice(5,7)}</span><b>${esc(x.n[0])} ${x.sc[0]} - ${x.sc[1]} ${esc(x.n[1])}</b></li>`).join("")}</ul>`:`<p class="lvl-tip">Aucun duel encore. <a href="#quiz-duel">Lance un duel !</a></p>`}</section>`;
}

/* ---------- Espace parent ---------- */
const mot=()=>fs.get("mot-parent");
function motHTML(){const m=mot();if(!m||m.lu)return "";
  return `<div class="mot" role="note"><span aria-hidden="true">💌</span><div><small>Message de ${esc(m.from||"papa")}</small><p>${esc(m.txt)}</p></div><button type="button" class="mot-x" aria-label="J'ai lu le message">Merci !</button></div>`}
function bindMot(root){const b=root.querySelector(".mot-x");if(b)b.onclick=()=>{const m=mot();m.lu=true;fs.set("mot-parent",m);window.Son&&Son.ding();b.closest(".mot").remove()}}
function renderParent(root){
  const L=log(),D=window.Jardin?Jardin.DRILLS:[];
  const since=new Date();since.setDate(since.getDate()-6);const s0=since.toISOString().slice(0,10);
  const W=L.filter(e=>e.date>=s0),ex=W.filter(e=>e.id!=="quiz"&&!/^(badge-|defi-)/.test(e.id));
  const min=ex.reduce((a,e)=>a+((D.find(d=>d.id===e.id)||{}).min||5),0);
  const days=new Set(ex.map(e=>e.date)).size,q=W.filter(e=>e.id==="quiz").length;
  const st=window.Carte?Carte.computeStats().s:{},low=Object.keys(st).sort((a,b)=>st[a]-st[b])[0];
  const P=window.Programme?Programme.today():null;
  const m=mot()||{};
  const lastB=Object.keys(localStorage).filter(k=>k.startsWith("carnet-")).sort().map(k=>({d:k.slice(7),c:fs.get(k)})).filter(x=>x.c&&x.c.bilan).at(-1);
  root.innerHTML=`<a class="back" href="#carte">‹ Ma carte</a>
    <div class="lesson-head"><h2>👨‍👦 Espace parent</h2><p>Le résumé des 7 derniers jours sur ce téléphone.</p></div>
    <div class="c-stats"><div><b>${days}/7</b><small>jours actifs</small></div><div><b>${min}</b><small>minutes d'exercices</small></div><div><b>${q}</b><small>bonnes réponses aux quiz</small></div></div>
    <section class="box"><h3>📋 Où il en est</h3><ul>
      <li>Note générale : <b>${window.Carte?Carte.computeStats().ovr:"–"}</b> · point faible : <b>${low?(Carte.STATS[low]+" "+st[low]):"–"}</b></li>
      <li>Série en cours : <b>${window.Home?Home.streak().n:0} jour(s)</b> · niveau ${window.Home?Home.level().n+" ("+Home.level().name+")":""}</li>
      <li>Questions apprises : <b>${window.Quiz?Quiz.learnedCount()+" / "+Quiz.count():"–"}</b></li>
      ${lastB?`<li>Dernier match (${lastB.d.slice(8)}/${lastB.d.slice(5,7)}) : ${(lastB.c.bilan.faits||[]).length} objectif(s) réussi(s)${lastB.c.bilan.travail?`, il veut travailler « ${esc(lastB.c.bilan.travail)} »`:""}</li>`:"<li>Pas encore de bilan de match.</li>"}
      ${P?`<li>Programme du jour : ${P.done.filter(Boolean).length} sur ${P.items.filter(x=>!x.info).length} fait(s)</li>`:""}
    </ul>
    <p class="lvl-tip">💡 Conseil : ${days>=5?"il est très régulier, félicitez-le pour ses efforts, pas seulement ses résultats.":days>=2?"proposez-lui un exercice « avec papa » cette semaine : c'est souvent le plus motivant.":"une petite séance de 10 minutes ensemble relancera la machine. Le programme du jour indique quoi faire."}</p></section>
    <section class="box"><h3>💌 Laisser un mot</h3>
      <p class="lvl-tip">Il le verra en haut de l'accueil à sa prochaine ouverture, sur ce téléphone.</p>
      <label class="rec" for="m-from">Signé<input id="m-from" maxlength="20" value="${esc(m.from||"Papa")}"></label>
      <label class="rec" for="m-txt">Message<textarea id="m-txt" rows="3" maxlength="200" placeholder="ex. Trop fier de tes progrès au dribble ! On fait un 1 contre 1 ce soir ?">${m.lu?"":esc(m.txt)}</textarea></label>
      <button class="btn" type="button" id="m-save">Envoyer le mot</button><div class="m-out" aria-live="polite"></div></section>
    <section class="box"><h3>ℹ️ Bon à savoir</h3><ul>
      <li>Les données restent sur le téléphone où il s'entraîne. Pour voir ses progrès, ouvre l'appli sur <b>son</b> téléphone.</li>
      <li>Pour garder ses données, ou les passer sur un autre téléphone, utilise la sauvegarde en bas de « Ma carte ».</li>
      <li>Les liens vidéo ouvrent des recherches YouTube : regardez les premières vidéos ensemble.</li></ul></section>`;
  root.querySelector("#m-save").onclick=()=>{const t=root.querySelector("#m-txt").value.trim();if(!t){root.querySelector(".m-out").innerHTML=`<p class="lvl-tip">Écris d'abord ton message.</p>`;return}
    fs.set("mot-parent",{txt:t,from:root.querySelector("#m-from").value.trim()||"Papa",date:new Date().toISOString().slice(0,10),lu:false});
    root.querySelector(".m-out").innerHTML=`<p class="prog-ok">✓ Mot envoyé : il le verra sur l'accueil.</p>`};
}
window.Famille={attachFilm,whoPlayed,saveDuel,renderRecords,renderParent,motHTML,bindMot};
})();
