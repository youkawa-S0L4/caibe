/* ===== Âm thanh tự tổng hợp ===== */
const SFX={huh:'assets/media_04.mp3',punch:'assets/media_05.mp3',kill:'assets/media_06.mp3'};
let snd;
function audio(){
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(snd)return applySound();
 const A=new AC();
 const osc=(type,f,out=A.destination,v=0)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(out);o.start();return{f:o.frequency,g:g.gain}};
 // Mekong Delta soundscape: layered vehicle harmonics, river wash and quiet night insects.
 snd={A,eng:osc('sawtooth',58),pipe:osc('square',29),putt:osc('square',72),siren:osc('triangle',850),eng2:osc('triangle',116),eng3:osc('sawtooth',174),bugs:osc('sine',390)};
 snd.lfo=osc('square',7,snd.putt.g);osc('sine',1.3,snd.siren.f,280);
 snd.eng2.g.value=0;snd.eng3.g.value=0;snd.bugs.g.value=.006;
 const riverGain=A.createGain(),riverFilter=A.createBiquadFilter();riverGain.gain.value=.012;riverFilter.type='lowpass';riverFilter.frequency.value=520;
 const nbuf=A.createBuffer(1,A.sampleRate*2,A.sampleRate),nd=nbuf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=(Math.random()*2-1)*.22;
 const river=A.createBufferSource();river.buffer=nbuf;river.loop=true;river.connect(riverFilter);riverFilter.connect(riverGain);riverGain.connect(A.destination);river.start();snd.riverGain=riverGain;snd.riverFilter=riverFilter;
 const b64=u=>Uint8Array.from(atob(u.split(',')[1]),c=>c.charCodeAt(0)).buffer;
 snd.clips={};for(const k in SFX)fetch(SFX[k]).then(r=>r.arrayBuffer()).then(ab=>A.decodeAudioData(ab)).then(buf=>snd.clips[k]=buf,()=>{});
}
for(const e of['pointerdown','touchend','click'])addEventListener(e,audio);
function playClip(k,gain=1,delay=0){
 if(!snd||mute)return;const A=snd.A,t=A.currentTime+delay;
 // Original short game effects, synthesized locally: soft thud, impact and alert cue.
 const o=A.createOscillator(),g=A.createGain();o.type=k==='kill'?'triangle':'sine';
 const start=k==='kill'?190:k==='punch'?145:520,end=k==='kill'?62:k==='punch'?72:760;
 o.frequency.setValueAtTime(start,t);o.frequency.exponentialRampToValueAtTime(end,t+(k==='kill'?.24:k==='punch'?.11:.09));
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.008,.12*gain),t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+(k==='kill'?.27:k==='punch'?.14:.12));o.connect(g);g.connect(A.destination);o.start(t);o.stop(t+(k==='kill'?.29:k==='punch'?.16:.14));
 if(k==='punch'||k==='kill'){const n=A.createBufferSource(),b=A.createBuffer(1,Math.floor(A.sampleRate*.09),A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);n.buffer=b;const f=A.createBiquadFilter(),ng=A.createGain();f.type='lowpass';f.frequency.value=k==='kill'?420:850;ng.gain.value=.08*gain;n.connect(f);f.connect(ng);ng.connect(A.destination);n.start(t);}
 }
function applySound(){const off=mute||paused||document.hidden;for(const c of[snd&&snd.A,ear&&ear.context])if(c)c[off?'suspend':'resume']();radio.muted=mus.muted=off}
document.addEventListener('visibilitychange',()=>{freeInput();applySound()});
 function sound(ts,copNear){
  if(!snd)return;const v=ride?abs(ride.s):0,land=ride===bike||ride===car,isCar=ride===car,bikeOn=ride===bike,boatOn=ride===boat;
  const throttle=ride?Math.min(1,v/(isCar?34:bikeOn?28:22)):0;
  snd.eng.g.value=land?.018+throttle*.034:0;snd.eng.f.value=(isCar?34:58)+v*(isCar?3.6:7.2);
  snd.eng2.g.value=land?.004+throttle*.012:0;snd.eng2.f.value=snd.eng.f.value*2.01;
  snd.eng3.g.value=land?.0015+throttle*.006:0;snd.eng3.f.value=snd.eng.f.value*3.02;
  snd.pipe.g.value=bikeOn?.008+throttle*.018:0;snd.pipe.f.value=24+v*3.8;
  snd.putt.g.value=snd.lfo.g.value=boatOn?.018+throttle*.035:0;snd.lfo.f.value=5+v*.42;
  snd.riverGain.gain.value=boatOn?.018:.010;snd.riverFilter.frequency.value=boatOn?760:480;
  snd.bugs.f.value=370+Math.sin(performance.now()*.0007)*35;
  snd.siren.g.value=wanted&&copNear<80?.045*(1-copNear/90):0;
 }

