// ===== TỦ ĐỒ trong biệt thự =====
{const WX=-12.35,WZ=131.5,wood=RM('wood',0x6b3f1e);
mesh(scene,G.box,wood,WX,1.35,WZ,.9,2.7,2.8);mesh(scene,G.box,RM('wood',0x4a2a12),WX,2.78,WZ,1.05,.16,2.95);
for(const s of[-1,1]){mesh(scene,G.box,flatM(0xbfd8e0,{metalness:.8,roughness:.12}),WX+.47,1.55,WZ+s*.68,.04,1.9,1.1);mesh(scene,G.box,flatM(0xd8a020,{metalness:.7}),WX+.52,1.4,WZ+s*.1,.06,.25,.07)}
walls.push([WX,WZ,.55,1.45]);

const pantsM=std(TX.cloth,0),oldP=mat(0x24242a);man.traverse(m=>{if(m.material===oldP)m.material=pantsM});
const hats=[0,1,2,3,4].map(()=>group(man)),accs=[0,1,2,3].map(()=>group(man));
part(hats[1],'cone',0xe8d498,0,2.33,0,.82,.3,.82);
part(hats[2],'ball',0xc8302a,0,2.19,-.01,.37,.18,.36);part(hats[2],'box',0xc8302a,0,2.17,.19,.24,.025,.14);
part(hats[3],'cyl',0x4a6a3a,0,2.22,0,.68,.05,.68);part(hats[3],'cyl',0x4a6a3a,0,2.32,0,.45,.18,.45);
part(hats[4],'cyl',0x8a5a2a,0,2.23,0,.82,.05,.72);part(hats[4],'cyl',0x8a5a2a,0,2.37,0,.42,.26,.42);part(hats[4],'cyl',0x2a1a10,0,2.28,0,.44,.06,.44);
const scarfM=std(TX.scarf,0);part(accs[1],'ring',0xffffff,0,1.76,0,.34,.9,.34).material=scarfM;part(accs[1],'box',0xffffff,.08,1.55,.23,.15,.38,.05,0,0,.15).material=scarfM;
for(const x of[-.065,.065])part(accs[2],'box',0x0a0a0c,x,2.058,.17,.088,.05,.014);part(accs[2],'box',0x0a0a0c,0,2.068,.172,.045,.01,.012);
part(accs[3],'ring',0xf0b820,0,1.7,.07,.36,.45,.5,.4);

const CATS=[
 ['s','Áo',[['Mặc định'],['Bà ba nâu',0x7a4a2a],['Đen',0x1c1c20],['Trắng',0xf2f2ec],['Đỏ',0xc8302a],['Xanh dương',0x2a6ab0],['Xanh lá',0x3a7a4a],['Vàng',0xe8b82a],['Hồng',0xe87aa0]]],
 ['p','Quần',[['Đen',0x24242a],['Jean',0x3a5a86],['Kaki',0x8a7a52],['Trắng',0xe4e0d8],['Xanh lính',0x4a5a34],['Đỏ đô',0x6a2028]]],
 ['h','Nón',[['Mặc định'],['Nón lá'],['Lưỡi trai'],['Tai bèo'],['Cao bồi']]],
 ['k','Phụ kiện',[['Không'],['Khăn rằn'],['Kính râm'],['Dây chuyền vàng']]]];
const fit=()=>(own.tu||(own.tu={}))[hero]||(own.tu[hero]={s:0,p:0,h:0,k:0});
const dress0=dress;
dress=()=>{dress0();const f=fit();if(f.s){shirt.color.setHex(CATS[0][2][f.s][1]);tie.visible=false}pantsM.color.setHex(CATS[1][2][f.p][1])};

const css=document.createElement('style');css.textContent=
'#wbtn,#ward button{border-radius:12px;font-size:13px;padding:8px 10px}#wbtn{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:5}'+
'#ward{position:fixed;left:8px;top:8px;bottom:8px;width:240px;overflow-y:auto;touch-action:pan-y;z-index:8;padding:8px;background:#101114ee;border:3px solid #6b3f1e;border-radius:16px;color:#fff;font:700 14px system-ui,sans-serif}'+
'#ward div{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 10px}#ward button.on{background:#f5c64f;color:#1c1405;text-shadow:none}#ward[hidden],#wbtn[hidden]{display:none}';
document.head.appendChild(css);
const btn=document.createElement('button'),box=document.createElement('div');btn.id='wbtn';btn.textContent=' Tủ đồ';box.id='ward';btn.hidden=box.hidden=true;document.body.append(btn,box);
const draw=()=>{const f=fit(),y=box.scrollTop;box.innerHTML='<button data-x="1"> Đóng</button> Tủ đồ của '+heroes[hero].n+CATS.map(([key,name,list])=>'<p style="margin:8px 0 0">'+name+'</p><div>'+list.map(([n],i)=>'<button data-k="'+key+'" data-i="'+i+'"'+(f[key]===i?' class="on"':'')+'>'+n+'</button>').join('')+'</div>').join('');box.scrollTop=y};
btn.onclick=()=>{freeInput();me.h=yaw+PI;draw();box.hidden=false};
box.onclick=e=>{const{k,i,x}=e.target.dataset;if(x)box.hidden=true;if(!k)return;fit()[k]=+i;dress();draw();save()};
(function step(){const f=fit(),near=!ride&&!jail&&!arr&&!paused&&hypot(me.x-WX,me.z-WZ)<3.2;
 if(!near)box.hidden=true;btn.hidden=!near||!box.hidden;
 hats.forEach((g,i)=>g.visible=i===f.h&&!helm.visible);accs.forEach((g,i)=>g.visible=i===f.k);
 requestAnimationFrame(step)})();
dress()}

