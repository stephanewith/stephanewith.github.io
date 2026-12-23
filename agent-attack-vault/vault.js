"use strict";
{
const $=i=>document.getElementById(i);
const REPO='https://github.com/ThreatDefence/agentic-attack-detections';
/* The words live once, in the script section of the page. */
const txt=(e,q)=>e.querySelector(q).textContent.trim(),LYS=[...document.querySelectorAll('#all .ly')];
const L=LYS.slice(1,-1).map(e=>[txt(e,'h3'),txt(e,'.a span'),txt(e,'.d span')]);
const OPEN=txt(LYS[0],'p'),CLOSE=txt(LYS[LYS.length-1],'p');
/* One entry per narration clip. */
const SEG=[{l:-1,m:'story',t:'Inside the vault',s:OPEN}];
L.forEach((x,i)=>SEG.push({l:i,m:'attack',t:x[0],s:x[1]},{l:i,m:'defence',t:x[0],s:x[2]}));
SEG.push({l:-1,m:'story',t:'Start with the basics',s:CLOSE});

/* Narration: one clip per step, with the second each word starts. */
const CLIP=[["open.mp3", [0, 0.53, 0.7, 1.53, 1.79, 2.03, 2.21, 2.57, 2.87, 3.24, 3.47, 4.1, 4.59, 5.09, 5.31, 5.52, 5.79, 5.94, 6.1, 6.97, 7.28, 7.39, 7.82, 7.99, 8.26, 8.53, 8.71, 8.92, 9.22, 9.43, 9.65, 9.81, 10.15]], ["1a.mp3", [0.08, 0.47, 0.73, 0.83, 1.1, 1.24, 1.6, 2.16, 2.6, 2.84, 3.0, 3.45, 3.73, 3.93, 4.3]], ["1d.mp3", [0.05, 0.37, 0.52, 1.13, 1.34, 1.43, 1.67, 1.89, 2.14, 2.6, 3.15, 3.32, 3.76, 3.88, 4.34, 4.49, 4.77, 4.89, 5.14, 5.65]], ["2a.mp3", [0, 0.23, 0.44, 0.8, 1.01, 1.6, 1.98, 2.24, 2.46, 2.53, 3.11, 3.41, 3.83, 3.97, 4.51, 4.71, 5.05, 5.3]], ["2d.mp3", [0, 0.28, 0.47, 0.65, 1.05, 1.37, 1.87, 2.15, 2.85, 3.19, 3.59, 3.68]], ["3a.mp3", [0.04, 0.23, 0.53, 0.98, 1.09, 1.3, 1.87, 2.09, 2.2, 2.67, 3.2, 3.37, 3.57, 3.9, 4.43, 4.57, 4.79, 5.24, 5.45, 6.02]], ["3d.mp3", [0.02, 0.23, 0.48, 0.81, 1.12, 1.27, 1.75, 1.91, 2.27, 2.42, 2.85, 3.18, 3.47, 3.69, 3.81]], ["4a.mp3", [0.33, 0.52, 0.84, 1.24, 1.52, 1.74, 1.91, 2.43, 2.62, 3.03, 3.18, 3.51]], ["4d.mp3", [0.01, 0.38, 0.67, 1.28, 1.5, 2.21, 2.44, 3.03, 3.27, 3.42, 3.81, 3.96, 4.26, 4.81, 5.04, 5.26, 5.55, 5.91, 6.05]], ["5a.mp3", [0.09, 0.29, 0.48, 0.81, 1.35, 2.01, 2.18, 2.46, 2.8, 3.12, 3.27, 3.51, 3.76, 4.23, 4.62, 5.2, 5.41, 5.82, 6.22, 6.43, 6.58]], ["5d.mp3", [0.11, 0.54, 1.1, 1.4, 2.32, 2.83, 3.71, 3.92, 4.04, 4.56, 4.8, 5.05, 5.22, 5.64, 5.89, 6.33]], ["close.mp3", [0, 0.27, 0.47, 0.79, 1.22, 1.44, 1.56, 1.81, 2.23, 2.51, 2.92, 3.33, 3.73, 3.91, 4.1, 4.6, 4.81, 5.41, 5.79, 5.96, 6.33, 6.55, 6.99, 7.23, 8.07, 8.47, 8.69, 9.13, 9.61, 9.94, 10.11, 10.25, 11.27, 11.54, 11.82, 11.97, 12.64, 13.23, 13.99, 14.2, 14.36, 14.65, 14.89]]];
SEG.forEach((g,i)=>{g.audio='audio/'+CLIP[i][0];g.at=CLIP[i][1]});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const voice=new Audio(),face=$('avatar');face.muted=true;let mute=false;
const near={},ahead=i=>{if(!SEG[i]||near[i])return;const a=near[i]=new Audio();a.preload='auto';a.src=SEG[i].audio};
const warm=()=>{face.preload='auto';ahead(0);removeEventListener('pointerdown',warm);removeEventListener('keydown',warm)};
addEventListener('pointerdown',warm);addEventListener('keydown',warm);
let cur=0,tour=false,segT=0,segDur=1,audio=null,hold=0,view=()=>{},pullTo=()=>{};
const words=s=>s.split(' ').length;
function show(i,live){
  cur=i;const g=SEG[i],p=$('panel');p.dataset.m=g.m;p.setAttribute('aria-live',live?'off':'polite');$('ttl').textContent=tour&&g.l>=0?g.t+': '+g.m:g.t;
  const say=$('say');say.className=live?'live':'';say.textContent='';
  g.s.split(' ').forEach((w,k)=>{const e=document.createElement('span');e.textContent=(k?' ':'')+w;say.append(e)});
  $('avatar').hidden=i!==0;$('seg').hidden=g.l<0||tour;$('back').hidden=g.l<0;$('pull').hidden=g.l>=0;
  $('bA').setAttribute('aria-pressed',g.m==='attack');$('bD').setAttribute('aria-pressed',g.m==='defence');
  const m=$('more');m.hidden=!(g.l===3&&g.m==='defence');
  if(!m.hidden){m.textContent='Try it: ';const a=document.createElement('a');a.href=REPO;a.textContent='free decoys and detection rules on GitHub';a.target='_blank';a.rel='noopener';m.append(a)}
  $('next').hidden=tour;$('next').textContent=i===0?'First layer':i===SEG.length-1?'Start again':'Next';
  $('play').textContent=tour?'Pause':i===0?'Play the tour':'Play';$('snd').hidden=!tour;
  segT=0;segDur=words(g.s)/2.5+1.2;
  voice.pause();face.pause();audio=null;hold=0;
  if(live){voice.src=g.audio;voice.muted=mute;audio=voice;const me=i;ahead(i+1);voice.play().catch(()=>{if(cur===me)audio=null});if(i===0){face.currentTime=0;face.play().catch(()=>{})}}
  view();
}
const go=i=>{tour=false;show(i,false)};
$('next').onclick=()=>go((cur+1)%SEG.length);
$('bA').onclick=()=>go(1+SEG[cur].l*2);$('bD').onclick=()=>go(2+SEG[cur].l*2);
$('snd').onclick=()=>{mute=!mute;voice.muted=mute;$('snd').textContent=mute?'Unmute':'Mute'};
$('back').onclick=()=>{go(0);pullTo(100)};
$('play').onclick=()=>{if(tour)go(cur);else{tour=true;show(cur===SEG.length-1?0:cur,true);if(cur===0)pullTo(0)}};
addEventListener('keydown',e=>{if(e.target.id==='explode'||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight')go(Math.min(cur+1,SEG.length-1));if(e.key==='ArrowLeft')go(Math.max(cur-1,0));if(e.key==='Escape')go(0)});
function tick(dt){
  if(audio){segT=audio.currentTime;if(audio.ended)hold+=dt}else segT+=dt;
  if(!tour)return;
  const g=SEG[cur];if(cur===0&&!face.paused&&Math.abs(face.currentTime-segT)>.12&&segT<6.5)face.currentTime=segT;
  const sp=$('say').children;for(let k=0;k<sp.length;k++)sp[k].className=segT>=g.at[k]-.06?'on':'';
  if(cur===0&&segT>6.97)pullTo(100);
  if(audio?hold>.7:segT>=g.at[g.at.length-1]+1.6){if(cur<SEG.length-1)show(cur+1,true);else go(cur)}
}

let ok=!!window.THREE,ren;
if(ok)try{ren=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){ok=false}
if(!ok){const p=document.createElement('p');p.style.cssText='padding:32px 16px;max-width:40ch';p.textContent='The 3D vault can\'t be drawn in this browser. The full script is below.';$('stage').append(p);
  let last=performance.now();setInterval(()=>{const n=performance.now();tick((n-last)/1000);last=n},100);show(0,false)}
else{
THREE.ColorManagement.legacyMode=false;
const T=THREE,stage=$('stage'),RED=0xff4a35,LIME=0xc8f04a,PI=Math.PI;
ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.domElement.setAttribute('aria-hidden','true');stage.prepend(ren.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,120);
/* studio light boxes for the metal reflections */
{const e=new T.Scene();e.background=new T.Color(0x2a2d2f);const box=(x,y,z,w,h,d,c)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c,c,c*.96)}));m.position.set(x,y,z);e.add(m)};
 box(0,9,0,9,.2,5,7);box(-9,3,4,.2,7,5,4);box(8,2,-5,.2,6,4,2.4);box(0,2,10,8,3,.2,1.6);
 const g=new T.PMREMGenerator(ren);sc.environment=g.fromScene(e,.03).texture}
