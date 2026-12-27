import {T,E,act,tween,wait,rotTo,movTo,light,only,go,wrap,TAU,out,lerp,tap} from './engine.js';
import * as K from './kit.js';import {crans,trace} from './ch1.js';
const {M,at,grp,box,cyl,cylX,cylZ,ball,tor,lathe,extr,pln,disc,no,IT}=K;
const PH=['nouvelle lune','premier croissant','premier quartier','lune gibbeuse','pleine lune','lune décroissante','dernier quartier','dernier croissant'];
const cadran=(W0,sig)=>K.engr(W0,W0,(x,W)=>{x.fillStyle='#e6dbbd';x.fillRect(0,0,W,W);const g=x.createRadialGradient(W/2,W/2,40,W/2,W/2,W/2);g.addColorStop(0,'#0000');g.addColorStop(1,'rgba(90,60,20,.5)');x.fillStyle=g;x.fillRect(0,0,W,W);x.fillStyle=x.strokeStyle='#1b130a';x.translate(W/2,W/2);x.lineWidth=3;for(const r of[.47,.44,.27]){x.beginPath();x.arc(0,0,W*r,0,7);x.stroke()}for(let i=0;i<60;i++){x.save();x.rotate(i*TAU/60);x.fillRect(i%5?-1:-3,-W*.47,i%5?2:6,W*.03);x.restore()}x.font=W*.115+'px Fell';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{x.save();x.rotate(i*TAU/12);x.translate(0,-W*.355);x.fillText(t,0,0);x.restore()});if(sig){x.font=W*.045+'px Fell';x.fillText('A. AUBRET',0,W*.13)}},{c:0xb5b0a4});
const aig=(l,w,m)=>{const s=new T.Shape();s.moveTo(-w*.5,-l*.16);s.lineTo(w*.5,-l*.16);s.lineTo(w*.4,l*.55);s.quadraticCurveTo(w*2.1,l*.68,0,l);s.quadraticCurveTo(-w*2.1,l*.68,-w*.4,l*.55);return extr(s,.03,m,.006)};
export default function(G){
  const s=E.scene,{A,did,solve}=G;E.envN=.5;E.envM=.36;K.seed(202);
  K.room({w:42,h:34,d:14,z:11.8,wm:K.wallM('raie','#2a1a1c','#3c2526',8,5)});
  const ck=grp(s),W=M.red,D=M.dark;
  // socle
  ck.add(at(box(6.2,1.2,3.7,D,.08),0,.62,0),at(box(6.4,.2,3.9,W,.06),0,1.28,0));
  // caisse basse
  ck.add(at(box(5.6,4.7,2.7,W),0,3.75,-.25));for(const x of[-2.4,2.4])ck.add(at(box(.8,4.7,.5,W),x,3.75,1.35));for(const y of[1.75,5.75])ck.add(at(box(4,.7,.5,W),0,y,1.35));
  ck.add(at(box(6,.3,3.6,D,.08),0,6.2,0),at(box(5.2,.25,3.1,W,.08),0,6.45,0));
  // gaine
  for(const x of[-1.85,1.85])ck.add(at(box(.3,8.6,2.4,W),x,10.8,0));ck.add(at(box(3.8,8.6,.2,D),0,10.8,-1.1),at(box(3.5,.2,2.3,D),0,6.65,0));
  const td=at(grp(ck),1.95,10.8,1.25);for(const[x,y,a,b]of[[-3.65,0,.5,8.5],[-.25,0,.5,8.5],[-1.95,4,3,.5],[-1.95,-3.95,3,.6]])td.add(at(box(a,b,.22,W,.05),x,y,0));td.add(no(at(box(3,7.6,.04,M.glass,0),-1.95,0,0)));td.add(at(tor(1.55,.05,M.brass,40),-1.95,1.2,.12),at(cylZ(.2,.14,M.brass),-3.65,0,.15));
  const poi=at(box(.09,.55,.12,M.brass,.03),-3.65,0,.27);poi.rotation.z=Math.PI/2;td.add(poi);
  act(td,{view:'gaine',when:()=>!did('porte'),dial:{ax:new T.Vector3(0,0,1),c:poi,turn(d){poi.rotation.z+=d;},end(){solve('porte')}},tap(){solve('porte')}});
  // balancier
  const pen=at(grp(ck),0,14.4,.1);pen.add(at(box(.13,4.6,.06,M.steel,.02),0,-2.3,0),at(tor(.13,.035,M.steel),0,-4.7,0));const bob=IT.balancier();bob.scale.setScalar(1.35);at(bob,0,-6.3,.02);bob.visible=false;pen.add(bob);
  const cro=no(at(box(3,5,1.6,M.glass,0),0,9.2,.2));cro.userData.no=0;cro.material=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});ck.add(cro);
  act(cro,{view:'gaine',when:()=>did('porte')&&!did('bal'),use:{balancier(){solve('bal')}},tap(){G.say('Une tige nue. Il lui manque son balancier.')}});
  for(const x of[-1.05,1.05]){ck.add(at(cylZ(.012,.01,M.iron),0,0,-5));ck.add(at(cyl(.3,.3,2,M.brass),x,x<0?10.2:11.6,-.55),at(cyl(.02,.02,4,M.steel,6),x,x<0?13:14,-.55))}
  const rp=at(IT.roueP(),-.7,7.05,.75,-.75,.15,.3);rp.add(at(disc(.55,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),0,.1,.35));ck.add(rp);act(rp,{view:'gaine',when:()=>did('porte')&&!did('roueP'),tap(){solve('roueP')}});
  // chapeau
  ck.add(at(box(5,.3,3.2,D,.08),0,15.25,0),at(box(4.8,5.6,2.6,W),0,18.1,-.2));
  const face=extr(K.holeShape(4.8,5.6,[[0,-.85,1.82],[0,1.95,.52]]),.2,W);ck.add(at(face,0,18.1,1.2));
  ck.add(at(tor(1.84,.09,M.brass,60),0,17.25,1.34),at(tor(.54,.07,M.brass,40),0,20.05,1.34));for(const x of[-2.1,2.1])ck.add(at(lathe([[.28,0],[.2,.3],[.17,2.4],[.2,4.7],[.28,5],[.28,5.2],[0,5.2]],D),x,15.5,1.55));
  ck.add(at(box(5.6,.35,3.6,D,.1),0,21,0));{const q=new T.Shape();q.moveTo(-2.7,0);q.bezierCurveTo(-2,.2,-1.3,1.6,-.4,1.5);q.lineTo(-.35,.9);q.lineTo(.35,.9);q.lineTo(.4,1.5);q.bezierCurveTo(1.3,1.6,2,.2,2.7,0);ck.add(at(extr(q,.5,W,.05),0,21.15,1.1))}ck.add(at(lathe([[.3,0],[.12,.2],[.28,.5],[.2,.8],[.05,1.3],[0,1.4]],M.brass),0,22.05,1.1));
  const cd=cadran(3.6,1);cd.geometry=new T.CircleGeometry(1.8,60);cd.material.metalness=0;cd.material.roughness=.6;ck.add(at(cd,0,17.25,1.12));
  const hh=at(aig(.95,.1,M.black),0,17.25,1.17),mh=at(grp(ck),0,17.25,1.22);mh.add(aig(1.5,.085,M.black),at(cylZ(.1,.08,M.brass),0,0,.03));ck.add(hh);
  let tm=100;const hands=()=>{mh.rotation.z=-tm/60*TAU;hh.rotation.z=-tm/720*TAU};hands();
  const lab=()=>{const m=((Math.round(tm)%720)+720)%720;return((m/60|0)||12)+' h '+String(m%60).padStart(2,'0')};
  const chkH=()=>{const m=((Math.round(tm)%720)+720)%720;tm=Math.round(tm);hands();G.say(lab(),1.4);if(Math.abs(m-187)<=1){tm=187;hands();solve('heure')}};
  const hz=at(disc(1.8,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),0,17.25,1.36);ck.add(hz);
  act(hz,{view:'cadran',when:()=>!did('heure'),dial:{ax:new T.Vector3(0,0,1),turn(d){if(!did('roues'))return;const o=Math.round(tm);tm-=d/TAU*60;hands();if(Math.round(tm)!==o){A.s('tic');G.say(lab(),1.4)}},end(){if(did('roues'))chkH();else G.say('Les aiguilles résistent. Le mécanisme est arrêté.')}},tap(){if(!did('roues')){G.say('Les aiguilles sont bloquées. Le mécanisme est arrêté.');return}tm+=1;A.s('tic');chkH()}});
  // lune
  let li=5;const lc=K.can(256,256),lt=K.tex(lc),lune=()=>{const x=lc.getContext('2d'),R=92;x.fillStyle='#0c1526';x.fillRect(0,0,256,256);x.fillStyle='#c9b98a';for(let i=0;i<26;i++){x.globalAlpha=.6;x.fillRect((i*97)%256,(i*61)%256,2,2)}x.globalAlpha=1;x.fillStyle='#1a2740';x.beginPath();x.arc(128,128,R,0,7);x.fill();const f=li/8,k=Math.cos(f*TAU);x.fillStyle='#f0e2b4';if(li){x.beginPath();const r=li<=4;x.arc(128,128,R,-Math.PI/2,Math.PI/2,!r);x.ellipse(128,128,Math.abs(k)*R,R,0,Math.PI/2,-Math.PI/2,r?k>0:k<0);x.fill()}lt.needsUpdate=true};lune();
  const lm=new T.Mesh(new T.CircleGeometry(.52,40),new T.MeshStandardMaterial({map:lt,color:0x8a8a8a,emissive:0xffffff,emissiveMap:lt,emissiveIntensity:.1,roughness:.8}));ck.add(at(lm,0,20.05,1.12));
  const lr=at(grp(ck),0,20.05,1.4);lr.add(tor(.62,.075,M.old,40));for(let i=0;i<16;i++){const a=i/16*TAU;lr.add(at(ball(.05,M.brass,8),Math.cos(a)*.69,Math.sin(a)*.69,.02))}const lz=at(disc(.75,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),0,0,.05);lr.add(lz);
  const lk=crans(lr,'z',8,li,v=>{li=v;lune();A.s('tic');G.say('Lune : '+PH[li],1.6)},-1);const chkL=()=>{if(li===1)setTimeout(()=>li===1&&solve('lune'),E.instant?0:450)};
  act(lr,{view:'cadran',when:()=>did('heure')&&!did('lune'),dial:{...lk,end(){lk.end();chkL()}},tap(){lk.tap();chkL()}});
  const vo=[-1,1].map(q=>{const h=new T.Shape();h.absarc(0,0,.53,-Math.PI/2,Math.PI/2,q<0);const m=extr(h,.03,M.brass,.008);ck.add(at(m,0,20.05,1.22));act(m,{view:'cadran',when:()=>!did('heure'),tap(){G.say('Un volet de laiton, fermé. Il attend peut-être la bonne heure.')}});return m});
  // rouages
  ck.add(at(box(4,3.35,.06,M.old,.02),0,3.75,1.12));const gp=at(grp(ck),0,3.62,1.3),P=[[-1.2,.8],[-.858,-.14],[-.08,-.685],[.917,-.22],[.717,.912]],RR=[.45,0,0,0,.45],TN=[9,0,0,0,9];
  const g0=at(K.gear(.45,9,.12,M.iron),P[0][0],P[0][1],0),g4=at(K.gear(.45,9,.12,M.iron),P[4][0],P[4][1],0);gp.add(g0,g4,at(K.screw(.09),P[0][0],P[0][1],.08),at(K.screw(.09),P[4][0],P[4][1],.08));
  for(const[x,y]of[[-1.8,1.5],[1.8,1.5],[-1.8,-1.4],[1.8,-1.4]])gp.add(at(K.screw(.08),x,y,-.12));
  const RO={roueP:[.4,8],roueM:[.55,11],roueG:[.7,14]},sl=[null,null,null,null,null];let th=0;
  const spin=()=>{const G5=[g0,sl[1]?.m,sl[2]?.m,sl[3]?.m,g4];let a=th;g0.rotation.z=th;for(let i=1;i<5;i++){const n0=i===1?9:sl[i-1]&&RO[sl[i-1].id][1],n1=i===4?9:sl[i]&&RO[sl[i].id][1];if(!n0||!n1)break;const al=Math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0]),fi=((al-a)*n0/TAU)%1;a=al+Math.PI-(.5-fi)*TAU/n1;G5[i].rotation.z=a}};
  for(let i=1;i<4;i++){const ax=at(grp(gp),P[i][0],P[i][1],0);ax.add(at(cylZ(.07,.34,M.steel,16),0,0,.02));const z=at(disc(.42,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),0,0,.2);ax.add(z);
    const put=id=>()=>{const r=RO[id][0],nb=k=>k===0||k===4?.45:sl[k]?RO[sl[k].id][0]:0,ds=(a,b)=>Math.hypot(P[a][0]-P[b][0],P[a][1]-P[b][1]);if(sl[i])return G.say('Cet axe porte déjà une roue. Touchez-la pour la reprendre.');
      for(const k of[i-1,i+1])if(nb(k)&&ds(i,k)<r+nb(k)-.03){A.s('non');G.say('Trop grande : les dents se heurtent.');return}
      poser(i,id);A.s('clic');if(sl[1]&&sl[2]&&sl[3]){if(sl[1].id==='roueM'&&sl[2].id==='roueP'&&sl[3].id==='roueG')solve('roues');else{A.s('non');G.say('Il reste du jeu entre les dents. L’ordre n’est pas le bon.')}}};
    act(ax,{view:'bas',when:()=>did('panneau')&&!did('roues'),use:{roueP:put('roueP'),roueM:put('roueM'),roueG:put('roueG')},tap(){if(sl[i]){G.give(sl[i].id);gp.remove(sl[i].m);sl[i]=null;A.s('prend')}else G.say('Un axe sans roue.')}});ax.userData.act.i=i}
  const poser=(i,id)=>{const m=IT[id]();at(m,P[i][0],P[i][1],0);gp.add(m);m.userData.act=null;sl[i]={id,m};G.take(id);act(m,{view:'bas',when:()=>!did('roues'),tap(){G.give(id);gp.remove(m);sl[i]=null;A.s('prend')}});spin();E.dirty=3};
  const bd=at(grp(ck),-2,3.75,1.62);bd.add(at(box(4,3.35,.16,W,.04),2,0,0),at(box(3.2,2.6,.1,D,.05),2,0,.07));{const e=K.engr(2,.5,(x,Q,H)=>{x.font='70px Fell';x.fillText('TEMPUS FUGIT, NOX MANET',Q/2,H/2,Q*.9)});bd.add(at(e,2,.55,.13))}const bk=at(grp(bd),3.72,0,.16);bk.add(cylZ(.16,.16,M.brass),at(box(.07,.3,.08,M.old,.02),0,0,.1));
  act(bd,{view:'bas',when:()=>!did('panneau'),dial:{ax:new T.Vector3(0,0,1),c:bk,turn(d){bk.rotation.z+=d},end(){solve('panneau')}},tap(){solve('panneau')}});
  // tiroir secret du socle
  const dr=at(grp(ck),0,.66,1.86);dr.add(at(box(4,.85,.12,D,.03),0,0,.06),at(box(3.8,.06,2.4,M.pale,.01),0,-.36,-1.2),at(box(.08,.7,2.4,M.pale,.01),-1.86,-.02,-1.2),at(box(.08,.7,2.4,M.pale,.01),1.86,-.02,-1.2),at(pln(3.6,2.3,M.velvet),0,-.32,-1.2,-Math.PI/2));dr.position.z=1.78;
  const cy=at(IT.cylindre(),-.8,.02,-.85,0,.25,0),mn=at(IT.manivelle(),.5,-.12,-.7,Math.PI/2,0,-.35);cy.scale.setScalar(.75);mn.scale.setScalar(.8);cy.visible=mn.visible=false;dr.add(cy,mn);
  act(cy,{view:'tiroir',when:()=>did('lune'),tap(){solve('cyl')}});act(mn,{view:'tiroir',when:()=>did('lune'),tap(){solve('man')}});
  // guéridon
  const tb=at(grp(s),8,0,.4);tb.add(at(cyl(2.5,2.5,.25,M.wood,48),0,6.4,0),at(tor(2.5,.07,M.brass,60),0,6.4,0,Math.PI/2),at(lathe([[1.6,0],[1.5,.2],[.4,.6],[.3,2],[.55,3],[.25,4],[.3,5.8],[.9,6.3]],D),0,0,0));
  const dm=at(grp(tb),-.9,6.53,.5);const gl=no(lathe([[.95,0],[.95,.9],[.8,1.4],[.45,1.72],[0,1.8]],M.glass));dm.add(gl,at(cyl(1.05,1.1,.12,D),0,.05,0),at(ball(.09,M.brass),0,1.88,0));const dz=at(cyl(.95,.95,1.8,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),0,.9,0);dz.castShadow=false;dm.add(dz);
  const rm=at(IT.roueM(),0,.68,.1,-.3,.3,0);const n2=K.paper(1,.7,(x,Q,H)=>K.scrib(x,Q,H,.25,.8,4));at(n2,.05,.13,.15,-Math.PI/2,0,.2);dm.add(rm,n2);let dome=0;
  act(dm,{view:'table',tap(){if(!dome){dome=1;A.s('glisse');tween(.7,k=>{for(const o of[gl,dz])o.position.y=(o===dz?.9:0)+k*2.6;dm.children[2].position.y=1.88+k*2.6}).then(()=>{for(const o of[gl,dz,dm.children[2]])o.visible=false})}}});
  act(rm,{view:'table',when:()=>dome,tap(){solve('roueM')}});act(n2,{view:'table',when:()=>dome,tap(){A.s('papier');G.doc('note2');solve('note')}});
  const rg=K.paper(1.7,1.3,(x,Q,H)=>{K.scrib(x,Q,H,.2,.85,7);x.clearRect(Q*.1,H*.42,Q*.5,H*.07);x.fillStyle='#1b120a';x.fillRect(Q*.5,0,3,H)});tb.add(at(box(1.8,.22,1.4,M.leather),1,6.63,-.5,0,-.3,0),at(rg,1,6.76,-.5,-Math.PI/2,0,-.3));act(rg,{view:'table',tap(){A.s('papier');G.doc('registre')}});
  const al=K.paper(1.7,2.3,(x,Q,H)=>{x.font='60px Fell';x.fillText('NOVEMBRE',Q*.14,H*.12);x.font='34px Fell';for(let i=0;i<30;i++){x.fillText(i+1,Q*.1+(i%6)*Q*.14,H*.24+(i/6|0)*H*.13)}x.lineWidth=4;x.strokeStyle='#7a1a1a';x.beginPath();x.arc(Q*.27,H*.485,34,0,7);x.stroke()});s.add(at(al,7.6,12,-2.12));act(al,{view:'alman',tap(){A.s('papier');G.doc('almanach')}});
  // pendules du mur
  for(const[x,y,r]of[[-8.7,17.5,1.25],[-5.6,15.4,1],[-8.5,13.4,.9]]){const g=at(grp(s),x,y,-1.95);g.add(cylZ(r*1.14,.35,D,40),at(tor(r*1.02,.08,M.brass,40),0,0,.18));const c=cadran(r*2);c.geometry=new T.CircleGeometry(r,40);c.material.metalness=0;g.add(at(c,0,0,.18));const a=aig(r*.5,.06,M.black),b=aig(r*.82,.05,M.black);at(a,0,0,.2);at(b,0,0,.23);a.rotation.z=-187/720*TAU;b.rotation.z=-7/60*TAU;g.add(a,b);act(g,{view:'mur',tap(){G.say('Arrêtée à 3 h 07.')}})}
  const cl=at(grp(s),-6.6,9.8,-2);cl.add(at(cylZ(.07,.4,M.iron,10),0,0,.1));const rgG=at(IT.roueG(),0,-.0,.28);rgG.material=M.copper.clone();rgG.material.keep=0;only(rgG);cl.add(rgG);const cz=at(disc(.8,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),0,0,.4);cl.add(cz);
  act(cl,{view:'mur',when:()=>!did('roueG'),tap(){if(E.M>.5)solve('roueG');else G.say('Un clou. La tapisserie est plus claire tout autour, en forme de roue.')}});
  s.add(at((()=>{const m=new T.Mesh(new T.CircleGeometry(.74,30),new T.MeshBasicMaterial({color:0xc9a58c,transparent:true,opacity:.07,depthWrite:false}));return no(m)})(),-6.6,9.8,-2.17));
  s.add(trace(G,'t3',at(K.glowTxt(6.5,1.8,'Irène n’a pas de frère'),7.8,15.2,-2.1)));s.add(trace(G,'t4',at(K.glowTxt(6.5,1.6,'Ne répondez pas si l’on frappe deux fois'),-7.2,6.8,-2.1)));
  // escalier dans l'ombre, tapis
  for(let i=0;i<9;i++)s.add(at(box(5,1.68,1.7,M.wood),16.5,.84+i*1.7,8-i*1.15));s.add(at(pln(16,11,M.velvet),0,.02,6,-Math.PI/2));
  const kl=K.spot(-9,22,17,0,9,0,.62);light(kl,[0xffd6ac,1250],[0x7fe0dc,1500]);light(K.pt(6,14,8),[0xffa868,80],[0x55cfc8,60],.15);light(K.pt(0,4,7),[0xffb878,38],[0x4fc6c0,22]);light(K.hemi(),[0x8a7060,.34],[0x3f7f82,.42]);light(K.pt(16,18,4),[0x5f86b8,120],[0x6fe6e0,160]);
  const du=K.poussiere(110,26,24,14);du.position.z=6;s.add(du);
  let amp=0,pt=0,lq=0;
  return{o:{td,dm,n2,rm,rp,cro,cl,bd,gp,hz,lr,cy,mn,rg,al,ck},fig:[[13,0,3,-.4,17],[-12,0,1.4,.3,17],[5.2,0,-.4,0,17]],sc:2,items:['balancier'],
    views:{main:{at:[0,11,0],el:3,size:[20,24],azR:32,elR:[-4,22]},gaine:{at:[0,10.6,1.2],el:2,size:[4.8,9.4],azR:26},bas:{at:[0,3.7,1.5],el:4,size:[4.6,3.9],azR:22},cadran:{at:[0,18.3,1.3],el:2,size:[4.6,5.4],azR:20},table:{at:[8,7.1,.4],el:30,size:[5,3.4],azR:30},alman:{at:[7.6,12,-2.1],size:[2.6,3.2]},mur:{at:[-7.1,13.8,-2],size:[7,11],azR:14},tiroir:{at:[0,.7,2.8],el:60,size:[4.4,2.6]}},
    steps:[
      {id:'porte',h:['La longue porte vitrée de l’horloge est tenue par un loquet.','Approchez-vous de la vitre et touchez le loquet de laiton.'],async done(){A.s('verrou');await rotTo(poi,'z',0,.3);A.s('porte');await rotTo(td,'y',1.9,1.3)}},
      {id:'note',h:['Sur le guéridon, une cloche de verre protège un mot.','Soulevez la cloche, puis lisez le mot.'],done(){}},
      {id:'bal',h:['Une tige pend, nue, derrière la vitre.','Sélectionnez le balancier, puis touchez la tige.'],async done(){G.take('balancier');bob.visible=true;A.s('clic');await tween(.5,k=>bob.position.z=1.2-1.18*k)}},
      {id:'roueP',h:['Il manque trois roues. L’une est tombée au fond de l’horloge.','Regardez en bas de la gaine vitrée.'],done(){rp.visible=false;A.s('prend');G.give('roueP')}},
      {id:'roueM',h:['Une deuxième roue est exposée sur le guéridon.','Soulevez la cloche de verre et prenez la roue.'],done(){rm.visible=false;A.s('prend');G.give('roueM');if(E.instant){dome=1;gl.visible=dz.visible=dm.children[2].visible=false}}},
      {id:'roueG',h:['« La troisième roue, je l’ai rangée dans la minute. »','Sur le mur de gauche, un clou ne porte rien. Pour l’instant.','Entrez dans la minute et touchez le clou, sous les trois pendules.'],done(){rgG.userData.off=1;A.s('prend');G.give('roueG')}},
      {id:'panneau',h:['Les roues ont leur logement dans le bas de l’horloge.','Touchez le bouton de laiton du panneau du bas.'],async done(){A.s('verrou');await rotTo(bk,'z',-1.57,.3);A.s('porte');await rotTo(bd,'y',-2,1.1)}},
      {id:'roues',h:['Trois axes, trois roues. Chacune doit toucher ses deux voisines.','La plus petite va dans l’espace le plus étroit, en bas.','Moyenne à gauche, petite en bas, grande à droite.'],async done(){if(!sl[1]){poser(1,'roueM');poser(2,'roueP');poser(3,'roueG')}A.s('engr');await tween(1.4,k=>amp=k);A.s('resolu');go('main');G.say('L’horloge repart. Les aiguilles sont libres.',3.5)}},
      {id:'heure',h:['« Donnez-lui l’heure que donnent toutes les autres. »','Les trois pendules du mur sont arrêtées à la même heure.','Faites tourner l’aiguille du grand cadran jusqu’à 3 h 07.'],async done(){tm=187;hands();A.s('carillon');await wait(.5);A.s('glisse');await tween(.9,k=>{vo[0].position.x=-k*.75;vo[1].position.x=k*.75;vo.forEach(v=>v.scale.x=1-k*.98)});vo.forEach(v=>v.visible=false);G.say('Au-dessus du cadran, un volet s’est ouvert sur une lune.',3.5)}},
      {id:'lune',h:['Il faut la lune de « la nuit où nous étions trois ».','Le dos de la photographie donne la date. L’almanach est au mur, à droite.','Le 14 novembre : premier croissant. Tournez l’anneau de la lune.'],async done(){lk.force(1);li=1;lune();A.s('resolu');await wait(.8);cy.visible=mn.visible=true;go('tiroir');A.s('glisse');await tween(1.1,k=>dr.position.z=1.78+k*1.9)}},
      {id:'cyl',h:['Un tiroir s’est ouvert dans le socle.','Prenez le cylindre de cire.'],done(){cy.visible=false;A.s('prend');G.give('cylindre');fin()}},
      {id:'man',h:['Un tiroir s’est ouvert dans le socle.','Prenez la manivelle.'],done(){mn.visible=false;A.s('prend');G.give('manivelle');fin()}}
    ],
    tick(dt,t){const r=1-E.M;if(did('roues')||amp){th-=dt*.9*amp*r;spin();pt+=dt*r;pen.rotation.z=Math.sin(pt*3.1)*.085*amp;const q=Math.floor(pt*3.1/Math.PI);if(q!==lq){lq=q;if(r>.5)A.s('tic')}}du.userData.v(t)}};

  async function fin(){if(E.instant||!did('cyl')||!did('man'))return;E.busy++;await wait(1);if(E.mt)G.minute(false);go('main');await wait(1.6);A.s('boum');amp=0;G.say('L’horloge s’arrête. À l’étage, quelqu’un remonte une mécanique.',4.5);await tween(3,k=>E.lights.forEach(L=>L.b=1-k*.88));await wait(1);E.busy--;G.next()}
}