// ===== AB BANK: quầy giao dịch và app điện thoại =====
const bankAcc=i=>{const a=own.nh||(own.nh={});return a[i]||(a[i]={b:0,ls:[]})};
const bankLog=(i,s)=>{const a=bankAcc(i);a.ls.unshift(s);a.ls.length=min(a.ls.length,8)};
// kind: 'nap', 'rut' hoặc số thứ tự nhân vật nhận chuyển khoản
function bankDo(kind,v){
 if(jail||arr){say('Đang bị giữ, chưa giao dịch được');return}
 const h=heroes[hero],a=bankAcc(hero);v=Math.floor(v);
 if(!(v>0))return say('Nhập số tiền trước đã');
 if(v>(kind==='nap'?h.m:a.b))return say(kind==='nap'?'Không đủ tiền mặt':'Số dư không đủ');
 if(kind==='nap'){h.m-=v;a.b+=v;bankLog(hero,'Nạp +'+tien(v));say('Đã nạp '+tien(v))}
 else if(kind==='rut'){a.b-=v;h.m+=v;bankLog(hero,'Rút -'+tien(v));say('Đã rút '+tien(v))}
 else{a.b-=v;bankAcc(kind).b+=v;bankLog(hero,'Chuyển -'+tien(v)+' cho '+heroes[kind].n);bankLog(kind,'Nhận +'+tien(v)+' từ '+h.n);say('Đã chuyển '+tien(v)+' cho '+heroes[kind].n)}
 save();
}
const digits=s=>+String(s).replace(/\D/g,'');
function bankApp(){
 const a=bankAcc(hero);el('p','Số dư AB Bank: '+tien(a.b));
 const inp=el('input','');inp.inputMode='numeric';inp.placeholder='Số tiền';inp.onkeydown=e=>e.stopPropagation();
 for(const[k,n]of[['nap','Nạp'],['rut','Rút']])el('button',n,()=>{bankDo(k,digits(inp.value));appScreen('bank')});
 heroes.forEach((h,i)=>{if(i!==hero)el('button','Chuyển cho '+h.n,()=>{bankDo(i,digits(inp.value));appScreen('bank')},'w')});
 el('p','Lịch sử');for(const s of a.ls)el('p',s);if(!a.ls.length)el('p','Chưa có giao dịch. Nhập số tiền rồi bấm Nạp.');
}
APPS.unshift(['bank',' AB Bank']);

{const BX=50,green=RM('plaster',0x14704a),cream=RM('plaster',0xf4f0e0),wood=RM('wood',0x7a4f2a);
const solidBox=(m,x,y,z,sx,sy,sz)=>{mesh(scene,G.box,m,x,y,z,sx,sy,sz);walls.push([x,z,sx/2+.1,sz/2+.1])};
mesh(scene,G.box,RM('noise',0xd8d4c8),BX,.05,119,18,.1,22);
solidBox(cream,BX,1.7,128,16,3.4,.3);
for(const s of[-1,1]){solidBox(cream,BX+s*8,1.7,122,.3,3.4,12);solidBox(cream,BX+s*5,1.7,116,6,3.4,.3);mesh(scene,G.box,green,BX+s*2.2,1.7,115.9,.5,3.4,.5)}
solidBox(wood,BX,.6,123.6,10,1.2,.8);mesh(scene,G.box,green,BX,1.24,123.6,10.3,.1,1);
const teller=group(scene,BX,0,125);makeHuman(teller,0xf2f2ec,0x2a3448,0);teller.rotation.y=PI;
const roof=new T.Group();mesh(roof,G.box,cream,BX,3.55,122,17,.3,13);mesh(roof,G.box,green,BX,3.95,122,15,.5,11);scene.add(roof);
board('AB BANK',BX,4.9,115.6,9,'#14704a','#ffe14a');

const css=document.createElement('style');css.textContent=
'#bbtn{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:5;border-radius:12px;font-size:13px;padding:8px 10px}'+
'#bank{position:fixed;left:8px;top:8px;max-height:calc(100% - 16px);width:260px;overflow-y:auto;touch-action:pan-y;z-index:8;padding:10px;background:#0c2a1eee;border:3px solid #ffe14a;border-radius:16px;color:#fff;font:700 14px system-ui,sans-serif;display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px}'+
'#bank p,#bank input,#bank .w{grid-column:1/-1;margin:0;text-align:center}#bank button{border-radius:10px;font-size:13px;padding:8px}#bank input{padding:8px;border-radius:8px;user-select:text;-webkit-user-select:text}#bank[hidden],#bbtn[hidden]{display:none}';
document.head.appendChild(css);
const btn2=document.createElement('button'),box=document.createElement('div');btn2.id='bbtn';btn2.textContent=' Giao dịch';box.id='bank';btn2.hidden=box.hidden=true;document.body.append(btn2,box);
const draw=()=>{box.innerHTML='<p>AB Bank xin chào '+heroes[hero].n+'</p><p>Tiền mặt: '+tien(heroes[hero].m)+'</p><p>Số dư: '+tien(bankAcc(hero).b)+'</p><input inputmode="numeric" placeholder="Số tiền">'+
 [1e6,1e7,1e8].map(v=>'<button data-v="'+v+'">'+v/1e6+' triệu</button>').join('')+
 '<button data-k="nap">Nạp</button><button data-k="rut">Rút</button><button data-x="1">Đóng</button><button class="w" data-all="nap">Nạp hết tiền mặt</button><button class="w" data-all="rut">Rút hết số dư</button>';
 box.querySelector('input').onkeydown=e=>e.stopPropagation()};
btn2.onclick=()=>{freeInput();draw();box.hidden=false};
box.onclick=e=>{const{v,k,x,all}=e.target.dataset,inp=box.querySelector('input');
 if(x){box.hidden=true;return}if(v){inp.value=v;return}
 if(k){bankDo(k,digits(inp.value));draw()}
 if(all){bankDo(all,all==='nap'?heroes[hero].m:bankAcc(hero).b);draw()}};
(function step(){const near=!ride&&!jail&&!arr&&!paused&&hypot(me.x-BX,me.z-122)<4;
 if(!near)box.hidden=true;btn2.hidden=!near||!box.hidden;
 roof.visible=!(abs(me.x-BX)<8&&me.z>115&&me.z<128);
 requestAnimationFrame(step)})();
}


