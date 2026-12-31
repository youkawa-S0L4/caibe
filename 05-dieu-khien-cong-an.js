/* ===== Vật lý ===== */
function floorAt(x,z,y){
 if(abs(x)<=4.3&&abs(z)<30&&y>=bridgeH(z)-1.1)return bridgeH(z);
 if(x>12.5&&x<16.5&&z>10.8&&z<15.2&&y>-.5)return 0;
 if(abs(x)>292||abs(z)>232)return null; // ngoài biển
 return abs(z)>=15||abs(x)>=256?0:null;
}
function blocked(o,x,z){
 const ra=o===me?130:0;if(abs(x)>290+ra||abs(z)>230+ra)return true;
 if(o===boat)return abs(x)>253||abs(z)>13.4||(abs(abs(x)-3)<1.4&&abs(abs(z)-9)<1.4)||(x>11.5&&x<17.5&&z>9.8)||market.some(m=>abs(x-m[0])<3&&abs(z-m[1])<1.5);
 if((o===car||o===bike)&&houses.some(h=>!(h.x===0&&h.z===135)&&abs(x-h.x)<h.w/2&&abs(z-h.z)<h.d/2))return true;
 if(walls.some(w=>abs(x-w[0])<w[2]&&abs(z-w[1])<w[3]))return true;
 if(trees.some(t=>(x-t.x)**2+(z-t.z)**2<.55))return true;
 const b=bridgeH(z),now=abs(o.x)<=4.3&&abs(o.z)<30,next=abs(x)<=4.3&&abs(z)<30;
 if(now&&!next&&b>1&&o.y>b-.6&&o.y<b+.9)return true; // lan can
 if(!now&&next&&abs(z)>=15&&b-o.y>1)return true;      // hông dốc cầu
 return(o===bike||o===car)&&o.y<-.8&&abs(z)>=15;                // xe không leo được bờ
}
function move(o,dx,dz){
 if(!blocked(o,o.x+dx,o.z+dz)){o.x+=dx;o.z+=dz;return}
 if(!blocked(o,o.x+dx,o.z))o.x+=dx;else if(!blocked(o,o.x,o.z+dz))o.z+=dz;
 o.s*=.6;
}
function fall(o,dt,floatY){
 o.vy-=22*dt;o.y+=o.vy*dt;
 const g=floorAt(o.x,o.z,o.y);o.wet=false;
 if(o.ground&&g!==null){if(o.rise>2&&abs(o.s||0)>9&&g<o.y+(o.rise-9*dt)*dt){o.vy=o.rise;o.ground=false;o.y+=o.vy*dt;o.rise=0}else o.rise=(g-o.y)/max(dt,.001)}else o.rise=0;
 if(o===me&&!o.ground&&g!==null&&o.y<=g&&o.vy<-6){for(let i=0;i<6;i++)dust.emit(o.x,g+.1,o.z,3,1,.6);shake=max(shake,min(.5,-o.vy*.04))}
 if(g!==null&&(o.y<=g||(o.ground&&o.vy<=0&&o.y-g<.6))){o.y=g;o.vy=0;o.ground=true}
 else{o.ground=false;if(g===null&&o.y<=floatY){o.y=floatY;o.vy=0;o.wet=true}}
}
function drive(o,dt,thr,steer){
 const isBoat=o===boat,road=abs(o.x)<4.3||abs(abs(o.z)-36)<4||abs(abs(o.x)-272)<5||abs(abs(o.z)-214)<5;
 const top=o.top||(o.ba?.65:1)*(own.may&&!isBoat?1.25:1)*(o===boat&&own.hang?.75:1)*(isBoat?(hero?16:32)*(own.ghe?1.35:1):o===car?(road?30:16):road?23:15);
 if(abs(thr)>.12)o.s+=thr*(isBoat?(hero?8:18):13)*(thr<0?1.5:1)*dt;else o.s*=Math.pow(isBoat?.55:.35,dt);
 o.s=clamp(o.s,-5,max(top,o.s-12*dt));
 const sf=isBoat?clamp(o.s/6,-1,1):(o.s<0?-1:1)*max(.55,min(1,abs(o.s)/5));o.h-=steer*(isBoat?1.6:2.3)*(isBoat?1:1-.2*min(1,abs(o.s)/top))*sf*dt;
 if(o.vh===undefined||abs(o.s)<4)o.vh=o.h;
 const grip=isBoat?2.5:max(6,14-abs(o.s)*.12-(abs(steer)>.9?1:0));o.vh+=wrap(o.h-o.vh)*min(1,grip*dt);
 move(o,sin(o.vh)*o.s*dt,cos(o.vh)*o.s*dt);
}

