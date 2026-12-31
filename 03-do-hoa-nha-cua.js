<script>
(()=>{
const $=id=>document.getElementById(id);
if(!window.THREE){$('msg').style.opacity=1;$('msg').textContent='Không tải được Three.js. Hãy kiểm tra mạng rồi mở lại.';return}
const T=THREE,{sin,cos,abs,max,min,sign,hypot,random,PI}=Math,clamp=(v,a,b)=>max(a,min(b,v));
const touch=matchMedia('(pointer:coarse)').matches;addEventListener('contextmenu',e=>e.preventDefault());
const R=new T.WebGLRenderer({antialias:!touch});
R.setPixelRatio(min(devicePixelRatio,touch?1.1:1.25));if(!touch)R.domElement.style.filter='saturate(1.22) contrast(1.08) brightness(1.015)';document.body.prepend(R.domElement);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.outputEncoding=T.sRGBEncoding;R.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.5,400);
scene.background=new T.Color(0x83bfd2);scene.fog=new T.Fog(0x83bfd2,205,420);
scene.add(new T.HemisphereLight(0xdcecff,0x29351f,.72));
const sun=new T.DirectionalLight(0xffd8ad,1.35);sun.position.set(42,86,34);sun.castShadow=true;scene.add(sun);
const fillLight=new T.DirectionalLight(0x9cc8e8,.24);fillLight.position.set(-55,28,-38);scene.add(fillLight);
let rot=false;
function resize(){
 rot=matchMedia('(pointer:coarse)').matches&&innerHeight>innerWidth;
 const w=rot?innerHeight:innerWidth,h=rot?innerWidth:innerHeight,d=document.documentElement,y=document.body.style;
 d.classList.toggle('rot',rot);d.classList.toggle('land',w>h&&h<520);
 y.width=rot?w+'px':'';y.height=rot?h+'px':'';y.transform=rot?`translateX(${innerWidth}px) rotate(90deg)`:'';
 R.setSize(w,h);cam.aspect=w/h;cam.fov=cam.aspect<1?78:60;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

/* ===== Cảnh tĩnh: gom thành InstancedMesh cho nhẹ máy ===== */
const G={box:new T.BoxGeometry(1,1,1),cyl:new T.CylinderGeometry(.5,.5,1,14),cone:new T.ConeGeometry(.5,1,14),ball:new T.SphereGeometry(.5,12,9),
 torso:new T.CylinderGeometry(.5,.38,1,16),limb:new T.CylinderGeometry(.5,.36,1,10),ring:new T.TorusGeometry(.5,.16,8,20).rotateX(PI/2),frond:new T.PlaneGeometry(1,1,1,8).rotateX(-PI/2)};
for(let q=G.frond.attributes.position,i=0;i<q.count;i++)q.setY(i,-((q.getZ(i)+.5)**2)*.6);G.frond.computeVertexNormals();
G.hip=new T.ConeGeometry(.7071,1,4).rotateY(PI/4).toNonIndexed();G.hip.computeVertexNormals();
G.tire=new T.TorusGeometry(.36,.13,8,20).rotateY(PI/2);
const rv=[];for(let i=0;i<7;i++){const a=i*2.4,x=sin(a)*.25,z=cos(a)*.25;rv.push(x-.06,0,z,x+.06,0,z,x*2.4,.8+(i%3)*.15,z*2.4)}
G.rice=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(rv,3));G.rice.computeVertexNormals();
/* ===== Vân bề mặt vẽ bằng Canvas ===== */
function grime(g){
 for(let i=0;i<70;i++){const x=random()*256,y=random()*256,r=8+random()*40,col=random()<.6?'50,38,24':'255,248,230';
  for(const dx of[-256,0,256])for(const dy of[-256,0,256]){const q=g.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r);q.addColorStop(0,`rgba(${col},.11)`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(x+dx-r,y+dy-r,r*2,r*2)}}
 for(let i=0;i<9000;i++){g.fillStyle=i&1?'rgba(0,0,0,.13)':'rgba(255,255,255,.11)';g.fillRect(random()*256,random()*256,.7,.7)}
}
function mk(base,draw){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),f=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};g.scale(2,2);f(base,0,0,256,256);draw(f,g);if(base[0]==='#')grime(g);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=touch?2:4;return t}
const speck=(f,n,cols,w=3,h=3)=>{for(let i=0;i<n;i++)f(cols[i%cols.length],random()*256,random()*256,1+random()*w,1+random()*h)};
const TX={
 paver:mk('#777b78',f=>{for(let y=0,j=0;y<256;y+=32,j++)for(let x=-32;x<256;x+=32){let ox=x+(j%2)*16;f('#454b49',ox,y,32,32);f(['#777b78','#85837b','#696f6c'][j%3],ox+1,y+1,30,29);f('rgba(25,30,28,.32)',ox+2,y+2,28,2);f('rgba(220,214,194,.12)',ox+3,y+5,24,1)}speck(f,1700,['#454a47','#a8aaa0','#626965','rgba(30,35,32,.45)'],2,3)}),
 noise:mk('#777d7b',f=>{speck(f,4200,['#4b514f','#aeb3ad','#d0cec3','#626966'],2,2)}),
 wood:mk('#6c5039',f=>{for(let x=0;x<256;x+=32){f('#39291f',x,0,3,256);f('rgba(208,164,111,.22)',x+4,0,2,256);for(let y=8;y<256;y+=24)f('rgba(35,23,16,.20)',x+5,y,23,1)}speck(f,1300,['#3e2b20','#9b7650','#c09a6c'],2,18)}),
 brick:mk('#895b4b',f=>{for(let y=0,j=0;y<256;y+=18,j++)for(let x=-32;x<256;x+=36){let ox=x+(j%2)*18;f('#403a34',ox,y,34,16);f(['#985f4b','#a96b53','#805344','#b17a60'][((x/36+j+40)%4)|0],ox+1,y+1,32,14);f('rgba(230,180,145,.18)',ox+2,y+2,25,1)}speck(f,1100,['#51483f','#c18b6d','#6c5549'],2,3)}),
 plaster:mk('#b9b4a5',f=>{speck(f,2600,['#8e8b80','#d7d0bf','#a6a294','#c8c1b1'],3,4);speck(f,65,['rgba(58,72,48,.28)','rgba(95,73,53,.24)'],8,18);for(let i=0;i<28;i++){let x=random()*256,y=random()*256;f('rgba(65,61,51,.16)',x,y,1,8+random()*22)}}),
 tin:mk('#646d70',f=>{for(let x=0;x<256;x+=16){f('#343d41',x,0,2,256);f('#899397',x+3,0,7,256);f('rgba(220,225,220,.24)',x+4,0,1,256)}speck(f,350,['rgba(120,65,38,.65)','rgba(45,48,47,.5)','rgba(195,150,105,.35)'],3,8);}),
 tile:mk('#985d43',f=>{for(let y=0;y<256;y+=22)for(let x=0;x<256;x+=18){f('#49362e',x,y,18,21);f(['#a8664b','#b87455','#8d513d','#c0805e'][(x/18+y/22)%4],x+1,y+1,16,18);f('rgba(240,190,145,.25)',x+3,y+3,10,2);f('#49372e',x,y+19,18,3)}speck(f,380,['rgba(50,37,30,.3)','rgba(245,190,145,.2)'],3,4)}),
 concrete:mk('#777b77',f=>{speck(f,3600,['#555b58','#9b9d93','#b4b1a4','#666d69'],2,3);speck(f,150,['rgba(55,74,49,.45)'],8,9)}),
 asphalt:mk('#343b3d',f=>{speck(f,5200,['#242a2c','#4d5555','#626967','#181f21'],2,3);for(let i=0;i<42;i++){let x=random()*256,y=random()*256;f('rgba(155,151,132,.12)',x,y,12+random()*40,1)}for(let i=0;i<18;i++){let x=random()*256,y=random()*256;f('rgba(20,25,26,.28)',x,y,18+random()*26,2)}}),
 grass:mk('#344b2c',f=>{speck(f,800,['#253b24','#53643a','#687344'],5,5);for(let i=0;i<7200;i++){let x=random()*256,y=random()*256;f(['#6f8047','#8a8b52','#263f27','#45683a','#a19a60'][i%5],x,y,1,2+random()*7)}}),
 dirt:mk('#76513b',f=>{speck(f,3100,['#493528','#9b6b4b','#b1845d','#5a4030'],3,3);for(let i=0;i<85;i++){let x=random()*256,y=random()*256;f('rgba(37,29,23,.22)',x,y,8+random()*28,1+random()*2)}speck(f,160,['#c5b18d','#6b6250'],3,3)}),
 cloth:mk('#b6aa91',f=>{for(let i=0;i<256;i+=3){f('rgba(0,0,0,.06)',i,0,1,256);f('rgba(255,255,255,.035)',0,i,256,1)}speck(f,180,['rgba(50,40,30,.12)'],2,2)}),
 scarf:mk('#d0c6ac',f=>{for(let i=0;i<256;i+=64){f('rgba(30,30,30,.55)',i,0,32,256);f('rgba(30,30,30,.55)',0,i,256,32)}}),
 stripe:mk('#d4c8b3',f=>{for(let i=0;i<256;i+=64)f('#a64a3b',i,0,32,256);speck(f,600,['rgba(0,0,0,.15)'])}),
 frond:mk('rgba(0,0,0,0)',(f,g)=>{g.strokeStyle='#a6b18a';g.lineWidth=6;for(let y=8;y<240;y+=10){const w=115*sin(y/256*3)+10;g.beginPath();g.moveTo(128-w,y+24);g.lineTo(128,y);g.lineTo(128+w,y+24);g.stroke()}f('#796b43',125,0,6,256)})
};;
 // Lớp chi tiết vật liệu: vết nứt nhỏ, thớ, vệt bẩn và biến thiên màu tự nhiên.
 // Giữ kích thước texture hiện có để không làm tăng đáng kể tải GPU trên điện thoại.
 const detailTexture=(key,paint)=>{
   const tex=TX[key]; if(!tex||!tex.image) return;
   const c=tex.image,ctx=c.getContext('2d'); paint(ctx,c.width,c.height);
   tex.needsUpdate=true;
 };
 // Bổ sung lớp vật liệu PBR giả lập: vệt mưa, rêu, xước kim loại và gạch nung.
 detailTexture('tile',(g,w,h)=>{
   for(let y=0;y<h;y+=22)for(let x=0;x<w;x+=18){
     g.strokeStyle='rgba(55,35,28,.22)';g.lineWidth=1;
     g.beginPath();g.moveTo(x+2,y+2);g.quadraticCurveTo(x+9,y-2,x+16,y+3);g.stroke();
     g.fillStyle='rgba(255,235,215,.12)';g.fillRect(x+4,y+3,2,10);
   }
   for(let i=0;i<95;i++){const x=random()*w,y=random()*h;
     g.fillStyle='rgba(55,75,42,.10)';g.beginPath();g.ellipse(x,y,2+random()*5,1+random()*3,random(),0,PI*2);g.fill();}
 });
 detailTexture('tin',(g,w,h)=>{
   for(let x=8;x<w;x+=16){g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}
   for(let i=0;i<140;i++){const x=random()*w,y=random()*h;
     g.strokeStyle=i%2?'rgba(55,48,40,.12)':'rgba(255,255,255,.18)';
     g.beginPath();g.moveTo(x,y);g.lineTo(x+2+random()*9,y+random()*2);g.stroke();}
 });
 detailTexture('grass',(g,w,h)=>{
   for(let i=0;i<1500;i++){const x=random()*w,y=random()*h;
     g.strokeStyle=['rgba(26,55,22,.22)','rgba(220,202,112,.18)','rgba(255,255,220,.13)'][i%3];
     g.lineWidth=.5+random()*1.1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+random()*4-2,y-4-random()*9,x+random()*6-3,y-5-random()*13);g.stroke();}
 });
 detailTexture('dirt',(g,w,h)=>{
   for(let i=0;i<380;i++){const x=random()*w,y=random()*h,r=.5+random()*2.4;
     g.fillStyle=i%2?'rgba(45,27,18,.20)':'rgba(255,204,151,.18)';
     g.beginPath();g.ellipse(x,y,r*1.8,r,random(),0,PI*2);g.fill();}
   for(let i=0;i<18;i++){const x=random()*w,y=random()*h;
     g.strokeStyle='rgba(70,43,28,.14)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+random()*28-14,y+random()*12);g.stroke();}
 });
 detailTexture('asphalt',(g,w,h)=>{
   for(let i=0;i<34;i++){
     const x=random()*w,y=random()*h;
     g.strokeStyle=i%3?'rgba(35,38,40,.22)':'rgba(235,231,218,.13)';
     g.lineWidth=1+random()*2;g.beginPath();g.moveTo(x,y);
     g.lineTo(x+(random()-.5)*42,y+(random()-.5)*30);
     g.lineTo(x+(random()-.5)*68,y+(random()-.5)*46);g.stroke();
   }
   for(let i=0;i<12;i++){const x=random()*w,y=random()*h;
     g.fillStyle='rgba(40,39,35,.10)';g.beginPath();g.ellipse(x,y,8+random()*22,3+random()*8,random(),0,PI*2);g.fill();}
 });
 detailTexture('concrete',(g,w,h)=>{
   for(let i=0;i<42;i++){const x=random()*w,y=random()*h;
     g.strokeStyle='rgba(65,63,57,.15)';g.lineWidth=.7+random()*1.5;
     g.beginPath();g.moveTo(x,y);g.lineTo(x+random()*26-13,y+random()*26-13);g.stroke();}
   for(let y=0;y<h;y+=h/8){g.strokeStyle='rgba(70,70,65,.10)';g.lineWidth=1;g.beginPath();g.moveTo(0,y);g.lineTo(w,y+random()*3);g.stroke();}
 });
 detailTexture('plaster',(g,w,h)=>{
   for(let i=0;i<65;i++){const x=random()*w,y=random()*h;
     const r=4+random()*19;g.fillStyle=i%2?'rgba(105,87,65,.055)':'rgba(255,255,245,.10)';
     g.beginPath();g.ellipse(x,y,r,r*(.3+random()*.6),random(),0,PI*2);g.fill();}
   for(let i=0;i<20;i++){const x=random()*w,y=random()*h;
     g.strokeStyle='rgba(75,67,55,.13)';g.lineWidth=.6;g.beginPath();g.moveTo(x,y);
     g.lineTo(x+random()*8-4,y+12+random()*22);g.stroke();}
 });
 detailTexture('wood',(g,w,h)=>{
   for(let i=0;i<100;i++){const y=random()*h,x=random()*w;
     g.strokeStyle=i%4?'rgba(75,48,27,.14)':'rgba(255,231,195,.18)';
     g.lineWidth=.5+random()*1.4;g.beginPath();g.moveTo(x,y);
     g.bezierCurveTo(x+12,y-3,x+25,y+4,x+50,y+random()*5-2);g.stroke();}
   for(let i=0;i<12;i++){const x=random()*w,y=random()*h;
     g.strokeStyle='rgba(65,42,25,.22)';g.lineWidth=1;g.beginPath();g.ellipse(x,y,5,2,0,0,PI*2);g.stroke();}
 });
 detailTexture('tin',(g,w,h)=>{
   for(let x=0;x<w;x+=32){g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;
     g.beginPath();g.moveTo(x+3,0);g.lineTo(x+3,h);g.stroke();
     g.strokeStyle='rgba(35,38,40,.16)';g.beginPath();g.moveTo(x+8,0);g.lineTo(x+8,h);g.stroke();}
   for(let i=0;i<80;i++){g.fillStyle='rgba(60,48,38,.10)';g.beginPath();
     g.arc(random()*w,random()*h,1+random()*2,0,PI*2);g.fill();}
 });
 detailTexture('tile',(g,w,h)=>{
   for(let y=0;y<h;y+=44)for(let x=0;x<w;x+=36){
     g.strokeStyle='rgba(65,42,33,.22)';g.lineWidth=1.4;
     g.strokeRect(x+1,y+1,33,41);
     g.strokeStyle='rgba(255,239,221,.20)';g.beginPath();
     g.moveTo(x+4,y+5);g.lineTo(x+29,y+5);g.stroke();}
 });
 detailTexture('grass',(g,w,h)=>{
   for(let i=0;i<1600;i++){const x=random()*w,y=random()*h;
     g.strokeStyle=['rgba(28,55,19,.30)','rgba(180,177,88,.25)','rgba(95,125,45,.34)'][i%3];
     g.lineWidth=.7+random()*1.2;g.beginPath();g.moveTo(x,y);
     g.quadraticCurveTo(x+random()*5-2,y-4,x+random()*8-4,y-7-random()*7);g.stroke();}
 });
 detailTexture('dirt',(g,w,h)=>{
   for(let i=0;i<350;i++){const x=random()*w,y=random()*h;
     g.fillStyle=i%2?'rgba(45,29,20,.18)':'rgba(235,190,145,.18)';
     g.beginPath();g.ellipse(x,y,1+random()*4,.7+random()*2,random(),0,PI*2);g.fill();}
 });
// k > 0: trải vân theo tọa độ thế giới để tường, đất không bị kéo giãn
function std(t,k,o){const m=new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.14,roughness:.84,metalness:.025,...o});
 if(k)m.onBeforeCompile=s=>{s.uniforms.uk={value:k};s.vertexShader='uniform float uk;\n'+s.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>
 vec4 wp=vec4(transformed,1.);vec3 wn=objectNormal;
 #ifdef USE_INSTANCING
 wp=instanceMatrix*wp;wn=mat3(instanceMatrix)*wn;
 #endif
 wp=modelMatrix*wp;wn=abs(normalize(wn));
 vUv=(wn.y>.6?wp.xz:wn.x>wn.z?wp.zy:wp.xy)*uk;`)};
 return m;
}
function ao(m){const prev=m.onBeforeCompile;m.customProgramCacheKey=()=>'ao'+prev.toString();m.onBeforeCompile=s=>{prev.call(m,s);s.vertexShader='varying float vH;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vH=position.y+.5;');
 s.fragmentShader='varying float vH;\n'+s.fragmentShader.replace('#include <aomap_fragment>','float occ=mix(.45,1.,smoothstep(0.,.55,vH));reflectedLight.indirectDiffuse*=occ;reflectedLight.directDiffuse*=mix(1.,occ,.35);')};return m}
const KM={paver:std(TX.paver,.4),grass:std(TX.grass,.09),dirt:std(TX.dirt,.25),asphalt:std(TX.asphalt,.25),concrete:std(TX.concrete,.25),wood:std(TX.wood,.3),brick:std(TX.brick,.3),plaster:std(TX.plaster,.22),
 tin:std(TX.tin,.35,{roughness:.85,metalness:.08}),tile:std(TX.tile,.35),noise:std(TX.noise,.4),cloth:std(TX.cloth,.5),stripe:std(TX.stripe,.12),
 frond:std(TX.frond,0,{alphaTest:.45,side:T.DoubleSide}),inox:std(TX.noise,0,{roughness:.7,metalness:.4}),win:std(TX.noise,0,{color:0x35454c,emissive:0xffc66a,emissiveIntensity:0,roughness:.6}),
 rice:new T.MeshStandardMaterial({side:T.DoubleSide,roughness:1})};
const wind={value:0},seeFade={value:0};
for(const m of[KM.frond,KM.wood]){const prev=m.onBeforeCompile,key='see'+prev.toString()+(m===KM.frond);m.customProgramCacheKey=()=>key;
 m.onBeforeCompile=(s,r)=>{prev.call(m,s,r);s.uniforms.seeFade=seeFade;s.fragmentShader='uniform float seeFade;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n if(length(vViewPosition)<seeFade&&(mod(gl_FragCoord.x,2.)>1.||mod(gl_FragCoord.y,2.)>1.))discard;')}}
KM.rice.onBeforeCompile=s=>{s.uniforms.wt=wind;s.vertexShader='uniform float wt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x+=sin(wt*2.+instanceMatrix[3].x*.25+instanceMatrix[3].z*.3)*.22*position.y;')};
const batch=[];let cur=0;
const KC={0x5da836:'grass',0x44484c:'asphalt',0x9b9d98:'concrete',0x8a6038:'concrete',0x7d7f7a:'concrete',0x9a6b3f:'wood',0x6b4526:'wood',0x8c6a45:'wood',0x7a5a39:'wood',0x7a4f2a:'wood'},TINT={0x44484c:0x4a4d52,0x8a6038:0x8f9a7e};
const add=(t,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{const k=cur||KC[c]||'noise';batch.push([t,k,k==='grass'?0xffffff:TINT[c]||c,x,y,z,sx,sy,sz,rx,ry,rz])};
const addK=(k,...a)=>{cur=k;add(...a);cur=0};

const lamps=[];
// Đất, bờ sông, đường
for(const s of [-1,1]){
 add('box',0x5da836,0,-2,s*107.5,520,4,185);
 add('box',0x8a6038,0,-1,s*15,520,1.9,.5);
 add('box',0x44484c,0,.02,s*36,520,.08,8);
 add('box',0x44484c,0,.03,s*113,8,.09,166);
 for(let x=-256;x<260;x+=8){for(const d of[-2,2])add('box',0xf4f4ee,x,.09,s*36+d,3,.02,.14);}
 for(const d of[-3.7,3.7])add('box',0xf4f4ee,0,.085,s*36+d,520,.02,.12);
 for(const d of[-4.9,4.9])addK('paver','box',0xffffff,0,.08,s*36+d,520,.1,1.8);
 for(let x=-240;x<=240;x+=12)if(abs(x)>12){addK('concrete','box',0xd8d8d0,x,.15,s*36,9,.3,.5);add('ball',0x3f7a34,x,.55,s*36,1.2,.6,.5)}
 for(let x=-228;x<=228;x+=24){const z=s*41.6;addK('concrete','cyl',0xb8b6ae,x,4,z,.34,8,.34);add('box',0x55585c,x,7.6,z,.12,.12,1.6);
  for(const d of[-.6,0,.6])add('box',0x151515,x+12,7.5,z+d*.8,24,.03,.03);add('box',0x777c80,x,6.6,z-s*1.1,.1,.1,2.2);add('box',0xeef4ff,x,6.5,z-s*2.2,.4,.14,.7);lamps.push([x,6.35,z-s*2.2,0xdcecff])}
}
// Cầu dốc
const bridgeH=z=>{const a=abs(z);return a<=8?5:a<30?5*(30-a)/22:0};
const tilt=Math.atan(5/22),len=hypot(22,5);
add('box',0x9b9d98,0,4.75,0,8.6,.5,16);
for(const s of [-1,1]){
 add('box',0x9b9d98,0,2.27,s*19,8.6,.5,len,s*tilt);
 for(const x of [-4.2,4.2]){
  add('box',0x8d969e,x,6,0,.25,.2,16);
  add('box',0x8d969e,x,3.5,s*19,.25,.2,len,s*tilt);
  for(let z=1;z<30;z+=3.5)add('box',0xe8e2d0,x,bridgeH(z)+.5,s*z,.25,1,.25);
 }
 for(const x of [-3,3])add('cyl',0x7d7f7a,x,1,s*9,1,7.4,1);
}
// Bến xuồng
add('box',0x9a6b3f,14.5,-.15,13,4,.3,4.4);
for(const x of [13,16])add('cyl',0x6b4526,x,-1,11.2,.4,2,.4);
// Nhà miền Tây: mỗi căn một kiểu
const walls=[],hammocks=[],pick=a=>a[random()*a.length|0];
const hamG=new T.TorusGeometry(1,.05,4,12,PI),hamM=std(TX.scarf,0,{color:0x5a9a6a});
['plaster','brick','wood','tin','tile'].forEach(k=>ao(KM[k]));
const rm={},RM=(k,c)=>rm[k+c]||(rm[k+c]=ao(std(TX[k],.35,{color:c,side:T.DoubleSide})));
const gab=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,0,1,0],3));gab.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));gab.computeVertexNormals();
function mesh(p,g,m,x,y,z,sx,sy,sz,rz=0){const q=new T.Mesh(g,m);q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.rotation.z=rz;q.castShadow=q.receiveShadow=true;p.add(q);return q}
function generateMekongHouse(x,z,i){
 const roadZ=z<0?-36:36,f=Math.sign(roadZ-z)||1,w=8.6+random(),d=abs(z)<36?12:14,h=3.2,fr=z+f*d/2,two=i%6===5;
 const wc=pick([0xf6f3ea,0xf1e6cf,0xe6e8e4,0xf2ddc8]),rc=pick([0x8a2f24,0x333e4a,0x6a302a,0x24505c]),sd=i%2?1:-1;
 // v: ngang nhà, u: tính từ mặt tiền ra sau
 const Z=u=>fr-f*u,B=(k,c,v,y,u,sx,sy,sz,solid)=>{addK(k,'box',c,x+v,y,Z(u),sx,sy,sz);if(solid)walls.push([x+v,Z(u),sx/2+.15,sz/2+.15])};
 B('paver',0xe8e4dc,0,.05,d/2,w,.1,d);B('paver',0xffffff,0,.06,-1.5,w+.6,.1,3);
 // Sân/lối vào kéo về phía con đường gần nhất để mặt tiền các nhà ven sông hướng ra đường.
 B('paver',0xd8d3c8,0,.055,-4.8,w*.72,.08,3.5);
 for(const a of[-1,1]){B('plaster',wc,a*w/2,h/2,d/2,.22,h,d,1);B('plaster',wc,a*(w/4+.5),h/2,0,w/2-1,h,.22,1);
  for(const u of[2.3,6.4,d-2]){B('noise',0x34383c,a*w/2,1.7,u,.28,1.4,1.7);B('win',0xffffff,a*w/2,1.7,u,.3,1.2,1.5);B('noise',0x34383c,a*w/2,1.7,u,.32,1.2,.08)}
  B('noise',0x34383c,a*2.8,1.6,0,1.8,1.5,.28);B('win',0xffffff,a*2.8,1.6,0,1.6,1.3,.3);lamps.push([x+a*2.8,1.6,fr+f*.4,0xffd9a0]);
  B('plaster',0xf8f6f0,sd*w*.2+a*w*.28,1.9,-2.1,.26,2.4,.26);B('brick',0x8a827a,sd*w*.2+a*w*.28,.4,-2.1,.5,.8,.5);B('brick',0x8a827a,a*(w/4+.5),.4,-.08,w/2-1,.8,.14);B('noise',0x22262a,a*(w/4+.9),.6,-2.9,w/2-1.8,1,.08)}
 B('plaster',wc,0,2.8,0,2,.8,.22);B('plaster',wc,0,h/2,d,w,h,.22,1);B('plaster',0xf8f6f0,sd*w*.2,3.15,-2.1,w*.62,.22,.3);
 lamps.push([x,2.9,Z(2.5),0xfff4dc]);
 // mái tôn/ngói hai mái dốc về hai bên: tách riêng để ẩn khi vào nhà
 const roof=new T.Group(),m=RM('tile',rc),wm=RM('plaster',wc),trim=RM('plaster',0xfbfaf6),dk=RM('noise',0x2c3034);
 // một lớp mái Thái: hai mái dốc, đầu hồi, diềm trắng, nóc
 const tier=(cx,top,u0,u1,hw,an)=>{const rise=hw*Math.tan(an),sl=hw/Math.cos(an),um=(u0+u1)/2,gw=2*hw-1;
  for(const a of[-1,1]){mesh(roof,G.box,m,cx+a*hw/2,top+rise/2,Z(um),sl,.16,u1-u0,-a*an);
   for(const e of[u0,u1])mesh(roof,G.box,trim,cx+a*hw/2,top+rise/2-.08,Z(e),sl,.3,.14,-a*an)}
  for(const e of[u0+.45,u1-.45]){mesh(roof,gab,wm,cx,top,Z(e),gw,gw/2*Math.tan(an),1);mesh(roof,G.box,dk,cx,top+rise*.38,Z(e),.8,.5,.08)}
  mesh(roof,G.box,dk,cx,top+rise+.08,Z(um),.3,.22,u1-u0+.1)};
 let top=h,u0=.6,u1=d+.6;
 if(two){mesh(roof,G.box,wm,x,h+1.4,Z(3),w,2.8,6);for(const v of[-2.4,0,2.4]){mesh(roof,G.box,dk,x+v,h+1.5,Z(-.02),1.6,1.6,.08);mesh(roof,G.box,KM.win,x+v,h+1.5,Z(-.06),1.4,1.4,.08)}
  mesh(roof,G.box,RM('concrete',0x8a8e92),x,h+.1,Z((d+6)/2),w+.3,.2,d-6);top=h+2.8;u0=-.6;u1=6.6}
 tier(x,top,u0,u1,w/2+.8,.55);
 if(!two)tier(x-sd*w*.12,h+.25,d*.55,d+1,w*.36,.6);
 tier(x+sd*w*.2,h,-2.6,3,w*.31+.4,.58);
 mesh(roof,G.box,RM('plaster',0xe9e4d8),x,h+.02,z,w,.06,d).castShadow=false;
 // Hiên nhà có mái che, cột đỡ, cửa gỗ chia pano và bậc tam cấp.
 const face=Z(-2.55),frontY=.08;
 mesh(roof,G.box,RM('wood',0x70462d),x+sd*w*.18,1.12,face,.92,2.05,.16);
 mesh(roof,G.box,RM('wood',0x9a7048),x+sd*w*.18,1.12,face+f*.095,.72,1.72,.035);
 for(const dx of[-.25,.25])mesh(roof,G.box,RM('wood',0x4c3020),x+sd*w*.18+dx,1.12,face+f*.12,.035,1.68,.028);
 mesh(roof,G.box,RM('inox',0xb8a78b),x+sd*w*.18+.32,1.05,face+f*.15,.045,.09,.035);
 mesh(roof,G.box,RM('concrete',0xb9b4aa),x,2.8,Z(-2.55),w*.72,.18,2.35);
 mesh(roof,G.box,RM('plaster',0xf6f0e6),x,2.68,Z(-3.72),w*.76,.12,.12);
 for(const dx of[-w*.31,w*.31]){
   mesh(roof,G.box,RM('concrete',0xb8b4aa),x+dx,1.38,Z(-3.55),.18,2.76,.18);
   mesh(roof,G.box,RM('plaster',0xf3eee4),x+dx,2.75,Z(-3.55),.28,.14,.28);
 }
 for(let step=0;step<3;step++)mesh(roof,G.box,RM('concrete',0xb7b2a8),x+sd*w*.18,.16+step*.12,Z(-2.9-step*.32),1.45-step*.12,.18,.42);
 // Viền mái, máng xối và các thanh ngói nổi giúp mái bớt phẳng.
 for(const side of[-1,1]){
   mesh(roof,G.box,RM('plaster',0xf6eee0),x+side*(w/2+.78),h+.35,z,.12,.18,d+1.8);
   mesh(roof,G.cyl,RM('inox',0x777b7d),x+side*(w/2+.82),h+.18,Z(d+.2),.07,d+.4,.07,PI/2);
 }
 for(let row=0;row<3;row++)for(let col=-3;col<=3;col++)
   mesh(roof,G.box,m,x+col*.92,h+.22+row*.035,Z(1.4+row*1.8),.88,.045,.34,.04);
 bake(roof); // gộp chi tiết theo vật liệu để giảm draw-call trên điện thoại
 scene.add(roof);
 const leaves=[-1,1].map(a=>{const g=new T.Group();g.position.set(x+a,0,fr);mesh(g,G.box,RM('noise',0x34383c),-a*.5,1.2,0,.98,2.4,.08);mesh(g,G.box,KM.win,-a*.5,1.45,0,.7,1.6,.1);scene.add(g);return g});
 return{x,z,w,d,fr,f,roof,leaves,open:0};
}
const houses=[];
for(const s of[1,-1])for(let x=-230;x<=230;x+=17){if(abs(x)<14||s>0&&x>2&&x<30)continue;houses.push(generateMekongHouse(x+random()*3,s*22,houses.length))}
for(let x=-216;x<=216;x+=24)if(abs(x)>18)houses.push(generateMekongHouse(x,-54,houses.length+1));
// Đèn đường, cột điện, dây cáp và miệng cống dọc tuyến đường chính.
for(let x=-228;x<=228;x+=38){
 for(const side of[-1,1]){
   const z=side*30.2;
   addK('concrete','cyl',0x777c80,x,3.25,z,.18,6.5,.18);
   addK('inox','box',0x333940,x,6.35,z,.12,.12,2.1);
   addK('noise','box',0xffe7b0,x,6.18,z+side*.9,.46,.18,.34);
   lamps.push([x,6.1,z+side*.9,0xffdba0]);
   for(let q=-1;q<=1;q++)addK('concrete','box',0x9b9d98,x+q*.6,.18,z+side*.9,.42,.18,.2);
 }
}
for(let x=-209;x<228;x+=38)for(const side of[-1,1])addK('wood','cyl',0x30343a,x+19,6.72,side*30.2,.018,38,.018,0,0,PI/2);
// Các thùng rác, chậu cây và biển chỉ đường nhỏ tạo nhịp cảnh quan.
for(const [x,z] of[[-205,29],[-164,-29],[-92,29],[-28,-29],[64,29],[148,-29],[210,29]]){
 addK('inox','cyl',0x52636a,x,.58,z,.48,1.16,.48);
 addK('concrete','cyl',0x27363d,x,.16,z,.5,.16,.5);
 addK('inox','cyl',0xc6c9c6,x,.98,z,.5,.08,.5);
 addK('grass','cyl',0x4a8b42,x+1.2,.28,z,.62,.45,.62);
 addK('grass','ball',0x5c9d4b,x+1.2,.62,z,.48,.55,.48);
}
function houseStep(o,dt){let inside=false;
 for(const h of houses){const dist=hypot(o.x-h.x,o.z-h.fr),inH=abs(o.x-h.x)<h.w/2&&abs(o.z-h.z)<h.d/2;
  h.roof.visible=!inH;inside=inside||inH;
  h.open+=((dist<3.5?1:0)-h.open)*min(1,dt*5);h.leaves.forEach((l,i)=>{l.visible=dist<70;l.rotation.y=(i?-1:1)*h.f*1.65*h.open})}
 return inside}
// Dừa
const trees=[];
function palm(x,z){
 const d=random()*6.28,l=random()*.22;let px=x,pz=z,y=0;
 for(let i=0;i<5;i++){add('cyl',i%2?0x8c6a45:0x7a5a39,px,y+.7,pz,.55-i*.05,1.5,.55-i*.05,l,d);px+=sin(d)*sin(l)*1.4;pz+=cos(d)*sin(l)*1.4;y+=1.35}
 for(let i=0;i<8;i++){const a=i*.785+d;addK('frond','frond',i%2?0x5f8a3a:0x7a9a45,px+sin(a)*1.7,y+.2,pz+cos(a)*1.7,1.5,1.5,3.6,.2,a)}
 for(let i=0;i<3;i++)add('ball',0x7c8b2a,px+sin(i*2.1)*.35,y-.3,pz+cos(i*2.1)*.35,.55,.6,.55);
 trees.push({x,z});
}
for(let i=0;i<900&&trees.length<220;i++){
 const x=random()*500-250,z=(random()<.5?-1:1)*(17+random()*170);
 if(abs(x)<27&&z>106&&z<157||z<-72||x>36&&x<118&&z>40&&z<90||x>-132&&x<-54&&z>40&&z<110||x>122&&x<158&&z>38&&z<74||x>38&&x<84&&z>106&&z<132||x>86&&x<250&&z>108&&z<186||x>2&&x<34&&z>13&&z<31||abs(z-104)<6||abs(x)<9||z>0&&(abs(x-16)<6&&z<24)||abs(abs(z)-36)<7||houses.some(h=>abs(x-h.x)<7&&abs(z-h.z)<11))continue;
 palm(x,z);
}
// Lục bình và bông súng
for(let i=0;i<70;i++){const x=random()*240-120,z=(random()<.5?-1:1)*(11+random()*3);if(abs(x-16)<9||abs(x)<6)continue;
 add('cyl',0x3f9a4a,x,-1.08,z,1.1,.08,1.1);if(i%3==0)add('cone',0xb98be0,x,-.8,z,.4,.5,.4)}

const market=[[-38,-6],[-48,5],[-58,-5],[-68,6]];
market.forEach(([x,z],i)=>{
 add('box',0x7a4f2a,x,-.95,z,4.6,.7,1.8);add('box',i%2?0xb5462f:0x3f7d6e,x-1,.3,z,2,.15,1.7);
 for(const a of[-1.9,-.1])add('cyl',0x5a3a1c,x+a,-.2,z,.12,1,.12);
 add('cyl',0xc9a96a,x+1.6,1,z,.12,4,.12);
 for(let k=0;k<3;k++)add('ball',[0xf29b26,0x5fbf3a,0xd93a3a,0xf2d23a][(i+k)%4],x+1.6,2.9-k*.5,z,.55,.5,.55);
});
for(const s of[-1,1])for(const x of[-4.7,4.7]){
 add('box',0xe8e2d0,x,6,s*9,.7,16,.9);
 for(const k of[-7,7,14]){const y=bridgeH(9+k)+.6;add('box',0xf4f1e4,x,(13+y)/2,s*(9+k/2),.1,.1,hypot(k,13-y),s*Math.atan2(13-y,k))}
}
// Đường đất đỏ và sỏi ven đường
addK('concrete','box',0xd8d6cc,0,.04,104,520,.06,8);