const sun=new T.DirectionalLight(0xffffff,1.5);sun.position.set(-5,11,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,far:40});sc.add(sun);
const mat=(c,r=.35,m=.9,x={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...x});
const steel=mat(0xcdd1d2,.3),dark=mat(0x6d7376,.42),deep=mat(0x3c4042,.6,.6),pale=mat(0xdedcd3,.55,.15);
const glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const flat=c=>mat(c,.5,.05,{toneMapped:false,envMapIntensity:.55});
const cyl=(r,h,m,s=72,r2=r)=>{const g=new T.CylinderGeometry(r,r2,h,s);g.translate(0,h/2,0);return new T.Mesh(g,m)};
const ring=(r,t,m)=>{const o=new T.Mesh(new T.TorusGeometry(r,t,14,90),m);o.rotation.x=PI/2;return o};
const box=(w,h,d,m)=>new T.Mesh(new T.BoxGeometry(w,h,d),m);
const at=(o,x,y,z)=>(o.position.set(x,y,z),o);
function key(m,s=1){const g=new T.Group();const b=new T.Mesh(new T.TorusGeometry(.13,.045,10,28),m);b.position.y=.42;g.add(b,at(box(.06,.36,.06,m),0,.14,0),at(box(.12,.05,.05,m),.07,.02,0),at(box(.09,.05,.05,m),.06,.12,0));g.scale.setScalar(s);return g}
const ball=()=>{const o=new T.Mesh(new T.SphereGeometry(.13,24,18),glow(RED));return o};
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},span=(t,a,b)=>ease((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;

let ex=0,sel=-1;
const outer=new T.Group(),spin=new T.Group();outer.add(spin);sc.add(outer);
const LY=[],H=[.14,.55,.5,.5,1.35];
const layer=(h)=>{const g=new T.Group(),c=new T.Group();c.position.y=-h/2;g.add(c);spin.add(g);LY.push({g,c,h,anim(){}});return LY[LY.length-1]};

/* 1 public code: a glass plate of code with one leaked key */
{const y=layer(H[0]),c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');
 x.fillStyle='#191c1d';x.fillRect(0,0,1024,1024);x.font='500 33px ui-monospace,Menlo,Consolas,monospace';
 const code=['import cloud','from app import settings','','def connect(region):','  """open a session"""','  client = cloud.Client(','    app="billing-sync",','    region=region)','  return client','','','','def export(rows):','  c = connect("east")','  for r in rows:','    c.save(r)','  log("done", len(rows))','','if ready():','  export(load())'];
 code.forEach((s,i)=>{x.fillStyle=/^(import|from|def|if)/.test(s)?'#e9e7de':'#9aa09c';x.fillText(s,250,140+i*41)});
 const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;
 const top=new T.Mesh(new T.CircleGeometry(1.93,90),new T.MeshStandardMaterial({map:tx,roughness:.3,metalness:.1,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.35}));top.rotation.x=-PI/2;top.position.y=H[0]+.003;
 const line=(txt,bg)=>{const k=document.createElement('canvas');k.width=900;k.height=110;const q=k.getContext('2d');q.fillStyle=bg;q.fillRect(0,0,900,110);q.fillStyle='#14160f';q.font='700 50px ui-monospace,Menlo,Consolas,monospace';q.fillText(txt,34,72);const t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;t.anisotropy=8;
   const o=new T.Mesh(new T.PlaneGeometry(2.7,.33),new T.MeshBasicMaterial({map:t,toneMapped:false}));o.rotation.x=-PI/2;o.position.set(0,H[0]+.012,.12);return o};
 const bad=line('app_key = "a7f3-91c2-…"','#ff5b47'),good=line('app_key = vault.get(…)','#c8f04a');
 const scan=box(1,.05,.05,glow(RED)),k1=key(glow(RED),1.5);k1.rotation.z=-PI/2;
 y.c.add(cyl(2,H[0],dark,90),ring(1.98,.05,steel).translateZ(-H[0]/2),top,bad,good,scan,k1);
 y.anim=(t,m)=>{const z=m==='attack'?mix(-1.7,.12,span(t,.02,.42)):mix(-1.7,1.7,span(t,.02,.5));
  scan.visible=m!=='idle'&&t<.62;scan.material.color.set(m==='attack'?RED:LIME);
  scan.position.set(0,H[0]+.05,z);scan.scale.x=2*Math.sqrt(Math.max(.1,3.7-z*z));
  bad.visible=m==='idle'||(m==='attack'?t>.4:t<.5&&t>.24)||m==='idle';good.visible=m==='defence'&&t>=.5;
  const u=span(t,.5,.8);k1.visible=m==='attack'&&t>.48;k1.position.set(-.4,H[0]+.1+u*1.25,.12);k1.rotation.y=u*PI*2}}
/* 2 front door: wheel, bolts and three key slots */
{const y=layer(H[1]),h=H[1],wheel=new T.Group(),bolts=[];
 y.c.add(cyl(2,h*.8,steel,90),at(cyl(1.72,.12,dark,90),0,h*.8,0),at(cyl(1.5,.05,steel,90),0,h*.8+.1,0),at(ring(1.86,.035,dark),0,h*.8+.01,0));
 for(let i=0;i<16;i++){const a=i/16*PI*2,b=new T.Mesh(new T.CylinderGeometry(.075,.075,.34,18),steel);b.rotation.set(0,-a,PI/2);b.userData.a=a;bolts.push(b);y.c.add(b);
  const s=new T.Mesh(new T.SphereGeometry(.05,12,10),steel);s.position.set(Math.cos(a+.2)*1.86,h*.8+.02,Math.sin(a+.2)*1.86);y.c.add(s)}
 const top=h*.8+.15;wheel.position.set(0,top,-.3);wheel.add(cyl(.2,.3,steel,32),at(ring(.72,.07,steel),0,.26,0));
 for(let i=0;i<5;i++){const s=box(.72,.07,.08,steel),q=new T.Group();s.position.set(.36,.26,0);q.add(s);q.rotation.y=i/5*PI*2;wheel.add(q)}
 const alarm=ring(1.62,.05,glow(RED));alarm.position.y=top;const ks=[-.65,0,.65].map(x=>{y.c.add(at(cyl(.15,.03,deep,28),x,top,.98));const k=key(glow(RED),1.35);k.position.set(x,top,.98);y.c.add(k);return k});
 y.c.add(wheel,alarm);
 y.anim=(t,m)=>{const A=m==='attack',D=m==='defence';wheel.position.y=top-.42*(sel>=0?0:1-Math.min(1,ex*2.5));let open=A?span(t,.36,.68):0;
  wheel.rotation.y=open*PI*1.2;bolts.forEach(b=>{const r=1.9-open*.24+(D?span(t,.62,.7)*.09:.05);b.position.set(Math.cos(b.userData.a)*r,h*.42,Math.sin(b.userData.a)*r)});
  ks.forEach((k,i)=>{const s=.04+i*.17,sh=t>s+.12&&t<s+.19?Math.sin(t*260)*.05:0;
   k.visible=A?i===1:D&&t>s&&t<.86;const u=A?span(t,.04,.3):span(t,s,s+.12),out=D?span(t,.66,.84):0;
   k.position.y=top+mix(1.5,.0,u)+out*1.6;k.position.x=(i-1)*.65+sh;k.rotation.y=A?span(t,.3,.42)*PI/2:0});
  alarm.visible=A?t>.6:D&&t>.56;const c=A?RED:LIME;alarm.material.color.set(c).multiplyScalar(still?1:.8+Math.sin(t*50)*.2)}}
/* 3 corridors: a round maze the agent maps */
{const y=layer(H[2]),h=H[2],W=[];y.c.add(cyl(2,.14,dark,90));
 const tube=(r1,r2,m)=>{const s=new T.Shape();s.absarc(0,0,r1,0,PI*2);const o=new T.Path();o.absarc(0,0,r2,0,PI*2,true);s.holes.push(o);const g=new T.ExtrudeGeometry(s,{depth:h-.14,bevelEnabled:false,curveSegments:72});g.rotateX(-PI/2);return at(new T.Mesh(g,m),0,.14,0)};
 y.c.add(tube(2,1.88,steel));
 const arc=(r,a,b)=>{for(let q=a;q<b;q+=5)W.push([r*Math.cos(q*PI/180),r*Math.sin(q*PI/180),-q*PI/180+PI/2,r*5.6*PI/180])};
 const rad=(a,r1,r2)=>W.push([(r1+r2)/2*Math.cos(a*PI/180),(r1+r2)/2*Math.sin(a*PI/180),-a*PI/180,r2-r1]);
 arc(1.32,20,200);arc(1.32,230,350);arc(.74,-30,110);arc(.74,140,300);rad(120,1.32,1.9);rad(330,1.32,1.9);rad(170,.74,1.32);rad(20,.74,1.32);
 const im=new T.InstancedMesh(new T.BoxGeometry(1,.3,.07),steel,W.length),d=new T.Object3D();W.forEach((w,i)=>{d.position.set(w[0],.29,w[1]);d.rotation.y=w[2];d.scale.x=w[3];d.updateMatrix();im.setMatrixAt(i,d.matrix)});y.c.add(im);
 const core=at(cyl(.2,.2,pale,6),0,.14,0);y.c.add(core);
 const P=(r,a)=>[r,a],path=[P(1.6,90),P(1.6,60),P(1.6,30),P(1.6,5),P(1.6,-22),P(1.6,5),P(1.3,5),P(1.03,5),P(1.03,-15),P(1.03,-55),P(1.03,-100),P(1.03,-160),P(1.03,-182),P(1.03,-120),P(1.03,-60),P(.74,-45),P(.42,-45)];
 const V=path.map(([r,a])=>new T.Vector3(r*Math.cos(a*PI/180),.32,r*Math.sin(a*PI/180)));
 const pol=t=>{const f=Math.min(.9999,Math.max(0,t))*(path.length-1),i=f|0,k=f-i,A=path[i],B=path[i+1],r=mix(A[0],B[0],k),a=mix(A[1],B[1],k)*PI/180;return new T.Vector3(r*Math.cos(a),.32,r*Math.sin(a))};
 const N=150,tr=new T.InstancedMesh(new T.SphereGeometry(.035,8,6),glow(RED),N);for(let i=0;i<N;i++){d.position.copy(pol(i/N));d.position.y=.17;d.rotation.set(0,0,0);d.scale.setScalar(1);d.updateMatrix();tr.setMatrixAt(i,d.matrix)}y.c.add(tr);
 const b=ball(),bump=ring(.24,.03,glow(RED)),gates=[[1.6,48,.56],[1.6,112,.0001]].map(([r,a,w])=>{const g=box(.56,.46,.08,glow(LIME));g.position.set(r*Math.cos(a*PI/180),.36,r*Math.sin(a*PI/180));g.rotation.y=-a*PI/180;return g});y.c.add(b,bump,...gates);
 y.anim=(t,m)=>{const A=m==='attack',D=m==='defence';b.visible=A||D;let u=0;
  if(A){u=span(t,.04,.26)*.25+(t>.38?ease((t-.38)/.55)*.75:0);b.position.copy(pol(u));bump.visible=t>.26&&t<.38;bump.position.copy(b.position);bump.scale.setScalar(1+(t-.26)*9)}else bump.visible=false;
  tr.count=A?Math.ceil(u*N):0;tr.visible=A;
  if(D){const q=(still?80:80+Math.sin(t*22)*20*(1-span(t,.8,1)))*PI/180;b.position.set(1.6*Math.cos(q),.32,1.6*Math.sin(q))}
  gates.forEach(g=>{g.visible=D;g.position.y=mix(-.1,.36,D?span(t,.02,.16):0)})}}
/* 4 decoys: eight keys on stands, three of them bait */
{const y=layer(H[3]),K=[],FK=[2,5,7],rg=[0,1,2].map(()=>ring(.4,.025,glow(LIME)));y.c.add(cyl(2,.2,steel,90),at(cyl(1.82,.03,deep,90),0,.2,0));
 for(let i=0;i<8;i++){const a=(i/8*360+90)*PI/180,x=Math.cos(a)*1.3,z=Math.sin(a)*1.3;y.c.add(at(cyl(.2,.14,steel,28,.25),x,.22,z));const mm=flat(0xd8d4c6),k=key(mm,1.15);k.position.set(x,.44,z);k.rotation.y=-a+PI/2;K.push({k,mm,x,z,f:FK.includes(i)});y.c.add(k)}
 y.c.add(at(cyl(.32,.16,dark,40),0,.22,0));
 const b=ball(),cage=new T.Group();cage.add(at(ring(.3,.03,glow(LIME)),0,.35,0),at(ring(.3,.03,glow(LIME)),0,-.2,0));for(let i=0;i<8;i++)cage.add(at(box(.03,.55,.03,glow(LIME)),Math.cos(i/8*PI*2)*.3,.075,Math.sin(i/8*PI*2)*.3));y.c.add(b,cage,...rg);
 y.anim=(t,m)=>{const A=m==='attack',D=m==='defence';b.visible=A||D;const n=A?t*6:0;
  K.forEach((q,i)=>{const got=A&&n>i+1&&i<5;q.mm.color.set(got?RED:D&&q.f?LIME:0xd8d4c6);q.mm.emissive.set(got?RED:D&&q.f?LIME:0);q.mm.emissiveIntensity=.45;q.k.position.y=.44+(got?.18:0)});
  if(A){const i=Math.min(4,n|0),f=ease(Math.min(1,n-i)),p=i?K[i-1]:{x:0,z:0},q=K[i];b.position.set(mix(p.x,q.x*.72,f)*(i?mix(.72,1,f):1),.6+Math.sin(f*PI)*.35,mix(p.z*(i?.72:1),q.z*.72,f))}
  const hit=span(t,.1,.42),q=K[2];if(D)b.position.set(q.x*.72*hit,.6+Math.sin(hit*PI)*.4,q.z*.72*hit);
  cage.visible=D&&t>.44;cage.position.set(q.x*.72,.5+(1-span(t,.44,.54))*1.2,q.z*.72);
  rg.forEach((r,i)=>{const u=still?.3+i*.3:((t-.42)*2.2+i/3)%1;r.visible=D&&t>.42;r.position.set(q.x,.3,q.z);r.scale.setScalar(1+u*2.8);r.material.transparent=true;r.material.opacity=1-u})}}
/* 5 the vault: a drum of records */
{const y=layer(H[4]),h=H[4],S=[],pts=[[1.98,0],[2,.04],[2,h-.04],[1.96,h],[1.6,h],[1.56,h-.05],[1.56,.22],[0,.22]].map(p=>new T.Vector2(...p));
 const drum=new T.Mesh(new T.LatheGeometry(pts,90),mat(0xaab0b2,.34,.9,{side:T.DoubleSide}));y.c.add(cyl(1.98,.06,dark,90),drum);
 [.3,h-.28].forEach(q=>y.c.add(at(ring(2,.05,dark),0,q,0)));
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){if(Math.abs(i)+Math.abs(j)>3)continue;const m=flat(0xd8d4c6),o=box(.36,.72,.36,m);o.userData={x:i*.5,z:j*.5,n:S.length};o.position.set(i*.5,.6,j*.5);o.add(at(box(.24,.08,.01,deep),0,.2,.186));S.push(o);y.c.add(o)}
 const lid=new T.Group();for(let i=0;i<8;i++){const s=new T.Shape();s.moveTo(0,0);s.absarc(0,0,1.56,-PI/8,PI/8);const g=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false});g.rotateX(-PI/2);const o=new T.Mesh(g,mat(LIME,.45,.1,{toneMapped:false,envMapIntensity:.6,emissive:LIME,emissiveIntensity:.2})),q=new T.Group();q.rotation.y=i*PI/4;q.add(o);lid.add(q)}lid.position.y=h-.1;y.c.add(lid);
 const order=[...S].sort((a,b)=>(a.userData.n*7%S.length)-(b.userData.n*7%S.length));
 y.anim=(t,m)=>{const A=m==='attack',D=m==='defence';
  order.forEach((o,i)=>{const s=.3+i/order.length*.55,u=A?Math.min(1,Math.max(0,(t-s)/.22)):0,tk=A&&t>s-.03,nw=D&&t>.04+i/order.length*.4;
   o.position.set(mix(o.userData.x,o.userData.x*.4,u),.6+u*u*3.4,mix(o.userData.z,o.userData.z*.4,u));o.scale.setScalar(u>.6?Math.max(.001,(1-u)*2.5):1);
   o.material.color.set(tk?RED:nw?LIME:0xd8d4c6);o.material.emissive.set(tk?RED:nw?LIME:0);o.material.emissiveIntensity=.35;o.rotation.y=D?span(t,.02+i/order.length*.4,.16+i/order.length*.4)*PI:0});
  const c=D?span(t,.6,.86):0;lid.visible=D&&t>.6;lid.children.forEach(q=>{q.children[0].position.x=(1-c)*1.5;q.children[0].scale.setScalar(Math.max(.001,c))})}}