/* ===== Điều khiển ===== */
const joy={x:0,y:0,id:null},keys={};let look=null,msgT,runOn=false;let restPose='stand',climbT=0;
function say(t){$('msg').textContent=t;clearTimeout(msgT);msgT=setTimeout(()=>$('msg').style.opacity=0,3000)}
$('act').onclick=()=>{if(ride||arr||fly)return say('Không thể đổi tư thế lúc này');restPose=restPose==='stand'?'sit':restPose==='sit'?'lie':'stand';$('act').textContent=restPose==='stand'?'Ngồi / Nằm':restPose==='sit'?'Nằm / Đứng':'Đứng dậy';say(restPose==='sit'?'Đang ngồi nghỉ':restPose==='lie'?'Đang nằm nghỉ':'Đã đứng dậy')};
$('climb').onclick=()=>{if(ride||arr||fly||!me.ground)return say('Cần đứng trên mặt đất để leo');restPose='stand';climbT=1.15;say('Đang leo trèo')};
say($('msg').textContent);
function stick(e){
 const r=$('joy').getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/50,y=(e.clientY-r.top-r.height/2)/50;if(rot)[x,y]=[y,-x];
 const l=max(1,hypot(x,y));joy.x=x/l;joy.y=y/l;$('knob').style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`;
}
$('joy').onpointerdown=e=>{joy.id=e.pointerId;$('joy').setPointerCapture(e.pointerId);stick(e)};
$('joy').onpointermove=e=>{if(e.pointerId===joy.id)stick(e)};
$('joy').onpointerup=$('joy').onpointercancel=()=>{joy.id=null;joy.x=joy.y=0;$('knob').style.transform=''};
const cv=R.domElement;
cv.onpointerdown=e=>{look={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!look||e.pointerId!==look.id)return;let dx=e.clientX-look.x,dy=e.clientY-look.y;if(rot)[dx,dy]=[dy,-dx];if(abs(dx)>4){flick=performance.now();lock=null}yaw-=dx*.007*camSens;pitch=clamp(pitch+dy*.004*camSens,.08,1.15);look.x=e.clientX;look.y=e.clientY;lastSwipe=performance.now()};
cv.onpointerup=cv.onpointercancel=()=>look=null;
/* ===== Nhân vật, xe hơi, công an ===== */
const heroes=[
 {n:'Hai Lúa',c:0xe8584a,m:2e6,p:obj(0,0,120,0),k:'vỏ lãi chạy nhanh gấp đôi'},
 {n:'Tư Liều',c:0xf2f2ec,m:3e6,p:obj(-3,0,120,0),k:'lên xe máy rồi bấm Chậm'},
 {n:'Ba Bảnh',c:0x24304f,m:5e7,p:obj(3,0,120,0),k:'nhiều tiền, có xe hơi'}];
let hero=0,fly=null,bt=false,energy=1,wanted=0,evade=0,job=null,lastCrime=-9,t=0;
me=heroes[0].p;
const shirt=std(TX.cloth,0);man.traverse(m=>{if(m.material===mat(brown))m.material=shirt});
const flowers=group(man);
for(let i=0;i<8;i++)part(flowers,'ball',i%2?0xffe14a:0xffffff,(i%4)*.17-.25,1.1+(i%3)*.2,i<4?.22:-.2,.11,.11,.04);
const hair=part(man,'ball',0x1a1210,0,2.165,-.035,.37,.24,.34),tie=part(man,'box',0xc8202a,0,1.38,.22,.11,.6,.03);
function dress(){shirt.color.setHex(heroes[hero].c);flowers.visible=false;hair.visible=hero>0;tie.visible=hero===2}
dress();
function makeCar(c,police,truck){
 const g=group(scene),P=paint(c),blk=paint(0x141518),chr=paint(0xb8bec4);
 ext(g,P,[[-2.18,.42],[2.15,.42],[2.24,.68],[2.12,.9],[1.75,.98],[1,1.1],[-1.4,1.13],[-2.14,1.08],[-2.24,.75]],2,[-1.38,1.38]);
 const cab=truck?[[-.45,1.1],[-.36,1.76],[.62,1.76],[1.22,1.08]]:[[-1.45,1.1],[-.8,1.63],[.3,1.63],[1.12,1.08]];
 ext(g,vGlass,cab,1.7);const[,b,d]=cab;
 ext(g,police?paint(0xf4f4f0):P,[[b[0]-.05,b[1]-.03],[b[0]+.18,b[1]+.07],[d[0]-.2,d[1]+.07],[d[0]+.06,d[1]-.03]],1.74);
 for(const x of[-.87,.87]){for(const[p,q]of[[cab[0],cab[1]],[cab[3],cab[2]]])box(g,P,x,(p[1]+q[1])/2,(p[0]+q[0])/2,.06,.08,hypot(q[0]-p[0],q[1]-p[1]),-Math.atan2(q[1]-p[1],q[0]-p[0]));
  box(g,blk,x,(1.1+b[1])/2,(b[0]+d[0])/2,.07,b[1]-1.1,.1)}
 if(truck){for(const x of[-.96,.96])box(g,P,x,1.22,-1.38,.1,.28,1.65);box(g,P,0,1.22,-2.17,2,.28,.1);box(g,blk,0,1.15,-1.38,1.8,.04,1.55)}
 if(police)box(g,paint(0xf4f4f0),0,.78,0,2.03,.42,1.5);
 box(g,blk,0,.72,2.22,1.05,.3,.08);for(let y=.64;y<.85;y+=.09)box(g,chr,0,y,2.27,1,.025,.02);
 for(const e of[-1,1]){box(g,blk,0,.5,e*2.2,1.96,.2,.14);box(g,vPlate,0,e>0?.5:.82,e*2.29,.55,.15,.02)}
 for(const x of[-1,1]){for(const z of[-1.38,1.38]){tyre(g,x*.92,.45,z,.47);box(g,blk,x*1.01,.98,z,.06,.09,.9)}
  box(g,vLight,x*.74,.85,2.22,.44,.11,.08);box(g,vTail,x*.74,.9,-2.23,.42,.15,.08);
  box(g,P,x*1.12,1.2,d[0]-.15,.24,.15,.14);box(g,blk,x*1.02,.46,0,.14,.14,1.6);
  for(const z of[b[0]+.15,d[0]-.25])box(g,blk,x*1.005,.82,z,.012,.55,.016);box(g,chr,x*1.02,.98,(b[0]+d[0])/2-.15,.03,.05,.22)}
 // Khoang lái, ghế da, bảng táp-lô và vô-lăng nhìn xuyên qua kính.
 for(const x of[-.48,.48]){
   box(g,paint(0x25292c),x,.98,-.18,.58,.52,.58);
   box(g,paint(0x373b3e),x,1.25,-.28,.58,.12,.12);
   box(g,paint(0x171a1d),x,.75,-.18,.62,.08,.62);
 }
 box(g,paint(0x24282a),0,1.02,.92,1.35,.16,.18);
 part(g,'cyl',0x17191b,-.63,1.12,.88,.035,.46,.035,PI/2);
 part(g,'ring',0x24292d,-.63,1.12,1.08,.22,.22,.22);
 // Lưới tản nhiệt, logo trung tính, hốc gió, viền đèn và gạt mưa.
 box(g,blk,0,.70,2.285,.92,.28,.06);
 for(let y=.60;y<=.82;y+=.055)box(g,chr,0,y,2.323,.84,.018,.022);
 box(g,paint(0x8e999e),0,.70,2.35,.12,.12,.025);
 box(g,blk,0,.48,2.28,1.68,.10,.08);
 for(const x of[-1,1]){
   box(g,paint(0xffe8b0),x*.74,.88,2.275,.26,.075,.025);
   box(g,paint(0xffa02e),x*.99,.88,2.22,.09,.06,.035);
   box(g,blk,x*1.04,1.32,.72,.16,.07,.22);
   box(g,paint(0x202528),x*1.12,1.37,.68,.22,.12,.32);
   box(g,paint(0x25282b),x*1.02,1.02,.15,.055,.055,.22);
   box(g,paint(0xb6c0c7),x*1.01,1.05,.15,.025,.02,.16);
   box(g,paint(0x17191c),x*1.02,.95,-.35,.035,.045,.22);
 }
 for(let z of[-.95,.15,.95])for(const x of[-1,1])box(g,paint(0x6e777b),x*1.01,.92,z,.025,.035,.23);
 if(truck){
   // Thùng hàng có sàn gân, thành cao, khung thép và thanh chắn phía sau.
   box(g,paint(0x343a3d),0,1.05,-1.38,1.92,.12,1.68);
   for(const x of[-.96,.96]){box(g,paint(0x5e6870),x,1.42,-1.38,.07,.48,1.62);box(g,paint(0x222629),x,1.18,-1.38,.05,.05,1.65)}
   for(let k=0;k<6;k++)box(g,paint(0x7b858b),-.82+k*.328,1.42,-1.38,.025,.34,1.35);
   for(let z of[-2.19,-.57])box(g,paint(0x8d969a),0,1.67,z,2,.07,.07);
   for(let x of[-.62,0,.62])box(g,paint(0x252a2d),x,1.12,-1.38,.035,.035,1.5);
 }
 if(police){part(g,'box',0xff2222,-.35,b[1]+.14,b[0]+.4,.6,.13,.3);part(g,'box',0x2255ff,.35,b[1]+.14,b[0]+.4,.6,.13,.3)}
 else part(g,'cyl',0x17181a,0,b[1]+.14,b[0]+.2,.05,.22,.05,-.4);
 bake(g);return g;
}
const carM=makeCar(0x20242a,0,1);
// Vòng tuần tra nối đường bờ hai bên, đường dọc toàn bản đồ và cầu giữa sông.
const AI_TRAFFIC_PATH=[[-250,36],[0,36],[0,0],[0,-36],[0,-196],[0,-36],[250,-36],[0,-36],[0,0],[0,36],[250,36],[0,36]];
const traffic=[[0xd9a12b,-60,36,1,1],[0x3b6fb6,90,-36,-1,7],[0xeeeeee,0,-150,1,5]].map(([c,x,z,d,routeIndex])=>({m:makeCar(c,0,d<0),x,z,d,h:0,v:12,routeIndex,route:1,panic:0}));
// Tài xế NPC riêng cho từng xe: có thể rời xe và chạy khỏi vùng nguy hiểm.
for(const c of traffic){
 c.driver=group(scene);c.driverRig=makeHuman(c.driver,0x315b83,0x252a31,1);
 c.driver.position.set(c.x,0,c.z);c.driver.visible=false;c.driverRun=0;c.driverHeading=0;
}
function policeBike(){
 const m=bikeM.clone(),red=paint(0x9a1c22),white=paint(0xf4f4f0);scene.add(m);
 m.children.forEach(q=>{if(q.material===red)q.material=white});
 part(m,'box',0x2456a6,0,1.02,-1.22,.42,.3,.3);part(m,'box',0xff2222,-.12,1.25,-1.22,.2,.14,.14);part(m,'box',0x2255ff,.12,1.25,-1.22,.2,.14,.14);
 const rider=(z,arm)=>{const r=group(m,0,.2,z),h=makeHuman(r,0x7a8440,0x525a2e,1);
  h.legs.forEach(l=>l.rotation.x=-1.35);h.knees.forEach(k=>k.rotation.x=1.35);h.arms.forEach(a=>a.rotation.x=arm);h.elbows.forEach(e=>e.rotation.x=-.45);
  part(r,'cyl',0x525a2e,0,2.27,-.02,.5,.1,.5);part(r,'cyl',0xc8202a,0,2.22,-.02,.51,.05,.51);return r};
 const w=group(scene),wh=makeHuman(w,0x7a8440,0x525a2e,1);
 part(w,'cyl',0x525a2e,0,2.27,-.02,.5,.1,.5);part(w,'cyl',0xc8202a,0,2.22,-.02,.51,.05,.51);w.visible=false;
 return{m,ra:rider(-.1,-1),rb:rider(-.62,-.5),moto:1,w,wh,foot:null};
}
const cops=[0].map(i=>({...policeBike(),x:-100+i*45,y:0,z:i%2?-36:36,h:PI/2,d:1,tx:0,tz:0}));
const pcop={m:boatM.clone(),x:60,y:-1.2,z:-5,h:PI/2,d:1,tx:0,tz:0,boat:1};
scene.add(pcop.m);pcop.m.visible=false;part(pcop.m,'box',0x2456a6,0,.9,0,1.2,.8,1.6);part(pcop.m,'box',0xff2222,0,1.4,0,.9,.2,.3);
const activeCops=()=>cops;
const wrap=a=>Math.atan2(sin(a),cos(a));
/* Tìm đường ưu tiên đường lộ và cầu, né nhà, tường, sông */
function route(ax,az,bx,bz){
 const W=293,H=233,id=(x,z)=>clamp(Math.round((z+232)/2),0,H-1)*W+clamp(Math.round((x+292)/2),0,W-1),px=i=>(i%W)*2-292,pz=i=>(i/W|0)*2-232;
 const cost=i=>{const x=px(i),z=pz(i),br=abs(x)<=3;
  if(abs(z)<16&&!br&&abs(x)<256)return 400;
  if(walls.some(w=>abs(x-w[0])<w[2]+.8&&abs(z-w[1])<w[3]+.8)||houses.some(h=>h.x!==140&&abs(x-h.x)<h.w/2+.8&&abs(z-h.z)<h.d/2+.8))return 200;
  return br||abs(abs(z)-36)<=2||abs(z-104)<=2||abs(abs(x)-272)<=3||abs(abs(z)-214)<=3?1:8};
 const s=id(ax,az),e=id(bx,bz),D=new Float64Array(W*H).fill(1e9),P=new Int32Array(W*H).fill(-1),Q=[[s]];D[s]=0;
 out:for(let d=0;d<Q.length;d++)for(const i of Q[d]||[]){
  if(D[i]!==d)continue;if(i===e)break out;
  for(const j of[i%W?i-1:-1,i%W<W-1?i+1:-1,i-W,i+W]){if(j<0||j>=W*H)continue;const n=d+cost(j);if(n<D[j]){D[j]=n;P[j]=i;(Q[n]||(Q[n]=[])).push(j)}}}
 const path=[];for(let i=e;i>=0&&i!==s;i=P[i])path.unshift(i);
 return path.filter((i,k)=>k===path.length-1||i-(k?path[k-1]:s)!==path[k+1]-i).map(i=>[px(i),pz(i)]);
}
function searchStep(c,dt){
 if(!c.sh){
  let best=null,bd=45;
  for(const n of npcs){if(n.st!==4)continue;const d=hypot(n.x-c.x,n.z-c.z);if(d<bd){bd=d;best=n}}
  if(!best)return null;
  let hb=null,hd=1e9;
  for(const h of houses){const d=hypot(h.x-best.x,h.z-best.z);if(d<hd){hd=d;hb=h}}
  c.sh=hb;c.shT=0;
 }
 const h=c.sh;
 if(hypot(h.x-c.x,h.z-c.z)<5){
  c.shT+=dt;
  if(c.shT>1.2){
   for(const n of npcs)if(n.st===4&&hypot(n.x-h.x,n.z-h.z)<max(h.w,h.d)/2+4){n.st=1;n.tm=7;n.cover=undefined;n.a=Math.atan2(n.x-c.x,n.z-c.z);say('Công an lục ra người đang trốn!')}
   c.sh=null;
  }
 }
 return[h.x,h.z];
}
function copStep(c,dt){
 if(c.block>t){place(c);return hypot(me.x-c.x,me.z-c.z)<34}
 const dx=me.x-c.x,dz=me.z-c.z,d=hypot(dx,dz),sees=d<8||d<34&&abs(wrap(Math.atan2(dx,dz)-c.h))<.6;
 let tx,tz,v=7;
 if(!wanted)c.route=null;
 if(c.route){
  if(sees)c.route=null;
  else{evade=0;const[wx,wz]=c.route[0];if(go(c,wx,wz,13+wanted*2.5,dt)){c.route.shift();if(!c.route.length)c.route=null}place(c);return false}
 }
 if(wanted){
  if(sees){c.tx=me.x;c.tz=me.z;c.sh=null}
  else{const sp=c.boat?null:searchStep(c,dt);if(sp){c.tx=sp[0];c.tz=sp[1]}else if(hypot(c.tx-c.x,c.tz-c.z)<5){c.tx=clamp(c.x+random()*60-30,-245,245);c.tz=c.boat?random()*20-10:random()<.5?-36:36}}
  tx=c.tx;tz=c.tz;v=9+wanted*2.5;
 }else{
  if(c.x>240)c.d=-1;if(c.x<(c.boat?-20:-240))c.d=1;
  tx=c.x+c.d*10;tz=c.boat?-5:c.z<0?-36:36;
 }
 if(c.boat)tz=clamp(tz,-11,11);
 else if(wanted&&me.wet&&abs(me.z)<16&&abs(c.z)>=15){tx=me.x;tz=sign(c.z)*17} // ra mé sông
  else if(c.z*tz<0||abs(c.x)<3&&abs(c.z)<30||abs(tz)<30&&abs(tx)<5){ // qua sông phải đi cầu
  if(abs(c.x)<3&&abs(c.z)<33){tx=0;if(abs(tz)>=30)tz=sign(tz)*35}
  else if(c.z*tz<0||abs(tx)<5){tx=0;tz=sign(c.z)*31}
 }else if(abs(tz)<17)tz=c.z<0?-17:17;
 if(hypot(tx-c.x,tz-c.z)>3){walk(c,tx,tz,v,dt)}
 c.y=c.boat?-1.2:abs(c.x)<4.3&&abs(c.z)<30?bridgeH(c.z):0;
 c.m.position.set(c.x,c.y,c.z);c.m.rotation.y=c.h;
 return sees;
}
function crime(n,why){own.rep=max(-10,(own.rep||0)-1);
 if(arr&&arr.p>=3||t-lastCrime<2.5)return;lastCrime=t;
 wanted=min(5,wanted+n);evade=0;
 cops.forEach(c=>{if(!c.route&&!c.foot&&hypot(c.x-me.x,c.z-me.z)>30){c.x=140;c.z=47;place(c);const p=route(140,47,me.x,abs(me.z)<17&&abs(me.x)>4?(me.z<0?-17:17):me.z);if(p.length)c.route=p}c.tx=me.x;c.tz=me.z});
 pcop.tx=me.x;pcop.tz=me.z;say(why+' Truy nã '+wanted+' sao');
}
function bust(){
 const hb=heroes[hero],st=wanted;hb.bi=(hb.bi||0)+1;
 heroes[hero].m=st>=3?Math.floor(heroes[hero].m*.9):max(0,heroes[hero].m-st*1e6);wanted=0;job=null;ride=null;bt=false;
 tipClear();arr=null;limp=0;crawl=0;legN=0;holster();cops.forEach(c=>{c.block=0;footEnd(c)});officer.visible=false;cops.forEach(q=>seat(q,false));cuffs.visible=false;arms.forEach(a=>a.rotation.z=0);elbows.forEach(a=>a.rotation.z=0);man.visible=true;
 Object.assign(me,st>=3?obj(147,0,65.5,PI):obj(138,0,60,PI));yaw=0;if(st>=3){jail=60;kinStep=0;jailDoor[2]=1.1;setTimeout(()=>say('Bị tạm giam. Mở  gọi người thân, hoặc chờ 60 giây'),3200)}cops.forEach((c,i)=>{c.x=-100+i*45;c.z=i%2?-36:36});say(hb.bi===3?'Bị bắt 3 lần rồi, bà con bắt đầu xa lánh bạn':st>=3?'Sao to quá: mất 10% tiền, vô phòng giam':'Nộp phạt '+st+' triệu, được thả tại đồn');big('BỊ BẮT');
}

/* ===== Cảnh bắt giữ ===== */
let arr=null,arrCd=0,limp=0,crawl=0,legN=0,legT=0;
const officer=group(scene),ofc=makeHuman(officer,0x7a8440,0x525a2e,1);
part(officer,'cyl',0x525a2e,0,2.27,-.02,.5,.1,.5);part(officer,'cyl',0xc8202a,0,2.22,-.02,.51,.05,.51);part(officer,'box',0xffd23c,0,2.25,.25,.09,.09,.03);officer.visible=false;
const cuffs=group(man);for(const x of[-.12,.12])part(cuffs,'ring',0xdfe4e8,x,1.09,-.36,.13,.4,.13);part(cuffs,'box',0xdfe4e8,0,1.09,-.37,.14,.03,.03);cuffs.visible=false;
const side=(c,lx,lz)=>[c.x+cos(c.h)*lx+sin(c.h)*lz,c.z-sin(c.h)*lx+cos(c.h)*lz];
function place(c){c.y=abs(c.x)<4.3&&abs(c.z)<30?bridgeH(c.z):0;c.m.position.set(c.x,c.y,c.z);c.m.rotation.y=c.h}
function go(o,x,z,v,dt){const dx=x-o.x,dz=z-o.z,d=hypot(dx,dz);if(d<.15)return true;o.h=Math.atan2(dx,dz);const k=min(d,v*dt);o.x+=sin(o.h)*k;o.z+=cos(o.h)*k;return false}
function arrest(c,water){
 footEnd(c);
 const dx=me.x-c.x,dz=me.z-c.z,d=hypot(dx,dz)||1;
 cops.forEach(q=>seat(q,false));officer.visible=false;holster();arr={c,p:0,t:0,water,ct:0,flee:0,cool:.4,fx:0,hold:0,shots:0,gun:false,px:me.x,pz:me.z,o:{x:me.x,z:me.z-.9,h:0},s:{x:me.x-dx/d*4.5,z:me.z-dz/d*4.5}};
 
 if(water){c.x=clamp(me.x,-240,240);c.z=me.z<0?-36:36;c.h=PI/2;place(c);officer.visible=true;lockUp()}
 else say('Công an tới! Chạy ngay kẻo bị còng');
}
function seat(c,three){c.rb.visible=true;c.ra.position.z=three?.05:-.1;c.rb.position.z=three?-.84:-.62}
function holster(){cgun.visible=copTr.visible=copFl.visible=false}
function reinforce(c){
 wanted=min(5,wanted+1);evade=0;
 const v=ride?ride.h:me.h,fx=sin(v),fz=cos(v),road=me.z<0?-36:36;
 const free=(x,z)=>abs(x)<250&&abs(z)<190&&(abs(z)>16||abs(x)<4)&&!houses.some(h=>abs(x-h.x)<h.w/2+1&&abs(z-h.z)<h.d/2+1)&&!walls.some(w=>abs(x-w[0])<w[2]+1&&abs(z-w[1])<w[3]+1);
 activeCops().filter(q=>!q.boat&&!q.foot&&q!==c&&!q.dead).slice(-2).forEach((q,i)=>{
  const k=i?1.4:-1.4;let spot=null;
  for(const r of[30,24,18]){const x=me.x+fx*r+fz*k,z=me.z+fz*r-fx*k;if(free(x,z)){spot=[x,z,v+PI/2];break}}
  if(!spot)spot=[clamp(me.x+(fx<0?-28:28),-245,245),road+k,0];
  [q.x,q.z,q.h]=spot;q.tx=me.x;q.tz=me.z;q.block=t+9;place(q);
 });
}
function shoot(o,leg){
 o.h=Math.atan2(me.x-o.x,me.z-o.z);
 const x=o.x+sin(o.h)*.9-cos(o.h)*.37,z=o.z+cos(o.h)*.9+sin(o.h)*.37,y=me.y+1.6;
 const tx=leg?me.x:me.x+(random()<.5?-.9:.9),ty=me.y+(leg?.45:.05),tz=leg?me.z:me.z+random()-.5;
 copTr.position.set((x+tx)/2,(y+ty)/2,(z+tz)/2);copTr.scale.set(.05,.05,hypot(tx-x,ty-y,tz-z));copTr.lookAt(tx,ty,tz);
 copFl.position.set(x,y,z);copFl.scale.set(1.3,1.3,1);spark.emit(tx,ty,tz,12,4,.5);noise(.8,.35);
 if(leg){limp=max(limp,t+5);hp=max(10,hp-12);legN=t-legT<30?legN+1:1;legT=t;
  if(legN>=3){legN=0;if(ride)useVehicle();limp=crawl=t+15;say('Trúng chân 3 phát! Bạn gục xuống, ráng mà lết');big('GỤC XUỐNG')}else say('Đoàng! Trúng chân ('+legN+'/3), bạn chạy cà nhắc')}else say('Đoàng! Bắn cảnh cáo. Đứng lại!');
}
/* Người dân báo công an */
let tip=null;
const tipP=new T.Mesh(G.box,new T.MeshBasicMaterial({color:0x111216})),tipM=new T.Mesh(G.ball,new T.MeshBasicMaterial({color:0xffd23c}));
tipP.scale.set(.09,.24,.07);tipM.scale.set(.3,.3,.3);tipP.visible=tipM.visible=false;scene.add(tipP,tipM);
function tipClear(){if(tip)tip.n.call=false;tip=null;tipP.visible=tipM.visible=false}
function report(v){
 // có công an gần đó thì bị truy nã ngay
 if(activeCops().some(c=>!c.dead&&hypot(c.x-me.x,c.z-me.z)<40))return crime(1,'Hành hung!');
 const ok=n=>n.st<3&&!n.mean,far=n=>hypot(n.x-me.x,n.z-me.z);
 if(tip&&ok(tip.n)){tip.t=0;tip.n.call=false;return}
 tipClear();
 const n=ok(v)?v:npcs.filter(n=>ok(n)&&far(n)<30).sort((a,b)=>far(a)-far(b))[0];
 if(!n)return say('Không ai thấy, chưa bị báo công an');
 n.st=1;n.tm=10;n.ready=1;n.a=Math.atan2(n.x-me.x,n.z-me.z);tip={n,t:0};say('Người dân đang chạy đi báo công an!');
}
function tipStep(dt){
 if(!tip)return;const n=tip.n;
 if(n.st===3){tipClear();return say('Người báo tin đã gục, công an chưa hay')}
 tip.t+=dt;n.st=1;n.tm=max(n.tm,1);n.call=tip.t>2.2;
 tipM.visible=(t*4&1)===0;tipM.position.set(n.x,2.9,n.z);
 tipP.visible=n.call;tipP.position.set(n.x-cos(n.a)*.27,2,n.z+sin(n.a)*.27);
 if(tip.t<5.5)return;
 const{k=1,why='Người dân đã báo công an!'}=tip;tipClear();n.tm=4;lastCrime=-9;crime(k,why);
 const c=cops[0];if(hypot(c.x-me.x,c.z-me.z)>60){c.x=clamp(me.x+45,-250,250);c.z=me.z<0?-36:36}
}
// chở hàng lậu: công an thấy là truy nã, người dân thấy thì đi báo
function smuggleStep(){
 if(!job||job.race||job.steal||wanted||arr||fly)return;
 if(activeCops().some(c=>{const dx=me.x-c.x,dz=me.z-c.z,d=hypot(dx,dz);return !c.dead&&(d<8||d<34&&abs(wrap(Math.atan2(dx,dz)-c.h))<.6)})){tipClear();lastCrime=-9;return crime(2,'Công an thấy hàng lậu!')}
 if(tip)return;
 job.saw||=new Set();
 for(const n of npcs){
  if(n.st||n.mean||job.saw.has(n))continue;
  const dx=me.x-n.x,dz=me.z-n.z,d=hypot(dx,dz);
  if(d>10||d>4&&abs(wrap(Math.atan2(dx,dz)-n.g.rotation.y))>1.1)continue;
  job.saw.add(n);
  if(random()<.25){n.st=1;n.tm=10;n.ready=1;n.a=Math.atan2(-dx,-dz);tip={n,t:0,k:2,why:'Người dân báo có hàng lậu!'};return say('Có người thấy hàng, đang chạy đi báo công an!')}
 }
}
function lockUp(){
 tipClear();
 holster();arr.gun=false;limp=0;crawl=0;legN=0;man.rotation.x=0;wi=0;
 if(ride)useVehicle();arr.p=3;arr.t=0;cuffs.visible=true;job=null;bt=false;aim=false;firing=false;wpOpen(false);$('phone').hidden=true;hp=100;
 for(const n of npcs)if(n.st===2)n.st=0;say('Cạch! Bạn đã bị còng tay');
}
const atPost=()=>hypot(me.x-140,me.z-60)<25; // khu vực đồn
function footEnd(c){if(!c.foot)return;c.foot=null;c.w.visible=false;c.rb.visible=true}
function takeOver(c){
 const f=c.foot;footEnd(c);cops.forEach(q=>seat(q,false));holster();
  if(me.wet){arrest(c,true);return}
 arr={c,p:2,t:0,water:false,ct:0,flee:0,cool:1,fx:0,hold:0,shots:0,gun:false,px:me.x,pz:me.z,o:{x:f.x,z:f.z,h:f.h},s:{x:c.x,z:c.z}};
 officer.visible=true;lockUp();
}
function footStep(dt){
 const chase=wanted&&(!arr||arr.p<3),on=activeCops();
 for(const c of cops){
  if(!chase||c.dead||!on.includes(c)||arr&&c===arr.c){footEnd(c);continue}
  let f=c.foot;const near=hypot(me.x-c.x,me.z-c.z);
  if(!f){
   if(fly||near>(me.wet?40:14)||(!me.wet&&abs(me.y-c.y)>=2))continue;
   const[x,z]=side(c,.9,-.6);f=c.foot={x,z,h:0,t:0};
  }
  if(c.ko>t){c.rb.visible=false;c.w.visible=true;c.w.position.set(f.x,0,f.z);c.fy??=Math.atan2(me.x-f.x,me.z-f.z);slump(c.w,c.wh,12-(c.ko-t),c.fy,1,.08);continue}
  c.fy=undefined;c.w.rotation.x=c.w.rotation.z=0;
  f.t+=dt;const d=hypot(me.x-f.x,me.z-f.z),back=d>45||f.t>30;
  const bridge=!me.wet&&abs(f.x)<4.3&&abs(f.z)<30,sw=!bridge&&floorAt(f.x,f.z,0)===null,spd=sw?3.6:5.5;
  let moving=false;
  if(d<=1.1&&!fly&&(!ride||abs(ride.s)<4)){takeOver(c);return}
  if(back){const[x,z]=side(c,.9,-.6);moving=!walk(f,x,z,spd,dt);if(!moving){footEnd(c);continue}}
  else if(d>1.1){walk(f,me.x,me.z,spd,dt);moving=true}
  c.rb.visible=false;c.w.visible=true;let y=bridge?bridgeH(f.z):me.wet?0:me.y;
  if(sw){if(f.j==null){f.j=0;for(let i=0;i<14;i++)spray.emit(f.x,-1,f.z,3,4,.7)}f.j+=dt;const k=min(1,f.j/.5);y=-2.2*k+sin(k*PI)*1.3}else f.j=null; // nhảy xuống sông
  c.w.position.set(f.x,y,f.z);c.w.rotation.order='YXZ';c.w.rotation.set(sw?.35:0,f.h,0);
  walkAnim(c.wh,moving);c.wh.arms.forEach((a,i)=>a.rotation.x=sw?sin(t*7+i*PI)*1.4-1.2:moving?sin(t*9)*.3:0);
 }
}
function cancel(msg){cops.forEach(q=>seat(q,false));holster();arr=null;officer.visible=false;cops.forEach(q=>seat(q,false));arrCd=t+2;say(msg)}
function toRide(){
 const a=arr,c=a.c,pts=route(c.x,c.z,140,47);pts.push([140,47]);
 a.pts=pts;a.p=5;officer.visible=false;say('Đang giải về trụ sở Ủy ban nhân dân...');
}
function slump(g,h,age,face,side,y){
 const k=min(1,age/.6),b=age>.6?-.09*abs(sin((age-.6)*11))*Math.exp(-(age-.6)*6):0,fl=sin(min(1,age/.7)*PI),a=k*k;
 g.rotation.order='YXZ';g.rotation.set(-PI/2*(a+b),face,side*.3*a);g.position.y=y+.2*a;
 if(!h)return;
 h.arms.forEach((l,i)=>l.rotation.x=-2.3*fl-(i?.15:.55)*k);
 h.legs.forEach((l,i)=>l.rotation.x=(i?.3:-.25)*k-(i?.2:.6)*fl);
 h.knees&&h.knees.forEach((q,i)=>q.rotation.x=1.3*fl+(i?.1:.55)*k);
}
function walkAnim(h,v){h.g8=(h.g8||0)+((v?1:0)-(h.g8||0))*.18;const q=sin(t*9)*.65*h.g8;h.legs.forEach((l,i)=>l.rotation.x=i?q:-q);h.knees.forEach((k,i)=>k.rotation.x=max(0,i?q:-q))}
function arrestStep(dt,rdt){
 const a=arr,c=a.c,o=a.o,far='Chạy thoát! Công an vẫn đang đuổi';let ow=false,pw=false;a.t+=dt;
 if(a.p<3&&!wanted)return cancel('Hết bị truy nã');
 a.fx-=rdt;copTr.visible=copFl.visible=a.fx>0;
 if(a.p===0){
  if(go(c,a.s.x,a.s.z,11,dt)||a.t>2){c.h=Math.atan2(c.z-me.z,me.x-c.x);a.p=1;a.t=0}
  place(c);if(hypot(me.x-c.x,me.z-c.z)>18){reinforce(c);return cancel('Công an gọi thêm người chặn đầu!')}
 }else if(a.p===1){
  if(a.t>.7){[o.x,o.z]=side(c,.9,-.6);a.p=2;a.t=0;officer.visible=true}
 }else if(a.p===2){
  const d=hypot(me.x-o.x,me.z-o.z),fleeing=d>3.5&&hypot(me.x-a.px,me.z-a.pz)>2*dt,mv=hypot(me.x-a.px,me.z-a.pz)>.8*dt;
  a.px=me.x;a.pz=me.z;a.ct+=dt;a.hold-=dt;
  if(d>18||a.ct>12){a.p=-1;a.t=0;a.gun=false;holster();reinforce(c);say('Công an chạy về xe, gọi thêm người chặn đầu!')}
  else{
   a.flee=fleeing?a.flee+dt:0;
   if(a.flee>1.2&&!ride){if(!a.gun){a.gun=true;a.cool=.6;say('Đứng lại! Không tôi bắn!')}}
   else if(!fleeing||ride)a.gun=false;
   if(t<crawl)a.gun=false;
   if(a.gun&&(a.cool-=dt)<=0){a.cool=1.8;a.hold=.5;a.fx=.12;shoot(o,a.shots++>0&&random()<.6)}
   cgun.visible=a.gun;
   if(d>1.1){if(a.hold<=0){go(o,me.x,me.z,5.5,dt);ow=true}a.grab=max(0,(a.grab||0)-dt*.5)}
   else if(!ride||abs(ride.s)<4){
    if(!a.warned){a.warned=1;say('Bị giữ! Đứng yên để bị còng, bấm Nhảy để giằng ra')}
    a.grab=clamp((a.grab||0)+(mv?-dt*.6:dt/1.5),0,1);
    if(a.grab>=1)lockUp();
   }
  }
 }else if(a.p===-1){
  const[x,z]=side(c,.9,-.6);ow=!go(o,x,z,6.5,dt);
  if(!ow||a.t>4)return cancel('Công an lên xe đuổi tiếp!');
 }else if(a.p===3){
  o.h=me.h;o.x=me.x-sin(me.h)*.8;o.z=me.z-cos(me.h)*.8;
  if(a.t>1.8){if(atPost())return bust();if(a.water)toRide();else{a.p=4;a.t=0}}
 }else if(a.p===4){
  const[x,z]=side(c,.9,-.4);pw=ow=!go(me,x,z,2.6,dt);me.y=c.y;o.h=me.h;o.x=me.x-sin(me.h)*.8;o.z=me.z-cos(me.h)*.8;
  if(!pw||a.t>6)toRide();
 }else if(a.p===5){
  const[x,z]=a.pts[0];if(go(c,x,z,24,dt))a.pts.shift();
  me.x=c.x;me.z=c.z;me.h=c.h;yaw+=wrap(c.h-yaw)*min(1,rdt*3);
  if(!a.pts.length){c.h=-PI/2;a.p=6;a.t=0;[me.x,me.z]=side(c,.9,-.2);o.x=me.x-.8;o.z=me.z;me.h=o.h=0;officer.visible=true}
  place(c);me.y=c.y;
 }else{
  yaw+=wrap(-yaw)*min(1,rdt*3);
  if(a.t>.7){pw=ow=!go(me,140,55,2.6,dt);o.h=me.h;o.x=me.x-sin(me.h)*.8;o.z=me.z-cos(me.h)*.8;if(!pw)return bust()}
 }
 if(a.p===5)seat(c,true);else{seat(c,false);c.rb.visible=!officer.visible}
 if(officer.visible){officer.position.set(o.x,me.y,o.z);officer.rotation.y=o.h;walkAnim(ofc,ow);ofc.arms.forEach(x=>x.rotation.x=a.p>=3?-.8:ow?sin(t*9)*.3:0);if(a.gun)ofc.arms[0].rotation.x=-1.55}
 if(a.p>=3){
  man.visible=true;man.position.set(me.x,me.y,me.z);man.rotation.y=me.h;walkAnim({legs,knees},pw);
  if(a.p===5){const[x,z]=side(c,0,-.38);man.position.set(x,c.y+.22,z);legs.forEach(q=>q.rotation.x=-1.35);knees.forEach(q=>q.rotation.x=1.35)}
  arms.forEach((x,i)=>x.rotation.set(.55,0,i?-.35:.35));elbows.forEach((x,i)=>x.rotation.set(0,0,i?-.25:.25));
 }
}

/* ===== Xe, điện thoại, đổi nhân vật ===== */
function near(){
 let best=null,bd=99;
 for(const v of[bike,car,boat,...ARMY]){const d=hypot(me.x-v.x,me.z-v.z);if(d<(v===boat?6.5:4.5)&&d<bd&&!v.sunk&&!v.dead&&abs(me.y-v.y)<3){best=v;bd=d}}
 return best;
}
function useVehicle(){
 if(!ride&&t<crawl)return say('Đang lết, leo lên xe không nổi');
 if(fly||arr&&arr.p>=3)return;
 const j=!near()&&jackable();if(j)return steal(j);
 if(!ride){ride=near();if(!ride)say('Lại gần xe hoặc vỏ lãi rồi bấm nút');return}
 if(ride.air&&ride.y>2)return say('Hạ xuống đất rồi mới xuống được');
 const o=ride;ride=null;bt=false;me.vy=0;o.s*=.3;
 if(o===boat){
  me.x=o.x;if(abs(o.z)>9){me.z=sign(o.z)*16.3;me.y=0}else{me.z=o.z+1.6;me.y=-1.2}
 }else{
  me.x=o.x;me.z=o.z;me.y=o.y;me.ground=o.ground;move(me,-cos(o.h)*1.8,sin(o.h)*1.8);
 }
}
function jump(){const o=ride||me;if(o.army)return;
 if(arr&&arr.p===2&&(arr.grab||0)>0){const dx=me.x-arr.o.x,dz=me.z-arr.o.z,L=hypot(dx,dz)||1;arr.grab=max(0,arr.grab-.25);arr.hold=.9;arr.o.x-=dx/L*1.8;arr.o.z-=dz/L*1.8;say('Giằng ra!');return}if(!fly&&!(arr&&arr.p>=3)&&!(!ride&&t<limp)&&o!==boat&&o!==car&&o.ground){o.vy=ride?7.5:8.5;o.ground=false}}
$('f').onpointerdown=useVehicle;$('j').onpointerdown=jump;$('tk').onpointerdown=()=>{if(tkN)talkNpc(tkN)};$('run').onpointerdown=()=>{runOn=true};$('run').onpointerup=$('run').onpointercancel=$('run').onpointerleave=()=>{runOn=false};
$('ph').onclick=()=>{$('phone').hidden=!$('phone').hidden;mView(false)};
$('sk').onpointerdown=()=>{bt=!bt&&energy>.1};
$('sw').onclick=()=>{
 if(fly)return;if(wanted||jail)return say('Đang bị truy nã hoặc tạm giam, chưa đổi được');
 if(ride)useVehicle();
 const a={t:0,x:me.x,z:me.z};hero=(hero+1)%3;me=heroes[hero].p;fly=a;job=null;dress();
 say(heroes[hero].n+': '+heroes[hero].k);
};
// Bạn chí cốt báo đời
const PALS=[
 {n:'Tèo Lém',c:0xf0c030,at:[-80,-36],pay:3e6,do:'bắt gà đá nhà ông Sáu',hi:'Ê mậy, gà ông Sáu ngủ hết rồi, đi "mượn" vài con không?',oops:'Thằng Tèo làm gà gáy rân trời!'},
 {n:'Tí Nổ',c:0x30a0e0,at:[84,-36],pay:2e6,do:'hái trộm xoài vườn bà Năm',hi:'Xoài bà Năm chín cây rồi đại ca! Em canh cho, bao êm.',oops:'Thằng Tí rớt cái ạch từ trên cây xuống!'},
 {n:'Út Cò',c:0xe05070,at:[60,-105],pay:5e6,do:'lùa trộm bầy vịt chạy đồng',hi:'Anh Hai, bầy vịt ngoài đồng không ai coi. Trúng mánh đó!',oops:'Thằng Út hô to "Trúng mánh rồi!"'}];
const pal=group(scene);let palH=null,palI=0,callI=0,callT=0,ringT=40;pal.visible=false;
const hangUp=()=>{$('call').hidden=true;callT=0;ringT=60+random()*60};
function callPal(i,incoming){
 if(job)return say('Đang dở việc, xong đã rồi tính');if(wanted)return say('Đang bị truy nã, tụi nó không dám nghe máy');
 const p=PALS[i],[y,n]=$('call').querySelectorAll('button');callI=i;callT=15;
 $('calltxt').innerHTML='<b>'+(incoming?' ':'')+p.n+(incoming?' đang gọi':'')+'</b><br>'+p.hi;y.textContent='Đi liền!';n.textContent='Thôi mậy';$('call').hidden=false;noise(.15,.1);
}
$('call').onclick=e=>{const c=e.target.dataset.c;if(!c)return;const p=PALS[callI];hangUp();
 if(c==='0')return say(p.n+': Nhát quá vậy cha nội!');if(job||wanted||arr)return;
 job={steal:p,pay:p.pay,pts:[p.at,[0,118]]};palI=callI;
 if(palH)pal.remove(...pal.children);palH=makeHuman(pal,p.c,0x24242a,0);pal.position.set(me.x+1.5,me.y,me.z+1.5);
 say('Đi '+p.do+'. Theo chấm vàng!')};
function palStep(dt){
 if(callT>0&&(callT-=dt)<=0)hangUp();
 if(!jail&&!job&&!wanted&&!arr&&!fly&&$('call').hidden&&(ringT-=dt)<=0)callPal(random()*3|0,true);
 pal.visible=!!(job&&job.steal&&!ride&&!arr);if(!pal.visible)return;
 const q=pal.position,d=hypot(me.x-q.x,me.z-q.z),o={x:q.x,z:q.z,h:pal.rotation.y};
 if(d>25){o.x=me.x+1.5;o.z=me.z+1.5}else if(d>2.2)go(o,me.x,me.z,6,dt);
 q.set(o.x,me.wet?-2.3:me.y,o.z);pal.rotation.y=o.h;walkAnim(palH,d>2.2);
}
// Công an trực, né tường, bị đánh, phòng giam
const officeMan=(x,z,c,cap)=>{const g=group(scene),h=makeHuman(g,c,0x525a2e,1);if(cap){part(g,'cyl',0x525a2e,0,2.23,-.01,.36,.08,.36);part(g,'cyl',0xc8202a,0,2.185,-.01,.37,.035,.37)}g.position.set(x,0,z);g.rotation.order='YXZ';g.rotation.y=PI;return{g,h}};
const desk=[134,141,0].map(x=>{const m=officeMan(x,63.2,0x7a8440,1);return{x,z:63.2,h:PI,ra:1,ko:0,fig:m.g,h3:m.h,home:x}});
const mate=desk[2];mate.dead=true;mate.fig.visible=false; // anh ngồi sau xe
function squadStep(dt){
 for(const q of desk){let mv=false,to=null;const c=cops[0];
  if(q===mate){const on=!!c.foot&&!arr;if(on&&q.dead){[q.x,q.z]=side(c,-.9,-.6);q.ko=0}q.dead=!on;q.fig.visible=on;if(!on)continue}
  else if(arr||jail){q.x=q.home;q.z=63.2;q.h=PI}
  const down=q.ko>t,hunt=!down&&wanted&&!arr&&!jail&&!fly&&(q===mate||hypot(me.x-140,me.z-56)<90);
  const inside=q.x>130&&q.x<150&&q.z>55.5,meIn=me.x>130&&me.x<150&&me.z>56.5&&me.z<68.5;
  if(hunt){if(hypot(me.x-q.x,me.z-q.z)<20)evade=0;to=inside&&!meIn?[140,q.z>59.5?58.5:54]:[me.x,me.z];
   if(hypot(me.x-q.x,me.z-q.z)<=1.1&&t>arrCd&&(!ride||abs(ride.s)<4)){footEnd(c);if(!atPost()){c.x=me.x+3.5;c.z=me.z;place(c)}c.foot={x:q.x,z:q.z,h:q.h};takeOver(c);return}}
  else if(!down&&q!==mate&&hypot(q.x-q.home,q.z-63.2)>.4)to=inside?(q.z<58?[140,58.5]:[q.home,63.2]):[140,hypot(q.x-140,q.z-54)<1?58.5:54];
  const sw=floorAt(q.x,q.z,0)===null;
  if(to)mv=!walk(q,to[0],to[1],sw?3.6:5.5,dt);else if(!down&&q!==mate)q.h=PI;
  q.fig.position.set(q.x,sw?-2.2:abs(q.x)<4.3&&abs(q.z)<30?bridgeH(q.z):0,q.z);
  if(down){q.dy??=Math.atan2(me.x-q.x,me.z-q.z);slump(q.fig,q.h3,12-(q.ko-t),q.dy,-1,q.fig.position.y)}else{q.dy=undefined;q.fig.rotation.set(sw?.35:0,q.h,0)}
  if(!down)walkAnim(q.h3,mv);if(!down)q.h3.arms.forEach((a,i)=>a.rotation.x=sw?sin(t*7+i*PI)*1.4-1.2:mv?sin(t*9+i*PI)*.5:0)}
}
const kin=officeMan(140,52,0x8a3a6a);Object.assign(kin,{x:140,z:52,h:0,h3:kin.h});kin.g.visible=false;
let jail=0,kinStep=0;
const solid=(x,z)=>walls.some(w=>abs(x-w[0])<w[2]+.25&&abs(z-w[1])<w[3]+.25);
function walk(o,tx,tz,v,dt){const dx=tx-o.x,dz=tz-o.z,d=hypot(dx,dz);if(d<.3)return true;
 const b=Math.atan2(dx,dz),sd=o.sd||1,L=min(1.4,d),stuck=solid(o.x,o.z);
 for(const k of[0,.7,1.4,2.1,-.7,-1.4,-2.1,PI]){const h=b+k*sd;
  if(stuck||!solid(o.x+sin(h)*L,o.z+cos(h)*L)&&!solid(o.x+sin(h)*L/2,o.z+cos(h)*L/2)){if(k&&k!==PI)o.sd=sign(k*sd);o.h=h;const m=min(d,v*dt);o.x+=sin(h)*m;o.z+=cos(h)*m;break}}
 return false}
function copHit(x,dmg){
 if(x.fig){x.ko=t+12;return crime(2,'Đánh công an!')}
 const c=x.cop||x;if(!c.foot){const[px,pz]=side(c,.9,-.6);c.foot={x:px,z:pz,h:0,t:0}}
 c.foot.hp=(c.foot.hp??100)-(dmg||35);if(c.foot.hp<=0){c.foot.hp=100;c.ko=t+12;say('Anh công an gục rồi!')}}
function freeJail(msg){jail=0;jailDoor[2]=0;say(msg)}
// công an rút súng (từ 2 sao)
const gun=part(scene,'box',0x111111,0,0,0,.12,.18,.55);gun.visible=false;
let gunCd=1.5,fxT=0,aimT=0,shooter=null;
function copGun(dt){
 if(arr){gun.visible=false;shooter=null;return}
 if(fxT>0&&(fxT-=dt)<=0)copTr.visible=copFl.visible=false;
 if(aimT>0)aimT-=dt;
 const can=wanted>=2&&!jail&&!fly&&t>=crawl&&t>arrCd;
 if(can&&(gunCd-=dt)<=0){
  const c=cops[0],list=desk.filter(q=>!q.dead&&q.ko<=t).map(q=>({o:q,h:q.h3}));
  if(c.ko<=t)list.push(c.foot?{o:c.foot,h:c.wh}:{o:c,h:null});
  const dist=q=>hypot(me.x-q.o.x,me.z-q.o.z),
   clear=q=>[.2,.4,.6,.8].every(k=>!solid(q.o.x+(me.x-q.o.x)*k,q.o.z+(me.z-q.o.z)*k));
  shooter=list.filter(q=>dist(q)>2.5&&dist(q)<24&&clear(q)).sort((a,b)=>dist(a)-dist(b))[0]||null;
  if(shooter){gunCd=max(1,2.6-wanted*.3);fxT=.12;aimT=.6;const p={x:shooter.o.x,z:shooter.o.z};shoot(p,random()<.55);copTr.visible=copFl.visible=true}
 }
 gun.visible=can&&aimT>0&&!!shooter;
 if(gun.visible){const o=shooter.o,h=Math.atan2(me.x-o.x,me.z-o.z),y=abs(o.x)<4.3&&abs(o.z)<30?bridgeH(o.z):0;
  gun.position.set(o.x+sin(h)*.8-cos(h)*.37,y+1.6,o.z+cos(h)*.8+sin(h)*.37);gun.rotation.y=h;
  if(shooter.h)shooter.h.arms[0].rotation.x=-1.55}
}
function jailStep(dt){
 squadStep(dt);copGun(dt);
 if(jailDoor[2]===0&&!jail&&me.z<60.5)jailDoor[2]=1.1;
 if(kinStep){const to=kinStep===1?[140,58.5]:[146.8,60.8];if(go(kin,to[0],to[1],3,dt)){if(kinStep===1)kinStep=2;else{kinStep=0;const h=heroes[hero];h.m=max(0,h.m-2e6);freeJail('Má bảo lãnh rồi (2 triệu). Về nhà má tính sổ!')}}
  kin.g.position.set(kin.x,0,kin.z);kin.g.rotation.y=kin.h;walkAnim(kin.h3,!!kinStep)}
 else if(jail&&(jail-=dt)<=0)freeJail('Hết hạn tạm giữ, được về');
 kin.g.visible=kinStep>0}
$('phone').onclick=e=>{
 const a=e.target.dataset.a;if(!a||arr&&arr.p>=3)return;if(!/^(music|mback|mplay|mprev|mnext|m[0-2])$/.test(a))$('phone').hidden=true;
 const h=heroes[hero];
 if(a==='kin'){if(!jail)return say('Có bị nhốt đâu mà kêu má');if(!kinStep){kinStep=1;Object.assign(kin,{x:140,z:52});say('Alo má! Con đang ở ủy ban... má đang tới')}return}
  if(jail)return say('Đang bị tạm giữ, chỉ gọi người thân được thôi');
  if(/^c\d$/.test(a))return callPal(+a[1],false);
 if(a==='music'){mView(true);return}
  if(a==='mback'){mView(false);return}
  if(a==='mplay'){mToggle();return}
  if(a==='mprev'){mSet(mIdx-1,!mus.paused);return}
  if(a==='mnext'){mSet(mIdx+1,!mus.paused);return}
  if(/^m[0-2]$/.test(a)){mSet(+a[1],true);return}
  if(a==='time'){hour=hour<.45?.53:hour<.61?.66:.05;return say(hour<.1?'Trời sáng':hour<.6?'Hoàng hôn':'Trời tối')}
 if(a==='neon'){if(neon)return say('Đã có neon, đợi trời tối');if(h.m<2e6)return say('Không đủ tiền');h.m-=2e6;neon=true;return say('Đã gắn neon cho xe máy và xe hơi')}
 if(a==='bike'||a==='boat'){
  if(ride||fly)return say('Xuống xe rồi mới gọi được');
  let x=clamp(me.x+sin(me.h)*3,-250,250),z=me.z+cos(me.h)*3;
  if(a==='bike'){if(abs(z)<17)z=me.z<0?-18:18;Object.assign(bike,obj(x,0,z,me.h),{sunk:0});say('Xe máy độ tới rồi')}
  else{z=me.z<0?-11:11;if(abs(x)<6)x=8;if(z>0&&x>11&&x<18)x=20;if(x<-35&&x>-72)x=-32;Object.assign(boat,obj(x,-1.2,z,PI/2));say('Vỏ lãi đợi ở mé sông gần nhất')}
 }else if(a==='clear'){
  const cost=wanted*1e6;
  if(!wanted)say('Đang sạch, khỏi lo');else if(h.m<cost)say('Không đủ tiền lo lót');else{h.m-=cost;wanted=0;say('Xong, hết sao rồi')}
 }else{
  const race=a==='race';
  job={race,time:75,pay:race?2e6:5e6,pts:race?[[40,36],[0,36],[0,-36],[-50,-36]]:[random()<.5?[-80,-36]:[80,-36]]};
  if(!race)say('Đã nhận hàng lậu. Đừng để công an hay người dân thấy!');else say('Đua! Chạy qua các cột vàng');
 }
};
onkeydown=e=>{if(paused)return;keys[e.code]=true;if(e.repeat)return;if(e.code==='KeyF')useVehicle();if(e.code==='Space')jump()};
onkeyup=e=>keys[e.code]=false;
const freeInput=()=>{for(const k in keys)keys[k]=false;joy.x=joy.y=0;joy.id=look=null;$('knob').style.transform=''};
onblur=freeInput;
// lần chạm đầu: toàn màn hình và khóa ngang (máy nào không cho thì đã xoay bằng CSS)
addEventListener('pointerup',async()=>{if(!matchMedia('(pointer:coarse)').matches)return;try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}},{once:true});
$('full').onclick=async()=>{try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){say('Hãy xoay ngang điện thoại để chơi rộng hơn')}};

