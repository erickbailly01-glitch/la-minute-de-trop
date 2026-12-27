import {T,E,init,loop,newScene,go,tween,wait,icon,tap,act,screenOf,resize,frame} from './engine.js';
import {A} from './audio.js';import {mats,IT,ombre} from './kit.js';
import {S,INTRO,CH,DOCS,PISTES,TRACES,ITEMS,FINS} from './story.js';
import c1 from './ch1.js';import c2 from './ch2.js';import c3 from './ch3.js';import c4 from './ch4.js';import c5 from './ch5.js';
const CC=[null,c1,c2,c3,c4,c5],$=i=>document.getElementById(i),B=document.body,Q=new URLSearchParams(location.search);
const KEY='minute-de-trop';let has=false;try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o){Object.assign(S,o);has=S.ch>0}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const F=t=>t.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/3 h (0\d)/g,'3\u00a0h\u00a0$1');
const zz=s=>new Promise(r=>setTimeout(r,s*1000*(E.fast||1)));
let inv=[],fig=null,fk=0,icons={},dq=null;

/* ---------- ce que les chapitres utilisent ---------- */
const G={S,A,did:i=>S.done.includes(i),
  give(i){if(inv.includes(i))return;inv.push(i);besace(i)},
  take(i){inv=inv.filter(x=>x!==i);if(E.sel===i)E.sel=null;besace()},
  say(t,d){if(E.instant)return;const c=$('cap');c.textContent=F(t);c.classList.add('on');clearTimeout(G.ct);G.ct=setTimeout(()=>c.classList.remove('on'),(d||Math.max(2.4,t.length*.06))*1000)},
  doc(i,cb){if(!S.docs.includes(i)){S.docs.push(i);if(!E.instant){$('bN').classList.add('new');save()}}if(E.instant){cb&&cb();return}dq=cb;lire(i)},
  watch(){B.classList.add('montre')},
  trace:i=>S.traces.includes(i),
  addTrace(i){if(S.traces.includes(i))return;S.traces.push(i);save();A.s('souffle');A.voice(TRACES[i],{v:.55,slow:1.2});$('bN').classList.add('new');G.say('Trace '+S.traces.length+' sur 8 : « '+TRACES[i]+' »',4);
    if(S.traces.length===8)setTimeout(()=>{S.docs.push('page');save();A.s('papier');G.say('Une page arrachée s’est glissée dans votre carnet.',5)},4600)},
  async solve(i){if(S.done.includes(i))return;const st=E.ch.steps.find(x=>x.id===i);if(!st)return;S.done.push(i);S.hn=0;save();E.busy++;try{await st.done()}finally{E.busy--}},
  minute,next:()=>chap(S.ch+1),choix};
G.save=save;
function minute(on){if(on===!!E.mt)return;if(E.busy&&on)return;E.mt=on?1:0;A.minute(on);B.classList.toggle('min',on);E.fin.fl.value=on?.16:.07;try{navigator.vibrate?.(on?[10,60,30]:12)}catch(e){}E.dirty=30;
  if(on){if(!G.did('minute')&&E.ch.steps.some(x=>x.id==='minute')&&G.did('montre'))G.solve('minute').then(()=>G.say('Le temps s’est arrêté. Certaines choses ne se voient que d’ici.',4.5));
    const f=E.ch.fig;if(f?.length){const p=f[fk++%f.length];fig.position.set(p[0],p[1],p[2]);fig.rotation.y=p[3];fig.scale.setScalar(p[4]);fig.visible=true;if(fk%3===2)setTimeout(()=>E.mt&&A.s('souffle'),1800)}E.ch.minuteOn?.()}}