// ===== KHU QUÂN SỰ + KHU NHÀ TÙ + PHƯƠNG TIỆN =====
var ARMY=[],FARV=200;
{const conc=RM('concrete',0xb8b8ac),olive=RM('plaster',0x6b7442),dark=RM('noise',0x2c3026),red=RM('tile',0x6a3028);
const blk=(m,x,y,z,sx,sy,sz,solid=1)=>{mesh(scene,G.box,m,x,y,z,sx,sy,sz);if(solid)walls.push([x,z,sx/2+.15,sz/2+.15])};
const compound=(cx,w,m,h,name,bg)=>{const z0=116,z1=180,side=(w-14)/2;
 mesh(scene,G.box,conc,cx,.05,148,w,.1,64);
 blk(m,cx,h/2,z1,w,h,.6);for(const s of[-1,1]){blk(m,cx+s*w/2,h/2,148,.6,h,64);blk(m,cx+s*(7+side/2),h/2,z0,side,h,.6);
  for(const z of[z0,z1]){const x=cx+s*w/2;blk(dark,x,3,z,2,6,2);blk(olive,x,7,z,3.6,2,3.6,0);blk(red,x,8.4,z,4.4,.5,4.4,0)}}
 board(name,cx,6,z0,13,bg,'#fff')};
const guard=(x,z)=>{const g=group(scene,x,0,z);makeHuman(g,0x56663a,0x3a4428,1);g.rotation.y=PI};
// Khu quân sự
compound(207,76,olive,3,'KHU QUÂN SỰ','#3a4a1e');
for(const x of[183,231]){blk(olive,x,2,170,18,4,10);blk(red,x,4.4,170,19,.8,11,0)}
// Khu nhà tù: hai dãy buồng giam song sắt
compound(120,60,conc,5,'TRẠI GIAM','#5a1414');
for(const s of[-1,1]){const x=120+s*19;blk(conc,x+s*5,2,154,.5,4,32);for(let z=138;z<=170;z+=8)blk(conc,x,2,z,10,4,.4);blk(dark,x,4.2,154,11,.4,33,0);
 for(let z=139;z<170;z+=.8)if((z-138)%8<5.5)blk(dark,x-s*5,1.9,z,.12,3.8,.12,0);walls.push([x-s*5,154,.2,16])}
for(const[x,z]of[[200,119],[214,119],[113,119],[127,119],[120,160]])guard(x,z);
for(const[x,z]of[[206,146],[120,142]]){mesh(scene,G.cyl,dark,x,.12,z,11,.05,11);for(const s of[-1,1])mesh(scene,G.box,conc,x+s*1.8,.17,z,.6,.02,5);mesh(scene,G.box,conc,x,.17,z,3.6,.02,.6)}
}
{const C=0x566238,D=0x23261c,B=(g,c,x,y,z,sx,sy,sz)=>part(g,'box',c,x,y,z,sx,sy,sz);
const make=(n,x,z,h,top,draw)=>{const g=group(scene),v=Object.assign(obj(x,0,z,h),{army:n,m:g,top,home:[x,z,h],air:n==='trực thăng'||n==='máy bay chiến đấu',cd:0});draw(g,v);ARMY.push(v)};
const tank=g=>{for(const s of[-1,1]){B(g,D,s*1.35,.55,0,.75,1,5);for(let z=-1.9;z<2;z+=.72){part(g,'cyl',0x44483a,s*1.75,.5,z,.8,.12,.8,0,0,PI/2);B(g,0x777d68,s*1.78,.52,z,.12,.07,.28)}}
 B(g,C,0,1.15,0,2.5,.8,4.8);B(g,0x66724b,0,1.59,0,2.36,.12,4.45);B(g,C,0,1.9,-.4,1.9,.75,2.2);part(g,'cyl',D,0,2.35,-.6,.8,.15,.8);part(g,'cyl',C,0,1.95,2.2,.28,3.4,.28,PI/2);
 for(const s of[-1,1]){B(g,0x899078,s*1.27,1.22,-1.55,.08,.28,.9);B(g,D,s*1.3,1.15,1.55,.12,.25,.65)}
 B(g,0x1a3040,0,2.25,-1.45,.8,.28,.05)};
const jeep=g=>{B(g,C,0,.95,0,2.1,.7,4);B(g,C,0,1.4,1.3,2,.3,1.4);B(g,0x1a2a36,0,1.85,.55,1.9,.65,.08);B(g,C,0,1.8,-1.3,2.1,1.1,1.5);for(const x of[-1.05,1.05])for(const z of[-1.35,1.35])tyre(g,x,.52,z,.52)};
const heli=(g,v)=>{part(g,'ball',C,0,1.7,.3,2.4,2.2,3.8);part(g,'ball',0x1a3040,0,1.85,1.55,1.8,1.4,1.5);B(g,C,0,1.9,-3,.5,.55,4);B(g,C,0,2.6,-4.9,.15,1.5,.7);
 // Cửa trượt, bậc lên xuống, đèn định vị và panel thân máy bay.
 for(const s of[-1,1]){B(g,0x202a2d,s*1.18,1.65,.15,.05,.95,1.25);B(g,0x9ba9ae,s*1.22,1.12,.15,.08,.08,1.35);B(g,0xe34a36,s*1.05,1.55,-1.05,.08,.16,.18);B(g,0x6b8d9a,s*1.05,1.8,1.15,.08,.12,.22);B(g,D,s*1,.15,.3,.16,.16,3.6);B(g,D,s*.85,.55,.3,.1,.8,.1)}part(g,'cyl',D,0,3,.3,.25,.5,.25);
 v.rot=group(g,0,3.3,.3);B(v.rot,D,0,0,0,8,.06,.35);B(v.rot,D,0,0,0,.35,.06,8);v.tail=group(g,.35,2.3,-5);B(v.tail,D,0,0,0,.05,1.6,.16)};
make('xe tăng',185,135,PI,10,tank);make('xe tăng',192,135,PI,10,tank);make('xe jeep',224,135,PI,27,jeep);make('trực thăng',206,146,PI,24,heli);
const jet=g=>{part(g,'cyl',0x6c7680,0,1.6,0,1.3,7,1.3,PI/2);part(g,'cone',0x50585f,0,1.6,4.4,1.3,1.8,1.3,PI/2);part(g,'ball',0x1a3040,0,2.2,1.8,.8,.7,2);
 B(g,0x6c7680,0,1.5,-.6,8,.14,1.8);B(g,0x6c7680,0,1.6,-3.1,3.8,.12,1);for(const x of[-.7,.7]){B(g,0x50585f,x,2.6,-3,.12,1.7,1.1);tyre(g,x,.4,-.8,.4)}tyre(g,0,.4,2.4,.4)};
make('máy bay chiến đấu',228,153,PI,60,jet);
make('xe jeep',104,128,PI,27,jeep);make('trực thăng',120,142,PI,24,heli);
}
{const mk=(t,b)=>{const q=document.createElement('button');q.textContent=t;q.style.cssText='position:fixed;right:196px;bottom:'+b+'px;width:64px;height:64px;z-index:5;display:none';
 q.onpointerdown=()=>q.on=true;q.onpointerup=q.onpointercancel=q.onpointerleave=()=>q.on=false;document.body.appendChild(q);return q};
const up=mk('▲ Bay',108),down=mk('▼ Hạ',36),fire=mk(' Bắn',36);fire.style.cssText+=';right:26px;width:88px;height:88px';
const shells=[],shellM=new T.MeshBasicMaterial({color:0xffc040});
const shoot=v=>{const air=v.air,dmg=v.army==='trực thăng'?60:120,R=v.army==='trực thăng'?4:8;v.cd=v.army==='xe tăng'?1.2:v.army==='trực thăng'?.22:.4;
 // tự ngắm mục tiêu gần nhất phía trước
 let best=null,bd=70;for(const q of[...allV(),...npcs.filter(n=>n.st<3)]){if(q.dead&&q.st===undefined)continue;const d=hypot(q.x-v.x,q.z-v.z);if(d>6&&d<bd&&abs(wrap(Math.atan2(q.x-v.x,q.z-v.z)-v.h))<.3){best=q;bd=d}}
 const reach=best?bd:max(35,v.y*1.8),a=best?Math.atan2(best.x-v.x,best.z-v.z):v.h,tx=v.x+sin(a)*reach,tz=v.z+cos(a)*reach,x=v.x+sin(v.h)*3.8,z=v.z+cos(v.h)*3.8,y=v.y+(air?1.5:1.95);
 const speed=air?95:70,time=hypot(tx-x,tz-z)/speed,m=new T.Mesh(G.box,shellM);m.scale.set(.22,.22,v.army==='trực thăng'?.8:1.5);m.rotation.y=a;scene.add(m);
 shells.push({m,x,y,z,vx:(tx-x)/time,vy:(.8-y)/time,vz:(tz-z)/time,t:time,dmg,R});noise(1,air?.15:.5)};
const boom=b=>{scene.remove(b.m);for(let i=0;i<b.R*6;i++){boomF.emit(b.x,1,b.z,b.R*1.6,b.R,.8);if(i%3===0)boomS.emit(b.x,1.4,b.z,b.R,5,1.8)}
 boomL.position.set(b.x,2,b.z);boomL.intensity=5;noise(1,.9);let hit=false;
 for(const n of npcs)if(n.st<3&&hypot(n.x-b.x,n.z-b.z)<b.R){hurt(n,b.dmg,2);hit=true}
 for(const o of allV())if(!o.dead&&hypot(o.x-b.x,o.z-b.z)<b.R){vhit(o,b.dmg);hit=true}
 if(hit)crime(2,'Nã đạn giữa xóm!')};let last=performance.now();
(function step(now){const dt=min(.05,((now||last)-last)/1000);last=now||last;
 const flying=ride&&ride.air;fire.style.display=ride&&ride.army&&ride.army!=='xe jeep'?'':'none';up.style.display=down.style.display=flying?'':'none';
 if(!paused)for(const v of ARMY){const on=ride===v;if(!on&&v.y<.1&&abs(v.s)<.1&&v.cd<=0&&hypot(v.x-me.x,v.z-me.z)>FARV)continue;
  if(v.air){if(v.rot){const spin=on||v.y>.1?18:0;v.rot.rotation.y+=spin*dt;v.tail.rotation.x+=spin*dt*1.6}
   const thr=on?clamp(-joy.y+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),-1,1):0,turn=on?clamp(joy.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),-1,1):0;
   const lift=on?((up.on||keys.Space?1:0)-(down.on||keys.ShiftLeft?1:0)):-1,low=abs(v.z)<16?1:0;
   v.y=clamp(v.y+lift*9*dt,low&&v.y>0?min(v.y,1):0,45);v.h-=turn*1.6*dt;
   v.s+=(thr*v.top*(v.y>.5?1:0)-v.s)*min(1,dt*1.5);const dx=sin(v.h)*v.s*dt,dz=cos(v.h)*v.s*dt;
   if(v.y<6)move(v,dx,dz);else{v.x=clamp(v.x+dx,-285,285);v.z=clamp(v.z+dz,-225,225)}
   v.ground=v.y<.1}
  else{drive(v,dt,on?-clamp(joy.y+(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0),-1,1):0,on?clamp(joy.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),-1,1):0);
   fall(v,dt,-1.3);if(v.wet){if(on){ride=null;me.x=v.x;me.z=v.z;me.y=-1.2}const[x,z,h]=v.home;Object.assign(v,obj(x,0,z,h));say('Xe chìm, đã kéo về căn cứ')}}
  v.cd-=dt;if(on&&v.army!=='xe jeep'&&(fire.on||keys.KeyG)&&v.cd<=0)shoot(v);
  v.m.position.set(v.x,v.y,v.z);v.m.rotation.set(v.army==='trực thăng'?v.s*.008:0,v.h,0,'YXZ')}
 if(!paused)for(let i=shells.length;i--;){const b=shells[i];b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.m.position.set(b.x,b.y,b.z);if(b.t<=0){shells.splice(i,1);boom(b)}}
 requestAnimationFrame(step)})();}


