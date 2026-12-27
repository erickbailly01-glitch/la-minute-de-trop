import {T,E,act,tween,wait,rotTo,movTo,light,only,never,go,wrap,TAU,back,out} from './engine.js';
import * as K from './kit.js';
const {M,at,grp,box,cyl,cylX,cylZ,ball,tor,lathe,extr,pln,disc,no,IT}=K;
// molette à crans
export function crans(o,ax,n,i0,set,sgn=1){let r=o.rotation[ax]=sgn*i0/n*TAU,i=i0;const st=TAU/n,idx=()=>((Math.round(sgn*r/st)%n)+n)%n;
  const put=()=>{const j=idx();if(j!==i){i=j;set(i)}};const snap=()=>{const a=r,b=Math.round(r/st)*st;tween(.15,k=>o.rotation[ax]=r=a+(b-a)*k)};
  const v=new T.Vector3();v[ax]=1;return{ax:v,c:null,turn(d){r+=d;o.rotation[ax]=r;const j=idx();if(j!==i){i=j;set(i)}},end:snap,tap(){const a=r,b=Math.round(r/st)*st+sgn*st;r=b;put();r=a;tween(.2,k=>o.rotation[ax]=r=a+(b-a)*k)},get:()=>i,force(j){r=sgn*j*st;i=j;o.rotation[ax]=r}}}
