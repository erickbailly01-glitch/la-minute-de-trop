// Matières et pièces : tout est fabriqué ici, aucune image importée
import {T,E,clamp,lerp,TAU,act,only} from './engine.js';
let sd=7;export const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},seed=s=>{sd=s};
export const can=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h||w;f&&f(c.getContext('2d'),w,h||w);return c};
export const tex=(c,o={})=>{const t=new T.CanvasTexture(c);t.colorSpace=o.lin?T.NoColorSpace:T.SRGBColorSpace;t.anisotropy=4;if(o.rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...o.rep)}return t};
const grid=(n)=>{const g=new Float32Array(n*n);for(let i=0;i<g.length;i++)g[i]=rnd();return(x,y)=>{x=((x%n)+n)%n;y=((y%n)+n)%n;const a=x|0,b=y|0,c=(a+1)%n,d=(b+1)%n;let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);return lerp(lerp(g[b*n+a],g[b*n+c],u),lerp(g[d*n+a],g[d*n+c],u),v)}};
const fbm=(o=4)=>{const g=[];for(let i=0;i<o;i++)g.push(grid(4<<i));return(x,y)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*g[i](x*(4<<i),y*(4<<i));a*=.5}return s}};
const pix=(n,f)=>can(n,n,(x)=>{const d=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const c=f(i/n,j/n),o=(j*n+i)*4;d.data[o]=c[0];d.data[o+1]=c[1];d.data[o+2]=c[2];d.data[o+3]=255}x.putImageData(d,0,0)});
const mix=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
export const M={};
export function mats(){
  const wood=(a,b,s)=>{seed(s);const f=fbm(5),g=fbm(5),h=grid(64);let bump=[];const n=256;
    const c=pix(n,(u,v)=>{const w=f(u,v*.25);let r=Math.sin((u*5+w*2.6)*TAU)*.5+.5;r=Math.pow(r,1.6);const p=h(u*64,v*4),q=g(u*3%1,v*.3),k=clamp(r*.55+p*.28+q*.35-.1,0,1);const z=p<.16?.62:1;bump.push(k*z);return mix(a,b,k).map(x=>x*z)});
    let i=0;const bm=pix(n,()=>{const x=bump[i++]*255;return[x,x,x]});return[tex(c,{rep:[1,1]}),tex(bm,{rep:[1,1],lin:1})]};
  const W=(a,b,s,o)=>{const[t,m]=wood(a,b,s);t.keep=1;t.wrapT=m.wrapT=T.MirroredRepeatWrapping;return new T.MeshStandardMaterial({map:t,bumpMap:m,bumpScale:.6,roughness:.48,metalness:0,...o})};
  M.wood=W([42,26,17],[98,64,40],11);M.dark=W([20,12,9],[56,33,21],23,{roughness:.4});M.red=W([44,19,13],[104,54,34],37,{roughness:.34});M.pale=W([110,78,46],[172,130,84],51,{roughness:.6});M.floor=W([30,19,13],[78,50,31],71,{roughness:.5});
  seed(5);const f=fbm(5),g=grid(128);
  const blot=pix(256,(u,v)=>{const k=clamp((f(u,v)-.3)*2.2,0,1),s=g(u*128,v*8)*.05,x=(.42+.42*k+s)*255;return[x,x,x]}),pat=pix(256,(u,v)=>{const k=clamp((f(v,u)-.36)*2.6,0,1);return mix([196,178,150],[255,250,238],k)});
  const rt=tex(blot,{rep:[1,1],lin:1}),pt=tex(pat,{rep:[1,1]});pt.keep=1;
  const met=(c,r,o)=>new T.MeshStandardMaterial({color:c,metalness:1,roughness:r,roughnessMap:rt,map:pt,envMapIntensity:1.5,...o});
  M.brass=met(0xd2a052,.42);M.old=met(0x8a6532,.62);M.iron=met(0x55565c,.62);M.steel=met(0xb9bcc4,.4);M.copper=met(0xb8663a,.45);
  const S=(c,r,o)=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
  seed(9);const cl=fbm(5),cw=pix(128,(u,v)=>{const x=150+105*cl(u,v)+((u*128|0)+(v*128|0))%2*18;return[x,x,x]}),ct=tex(cw,{rep:[1,1]});ct.keep=1;
  const cloth=c=>S(c,.95,{map:ct,bumpMap:ct,bumpScale:.5});
  M.velvet=cloth(0x5a1420);M.green=cloth(0x1d3a2c);M.linen=cloth(0xb7ab92);M.night=cloth(0x1c2438);M.leather=S(0x3a1c12,.5,{bumpMap:ct,bumpScale:.8});
  M.ivory=S(0xd9caa4,.42);M.black=S(0x0b0a0a,.35);M.wax=S(0x2b1a10,.35);M.cream=S(0x857c66,.8);M.plaster=S(0x6d6458,.95,{map:ct});M.stone=S(0x57534e,.95,{map:ct});
  M.glass=new T.MeshStandardMaterial({color:0xaec6c8,roughness:.06,metalness:0,transparent:true,opacity:.13,envMapIntensity:3,depthWrite:false});
  for(const k in M)M[k].keep=1;
}
const boxUV=(g,s=.17)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2);g.computeBoundingBox();const z=g.boundingBox.getSize(new T.Vector3()).toArray(),o=[rnd(),rnd()];
  for(let i=0;i<p.count;i+=3){const N=[0,1,2].map(k=>Math.abs(n.getComponent(i,k)+n.getComponent(i+1,k)+n.getComponent(i+2,k))),a=N.indexOf(Math.max(...N));let[b,c]=[0,1,2].filter(k=>k!==a);if(z[b]>z[c])[b,c]=[c,b];
    for(let j=i;j<i+3;j++){uv[j*2]=p.getComponent(j,b)*s*1.6+o[0];uv[j*2+1]=p.getComponent(j,c)*s+o[1]}}
  g.setAttribute('uv',new T.BufferAttribute(uv,2));return g};
