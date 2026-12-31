/* ===== Đèn dây, người dân ===== */
const lg=new T.BufferGeometry(),lc=new T.Color();
lg.setAttribute('position',new T.Float32BufferAttribute(lamps.flatMap(l=>[l[0],l[1],l[2]]),3));
lg.setAttribute('color',new T.Float32BufferAttribute(lamps.flatMap(l=>{lc.setHex(l[3]);return[lc.r,lc.g,lc.b]}),3));
const lampM=new T.PointsMaterial({map:tex,size:1.8,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending});scene.add(new T.Points(lg,lampM));nightMats.push(lampM);
const npcs=[];
for(let i=0;i<68;i++){
 const g=new T.Group(),h=makeHuman(g,pick([0x7a4a2a,0x4a6a8a,0x8a3a4a,0xd8d0c0,0x3a6a4a,0x6a4a7a]),pick([0x24242a,0x4a4438,0x2a3448]),i%3),mkt=i<30;
 
 npcs.push({g,h,x:mkt?44+random()*66:-122+random()*60,z:mkt?pick([57,63,72]):pick([54,67,97]),lo:mkt?42:-122,hi:mkt?112:-64,d:random()<.5?-1:1,v:i%5?.8+random():0,p:random()*6,face:random()*6});
 const n=npcs[i];if(i>=44){n.z=pick([31.4,-31.4,40.8,-40.8]);n.x=random()*200-100;n.lo=-120;n.hi=120;n.v=.9+random()}
 Object.assign(n,{z0:n.z,st:0,hp:100,mean:random()<.3,cd:0,a:0,tm:0});g.rotation.order='YXZ';
}
for(const n of npcs){n.head=group(n.g,0,0,0);for(const m of[...n.g.children])if(m.isMesh&&m.position.y>=1.87)n.head.add(m);n.home={z0:n.z0,lo:n.lo,hi:n.hi,v:n.v};n.chat=0;n.ph=3}
const nappers=hammocks.filter((g,i)=>!(i%2)).map(g=>{const r=group(g,0,0,0);part(r,'limb',0x4a6a8a,0,-.52,0,.34,.75,.34,0,0,PI/2);part(r,'ball',0xc08460,.55,-.45,0,.32,.32,.32);part(r,'limb',0x24242a,-.65,-.52,0,.24,.7,.24,0,0,PI/2);return r});
/* Lịch sinh hoạt: 0 ra đồng, 1 nghỉ trưa, 2 đi chợ, 3 về xóm. Chỉ đổi chỗ khi ngoài tầm nhìn */
const chợMở=()=>hour>=.9||hour<.2;
const phase=()=>chợMở()?2:hour<.32?1:hour<.75?0:3;
function schedule(n,ph){
 if(n.st||hypot(n.x-cam.position.x,n.z-cam.position.z)<60)return;
 let x,z,H=n.home,lo=H.lo,hi=H.hi,v=H.v,z0=H.z0;
 if(ph===0){x=random()*200-100;z0=-76-random()*18;lo=x-6;hi=x+6;v=.5}
 else if(ph===1){const h=pick(houses);x=h.x+h.w/2+1;z0=h.z;lo=hi=x;v=0}
 else if(ph===2){x=44+random()*66;z0=pick([57,63,72]);lo=42;hi=112;v=.9}
 else x=lo+random()*(hi-lo);
 if(hypot(x-cam.position.x,z0-cam.position.z)<60)return;
 Object.assign(n,{x,z:z0,z0,lo,hi,v,ph,ready:0});
}
const byG=new Map();
for(const n of npcs){n.m=[];n.g.traverse(m=>{if(!m.isMesh)return;if(!byG.has(m.geometry))byG.set(m.geometry,[]);byG.get(m.geometry).push(m);n.m.push(m)})}
const crowd=[...byG].map(([geo,list])=>{const im=new T.InstancedMesh(geo,std(geo===G.ring?TX.scarf:TX.cloth,0),list.length);list.forEach((m,i)=>{im.setColorAt(i,m.material.color);m.userData={im,i}});im.frustumCulled=false;im.castShadow=true;im.userData.list=list;list.forEach(m=>m.userData.n=npcs.find(n=>n.m.includes(m)));scene.add(im);return im});
let shyT=0;const ZERO=new T.Matrix4().makeScale(0,0,0);
/* ===== NPC: né vật cản, chạy trốn thông minh ===== */
function findCover(n,o){
 let best=null,bd=1e9;
 for(const h of houses){
  if(hypot(h.x-n.x,h.z-n.z)>32)continue;
  const ux=h.x-o.x,uz=h.z-o.z,L=hypot(ux,uz)||1,off=max(h.w,h.d)/2+1.4;
  const cx=h.x+ux/L*off,cz=h.z+uz/L*off;
  if(blocked(n,cx,cz))continue;
  const d=hypot(cx-n.x,cz-n.z);
  if(d<bd){bd=d;best=[cx,cz]}
 }
 return best;
}
function clearAngle(n,want,v){const L=.8+v*.3;for(const off of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9,2.5,-2.5]){const a=want+off;if(!blocked(n,n.x+sin(a)*L,n.z+cos(a)*L))return a}return want}
function steerNPC(n,want,v,dt){if(n.hdT>0){n.hdT-=dt;return n.hd}const a=clearAngle(n,want,v);if(a!==want){n.hd=a;n.hdT=1.2}return a}
function crowdStep(dt){
 const o=ride||me,shunned=(heroes[hero].bi||0)>=3;
 const ph=phase();nappers.forEach(r=>r.visible=ph===1);
 npcs.forEach((n,i)=>{if(i>=44&&n.ph!==ph)schedule(n,ph)});
 for(const[i,n]of npcs.entries()){
  const inM=n.x>36&&n.x<118&&n.z>45&&n.z<82;
  if(!chợMở()&&n.st!==3&&(i<30&&!n.off||inM)){n.off=1;n.st=0;n.call=false;n.ph=-1;n.x=0;n.z=1000}
  if(n.off){if(!chợMở())continue;if(i<44){n.x=n.lo+random()*(n.hi-n.lo);n.z=n.z0;n.off=0;n.ready=0}else if(n.z<900)n.off=0;else continue}
  if(!n.st&&n.ready&&hypot(n.x-cam.position.x,n.z-cam.position.z)>90)continue;n.ready=1;
  let danger=false;
  for(const v of[ride&&ride!==boat?ride:null,...traffic]){if(!v||n.st===3)continue;const e=hypot(v.x-n.x,v.z-n.z),sp=v===ride?abs(v.s):v.v===0?0:11;
   if(e<1.8&&sp>6){if(v===ride){hurt(n,100,1.5);crime(1,'Tông người!')}else n.z=v.z+(n.z<v.z?-2:2)}else if(e<4&&sp>4)danger=true}
  const dp=hypot(o.x-n.x,o.z-n.z);let a=n.d*PI/2,v=danger?0:n.v;
  if(shunned&&!n.st&&!n.mean&&dp<7){a=Math.atan2(n.x-o.x,n.z-o.z);v=3;if(!arr&&t>shyT){shyT=t+10;say(pick(['Tránh xa thằng đó ra!','Nó mới ở Ủy ban về đó, đi lẹ đi','Đừng dây vô nó, mang họa à']))}}
  if(n.st===1){
   if(n.call){a=n.a;v=0}
   else{
    if(n.cover===undefined)n.cover=findCover(n,o);
    if(n.cover){const dx=n.cover[0]-n.x,dz=n.cover[1]-n.z;
     if(hypot(dx,dz)<.9){n.st=4;n.tm=10;n.cover=null;v=0;a=n.a}
     else{a=clearAngle(n,Math.atan2(dx,dz),6);n.a=a;v=6}
    }else{a=clearAngle(n,Math.atan2(n.x-o.x,n.z-o.z),6);n.a=a;v=6}
   }
   if(n.st===1&&(n.tm-=dt)<=0){n.st=0;n.cover=undefined}
  }
  if(n.st===4){v=0;a=n.a;if((n.tm-=dt)<=0){n.st=0;n.cover=undefined}}
  if(n.st===2){a=Math.atan2(o.x-n.x,o.z-n.z);if(ride&&abs(ride.s)>8&&dp<6){a=Math.atan2(n.x-o.x,n.z-o.z);v=5}else{a=clearAngle(n,a,4.4);v=dp>1.3?4.4:0}n.cd-=dt;if(dp<1.7&&n.cd<=0&&(!ride||abs(ride.s)<3)){n.cd=.9;hp-=9;noise(.2,.06)}if(dp>40)n.st=0}
  if(n.st===3){v=0;a=n.g.rotation.y;n.tm-=dt;if(dayN>(n.dead??-1)){n.st=0;n.hp=100;n.dead=undefined;n.x=n.lo+random()*(n.hi-n.lo);n.z=n.z0;n.tm=0}}
  n.chat-=dt;
  if(!n.st&&n.chat<-12&&random()<dt){const m=npcs.find(m=>m!==n&&!m.st&&m.chat<-12&&hypot(m.x-n.x,m.z-n.z)<2.5);if(m){n.chat=m.chat=4+random()*4;n.face=Math.atan2(m.x-n.x,m.z-n.z);m.face=n.face+PI}}
  const talk=!n.st&&n.chat>0&&!danger;if(talk)v=0;
  if(!n.st&&v)a=steerNPC(n,a,v,dt);
  if(v){const x=n.x+sin(a)*v*dt,z=n.z+cos(a)*v*dt;if(!blocked(n,x,z)){n.x=x;n.z=z}else if(n.st)n.a+=1.6;else n.d*=-1}
  if(!n.st){if(n.x>n.hi)n.d=-1;if(n.x<n.lo)n.d=1;n.z+=clamp(n.z0-n.z,-dt,dt)}
  n.p+=dt*v*3;n.amp=(n.amp??0)+((v?1:0)-(n.amp??0))*min(1,dt*8);const q=sin(n.p)*.6*n.amp,up=n.st===1&&!n.call?-2.9:0,hit=n.st===2&&n.cd>.65;
  n.h.legs.forEach((l,i)=>l.rotation.x=i?q:-q);n.h.knees.forEach((k,i)=>k.rotation.x=max(0,i?q:-q));n.h.arms.forEach((l,i)=>l.rotation.x=n.call&&!i?-2.4:up||(hit&&i?-1.7:i?-q:q));
  if(talk)n.h.arms[0].rotation.x=-.6+sin(t*4+n.p)*.35;
  const body=v||n.st?a:n.face,look=wrap(Math.atan2(o.x-n.x,o.z-n.z)-body);
  n.head.rotation.y+=((n.st<3&&dp<9&&abs(look)<1.9?clamp(look,-1.1,1.1):0)-n.head.rotation.y)*min(1,dt*6);
  if(n.st===3){}
  else if(!n.st&&wi>1&&dp<12&&dp>4){n.h.arms[0].rotation.x=-1.5;if(n.p%2<1)n.h.arms[1].rotation.x=-1.5}
  if(!n.st&&ride&&dp<2.8&&abs(ride.s)>2)n.trip=1.2;n.trip=max(0,(n.trip||0)-dt);
  if(n.st===3){if(n.kt===undefined){n.kt=t;n.ks=random()<.5?-1:1;n.thud=0}
   n.g.position.set(n.x,0,n.z);slump(n.g,n.h,t-n.kt,(n.ka??a)+PI,n.ks,.08-max(0,1-n.tm)*.5);
   if(!n.thud&&t-n.kt>.55){n.thud=1;for(let i=0;i<10;i++)dust.emit(n.x,.2,n.z,3,1,.7)}}
  else{if(n.kt!==undefined){n.kt=undefined;n.h.knees&&n.h.knees.forEach(q=>q.rotation.x=0)}
   const tg=v||n.st?a:n.face;n.yw=n.yw??tg;n.yw+=wrap(tg-n.yw)*min(1,dt*7);n.g.position.set(n.x,.08+abs(sin(n.p))*.03*(n.amp||0),n.z);n.g.rotation.order='XYZ';n.g.rotation.set(-min(.9,n.trip*2),n.yw,0)}
  n.g.updateMatrixWorld(true);

 }

 for(let i=cashes.length;i--;){const c=cashes[i];c.rotation.y+=dt*3;if(hypot(c.position.x-me.x,c.position.z-me.z)<1.5){const k=(2+random()*18|0)*1e4;heroes[hero].m+=k;say('Nhặt được '+k.toLocaleString('vi-VN')+'đ');scene.remove(c);cashes.splice(i,1)}}
 if(hp<=0){hp=100;tipClear();heroes[hero].m=Math.floor(heroes[hero].m*.9);wanted=0;ride=null;aim=false;Object.assign(me,obj(0,0,120,0));yaw=0;crawl=limp=legN=0;for(const n of npcs)if(n.st===2)n.st=0;say('Mất 10% tiền');big('GỤC NGÃ')}
}