/* ===== Đổ bóng, mốc nhiệm vụ, minimap ===== */
R.shadowMap.enabled=!touch;sun.castShadow=!touch;sun.shadow.mapSize.set(touch?1024:2048,touch?1024:2048);sun.shadow.bias=-.00055;sun.shadow.normalBias=.025;sun.shadow.radius=2.2;
Object.assign(sun.shadow.camera,{left:-55,right:55,top:55,bottom:-55,far:220});scene.add(sun.target);
scene.traverse(m=>{if(m.isMesh&&m!==water&&!m.isInstancedMesh)m.castShadow=true});water.receiveShadow=true;
const beacon=new T.Mesh(G.cyl,new T.MeshBasicMaterial({color:0xffd23c,transparent:true,opacity:.4,depthWrite:false}));beacon.scale.set(6,30,6);scene.add(beacon);
const mm=$('map').getContext('2d');Object.assign($('map').style,{background:'none',border:'0',boxShadow:'none'});
function drawMap(){
 const o=ride||me,box=(c,x,z,w,h)=>{mm.fillStyle=c;mm.fillRect(x,z,w,h)},dot=(c,x,z,r=2.5)=>{mm.fillStyle=c;mm.beginPath();mm.arc(x,z,r,0,7);mm.fill()};
 mm.clearRect(0,0,150,100);mm.save();mm.beginPath();mm.arc(75,47,45,0,7);mm.clip();box('#2389b5',0,0,150,100);mm.translate(75,62);mm.rotate(yaw+PI);mm.translate(-o.x,-o.z);
 box('#e6d3a3',-292,-232,584,464);box('#3f5a36',-256,-200,512,400);mm.strokeStyle='#c9cbc6';mm.lineWidth=9;mm.strokeRect(-272,-214,544,428);box('#3a8fc4',-256,-15,512,30);box('#b09a70',38,45,76,40);box('#c07860',-129,43,72,64);box('#a89838',-240,-190,480,113);
 for(const s of[-1,1]){box('#c9cbc6',-260,s*36-4,520,8);box('#c9cbc6',-4,s>0?30:-196,8,166)}
 box('#e8e8e2',-4.3,-30,8.6,60);
 box('#f2c14e',130,56.5,20,7);box('#20d080',42,116,16,12);box('#40c8ff',68,116,12,12);box('#a86030',4,16,10,13);box('#f080a8',22,16,10,13);box('#6b7442',169,116,76,64);box('#8a8a84',90,116,60,64);box('#da251d',127,46,3,3);
 for(const h of houses)box('#8a6a4a',h.x-h.w/2,h.z-h.d/2,h.w,h.d);
 for(const c of activeCops()){
  const a=PI/2-c.h;mm.fillStyle=wanted?(t*4&1?'rgba(255,60,60,.5)':'rgba(70,120,255,.5)'):'rgba(90,150,255,.25)';
  mm.beginPath();mm.moveTo(c.x,c.z);mm.arc(c.x,c.z,34,a-.6,a+.6);mm.fill();dot('#2f6dff',c.x,c.z,3);
 }
 dot('#ff5040',bike.x,bike.z);dot('#30e0c0',boat.x,boat.z);dot('#111',car.x,car.z);dot('#ff7ab0',girl.x,girl.z,3.5);if(don)dot('#22dd66',don.o.x,don.o.z,3.5);
 if(tip)dot('#ffd23c',tip.n.x,tip.n.z,4);
 if(ev)dot('#ff40ff',o.x+clamp(ev.x-o.x,-45,45),o.z+clamp(ev.z-o.z,-45,45),4);
  if(job){const[x,z]=job.pts[0];dot('#ffd23c',o.x+clamp(x-o.x,-45,45),o.z+clamp(z-o.z,-45,45),4)}
 gps(o);mm.font='9px sans-serif';mm.textAlign='center';for(const q of SHOPS)mm.fillText(q.n[0],q.x,q.z+3);mm.restore();mm.save();mm.translate(75,62);mm.rotate(yaw-o.h);
 mm.fillStyle='#fff';mm.beginPath();mm.moveTo(0,-7);mm.lineTo(5,5);mm.lineTo(-5,5);mm.fill();mm.restore();
 [['#4caf50',hp/100,0],['#3d9be9',armor/100,50],['#e0c040',energy,100]].forEach(([c,v,x])=>{mm.fillStyle='#000a';mm.fillRect(x,93,48,7);mm.fillStyle=c;mm.fillRect(x,94,48*v,5)});
}

