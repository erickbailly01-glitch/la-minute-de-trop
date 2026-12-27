// Bande sonore entièrement générée
let ac,mas,mus,musF,amb,sfx,rev,und,muted=false,scn=0,min=false,amN=[],unN=null,tmr=0,nz,mute0=1;
export const A={quiet:false,SEQ:[2,4,3,1,0]};
const now=()=>ac.currentTime,mk=(t,o={})=>{const n=ac['create'+t]();for(const k in o)n[k]&&n[k].value!==undefined?n[k].value=o[k]:n[k]=o[k];return n};
const chain=(...n)=>{for(let i=0;i<n.length-1;i++)n[i].connect(n[i+1]);return n[0]};
export const MOTIF=[440,523.25,493.88,349.23,329.63],BELLS=[329.63,349.23,440,493.88,523.25],SEQ=[2,4,3,1,0];
A.wake=()=>{try{
  if(!ac){if(navigator.audioSession)navigator.audioSession.type='playback';ac=new(window.AudioContext||window.webkitAudioContext)();build()}
  if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){}};
A.hide=h=>{try{ac&&(h?ac.suspend():ac.resume())}catch(e){}};
A.mute=m=>{muted=m;if(mas)mas.gain.setTargetAtTime(m?0:.9,now(),.05)};
function build(){
  const c=mk('DynamicsCompressor');mas=mk('Gain',{gain:muted?0:.9});chain(mas,c,ac.destination);
  const n=ac.sampleRate*2;nz=ac.createBuffer(1,n,ac.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const L=ac.sampleRate*4,ir=ac.createBuffer(2,L,ac.sampleRate);for(let k=0;k<2;k++){const b=ir.getChannelData(k);let y=0;for(let i=0;i<L;i++){const f=i/L;y+=((Math.random()*2-1)-y)*(.55-.45*f);b[i]=y*Math.pow(1-f,3.2)*(i<900?i/900:1)}}
  rev=mk('Convolver',{buffer:ir});const rg=mk('Gain',{gain:.55});chain(rev,rg,mas);
  mus=mk('Gain',{gain:.75});musF=mk('BiquadFilter',{type:'lowpass',frequency:6000});chain(mus,musF,mas);musF.connect(rev);
  amb=mk('Gain',{gain:0});amb.connect(mas);und=mk('Gain',{gain:0});und.connect(mas);und.connect(rev);
  sfx=mk('Gain',{gain:.9});sfx.connect(mas);const sr=mk('Gain',{gain:.35});chain(sfx,sr,rev);
  under();if(scn)A.scene(scn,true);
}
const noise=()=>{const s=mk('BufferSource',{buffer:nz,loop:true});s.start(0,Math.random()*2);return s};
const env=(g,t,a,p,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
function under(){ // ce qu'on entend dans la minute : un pouls, un souffle, deux verres
  for(const[f,g]of[[41,.3],[41.7,.3],[61.5,.09]]){const o=mk('Oscillator',{frequency:f}),v=mk('Gain',{gain:g});chain(o,v,und);o.start()}
  const n=noise(),b=mk('BiquadFilter',{type:'bandpass',frequency:620,Q:1.3}),v=mk('Gain',{gain:.05}),l=mk('Oscillator',{frequency:.21}),lg=mk('Gain',{gain:.05}),l2=mk('Gain',{gain:260});
  chain(n,b,v,und);chain(l,lg,v.gain);chain(l,l2,b.frequency);l.start();
  for(const[f,g]of[[1244.5,.006],[1251,.006],[1864,.003]]){const o=mk('Oscillator',{frequency:f}),v=mk('Gain',{gain:g});chain(o,v,und);o.start()}
}
const ROOT=[0,55,49,51.91,46.25,55];
A.scene=(n,force)=>{if(scn===n&&!force)return;scn=n;if(!ac)return;const t=now();
  for(const x of amN){try{x.g.gain.setTargetAtTime(0,t,.8);x.s.forEach(s=>s.stop(t+4))}catch(e){}}amN=[];
  const add=(s,g,...rest)=>{const G=mk('Gain',{gain:0});let p=s;for(const r of rest){p.connect(r);p=r}p.connect(G);G.connect(n==='m'?mas:amb);G.gain.setTargetAtTime(g,t,1.5);amN.push({g:G,s:[s]});return G};
  const F=(type,frequency,Q=.7)=>mk('BiquadFilter',{type,frequency,Q});
  // nappe
  const r=ROOT[n]||55;for(const[m,g,ty]of[[1,.07,'sawtooth'],[1.006,.07,'sawtooth'],[1.5,.028,'triangle'],[2.378,.014,'triangle']]){
    const o=mk('Oscillator',{type:ty,frequency:r*m}),f=F('lowpass',210,1.5),l=mk('Oscillator',{frequency:.03+Math.random()*.05}),lg=mk('Gain',{gain:90});chain(l,lg,f.frequency);l.start();o.start();
    const G=mk('Gain',{gain:0});chain(o,f,G,mus);G.gain.setTargetAtTime(g,t,2.5);amN.push({g:G,s:[o,l]})}
  if(n===1||n===0){add(noise(),.05,F('highpass',900),F('lowpass',5200));add(noise(),.09,F('lowpass',240))}
  if(n===2||n===4){const w=F('bandpass',340,2.2),l=mk('Oscillator',{frequency:.07}),g=mk('Gain',{gain:170});chain(l,g,w.frequency);l.start();add(noise(),n===4?.2:.12,w)}
  if(n===3){add(noise(),.012,F('highpass',3000));const o=mk('Oscillator',{type:'sawtooth',frequency:50});o.start();add(o,.012,F('lowpass',300))}
  if(n===5){const o=mk('Oscillator',{frequency:98});o.start();add(o,.02)}
  amb.gain.setTargetAtTime(min?.04:1,t,.4);
  clearTimeout(tmr);tmr=setTimeout(play,2500);
};
A.minute=(m)=>{min=m;if(!ac)return;const t=now();musF.frequency.setTargetAtTime(m?230:6000,t,m?.25:.6);amb.gain.setTargetAtTime(m?.03:1,t,m?.12:.5);und.gain.setTargetAtTime(m?1:0,t,m?.6:.25);
  // aspiration
  const s=noise(),f=mk('BiquadFilter',{type:'bandpass',Q:1.5}),g=mk('Gain');f.frequency.setValueAtTime(m?300:2600,t);f.frequency.exponentialRampToValueAtTime(m?3200:180,t+.7);
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.3,t+(m?.62:.06));g.gain.exponentialRampToValueAtTime(.0001,t+(m?.75:.9));chain(s,f,g,sfx);s.stop(t+1);
  if(m)boom(t+.66,46,.6)};
const boom=(t,f,v)=>{const o=mk('Oscillator'),g=mk('Gain');o.frequency.setValueAtTime(f*2.2,t);o.frequency.exponentialRampToValueAtTime(f,t+.18);env(g,t,.008,v,1.6);chain(o,g,sfx);o.start(t);o.stop(t+2)};
/* instruments */
const celesta=(f,t,v=.12,to=mus)=>{for(const[m,g,d]of[[1,1,2.6],[2.0,.22,1.4],[4.02,.3,.5],[7.1,.07,.18]]){const o=mk('Oscillator',{frequency:f*m}),e=mk('Gain');env(e,t,.004,v*g,d);chain(o,e,to);o.start(t);o.stop(t+d+.1)}};
const strings=(f,t,v,d)=>{const fl=mk('BiquadFilter',{type:'lowpass',frequency:700,Q:.5}),g=mk('Gain');g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.45);g.gain.linearRampToValueAtTime(.0001,t+d);
  for(const c of[-7,0,6]){const o=mk('Oscillator',{type:'sawtooth',frequency:f,detune:c});o.connect(fl);o.start(t);o.stop(t+d+.1)}chain(fl,g,mus)};
