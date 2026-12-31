/* ===== Menu, bản đồ lớn, việc làm, sắm đồ ===== */
let way=null,fishT=0,rent=0;
const sheet=ui('inset:0;z-index:20;background:#0b1433ee;display:none;flex-direction:column;align-items:center;justify-content:safe center;overflow:auto;gap:8px;pointer-events:auto;color:#fff;font-size:20px');
const big2=(p,t,fn)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='border-radius:12px;padding:6px 22px;min-width:220px';b.onclick=()=>fn(b);p.appendChild(b);return b};
function setPause(v){paused=v;sheet.style.display=v?'flex':'none';freeInput();firing=false;applySound()}
function menu(){
 sheet.textContent='Tạm dừng';setPause(true);
 big2(sheet,'Chơi tiếp',()=>setPause(false));
 big2(sheet,mute?'Bật âm thanh':'Tắt âm thanh',b=>{mute=!mute;b.textContent=mute?'Bật âm thanh':'Tắt âm thanh';applySound()});
 const Q=['Đồ họa: tự động','Đồ họa: đẹp','Đồ họa: nhẹ máy'];let q=fixQ?(level?2:1):0;
 big2(sheet,Q[q],b=>{q=(q+1)%3;b.textContent=Q[q];fixQ=q>0;if(q)setLevel(q===1?0:3)});
 big2(sheet,own.noLock?'Tự ghim: tắt':'Tự ghim: bật',b=>{own.noLock=own.noLock?0:1;b.textContent=own.noLock?'Tự ghim: tắt':'Tự ghim: bật';save()});
 let sure=false;big2(sheet,'Chơi lại từ đầu',b=>{if(!sure){sure=true;b.textContent='Bấm lần nữa để xóa save';return}removeEventListener('pagehide',save);try{localStorage.removeItem(KEY_S)}catch(e){}location.reload()});
}
const mb=document.createElement('button');mb.id='mb';mb.setAttribute('aria-label','Tạm dừng');mb.style.cssText='position:fixed;right:218px;top:calc(10px + max(env(safe-area-inset-top,0px),28px));width:46px;height:46px';mb.onclick=menu;document.body.appendChild(mb);
window.cbBack=()=>{if(document.getElementById('wt-intro'))return false;const m=$('bm-ov');if(m&&m.style.display==='flex')$('bm-x').click();else if(paused)setPause(false);else menu();return true};
const PLACES=[['Chợ',...PT.cho],['Hội chợ',...PT.hoi],['Nhà',...PT.nha],['Công an',140,60],...SHOPS.map(q=>[q.n,q.x,q.z])];
$('map').onpointerdown=e=>{
 e.stopPropagation();sheet.textContent='Chạm để đặt điểm đến';setPause(true);
 const c=document.createElement('canvas'),g=c.getContext('2d'),o=ride||me;c.width=1168;c.height=928;c.style.cssText='position:static;width:min(94%,560px)';sheet.appendChild(c);
 g.scale(2,2);g.translate(292,232);const box=(f,x,z,w,h)=>{g.fillStyle=f;g.fillRect(x,z,w,h)};
 box('#2389b5',-292,-232,584,464);box('#e6d3a3',-282,-224,564,448);box('#3f5a36',-256,-200,512,400);g.strokeStyle='#c9cbc6';g.lineWidth=9;g.strokeRect(-272,-214,544,428);box('#3a8fc4',-256,-15,512,30);for(const k of[-1,1])box('#c9cbc6',-260,k*36-4,520,8);box('#e8e8e2',-4,-200,8,400);
 g.font='600 13px sans-serif';g.textAlign='center';
 for(const[n,x,z]of PLACES){box('#f5c64f',x-3,z-3,6,6);g.fillStyle='#fff';g.fillText(n,x,z-6)}
 box('#ff3020',o.x-5,o.z-5,10,10);
 c.onpointerdown=v=>{const r=c.getBoundingClientRect();let x=v.clientX-r.left-r.width/2,y=v.clientY-r.top-r.height/2;if(rot)[x,y]=[y,-x];const k=584/c.offsetWidth;way=[x*k,y*k];setPause(false);say('Đã đặt điểm đến')};
 big2(sheet,'Đóng',()=>setPause(false));
};
function start(j,msg){if(job)return say('Đang dở việc, xong đã rồi tính');if(wanted)return say('Cắt đuôi công an đã');j.v=ride;job=j;say(msg)}
const race=(pts,o)=>{let d=0,p=[o.x,o.z];for(const q of pts){d+=hypot(q[0]-p[0],q[1]-p[1]);p=q}if(!job&&!wanted&&pay(2e5))start({race:true,pts,time:d/11+10,pay:1e6},'Đua! Đi theo cột vàng')};
const jobs=[0,1,2].map(()=>btn(0,b=>0));
const buy=(k,cost,msg)=>{if(!own[k]&&pay(cost)){own[k]=1;say(msg);save()}};
const redL=group(scene);for(let i=-3;i<=3;i++)part(redL,'ball',0xe03020,PT.nha[0]+i*2,3.2,PT.nha[1]-6,.7,.8,.7);
function life(dt){
 const o=ride||me,list=[];
 if(ride===boat){list.push(['Câu cá',()=>{if(abs(boat.s)>1)return say('Dừng ghe lại mới câu được');if(!fishT){fishT=4;say('Thả câu...')}}],
  ['Chở hàng',()=>start({pts:[[-110,0],[110,0]],pay:4e5},'Chở hàng dọc sông')],
  ['Đua vỏ 200k',()=>race([[60,0],[130,0],[-60,0],[-130,0]],o)])}
 if(ride===bike){list.push(['Xe ôm',()=>{const a=[PT.cho,PT.hoi,PT.nha,PT.tay,PT.dongB].sort(()=>random()-.5);start({pts:[a[0].slice(),a[1].slice()],pay:15e4},'Đón khách rồi chở tới nơi')}],
  ['Đua xe 200k',()=>race([[0,-36],[100,-36],[0,-36],[0,36],[-100,36]],o)])}
 if(!ride&&hypot(me.x-PT.nha[0],me.z-PT.nha[1])<10){
  if(own.nha)hp=min(100,hp+10*dt)}
 jobs.forEach((b,i)=>{const a=list[i];b.style.display=a&&!job?'':'none';if(a){if(b.textContent!==a[0])b.textContent=a[0];b.onclick=a[1]}});
 if(fishT){if(ride!==boat||abs(boat.s)>1)fishT=0;else if((fishT-=dt)<=0){fishT=0;const k=(2+(random()*13|0))*1e4;heroes[hero].m+=k;say('Dính cá! Bán được '+k.toLocaleString('vi-VN')+'đ')}}
 if(job&&job.v&&ride!==job.v){job=null;say('Bỏ ngang việc rồi')}
 if(own.ruong&&(rent+=dt)>=60){rent=0;heroes[hero].m+=2e5;say('Lúa trúng mùa, thu 200.000đ')}
 redL.visible=!!own.nha;
 if(way&&hypot(o.x-way[0],o.z-way[1])<8){way=null;say('Tới nơi rồi')}
}
function pop(text,x,y,col){const e=document.createElement('div');e.className='pop';e.textContent=text;e.style.cssText=`left:${x}%;top:${y}%;color:${col}`;document.body.appendChild(e);setTimeout(()=>e.remove(),700)}
const hv=new T.Vector3();
function hitFx(n,d,dead){hv.set(n.x,2.4,n.z).project(cam);if(hv.z<1)pop(dead?'Hạ gục':'−'+Math.round(d),(hv.x+1)*50,(1-hv.y)*50,dead?'#ff6a4a':'#fff');stat.hit++;if(navigator.vibrate)navigator.vibrate(dead?40:15)}
const stat={hit:0,run:0,earn:0},CH=[['hit','Đánh hoặc bắn trúng',8,3e5],['run','Chạy xe (mét)',800,3e5],['earn','Kiếm tiền (nghìn đồng)',500,4e5]];
const chip=ui('left:calc(170px + env(safe-area-inset-left,0px));top:calc(68px + max(env(safe-area-inset-top,0px),28px));font:600 12px sans-serif;color:#ffe9a8;background:#0d1c24cc;padding:2px 8px;border-radius:8px;white-space:nowrap');
let lastM=null,lastHero=-1;
let chipStep='',chipT=0;
function progress(dt){
 const m=heroes[hero].m;if(hero===lastHero&&m>lastM){const g=m-lastM;stat.earn+=g/1e3;pop('+'+g.toLocaleString('vi-VN')+'đ',50,40,'#8fe37a')}
 lastM=m;lastHero=hero;
 if(ride)stat.run+=abs(ride.s)*dt;
 const c=CH[(own.ch||0)%CH.length],k=c[0];own.cp=(own.cp||0)+stat[k];stat.hit=stat.run=stat.earn=0;
 if(own.cp>=c[2]){own.ch=(own.ch||0)+1;own.cp=0;heroes[hero].m+=c[3];lastM=heroes[hero].m;say('Xong thử thách, thưởng '+c[3].toLocaleString('vi-VN')+'đ');save()}
 const txt=c[1]+' '+Math.floor(own.cp)+'/'+c[2];if(chip.textContent!==txt)chip.textContent=txt;
 const step=(own.ch||0)+':'+Math.floor(own.cp/c[2]*4);if(step!==chipStep){chipStep=step;chipT=4}chipT-=dt;chip.style.visibility=chipT>0?'':'hidden';
}
function helped(){own.rep=min(10,(own.rep||0)+1);
 if(own.rep>=3&&!stash&&random()<.6){stash=[pick([-1,1])*(30+random()*80),pick([-36,36])];way=stash.slice();say('Bà con chỉ chỗ giấu đồ, xem bản đồ')}}