/* ===== Đèn đêm ===== */
const hemi=scene.children.find(c=>c.isHemisphereLight);
const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.3,'rgba(255,255,255,.7)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const nightMats=[];
function lightMat(C,o){const m=new C({map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,...o});nightMats.push(m);return m}
const warm=lightMat(T.SpriteMaterial,{color:0xffd27a}),head=lightMat(T.SpriteMaterial,{color:0xfff6d8}),shine=lightMat(T.MeshBasicMaterial,{color:0xffc860});
const flat=new T.PlaneGeometry(1,1).rotateX(-PI/2);
function glow(p,m,x,y,z,s){const g=new T.Sprite(m);g.position.set(x,y,z);g.scale.set(s,s,1);p.add(g)}
function pane(p,m,x,y,z,sx,sz){const a=new T.Mesh(flat,m);a.position.set(x,y,z);a.scale.set(sx,1,sz);p.add(a);return a}
for(const z of[-24,-12,0,12,24])for(const s of[-1,1]){const y=bridgeH(z);part(scene,'cyl',0x3a3f45,s*4.3,y+1.6,z,.15,3.2,.15);part(scene,'ball',0xfff0c0,s*4.3,y+3.2,z,.35,.35,.35);glow(scene,warm,s*4.3,y+3.2,z,3.2);if(abs(z)<14)pane(scene,shine,s*7.5,-.95,z,7,1.4)}
for(const h of houses)if(abs(h.z)<30&&abs(h.x)<70)pane(scene,shine,h.x,-.95,sign(h.z)*11.5,2.4,7);
for(const m of[carM,...traffic.map(c=>c.m),...cops.map(c=>c.m)])for(const x of[-.65,.65])glow(m,head,x,.8,2.15,1.5);
glow(bikeM,head,0,1.38,1.1,1.8);glow(boatM,head,0,.9,2.2,1.6);
const spot=new T.SpotLight(0xfff0c8,0,45,.55,.6);scene.add(spot,spot.target);
let neon=false,hour=.98,daylightN=0,dayN=0;
const neonM=new T.MeshBasicMaterial({map:tex,color:0xff2bd6,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
const neons=[pane(bikeM,neonM,0,.12,0,3,4),pane(carM,neonM,0,.12,0,5,6.5)],neonL=new T.PointLight(0xff2bd6,0,10);if(!touch)scene.add(neonL);

/* ===== Mây, sao, chu kỳ ngày đêm ===== */
const cloudM=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,fog:false}),clouds=[];
for(let i=0;i<14;i++){const g=group(scene,random()*440-220,30+random()*22,random()*400-200);for(let k=0;k<4;k++){const c=new T.Mesh(G.ball,cloudM),s=7+random()*6;c.position.set(k*5-8,random()*2,random()*4);c.scale.set(s,s*.45,s*.8);g.add(c)}clouds.push(g)}
const sp=[];for(let i=0;i<250;i++){const a=random()*6.28,e=random()*1.4+.03;sp.push(cos(a)*cos(e)*300,sin(e)*300,sin(a)*cos(e)*300)}
const starM=new T.PointsMaterial({size:1.6,sizeAttenuation:false,transparent:true,fog:false});
const starSky=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(sp,3)),starM);scene.add(starSky);
// mốc giờ, màu trời, màu mây và nắng, độ nắng, sáng nền
const KEY=[[0,0x9fd8ef,0xffffff,.9,.65],[.4,0x9fd8ef,0xffffff,.9,.65],[.52,0xf48a55,0xffc29a,.6,.5],[.62,0x0b1433,0x34416a,.2,.4],[.9,0x0b1433,0x34416a,.2,.4],[1,0x9fd8ef,0xffffff,.9,.65]];
const skyC=scene.background,cA=new T.Color();
const sky=new T.Mesh(new T.SphereGeometry(360,24,12),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{c:{value:skyC},k:{value:sun.color}},
 vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 c,k;varying vec3 d;void main(){vec3 o=mix(c,c*vec3(.35,.55,.95),smoothstep(0.,.55,d.y));o+=k*pow(max(dot(d,normalize(vec3(.35,.45,.3))),0.),350.)*1.5;gl_FragColor=vec4(o,1.);\n#include <tonemapping_fragment>\n}'}));sky.renderOrder=-1;scene.add(sky);
function daylight(dt){
 {const h0=hour;hour=(hour+dt/180)%1;if(hour<h0)dayN++}
 let i=1;while(KEY[i][0]<hour)i++;
 const a=KEY[i-1],b=KEY[i],k=(hour-a[0])/(b[0]-a[0]),L=j=>a[j]+(b[j]-a[j])*k;
 skyC.setHex(a[1]).lerp(cA.setHex(b[1]),k);scene.fog.color.copy(skyC);
 cloudM.color.setHex(a[2]).lerp(cA.setHex(b[2]),k);sun.color.copy(cloudM.color);
 sun.intensity=L(3);hemi.intensity=L(4);
 hemi.groundColor.setHex(0x4a6b3a).lerp(cA.setHex(0x4a3c34),clamp((.75-L(3))/.5,0,1));
 return clamp((.75-L(3))/.5,0,1);
}

/* ===== Hạt và súng ===== */
function pool(N,color,size,grav,glowy){
 const pos=new Float32Array(N*3).fill(-999),vel=[],g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(pos,3));
 const m=new T.Points(g,new T.PointsMaterial({map:tex,color,size,transparent:true,opacity:.85,depthWrite:false,blending:glowy?T.AdditiveBlending:T.NormalBlending}));
 m.frustumCulled=false;scene.add(m);let n=0;
 return{emit(x,y,z,spread,up,life){const i=n++%N;pos.set([x,y,z],i*3);vel[i]=[(random()-.5)*spread,random()*up,(random()-.5)*spread,life*(.5+random()/2)]},
 step(dt){vel.forEach((v,i)=>{if(v[3]<=0)return;v[3]-=dt;v[1]-=grav*dt;for(let k=0;k<3;k++)pos[i*3+k]+=v[k]*dt;if(v[3]<=0)pos[i*3+1]=-999});g.attributes.position.needsUpdate=true}};
}
const dust=pool(90,0xb89a78,1.6,-1,0),spark=pool(90,0xffc23a,.5,18,1),spray=pool(240,0xffffff,.8,12,0);
/* biên dạng nhìn ngang [tới, lên], đùn dày w; tay cầm tại gốc */
function prof(g,c,w,pts){const sh=new T.Shape();pts.forEach(([f,u],i)=>sh[i?'lineTo':'moveTo'](f,u));
 const q=new T.ExtrudeGeometry(sh,{depth:w,bevelEnabled:true,bevelSize:.006,bevelThickness:.008,bevelSegments:1}).translate(0,0,-w/2).applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,-1,0),new T.Vector3(0,0,1),new T.Vector3(-1,0,0)));
 g.add(new T.Mesh(q,mat(c)))}
