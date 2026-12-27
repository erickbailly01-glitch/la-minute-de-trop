import {T,E,act,tween,wait,light,go,TAU} from './engine.js';
import * as K from './kit.js';
const {M,at,grp,box,cyl,cylX,cylZ,ball,tor,lathe,extr,pln,disc,no}=K;
export default function(G){
  const s=E.scene,{A,did,solve}=G;E.envN=.42;E.envM=.34;K.seed(505);
  K.room({w:40,h:30,d:16,y:0,z:0,wm:K.wallM('damas','#241a1e','#37262b',6,4.5)});
  s.add(at(pln(26,16,M.velvet),0,.02,0,-Math.PI/2));
  // porte
  const po=at(grp(s),0,0,-15.7);po.add(at(box(6,14,.2,M.dark,.04),0,7,.05),at(box(.7,14.8,.7,M.red),-3.2,7.4,.1),at(box(.7,14.8,.7,M.red),3.2,7.4,.1),at(box(7.3,.8,.8,M.red),0,14.6,.1),at(ball(.28,M.brass,16),2.3,6.8,.4));for(const y of[3.6,10])po.add(at(box(4.4,4.8,.1,M.red,.05),0,y,.17));const pm=new T.MeshBasicMaterial({color:new T.Color(5,3.6,2)});po.add(at(pln(5.9,.2,pm),0,.12,.3));
  for(const x of[-11.5,11.5]){const p=at(grp(s),x,14,-15.6);p.add(at(box(4.4,5.6,.2,M.brass,.08),0,0,0),at(pln(3.7,4.9,K.paperM(K.can(256,340,(c,W,H)=>{const g=c.createRadialGradient(W/2,H*.4,20,W/2,H/2,H*.7);g.addColorStop(0,'#4a3826');g.addColorStop(1,'#120c08');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#0d0806';c.beginPath();c.ellipse(W/2,H,W*.36,H*.42,0,0,7);c.fill();c.fillStyle=x<0?'#a88a66':'#9c7f5e';c.beginPath();c.ellipse(W/2,H*.4,W*.13,H*.14,0,0,7);c.fill();c.fillStyle='rgba(20,12,8,.9)';c.filter='blur(6px)';c.fillRect(W*.34,H*.34,W*.32,H*.07)}))),0,0,.12));act(p,{tap(){G.say('Un portrait. On a brossé les yeux jusqu’à la toile.')}})}
  // table
  const tb=grp(s);tb.add(at(box(17,.5,7.6,M.wood,.12),0,7.25,0),at(box(17.4,.06,8,M.linen,.02),0,7.53,0));for(const z of[-4.02,4.02])tb.add(at(pln(17.4,1.7,(()=>{const m=M.linen.clone();m.side=T.DoubleSide;m.keep=0;return m})()),0,6.7,z));for(const x of[-6.5,6.5])for(const z of[-2.6,2.6])tb.add(at(lathe([[.5,0],[.3,.4],[.45,2],[.25,3],[.55,5],[.5,7]],M.dark,20),x,0,z));
  const chair=(x,z,r)=>{const g=at(grp(s),x,0,z,0,r,0);g.add(at(box(3.4,.35,3.2,M.dark,.08),0,4.3,0),at(box(3,.35,2.8,M.velvet,.15),0,4.55,.05));for(const a of[-1.45,1.45]){g.add(at(box(.34,4.3,.34,M.dark,.06),a,2.1,1.35),at(box(.34,10.6,.34,M.dark,.06),a,5.3,-1.4));g.add(at(ball(.25,M.dark,12),a,10.7,-1.4))}g.add(at(box(3,.7,.28,M.dark,.1),0,10,-1.4),at(box(3,.4,.24,M.dark,.08),0,6,-1.4));for(const a of[-.8,0,.8])g.add(at(box(.24,3.6,.16,M.dark,.04),a,7.9,-1.4));return g};
  chair(-9.6,0,Math.PI/2);chair(9.6,0,-Math.PI/2);const c3=chair(1.5,7.2,Math.PI+.42);
  const nom=(t,x,z,r)=>{const c=K.can(512,300,(g,W,H)=>{g.fillStyle='#d9c99c';g.fillRect(0,0,W,H);g.strokeStyle='#8a6a30';g.lineWidth=6;g.strokeRect(18,18,W-36,H-36);g.fillStyle='#3a2210';g.textAlign='center';let q=130;do{g.font=q+'px Aurore';q-=6}while(g.measureText(t).width>W*.8&&q>20);g.fillText(t,W/2,H*.62)});const m=pln(1.6,.94,K.paperM(c,{side:T.DoubleSide}));at(m,x,8.05,z,-.25,r,0);s.add(m);return m};
  for(const[x,z]of[[-5.8,0],[5.8,0],[0,2.3]])s.add(at(lathe([[0,.02],[.8,.02],[1.35,.16],[1.4,.2],[1.3,.2],[.8,.08],[0,.08]],M.ivory,40),x,7.56,z),at(lathe([[0,0],[.38,0],[.4,.05],[.07,.1],[.06,.9],[.4,1.2],[.46,1.8],[.42,2],[.4,1.8],[.33,1.25],[0,1.1]],M.glass,24),x*1+(x?0:1.9),7.56,z+(x?-1.8:-.5)),at(box(.1,.05,1.6,M.steel,.02),x-(x?0:1.8),7.6,z+(x?1.8:0)));
  const n3=nom(G.S.name||'Vous',0,.6,0);act(nom('Irène',-4.2,-1.2,.5),{tap(){G.say('« Irène ». La même écriture. La vôtre.')}});act(nom('Anselme',4.2,-1.2,-.5),{tap(){G.say('« Anselme ». L’encre est encore humide.')}});act(n3,{view:'carton',tap(){G.say('Votre place.')}});
  // chandelier
  const fl=[];const cg=at(grp(s),0,7.56,-1.2);cg.add(lathe([[.9,0],[.9,.1],[.3,.3],[.14,1],[.22,1.6],[.12,2.6],[0,2.7]],M.brass),at(cylX(.07,3.4,M.brass),0,2.2,0));for(const x of[-1.65,0,1.65]){const y=x?2.25:2.7;cg.add(at(cyl(.26,.12,.2,M.brass,16),x,y,0),at(cyl(.14,.15,1.5,M.ivory,14),x,y+.8,0));const f=new T.Mesh(new T.SphereGeometry(.12,10,10),new T.MeshBasicMaterial({color:new T.Color(7,3.6,1.2)}));no(f);at(f,x,y+1.85,0);f.scale.y=2.4;cg.add(f);fl.push(f)}
  // convives
  const os=[[-8.9,Math.PI/2],[8.9,-Math.PI/2]].map(([x,r])=>{const o=K.ombre(13.5);at(o,x,1,0,0,r,0);o.visible=false;s.add(o);return o});
  const no2=()=>{if(!did('vu')){A.s('bois');G.say('Il manque quelque chose. Ou quelqu’un. Regardez mieux.');return 1}};
  act(c3,{view:'chaise',tap(){if(no2())return;G.choix('rester')}});act(po,{view:'porte',tap(){if(no2())return;G.choix('partir')}});
  const kl=K.spot(-5,24,16,0,6,0,.6);light(kl,[0xffcc98,1150],[0x7fe0dc,800]);light(K.pt(0,12,-1),[0xffa65c,120],[0x4fd0c8,40],.22);light(K.hemi(),[0x8a6a5a,.26],[0x3f7f82,.42]);light(K.pt(0,1.2,-13),[0xffc890,22],[0xbff6ee,34]);light(K.pt(0,14,-10),[0x8a5a50,60],[0x6fe6e0,190]);
  const du=K.poussiere(110,26,20,20);s.add(du);
  return{o:{c3,po},fig:[],sc:5,
    views:{main:{at:[0,7.6,-1],az:0,el:14,size:[25,17],azR:26,elR:[-9,24]},chaise:{at:[1.3,6,6.5],az:16,el:18,size:[9,11]},porte:{at:[0,7.2,-15.5],el:2,size:[11,16]},carton:{at:[0,7.9,1],el:20,size:[4.6,3.2]}},
    steps:[{id:'vu',h:['La table est mise pour trois. Deux chaises sont vides, vraiment ?','Entrez dans la minute.'],done(){}},{id:'fin',h:['Ils vous attendent.','Touchez la troisième chaise, ou la porte. Il n’y a pas de mauvaise réponse.'],done(){}}],
    minuteOn(){if(!did('vu')){solve('vu');setTimeout(()=>{A.voice('vous voila',{v:.7,slow:1.4});G.say('Ils sont là. Ils l’ont toujours été.',4)},900)}},
    tick(dt,t){du.userData.v(t);fl.forEach((f,i)=>f.scale.y=2.4+(1-E.M)*Math.sin(t*12+i*2)*.3);os.forEach(o=>{o.visible=E.M>.03;o.userData.m.uniforms.a.value=E.M})}};
}