// ===== QUÁN CÀ PHÊ + TRÀ SỮA VEN SÔNG =====
{const wood=RM('wood',0x7a4f2a),cream=RM('plaster',0xf4ecd8);
const block=(m,x,y,z,sx,sy,sz)=>{mesh(scene,G.box,m,x,y,z,sx,sy,sz);walls.push([x,z,sx/2+.1,sz/2+.1])};
const SHOP=[
 {x:9,n:'CÀ PHÊ VEN SÔNG',c:0x5a3218,menu:[['Cà phê đen',15000,'e',0],['Cà phê sữa đá',20000,'e',10],['Bạc xỉu',25000,'e',15]]},
 {x:27,n:'TRÀ SỮA MIỀN TÂY',c:0xd8608a,menu:[['Trà sữa trân châu',35000,'h',30],['Trà đào cam sả',30000,'h',20],['Sữa tươi đường đen',40000,'h',40]]}];
for(const q of SHOP){const x=q.x,col=RM('tile',q.c);
 mesh(scene,G.box,wood,x,.08,22,10,.16,13);
 block(cream,x,1.6,28.2,9,3.2,.3);for(const s of[-1,1]){for(const z of[21,28])block(wood,x+s*4.5,1.6,z,.25,3.2,.25)}
 mesh(scene,G.box,col,x,3.4,24.6,10.2,.25,8.4);mesh(scene,G.box,col,x,3.75,25,8,.45,6);
 block(wood,x,.6,25,5.5,1.2,.8);mesh(scene,G.box,cream,x,1.24,25,5.8,.1,1);
 for(const i of[-2,-1,0,1,2])part(scene,'cyl',q.c,x+i,1.5,25,.22,.42,.22);
 const g=group(scene,x,0,26.4),h=makeHuman(g,q.c,0x2a3448,0);g.rotation.y=PI;
 const card=group(g,.25,1.25,.5),cup=group(g,.25,1.3,.5);part(card,'box',0xfff4d0,0,0,0,.42,.56,.04,-.5);part(cup,'cyl',q.c,0,0,0,.2,.34,.2);part(cup,'cyl',0xffffff,.03,.25,0,.04,.24,.04);
 card.visible=cup.visible=false;Object.assign(q,{g,h,card,cup,px:x,pz:26.4,st:'idle',path:[],order:null,done:false,walk:0,t:0});
 board(q.n,x,4.7,20.4,8,'#'+q.c.toString(16).padStart(6,'0'),'#fff');
 // bàn ghế và dù sát mép nước
 for(const s of[-1,1]){const tx=x+s*2.8;part(scene,'cyl',0xd8d8d0,tx,.85,17.6,1.4,.08,1.4);part(scene,'cyl',0x6a6e72,tx,1.6,17.6,.1,3,.1);
  part(scene,'cone',q.c,tx,3.2,17.6,3,.7,3);for(const k of[-1.1,1.1])part(scene,'cyl',q.c,tx+k,.45,17.6,.55,.7,.55);walls.push([tx,17.6,.7,.7])}}
const css=document.createElement('style');css.textContent=
'#cbtn{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:5;border-radius:12px;font-size:13px;padding:8px 10px}'+
'#cafe{position:fixed;left:8px;top:8px;width:250px;max-height:calc(100% - 16px);overflow-y:auto;touch-action:pan-y;z-index:8;padding:10px;background:#2a1a10ee;border:3px solid #f5c64f;border-radius:16px;color:#fff;font:700 14px system-ui,sans-serif}'+
'#cafe button{display:block;width:100%;margin-top:6px;border-radius:10px;font-size:13px;padding:9px}#cafe[hidden],#cbtn[hidden]{display:none}';
document.head.appendChild(css);
const open=document.createElement('button'),box=document.createElement('div');open.id='cbtn';open.textContent=' Gọi phục vụ';box.id='cafe';open.hidden=box.hidden=true;document.body.append(open,box);
const call=open;
let last=performance.now(),cur=null;
const inArea=q=>!ride&&!jail&&!arr&&abs(me.x-q.x)<6&&me.z>14.5&&me.z<24.6;
const outPath=q=>[[q.x+3.6,26.4],[q.x+3.6,23.6]],backPath=q=>[[q.x+3.6,23.6],[q.x+3.6,26.4],[q.x,26.4]];
const go=(q,x,z,dt,stop)=>{const dx=x-q.px,dz=z-q.pz,d=hypot(dx,dz);if(d<=stop+.05)return true;const k=min(d-stop,4*dt);q.px+=dx/d*k;q.pz+=dz/d*k;q.g.rotation.y=Math.atan2(dx,dz);q.walk=1;return false};
const follow=(q,dt,stop)=>{if(q.path.length){if(go(q,...q.path[0],dt,.1))q.path.shift();return false}return true};
const goHome=q=>{q.st='back';q.path=backPath(q)};
const showMenu=q=>{cur=q;box.innerHTML='<div>'+q.n+'</div><div>Dạ, mời mình xem menu!</div>'+q.menu.map(([n,v],i)=>'<button data-i="'+i+'">'+n+' '+tien(v)+'</button>').join('')+'<button data-i="x">Thôi, chưa uống</button>';box.hidden=false};
const hide=q=>{if(cur===q){box.hidden=true;cur=null}};
const refund=q=>{if(q.order){heroes[q.order.who].m+=q.order.paid;q.order=null;say(q.n+': đã hủy món, hoàn tiền');save()}};
call.onclick=()=>{const q=SHOP.find(inArea);if(q&&q.st==='idle')q.done=false};
box.onclick=e=>{const i=e.target.dataset.i,q=cur;if(!i||!q)return;
 if(i!=='x'){const[n,v,k,add]=q.menu[+i],before=heroes[hero].m;if(!pay(v))return;
  q.order={n,k,add,who:hero,paid:before-heroes[hero].m};say('Dạ, chờ chút em mang '+n+' ra liền!');save()}
 hide(q);goHome(q)};
(function step(now){const dt=min(.05,((now||last)-last)/1000);last=now||last;
 if(!paused)for(const q of SHOP){const near=inArea(q),far=hypot(me.x-q.x,me.z-22)>22||jail;q.walk=0;
  if(far)q.done=false;
  if(q.order&&(far||q.order.who!==hero)){refund(q);if(q.st!=='idle')goHome(q)}
  if(q.st==='idle'){if(near&&!q.done){q.st='coming';q.path=outPath(q);q.done=true}}
  else if(q.st==='coming'){if(!near)goHome(q);else if(follow(q,dt)&&go(q,me.x,me.z,dt,1.4)){q.st='menu';showMenu(q)}}
  else if(q.st==='menu'){if(!near){hide(q);goHome(q)}}
  else if(q.st==='back'){if(follow(q,dt)){q.g.rotation.y=PI;q.st=q.order?'making':'idle';q.t=6}}
  else if(q.st==='making'){q.t-=dt;if(q.t<=0&&near){q.st='serving';q.path=outPath(q)}}
  else if(q.st==='serving'){if(!near){q.st='back';q.path=backPath(q)}else if(follow(q,dt)&&go(q,me.x,me.z,dt,1.4)){
    const{n,k,add}=q.order;q.order=null;if(k==='e')energy=1;hp=min(100,hp+add);say('Của mình đây: '+n+'. Chúc ngon miệng!');save();goHome(q)}}
  q.g.position.set(q.px,0,q.pz);walkAnim(q.h,q.walk);
  q.card.visible=q.st==='coming'||q.st==='menu';q.cup.visible=q.st==='serving';
  q.h.arms[1].rotation.x=q.card.visible||q.cup.visible?-1.1:q.st==='making'?-.8+sin(t*14)*.35:q.h.arms[1].rotation.x*.8}
 call.hidden=!SHOP.some(q=>inArea(q)&&q.st==='idle');
 requestAnimationFrame(step)})();
}