const tube=(g,c,f,u,len,d)=>part(g,'cyl',c,0,-f,u,d,len,d);
const trig=g=>prof(g,0x17181b,.015,[[.03,.02],[.13,.02],[.13,-.055],[.04,-.065],[.04,-.048],[.115,-.04],[.115,.02]]);
function pistol(g){
 prof(g,0x555a62,.065,[[-.08,.05],[-.08,.13],[.28,.13],[.29,.11],[.29,.05]]);
 prof(g,0x1b1c20,.06,[[-.07,.052],[.24,.052],[.23,.015],[.05,.012],[0,-.17],[-.1,-.16],[-.05,0],[-.09,.035]]);
 trig(g);tube(g,0x0a0a0c,.295,.095,.03,.035);
 for(const f of[-.06,.26])prof(g,0x0a0a0c,.02,[[f,.13],[f,.15],[f+.025,.13]]);
}
const gunM=group(arms[1],0,-.85,.05),gs=[0,1,2,3,4].map(()=>group(gunM));
tube(gs[1],0x8a8f94,.3,0,.75,.055);tube(gs[1],0x222226,0,0,.2,.075);tube(gs[1],0x6a6e74,.68,0,.06,.09);
pistol(gs[2]);
prof(gs[3],0x2a2c31,.09,[[-.13,.03],[-.13,.15],[.3,.15],[.3,.03]]);
prof(gs[3],0x17181b,.065,[[-.05,.03],[.06,.03],[.02,-.17],[-.08,-.16]]);
prof(gs[3],0x45484e,.045,[[-.04,-.16],[.02,-.165],[-.01,-.34],[-.07,-.33]]);
trig(gs[3]);tube(gs[3],0x0a0a0c,.38,.1,.18,.045);prof(gs[3],0x0a0a0c,.02,[[-.1,.15],[-.1,.19],[-.07,.15]]);
prof(gs[4],0x7a4a26,.065,[[-.36,-.13],[-.38,.02],[-.1,.09],[.04,.07],[.01,0],[-.05,-.1],[-.1,-.03]]);
prof(gs[4],0x3a3d43,.075,[[-.02,.02],[-.02,.12],[.22,.12],[.22,.02]]);trig(gs[4]);
tube(gs[4],0x1b1c20,.54,.1,.66,.05);tube(gs[4],0x2a2c31,.48,.05,.54,.042);tube(gs[4],0x8a5530,.42,.048,.2,.082);
gs.forEach(g=>g.visible=false);
const tracer=new T.Mesh(G.box,new T.MeshBasicMaterial({color:0xfff2a0}));tracer.visible=false;scene.add(tracer);
let gunT=0,shotAt=0,wi=0,aim=false,firing=false,wOpen=false,combo=0,hp=100;
const W=[{n:'Tay không',i:'',r:2.2,d:34,cd:330},{n:'Gậy sắt',i:'',r:3.4,d:60,cd:600,kb:2.5},{n:'Súng lục',i:'',r:45,d:50,cd:260,mag:12,rl:800},{n:'Uzi',i:'',r:38,d:20,cd:85,mag:30,rl:1300,auto:1},{n:'Shotgun',i:'',r:15,d:110,cd:900,mag:6,rl:1700,kb:4}];
for(const w of W)w.a=w.mag;
const flash=new T.Sprite(new T.SpriteMaterial({map:tex,color:0xffc040,blending:T.AdditiveBlending,depthWrite:false}));flash.visible=false;scene.add(flash);
const cgun=group(ofc.arms[0],0,-.72,.05);pistol(cgun);const copTr=tracer.clone(),copFl=flash.clone();scene.add(copTr,copFl);
holster();
const shell=pool(40,0xd8a040,.2,14,0),cashes=[],cashM=std(TX.noise,0,{color:0x3fae5a,emissive:0x0a3a14});
const NB={};
function noise(v,len){if(!snd)return;const A=snd.A,key=v+'_'+len;let b=NB[key];if(!b){b=NB[key]=A.createBuffer(1,A.sampleRate*len|0,A.sampleRate);const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(random()*2-1)*(1-i/d.length)**3*v}const q=A.createBufferSource();q.buffer=b;q.connect(A.destination);q.start()}
function target(range,cone){const o=ride||me;let best=null,bd=range;for(const c of[...npcs.filter(n=>n.st<3),...activeCops().filter(c=>c.m.visible).map(c=>c.foot?Object.assign(c.foot,{ra:1,cop:c}):c),...desk,...traffic,car,bike].filter(c=>c!==ride&&!c.dead)){const dx=c.x-o.x,dz=c.z-o.z,d=hypot(dx,dz);if(d<bd&&abs(wrap(Math.atan2(dx,dz)-yaw))<cone+.5/(d+1)){bd=d;best=c}}return best}
function hurt(n,d,kb=0){if(n.st===3)return;n.hp-=d;hitFx(n,d,n.hp<=0);const a=Math.atan2(n.x-me.x,n.z-me.z),x=n.x+sin(a)*kb,z=n.z+cos(a)*kb;if(!blocked(n,x,z)){n.x=x;n.z=z}
 if(n.hp<=0){n.st=3;n.tm=7;n.dead=dayN;const m=new T.Mesh(G.box,cashM);m.position.set(n.x+.8,.3,n.z);m.scale.set(.5,.12,.28);scene.add(m);cashes.push(m)}else{n.st=n.mean?2:1;n.a=a;n.tm=8}}