/* ---------- besace ---------- */
function besace(nw){const d=$('inv');d.replaceChildren(...inv.map(i=>{const b=document.createElement('button');b.className='it'+(E.sel===i?' on':'')+(nw===i&&!E.instant?' nw':'');b.dataset.i=i;b.setAttribute('aria-label',ITEMS[i]);b.style.backgroundImage=`url(${icons[i]??=icon(IT[i]())})`;b.onclick=()=>{A.s('tic');E.sel=E.sel===i?null:i;besace();if(E.sel)G.say(ITEMS[i]+'. Touchez l’endroit où l’utiliser.',2.6)};return b}));if(nw&&!E.instant)G.say(ITEMS[nw],2)}
E.hooks={wake:()=>A.wake(),tap(){A.s('tic')},miss(){if(E.sel){E.sel=null;besace()}},
  wrong(){A.s('non');G.say('Cela ne va pas ici.')},need(){G.say('Il manque quelque chose.')},
  view(v){B.classList.toggle('sub',v.name!=='main')},back,size(w){B.classList.toggle('wide',w)}};
function back(){const v=E.view;if(!v||v.name==='main')return;A.s('tic');go(v.up||'main')}
$('bB').onclick=back;$('bW').onclick=()=>{A.wake();minute(!E.mt)};

/* ---------- fenêtres ---------- */
const open=i=>{for(const m of document.querySelectorAll('.win'))m.hidden=m.id!==i;B.classList.toggle('modal',!!i)};
function lire(i){const d=DOCS[i];$('dT').textContent=d.t;$('dB').textContent=F(d.b());$('dF').textContent=d.f||'';open('wD');$('dS').scrollTop=0}
const fdoc=()=>{open(null);if(G.fromN){G.fromN=0;carnet();return}const f=dq;dq=null;f&&f()};$('dX').onclick=()=>{A.s('papier');fdoc()};$('wD').onclick=e=>{if(e.target===$('wD'))fdoc()};
function carnet(){$('bN').classList.remove('new');const L=(t,k)=>{const e=document.createElement(k||'p');e.textContent=F(t);return e};
  $('nD').replaceChildren(...(S.docs.length?S.docs.map(i=>{const b=L(DOCS[i].t,'button');b.className='li';b.dataset.d=i;b.onclick=()=>{A.s('papier');G.fromN=1;lire(i)};return b}):[L('Rien encore.')]));
  const p=PISTES.filter(x=>S.docs.includes(x[0]));$('nP').replaceChildren(...(p.length?p.map(x=>L(x[1])):[L('Les questions viendront.')]));
  $('nT').replaceChildren(L(S.traces.length+' sur 8'),...S.traces.map(i=>L('« '+TRACES[i]+' »')));open('wN')}
$('bN').onclick=()=>{A.s('papier');carnet()};
const cur=()=>E.ch?.steps.find(s=>!S.done.includes(s.id)&&!s.opt);
function indice(more){const s=cur();if(!s)return;const n=s.h.length;if(more)S.hn=Math.min(n,S.hn+1);if(!S.hn)S.hn=1;save();$('hL').replaceChildren(...s.h.slice(0,S.hn).map(t=>{const p=document.createElement('p');p.textContent=F(t);return p}));$('hM').hidden=S.hn>=n;open('wH')}
$('bH').onclick=()=>{A.s('tic');indice()};$('hM').onclick=()=>{A.s('tic');indice(1)};
$('bP').onclick=()=>{A.s('tic');snd();open('wP')};
for(const b of document.querySelectorAll('[data-x]'))b.onclick=()=>{A.s('tic');open(null)};
const snd=()=>{$('pS').textContent=S.snd?'Couper le son':'Remettre le son';A.mute(!S.snd)};$('pS').onclick=()=>{S.snd=S.snd?0:1;save();snd()};
$('pM').onclick=()=>{open(null);titre()};
$('pR').onclick=()=>{const b=$('pR');if(!b.ok){b.ok=1;b.textContent='Toucher encore pour confirmer';setTimeout(()=>{b.ok=0;b.textContent='Recommencer le chapitre'},3000);return}b.ok=0;b.textContent='Recommencer le chapitre';open(null);chap(S.ch)};
function choix(k){$('cT').textContent=F(k==='rester'?'S’asseoir à la troisième place ?':'Ouvrir la porte et partir ?');$('cY').textContent=k==='rester'?'S’asseoir':'Partir';$('cY').onclick=()=>{open(null);fin(k)};open('wC')}