const done=(g,m,sh=1)=>{const x=new T.Mesh(g,m);x.castShadow=!!sh&&!m.transparent;x.receiveShadow=true;return x};
export const at=(o,x=0,y=0,z=0,rx,ry,rz)=>{o.position.set(x,y,z);if(rx!==undefined)o.rotation.set(rx,ry||0,rz||0);return o};
export const grp=(p,...k)=>{const g=new T.Group();if(p)p.add(g);k.length&&g.add(...k);return g};
export const box=(w,h,d,m,r=.04)=>done(boxUV(r>0?new T.RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.01,h/2.01,d/2.01)):new T.BoxGeometry(w,h,d)),m);
export const cyl=(a,b,h,m,s=28)=>done(new T.CylinderGeometry(a,b,h,s),m);
export const cylZ=(r,h,m,s=28,r2=r)=>{const g=new T.CylinderGeometry(r,r2,h,s);g.rotateX(Math.PI/2);return done(g,m)};
export const cylX=(r,h,m,s=20)=>{const g=new T.CylinderGeometry(r,r,h,s);g.rotateZ(Math.PI/2);return done(g,m)};
export const ball=(r,m,s=20)=>done(new T.SphereGeometry(r,s,s*.7|0),m);
export const tor=(r,t,m,s=36,arc=TAU)=>done(new T.TorusGeometry(r,t,10,s,arc),m);
export const lathe=(p,m,s=36)=>done(new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),s),m);
export const extr=(sh,d,m,b=.015)=>{const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:20});g.translate(0,0,-d/2);return done(boxUV(g,.17),m)};
export const pln=(w,h,m,sh=0)=>{const x=done(new T.PlaneGeometry(w,h),m,sh);return x};
export const disc=(r,m)=>done(new T.CircleGeometry(r,40),m,0);
export const no=o=>{o.userData.no=1;return o};
export const paperM=(c,o={})=>new T.MeshStandardMaterial({map:tex(c),color:0xb0a898,roughness:.95,envMapIntensity:.6,...o});
export const holeShape=(w,h,holes)=>{const s=new T.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2);s.lineTo(-w/2,h/2);for(const[x,y,r]of holes){const p=new T.Path();p.absarc(x,y,r,0,TAU,true);s.holes.push(p)}return s};
export const ringShape=(r,holes)=>{const s=new T.Shape();s.absarc(0,0,r,0,TAU,false);for(const[x,y,q]of holes){const p=new T.Path();p.absarc(x,y,q,0,TAU,true);s.holes.push(p)}return s};
export function gear(r,n,t,m){const s=new T.Shape(),a=r+.05,b=r-.055;for(let i=0;i<n;i++){const q=i/n*TAU,w=TAU/n,p=(R,k)=>[Math.cos(q+k*w)*R,Math.sin(q+k*w)*R];if(!i)s.moveTo(...p(b,-.3));else s.lineTo(...p(b,-.3));s.lineTo(...p(a,-.14));s.lineTo(...p(a,.14));s.lineTo(...p(b,.3))}
  const hole=(x,y,R)=>{const h=new T.Path();h.absarc(x,y,R,0,TAU,true);s.holes.push(h)};hole(0,0,.075);const k=r>.5?5:r>.42?4:3,R=r*.5;for(let i=0;i<k;i++)hole(Math.cos(i/k*TAU)*R,Math.sin(i/k*TAU)*R,r*.5*Math.sin(Math.PI/k)*.66);return extr(s,t,m,.012)}