sc.traverse(o=>{if(o.isMesh){const e=!!o.material.isMeshBasicMaterial;o.castShadow=!e;o.receiveShadow=!e}});
/* route of the agent through the whole stack */
const route=ball(),rail=new T.Mesh(new T.CylinderGeometry(.022,.022,1,10),glow(RED));spin.add(route,rail);

const ctl=new T.OrbitControls(cam,ren.domElement);ctl.enablePan=false;ctl.enableDamping=true;ctl.dampingFactor=.08;ren.domElement.style.touchAction='pan-y';
stage.addEventListener('wheel',e=>{if(!e.ctrlKey)e.stopPropagation()},{capture:true,passive:true});
ctl.minDistance=4;ctl.maxDistance=60;
let w=1,h=1,land=false,exT=0,hands=false,fly=null,mode='idle',clk=0;
ctl.addEventListener('start',()=>{hands=true;fly=null});
const tags=L.map((x,i)=>{const b=document.createElement('button');b.className='tag';b.textContent=x[0];b.onclick=()=>go(1+i*2);stage.append(b);return b});
const total=H.reduce((a,b)=>a+b,0);
function ypos(e){let y=total/2+e*2*(land?1.15:1.05);return H.map((q,i)=>{const p=y-q/2;y-=q+e*(land?1.15:1.05);return p})}
const pose=()=>sel>=0?{z:0,y:0}:land?{z:PI/2,y:-PI/2}:{z:0,y:0};
const homeDir=()=>(sel>=0?new T.Vector3(0,1.02,1):land?new T.Vector3(-.72,.42,1):new T.Vector3(-.28,.62,1)).normalize();
const up=new T.Vector3(0,1,0),v=new T.Vector3(),tmp=new T.PerspectiveCamera();
function dist(dir,e){ /* smallest distance that keeps the model, and its labels, in frame */
  const eu=new T.Euler(0,0,pose().z),ys=ypos(e),pt=[];
  (sel>=0?[sel]:[0,1,2,3,4]).forEach(i=>{const y=sel>=0?0:ys[i],hh=H[i]/2;for(let a=0;a<12;a++)for(const s of[-hh,hh+(sel>=0?.75:.25)])pt.push(new T.Vector3(2.05*Math.cos(a/6*PI),y+s,2.05*Math.sin(a/6*PI)).applyEuler(eu))});
  const lab=sel<0&&e>.2,xr=lab&&!land?.5:.94,yb=sel>=0?-.9:lab&&land?-.68:-.74,yt=sel>=0?.9:.95;
  tmp.fov=cam.fov;tmp.aspect=cam.aspect;tmp.view=cam.view;tmp.near=.1;tmp.far=200;tmp.updateProjectionMatrix();
  for(let d=5;d<58;d+=.35){tmp.position.copy(dir).multiplyScalar(d);tmp.lookAt(0,0,0);tmp.updateMatrixWorld();if(pt.every(p=>{v.copy(p).project(tmp);return v.x>-.96&&v.x<xr&&v.y>yb&&v.y<yt}))return d}return 58}