let queued=0,rec=0,armK=0;
function gunStep(){
 const w=W[wi],now=performance.now();
 if(w.rel&&now>=w.rel){w.rel=0;w.a=w.mag}
 if(now>=shotAt&&!w.rel&&(firing||queued&&now-queued<300))attack();
}
function attack(){
 const w=W[wi],now=performance.now(),o=ride||me;
 if(arr&&arr.p>=3||jail>0||fly||me.wet||wOpen)return;
 if(w.rel){if(now<w.rel)return;w.rel=0;w.a=w.mag}
 if(now<shotAt){queued=now;return}
 queued=0;
 if(ride&&(wi!==3||ride===car))return say('Đang lái chỉ bắn được Uzi trên xe máy, vỏ lãi');
 shotAt=max(shotAt+w.cd,now+w.cd-17);gunT=.5;if(wi>1)rec=min(1,rec+(wi===4?1:wi===3?.3:.6));combo++;
 if(wi<2){const c=target(w.r,3.2);noise(.25,.07);if(c&&c.ra){copHit(c,w.d);if(!c.fig)report(c.cop||c)}else if(c&&c.g){me.h=yaw=Math.atan2(c.x-me.x,c.z-me.z);playClip('punch',.8);hurt(c,combo%3?w.d:w.d*1.6,combo%3?w.kb:(w.kb||0)+1.5);report(c)}else if(c){vhit(c,wi?7:2);spark.emit(c.x,1,c.z,5,4,.4)}return}
 if(--w.a<=0){w.rel=now+w.rl;say('Đang thay đạn...')}
 if(!own.noLock&&!lock)lock=pickLock(o,w.r);
 const held=lock&&lock!==heli.position&&lock.st!==3&&hypot(lock.x-o.x,lock.z-o.z)<w.r&&clear(o,lock)?lock:null;
 if(held)yaw=Math.atan2(held.x-o.x,held.z-o.z);
 let c=held||target(w.r,aim?.09:.22);if(c&&!clear(o,c))c=null;
 const mx=o.x+sin(yaw)*1.1-cos(yaw)*.35,mz=o.z+cos(yaw)*1.1+sin(yaw)*.35,y=o.y+1.5,x=c?c.x:o.x+sin(yaw)*w.r,z=c?c.z:o.z+cos(yaw)*w.r;
 if(!ride)me.h=yaw;
 tracer.position.set((mx+x)/2,y,(mz+z)/2);tracer.scale.set(.04,.04,hypot(x-mx,z-mz));tracer.lookAt(x,y,z);
 flash.position.set(mx,y,mz);flash.scale.set(1.3,1.3,1);shell.emit(mx,y,mz,4,4,.8);noise(wi===4?.8:.4,wi===4?.35:.16);
 const hits=wi===4?npcs.filter(n=>n.st<3&&hypot(n.x-o.x,n.z-o.z)<w.r&&abs(wrap(Math.atan2(n.x-o.x,n.z-o.z)-yaw))<.3):c&&c.g?[c]:[];
 if(wi>=2){const wit=npcs.filter(n=>!n.st&&!n.mean&&hypot(n.x-o.x,n.z-o.z)<22&&abs(wrap(Math.atan2(n.x-o.x,n.z-o.z)-yaw))<1.2).sort((a,b)=>hypot(a.x-o.x,a.z-o.z)-hypot(b.x-o.x,b.z-o.z))[0];if(wit)report(wit)}
 for(const n of hits){hurt(n,w.d,w.kb);spark.emit(n.x,1.4,n.z,4,3,.4)}
 if(c&&c.ra){copHit(c,w.d);if(!c.fig)report(c.cop||c)}else if(c&&!c.g){for(let i=0;i<14;i++)spark.emit(c.x,1.2,c.z,7,5,.5);vhit(c,[0,0,13,6,40][wi])}
 for(const n of npcs)if(!n.mean&&n.st<2&&hypot(n.x-o.x,n.z-o.z)<40){n.st=1;n.tm=8;n.a=Math.atan2(n.x-o.x,n.z-o.z)}
 const cop=c&&activeCops().includes(c);
 if(cop)crime(2,'Bắn công an!');else if(hits.length||activeCops().some(q=>hypot(q.x-o.x,q.z-o.z)<45))crime(1,'Nổ súng!');
}
const wpOpen=v=>{wOpen=v;$('ww').hidden=!v;firing=false};
function pickW(k){wi=k;$('wp').dataset.w=$('gun').dataset.w=k;gs.forEach((g,i)=>g.visible=i===k);wpOpen(false);say(W[k].n)}
W.forEach((w,k)=>{const b=document.createElement('button'),a=k*PI*2/5;b.className='wi w'+k;b.textContent=w.n;b.style.left='calc(50% + '+sin(a)*115+'px)';b.style.top='calc(50% - '+cos(a)*115+'px)';b.onpointerdown=()=>pickW(k);$('ww').appendChild(b)});
$('ww').onpointerdown=e=>{if(e.target===$('ww'))wpOpen(false)};
$('wp').onpointerdown=()=>wpOpen(!wOpen);
$('aim').onpointerdown=()=>{aim=!aim;$('aim').style.borderColor=aim?'#f5c64f':''};
let gd=null;
$('gun').onpointerdown=e=>{gd={id:e.pointerId,x:e.clientX,y:e.clientY};$('gun').setPointerCapture(e.pointerId);firing=true;attack()};
$('gun').onpointermove=e=>{if(!gd||e.pointerId!==gd.id)return;let dx=e.clientX-gd.x,dy=e.clientY-gd.y;if(rot)[dx,dy]=[dy,-dx];if(abs(dx)>4){flick=performance.now();lock=null}yaw-=dx*.006*camSens;pitch=clamp(pitch+dy*.0035*camSens,.08,1.15);gd.x=e.clientX;gd.y=e.clientY;lastSwipe=performance.now()};
$('gun').onpointerup=$('gun').onpointercancel=()=>{gd=null;firing=false};

function big(x){$('big').textContent=x;$('big').hidden=false;setTimeout(()=>$('big').hidden=true,2600)}
let area='';
function areaName(o){const a=o.x>68&&o.x<80&&o.z>116&&o.z<128?'Quán Net':o.z>15&&o.z<30&&o.x>4&&o.x<32?'Quán Ven Sông':o.z>116&&o.z<180&&o.x>169&&o.x<245?'Khu Quân Sự':o.z>116&&o.z<180&&o.x>90&&o.x<150?'Trại Giam':o.x>42&&o.x<58&&o.z>116&&o.z<128?'Ngân hàng AB Bank':o.x>122&&o.x<158&&o.z>38&&o.z<74?'Ủy Ban Nhân Dân':o.x>36&&o.x<118&&o.z>40&&o.z<90?'Chợ Thị Trấn':o.x>-132&&o.x<-54&&o.z>40&&o.z<112?'Hội Chợ Đêm':o.z<-72?'Cánh Đồng Công Nghệ Cao':abs(o.z)<15?'Sông Xớm Lọ':'Xớm Lọ';
 if(a!==area){area=a;const e=$('area');e.textContent=a;e.style.opacity=1;setTimeout(()=>e.style.opacity=0,2600)}}