export const screw=(r=.07)=>{const g=grp(null,cylZ(r,.05,M.old,14),at(box(r*1.5,.018,.02,M.black,0),0,0,.025));g.children[1].rotation.z=rnd()*3;return g};

/* ---------- signes ---------- */
export const SG=['lune','oeil','cle','vague','sablier','porte','etoile','arbre'];
export function sign(x,n,s){x.save();x.scale(s,s);x.lineWidth=.15;x.lineCap=x.lineJoin='round';const L=(...p)=>{x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()},C=(a,b,r,f)=>{x.beginPath();x.arc(a,b,r,0,TAU);f?x.fill():x.stroke()};
  if(n==='lune'){x.beginPath();x.arc(0,0,.8,.7,TAU-.7);x.arc(.42,0,.55,TAU-1.15,1.15,true);x.closePath();x.stroke()}
  if(n==='oeil'){x.beginPath();x.moveTo(-.95,0);x.quadraticCurveTo(0,-.95,.95,0);x.quadraticCurveTo(0,.95,-.95,0);x.stroke();C(0,0,.24,1)}
  if(n==='cle'){C(0,-.5,.36);L(0,-.12,0,.9);L(0,.5,.36,.5);L(0,.86,.36,.86)}
  if(n==='vague')for(const y of[-.5,0,.5]){x.beginPath();x.moveTo(-.85,y);x.bezierCurveTo(-.4,y-.5,-.3,y+.4,0,y);x.bezierCurveTo(.4,y-.5,.5,y+.4,.85,y);x.stroke()}
  if(n==='sablier')L(-.6,-.85,.6,-.85,-.6,.85,.6,.85,-.6,-.85,.6,-.85);
  if(n==='porte'){x.beginPath();x.moveTo(-.55,.9);x.lineTo(-.55,-.3);x.arc(0,-.3,.55,Math.PI,0);x.lineTo(.55,.9);x.closePath();x.stroke();C(.24,.25,.09,1)}
  if(n==='etoile')for(let i=0;i<4;i++){const a=i*Math.PI/4,r=i%2?.55:.95;L(-Math.cos(a)*r,-Math.sin(a)*r,Math.cos(a)*r,Math.sin(a)*r)}
  if(n==='arbre'){L(0,.95,0,-.7);L(0,.3,-.55,-.2);L(0,.3,.55,-.2);L(0,-.1,-.4,-.6);L(0,-.1,.4,-.6);L(-.35,.95,.35,.95)}
  x.restore()}