/* ===== Vòng lặp ===== */
/* ===== Cá mập ===== */
const shark=group(scene);
part(shark,'ball',0x5d707c,0,0,0,1.1,.8,3.6);part(shark,'ball',0xdfe6e8,0,-.15,.2,.9,.55,3);
part(shark,'cone',0x4a5a66,0,.75,-.2,.22,1.2,.9,-.35);part(shark,'cone',0x4a5a66,0,.3,-2,.18,1.1,.7,-.8);
for(const k of[-1,1])part(shark,'ball',0x111111,k*.36,.1,1.35,.12,.12,.12);
shark.visible=false;let shT=0,shW=0;
function sharkStep(dt){
 const d=max(abs(me.x)-292,abs(me.z)-232),swim=!ride&&!fly&&me.wet&&d>0,q=shark.position;
 if(swim&&d>12&&!shW){shW=1;say('Bơi xa quá rồi, coi chừng cá mập! Quay vô bờ đi')}
 if(d<5)shW=0;
 if(!shark.visible){
  if(!swim||d<28)return;
  const ngang=abs(me.x)-292>abs(me.z)-232;
  q.set(me.x+(ngang?sign(me.x)*22:8),-1.75,me.z+(ngang?8:sign(me.z)*22));shark.visible=true;shT=0;say('CÁ MẬP!');
 }
 shT-=dt;
 const dx=me.x-q.x,dz=me.z-q.z,far=hypot(dx,dz),bo=!swim||d<15;
 if(bo&&far>18){shark.visible=false;return}
 const h=bo?Math.atan2(q.x,q.z):Math.atan2(dx,dz)+(shT>.7?PI:0),v=bo?9:shT>.7?4:6;
 q.x+=sin(h)*v*dt;q.z+=cos(h)*v*dt;q.y=-1.75+sin(t*4)*.08;shark.rotation.y=h+sin(t*8)*.1;
 if(!bo&&far<2.2&&shT<=0){shT=1.8;hp-=35;shake=.5;noise(.2,.3);say('Cá mập cắn! Bơi vô bờ lẹ!')}
}
const clock=new T.Clock(),camPos=new T.Vector3(),want=new T.Vector3();
function critterGeo(parts){const P=[],N=[],C=[],c=new T.Color();for(const[col,w,h,d,x,y,z]of parts){const g=new T.BoxGeometry(w,h,d).toNonIndexed().translate(x,y,z);c.setHex(col);P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++)C.push(c.r,c.g,c.b)}
 const g=new T.BufferGeometry();[['position',P],['normal',N],['color',C]].forEach(([k,a])=>g.setAttribute(k,new T.Float32BufferAttribute(a,3)));return g}
