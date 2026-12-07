/* Bonhomme animé pour l'échauffement.
   Angles en degrés depuis la verticale vers le bas ; positif = vers la droite de l'écran (vers l'avant en vue de profil).
   Jambe : t = cuisse, s = pliure du genou (pied vers l'arrière). Bras : a = bras, f = pliure du coude (vers l'avant). */
(function(){
const NS="http://www.w3.org/2000/svg";
const BASE={x:100,hy:76,lean:0,L:{t:0,s:0},R:{t:0,s:0},LA:{a:-4,f:10},RA:{a:4,f:10},lts:1,rts:1};
const P=o=>{const p=JSON.parse(JSON.stringify(BASE));for(const k in o){if(typeof o[k]==="object"&&o[k]&&p[k])Object.assign(p[k],o[k]);else p[k]=o[k]}return p};
// Inverse jambe/bras gauche-droite ; en vue de face on retourne aussi les angles
function mirror(p,front){
  const n=JSON.parse(JSON.stringify(p)),neg=o=>front?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,-v])):o;
  n.L=neg(p.R);n.R=neg(p.L);n.LA=neg(p.RA);n.RA=neg(p.LA);n.lts=p.rts;n.rts=p.lts;
  if(front&&p.bx!=null) n.bx=2*p.x-p.bx;
  return n;
}
function cycle(A,M,per,front){return {per,keys:[[0,A],[per*.25,M],[per*.5,mirror(A,front)],[per*.75,mirror(M,front)],[per,A]]}}
function lerp(a,b,e){if(typeof a==="number")return a+(b-a)*e;const o={};for(const k in a)o[k]=(b&&k in b)?lerp(a[k],b[k],e):a[k];return o}

const run=(lean,stride,per)=>cycle(
  P({lean,hy:76,R:{t:28*stride,s:22},L:{t:-22*stride,s:45},RA:{a:-32*stride,f:85},LA:{a:32*stride,f:85}}),
  P({lean,hy:73.5,R:{t:2,s:8},L:{t:14*stride,s:75},RA:{a:0,f:85},LA:{a:0,f:85}}),per,false);
const armsOut={LA:{a:-38,f:-8},RA:{a:38,f:8}};

const MOVES=[
  // 0 footing
  {view:"side",...run(6,1,.72),ground:20},
  // 1 montées de genoux (sur place)
  {view:"side",...cycle(P({hy:75,R:{t:92,s:92},L:{t:0,s:0},RA:{a:-25,f:80},LA:{a:30,f:85}}),P({hy:73,R:{t:20,s:20},L:{t:20,s:20},RA:{a:0,f:80},LA:{a:0,f:80}}),.62,false)},
  // 2 talons-fesses
  {view:"side",...cycle(P({lean:4,hy:75.5,R:{t:6,s:150},L:{t:0,s:0},RA:{a:25,f:85},LA:{a:-25,f:85}}),P({lean:4,hy:74,R:{t:-4,s:60},L:{t:0,s:6},RA:{a:0,f:85},LA:{a:0,f:85}}),.6,false)},
  // 3 pas chassés (vue de face, déplacement latéral)
  {view:"front",per:2.4,keys:(()=>{const op=x=>P({x,hy:79,L:{t:-20,s:0},R:{t:20,s:0},...armsOut}),cl=x=>P({x,hy:73,L:{t:-4,s:0},R:{t:4,s:0},LA:{a:-25,f:-5},RA:{a:25,f:5}});
    return [[0,cl(70)],[.3,op(85)],[.6,cl(100)],[.9,op(115)],[1.2,cl(130)],[1.5,op(115)],[1.8,cl(100)],[2.1,op(85)],[2.4,cl(70)]]})()},
  // 4 ouverture de hanches (vue de face) : genou devant puis sur le côté
  {view:"front",per:2.6,keys:(()=>{const st=P({...armsOut,L:{t:-5},R:{t:5}}),fr=P({...armsOut,L:{t:-5},R:{t:0,s:0},rts:.3}),sd=P({...armsOut,hy:77,L:{t:-6},R:{t:82,s:82}});
    return [[0,st],[.35,fr],[.8,sd],[1.2,st],[1.3,st],[1.65,mirror(fr,true)],[2.1,mirror(sd,true)],[2.5,st],[2.6,st]]})()},
  // 5 fermeture de hanches : genou sur le côté puis devant
  {view:"front",per:2.6,keys:(()=>{const st=P({...armsOut,L:{t:-5},R:{t:5}}),fr=P({...armsOut,L:{t:-5},R:{t:0,s:0},rts:.3}),sd=P({...armsOut,hy:77,L:{t:-6},R:{t:82,s:82}});
    return [[0,st],[.35,sd],[.8,fr],[1.2,st],[1.3,st],[1.65,mirror(sd,true)],[2.1,mirror(fr,true)],[2.5,st],[2.6,st]]})()},
  // 6 conduite de balle
  {view:"side",ground:12,...(()=>{const c=run(4,.8,.9);c.keys.forEach(([t,p],i)=>{p.bx=p.x+(i%2===0?24:19);p.by=113});return c})()},
  // 7 tic-tac sous la semelle (vue de face)
  {view:"front",...(()=>{const A=P({L:{t:-8,s:0},R:{t:28,s:67},LA:{a:-28,f:-5},RA:{a:28,f:5},bx:100,by:113}),M=P({hy:73,L:{t:-8,s:0},R:{t:8,s:0},LA:{a:-28,f:-5},RA:{a:28,f:5},bx:100,by:113});
    return cycle(A,M,.55,true)})()},
  // 8 accélérations : on traverse l'écran
  {view:"side",...run(18,1.3,.42),travel:{from:28,to:172,dur:2.1,pause:.7}},
];