function offset(){const lab=sel<0;if(lab)cam.setViewOffset(w,h,land?0:w*.1*ease(exT*2),land?h*.05:h*.04,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix()}
function size(){w=stage.clientWidth;h=stage.clientHeight;if(!w||!h)return;land=w>=560&&w/h>1.05;ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.setSize(w,h);cam.aspect=w/h;offset();if(!fly){hands=false;home(true)}}
function home(now){const d=homeDir();offset();const p=d.clone().multiplyScalar(dist(d,exT));hands=false;if(now||still){cam.position.copy(p);fly=null}else fly={a:cam.position.clone(),b:p,k:0}}
view=()=>{const g=SEG[cur],s=g.l,ch=s!==sel;sel=s;mode=g.m==='story'?'idle':g.m;clk=0;if(cur===SEG.length-1)pullTo(100);if(ch)home()};
pullTo=x=>{$('explode').value=x;exT=x/100;if(sel<0&&!hands)home()};
$('explode').oninput=e=>{exT=e.target.value/100;offset();if(!hands){fly=null;const d=cam.position.clone().normalize();cam.position.copy(d.multiplyScalar(dist(d.clone(),exT)))}};
const rc=new T.Raycaster();let dn=null;
ren.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
ren.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>7||sel>=0)return;const r=ren.domElement.getBoundingClientRect();
  rc.setFromCamera({x:(e.clientX-r.left)/w*2-1,y:1-(e.clientY-r.top)/h*2},cam);
  for(const q of rc.intersectObjects(LY.map(l=>l.g),true)){const i=LY.findIndex(l=>{let o=q.object;while(o){if(o===l.g)return true;o=o.parent}});if(i>=0){if(exT<.25)pullTo(100);else go(1+i*2);return}}});