const bird=(body,head,beak)=>[[body,.3,.26,.46,0,.3,0],[head,.18,.2,.18,0,.55,.22],[beak,.1,.06,.14,0,.53,.37],[beak,.04,.17,.04,-.08,.08,0],[beak,.04,.17,.04,.08,.08,0]];
const flock=(parts,n,spot,type)=>{const im=new T.InstancedMesh(critterGeo(parts),new T.MeshStandardMaterial({vertexColors:true}),n);im.castShadow=true;im.frustumCulled=false;scene.add(im);
 return{im,type,list:Array.from({length:n},(_,i)=>{const[x,z]=spot(i);return{x,z,hx:x,hz:z,h:random()*6.3,v:0,tm:0}})}};
const flocks=[
 flock(bird(0xf2efe4,0xf2efe4,0xf0a020),36,i=>[(i<18?-25:30)+random()*9,-80-random()*8],'vit'),
 flock(bird(0xa85a28,0xc07030,0xf0c030),18,i=>{const h=houses[i%houses.length];return[h.x+h.w/2+1+random(),h.z+random()*2]},'ga'),
 flock([[0xb07a40,.34,.34,.8,0,.5,0],[0xb07a40,.3,.3,.32,0,.76,.48],[0x3a2a1a,.16,.12,.16,0,.72,.68],[0x8a5a2a,.07,.3,.07,0,.76,-.44],...[-.12,.12].flatMap(x=>[-.3,.3].map(z=>[0x8a5a2a,.09,.36,.09,x,.18,z]))],4,i=>{const h=houses[(i*5+2)%houses.length];return[h.x-h.w/2-1.5,h.z]},'cho')];