[[32.9,1,-80],[39.1,-1,20],[-32.9,1,60],[-39.1,-1,-30],[32.9,1,140]].forEach(([z,d,x],i)=>{
 const m=bikeM.clone();m.children.filter(c=>c.material===neonM).forEach(c=>m.remove(c));
 const r=group(m,0,.12,-.3),h=makeHuman(r,[0x2a6ab0,0xd8d4cc,0xb03a4a,0x3a7a52,0x2c2c34][i],0x2a3448,1);
 h.legs.forEach(l=>l.rotation.x=-1.35);h.knees.forEach(k=>k.rotation.x=1.35);h.arms.forEach(a=>a.rotation.x=-1);h.elbows.forEach(e=>e.rotation.x=-.45);
 scene.add(m);traffic.push({m,x,z,d,moto:1,v:12,h:d*PI/2,routeIndex:z>0?1:7})});
const jackable=()=>!ride&&traffic.find(c=>!c.dead&&hypot(me.x-c.x,me.z-c.z)<4.2);
function steal(c){
 if(c.moto||c.ba){const a=[...bikeM.children],b=[...c.m.children];b.forEach(m=>bikeM.add(m));a.forEach(m=>c.m.add(m));[bike.ba,c.ba]=[c.ba,bike.ba];
  Object.assign(bike,obj(c.x,0,c.z,c.h??c.d*PI/2),{sunk:0});c.x=-c.d*254;ride=bike;crime(1,c.ba?'Cướp ba gác!':'Cướp xe!');return}
 const mine=carM.children.filter(m=>m.material!==neonM),his=[...c.m.children];his.forEach(m=>carM.add(m));mine.forEach(m=>c.m.add(m));
 Object.assign(car,obj(c.x,0,c.z,c.h??c.d*PI/2),{sunk:0});c.x=-c.d*254;ride=car;
 const n=pick(npcs.filter(n=>n.st<3));if(n){Object.assign(n,{x:car.x,z:car.z+2.4,st:n.mean?2:1,a:0,tm:8,ready:0})}crime(1,'Cướp xe!')}
const boomF=pool(180,0xff7a20,2.4,-2,1),boomS=pool(160,0x2a2a2a,3.2,-1.6,0),boomL=new T.PointLight(0xff8030,0,30),charM=std(TX.noise,0,{color:0x161412,roughness:1});if(!touch)scene.add(boomL);
const meshOf=v=>v.m||(v===car?carM:v===bike?bikeM:boatM),allV=()=>[...traffic,...activeCops(),car,bike,boat];
// mỗi xe là vài vòng tròn dọc thân
function circ(v){const b=v===bike||v.moto,w=v===boat||v.boat,h=v.h??v.d*PI/2;return(w?[-1.6,0,1.8]:b?[-.6,.6]:[-1.2,0,1.2]).map(k=>[v.x+sin(h)*k,v.z+cos(h)*k,w?1:b?.45:1.1])}
function vhit(v,d){if(v.dead)return;v.dm=(v.dm||0)+d;if(v.dm>=100)explode(v)}
function explode(v){v.dead=14;v.s=0;const y=(v.y||0)+1;
 meshOf(v).traverse(m=>{if(m.isMesh&&m.material!==neonM){m.userData.o=m.userData.o||m.material;m.material=charM}});
 for(let i=0;i<90;i++){boomF.emit(v.x,y,v.z,14,10,.9);if(i%2)boomS.emit(v.x,y+.5,v.z,8,6,2.5)}
 boomL.position.set(v.x,y+1,v.z);boomL.intensity=6;noise(1,.9);
 for(const n of npcs){const d=hypot(n.x-v.x,n.z-v.z);if(d<7)hurt(n,120,3);else if(d<30&&!n.mean&&!n.st){n.st=1;n.tm=8;n.a=Math.atan2(n.x-v.x,n.z-v.z)}}
 if(ride===v){ride=null;me.x=v.x+2.5;hp-=60}else{const d=hypot(me.x-v.x,me.z-v.z);if(d<8)hp-=70*(1-d/8)}
 for(const o of allV())if(o!==v&&hypot(o.x-v.x,o.z-v.z)<6)vhit(o,60);
 crime(2,'Nổ xe!')}
function push(o,dx,dz){if(!blocked(o,o.x+dx,o.z+dz)){o.x+=dx;o.z+=dz}}
function vehStep(dt){
 boomL.intensity=max(0,boomL.intensity-dt*8);boomF.step(dt);boomS.step(dt);
 const list=allV(),o=ride||me,mine=ride?circ(ride):[[me.x,me.z,.35]];
 for(const v of list){damage(v);
  if(v.dm>60&&random()<dt*14)boomS.emit(v.x,(v.y||0)+1.2,v.z,1,2.5,1.6);
  if(v.dead){if(random()<dt*20)boomF.emit(v.x+random()-.5,(v.y||0)+1,v.z+random()-.5,1,3,.6);
   if((v.dead-=dt)<=0){v.dead=0;v.dm=0;meshOf(v).traverse(m=>{if(m.userData.o)m.material=m.userData.o});
    if(v===car)Object.assign(v,obj(-16,0,36,PI/2));else if(v===bike)Object.assign(v,obj(3,0,38,PI));else if(v===boat)Object.assign(v,obj(19.5,-1.2,11,PI/2));else v.x=v.x>0?-250:250}}
  if(v===ride||hypot(v.x-o.x,v.z-o.z)>9||abs((v.y||0)-o.y)>1.8)continue;
  const his=circ(v);let best=0,nx=0,nz=0;
  for(const[ax,az,ar]of mine)for(const[bx,bz,br]of his){const d=hypot(ax-bx,az-bz),p=ar+br-d;if(p>best&&d>.01){best=p;nx=(ax-bx)/d;nz=(az-bz)/d}}
  if(!best)continue;
  push(o,nx*best,nz*best);
  const sp=ride?abs(ride.s):0;
  if(ride){ride.s*=-.3;if(sp>6){vhit(v,sp*1.3);vhit(ride||v,sp*.8);noise(.6,.2);for(let i=0;i<14;i++)spark.emit(o.x-nx,1,o.z-nz,7,5,.4);push(v,-nx*sp*.04,-nz*sp*.04);if(!v.dead&&(v.m&&v!==boat))crime(1,'Tông xe!')}}
  else if(v.v===1&&!v.dead){hp-=20*dt*5;push(me,nx*.6,nz*.6)}
 }
}
const fair=lamps.filter(([x,,z])=>(x>36&&x<118&&z>40&&z<90)||(x>-132&&x<-54&&z>40&&z<112));
const lights=Array.from({length:5},()=>{const l=new T.PointLight(0xffd090,0,18,1.5);if(!touch)scene.add(l);return l});
let pickT=0;
function fairLights(o,n,dt){
 lights.forEach(l=>{l.intensity=l.userData.on?n*1.3:0});
 if((pickT-=dt)>0)return;pickT=.5;
 const d=l=>hypot(l[0]-o.x,l[2]-o.z),got=[];
 for(const l of[...fair].sort((a,b)=>d(a)-d(b))){if(got.every(g=>hypot(g[0]-l[0],g[2]-l[2])>9))got.push(l);if(got.length===5)break}
 lights.forEach((p,i)=>{const l=got[i];p.userData.on=!!l;if(l){p.position.set(l[0],l[1],l[2]);p.color.setHex(l[3])}});
}
const WY=-1.2,rt=new T.WebGLRenderTarget(512,512),vc=cam.clone(),rMat={value:new T.Matrix4()},rK={value:.3},rT={value:0},
 V=new T.Vector3(),U=new T.Vector3(),pl=new T.Plane(),c4=new T.Vector4(),q4=new T.Vector4();