/* ---------- déroulé ---------- */
const veil=(v,s=1)=>{const a=E.fin.F.value;return new Promise(r=>{const t0=performance.now(),d=s*1000*(E.fast||1);const f=()=>{const k=Math.min(1,(performance.now()-t0)/d);E.fin.F.value=a+(v-a)*k;k<1?requestAnimationFrame(f):r()};f()})};
// texte sur fond noir, une ligne par appui
function lignes(L,end){return new Promise(async r=>{const w=$('txt');w.replaceChildren();w.hidden=false;B.classList.add('noir');let sk=null;const nx=()=>{sk&&sk()};w.onclick=nx;for(const t of L){const p=document.createElement('p');p.textContent=F(t);w.append(p);if(w.children.length>4)w.firstChild.remove();void p.offsetWidth;p.classList.add('on');await new Promise(q=>{sk=q;setTimeout(q,(1.6+t.length*.055)*1000*(E.fast||1))})}
  await new Promise(q=>{sk=q;setTimeout(q,900*(E.fast||1))});w.onclick=null;if(!end){w.classList.add('bye');await zz(.7);w.hidden=true;w.classList.remove('bye');B.classList.remove('noir')}r()})}
async function chap(n,resume){
  E.busy=1;if(E.mt)minute(false);E.M=0;B.classList.remove('jeu','sub');$('cap').classList.remove('on');open(null);await veil(0,.8);$('ttl').hidden=true;
  if(!resume){S.ch=n;S.done=[];S.hn=0}S.max=Math.max(S.max||1,n);save();
  const c=CH[n],k=$('chp');$('chN').textContent=c.n;$('chT').textContent=c.t;$('chS').textContent=c.s;k.hidden=false;void k.offsetWidth;k.classList.add('on');A.scene(n);
  await zz(.35);const t0=performance.now();newScene();inv=[];E.sel=null;fk=0;E.mt=0;E.M=0;B.classList.toggle('montre',n>1);
  E.ch=CC[n](G);fig=ombre(17);E.scene.add(fig);(E.ch.items||[]).forEach(i=>{E.instant=true;G.give(i);E.instant=false});
  const ot=E.ch.tick;E.ch.tick=(d,t)=>{ot&&ot(d,t);fig.visible=E.M>.02&&!!E.ch.fig?.length;fig.userData.m.uniforms.a.value=E.M*(.55+.45*Math.sin(t*.7))};
  E.instant=A.quiet=true;for(const i of[...S.done]){const s=E.ch.steps.find(x=>x.id===i);if(s)await s.done()}E.view=null;E.cur=null;go('main',1);E.instant=A.quiet=false;besace();E.dirty=9;
  E.busy=1;await zz(Math.max(.2,2.6-(performance.now()-t0)/1000));k.classList.remove('on');await zz(.8);k.hidden=true;B.classList.add('jeu');E.busy=0;E.vaz=0;
  await veil(1,1.6);
  if(!resume&&n===1)G.say('Faites glisser le doigt pour tourner autour. Touchez ce qui vous intrigue.',5);if(n===5&&!resume)G.say('La table est mise pour trois.',4);
}
async function fin(k){E.busy++;S.done.push('fin');S.fin={...(S.fin||{}),[k]:1};save();if(E.mt)minute(false);A.s(k==='rester'?'bois':'porte');await veil(0,2.2);B.classList.remove('jeu','sub');const Z=FINS[k];await lignes(Z.l,1);await zz(1);$('txt').hidden=true;A.theme();
  $('fT').textContent=Z.t;$('fN').textContent=S.traces.length;const all=S.fin.rester&&S.fin.partir;$('fI').textContent=S.traces.length<8?'Des mots restent cachés dans la minute. Il y en a huit.':'Vous avez tout lu. La page arrachée est dans le carnet.';$('fA').textContent=k==='rester'?'Et si vous étiez parti ?':'Et si vous étiez resté ?';$('fE').hidden=false;$('fA').hidden=false;
  E.busy--;B.classList.add('noir');open('wF')}