const dummy=new T.Object3D();let barkT=0;
function critters(dt){
 const o=ride||me;barkT-=dt;
 for(const f of flocks){f.list.forEach((a,i)=>{
  const d=hypot(a.x-o.x,a.z-o.z),dog=f.type==='cho';
  if(d>90&&a.init)return;a.init=1;
  if(d<(ride?10:4.5)&&(!dog||ride)){a.h=Math.atan2(a.x-o.x,a.z-o.z)+random()*.8-.4;a.v=4.5;a.tm=1.2}
  else if(dog&&d<12){a.h=Math.atan2(o.x-a.x,o.z-a.z);a.v=d>2.5?2.6:0;if(barkT<=0&&d<6){barkT=7;say('Gâu! Gâu!')}}
  else if((a.tm-=dt)<=0){a.tm=1+random()*3;a.v=random()<.5?0:.6;a.h=hypot(a.x-a.hx,a.z-a.hz)>6?Math.atan2(a.hx-a.x,a.hz-a.z):random()*6.3}
  if(a.v){const x=a.x+sin(a.h)*a.v*dt,z=a.z+cos(a.h)*a.v*dt;if(!blocked(a,x,z)){a.x=x;a.z=z}else a.h+=1.8}
  dummy.position.set(a.x,.05+(a.v?abs(sin(t*a.v*4+i))*.07:0),a.z);dummy.rotation.y=a.h;dummy.updateMatrix();f.im.setMatrixAt(i,dummy.matrix)});
  f.im.instanceMatrix.needsUpdate=true}
}
const cv2=document.createElement('canvas');cv2.width=cv2.height=128;{const g=cv2.getContext('2d');g.fillStyle='#24404e';g.fillRect(0,0,128,128);g.strokeStyle='#e8f4ff';for(let i=0;i<14;i++){g.beginPath();g.moveTo(64,64);g.lineTo(64+cos(i*.45)*30+random()*14,64+sin(i*.45)*30);g.lineTo(cos(i*.45)*90+64,sin(i*.45)*90+64);g.stroke()}}
const ct=new T.CanvasTexture(cv2);ct.wrapS=ct.wrapT=T.RepeatWrapping;
const cracked=std(ct,0,{bumpScale:0,roughness:.25,metalness:.4});
function damage(v){
 const hit=v.dm>=35&&!v.dead;if(hit===!!v.broke||v.dead)return;v.broke=hit;
 meshOf(v).traverse(m=>{if(!m.isMesh)return;
  if(hit&&m.material===vGlass){m.userData.o=vGlass;m.material=cracked}else if(!hit&&m.material===cracked)m.material=vGlass;
  if(m.material===mats[0x111214]&&!m.position.lengthSq()){
   if(hit){const g=m.geometry.clone(),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getZ(i)>0&&p.getX(i)<.2)p.setY(i,p.getY(i)*.65);m.userData.g=m.geometry;m.geometry=g}
   else if(m.userData.g)m.geometry=m.userData.g}});
 if(hit){for(let i=0;i<25;i++)spray.emit(v.x,(v.y||0)+1.3,v.z,5,4,.6);noise(.25,.35)}
}
const slope=v=>abs(v.x)<4.3&&abs(v.z)>8&&abs(v.z)<30&&v.y>.05?sign(v.z)*tilt*cos(v.h):0;
function airPitch(v,dt){const want=v.ground?slope(v):-Math.atan2(v.vy||0,max(abs(v.s),6))*(v.s<0?-1:1);v.pt=(v.pt||0)+(want-(v.pt||0))*min(1,dt*8);return v.pt}
/* ===== Cảm giác chơi ===== */
const ui=css=>{const d=document.createElement('div');d.style.cssText='position:fixed;pointer-events:none;'+css;document.body.appendChild(d);return d};
const vig=ui('inset:0;opacity:0;box-shadow:inset 0 0 90px 30px #c00'),feedBox=ui('right:10px;top:40%;text-align:right;color:#fff;font:600 13px sans-serif;text-shadow:0 1px 3px #000'),
 poster=ui('left:50%;top:22%;transform:translateX(-50%) rotate(-3deg);background:#e8d9ae;color:#2a1608;border:5px double #2a1608;padding:10px 26px;text-align:center;font:900 26px Georgia,serif;display:none');