// lueur visible seulement pendant la minute
export const glow=(w,h,f,{n=256,c='#8ff5e6',k=1.7}={})=>{const y=can(n,Math.round(n*h/w),(x,W,H)=>{x.fillStyle=x.strokeStyle=c;x.shadowColor=c;x.shadowBlur=n*.05;f(x,W,H)});
  const m=new T.MeshBasicMaterial({map:tex(y),transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});m.color.setScalar(k);const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.renderOrder=5;return only(p)};
export const glowTxt=(w,h,t,o={})=>glow(w,h,(x,W,H)=>{x.textAlign='center';x.textBaseline='middle';let s=o.s||H*.6;x.font=s+'px Aurore';const z=x.measureText(t).width;if(z>W*.88){s*=W*.88/z;x.font=s+'px Aurore'}x.fillText(t,W/2,H/2)},{n:512,...o});
export const glowSign=(s,n,dots)=>glow(s,s*1.3,(x,W,H)=>{x.save();x.translate(W/2,W*.5);sign(x,n,W*.34);x.restore();for(let i=0;i<dots;i++)x.fillRect(W/2+(i-(dots-1)/2)*W*.13-W*.02,W*1.02,W*.04,W*.2)});

/* ---------- papiers, plaques ---------- */
export const paper=(w,h,f,o={})=>{const c=can(512,Math.round(512*h/w),(x,W,H)=>{x.fillStyle=o.bg||'#d8c8a0';x.fillRect(0,0,W,H);for(let i=0;i<70;i++){x.fillStyle=`rgba(${90+rnd()*50|0},${60+rnd()*30|0},20,${rnd()*.05})`;x.beginPath();x.arc(rnd()*W,rnd()*H,rnd()*90,0,7);x.fill()}const g=x.createRadialGradient(W/2,H/2,W*.3,W/2,H/2,W*.85);g.addColorStop(0,'rgba(60,30,5,0)');g.addColorStop(1,'rgba(50,25,5,.55)');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle=x.strokeStyle='#2a1a0e';f&&f(x,W,H)});
  const p=pln(w,h,paperM(c,{side:T.DoubleSide}),1);p.userData.c=c;return p};
export const scrib=(x,W,H,y0,y1,n)=>{x.font=H*.052+'px Aurore';const w='la nuit une minute de trop il était là sans bruit nous écoutions la maison respire trois heures sept'.split(' ');for(let i=0;i<n;i++){let s='';while(x.measureText(s).width<W*(i===n-1?.4:.72))s+=w[rnd()*w.length|0]+' ';x.fillText(s,W*.1,lerp(y0,y1,i/(n-1||1))*H)}};
export const engr=(w,h,f,o={})=>{const c=can(512,Math.round(512*h/w),(x,W,H)=>{x.fillStyle=o.bg||'#e8cf98';x.fillRect(0,0,W,H);x.fillStyle=x.strokeStyle='#1c1206';x.textAlign='center';x.textBaseline='middle';f(x,W,H)});const t=tex(c);const p=pln(w,h,new T.MeshStandardMaterial({map:t,metalness:.85,roughness:.42,color:o.c||0xc9994f,envMapIntensity:1.4}));return p};

/* ---------- décor ---------- */
export function wallTex(kind,a,b){return can(512,512,(x,W)=>{x.fillStyle=a;x.fillRect(0,0,W,W);x.fillStyle=x.strokeStyle=b;
  if(kind==='damas')for(let j=-1;j<3;j++)for(let i=-1;i<3;i++){x.save();x.translate(i*256+(j%2?128:0),j*256);x.globalAlpha=.75;for(const s of[1,-1]){x.save();x.scale(s,1);x.beginPath();x.moveTo(0,20);x.bezierCurveTo(90,50,70,120,20,150);x.bezierCurveTo(110,130,110,210,0,240);x.bezierCurveTo(40,190,30,170,0,160);x.bezierCurveTo(40,120,50,70,0,20);x.fill();x.lineWidth=5;x.beginPath();x.moveTo(0,250);x.bezierCurveTo(60,240,120,200,104,160);x.stroke();x.beginPath();x.arc(100,150,11,0,7);x.fill();x.restore()}x.restore()}
  if(kind==='raie')for(let i=0;i<8;i++){x.globalAlpha=i%2?.7:.25;x.fillRect(i*64,0,i%2?30:8,W)}
  if(kind==='capiton'){for(let j=0;j<4;j++)for(let i=0;i<4;i++){const g=x.createRadialGradient(i*128+64,j*128+64,6,i*128+64,j*128+64,88);g.addColorStop(0,b);g.addColorStop(1,a);x.fillStyle=g;x.fillRect(i*128,j*128,128,128)}x.fillStyle='#000';x.globalAlpha=.5;for(let j=0;j<4;j++)for(let i=0;i<4;i++){x.beginPath();x.arc(i*128,j*128,7,0,7);x.fill()}}
  x.globalAlpha=1;for(let i=0;i<260;i++){x.fillStyle=`rgba(0,0,0,${rnd()*.09})`;const r=rnd()*70;x.fillRect(rnd()*W,rnd()*W,r*.6,r*2)}})}