export const trace=(G,id,o)=>{if(G.trace(id))o.userData.off=1;act(o,{when:()=>E.M>.5&&!G.trace(id),tap(){G.addTrace(id);const m=o.material,c=m.color.r;tween(1.4,k=>m.color.setScalar(c*(1+2.5*Math.sin(k*3)))).then(()=>o.userData.off=1)}});return o};
export default function(G){
  const s=E.scene,{A,did,solve}=G;E.envN=.42;E.envM=.34;
  K.seed(101);
  K.room({w:46,h:30,d:15,y:-7.5,wm:K.wallM('damas','#1d2a26','#2b3d35',7,4.5)});
  const w=at(K.fenetre(8,13),10,8,-14.6);s.add(w);s.add(at(K.livres(15,23,6),-12.5,-7.5,-13.6));
  s.add(at(box(9,.8,2.6,M.dark),10,-3,-13.6),at(box(8,4,2,M.dark),10,-5.4,-13.6));
  // table
  const tb=grp(s);tb.add(at(lathe([[0,-.45],[7.8,-.45],[8.2,-.3],[8.25,-.12],[8.05,0],[7.2,0],[0,0]],M.wood,64),0,0,0),at(lathe([[.6,-.45],[.9,-1.2],[.5,-2],[1.2,-3.5],[.8,-5.5],[2.6,-7],[2.8,-7.4],[0,-7.4]],M.dark),0,0,0));
  const nap=at(disc(6.3,M.green),0,.012,0,-Math.PI/2);tb.add(nap,at(tor(6.3,.05,M.brass,90),0,.01,0,Math.PI/2));
  const lam=at(K.lampe(),4.5,0,-3.9);s.add(lam);
  // lettre
  const let_=K.paper(2.1,2.9,(x,W,H)=>K.scrib(x,W,H,.14,.82,10));s.add(at(let_,3.9,.05,2.7,-Math.PI/2,0,-.35));const enve=K.paper(2.5,1.6,(x,W,H)=>{x.lineWidth=3;x.globalAlpha=.4;x.beginPath();x.moveTo(0,0);x.lineTo(W/2,H*.55);x.lineTo(W,0);x.stroke();x.globalAlpha=1;x.fillStyle='#6d1016';x.beginPath();x.arc(W/2,H*.52,34,0,7);x.fill()},{bg:'#c9b78c'});s.add(at(enve,4.7,.03,1.9,-Math.PI/2,0,.3));
  const lire=()=>{A.s('papier');G.doc('lettre');solve('lettre')};act(let_,{tap:lire});act(enve,{tap:lire});
  // cadre
  const fr=at(grp(s),-5.2,1.55,-3.4,-.12,.08,0),phm=new T.MeshStandardMaterial({map:K.tex(K.photo(0)),roughness:.4});
  fr.add(at(pln(2.9,2.2,phm),0,0,.02),at(box(3.3,2.6,.12,M.old),0,0,-.08));for(const[x,y,a,b]of[[0,1.2,3.5,.25],[0,-1.2,3.5,.25],[-1.6,0,.25,2.6],[1.6,0,.25,2.6]])fr.add(at(box(a,b,.26,M.brass,.08),x,y,.03));
  act(fr,{view:'cadre',tap(){G.say(E.M>.5?'Le troisième vous regarde.':'Deux personnes, et une place claire à côté d’elles.')}});
  fr.add(at(K.glowSign(1.15,'oeil',1),0,.38,.2));
  // coffret
  const bx=grp(s);const fy=1.5;
  for(const x of[-2,2])for(const z of[-1.3,1.3])bx.add(at(ball(.21,M.brass),x,.2,z));
  bx.add(at(box(4.75,.26,3.35,M.dark),0,.45,0),at(box(4.4,1.05,3,M.red,.03),0,1.05,0));
  bx.add(at(box(4.4,.95,.2,M.red,.03),0,2.03,1.4),at(box(4.4,.95,.2,M.red,.03),0,2.03,-1.4),at(box(.2,.95,3,M.red,.03),-2.1,2.03,0),at(box(.2,.95,3,M.red,.03),2.1,2.03,0),at(pln(4,2.6,M.velvet),0,1.59,0,-Math.PI/2));
  for(const x of[-2.2,2.2])for(const z of[-1.5,1.5]){bx.add(at(box(.24,1.95,.24,M.brass,.05),x,1.52,z));for(const y of[.75,2.3])bx.add(at(ball(.07,M.old,10),x*1.03,y,z*1.075))}
  bx.add(at(K.engr(2.7,.42,(x,W,H)=>{x.lineWidth=4;x.strokeRect(12,12,W-24,H-24);x.font='33px Fell';x.fillText('CE QUI EST CACHÉ L’EST DANS LE TEMPS',W/2,H/2+2,W*.88)}),0,2.05,1.508));
  // panneau de gauche
  bx.add(at(box(.05,.95,2.3,M.old,.02),-2.21,1.75,0));const nic=at(pln(.8,.62,new T.MeshStandardMaterial({color:0x050404,roughness:1})),-2.24,1.75,.45,0,-Math.PI/2);bx.add(nic);
  for(const y of[1.3,2.2])bx.add(at(box(.14,.08,2.3,M.brass,.03),-2.27,y,0));
  const pan=at(grp(bx),-2.3,1.75,.45);pan.add(box(.07,.8,1.05,M.brass,.03),at(cylX(.17,.1,M.old),-.05,0,0));{const q=K.engr(.9,.66,(x,W,H)=>{x.lineWidth=7;for(let i=0;i<9;i++){x.beginPath();x.ellipse(W/2,H/2,W*.42,H*.4*Math.abs(Math.cos(i*.35)),0,0,7);x.stroke()}});pan.add(at(q,-.04,0,0,0,-Math.PI/2))}
  let pz=0;const setP=v=>{pz=Math.min(1.02,Math.max(0,v));pan.position.z=.45-pz};
  act(pan,{view:'gauche',when:()=>!did('panneau'),slide:{ax:new T.Vector3(0,0,-1),start(){A.s('glisse')},move(d){setP(pz+d)},end(){if(pz>.55)solve('panneau');else tween(.3,k=>setP(pz*(1-k)))}},tap(){solve('panneau')}});
  const kg=at(IT.cle(),-2.34,1.7,.45,0,0,0);kg.scale.setScalar(.62);kg.rotation.set(0,Math.PI/2,Math.PI/2*0);kg.position.y=1.62;kg.visible=false;bx.add(kg);act(kg,{view:'gauche',tap(){solve('cle')}});act(nic,{view:'gauche',when:()=>did('panneau')&&!did('cle'),tap(){solve('cle')}});
  // tiroir et rosace
  const dk=new T.MeshBasicMaterial({color:0x030202});bx.add(at(pln(3.3,.86,dk),0,1.06,1.503));
  const dr=at(grp(bx),0,1.06,1.5);dr.add(at(box(3.4,.92,.14,M.wood,.04),0,0,.07),at(box(3.1,.06,2.4,M.pale,.01),0,-.36,-1.2),at(box(.08,.6,2.4,M.pale,.01),-1.5,-.1,-1.2),at(box(.08,.6,2.4,M.pale,.01),1.5,-.1,-1.2),at(pln(2.9,2.3,M.velvet),0,-.32,-1.2,-Math.PI/2));
  dr.add(at(cylZ(.52,.05,M.old,40),0,0,.15));const kh=grp(dr);const KA=215*Math.PI/180;at(kh,Math.cos(KA)*.27,Math.sin(KA)*.27,.178);kh.add(disc(.05,dk),at(pln(.045,.12,dk),0,-.06,0));
  const ros=at(grp(dr),0,0,.21);ros.add(extr(K.ringShape(.46,[[0,.27,.105]]),.05,M.brass));for(let i=0;i<12;i++)if(i!==3){const a=i/12*TAU;ros.add(at(ball(.055,M.brass,10),Math.cos(a)*.36,Math.sin(a)*.36,.03))}ros.add(at(ball(.13,M.brass,16),0,0,.04),at(tor(.105,.018,M.steel,24),0,.27,.035));
  let rr=0;const rOk=()=>Math.abs(wrap(rr-(KA-Math.PI/2)))<.24;act(ros,{view:'devant',when:()=>!did('rosace'),dial:{ax:new T.Vector3(0,0,1),turn(d){rr+=d;ros.rotation.z=rr;if((rr*8|0)!==ros.k){ros.k=rr*8|0;A.s('tic')}},end(){if(rOk())solve('rosace')}},tap(){const a=rr;tween(.25,k=>ros.rotation.z=rr=a+k*Math.PI/12).then(()=>{A.s('tic');if(rOk())solve('rosace')})}});
  act(dr,{view:'devant',when:()=>!did('serrure'),use:{cle(){if(did('rosace'))solve('serrure');else G.say('La rosace cache quelque chose, mais quoi ?')}},tap(){G.say(did('rosace')?'Une serrure minuscule.':'Le tiroir est fermé. La rosace, elle, tourne.')}});
  for(const x of[-1.15,1.15])dr.add(at(ball(.12,M.brass,14),x,0,.2));
  const mo=at(IT.montre(),-.55,-.2,-.62,-Math.PI/2,0,.4);mo.visible=false;dr.add(mo);act(mo,{view:'tiroir',tap(){solve('montre')}});
  const ca=K.paper(1.1,1.5,(x,W,H)=>K.scrib(x,W,H,.12,.85,9));at(ca,.75,-.27,-.9,-Math.PI/2,0,-.15);ca.visible=false;dr.add(ca);act(ca,{view:'tiroir',tap(){A.s('papier');G.doc('carnet')}});
  // face droite
  bx.add(at(box(.05,1.3,2.2,M.old,.02),2.21,1.6,0));{const q=at(K.engr(2,1.1,(x,W,H)=>{x.lineWidth=5;x.strokeRect(16,16,W-32,H-32);for(let i=0;i<7;i++){x.beginPath();x.arc(W/2,H/2,20+i*17,0,7);x.stroke()}}),2.245,1.6,0,0,Math.PI/2);bx.add(q);act(q,{view:'droite',tap(){G.say(E.M>.5?'Ce signe n’y était pas.':'Des cercles gravés, comme une onde.')}})}
  bx.add(at(K.glowSign(.95,'sablier',3),2.3,1.6,0,0,Math.PI/2));
  lam.add(at(K.glowSign(.85,'porte',2),0,1.15,.75));act(lam,{view:'lampe',tap(){G.say(E.M>.5?'La flamme ne bouge plus.':'L’huile est tiède. Quelqu’un l’a allumée il y a peu.')}});
  // couvercle et trois disques
  const lid=at(grp(bx),0,2.52,-1.5);lid.add(at(box(4.6,.3,3.2,M.red,.05),0,.15,1.5),at(box(4.72,.1,3.3,M.dark,.03),0,.03,1.5));
  lid.add(at(box(4,.05,1.75,M.old,.02),0,.31,1.5));lid.add(trace(G,'t2',at(K.glowTxt(3.4,.8,'On y est vu'),0,-.06,1.5,Math.PI/2,0,0)));
  const val=[0,2,7],sol=[1,5,4],dl=[];
  for(let i=0;i<3;i++){const o=at(grp(lid),(i-1)*1.32,.34,1.36);o.add(at(cyl(.56,.6,.12,M.brass,44),0,.06,0));
    const f=K.engr(1.08,1.08,(x,W)=>{x.translate(W/2,W/2);x.lineWidth=5;x.beginPath();x.arc(0,0,W*.2,0,7);x.stroke();for(let k=0;k<8;k++){x.save();x.rotate(-k*TAU/8);x.translate(0,W*.345);K.sign(x,K.SG[k],W*.088);x.restore()}});f.geometry=new T.CircleGeometry(.54,44);o.add(at(f,0,.124,0,-Math.PI/2),at(ball(.09,M.brass,14),0,.15,0));
    const c=crans(o,'y',8,val[i],v=>{val[i]=v;A.s('tic')},-1);dl.push(c);
    act(o,{view:'dessus',when:()=>!did('sceau'),dial:{...c,end(){c.end();chk()}},tap(){c.tap();chk()}});
    lid.add(at(K.engr(.5,.24,(x,W,H)=>{x.font='190px Fell';x.fillText(['I','II','III'][i],W/2,H/2+12)}),(i-1)*1.32,.345,2.22,-Math.PI/2),at(extr((()=>{const q=new T.Shape();q.moveTo(-.09,0);q.lineTo(.09,0);q.lineTo(0,.14);return q})(),.04,M.steel,.005),(i-1)*1.32,.37,2.09,-Math.PI/2));}
  const chk=()=>{if(val.every((v,i)=>v===sol[i]))setTimeout(()=>solve('sceau'),E.instant?0:260)};
  act(bx,{view:'coffret',tap(){}});act(lid,{view:['dessus'],when:()=>!did('sceau'),tap(){G.say('Trois disques gravés. Un signe doit faire face à chaque pointe.')}});
  // intérieur
  const ins=grp(bx);ins.visible=false;const bal=at(IT.balancier(),.95,1.72,.15,-Math.PI/2,0,.25);ins.add(bal);act(bal,{view:'dedans',tap(){if(!did('photo')){G.say('Il y a aussi une photographie.')}solve('balancier')}});
  const ph=K.paper(1.5,1.12,(x,W,H)=>{x.font='54px Aurore';x.fillText('14 novembre 1931',W*.12,H*.36);x.fillText('La nuit où nous',W*.12,H*.56);x.fillText('étions trois',W*.12,H*.7)});ins.add(at(ph,-1.05,1.62,.25,-Math.PI/2,0,.12));act(ph,{view:'dedans',tap(){A.s('papier');G.doc('photo');solve('photo')}});
  const bar=at(cylX(.2,3.2,M.brass,24),0,1.85,-.95);for(let i=0;i<70;i++){const a=K.rnd()*TAU;bar.add(at(box(.02,.05,.02,M.steel,0),(K.rnd()-.5)*3,Math.cos(a)*.21,Math.sin(a)*.21))}ins.add(bar,at(box(3.4,.05,.3,M.steel,.01),0,1.72,-.66));
  s.add(trace(G,'t1',at(K.glowTxt(8,2.6,'Trois couverts'),-1,8.2,-14.7)));
  // lumière
  const kl=K.spot(-7,15,11,0,.5,0,.5);light(kl,[0xffd3a2,860],[0x7fe0dc,620]);light(K.pt(4.5,2.8,-3.9),[0xff9a45,75],[0x4fd0c8,14],.22);light(K.pt(9,8,-10),[0x7fa8d8,120],[0x6fe6e0,150]);light(K.hemi(),[0x8a7a66,.32],[0x3f7f82,.4]);light(K.pt(-6,4,5),[0xffb070,14],[0x57c8c4,10]);
  const du=K.poussiere(90,20,12,16);s.add(at(du,0,0,0));
  const fig=[[4,-7.5,-12.5,0,17],[-3.4,-7.5,-12,0,17],[1,-7.5,-10,0,17]];
  return{fig,sc:1,o:{let_,pan,kg,ros,dr,mo,fr,lam,bx,lid,bal,ph,dk:dl.map((_,i)=>lid.children.filter(c=>c.userData.act?.dial)[i])},
    views:{main:{at:[0,1.5,0],az:12,el:22,size:[12.5,7.6],azR:52,elR:[-14,34]},
      coffret:{at:[0,1.4,0],az:16,el:24,size:[6.4,4.6],azR:100,elR:[-16,40]},
      devant:{at:[0,1.3,1.5],el:7,size:[4,2.7],up:'coffret'},gauche:{at:[-2.2,1.7,0],az:-82,el:8,size:[3.2,2.4],up:'coffret'},droite:{at:[2.2,1.6,0],az:86,el:6,size:[3,2.3],up:'coffret'},
      dessus:{at:[0,2.8,0],el:66,size:[4.6,2.8],up:'coffret',elR:[-14,12]},tiroir:{at:[0,.95,2.7],el:56,size:[3.5,2.4],up:'coffret'},dedans:{at:[0,1.8,.1],el:60,size:[4.5,3],up:'coffret'},
      cadre:{at:[-5.2,1.55,-3.4],az:3,el:8,size:[3.7,3]},lampe:{at:[4.5,2,-3.9],az:0,el:6,size:[2.6,4.3]}},
    steps:[
      {id:'lettre',h:['Une lettre attend sur la table, à droite du coffret.','Touchez l’enveloppe pour la lire.'],done(){}},
      {id:'panneau',h:['Le coffret a plus de quatre faces à montrer. Tournez autour.','Sur le côté gauche, une plaque de laiton est montée sur des rails.','Faites glisser la plaque du côté gauche vers l’arrière.'],async done(){A.s('glisse');await tween(.5,(k=>{const a=pz;return q=>setP(a+(1.02-a)*q)})());kg.visible=true;A.s('clic')}},
      {id:'cle',h:['Quelque chose brille dans la niche, sur le côté gauche.','Touchez la petite clé pour la prendre.'],done(){kg.visible=false;A.s('prend');G.give('cle')}},
      {id:'rosace',h:['La face avant porte une rosace qui tourne.','La rosace est percée d’un trou. Il doit y avoir quelque chose dessous.','Tournez la rosace jusqu’à amener son trou en bas à gauche.'],async done(){const a=rr,b=a+wrap(KA-Math.PI/2-a);await tween(.25,k=>ros.rotation.z=rr=a+(b-a)*k);A.s('verrou')}},
      {id:'serrure',h:['Le trou de la rosace découvre une serrure.','Touchez la petite clé en bas de l’écran, puis la rosace.'],async done(){G.take('cle');const k=IT.cle();k.scale.setScalar(.6);at(k,kh.position.x,kh.position.y,.7,Math.PI/2,0,0);dr.add(k);await movTo(k,[kh.position.x,kh.position.y,.34],.5);A.s('clic');await rotTo(k,'y',-1.57,.5);A.s('verrou');mo.visible=ca.visible=true;go('tiroir');A.s('glisse');await tween(1,q=>dr.position.z=1.5+q*1.75);k.visible=false}},
      {id:'montre',h:['Le tiroir est ouvert. Regardez dedans.','Prenez la montre.'],async done(){A.s('prend');mo.visible=false;G.watch();if(!E.instant){G.doc('carnet',()=>G.say('Touchez la montre, en bas à droite, pour entrer dans la minute.',6));}}},
      {id:'minute',h:['Le carnet d’Anselme dit de presser la montre.','Touchez la montre, en bas à droite de l’écran.'],done(){phm.map=K.tex(K.photo(1));phm.needsUpdate=true}},
      {id:'sceau',h:['Sur le couvercle, trois disques numérotés attendent chacun un signe.','Dans la minute, trois signes apparaissent dans la pièce. Les points donnent leur ordre.','Cherchez sur la photographie, sur la lampe et sur la face droite du coffret.','Œil en I, porte en II, sablier en III. Le signe choisi doit faire face à la pointe.'],async done(){dl.forEach((d,i)=>d.force(sol[i]));A.s('resolu');await wait(.7);A.s('verrou');ins.visible=true;go('dedans');A.s('porte');await rotTo(lid,'x',-1.75,1.6);phm.map=K.tex(K.photo(2));phm.needsUpdate=true;if(!E.instant)A.theme()}},
      {id:'photo',opt:1,h:[],done(){}},
      {id:'balancier',h:['Le coffret est ouvert. Il contient une pièce d’horlogerie.','Prenez le balancier de laiton.'],async done(){A.s('prend');bal.visible=false;G.give('balancier');if(E.instant)return;if(!did('photo')){A.s('papier');G.doc('photo',()=>fin());solve('photo')}else await fin()}}
    ],
    tick(dt,t){lam.userData.f.scale.y=2.2+(1-E.M)*Math.sin(t*13)*.18;du.userData.v(t);bar.rotation.x+=dt*(did('sceau')?.5*(1-E.M):0)}};
  async function fin(){E.busy++;await wait(.6);if(E.mt)G.minute(false);await wait(.5);for(const L of E.lights)L.b=1;A.s('carillon');G.say('Dans le hall, une horloge sonne trois coups. Il n’y a pas d’horloge en marche dans cette maison.',5);await tween(3,k=>E.lights.forEach(L=>L.b=1-k*.85));await wait(1.6);E.busy--;G.next()}
}
