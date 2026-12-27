// Moteur : rendu, caméra, doigts, animations, « minute de trop »
import * as T from '../lib/three.min.js';
export {T};
export const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2;
export const wrap=a=>{a=(a+Math.PI)%TAU;return(a<0?a+TAU:a)-Math.PI};
export const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=k=>1-Math.pow(1-k,3),lin=k=>k;
export const back=k=>1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);

export const E={M:0,mt:0,busy:0,instant:false,dirty:9,t:0,lights:[],mo:[],no:[],ch:null,view:null,sel:null,paused:false,
  hooks:{tap(){},view(){},miss(){},wrong(){}}};
let R,scene,cam,rt,q1,q2,qs,qc,fin,bri,blu,W=1,H=1,pr=1,cv,ray=new T.Raycaster();
const FOV=42;

/* ---------- animations ---------- */
const tw=new Set();
export function tween(d,f,e=ease){
  if(E.instant||d<=0){f(1);return Promise.resolve()}
  return new Promise(r=>tw.add({t:0,d,f,e,r}));
}
export const wait=s=>tween(s,()=>{},lin);
const runTw=dt=>{for(const a of tw){a.t+=dt;const k=Math.min(1,a.t/a.d);a.f(a.e(k),k);E.dirty=2;if(k>=1){tw.delete(a);a.r()}}};
export const rotTo=(o,ax,to,d=.6,e)=>{const a=o.rotation[ax];return tween(d,k=>o.rotation[ax]=lerp(a,to,k),e)};
export const movTo=(o,p,d=.6,e)=>{const a=o.position.clone(),b=new T.Vector3(...p);return tween(d,k=>o.position.lerpVectors(a,b,k),e)};

/* ---------- rendu ---------- */
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
export function init(canvas){
  cv=canvas;R=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false});
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=T.NoToneMapping;
  cam=new T.PerspectiveCamera(FOV,1,.1,140);
  qs=new T.Scene();qc=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const mat=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});
  bri=mat('uniform sampler2D t;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb;if(!(dot(c,c)<1e8))c=vec3(0.);c=min(c,vec3(6.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.75,1.7,l),1.);}',{t:{value:null}});
  blu=mat('uniform sampler2D t;uniform vec2 d;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.38).rgb+texture2D(t,u-d*1.38).rgb)*.316;c+=(texture2D(t,u+d*3.23).rgb+texture2D(t,u-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T.Vector2()}});
  fin=mat(`uniform sampler2D t,b;uniform float M,z,F,fl,ex;uniform vec2 r;varying vec2 u;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 c=u-.5;float q=dot(c,c);
   vec2 p=u+c*q*M*(.05*sin(z*1.3)-.05);p+=M*.0016*vec2(sin(u.y*22.+z*1.7),cos(u.x*18.+z*1.3));
   float a=(.0012+.0045*M)*q*4.;
   vec3 s=vec3(texture2D(t,p+c*a).r,texture2D(t,p).g,texture2D(t,p-c*a).b);
   s+=texture2D(b,p).rgb*(.55+.45*M);
   float l=dot(s,vec3(.3,.55,.15));
   s=mix(s,mix(vec3(l),s,.45)*vec3(.72,1.05,1.12),M);
   s*=ex*(1.+.35*M)*(1.-smoothstep(.12,.62,q)*(.72+.12*M));
   s=ac(s*1.15)+fl*vec3(.75,.95,1.);
   s=pow(max(s,0.),vec3(1./2.2));
   s+=(h(u*r+fract(z)*91.)-.5)*(.034+.022*M);
   gl_FragColor=vec4(s*F,1.);}`,{t:{value:null},b:{value:null},M:{value:0},z:{value:0},F:{value:0},fl:{value:0},ex:{value:1},r:{value:new T.Vector2()}});
  E.fin=fin.uniforms;
  qs.add(new T.Mesh(new T.PlaneGeometry(2,2),fin));qs.children[0].frustumCulled=false;
  // reflets : une petite pièce sombre avec quelques lueurs
  const es=new T.Scene(),bx=(x,y,z,a,b,c,k)=>{const m=new T.Mesh(new T.BoxGeometry(a,b,c),new T.MeshBasicMaterial({color:k}));k.multiplyScalar&&0;m.position.set(x,y,z);es.add(m)};
  const col=(r,g,b)=>new T.Color(r,g,b);
  const room=new T.Mesh(new T.BoxGeometry(20,12,20),new T.MeshBasicMaterial({color:col(.03,.025,.022),side:T.BackSide}));es.add(room);
  bx(6,3,4,2,2,2,col(9,5,2));bx(-7,3,-6,.3,6,3,col(.7,1.1,1.6));bx(0,5.8,0,8,.2,3,col(.55,.42,.3));bx(-8,-1,6,.3,3,5,col(.5,.3,.16));bx(3,1,9.5,9,1,.2,col(.8,.55,.32));bx(0,-5.8,0,18,.2,18,col(.05,.03,.02));
  const pm=new T.PMREMGenerator(R);E.env=pm.fromScene(es,.03).texture;pm.dispose();
  E.R=R;E.cam=cam;resize();addEventListener('resize',resize);
  input();
}
const rtOpt={type:T.HalfFloatType,depthBuffer:true};
export function resize(){
  W=innerWidth;H=innerHeight;const p=Math.min(devicePixelRatio||1,2)*(E.q??1);pr=Math.max(.6,p);
  R.setPixelRatio(pr);R.setSize(W,H,false);
  const w=Math.floor(W*pr),h=Math.floor(H*pr);
  rt?.dispose();q1?.dispose();q2?.dispose();
  rt=new T.WebGLRenderTarget(w,h,{...rtOpt,samples:E.q<.6?0:4});
  const o={type:T.HalfFloatType,depthBuffer:false};q1=new T.WebGLRenderTarget(w>>2,h>>2,o);q2=new T.WebGLRenderTarget(w>>2,h>>2,o);
  fin.uniforms.r.value.set(w,h);cam.aspect=W/H;
  const I=ins();cam.setViewOffset(W,H,(I.r-I.l)/2,(I.b-I.t)/2,W,H);
  if(E.view)E.cur.d=fit(E.view);E.dirty=9;
  E.hooks.size?.(W>H);
}
const ins=()=>W>H?{t:14,b:14,l:72,r:104}:{t:58,b:158,l:4,r:4};
export function fit(v){const I=ins(),k=Math.tan(FOV*Math.PI/360),ew=W-I.l-I.r,eh=H-I.t-I.b;
  return Math.max(v.size[1]/2/(k*eh/H),v.size[0]/2/(k*ew/H))+(v.pad||0)}