export const wallM=(kind,a,b,rx,ry)=>{const c=wallTex(kind,a,b);return new T.MeshStandardMaterial({map:tex(c,{rep:[rx,ry]}),bumpMap:tex(c,{rep:[rx,ry],lin:1}),bumpScale:1,roughness:.88})};
// pièce ouverte vers nous : murs, plancher, plinthes
export function room({w,h,d,y=0,wm,z=0}){const g=grp(E.scene),b=y+h/2;
  g.add(at(pln(w,h,wm),0,b,-d+z));const l=at(pln(d*2,h,wm),-w/2,b,z,0,Math.PI/2),r=at(pln(d*2,h,wm),w/2,b,z,0,-Math.PI/2);g.add(l,r);
  const n=Math.ceil(w/2.2);for(let i=0;i<n;i++)g.add(at(box(2.16,.3,d*2+36,M.floor,.03),-w/2+(i+.5)*2.2,y-.15,z+18));
  const c=at(pln(w,d*2,M.plaster),0,y+h,z,Math.PI/2);g.add(c);
  g.add(at(box(w,1.5,.3,M.dark,.05),0,y+.75,-d+z+.1),at(box(w,.25,.4,M.dark,.05),0,y+1.6,-d+z+.15),at(box(.3,1.5,d*2,M.dark,.05),-w/2+.1,y+.75,z),at(box(.3,1.5,d*2,M.dark,.05),w/2-.1,y+.75,z),at(box(w,.7,.6,M.dark,.1),0,y+h-.35,-d+z+.3));
  g.traverse(o=>{o.castShadow=false});return g}
export function fenetre(w,h){const g=new T.Group();const c=can(256,384,(x,W,H)=>{const q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,'#0b1522');q.addColorStop(.6,'#223648');q.addColorStop(1,'#0c141c');x.fillStyle=q;x.fillRect(0,0,W,H);x.fillStyle='#070b10';x.beginPath();x.moveTo(0,H);for(let i=0;i<=16;i++)x.lineTo(i*16,H*.74-Math.abs(Math.sin(i*1.7)*36)-(i%3)*12);x.lineTo(W,H);x.fill();x.strokeStyle='rgba(190,215,235,.28)';for(let i=0;i<150;i++){const a=rnd()*W,b=rnd()*H;x.lineWidth=rnd()*1.6;x.beginPath();x.moveTo(a,b);x.lineTo(a+rnd()*3-1,b+6+rnd()*40);x.stroke()}});
  const m=new T.MeshBasicMaterial({map:tex(c)});m.color.setScalar(.9);g.add(new T.Mesh(new T.PlaneGeometry(w,h),m));
  for(const s of[-1,1])g.add(at(box(.35,h+.6,.4,M.dark),s*w/2,0,.1));for(const s of[-1,0,.0,1])g.add(at(box(w,.3,.4,M.dark),0,s*h/2+(s?0:h*.12),.1));g.add(at(box(.22,h,.3,M.dark),0,0,.1));
  for(const s of[-1,1]){const n=30,q=new T.PlaneGeometry(w*.55,h+2.4,n,1),p=q.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin((p.getX(i)/w)*42+s)*.22+.05*Math.sin(p.getX(i)*19));q.computeVertexNormals();const k=new T.Mesh(q,M.velvet.clone());k.material.side=T.DoubleSide;k.material.keep=0;k.receiveShadow=true;g.add(at(k,s*w*.68,0,.75))}
  g.add(at(cylX(.13,w*2.1,M.brass),0,h/2+1.3,.75));return g}