$('fA').onclick=()=>{B.classList.remove('noir');chap(5)};$('fM').onclick=()=>{B.classList.remove('noir');open(null);titre()};
async function titre(){E.busy=1;B.classList.remove('jeu','sub','noir','montre');if(E.mt)minute(false);await veil(0,E.ch?.titre?0:.5);A.scene(1);const sv=S.done;S.done=[];newScene();
  E.ch=c1(G);E.ch.titre=1;E.ch.views={t:{at:[0,1.2,0],az:14,el:15,size:[8,6.4],azR:180}};E.ch.fig=[];E.view=null;E.cur=null;go('t',1);S.done=sv;const ot=E.ch.tick;E.ch.tick=(d,t)=>{ot(d,t);if(E.view?.name==='t')E.cur.az=.24+Math.sin(t*.07)*.5};
  $('tC').hidden=!(S.ch>0);$('tL').hidden=!(S.max>1);$('tN').className=S.ch>0?'btn':'btn go';$('ttl').hidden=false;$('sgn').hidden=true;$('lst').hidden=true;$('tB').hidden=false;veil(.8,2)}
const debut=async()=>{$('ttl').hidden=true;await veil(0,.8);await lignes(INTRO);$('sgn').hidden=false;$('nm').value=S.name||''};
$('tC').onclick=()=>{A.wake();A.s('verrou');chap(S.ch,true)};
$('tN').onclick=()=>{A.wake();A.s('papier');debut()};
$('sF').onsubmit=e=>{e.preventDefault();$('nm').blur();A.wake();Object.assign(S,{ch:1,done:[],docs:[],traces:[],hn:0,name:$('nm').value.trim().slice(0,18)});$('sgn').hidden=true;A.s('papier');chap(1)};
$('tL').onclick=()=>{A.wake();$('tB').hidden=true;$('lst').hidden=false;$('lB').replaceChildren(...CH.slice(1,(S.max||1)+1).map((c,i)=>{const b=document.createElement('button');b.className='btn';b.textContent=c.n+' · '+c.t;b.onclick=()=>{A.s('verrou');chap(i+1)};return b}))};$('lX').onclick=()=>{$('lst').hidden=true;$('tB').hidden=false};

/* ---------- départ ---------- */
document.addEventListener('visibilitychange',()=>A.hide(document.hidden));addEventListener('pointerdown',()=>A.wake(),{passive:true});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='Escape'){if(B.classList.contains('modal')){$('wD').hidden?open(null):fdoc()}else back()}if(e.key===' '&&B.classList.contains('jeu')&&B.classList.contains('montre')&&!B.classList.contains('modal')){e.preventDefault();minute(!E.mt)}});
(async()=>{
  A.mute(!S.snd);await Promise.all(['40px Fell','italic 40px Fell','40px Aurore'].map(f=>document.fonts.load(f,'Éàœ’é'))).catch(()=>{});
  if(Q.has('test')){E.stop=1;E.fixQ=1;E.q=+Q.get('test')||.5;E.fast=.05;window.J={E,G,S,A,go,chap,screenOf,frame,tap,T,minute}}
  try{init($('cv'))}catch(e){$('ld').textContent='Ce téléphone ne sait pas afficher la 3D (WebGL).';return}
  mats();B.classList.toggle('wide',innerWidth>innerHeight);loop();await titre();$('ld').hidden=true;
  if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