export function newScene(){
  if(scene)scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&!o.material.keep)for(const m of[].concat(o.material)){if(m.map&&!m.map.keep)m.map.dispose();m.dispose()}});
  scene=new T.Scene();scene.background=new T.Color(0x020203);scene.environment=E.env;scene.environmentIntensity=.5;
  E.lights=[];E.mo=[];E.no=[];E.scene=scene;E.view=null;E.cur=null;E.dirty=9;tw.clear();return scene;
}
const pass=(m,t)=>{qs.children[0].material=m;R.setRenderTarget(t);R.render(qs,qc)};
function draw(){
  if(E.dirty>0){R.shadowMap.needsUpdate=true;E.dirty--}
  R.setRenderTarget(rt);R.render(scene,cam);
  bri.uniforms.t.value=rt.texture;pass(bri,q1);
  for(const s of[1,2.3]){blu.uniforms.t.value=q1.texture;blu.uniforms.d.value.set(s/q1.width,0);pass(blu,q2);blu.uniforms.t.value=q2.texture;blu.uniforms.d.value.set(0,s/q1.height);pass(blu,q1)}
  fin.uniforms.t.value=rt.texture;fin.uniforms.b.value=q1.texture;pass(fin,null);
}
// image d'un objet pour la besace
export function icon(mesh,n=112){
  const s=new T.Scene(),g=new T.Group();s.environment=E.env;s.environmentIntensity=1.5;g.add(mesh);s.add(g);
  const b=new T.Box3().setFromObject(g),c=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3()).length()/2;g.position.sub(c);
  const l=new T.DirectionalLight(0xffe2b8,3);l.position.set(2,3,4);s.add(l,new T.HemisphereLight(0xbfd0ff,0x40301f,1));
  const k=new T.PerspectiveCamera(30,1,.01,100);k.position.set(.5,.55,1).normalize().multiplyScalar(z/Math.sin(Math.PI/12)*.86);k.lookAt(0,0,0);
  const t=new T.WebGLRenderTarget(n,n,{samples:4,type:T.UnsignedByteType,colorSpace:T.SRGBColorSpace}),a=R.getClearAlpha();R.setClearAlpha(0);R.setRenderTarget(t);R.clear();R.render(s,k);
  const p=new Uint8Array(n*n*4);R.readRenderTargetPixels(t,0,0,n,n,p);R.setRenderTarget(null);R.setClearAlpha(a);t.dispose();
  const y=document.createElement('canvas');y.width=y.height=n;const x=y.getContext('2d'),d=x.createImageData(n,n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const f=((n-1-j)*n+i)*4,o=(j*n+i)*4;for(let q=0;q<3;q++)d.data[o+q]=255*Math.pow(p[f+q]/255,1/2.2);d.data[o+3]=p[f+3]}
  x.putImageData(d,0,0);return y.toDataURL();
}