// ===== QUÁN NET =====
{const NX=74,blue=RM('plaster',0x1d3a6a),wall=RM('plaster',0xdfe4ee),wood=RM('wood',0x3a3a44);
const block=(m,x,y,z,sx,sy,sz)=>{mesh(scene,G.box,m,x,y,z,sx,sy,sz);walls.push([x,z,sx/2+.1,sz/2+.1])};
mesh(scene,G.box,RM('noise',0x8a8e98),NX,.05,122,12,.1,12);
block(wall,NX,1.7,128,12,3.4,.3);for(const s of[-1,1]){block(wall,NX+s*6,1.7,122,.3,3.4,12);block(wall,NX+s*4,1.7,116,4,3.4,.3)}
const scr=flatM(0x30c0ff,{emissive:0x1870c0,emissiveIntensity:.9});
for(const x of[-3.6,-1.2,1.2,3.6]){block(wood,NX+x,.55,126.9,1.8,1.1,1);mesh(scene,G.box,scr,NX+x,1.6,127.1,1.1,.7,.08);mesh(scene,G.box,wood,NX+x,1.18,126.6,.8,.06,.3);
 part(scene,'cyl',0xc8202a,NX+x,.5,125.5,.7,.16,.7);part(scene,'box',0xc8202a,NX+x,1.05,125.15,.7,1,.12)}
const g=group(scene,NX+4.6,0,118.5);makeHuman(g,0x22262e,0x2a3448,0);g.rotation.y=-PI/2;block(wood,NX+3.6,.55,118.5,.6,1.1,2.4);
const roof=new T.Group();mesh(roof,G.box,blue,NX,3.55,122,13,.3,13);scene.add(roof);
board('QUÁN NET XÓM LỘ',NX,4.6,115.8,10,'#101c3a','#40e0ff');

const css=document.createElement('style');css.textContent=
'#nbtn{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:5;border-radius:12px;font-size:13px;padding:8px 10px}'+
'#net{position:fixed;left:50%;top:8px;bottom:8px;width:min(420px,80vw);transform:translateX(-50%);z-index:8;background:#0a1020f5;border:4px solid #40e0ff;border-radius:14px;color:#fff;font:700 15px system-ui,sans-serif;text-align:center;padding:8px}'+
'#net .x{position:absolute;right:8px;top:6px;border-radius:10px;font-size:13px;padding:6px 10px}#arena{position:absolute;left:8px;right:8px;top:48px;bottom:8px}#tg{position:absolute;width:52px;height:52px;font-size:26px;padding:0}#net[hidden],#nbtn[hidden]{display:none}';
document.head.appendChild(css);
const btn3=document.createElement('button'),box=document.createElement('div');btn3.id='nbtn';btn3.textContent=' Chơi net 10.000đ';box.id='net';btn3.hidden=box.hidden=true;
box.innerHTML='<div id="sc"></div><button class="x">Tắt máy</button><div id="arena"><button id="tg"></button></div>';document.body.append(btn3,box);
const sc=box.querySelector('#sc'),tg=box.querySelector('#tg');let left=0,score=0,best=0,last=performance.now();
const jump=()=>{tg.style.left=random()*85+'%';tg.style.top=random()*75+'%'};
btn3.onclick=()=>{if(!pay(1e4))return;save();freeInput();me.x=NX-1.2;me.z=125.5;me.h=0;yaw=0;left=20;score=0;tg.hidden=false;jump();box.hidden=false};
tg.onpointerdown=()=>{if(left>0){score++;jump()}};
box.querySelector('.x').onclick=()=>{box.hidden=true;left=0};
(function step(now){const dt=min(.1,((now||last)-last)/1000);last=now||last;
 const near=!ride&&!jail&&!arr&&!paused&&abs(me.x-NX)<5&&me.z>121&&me.z<127;
 if(!box.hidden){if(!near){box.hidden=true;left=0}else if(left>0){left-=dt;if(left<=0){best=max(best,score);tg.hidden=true;energy=1}}
  sc.textContent=left>0?'Bắn mục tiêu: '+score+' | còn '+Math.ceil(left)+'s':'Hết giờ! Được '+score+' điểm, kỷ lục '+best}
 btn3.hidden=!near||!box.hidden;roof.visible=!(abs(me.x-NX)<6&&me.z>115&&me.z<128);requestAnimationFrame(step)})();
}