function make(i){
  const m=MOVES[i];
  const svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 200 128");svg.setAttribute("class","bh");svg.setAttribute("role","img");
  const mk=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);svg.appendChild(e);return e};
  const gdash=mk("path",{class:"bh-gd",d:""});
  mk("line",{x1:6,y1:119.5,x2:194,y2:119.5,class:"bh-ground"});
  const far=["thigh","shin","uarm","farm"].map(()=>mk("line",{class:"bh-limb far"}));
  const torso=mk("line",{class:"bh-torso"});
  const head=mk("circle",{r:8.5,class:"bh-head"});
  const near=["thigh","shin","uarm","farm"].map(()=>mk("line",{class:"bh-limb"}));
  const ball=mk("circle",{r:m.view==="front"?6:4.6,class:"bh-ball"});
  if(!MOVES[i].keys[0][1].bx&&MOVES[i].keys[0][1].bx!==0) ball.style.display="none";
  const set=(l,a,b)=>{l.setAttribute("x1",a[0]);l.setAttribute("y1",a[1]);l.setAttribute("x2",b[0]);l.setAttribute("y2",b[1])};
  const go=(o,len,ang)=>[o[0]+len*Math.sin(ang*Math.PI/180),o[1]+len*Math.cos(ang*Math.PI/180)];
  function pose(t){
    const k=m.keys,tt=((t%m.per)+m.per)%m.per;
    for(let j=1;j<k.length;j++) if(tt<=k[j][0]){const a=k[j-1],b=k[j],e=(tt-a[0])/(b[0]-a[0]||1);return lerp(a[1],b[1],e*e*(3-2*e))}
    return k[k.length-1][1];
  }
  function draw(t){
    const p=pose(t);
    if(m.travel){const T=m.travel,c=t%(T.dur+T.pause);p.x=T.from+(T.to-T.from)*Math.min(1,c/T.dur);if(p.bx!=null)p.bx+=0}
    const hip=[p.x,p.hy],front=m.view==="front";
    const neck=go(hip,-30,-p.lean); // vers le haut
    head.setAttribute("cx",neck[0]+9.5*Math.sin(p.lean*Math.PI/180));head.setAttribute("cy",neck[1]-9.5*Math.cos(p.lean*Math.PI/180));
    set(torso,hip,neck);
    const leg=(lines,side,L,ts)=>{const h=front?[hip[0]+side*4.5,hip[1]]:hip;const k=go(h,22*ts,L.t);const f=go(k,22,L.t-L.s);set(lines[0],h,k);set(lines[1],k,f)};
    const arm=(lines,side,A)=>{const s=front?[neck[0]+side*7,neck[1]+2]:[neck[0],neck[1]+2];const e=go(s,15,A.a);const h=go(e,13,A.a+A.f);set(lines[2],s,e);set(lines[3],e,h)};
    leg(far,-1,p.L,p.lts);arm(far,-1,p.LA);leg(near,1,p.R,p.rts);arm(near,1,p.RA);
    if(p.bx!=null){ball.setAttribute("cx",p.bx);ball.setAttribute("cy",p.by)}
    if(m.ground){const off=(t*m.ground*3)%24;let d="";for(let x=6-off;x<194;x+=24)d+=`M${Math.max(6,x)} 124H${Math.min(194,x+10)}`;gdash.setAttribute("d",d)}
  }
  // vue de face : les deux côtés au même plan
  if(MOVES[i].view==="front") far.forEach(l=>l.classList.remove("far"));
  draw(0);
  return {el:svg,draw};
}
window.Bonhomme={make,count:MOVES.length};
})();