/* ---------- lumières et « minute » ---------- */
export function light(l,n,m,fl=0){scene.add(l);E.lights.push({l,nc:new T.Color(n[0]),ni:n[1],mc:new T.Color(m[0]),mi:m[1],fl,b:1});return l}
export const only=(o,base=1)=>{E.mo.push({o,base});o.visible=false;o.traverse(x=>{if(x.material){x.material.transparent=true;x.userData.mu=1}});return o};
export const never=o=>{E.no.push(o);return o};
function applyM(dt){
  const g=E.mt;E.M+=clamp(g-E.M,-dt*1.6,dt*1.6);const M=E.M,s=M*M*(3-2*M);
  for(const L of E.lights){const f=L.fl*(1-s);L.l.color.lerpColors(L.nc,L.mc,s);L.l.intensity=lerp(L.ni,L.mi,s)*L.b*(1-f*(.5+.5*Math.sin(E.t*11+Math.sin(E.t*7.3)*2))*(.5+.5*Math.sin(E.t*2.7)))}
  for(const o of E.mo){o.o.visible=M>.03&&!o.o.userData.off;if(o.o.visible)o.o.traverse(x=>{if(x.material&&x.userData.mu)x.material.opacity=s*o.base*(x.userData.k??1)})}
  for(const o of E.no)o.visible=M<.5&&!o.userData.off;
  fin.uniforms.M.value=s;fin.uniforms.z.value=E.t%100;fin.uniforms.fl.value=Math.max(0,fin.uniforms.fl.value-dt*1.1);
  scene.environmentIntensity=lerp(E.envN??.5,E.envM??.3,s);
}

/* ---------- caméra ---------- */
const place=()=>{const c=E.cur,b=Math.sin(E.t*.4)*.006,az=c.az+b,el=c.el+Math.cos(E.t*.31)*.004,d=c.d*c.z;
  cam.position.set(c.x+Math.sin(az)*Math.cos(el)*d,c.y+Math.sin(el)*d,c.z0+Math.cos(az)*Math.cos(el)*d);cam.lookAt(c.x,c.y,c.z0);cam.updateMatrixWorld()};
const D=Math.PI/180;
export function go(n,inst){
  const v=E.ch.views[n];if(!v||E.view===v)return;const to={x:v.at[0],y:v.at[1],z0:v.at[2],az:(v.az||0)*D,el:(v.el||0)*D,d:fit(v),z:1};
  v.name=n;E.view=v;E.vaz=E.vel=0;E.hooks.view(v);
  if(!E.cur||inst||E.instant){E.cur=to;E.mv=null;return}
  const f={...E.cur};E.mv={t:0,f,to};
}
const camera=dt=>{const c=E.cur,v=E.view;if(!v)return;
  if(E.mv){const m=E.mv;m.t+=dt/1.15;const k=ease(Math.min(1,m.t));m.to.d=fit(v);for(const i in m.to)c[i]=lerp(m.f[i],m.to[i],k);if(m.t>=1)E.mv=null}
  else{c.az+=E.vaz;c.el+=E.vel;const f=Math.exp(-dt*7);E.vaz*=f;E.vel*=f;limit()}
  place()};
const limit=()=>{const c=E.cur,v=E.view,a=(v.az||0)*D,e=(v.el||0)*D,ra=(v.azR??14)*D,re=v.elR||[-8,14];c.az=clamp(c.az,a-ra,a+ra);c.el=clamp(c.el,e+re[0]*D,e+re[1]*D)};