const CH=[[1,1.2,1.5],[1,1.26,1.587],[.944,1.2,1.414],[1,1.189,1.782]];let bar=0;
function play(){ // la berceuse revient toujours, jamais tout à fait pareille
  if(!ac)return;clearTimeout(tmr);const t=now()+.1,b=.62+.1*Math.random(),c=CH[bar%4],r=(ROOT[scn]||55)*4;
  if(ac.state==='running'&&!document.hidden){
    if(bar%2===0)for(const m of c)strings(r*m,t,.016,7);
    if(bar%4===1)MOTIF.forEach((f,i)=>celesta(f*(scn===4?.5:1),t+i*b*(i>3?1.12:1),.085-.008*i));
    else if(bar%4===3){const k=2+Math.floor(Math.random()*2);for(let i=0;i<k;i++)celesta(MOTIF[(Math.random()*5)|0]*(Math.random()<.4?2:.5),t+i*b*1.7,.045)}
    if(Math.random()<.45)creak(t+2+Math.random()*4);
    if(min&&Math.random()<.6)A.voice('ne re gar dez pas',{v:.25});
  }bar++;tmr=setTimeout(play,6800+Math.random()*2600)}
A.theme=()=>{if(ac)play()};
const creak=t=>{const p=mk('StereoPanner',{pan:Math.random()*1.6-.8}),k=Math.random();
  if(k<.45){const o=mk('Oscillator',{type:'sawtooth'}),f=mk('BiquadFilter',{type:'bandpass',frequency:700+Math.random()*500,Q:9}),g=mk('Gain'),d=.5+Math.random()*.7;o.frequency.setValueAtTime(38,t);o.frequency.linearRampToValueAtTime(62+Math.random()*30,t+d);env(g,t,d*.6,.09,d*.5);chain(o,f,g,p,sfx);o.start(t);o.stop(t+d*1.3)}
  else if(k<.75){for(let i=0;i<2;i++){const g=mk('Gain'),o=mk('Oscillator',{frequency:70});env(g,t+i*.42,.004,.12,.22);chain(o,g,p,rev);o.start(t);o.stop(t+1)}}
  else for(let i=0;i<4;i++)hitN(t+i*.55,170,.03,.12,p)};