let shake=0,slowT=0,lastHp=hp,lastDm=0,lastW=0,posterT=0;
const TALK={
 def:['Chào con, đi đâu đó?','Nắng quá trời luôn á.','Mua gì thì mua nhanh đi, chợ đông lắm.','Hôm nay cá bán khá đó.','Đi cẩn thận nha, đường trơn.','Ừa, dạ, biết rồi.','Lúa năm nay được giá quá.','Con nhỏ kia dễ thương ghê.','Đừng có chạy lung tung nghe chưa.','Ghé nhà chơi, có trái cây nè.','Tui đang chờ xe đò.','Chợ hôm nay thiếu rau ghê.'],
 night:['Khuya rồi, về nhà đi con.','Sao hông ngủ đi mà đứng đây?','Đèn đường tối quá, coi chừng té.'],
 wanted:['Coi chừng công an kìa!','Tui không biết gì hết nha.','Đi chỗ khác đi, đừng kéo tui vô.','Ông làm gì mà bị truy nã vậy?'],
 shun:['Tránh xa tui ra!','Đừng dây vô tui, mang họa đó.','Ai mà chơi với người như ông.','Nghe nói ông từng ở Ủy ban, thôi đi chỗ khác.'],
 mean:['Nhìn cái gì? Muốn ăn đòn hả?','Đừng có đứng gần tui!','Có gan thì tới đây.']
};
let bubT=0,bubN=null,tkN=null;
const bub=ui('transform:translate(-50%,-100%);max-width:200px;background:#fff;color:#222;border-radius:12px;padding:6px 10px;font:700 14px "Baloo 2",system-ui,sans-serif;text-align:center;display:none');
function talkLine(n){
 const sh=(heroes[hero].bi||0)>=3;
 const pool=sh?TALK.shun:wanted?TALK.wanted:n.mean?TALK.mean:(hour<.15||hour>.75)?TALK.night:TALK.def;
 n.said=(n.said||0)+1;
 return pool[(npcs.indexOf(n)+n.said)%pool.length];
}
function talkNpc(n){
 n.face=Math.atan2(me.x-n.x,me.z-n.z);n.chat=max(n.chat,3.5);
 bubN=n;bubT=3.5;bub.textContent=talkLine(n);
}
function talkTarget(){
 if(ride||arr||fly||jail)return null;
 let best=null,bd=2.8;
 for(const n of npcs){if(n.st!==0)continue;const d=hypot(n.x-me.x,n.z-me.z);if(d<bd){bd=d;best=n}}
 return best;
}
function feed(x){const d=document.createElement('div');d.textContent=x;feedBox.appendChild(d);setTimeout(()=>d.remove(),3500)}
hurt=(f=>(n,d,kb)=>{const was=n.st;f(n,d,kb);if(n.st===1&&was!==1&&n.hp>0)playClip('huh',.6,.15);if(n.st===1&&was!==1)for(const m of npcs)if(m!==n&&!m.st&&m.hp>0&&hypot(m.x-n.x,m.z-n.z)<6){m.st=1;m.tm=4+random()*3;m.call=false}if(was!==3&&n.st===3){playClip('kill',.75);const o=ride||me;n.ka=Math.atan2(n.x-o.x,n.z-o.z);n.kv=ride?4+abs(ride.s)*.5:3}if(was!==3&&n.st===3)feed('Một người vừa gục ngã')})(hurt);
function camFx(o,dt,inside){
 if(!inside&&!fly){const x=o.x,z=o.z,dx=cam.position.x-x,dz=cam.position.z-z;
  for(let k=.15;k<=1;k+=.05){const px=x+dx*k,pz=z+dz*k;
   if(houses.some(h=>abs(px-h.x)<h.w/2+.3&&abs(pz-h.z)<h.d/2+.3)&&o.y+2+(cam.position.y-o.y-2)*k<4.5){const q=max(.1,k-.1);cam.position.x=x+dx*q;cam.position.z=z+dz*q;cam.position.y=o.y+2+(cam.position.y-o.y-2)*q;break}}}
 const dm=ride?ride.dm||0:0;if(dm>lastDm)shake=.35;lastDm=dm;
 if(ride&&ride.vh!==undefined&&abs(wrap(ride.h-ride.vh))>.22)shake=max(shake,.08);
 if(shake>.005){cam.position.x+=(random()-.5)*shake;cam.position.y+=(random()-.5)*shake;shake*=Math.pow(.02,dt)}
 if(cs){cam.position.set(o.x+sin(me.h)*3,o.y+2.2,o.z+cos(me.h)*3);cam.lookAt(o.x,o.y+1.7,o.z)}
 if(!ride&&!aim&&me.ground&&abs(walk)>.5)cam.position.y+=sin(t*18)*.035;
}
/* ===== Thời tiết ===== */
const points=(n,fn,type,o)=>{const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(Array.from({length:n},fn).flat(),3)),m=new T[type](g,new T[type==='Points'?'PointsMaterial':'LineBasicMaterial'](o));m.frustumCulled=false;scene.add(m);return m};
const rain=points(700,()=>{const x=random()*50-25,y=random()*25,z=random()*50-25;return[x,y,z,x+.05,y+.7,z]},'LineSegments',{color:0xbfd0e0,transparent:true,opacity:.5});
const bugs=points(70,()=>[random()*6-3,random()*2,random()*6-3],'Points',{color:0x9a9a8a,size:.06});
const grey=new T.Color(0x6d7780),roads=[KM.asphalt,KM.concrete,KM.paver];
let wet=0,raining=false,wT=45,flashT=0;
function weather(o,n,dt){
 if((wT-=dt)<=0){raining=!raining;wT=raining?25+random()*20:60+random()*90;if(raining)feed('Mưa rào tới rồi!')}
 wet+=((raining?1:0)-wet)*min(1,dt*(raining?.5:.08));
 rain.visible=raining;rain.position.set(cam.position.x,cam.position.y-12-(t*28)%8,cam.position.z);
 for(const m of roads){m.roughness=.93-wet*.7;m.metalness=.03+wet*.25}
 const fog=hour>=.9?min(1,(hour-.9)*20):hour<.12?max(0,1-hour/.12):0;
 skyC.lerp(grey,wet*.6*(1-n));scene.fog.color.copy(skyC);scene.fog.near=130-fog*110-wet*70;scene.fog.far=320-fog*190-wet*120;if(level>=3){scene.fog.near*=.75;scene.fog.far*=.75}
 if(level>=3){scene.fog.near*=.6;scene.fog.far=min(scene.fog.far*.65,205)}scene.fog.far=min(scene.fog.far,200);scene.fog.near=min(scene.fog.near,110);
 sun.intensity*=1-wet*.6;
 if(raining&&random()<dt*.07){flashT=.15;setTimeout(()=>noise(.6,1.6),900)}
 if((flashT-=dt)>0)hemi.intensity+=2.5;
 bugs.visible=n>.6&&!ride&&!raining;bugs.position.set(o.x+sin(t*7)*.15,o.y+1,o.z+cos(t*9)*.15);bugs.rotation.y=sin(t*1.3)*.6;
}
/* ===== Chi tiết miền Tây ===== */
const kites=[[-60,-55,0xd83030],[10,-60,0xf0c020],[70,-50,0x3080d0]].map(([x,z,c])=>{const g=group(scene,x,16,z);part(g,'box',c,0,0,0,1.6,1.6,.05,0,0,PI/4);part(g,'box',c,0,-2,0,.08,2,.05);part(g,'box',0xdddddd,0,-8,0,.02,14,.02);return g});
const egrets=Array.from({length:6},(_,i)=>{const g=group(scene);part(g,'ball',0xffffff,0,0,0,.3,.25,.8);const w=[-1,1].map(s=>{const h=group(g,0,0,0);part(h,'box',0xffffff,s*.55,0,0,1,.04,.3);return h});return{g,w,i}});
const fish=Array.from({length:6},()=>{const g=group(scene);part(g,'ball',0xaab4bc,0,0,0,.2,.25,.7);return{g,x:0,z:0,p:-random()*4}});
part(scene,'cyl',0x777c80,18,3.5,42,.2,7,.2);for(const d of[-1,1])part(scene,'cone',0xc8ccd0,18+d*.5,6.6,42,.8,.9,.8,0,0,d*PI/2);
let newsDay=false;
function details(o,dt){
 kites.forEach((k,i)=>{k.position.y=16+sin(t+i*2)*1.2;k.rotation.z=sin(t*1.7+i)*.2});
 for(const e of egrets){const a=t*.12+e.i*1.05,r=40+e.i*4;e.g.position.set(sin(a)*r,11+sin(t+e.i),cos(a)*14);e.g.rotation.y=Math.atan2(cos(a)*r,-sin(a)*14);e.w.forEach((w,j)=>w.rotation.z=(j?1:-1)*sin(t*6+e.i)*.6)}
 for(const f of fish){f.p+=dt;if(f.p>1){f.p=-1-random()*4;f.x=o.x+random()*50-25;f.z=random()*20-10}f.g.visible=f.p>0;f.g.position.set(f.x+f.p*2,-1.3+sin(f.p*PI)*1.3,f.z);f.g.rotation.set(0,PI/2,0);f.g.rotateX(f.p*2.4-1.2)}
 const morning=hour>=.92||hour<.05;if(morning&&!newsDay){say('Buổi sáng ở Xóm Lò.')}newsDay=morning;
}
/* ===== Âm thanh mẫu: đặt file trong thư mục am/ cạnh trang ===== */
const S={};let ear,gaT=8;
function loadAudio(){
 if(ear)return;ear=new T.AudioListener();cam.add(ear);ear.context.resume();
 const loader=new T.AudioLoader();
 for(const[k,pos,loop,vol,ref]of[['may',null,true,.4],['song',[0,-1,0],true,.6,8],['cho',[77,3,63],true,.8,10],['loto',[-93,3,44],true,1,10],['ga',[0,2,40],false,.8,12]])
  loader.load('am/'+k+'.mp3',buf=>{const a=pos?new T.PositionalAudio(ear):new T.Audio(ear);a.setBuffer(buf);a.setLoop(loop);a.setVolume(vol);if(pos){a.setRefDistance(ref);a.setRolloffFactor(1.6);const h=group(scene,...pos);h.add(a)}S[k]=a;if(loop&&pos)a.play()});
}
for(const e of['pointerdown','keydown'])addEventListener(e,loadAudio);
function play(k){const a=S[k];if(a&&!a.isPlaying)a.play()}
function samples(o,dt){
 if(S.song)S.song.parent.position.x=o.x;
 if(S.ga&&(gaT-=dt)<=0){gaT=10+random()*25;if(hour>=.85||hour<.2){S.ga.parent.position.set(o.x+random()*30-15,2,o.z+random()*30-15);play('ga')}}
 const a=S.may;if(!a)return;const land=ride===bike;
 if(land){play('may');a.setPlaybackRate(.8+abs(ride.s)*.045);if(snd)snd.eng.g.value=snd.pipe.g.value=0}else if(a.isPlaying)a.stop();
}
function juice(dt,n){
 const o=ride||me;
 const dmg=lastHp-hp;if(dmg>0&&armor>0){const a=min(armor,dmg);armor-=a;hp+=a}
 if(hp<lastHp-2){if(vib)navigator.vibrate?.(60);vig.style.opacity=1;shake=.3;if(wanted)slowT=.35}lastHp=hp;
 vig.style.opacity=max(0,vig.style.opacity-dt*1.5);slowT-=dt;
 if(wanted>lastW){poster.innerHTML='BỊ TRUY NÃ<br>'+'★'.repeat(wanted)+'<div style="font-size:14px">'+heroes[hero].n+'</div>';poster.style.display='block';posterT=2.5}lastW=wanted;
 if((posterT-=dt)<=0)poster.style.display='none';
 weather(o,n,dt);details(o,dt);samples(o,dt);heliStep(o,dt,n);blockStep(o,dt);storyStep(dt);lockStep(o,dt);extras(o,dt);
}
/* ===== 5 mức chất lượng theo FPS ===== */
const fpsBox=ui('right:6px;bottom:2px;color:#fff;font:600 11px sans-serif;text-shadow:0 1px 2px #000');
const basePR=min(devicePixelRatio,touch?1.1:1.25);
let dr=1,level=0,fN=0,fT=performance.now(),good=0,wait=5,hudT=0,crowdT=0;
function setLevel(l){
 level=l;R.setPixelRatio(touch?min(devicePixelRatio,max(.85,(l>=4?.95:1.1)*dr)):min(basePR,l>=4?.68:l>=1?1:basePR));lampM.size=l>=3?1.2:1.8;cam.far=l>=3?210:400;cam.updateProjectionMatrix();
 const k=l>=1?256:512;if(rt.width!==k)rt.setSize(k,k);
}
if(touch)setLevel(3);
function autoQuality(){
 if(fixQ)return;
 const now=performance.now();fN++;
 if(now-fT<1500)return;
 const fps=fN*1000/(now-fT),stale=now-fT>3000;fN=0;fT=now;
 if(stale||document.hidden)return;
 fpsBox.textContent=Math.round(fps)+' FPS, mức '+level;
 if(touch&&fps<52&&dr>.75){good=0;dr-=.08;setLevel(level)}
 else if(touch&&fps>57&&dr<1.2){if(++good>=3){good=0;dr+=.06;setLevel(level)}}
 else if(fps<42){good=0;wait=min(40,wait*1.5);if(level<4)setLevel(level+1)}
 else if(fps>55){if(++good>=wait&&level>(touch?3:0)){good=0;setLevel(level-1)}}else good=0;
}
scene.children.forEach(m=>{if(m.isInstancedMesh||m===water){m.updateMatrix();m.matrixAutoUpdate=false}});
/* ===== Trực thăng công an (4–5 sao) ===== */
const heli=group(scene),hRot=group(heli,0,1.35,0);heli.visible=false;
part(heli,'ball',0x1c3a6a,0,0,0,2,1.8,3.4);part(heli,'ball',0x1a2a36,0,.1,1.2,1.5,1.3,1.4);part(heli,'box',0xf4f4f0,0,.1,-2.8,.35,.4,3.2);part(heli,'box',0xd83030,0,.6,-4.2,.12,1.2,.6);
for(const x of[-.8,.8])part(heli,'box',0x222428,x,-1.25,0,.1,.1,2.8);
part(hRot,'box',0x222428,0,0,0,8,.05,.3);part(hRot,'box',0x222428,0,0,0,.3,.05,8);
const hLight=new T.SpotLight(0xeaf4ff,0,60,.22,.5);if(!touch)scene.add(hLight,hLight.target);
const hLine=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),new T.LineBasicMaterial({color:0xffe080}));hLine.frustumCulled=false;hLine.visible=false;scene.add(hLine);
let hHp=100,hCd=2,hBack=0,hFall=0,hFx=0;
const indoors=o=>houses.some(h=>abs(o.x-h.x)<h.w/2&&abs(o.z-h.z)<h.d/2);
function heliStep(o,dt,n){
 hBack-=dt;hFx-=dt;hLine.visible=hFx>0;const hp3=heli.position;
 if(!heli.visible){if(wanted<4||hBack>0)return;heli.visible=true;hHp=100;hFall=0;hp3.set(o.x+90,30,o.z+60);say('Trực thăng công an tới!')}
 hRot.rotation.y+=dt*25;
 if(hFall){hFall+=dt;hp3.y-=hFall*9*dt;heli.rotation.y+=dt*7;boomF.emit(hp3.x,hp3.y,hp3.z,2,3,.6);
  if(hp3.y<1){for(let i=0;i<60;i++)boomF.emit(hp3.x,1,hp3.z,12,9,.9);noise(1,1);heli.visible=false;hBack=60}}
 else{const a=t*.45,gone=wanted<4,tx=gone?hp3.x+40:o.x+sin(a)*16,tz=gone?hp3.z+40:o.z+cos(a)*16,k=min(1,dt*.8);
  hp3.x+=(tx-hp3.x)*k;hp3.z+=(tz-hp3.z)*k;hp3.y+=(19-hp3.y)*k;heli.rotation.y=Math.atan2(o.x-hp3.x,o.z-hp3.z);
  if(gone&&hypot(hp3.x-o.x,hp3.z-o.z)>80)heli.visible=false;
  if(hHp<60&&random()<dt*(100-hHp)*.3)boomS.emit(hp3.x,hp3.y,hp3.z,1,2,1.5);
  if(!gone&&(hCd-=dt)<=0&&!indoors(o)&&hypot(hp3.x-o.x,hp3.z-o.z)<35){hCd=1.4;noise(.25,.08);const hit=random()<(ride&&abs(ride.s)>8?.25:.55);if(hit)hp-=7;
   hLine.geometry.setFromPoints([hp3,new T.Vector3(o.x+(hit?0:2),o.y+(hit?1.2:0),o.z)]);hFx=.08}}
 hLight.intensity=heli.visible&&n>.05?n*4:0;hLight.position.copy(hp3);hLight.target.position.set(o.x,o.y,o.z);
}
const heliAim=(o,c)=>heli.visible&&!hFall&&hypot(heli.position.x-o.x,heli.position.z-o.z)<60&&abs(wrap(Math.atan2(heli.position.x-o.x,heli.position.z-o.z)-yaw))<c;
attack=(f=>()=>{const before=shotAt;f();const o=ride||me;if(shotAt!==before&&wi>1&&heliAim(o,.25)){hHp-=8;boomS.emit(heli.position.x,heli.position.y,heli.position.z,2,2,.6);if(hHp<=0){hFall=.1;say('Bắn rớt trực thăng!')}}})(attack);
/* ===== Chốt chặn và đinh (3 sao trở lên) ===== */
const block=group(scene),bCar=makeCar(0x1c3a6a,1),spikes=group(scene);block.add(bCar);block.visible=spikes.visible=false;
for(const x of[-3.4,3.4]){part(block,'box',0xf4f4f0,x,.8,0,1.4,.3,.2);part(block,'box',0xd83030,x,.45,0,1.4,.2,.2)}
const guard=group(block,2.8,0,1.6);makeHuman(guard,0xb8a860,0x4a4a30,1);
for(let i=0;i<24;i++)part(spikes,'cone',0xb8bec4,(i%2)*.3,.08,-3.5+i*.3,.14,.18,.14);
let bCd=8;
function blockStep(o,dt){
 bCd-=dt;
 if(block.visible&&(wanted<3||hypot(o.x-block.position.x,o.z-block.position.z)>130))block.visible=spikes.visible=false;
 if(!block.visible){if(wanted<3||bCd>0||!ride||ride===boat)return;
  const ew=abs(abs(o.z)-36)<5,ns=abs(o.x)<5&&abs(o.z)>36;if(!ew&&!ns)return;
  const d=sign(ew?sin(o.h):cos(o.h))||1,x=ew?o.x+d*65:0,z=ew?sign(o.z)*36:o.z+d*65;if(abs(x)>240||abs(z)>190||(ns&&abs(z)<40))return;
  block.position.set(x,0,z);block.rotation.y=ew?PI/2:0;spikes.position.set(ew?x-d*12:0,0,ew?z:z-d*12);spikes.rotation.y=ew?0:PI/2;
  block.visible=spikes.visible=true;bCd=30;say('Phía trước có chốt chặn!');return}
 if(!ride||ride===boat)return;
 if(spikes.visible&&hypot(o.x-spikes.position.x,o.z-spikes.position.z)<3.2){spikes.visible=false;vhit(o,45);o.s*=.45;noise(.5,.3);say('Cán trúng đinh, nổ bánh!')}
 const dx=o.x-block.position.x,dz=o.z-block.position.z,along=block.rotation.y?dx:dz,side=block.rotation.y?dz:dx;
 if(abs(along)<2.4&&abs(side)<4){const q=(sign(along)||1)*(2.4-abs(along));if(block.rotation.y)o.x+=q;else o.z+=q;if(abs(o.s)>6)vhit(o,abs(o.s)*2);o.s*=-.25}
}