/* ---------- doigts ---------- */
const v3=new T.Vector3(),proj=p=>{v3.copy(p).project(cam);return[(v3.x+1)/2*W,(1-v3.y)/2*H]};
export const screenOf=o=>{o.updateWorldMatrix(true,false);const b=new T.Box3().setFromObject(o);return proj(b.isEmpty()?o.getWorldPosition(new T.Vector3()):b.getCenter(new T.Vector3()))};
export const act=(o,a)=>{o.userData.act=a;a.o=o;return o};
const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
const inV=a=>!a.view||[].concat(a.view).includes(E.view?.name);
function hit(x,y){
  ray.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),cam);
  for(const h of ray.intersectObject(scene,true)){
    let o=h.object;if(o.userData.no||!shown(o)||o.isPoints)continue;
    if(o.userData.mu&&E.M<.4)continue;
    for(;o;o=o.parent){if(o.userData.no)break;const a=o.userData.act;if(a&&(!a.when||a.when()))return a}
    return null;
  }return null;
}
const RING=[[0,0],[12,0],[-12,0],[0,12],[0,-12],[20,20],[-20,20],[20,-20],[-20,-20],[28,0],[-28,0],[0,28],[0,-28]];
function pick(x,y){let far=null;for(const[a,b]of RING){const h=hit(x+a,y+b);if(h){if(inV(h))return h;far=far||h}}return far}
const wp=o=>o.getWorldPosition(new T.Vector3());
function input(){
  const P=new Map();let g=null,pin=0;
  cv.addEventListener('pointerdown',e=>{E.hooks.wake?.();if(!E.view)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}
    P.set(e.pointerId,[e.clientX,e.clientY]);
    if(P.size===2){if(g?.d)g.a.dial?.end?.(),g.a.slide?.end?.();g=null;const p=[...P.values()];pin=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);E.pz=E.cur.z;return}
    if(P.size>2)return;
    const a=pick(e.clientX,e.clientY);g={a,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,m:false,id:e.pointerId,d:false};E.vaz=E.vel=0;
    if(a&&inV(a)&&!E.busy&&(a.dial||a.slide))g.d=true;
  });
  cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;p[0]=e.clientX;p[1]=e.clientY;
    if(P.size===2){const q=[...P.values()],d=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);if(E.cur&&!E.mv)E.cur.z=clamp(E.pz*pin/d,.55,1.2);return}
    if(!g||g.id!==e.pointerId)return;
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    if(!g.m&&Math.hypot(e.clientX-g.x0,e.clientY-g.y0)<9)return;
    if(!g.m){g.m=true;if(g.d)g.a[g.a.dial?'dial':'slide'].start?.()}
    const x0=g.x,y0=g.y;g.x=e.clientX;g.y=e.clientY;
    if(g.d){if(E.busy)return;E.dirty=2;const a=g.a,o=a.o;
      if(a.dial){const c=proj(wp(a.dial.c||o)),r1=Math.hypot(x0-c[0],y0-c[1]),r2=Math.hypot(g.x-c[0],g.y-c[1]);if(r1<9||r2<9)return;
        const n=(a.dial.ax||new T.Vector3(0,0,1)).clone().transformDirection((a.dial.c||o).parent.matrixWorld),s=n.dot(cam.position.clone().sub(wp(o)))>0?1:-1;
        a.dial.turn(wrap(Math.atan2(-(g.y-c[1]),g.x-c[0])-Math.atan2(-(y0-c[1]),x0-c[0]))*s)}
      else{const w=wp(o),n=a.slide.ax.clone().transformDirection(o.parent.matrixWorld),p0=proj(w),p1=proj(w.add(n)),sx=p1[0]-p0[0],sy=p1[1]-p0[1],l=Math.max(200,sx*sx+sy*sy);
        a.slide.move((dx*sx+dy*sy)/l)}
    }else if(E.cur&&!E.mv){const k=.0052;E.vaz=-dx*k;E.vel=dy*k;E.cur.az+=E.vaz;E.cur.el+=E.vel;E.vaz*=.35;E.vel*=.35;limit()}
  });
  const up=e=>{if(!P.delete(e.pointerId))return;
    if(P.size===1){const c=E.cur;if(c&&c.z>1.12)E.hooks.back?.();if(c&&!E.mv){const z=c.z;if(z>1)tween(.3,k=>{if(!E.mv)c.z=lerp(z,1,k)})}g=null;return}
    if(!g||g.id!==e.pointerId)return;const q=g;g=null;
    if(e.type==='pointercancel'){if(q.d&&q.m)q.a[q.a.dial?'dial':'slide'].end?.();return}
    if(q.m){if(q.d)q.a[q.a.dial?'dial':'slide'].end?.();return}
    tap(q.a);
  };
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  for(const t of['touchstart','touchmove','contextmenu'])cv.addEventListener(t,e=>e.preventDefault(),{passive:false});
}
export function tap(a){
  if(E.busy)return;E.dirty=2;
  if(!a){E.hooks.miss();return}
  if(!inV(a)){go([].concat(a.view)[0]);E.hooks.tap();return}
  if(E.sel&&a.use){const f=a.use[E.sel];if(f)f();else E.hooks.wrong();return}
  if(a.tap)a.tap();else if(a.use)E.hooks.need(a);
}

/* ---------- boucle ---------- */
let last=0,ac=0,an=0;
export function frame(ms){
  const dt=Math.min(.05,(ms-last)/1000||.016),raw=ms-last;last=ms;E.t+=dt;
  if(!scene||!E.ch)return;
  runTw(dt);camera(dt);applyM(dt);E.ch?.tick?.(dt,E.t);if(E.nd)scene.updateMatrixWorld();else draw();
  // si le téléphone peine, on baisse la finesse
  if(raw<200&&!E.fixQ){ac+=raw;if(++an>=70){const m=ac/an;ac=an=0;if(m>27&&(E.q??1)>.42){E.q=(E.q??1)*.8;resize()}}}
}
export const loop=()=>{const f=t=>{requestAnimationFrame(f);if(!E.stop&&!document.hidden)frame(t)};requestAnimationFrame(f)};
E._pick=pick;E._hit=hit;E._proj=proj;