water.material.onBeforeCompile=s=>{Object.assign(s.uniforms,{rMap:{value:rt.texture},rMat,rK,rT});
 s.vertexShader='uniform mat4 rMat;uniform float rT;varying vec4 vR;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.y+=sin(transformed.x*.35+rT*2.)*.1+cos(transformed.z*.6+rT*1.6)*.08;').replace('#include <project_vertex>','#include <project_vertex>\n vW=(modelMatrix*vec4(transformed,1.)).xyz;vR=rMat*vec4(vW.x,-1.2,vW.z,1.);');
 s.fragmentShader='uniform sampler2D rMap;uniform float rK,rT;varying vec4 vR;varying vec3 vW;\n'+s.fragmentShader.replace('#include <fog_fragment>',`
 vec2 u=vR.xy/vR.w+vec2(sin(vW.x*1.7+rT*2.)+sin(vW.z*2.3-rT*1.4),sin(vW.z*3.1+rT*1.7))*vec2(.003,.006);
 vec3 rc=texture2D(rMap,u).rgb*.4+texture2D(rMap,u+vec2(0.,.01)).rgb*.3+texture2D(rMap,u-vec2(0.,.01)).rgb*.3;
 gl_FragColor.rgb=mix(gl_FragColor.rgb,rc,rK)+rc*rc*rK*.35;
 #include <fog_fragment>`)};
let frame=0;const fr=new T.Frustum(),fm=new T.Matrix4(),river=new T.Box3(new T.Vector3(-260,-1.4,-15),new T.Vector3(260,-1,15));
R.shadowMap.autoUpdate=false;
/* ===== Culling: khoảng cách + tầm nhìn ===== */
const VIEW=touch?140:240,NPC_VIEW=touch?75:140,cfr=new T.Frustum(),cpm=new T.Matrix4(),csp=new T.Sphere(),cbox=new T.Box3(),culled=[];
let cullI=0;
function cullInfo(o){
 let keep=o===beacon;
 o.traverse(m=>{if(m.isLight||!m.frustumCulled||m.material&&m.material.fog===false)keep=true});
 if(keep)return{keep};
 const s=new T.Sphere();
 if(o.isInstancedMesh)s.copy(o.geometry.boundingSphere);
 else{cbox.setFromObject(o);if(cbox.isEmpty())return null;cbox.getBoundingSphere(s)}
 return{off:s.center.sub(o.position),r:s.radius};
}
function cullBegin(){
 const far=fly?400:VIEW,list=scene.children,p=cam.position;
 scene.fog.near=far*.5;scene.fog.far=far;
 // đo lại vài khối mỗi khung hình, phòng khi vật thể đổi hình
 for(let k=0;k<6;k++){const o=list[cullI++%list.length];o.userData.cull=cullInfo(o)}
 for(const o of list){
  if(!o.visible)continue;
  let c=o.userData.cull;if(c===undefined)c=o.userData.cull=cullInfo(o);
  if(!c||c.keep)continue;
  if(hypot(o.position.x+c.off.x-p.x,o.position.z+c.off.z-p.z)-c.r>far){o.visible=false;culled.push(o)}
 }
 // NPC: chỉ đưa vào GPU người ở gần và trong góc nhìn
 cam.updateMatrixWorld();cfr.setFromProjectionMatrix(cpm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 const nf=fly?far:NPC_VIEW;
 for(const n of npcs){csp.center.set(n.x,1.2,n.z);csp.radius=5;n.see=!n.off&&hypot(n.x-p.x,n.z-p.z)<nf&&cfr.intersectsSphere(csp)}
 for(const im of crowd){
  let k=0;
  for(const m of im.userData.list)if(m.userData.n.see){im.setMatrixAt(k,m.matrixWorld);im.setColorAt(k,m.material.color);k++}
  im.count=k;im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;
 }
}
function cullEnd(){for(const o of culled)o.visible=true;culled.length=0}
let blobs;
if(touch){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,'rgba(0,0,0,.5)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
 blobs=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),110);blobs.frustumCulled=false;scene.add(blobs)}