export function livres(w,h,rows,d=1.6){const g=new T.Group();const cols=[0x4a1a16,0x1e2f2a,0x2a2438,0x5a4020,0x3a2a1c,0x16202c];const ms=cols.map(c=>new T.MeshStandardMaterial({color:c,roughness:.65}));
  g.add(at(box(w,h,.2,M.dark),0,h/2,-d/2));for(const s of[-1,1])g.add(at(box(.3,h,d,M.dark),s*w/2,h/2,0));
  const im=ms.map(m=>{const i=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,140);i.count=0;i.receiveShadow=true;g.add(i);return i}),mt=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();
  for(let r=0;r<=rows;r++){const y=r*h/rows;g.add(at(box(w,.22,d,M.dark),0,Math.min(y+.1,h),0));if(r===rows)break;let x=-w/2+.25;while(x<w/2-.5){const a=.18+rnd()*.3,b=(h/rows)*(.6+rnd()*.25),k=im[rnd()*6|0];if(rnd()<.06){x+=.5+rnd();continue}e.set(0,0,rnd()<.08?-.16:0);q.setFromEuler(e);mt.compose(new T.Vector3(x+a/2,y+.2+b/2,.1),q,new T.Vector3(a,b,d*.7));if(k.count<140)k.setMatrixAt(k.count++,mt);x+=a+.02}}
  return g}
export function lampe(){const g=new T.Group();g.add(lathe([[0,0],[.75,0],[.78,.08],[.6,.18],[.24,.35],[.16,.7],[.3,.95],[.55,1.15],[.6,1.45],[.45,1.7],[.25,1.8],[.25,1.95],[0,1.95]],M.brass));
  const gl=lathe([[.24,0],[.42,.35],[.45,.7],[.3,1.15],[.2,1.9],[.22,2.2]],M.glass.clone());gl.material.side=T.DoubleSide;gl.material.keep=0;no(gl);g.add(at(gl,0,1.95,0));g.add(at(cyl(.27,.27,.12,M.old),0,1.98,0));
  const f=new T.Mesh(new T.SphereGeometry(.13,12,12),new T.MeshBasicMaterial({color:new T.Color(6,3,1)}));f.scale.set(.8,2.2,.8);no(f);g.add(at(f,0,2.5,0));g.userData.f=f;g.add(at(cylX(.03,.4,M.brass),.35,1.9,0),at(cylX(.1,.04,M.brass),.57,1.9,0));return g}