window.cbGoHero=i=>{if(i===hero||wanted||jail||ride)return;hero=i;me=heroes[hero].p;job=null;dress();say(heroes[hero].n+': '+heroes[hero].k)};
window.cbApplySettings=()=>{let c;try{c=JSON.parse(localStorage.getItem('cb-settings'))}catch(e){}if(!c)return;
 mute=c.audio==='Tắt';applySound();camSens=(+c.sens||5)/5;vib=c.vibrate==='Bật';
 const q=c.quality||'';fixQ=!q.startsWith('Cao');dr=q.startsWith('Thấp')?.85:q.startsWith('Rất')?1.25:1;setLevel(q.startsWith('Thấp')?3:q.startsWith('Rất')?0:touch?3:0)};
cbApplySettings();
R.compile(scene,cam);
tick();
// Nâng cấp bản đồ: minimap sắc nét hơn (cấp 1) và bản đồ toàn thành phố có thu phóng, kéo, đánh dấu (cấp 2-3)
(()=>{
const mc=$('map'),mm=mc.getContext('2d');
mc.width=300;mc.height=200;mm.setTransform(2,0,0,2,0,0);
let base=null;
function buildBase(){
 const c=document.createElement('canvas');c.width=1168;c.height=928;const g=c.getContext('2d');
 g.setTransform(2,0,0,2,584,464);
 const box=(f,x,z,w,h)=>{g.fillStyle=f;g.fillRect(x,z,w,h)};
 box('#2389b5',-292,-232,584,464);box('#e6d3a3',-282,-224,564,448);box('#3f5a36',-256,-200,512,400);
 g.strokeStyle='#c9cbc6';g.lineWidth=9;g.strokeRect(-272,-214,544,428);
 box('#3a8fc4',-256,-15,512,30);box('#b09a70',38,45,76,40);box('#c07860',-129,43,72,64);box('#a89838',-240,-190,480,113);
 for(const s of[-1,1]){box('#c9cbc6',-260,s*36-4,520,8);box('#c9cbc6',-4,s>0?30:-196,8,166)}
 box('#e8e8e2',-4.3,-30,8.6,60);
 box('#f2c14e',130,56.5,20,7);box('#20d080',42,116,16,12);box('#40c8ff',68,116,12,12);box('#a86030',4,16,10,13);box('#f080a8',22,16,10,13);box('#6b7442',169,116,76,64);box('#8a8a84',90,116,60,64);
 for(const h of houses)box('#8a6a4a',h.x-h.w/2,h.z-h.d/2,h.w,h.d);
 g.font='700 13px Arial,sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.fillStyle='#fff';
 for(const[n,x,z]of PLACES){g.strokeText(n,x,z-7);g.fillText(n,x,z-7)}
 base=c;
}
const ov=document.createElement('div');ov.id='bm-ov';
ov.style.cssText='position:fixed;inset:0;z-index:25;background:#060c16ee;display:none;flex-direction:column;align-items:center;justify-content:center;gap:8px;touch-action:none;user-select:none;-webkit-user-select:none;padding:10px;box-sizing:border-box';
ov.innerHTML='<div style="width:min(96vw,900px);display:flex;justify-content:space-between;align-items:center;gap:8px;color:#fff;font:800 14px Arial,sans-serif"><span style="letter-spacing:.08em">BẢN ĐỒ</span><span id="bm-info" style="flex:1;text-align:center;color:#f5c64f;font-size:13px"></span><button id="bm-x">✕</button></div>'+
 '<canvas id="bm-cv" style="width:min(96vw,900px);height:min(66vh,600px);border:2px solid #d7a45b;border-radius:8px;background:#2389b5"></canvas>'+
 '<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"><button id="bm-in">+</button><button id="bm-out">−</button><button id="bm-me">Về tôi</button><button id="bm-clr">Xóa điểm đến</button></div>'+
 '<div style="color:#bfc7d0;font:12px Arial,sans-serif">Chạm: đặt điểm đến · Kéo: di chuyển · Hai ngón: phóng to/thu nhỏ</div>';
document.body.appendChild(ov);
const cv=$('bm-cv'),bg=cv.getContext('2d');
let open=false,wasPaused=false,cx=0,cz=0,zm=1,D=1,timer=0;
const ptrs=new Map();let moved=false,pinchD=0;
const fit=()=>Math.min(cv.clientWidth/584,cv.clientHeight/464)*.95;
const clampView=()=>{cx=Math.max(-300,Math.min(300,cx));cz=Math.max(-240,Math.min(240,cz));zm=Math.max(fit()*.8,Math.min(4,zm))};
function resize(){D=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(cv.clientWidth*D);cv.height=Math.round(cv.clientHeight*D)}
function draw(){
 if(!open)return;
 const W=cv.width,H=cv.height,S=zm*D,o=ride||me;
 const P=(x,z)=>[W/2+(x-cx)*S,H/2+(z-cz)*S];
 bg.setTransform(1,0,0,1,0,0);bg.clearRect(0,0,W,H);
 bg.setTransform(S,0,0,S,W/2-cx*S,H/2-cz*S);
 if(base)bg.drawImage(base,-292,-232,584,464);
 bg.setTransform(1,0,0,1,0,0);
 const dot=(x,z,r,col)=>{const[p,q]=P(x,z);bg.beginPath();bg.arc(p,q,r*D,0,7);bg.fillStyle=col;bg.fill();bg.lineWidth=1.5*D;bg.strokeStyle='#000';bg.stroke()};
 // đường chỉ tới điểm đến
 if(way){const[a,b]=P(o.x,o.z),[c,d]=P(way[0],way[1]);bg.setLineDash([8*D,6*D]);bg.strokeStyle='#ffd23c';bg.lineWidth=3*D;bg.beginPath();bg.moveTo(a,b);bg.lineTo(c,d);bg.stroke();bg.setLineDash([])}
 // cảnh sát và tầm truy nã
 for(const c of activeCops()){
  if(wanted){const[p,q]=P(c.x,c.z);bg.beginPath();bg.arc(p,q,34*S,0,7);bg.fillStyle='rgba(255,70,70,.12)';bg.fill()}
  dot(c.x,c.z,4.5,wanted?'#ff4040':'#2f6dff');
 }
 dot(bike.x,bike.z,4,'#ff5040');dot(boat.x,boat.z,4,'#30e0c0');dot(car.x,car.z,4,'#111');
 dot(girl.x,girl.z,4,'#ff7ab0');if(don)dot(don.o.x,don.o.z,4,'#22dd66');
 if(tip)dot(tip.n.x,tip.n.z,5.5,'#ffd23c');
 if(ev)dot(ev.x,ev.z,5.5,'#ff40ff');
 if(job){const[x,z]=job.pts[0];dot(x,z,5.5,'#ffd23c')}
 if(way){const[p,q]=P(way[0],way[1]);bg.beginPath();bg.moveTo(p-8*D,q);bg.lineTo(p+8*D,q);bg.moveTo(p,q-8*D);bg.lineTo(p,q+8*D);bg.strokeStyle='#ffd23c';bg.lineWidth=3*D;bg.stroke();bg.beginPath();bg.arc(p,q,6*D,0,7);bg.strokeStyle='#ffd23c';bg.lineWidth=2*D;bg.stroke()}
 // người chơi: mũi tên theo hướng quay
 {const[p,q]=P(o.x,o.z),dx=Math.sin(o.h),dz=Math.cos(o.h);bg.save();bg.translate(p,q);bg.rotate(Math.atan2(dz,dx)+Math.PI/2);
  bg.beginPath();bg.moveTo(0,-11*D);bg.lineTo(7*D,7*D);bg.lineTo(0,3*D);bg.lineTo(-7*D,7*D);bg.closePath();bg.fillStyle='#fff';bg.fill();bg.strokeStyle='#000';bg.lineWidth=2*D;bg.stroke();bg.restore()}
 const info=$('bm-info');
 info.textContent=way?('Điểm đến: '+Math.round(hypot(o.x-way[0],o.z-way[1]))+' m'):'Chưa có điểm đến';
}
function openMap(){
 if(open)return;
 if(!base)buildBase();
 open=true;wasPaused=paused;paused=true;
 ov.style.display='flex';resize();
 const o=ride||me;cx=o.x;cz=o.z;zm=fit();
 draw();timer=setInterval(draw,120);
}
function closeMap(){
 if(!open)return;
 open=false;ov.style.display='none';clearInterval(timer);ptrs.clear();
 paused=wasPaused;
}
mc.onpointerdown=e=>{e.stopPropagation();openMap()};
$('bm-x').onclick=closeMap;
$('bm-in').onclick=()=>{zm*=1.3;clampView();draw()};
$('bm-out').onclick=()=>{zm/=1.3;clampView();draw()};
$('bm-me').onclick=()=>{const o=ride||me;cx=o.x;cz=o.z;draw()};
$('bm-clr').onclick=()=>{way=null;draw()};
addEventListener('keydown',e=>{if(e.key==='Escape')closeMap()});
const toWorld=e=>{const r=cv.getBoundingClientRect(),S=zm*D,sx=(e.clientX-r.left)*D,sy=(e.clientY-r.top)*D;return[cx+(sx-cv.width/2)/S,cz+(sy-cv.height/2)/S]};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinchD=Math.hypot(a.x-b.x,a.y-b.y)}});
cv.addEventListener('pointermove',e=>{
 const p=ptrs.get(e.pointerId);if(!p)return;
 const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(ptrs.size===2){const[a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinchD>0){zm*=d/pinchD;clampView()}pinchD=d;moved=true}
 else if(Math.hypot(dx,dy)>0){const S=zm*D;if(Math.abs(dx)+Math.abs(dy)>3){moved=true;cx-=dx*D/S;cz-=dy*D/S;clampView()}}
 draw();
});
const up=e=>{
 if(ptrs.has(e.pointerId)&&ptrs.size===1&&!moved){const[x,z]=toWorld(e);way=[Math.max(-290,Math.min(290,x)),Math.max(-230,Math.min(230,z))];say('Đã đặt điểm đến')}
 ptrs.delete(e.pointerId);if(ptrs.size<2)pinchD=0;if(ptrs.size===0)moved=false;draw();
};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId)});
cv.addEventListener('wheel',e=>{e.preventDefault();zm*=e.deltaY<0?1.15:1/1.15;clampView();draw()},{passive:false});
})();

})();
</script>