const bd=new T.Object3D();
function blobStep(){if(!blobs)return;let k=0;
 const put=(x,y,z,w,l,h)=>{if(k<110&&y<1.5&&abs(x-cam.position.x)<70&&abs(z-cam.position.z)<70){bd.position.set(x,max(y,0)+.11,z);bd.rotation.y=h||0;bd.scale.set(w,1,l);bd.updateMatrix();blobs.setMatrixAt(k++,bd.matrix)}};
 if(!ride&&!me.wet)put(me.x,me.y,me.z,1.6,1.6);
 put(bike.x,bike.y,bike.z,1.6,3,bike.h);put(car.x,car.y,car.z,3.2,5.4,car.h);
 for(const c of traffic)if(!c.dead)put(c.x,c.y||0,c.z,c.moto?1.6:3.2,c.moto?3:5.4,c.h);
 for(const n of npcs)if(n.see)put(n.x,0,n.z,1.3,1.3);
 blobs.count=k;blobs.instanceMatrix.needsUpdate=true}
function reflect(n){
 R.shadowMap.needsUpdate=!(++frame&1);
 rT.value=t;rK.value=.28+n*.32;
 cam.updateMatrixWorld();
 if(level>=3){rK.value=0;return}
  if(!(frame&1)||abs(cam.position.z)>110||!fr.setFromProjectionMatrix(fm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)).intersectsBox(river))return;
 cam.getWorldDirection(V).add(cam.position);V.y=2*WY-V.y;U.set(0,1,0).applyQuaternion(cam.quaternion);U.y*=-1;
 vc.position.set(cam.position.x,2*WY-cam.position.y,cam.position.z);vc.up.copy(U);vc.lookAt(V);vc.updateMatrixWorld();
 vc.projectionMatrix.copy(cam.projectionMatrix);
 rMat.value.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
 // cắt bỏ phần dưới mặt nước (mặt phẳng near xiên)
 pl.normal.set(0,1,0);pl.constant=-WY;pl.applyMatrix4(vc.matrixWorldInverse);c4.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);
 const e=vc.projectionMatrix.elements;q4.set((sign(c4.x)+e[8])/e[0],(sign(c4.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
 c4.multiplyScalar(2/c4.dot(q4));e[2]=c4.x;e[6]=c4.y;e[10]=c4.z+1-.003;e[14]=c4.w;
 water.visible=false;R.setRenderTarget(rt);R.clear();R.render(scene,vc);
 R.setRenderTarget(null);water.visible=true;
}
function effects(dt,rdt,jx){
 const n=daylightN=daylight(rdt),o=ride||me,_=touch&&(hemi.intensity+=n*.16),fwx=sin(o.h),fwz=cos(o.h);
 for(const m of nightMats){m.opacity=n;m.visible=n>.02}
 shine.opacity=n*(.3+sin(t*4)*.08);fairLights(o,n,rdt);KM.win.emissiveIntensity=n*1.3;starM.opacity=n;starSky.position.copy(cam.position);sky.position.copy(cam.position);
 for(const c of clouds){c.position.x+=rdt*2.5;if(c.position.x>230)c.position.x=-230}
 spot.position.set(o.x+fwx*1.5,o.y+1.6,o.z+fwz*1.5);spot.target.position.set(o.x+fwx*14,o.y,o.z+fwz*14);spot.intensity=ride?n*2.2:0;
 const on=neon&&n>.3,v=ride===car?car:bike;
 neonM.color.setHSL(t*.1%1,1,.55);neonL.color.copy(neonM.color);neons.forEach(m=>m.visible=on);
 neonL.position.set(v.x,v.y+.4,v.z);neonL.intensity=on?2.5:0;
 if((ride===bike||ride===car)&&abs(jx)>.6&&abs(o.s)>8&&o.ground)for(let i=0;i<2;i++)dust.emit(o.x-fwx*1.5,o.y+.3,o.z-fwz*1.5,3,2,.9);
 const bs=abs(boat.s);
 if(bs>5){const bx=sin(boat.h),bz=cos(boat.h);for(let i=0;i<bs/(level>=3?12:5);i++){spray.emit(boat.x+bx*3.2,-1,boat.z+bz*3.2,bs*.35,4,.7);spray.emit(boat.x-bx*3.6,-1,boat.z-bz*3.6,bs*.25,6,.8)}}
 dust.step(dt);crowdT+=dt;if(frame&1){crowdStep(crowdT);crowdT=0}critters(dt);carousel.rotation.y+=dt*.5;wind.value=t;hammocks.forEach((g,i)=>g.rotation.x=sin(t*1.5+i)*.25);spark.step(dt);spray.step(dt);
 gunT-=rdt;gunM.visible=wi>0&&ride!==car;tracer.visible=wi>1&&gunT>.43;flash.visible=wi>1&&gunT>.43;flash.scale.setScalar(.6+max(0,gunT-.43)*14);shell.step(dt);
 rec*=Math.exp(-11*rdt);armK+=((wi>1&&!ride&&(aim||gunT>-.6)?1:wi===3&&ride&&gunT>0?1:0)-armK)*(1-Math.exp(-22*rdt));
 if(armK>.01){arms[1].rotation.x+=(-1.55-rec*.35-arms[1].rotation.x)*armK;elbows[1].rotation.x*=1-armK}
 if(wi<2&&gunT>.15){const u=(.5-gunT)/.35,k=u<.3?-u/.3*.45:u<.6?-.45+(u-.3)/.3*1.45:1-(u-.6)/.4,side=wi?1:combo%2;
  if(wi===0&&combo%3===0){legs[1].rotation.x=-1.7*k;knees[1].rotation.x=max(0,-k)*1.5}else{arms[side].rotation.x=-2*k-(wi?.6*max(0,-k):0);elbows[side].rotation.x=-1.3*(1-max(0,k));man.rotation.y+=(side?1:-1)*.35*k}}
}