const hitN=(t,f,v,d,to=sfx,q=3)=>{const s=noise(),b=mk('BiquadFilter',{type:'bandpass',frequency:f,Q:q}),g=mk('Gain');env(g,t,.002,v,d);chain(s,b,g,to);s.stop(t+d+.05)};
const metal=(t,fs,v,d,to=sfx)=>fs.forEach((f,i)=>{const o=mk('Oscillator',{frequency:f}),g=mk('Gain');env(g,t,.002,v/(i+1),d/(1+i*.4));chain(o,g,to);o.start(t);o.stop(t+d+.1)});
const S={
  tic:t=>{hitN(t,2600,.22,.025);hitN(t,900,.2,.03)},
  clic:t=>{hitN(t,1700,.5,.04);hitN(t+.05,600,.4,.06)},
  bois:t=>{hitN(t,240,1.1,.12,sfx,2);hitN(t,900,.3,.05)},
  verrou:t=>{hitN(t,1300,.8,.05);metal(t,[420,1130],.07,.25);hitN(t+.13,300,1.2,.14);metal(t+.13,[210,640],.08,.4)},
  glisse:t=>{const s=noise(),f=mk('BiquadFilter',{type:'bandpass',frequency:380,Q:1}),g=mk('Gain');env(g,t,.15,.3,.6);f.frequency.linearRampToValueAtTime(620,t+.7);chain(s,f,g,sfx);s.stop(t+.9);hitN(t+.7,200,.9,.12)},
  papier:t=>{for(let i=0;i<5;i++)hitN(t+i*.045*Math.random()*2,3500+Math.random()*2500,.16,.07,sfx,.8)},
  prend:t=>{metal(t,[880,1320,2210],.045,.7);hitN(t,2200,.2,.04)},
  non:t=>{hitN(t,170,.9,.1);hitN(t+.11,150,.7,.1)},
  resolu:t=>{hitN(t,220,1.1,.15);metal(t+.05,[196,392,588],.09,1.6);[329.63,440,523.25].forEach((f,i)=>celesta(f,t+.25+i*.16,.09,sfx))},
  carillon:t=>{for(let i=0;i<3;i++)metal(t+i*1.5,[130.8,261,311,523,784],.2,3.2)},
  engr:t=>{for(let i=0;i<9;i++){hitN(t+i*.09,1200+i*60,.24,.03);hitN(t+i*.09,400,.2,.04)}},
  porte:t=>{creak2(t);hitN(t+1.3,120,1.2,.3)},
  boum:t=>boom(t,40,.9),souffle:t=>{const s=noise(),f=mk('BiquadFilter',{type:'bandpass',frequency:900,Q:.8}),g=mk('Gain');env(g,t,.7,.16,1.2);chain(s,f,g,sfx);s.stop(t+2.2)}
};
const creak2=t=>{const o=mk('Oscillator',{type:'sawtooth'}),f=mk('BiquadFilter',{type:'bandpass',frequency:900,Q:8}),g=mk('Gain');o.frequency.setValueAtTime(30,t);o.frequency.linearRampToValueAtTime(74,t+.6);o.frequency.linearRampToValueAtTime(44,t+1.3);env(g,t,.5,.22,.9);chain(o,f,g,sfx);o.start(t);o.stop(t+1.6)};
const VIB={clic:8,verrou:[12,40,20],resolu:[15,60,30],non:[10,40,10],tic:4,boum:60};
A.s=n=>{if(A.quiet)return;try{if(VIB[n]&&!muted)navigator.vibrate?.(VIB[n])}catch(e){}if(ac&&S[n])S[n](now()+.005)};
A.bell=(i,v=.22)=>{if(A.quiet||!ac)return;const f=BELLS[i]*2,t=now();metal(t,[f,f*2.01,f*2.76,f*5.4],v,2.4)};
A.hum=(gap=.75)=>{if(!ac||A.quiet)return;MOTIF.forEach((f,i)=>{const t=now()+.1+i*gap,o=mk('Oscillator',{type:'triangle',frequency:f/2}),v=mk('Oscillator',{frequency:5}),vg=mk('Gain',{gain:3}),l=mk('BiquadFilter',{type:'bandpass',frequency:700,Q:1.2}),g=mk('Gain');chain(v,vg,o.frequency);env(g,t,.12,.5,gap*.9);chain(o,l,g,sfx);o.start(t);v.start(t);o.stop(t+gap*1.3);v.stop(t+gap*1.3)})};
// voix : du souffle passé dans des formants
const FM={a:[780,1250],e:[430,1900],i:[290,2300],o:[430,850],u:[300,900],é:[400,2100],è:[550,1800],ê:[550,1800],à:[780,1250],y:[290,2100]};
A.voice=(txt,{v=.6,rev:rv=false,slow=1}={})=>{if(!ac||A.quiet)return;let t=now()+.05;const s=noise(),b1=mk('BiquadFilter',{type:'bandpass',Q:7}),b2=mk('BiquadFilter',{type:'bandpass',Q:9}),g=mk('Gain',{gain:0}),o=mk('Oscillator',{type:'sawtooth',frequency:rv?74:98}),og=mk('Gain',{gain:.16}),p=mk('StereoPanner',{pan:Math.random()*.8-.4});
  s.connect(b1);s.connect(b2);chain(o,og,b1);og.connect(b2);b1.connect(g);b2.connect(g);g.connect(p);p.connect(sfx);p.connect(rev);o.start(t);
  let L=[...txt.toLowerCase()].slice(0,150);if(rv)L.reverse();
  for(const c of L){const d=(FM[c]?.105:/[ ,.…]/.test(c)?.12:.055)*slow*(.8+Math.random()*.4),f=FM[c];
    if(f){b1.frequency.setTargetAtTime(f[0],t,.02);b2.frequency.setTargetAtTime(f[1],t,.02);g.gain.setTargetAtTime(v,t,.02);o.frequency.setTargetAtTime((rv?74:98)*(.93+Math.random()*.16),t,.05)}
    else if(/[ ,.…]/.test(c))g.gain.setTargetAtTime(0,t,.03);else{b2.frequency.setTargetAtTime(/[szcfj]/.test(c)?5200:1500,t,.01);g.gain.setTargetAtTime(v*.35,t,.01)}t+=d}
  g.gain.setTargetAtTime(0,t,.08);s.stop(t+.5);o.stop(t+.5)};
// tonalité de la machine
let ton=null;A.tone=(f,a,h)=>{if(!ac)return;const t=now();if(!f){if(ton){ton.g.gain.setTargetAtTime(0,t,.3);const q=ton;ton=null;q.o.forEach(o=>o.stop(t+2))}return}
  if(!ton){const g=mk('Gain',{gain:0}),o=[mk('Oscillator'),mk('Oscillator',{type:'triangle'}),mk('Oscillator',{frequency:275})],h2=mk('Gain',{gain:.2}),r=mk('Gain',{gain:.5});o[0].connect(g);chain(o[1],h2,g);chain(o[2],r,g);g.connect(sfx);o.forEach(x=>x.start());ton={g,o,h2}}
  ton.o[0].frequency.setTargetAtTime(55*f+1.5,t,.05);ton.o[1].frequency.setTargetAtTime(55*f*3,t,.05);ton.h2.gain.setTargetAtTime(h*.05,t,.05);ton.g.gain.setTargetAtTime(.018+a*.008,t,.05);clearTimeout(A.tt);A.tt=setTimeout(()=>A.tone(0),2600)};