function chooseWay(j){
 sheet.textContent='Làm kiểu nào?';setPause(true);
 const go2=(t,fn)=>big2(sheet,t,()=>{fn();setPause(false)});
 go2('Đi đàng hoàng',()=>{});
 go2('Làm liều: tính giờ, tiền x2',()=>{let d=0,p=[me.x,me.z];for(const q of j.pts){d+=hypot(q[0]-p[0],q[1]-p[1]);p=q}j.race=true;j.time=d/7+12;j.pay*=2});
 go2('Lén lút: dính sao là hỏng, x1,6',()=>{j.sneak=true;j.pay*=1.6});
 go2('Đi đường sông bằng ghe, x1,4',()=>{j.pts=j.pts.map(([x])=>[x,0]);j.pay*=1.4;j.river=true});
}
let ev=null,evT=25,stash=null;
const evB=btn(0,()=>ev&&ev.act&&ev.act());
function evEnd(msg,money){if(money){heroes[hero].m+=money;helped()}if(msg)say(msg);scene.remove(ev.g);ev=null;evT=45+random()*45;save()}
function evStart(o){
 const type=pick(['push','drown','wed','chase']),g=group(scene),x=clamp(o.x+pick([-1,1])*(22+random()*20),-110,110),z=type==='drown'?0:pick([-36,36]);
 ev={type,g,x,z,life:80,p:0,men:[]};
 const man2=(dx,dz,shirtC,hat)=>{const q=group(g,dx,0,dz),h=makeHuman(q,shirtC,0x24242a,hat);ev.men.push({q,h});return q};
 if(type==='push'){const c=makeCar(0x6a8f5a,0,0);g.add(c);c.position.set(0,0,0);c.rotation.set(0,PI/2,0);man2(0,2,0xd8d0c0,0);say('Có xe chết máy, ra đẩy giùm')}
 if(type==='drown'){man2(0,0,0xf0a030,0);say('Có người rớt sông! Cứu với!')}
 if(type==='wed'){for(let i=0;i<6;i++)man2((i%2)*1.2,i*1.3-4,i<2?0xd01828:0xf0e0c0,0);say('Đám cưới đang chặn lộ')}
 if(type==='chase'){man2(0,0,0x303038,0);man2(-6,0,0xb8a860,1);ev.d=x>o.x?1:-1;say('Công an đang rượt người, chặn nó lại!')}
 g.position.set(x,0,z);
}
function evStep(o,dt){
 evB.style.display='none';
 if(stash&&hypot(o.x-stash[0],o.z-stash[1])<6){stash=null;heroes[hero].m+=1e6;say('Đào được hũ tiền 1.000.000đ')}
 if(!ev){if(job||wanted||cs||fly||jail){return}if((evT-=dt)<=0)evStart(o);return}
 const d=hypot(o.x-ev.x,o.z-ev.z),show=(t,fn)=>{ev.act=fn;evB.textContent=t;evB.style.display=''};
 if((ev.life-=dt)<=0||wanted||jail)return evEnd();
 if(ev.type==='push'){if(ev.p){ev.x+=2.5*dt;ev.g.position.x=ev.x;ev.p-=dt;if(!ride){me.x=ev.x-3;me.z=ev.z}if(ev.p<=0)return evEnd('Xe nổ máy rồi, cảm ơn nghen!',2e5)}else if(!ride&&d<5)show('Đẩy xe',()=>ev.p=3)}
 if(ev.type==='drown'){const q=ev.men[0].q;q.position.y=-2.1+sin(t*5)*.2;if(d<4&&(ride===boat||me.wet))show('Kéo lên',()=>evEnd('Cứu được rồi! Nhà họ hậu tạ',3e5))}
 if(ev.type==='wed'){ev.x+=.8*dt;ev.g.position.x=ev.x;ev.men.forEach(m=>walkAnim(m.h,true));
  if(ride&&abs(ride.s)>4&&d<3){own.rep=(own.rep||0)-2;crime(1,'Tông đám cưới!');return evEnd()}
  if(!ride&&d<6)show('Mừng cưới 50k',()=>{if(pay(5e4))evEnd('Cô dâu chú rể cảm ơn',1)})}
 if(ev.type==='chase'){ev.x+=ev.d*4.5*dt;ev.g.position.x=ev.x;ev.men.forEach((m,i)=>{m.q.rotation.y=ev.d*PI/2;if(i)m.q.position.x=-6*ev.d;walkAnim(m.h,true)});
  if(d<2.5)return evEnd('Chặn được rồi, công an thưởng',4e5);if(abs(ev.x)>125)return evEnd('Nó chạy mất rồi')}
}
/* tài sản: mua rồi thu tiền mỗi phút và có việc riêng */
const TS=[{k:'sap',n:'Sạp chợ',x:66,z:56,c:15e6,in:15e4,job:'Giao hàng chợ',pts:[PT.hoi,PT.nha]},{k:'ben',n:'Bến ghe',x:-20,z:18,c:25e6,in:3e5,job:'Chở khách qua sông',pts:[[60,0],[-90,0]]},{k:'quan',n:'Cà phê võng',x:-55,z:46,c:3e7,in:4e5,job:'Đi lấy cà phê',pts:[PT.cho,[-55,46]]}];
for(const a of TS)board(a.n,a.x,4,a.z,7,'#1d5a3a','#fff');
const tsB=btn(0,()=>tsB.go&&tsB.go());
/* ghe hàng neo dưới sông */
const barge=group(scene,35,-1.2,8);part(barge,'box',0x6b4526,0,.3,0,7,.7,2.6);part(barge,'box',0x2f6a8a,-1.8,1.3,0,2.4,1.3,2.2);for(let i=0;i<3;i++)part(barge,'ball',0x5a9a3a,.3+i*1.1,.9,0,1,.8,1.6);
const ghB=btn(0,()=>{own.hang=own.hang?0:1;say(own.hang?'Đã lấy ghe hàng: chậm hơn, tiền chở x2':'Trả ghe hàng');save()});
let income=0;
function world(dt){
 const o=ride||me;evStep(o,dt);
 const nearBall=hypot(o.x-football.position.x,o.z-football.position.z)<5.2;
 kickB.style.display=nearBall?'':'none';
 // Bóng lăn trên sân, nảy nhẹ và bật lại khi chạm đường biên.
 football.position.x+=ballVx*dt;football.position.z+=ballVz*dt;
 const bx=football.position.x-176,bz=football.position.z-145;
 if(abs(bx)>34.2){football.position.x=176+sign(bx)*34.2;ballVx*=-.58}
 if(abs(bz)>20.2){football.position.z=145+sign(bz)*20.2;ballVz*=-.58}
 ballVx*=Math.pow(.975,dt*60);ballVz*=Math.pow(.975,dt*60);
 if(hypot(ballVx,ballVz)<.08)ballVx=ballVz=0;
 football.position.y=.9+abs(hypot(ballVx,ballVz))*.012;
 football.rotation.x+=ballVz*dt/0.72;football.rotation.z-=ballVx*dt/0.72;
 const a=!ride&&!job&&TS.find(q=>hypot(q.x-me.x,q.z-me.z)<7);tsB.style.display=a?'':'none';
 if(a){const has=own[a.k];tsB.textContent=has?a.job:'Mua '+a.n+' '+a.c/1e6+'tr';tsB.go=()=>has?start({pts:a.pts.map(p=>p.slice()),pay:a.in*3},a.job):buy(a.k,a.c,'Đã mua '+a.n)}
 if((income+=dt)>=60){income=0;const v=TS.reduce((n,q)=>n+(own[q.k]?q.in:0),0);if(v){heroes[hero].m+=v;say('Thu tiền cơ ngơi')}}
 barge.visible=true;barge.position.y=-1.2+sin(t*2)*.06;
 ghB.style.display=ride===boat&&hypot(o.x-35,o.z-8)<9?'':'none';ghB.textContent=own.hang?'Trả ghe hàng':'Lấy ghe hàng';
 if(job&&job.sneak&&wanted){job=null;say('Lộ rồi, hỏng việc')}
 if(job&&job.river&&ride!==boat){const[x,z]=job.pts[0];if(hypot(me.x-x,me.z-z)<8)job=null,say('Đường sông mà bỏ ghe, hỏng việc')}
}
/* ba gác chạy lộ */
{const m=group(scene);part(m,'box',0x2a6a9a,0,.8,-.7,1.6,.35,1.7);for(const x of[-.75,.75])part(m,'cyl',0x111214,x,.4,-.8,.8,.2,.8,0,0,PI/2);part(m,'cyl',0x111214,0,.4,1,.8,.18,.8,0,0,PI/2);part(m,'box',0xc04030,0,.85,.6,.4,.5,.9);traffic.push({m,x:-30,z:38,d:-1,h:-PI/2,v:12,routeIndex:1,ba:1})}
/* máy độ ở gara */
gar.push((()=>{const b=btn(0,()=>{if(!own.may&&pay(5e6)){own.may=1;say('Máy độ: xe chạy lẹ hơn 25%');save()}});b.textContent='Máy 5tr';return b})());
let gait=0,stepP=0,dtS=1/60,steerS=0,lastF=0;
function tickBody(){if(paused||(frame>1&&document.getElementById('wt-intro'))){clock.getDelta();return}helm.visible=ride===bike;wheel.rotation.z+=.004;for(const c of cabs)c.rotation.z=-wheel.rotation.z;
 dtS+=(min(clock.getDelta(),.05)-dtS)*.25;const rdt=dtS;life(rdt);world(rdt);progress(rdt);
 if(hero!==1||ride!==bike||energy<=0)bt=false;
 energy=clamp(energy+rdt*(bt?-.17:.07),0,1);
 gunStep();hp=min(100,hp+rdt);const ts=bt?.35:wOpen?.2:slowT>0?.5:1,dt=rdt*ts;t+=dt;
 const held=!!arr&&arr.p>=3,jx=fly||held?0:clamp(joy.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),-1,1),jy=fly||held?0:clamp(joy.y+(keys.KeyS?1:0)-(keys.KeyW?1:0),-1,1);
 steerS+=(jx-steerS)*(1-Math.exp(-14*dt));
 for(const v of[bike,car,boat])if(!v.dead)drive(v,dt,ride===v?-jy:0,ride===v?steerS*(bt?2.2:1):0);
 for(const[v,hx,hz]of[[bike,3,38],[car,-16,36]]){
  if(!v.sunk){
   fall(v,dt,-1.3);
   if(v.wet){v.sunk=3;v.s=0;if(ride===v){ride=null;me.x=v.x;me.z=v.z;me.y=-1.2}say('Xe chìm rồi! Chờ vớt về chỗ cũ')}
  }else{v.sunk-=rdt;v.y-=dt*.8;v.s=0;if(v.sunk<=0)Object.assign(v,obj(hx,0,hz,v===bike?PI:PI/2),{sunk:0})}
 }
 let walk=0,sprint=runOn||!!keys.ShiftLeft;
 if(held){}else if(!ride){
  const fx=sin(yaw),fz=cos(yaw),dx=-fx*jy-fz*jx,dz=-fz*jy+fx*jx,m=hypot(dx,dz);
  if(m>.1){walk=min(m,1)*(me.wet?3:8)*(t<crawl?.18:t<limp?.4:1)*(sprint&&!me.wet&&t>=limp&&t>=crawl?1.75:1);me.h+=wrap(Math.atan2(dx,dz)-me.h)*(1-Math.exp(-16*dt));move(me,dx/m*walk*dt,dz/m*walk*dt)}
  fall(me,dt,-2.3);
 }else{
  me.x=ride.x;me.z=ride.z;me.h=ride.h;me.y=ride===boat?-1.5:ride.y+.25;me.wet=false;
 }
 if(!ride&&!held&&wi>1&&(aim||gunT>0))me.h+=wrap(yaw-me.h)*(1-Math.exp(-28*rdt));
  man.visible=ride!==car&&!(ride&&ride.army);man.position.set(me.x,me.y,me.z);man.rotation.y=me.h;man.rotation.z=!ride&&t<limp&&t>=crawl?sin(t*9)*.14:0;
 const prone=!ride&&!me.wet&&t<crawl;man.rotation.order='YXZ';man.rotation.x=prone?PI/2:0;if(prone)man.position.y+=.35;
 gait+=((walk?min(1,walk/8):0)-gait)*(1-Math.exp(-12*dt));stepP+=dt*(me.wet?6:4+8*gait)*(gait>.02?1:0);
  const g=gait,sw=sin(stepP)*.85*g,br=sin(t*2.2)*.03*(1-g),air=!ride&&!me.ground&&!me.wet;
  const set=(o,v)=>o.rotation.x+=(v-o.rotation.x)*(1-Math.exp(-24*dt));
  legs.forEach((l,i)=>set(l,ride?-1.35:air?(i?-.7:.35):i?sw:-sw));
  arms.forEach((a,i)=>set(a,ride?-1:me.wet?sin(stepP+i*PI)*1.4-1.2:air?-.9:(i?-sw:sw)*1.1+br));
  knees.forEach((k,i)=>set(k,ride?1.35:air?1:max(0,sin(stepP+(i?0:PI)+1.6))*1.5*g));
  elbows.forEach(e=>set(e,ride?-.45:-.12-g*.9));
  if(!ride&&!prone&&!me.wet){man.position.y+=abs(sin(stepP))*.11*g+br*.4;man.rotation.x=.16*g*g}
  if(prone){const k=walk?sin(t*5):0;arms.forEach((a,i)=>a.rotation.x=-2.5+(i?k:-k)*.6);legs.forEach((l,i)=>l.rotation.x=i?0:k*.15);knees.forEach(q=>q.rotation.x=.25)}
 if(!ride&&!prone&&restPose==='sit'){man.position.y-=.27;man.rotation.x=0;legs.forEach(l=>set(l,-1.28));knees.forEach(k=>set(k,1.32));arms.forEach(a=>set(a,-.18));elbows.forEach(e=>set(e,-.45));}
 if(!ride&&!prone&&restPose==='lie'){man.rotation.order='YXZ';man.rotation.x=PI/2;man.position.y+=.32;legs.forEach(l=>set(l,0));knees.forEach(k=>set(k,.08));arms.forEach(a=>set(a,-2.25));elbows.forEach(e=>set(e,-.25));}
 if(climbT>0&&!ride&&!prone){climbT=max(0,climbT-dt);const phase=1-climbT/1.15;man.position.y+=sin(phase*PI)*.8;man.rotation.x=-.18;arms.forEach((a,i)=>set(a,-2.25+(i?-.25:.25)*sin(t*12)));elbows.forEach(e=>set(e,-.9));legs.forEach((l,i)=>set(l,i?-.65:.45));knees.forEach(k=>set(k,.65));}
 if(ride===boat){arms[1].rotation.x=.8;elbows[1].rotation.x=-.2}
 bikeM.position.set(bike.x,bike.y,bike.z);bikeM.rotation.set(airPitch(bike,dt),bike.h,ride===bike?jx*clamp(bike.s/16,0,1)*.68:0,'YXZ');
 carM.position.set(car.x,car.y,car.z);carM.rotation.set(airPitch(car,dt),car.h,ride===car?-jx*clamp(car.s/30,0,1)*.09:0,'YXZ');
 boat.y=-1.2+sin(t*2)*.08;
 boatM.position.set(boat.x,boat.y,boat.z);boatM.rotation.set(-clamp(boat.s/16,0,1)*.09,boat.h,sin(t*1.7)*.03,'YXZ');
 // AI giao thông chạy vòng trên toàn bản đồ, qua đường bờ, đường dọc và cầu.
 for(const c of traffic){
  const nearPlayer=hypot(me.x-c.x,me.z-c.z)<9;
  const danger=nearPlayer&&(wanted>0||abs(ride?.s||0)>8||wi>0);
  if(danger&&c.driver&&!c.driverRun){c.driverRun=5.5;c.v=0;c.driver.visible=true;c.driver.position.set(c.x+c.d*1.8,0,c.z+1.8);c.driverHeading=Math.atan2(me.x-c.x,me.z-c.z)+PI;say('Tài xế hoảng sợ, bỏ xe chạy!')}
  if(c.driverRun>0){
   c.driverRun-=dt;c.v=0;const a=c.driverHeading;c.driver.position.x+=sin(a)*4.2*dt;c.driver.position.z+=cos(a)*4.2*dt;c.driver.rotation.y=a;
   const q=sin(t*10)*.65;c.driverRig.legs.forEach((l,i)=>l.rotation.x=i?q:-q);c.driverRig.knees.forEach((k,i)=>k.rotation.x=max(0,i?q:-q));
   c.driver.visible=abs(c.driver.position.x-cam.position.x)<100;
   if(c.driverRun<=0){c.driver.visible=false;c.driver.position.set(c.x,0,c.z)}
  }else{
   c.v=c.dead?0:12;
   if(c.v>0){
    if(!Number.isInteger(c.routeIndex))c.routeIndex=c.z<0?7:1;
    const [tx,tz]=AI_TRAFFIC_PATH[c.routeIndex%AI_TRAFFIC_PATH.length];
    if(go(c,tx,tz,c.v,dt))c.routeIndex=(c.routeIndex+1)%AI_TRAFFIC_PATH.length;
   }
  }
  c.y=abs(c.x)<=4.3&&abs(c.z)<30?bridgeH(c.z):0;
  c.m.visible=abs(c.x-cam.position.x)<100;
  c.m.position.set(c.x,c.y,c.z);c.m.rotation.y=c.h;
 }
 // Công an và truy nã
 cops.forEach(c=>c.m.visible=false);
 let seen=false,copNear=999,caught=null;
 for(const c of activeCops()){
  const mine=arr&&c===arr.c;c.m.visible=true;if(c.foot){seen=true;place(c)}else if(!held&&!mine&&!c.dead&&copStep(c,dt))seen=true;
  const d=hypot(me.x-c.x,me.z-c.z);copNear=min(copNear,d);
  if(mine||held||c.foot||c.dead||abs(me.y-c.y)>=2)continue;
  if(wanted){if(ride&&!ride.army&&!atPost()&&d<(c.boat?3.5:9)&&(!ride||abs(ride.s)<4))caught=c}else if(d<3.5&&ride&&abs(ride.s)>8&&!(ride.air&&ride.y>3))crime(1,'Tông công an!');
 }
 if(caught&&(!arr||arr.p===-1||caught.boat&&arr.p<3)&&!fly&&t-lastCrime>3&&t>arrCd){const w=caught.boat||me.wet;arrest(w?cops[0]:caught,w)}
 if(!held){smuggleStep();tipStep(dt)}
 footStep(dt);sharkStep(dt);
 if(arr){arr.c.m.visible=true;arrestStep(dt,rdt)}
 if(wanted){evade=seen||arr?0:evade+rdt;if(evade>=10){wanted=0;evade=0;say('Đã cắt đuôi!')}}
 if(!held)vehStep(dt);
 // Nhiệm vụ
 palStep(dt);jailStep(dt);beacon.visible=!!job;
 if(job){
  const[x,z]=job.pts[0];beacon.position.set(x,15,z);
  if(job.race)job.time-=dt;
  if(!fly&&hypot(me.x-x,me.z-z)<6){
   if(job.steal&&job.pts.length===1&&wanted)say('Cắt đuôi công an đã rồi mới về nhà chia của');else{job.pts.shift();
   if(job.steal&&job.pts.length===1){const p=job.steal;if(random()<.7)crime(1,p.oops);else say('Trót lọt! Đem về biệt thự chia');}if(!job.pts.length){heroes[hero].m+=job.pay;say((job.steal?'Chia của xong! Bạn được ':'Xong việc! Nhận ')+job.pay.toLocaleString('vi-VN')+'đ');job=null}}}
  if(job&&job.time<=0){job=null;say('Hết giờ, thua cuộc đua')}
 }
 // Camera, kể cả cảnh bay đổi nhân vật
 const o=ride||me,inside=houseStep(o,rdt);
 if(ride&&!look&&performance.now()-lastSwipe>1500&&o.s>1)yaw+=wrap(o.h-yaw)*min(1,rdt*2.5);
 const dist=ride?9.5:6.2,cy=max(o.y,-1.2)+(ride?1.9:2.1),back=cos(pitch)*dist;
 if(fly){
  fly.t+=rdt/2.8;const q=min(1,fly.t),k=clamp((q-.3)/.4,0,1),u=clamp(min(q,1-q)/.3,0,1),e=u*u*(3-2*u);
  const x=fly.x+(o.x-fly.x)*k,z=fly.z+(o.z-fly.z)*k;
  cam.position.set(x-sin(yaw)*back*(1-e*.9),max(cy+sin(pitch)*dist,.6)+e*120,z-cos(yaw)*back*(1-e*.9));cam.lookAt(x,cy*(1-e),z);
  camPos.copy(cam.position);if(q>=1)fly=null;
 }else{
  want.set(o.x-sin(yaw)*back,max(cy+sin(pitch)*dist,.6),o.z-cos(yaw)*back);
  if(inside)want.set(o.x-sin(yaw)*3.5,o.y+5+pitch*7,o.z-cos(yaw)*3.5);
  camPos.lengthSq()?camPos.lerp(want,1-Math.exp(-12*rdt)):camPos.copy(want);
  cam.position.copy(camPos);cam.lookAt(o.x,inside?o.y+.8:cy,o.z);
  if(aim){const fx=sin(yaw),fz=cos(yaw);cam.position.set(o.x-fx*2.4-fz*.9,o.y+2.3,o.z-fz*2.4+fx*.9);cam.lookAt(o.x+fx*20-fz*.9,o.y+2.3-(pitch-rec*.04)*7,o.z+fz*20+fx*.9)}
 }
 camFx(o,rdt,inside);indoorView(o,inside);seeFade.value=inside||aim?0:max(0,hypot(cam.position.x-o.x,cam.position.y-o.y-1,cam.position.z-o.z)-.6);
 sun.position.set(o.x+30,55,o.z+20);sun.target.position.set(o.x,0,o.z);
 // Giao diện
 areaName(o);
 if(bubN){
  bubT-=rdt;
  hv.set(bubN.x,2.7,bubN.z).project(cam);
  if(bubT<=0||bubN.st||hv.z>=1){bubN=null;bub.style.display='none'}
  else{bub.style.left=((hv.x+1)/2*innerWidth)+'px';bub.style.top=((1-hv.y)/2*innerHeight)+'px'}
 }
 const fov=aim?42:(cam.aspect<1?74:58)+(ride?min(14,abs(ride.s)*.45):0);if(abs(cam.fov-fov)>.3){cam.fov+=(fov-cam.fov)*min(1,rdt*10);cam.updateProjectionMatrix()}
 if(performance.now()-hudT>125){hudT=performance.now();
 const w=W[wi];$('x').style.display=aim?'':'none';$('x').className=target(w.r,wi<2?.5:aim?.09:.22)?'r':'';$('hp').textContent=' '+Math.ceil(hp)+'  '+w.n+(w.mag?w.rel?' nạp đạn…':' '+w.a+'/'+w.mag:'');$('gun').textContent=wi<2?'Đánh':'Bắn';
 $('name').textContent=heroes[hero].n+', '+(ride===bike?'xe máy độ':ride===car?'xe hơi':ride===boat?'vỏ lãi':ride&&ride.army?ride.army:me.wet?'đang bơi':'đi bộ')+((heroes[hero].bi||0)>=3?' (bị xa lánh)':'');
 
 $('stars').textContent='★'.repeat(wanted)+'☆'.repeat(5-wanted);$('stars').style.opacity=wanted&&evade>0&&performance.now()/300&1?.25:1;
 $('cash').textContent=heroes[hero].m.toLocaleString('vi-VN')+'đ';
 armoryBtn.style.display=hypot(me.x-292,me.z-132)<19?'block':'none';
 $('obj').textContent=job?(job.race?`Đua: còn ${job.pts.length} mốc, ${Math.ceil(job.time)} giây`:'Giao hàng tới cột vàng'):'';
 $('sk').hidden=!(hero===1&&ride===bike);$('sk').textContent=bt?'Tắt':'Chậm '+Math.round(energy*100)+'%';
 cv.style.filter=bt?'sepia(.45) saturate(1.7)':'';
 tkN=talkTarget();$('tk').hidden=!tkN;const n=!ride&&near();
 $('f').textContent=ride?'Xuống':n===boat?'Lên xuồng':!n&&jackable()?'Cướp xe':'Lên xe';$('f').style.borderColor=n?'#f5c64f':'';const fOk=ride||n||jackable();$('f').hidden=!fOk;
  const shoot=!ride||(!ride.army&&wi===3&&ride!==car);
  $('gun').hidden=!shoot;$('aim').hidden=!(shoot&&wi>=2);$('wp').hidden=!shoot;
  $('j').hidden=!(!ride||ride===bike);$('sw').hidden=!!ride;$('run').hidden=!!ride;for(const id of['act','climb']){const e=$(id);if(e)e.hidden=!!ride}
 }
 effects(dt,rdt,jx);sound(ts,copNear);if(!(frame%3))drawMap();juice(rdt,daylightN);cullBegin();blobStep();reflect(daylightN);R.render(scene,cam);cullEnd();autoQuality();
}
let errShown=false;
function tick(now=0){requestAnimationFrame(tick);if(touch&&now-lastF<10)return;lastF=now;try{tickBody()}catch(e){if(!errShown){errShown=true;console.error(e);const box=ui('left:6px;bottom:2px;z-index:200;color:#ff8a8a;font:11px sans-serif;background:#000a;padding:2px 6px');box.textContent='Lỗi: '+e.message;setTimeout(()=>box.remove(),8000)}}}
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();setTimeout(()=>location.reload(),800)});