const PER=7.5;
function draw(dt){
  const k=still?1:1-Math.exp(-dt*7),po=pose();clk+=dt;tick(dt);
  ex=mix(ex,exT,k);outer.rotation.z=mix(outer.rotation.z,po.z,k);spin.rotation.y=mix(spin.rotation.y,po.y,k);
  const ys=ypos(ex);LY.forEach((l,i)=>{const on=sel<0||sel===i;l.g.position.y=mix(l.g.position.y,sel===i?0:ys[i],k);const s=mix(l.g.scale.x,on?1:.001,still?1:1-Math.exp(-dt*11));l.g.scale.setScalar(s);l.g.visible=s>.01;
    const m=sel===i?mode:'idle';l.anim(m==='idle'?0:still?.78:(clk%PER)/PER*1.12>1?1:(clk%PER)/PER*1.12,m)});
  if(fly){fly.k=Math.min(1,fly.k+dt*1.5);const e=ease(fly.k),da=fly.a.length(),db=fly.b.length();cam.position.copy(fly.a).lerp(fly.b,e).setLength(mix(da,db,e));if(fly.k>=1)fly=null}
  ctl.enabled=!fly;ctl.update();
  const all=sel<0&&ex>.3;route.visible=rail.visible=all;if(all){const a=ys[0]+1.3,b=ys[4]+.2;rail.scale.y=a-b;rail.position.y=(a+b)/2;route.position.y=mix(a,b,still?.4:(clk%5)/5)}
  cam.updateMatrixWorld();const R=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),U=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1);
  tags.forEach((b,i)=>{const vis=sel<0&&ex>.35;b.style.opacity=vis?1:0;b.style.pointerEvents=vis?'auto':'none';b.tabIndex=vis?0:-1;if(!vis)return;
    LY[i].g.getWorldPosition(v);v.addScaledVector(land?U:R,land?-2.05:2.08).project(cam);const x=(v.x+1)/2*w,y=(1-v.y)/2*h;
    b.style.transform=land?`translate(${x}px,${y}px) translate(-50%,2px)`:`translate(${Math.min(x,w-b.offsetWidth)}px,${y}px) translate(0,-50%)`});
  const five=sel===4&&mode==='attack';$('clock').hidden=!five;if(five){const s=Math.round(300*Math.min(1,(still?1:(clk%PER)/PER*1.12)/.85));$('ct').textContent=(s/60|0)+':'+String(s%60).padStart(2,'0')}
  ren.render(sc,cam)}
let last=performance.now(),seen=true;const io=new IntersectionObserver(e=>seen=e[0].isIntersecting);io.observe(stage);
const loop=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(seen)draw(dt);else tick(dt);requestAnimationFrame(loop)};
const ro=new ResizeObserver(size);ro.observe(stage);
show(0,false);size();home(true);requestAnimationFrame(loop);
/* a small nudge so the first thing seen is the vault opening */
setTimeout(()=>{if(cur===0&&exT===0&&!hands)pullTo(still?100:55)},900);
}
}