export function photo(v){return can(512,384,(x,W,H)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#b9a27a');g.addColorStop(1,'#6b5436');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#8a7350';x.fillRect(70,40,370,260);x.fillStyle='#4a3822';x.beginPath();x.moveTo(50,60);x.lineTo(255,-20);x.lineTo(460,60);x.fill();for(let i=0;i<4;i++)for(let j=0;j<2;j++){x.fillStyle=(v&&i===2&&j===0)?'#efe0b0':'#2e2214';x.fillRect(100+i*88,82+j*96,40,58)}
  const per=(a,s,c,w)=>{x.fillStyle=c;x.beginPath();x.arc(a,196-s*8,20*s,0,7);x.fill();x.beginPath();x.moveTo(a-14*s*w,212);x.quadraticCurveTo(a-42*s*w,230,a-38*s*w,384);x.lineTo(a+38*s*w,384);x.quadraticCurveTo(a+42*s*w,230,a+14*s*w,212);x.fill()};
  per(150,1,'#1e150c',1.15);per(262,1.05,'#2a1e12',.95);if(v>1){per(378,1.1,'#0c0805',1)}else{x.save();x.filter='blur(3px)';per(378,1.1,'#e6d6ac',1);x.restore()}
  for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd()<.5?'255,240,200':'30,15,0'},${rnd()*.14})`;x.fillRect(rnd()*W,rnd()*H,1+rnd()*2,1+rnd()*2)}x.strokeStyle='rgba(255,240,210,.35)';x.beginPath();x.moveTo(330,0);x.lineTo(300,150);x.lineTo(345,384);x.stroke()})}
// la silhouette
export function ombre(h=11){const g=new T.Group(),m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:0}},vertexShader:'varying vec3 n,v;varying float y;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;y=position.y;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float a;varying vec3 n,v;varying float y;void main(){float d=abs(dot(normalize(n),normalize(v)));float k=smoothstep(.02,.55,d)*smoothstep(0.,.22,y+.02);gl_FragColor=vec4(vec3(.004,.012,.014)+vec3(.10,.27,.27)*pow(1.-d,2.6),k*a*.97);}'});
  const b=new T.Mesh(new T.LatheGeometry([[.2,0],[.19,.2],[.15,.45],[.135,.6],[.165,.74],[.15,.8],[.06,.835],[.045,.87],[0,.875]].map(p=>new T.Vector2(p[0],p[1])),24),m);b.scale.z=.62;const hg=new T.SphereGeometry(.066,18,16);hg.scale(.88,1.16,.95);hg.translate(0,.925,0);const t=new T.Mesh(hg,m);g.add(b,t);g.scale.setScalar(h);g.visible=false;g.userData.no=1;g.userData.m=m;return g}
export function poussiere(n,w,h,d){const g=new T.BufferGeometry(),p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(rnd()-.5)*w;p[i*3+1]=rnd()*h;p[i*3+2]=(rnd()-.5)*d}g.setAttribute('position',new T.BufferAttribute(p,3));
  const c=can(32,32,x=>{const q=x.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(1,'#0000');x.fillStyle=q;x.fillRect(0,0,32,32)});const m=new T.Points(g,new T.PointsMaterial({map:tex(c),size:.09,transparent:true,opacity:.35,depthWrite:false,color:0xffdca8,blending:T.AdditiveBlending}));m.userData.no=1;m.userData.v=t=>{const s=1-E.M;m.position.y=(m.position.y+s*.0012)%1;m.rotation.y+=s*.00012};return m}
export const spot=(x,y,z,tx,ty,tz,ang=.6)=>{const l=new T.SpotLight(0xffffff,1,0,ang,.55,1.6);l.position.set(x,y,z);l.target.position.set(tx,ty,tz);E.scene.add(l.target);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.camera.near=2;l.shadow.camera.far=60;l.shadow.bias=-.001;l.shadow.normalBias=.06;l.shadow.radius=4;return l};
export const pt=(x,y,z,dec=1.7)=>{const l=new T.PointLight(0xffffff,1,0,dec);l.position.set(x,y,z);return l};
export const hemi=()=>new T.HemisphereLight(0xffffff,0x6b5a48,1);
export const applique=(s,ph)=>{};

/* ---------- objets de la besace ---------- */
export const IT={
  cle(){const g=new T.Group();g.add(at(tor(.17,.045,M.brass),0,.55,0),at(cyl(.042,.042,.62,M.brass,12),0,.1,0),at(cyl(.07,.07,.06,M.brass,12),0,.36,0),at(box(.18,.07,.05,M.brass,.01),.1,-.17,0),at(box(.13,.06,.05,M.brass,.01),.08,-.05,0));return g},
  montre(){const g=new T.Group();g.add(cylZ(.5,.16,M.brass,36),at(tor(.5,.045,M.brass),0,0,.07));const f=engr(.92,.92,(x,W)=>{x.fillStyle='#e9dfc4';x.fillRect(0,0,W,W);x.fillStyle=x.strokeStyle='#1a120a';x.translate(W/2,W/2);x.font='56px Fell';['XII','III','VI','IX'].forEach((t,i)=>x.fillText(t,Math.sin(i*Math.PI/2)*W*.37,-Math.cos(i*Math.PI/2)*W*.37));for(let i=0;i<61;i++){const a=i/61*TAU;x.fillRect(Math.sin(a)*W*.455-2,-Math.cos(a)*W*.455-2,4,4)}x.lineCap='round';x.lineWidth=16;x.beginPath();x.moveTo(0,0);x.lineTo(Math.sin(1.63)*W*.23,-Math.cos(1.63)*W*.23);x.stroke();x.lineWidth=9;x.beginPath();x.moveTo(0,0);x.lineTo(Math.sin(.733)*W*.36,-Math.cos(.733)*W*.36);x.stroke()},{c:0xffffff});f.geometry=new T.CircleGeometry(.46,36);f.material.metalness=0;g.add(at(f,0,0,.085));g.add(at(cyl(.07,.07,.14,M.brass,12),0,.6,0),at(tor(.13,.03,M.brass),0,.76,0));return g},
  balancier(){const g=new T.Group();const d=lathe([[0,.1],[.5,.09],[.62,.05],[.7,0],[.62,-.05],[0,-.08]],M.brass,40);d.rotation.x=Math.PI/2;g.add(d,at(tor(.45,.03,M.old),0,0,.1),at(box(.12,.5,.07,M.steel,.02),0,.85,0),at(tor(.09,.03,M.steel),0,1.16,0));const s=engr(.6,.6,(x,W)=>{x.fillRect(0,0,0,0);x.lineWidth=14;x.translate(W/2,W/2);sign(x,'oeil',W*.36)});s.geometry=new T.CircleGeometry(.36,30);g.add(at(s,0,0,.112));return g},
  roueP:()=>gear(.4,8,.12,M.steel),roueM:()=>gear(.55,11,.12,M.brass),roueG:()=>gear(.7,14,.12,M.copper),
  manivelle(){const g=new T.Group();g.add(cylX(.1,.5,M.iron,14),at(box(.14,1.1,.2,M.iron,.05),.26,-.45,0),at(cylX(.13,.62,M.red,16),.62,-.92,0),at(ball(.13,M.brass,14),.94,-.92,0));return g},
  cylindre:()=>rouleau(M.wax,0xcaa25a),noir:()=>rouleau(M.black,0x222222),
  figX:()=>fig(0x9b7a52,0),figI:()=>fig(0x7a2f36,1),figA:()=>fig(0x2f4658,2)};
function rouleau(m,c){const g=new T.Group(),k=m.clone();const t=can(8,256,(x)=>{for(let i=0;i<256;i++){const v=i%4<2?150+rnd()*105:60;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(0,i,8,1)}});k.bumpMap=tex(t,{rep:[1,1],lin:1});k.bumpMap.rotation=0;k.bumpScale=2;k.keep=0;const b=new T.Mesh(new T.CylinderGeometry(.42,.42,1.7,36,1),k);b.rotation.z=Math.PI/2;b.castShadow=true;g.add(b);for(const s of[-1,1])g.add(at(cylX(.44,.09,s>0?M.old:M.brass),s*.86,0,0),at(cylX(.2,.02,M.black),s*.915,0,0));return g}
function fig(c,k){const g=new T.Group(),m=new T.MeshStandardMaterial({color:c,roughness:.55});g.add(at(cyl(.24,.27,.07,M.dark),0,.035,0));const b=lathe(k===1?[[.22,0],[.2,.1],[.1,.42],[.12,.6],[.07,.68],[0,.69]]:[[.13,0],[.12,.3],[.13,.42],[.15,.58],[.07,.68],[0,.69]],m,18);g.add(at(b,0,.07,0));g.add(at(ball(.105,M.pale,16),0,.86,0));if(k===1)g.add(at(ball(.075,M.dark,12),0,.93,-.08));if(k===2)g.add(at(cyl(.09,.1,.07,M.black,14),0,.96,0));if(k)for(const s of[-1,1])g.add(at(ball(.012,M.black,6),s*.036,.87,.1));return g}
export {act};
