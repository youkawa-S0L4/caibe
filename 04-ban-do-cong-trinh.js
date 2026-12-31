/* ===== Đảo: bãi cát, đường ven biển, biển bao quanh ===== */
for(const k of[-1,1]){
 add('box',0xe6d3a3,0,-2,k*216,584,4,32);add('box',0xe6d3a3,k*274,-1.99,0,36,4,400);
 add('box',0x44484c,0,.04,k*214,553,.08,9);add('box',0x44484c,k*272,.05,0,9,.08,419);
 add('box',0xf4f4ee,0,.09,k*214,544,.02,.15);add('box',0xf4f4ee,k*272,.1,0,.15,.02,428);
 for(const z of[36,-36,104])add('box',0x44484c,k*264,.045,z,9,.08,8);
}
for(let x=-275;x<=275;x+=22)for(const k of[-1,1])palm(x+random()*4,k*(226+random()*3));
for(let z=-190;z<=190;z+=22)for(const k of[-1,1])palm(k*(285+random()*3),z+random()*4);
for(let i=0;i<24;i++){const k=i%2?1:-1,j=i>>1,side=j<8,x=side?j*65-228:k*281,z=side?k*222:[-160,-110,-60,60][j-8];
 addK('wood','cyl',0x8a6a4a,x,1.3,z,.12,2.6,.12);addK('cloth','cone',[0xc0392b,0x2a6aa8,0xd8a42a,0x3a8a5a][i%4],x,2.7,z,4,.8,4)}
{const sea=new T.Mesh(new T.PlaneGeometry(1600,1600).rotateX(-PI/2),new T.MeshStandardMaterial({color:0x2389b5,roughness:.35,metalness:.1}));sea.position.y=-1.4;scene.add(sea)}addK('paver','box',0xffffff,-93,.05,75,72,.07,64);
function board(text,x,y,z,w,bg,fg){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,128);g.strokeStyle='#f3e6b0';g.lineWidth=8;g.strokeRect(6,6,500,116);g.fillStyle=fg||'#fff7d6';g.font='bold 54px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,68,480);
 const t=new T.CanvasTexture(c),m=new T.Mesh(new T.PlaneGeometry(w,w/4),std(t,0,{side:T.DoubleSide,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.2}));m.position.set(x,y,z);m.rotation.y=PI;scene.add(m)}
// Khu chợ
addK('concrete','box',0xa8a498,76,.05,65,76,.1,40);
for(const a of[-7,7])addK('concrete','cyl',0xbbb5a5,76+a,2.7,45,.5,5.4,.5);board('Chợ Xớm Lọ',76,5,45,14,'#8a2a1a');
['Di Động Miền Tây','Tiệm Vàng Kim Phát','Trà Sữa Mây','Cà Phê Mang Đi','Điện Máy Sông Hậu'].forEach((n,i)=>{const x=48+i*14;
 const shopC=[0xf0c818,0xe8dcc0,0xe8c8d0,0x8a7058,0xc8d4dc][i];
 addK('plaster','box',shopC,x,2,82,12,4,4);addK('win','box',0xffffff,x,1.4,79.95,9,2.6,.08);
 for(let a=-4.5;a<=4.5;a+=3)addK('noise','box',0x34383c,x+a,1.4,79.88,.1,2.7,.05);
 addK('concrete','box',0x777a7e,x,4.2,81,12.6,.25,6);
 addK('tin','box',[0xe8ad25,0x7a2725,0xe08ca9,0x49382d,0x26618f][i],x,3.15,79.7,12.8,.22,2.6);
 for(let a=-5;a<=5;a+=2.5){addK('wood','box',0x594a3c,x+a,2.05,79.82,.055,2.25,.09);addK('inox','cyl',0xc8cdd0,x+a,3.3,78.6,.035,.62,.035,PI/2)}
 addK('plaster','box',0xf3e8d4,x,2.8,79.55,4,.08,.08);
 board(n,x,3.6,77.9,10,['#f7c600','#8a1818','#c8507a','#3a2a1e','#14508a'][i],i?0:'#111');walls.push([x,82,6.2,2.3]);lamps.push([x,3,78,0xfff4dc])});
for(let x=42;x<=110;x+=17)for(const z of[49,71]){addK('noise','cyl',0x56687a,x,3.3,z,.35,6.6,.35);if(x<100)addK('noise','box',0x56687a,x+8.5,6.4,z,17,.2,.2)}
for(const a of[-1,1])addK('tin','box',0x8a9aa6,76,7.5,60+a*6.2,72,.15,13,a*.17);
const goods=[[0x4f8a2a,.45,1],[0xc8392a,.3,1],[0xe89a2a,.34,1],[0x8a9aa8,.25,2.4],[0xb86a60,.36,1]];
for(let i=0;i<14;i++){const x=46+(i%7)*10,z=i<7?54:66;
 addK('wood','box',0x9a7048,x,.9,z,3.4,.15,1.8);for(const a of[-1.5,1.5])for(const b of[-.7,.7])addK('wood','box',0x6b4526,x+a,.45,z+b,.12,.9,.12);
 for(let k=0;k<15;k++){const g=goods[(i+(k/5|0))%5];add('ball',g[0],x-1.4+(k%5)*.7,1.1,z-.55+(k/5|0)*.55,g[1],g[1]*.7,g[1]*g[2])}
 if(i%2){addK('wood','cyl',0x555555,x+1.9,1.7,z,.1,3.4,.1);addK('cloth','cone',[0xc0392b,0x2a6aa8,0xd8a42a,0x3a8a5a][i%4],x+1.9,3.4,z,4.4,.9,4.4)}
 else{for(const a of[-1.8,1.8])addK('wood','cyl',0x6b4526,x+a,1.4,z+.9,.12,2.8,.12);addK('tin','box',0x9aa0a4,x,2.9,z,4,.08,3,.15)}
 walls.push([x,z,1.9,1.1])}
for(const x of[51,71,91]){addK('inox','box',0xc8ccd0,x,.95,60,1.8,.8,1);addK('win','box',0xffffff,x,1.65,60,1.6,.6,.9);addK('tin','box',0xb83a2a,x,2.15,60,2,.1,1.2);
 for(const a of[-.6,.6])for(const b of[-.55,.55])add('cyl',0x222222,x+a,.35,60+b,.7,.12,.7,PI/2)}
// Hội chợ lô tô
for(const a of[-7,7])addK('stripe','cyl',0xffffff,-93+a,3,44,.9,6,.9);
addK('stripe','box',0xffffff,-93,6.2,44,15,.5,.8);board('Hội Chợ Lô Tô',-93,7.5,43.8,13,'#a01840');
for(let i=0;i<=24;i++)lamps.push([-100+i*.6,6.6+sin(i/24*PI)*2.4,43.4,[0xff4060,0xffd030,0x30c0ff][i%3]]);
addK('stripe','cyl',0xffffff,-110,2,88,16,4,16);addK('stripe','cone',0xffffff,-110,6,88,19,4,19);walls.push([-110,88,8,8]);
[-116,-104,-82,-70].forEach((x,i)=>{addK('wood','box',0x8a6040,x,.6,60,5,1.2,1);addK('cloth','box',i%2?0xa83a30:0x2a5a98,x,1.8,63,5,3.6,.2);addK('stripe','box',0xffffff,x,3.7,61.5,5.6,.1,3.8,-.12);
 if(i%2)for(let k=0;k<12;k++)add('ball',[0xe03050,0x30a0e0,0xf0c030,0x50b050][k%4],x-1.8+(k%6)*.72,1.9+(k/6|0)*.8,62.8,.6,.7,.4);
 else for(let k=0;k<6;k++)addK('inox','cyl',0xd0d4d8,x+[-.6,0,.6,-.3,.3,0][k],1.4+[0,0,0,.45,.45,.9][k],60,.42,.45,.42);
 walls.push([x,61.5,2.8,2]);lamps.push([x,3.2,59.6,0xfff0c0])});
const poles=[[-125,48],[-93,48],[-61,48],[-61,75],[-61,104],[-93,104],[-125,104],[-125,75]];
poles.forEach(([x,z],i)=>{addK('wood','cyl',0x6b4526,x,2.6,z,.25,5.2,.25);
 for(const[bx,bz]of[poles[(i+1)%8],[-93,75]])for(let k=1;k<14;k++){const q=k/14,px=x+(bx-x)*q,pz=z+(bz-z)*q,py=5.3-sin(q*PI)*1.1;add('ball',0xeee8d0,px,py,pz,.18,.22,.18);lamps.push([px,py,pz,[0xff5070,0xffd040,0x40d0ff,0x70ff80][k%4]])}});
// Biệt thự nhà riêng kiểu miền Tây
{const Y=0xf2d58a,W=0xfbfaf6,G1=0x5a3a1c,wall=(x,z,sx,sz)=>walls.push([x,z,sx/2+.15,sz/2+.15]),
 B=(k,c,x,y,z,sx,sy,sz,solid)=>{addK(k,'box',c,x,y,z,sx,sy,sz);if(solid)wall(x,z,sx,sz)};
 B('paver',0xe8e4dc,0,.05,132,30,.1,22);B('paver',0xe8e4dc,0,.04,114,5,.08,16);
 // Hai ô đậu xe riêng bên trong nhà.
 for(const cx of[-4.8,4.8]){
  for(const side of[-1,1])addK('stripe','box',0xf0cf58,cx+side*1.85,.12,134, .075,.025,7.2);
  addK('stripe','box',0xf0cf58,cx,.12,130.4,3.75,.025,.075);
 }
 for(const a of[-1,1]){B('plaster',Y,a*7.5,1.7,128,11,3.4,.3,1);B('plaster',Y,a*13,1.7,135,.3,3.4,14,1);
  for(const x of[4.5,8,11.3]){B('win',W,a*x,1.8,127.8,1.8,2,.1);B('plaster',W,a*x,3,127.75,2.2,.2,.2)}
  add('cyl',G1,a*2.2,1.7,128,.25,3.4,.25)}
 B('plaster',Y,0,1.7,142,26,3.4,.3,1);
 for(const x of[-12.6,-7.6,-2.8,2.8,7.6,12.6]){add('cyl',W,x,1.7,125.2,.55,3.4,.55);B('plaster',W,x,.2,125.2,.9,.4,.9);wall(x,125.2,.4,.4)}
 // bàn thờ, bộ ván, bàn trà
 B('wood',G1,0,.7,140.8,4,1.4,1,1);B('cloth',0xc8202a,0,2.3,141.7,3.2,1.4,.1);for(const x of[-1,0,1])add('cyl',0xd8a020,x,1.65,140.8,.25,.5,.25);
 B('wood',0x7a4f2a,-8,.55,137,5,.3,3.4,1);B('wood',0x7a4f2a,8,.8,136,2.4,.15,1.4,1);for(const x of[5.8,10.2])B('wood',G1,x,.45,136,.9,.9,1.2,1);
 // hàng rào, cổng
 for(const a of[-1,1]){B('plaster',W,a*13.5,.7,110,19,1.4,.35,1);B('plaster',Y,a*23,.7,131,.35,1.4,42,1);B('plaster',Y,a*4,1.9,110,1,3.8,1,1);add('ball',0xc8202a,a*4,4.6,110,.9,.9,.9);lamps.push([a*4,4,109.3,0xffd080])}
 B('plaster',Y,0,.7,152,46,1.4,.35,1);board('BIỆT THỰ NHÀ TÔI',0,4.5,109.8,8,'#8a1818');
 // hồ sen, mai vàng, lu nước
 add('cyl',0x9b9d98,-15,.2,118,8,.4,8);add('cyl',0x3a7d8a,-15,.25,118,7.4,.4,7.4);wall(-15,118,6,6);
 for(let i=0;i<9;i++){const x=-15+random()*5-2.5,z=118+random()*5-2.5;add('cyl',0x3f9a4a,x,.5,z,1,.06,1);if(i%2)add('cone',0xf08ab0,x,.8,z,.5,.6,.5)}
 for(const[x,z]of[[15,117],[-6,121],[6,121],[19,146],[-19,146]]){add('cyl',0x8a5a2a,x,.35,z,1.2,.7,1.2);add('cyl',G1,x,1.3,z,.22,1.6,.22);for(let i=0;i<14;i++)add('ball',i%4?0xffd11a:0x4f9a3a,x+random()*2-1,1.9+random()*1.4,z+random()*2-1,.6,.5,.6);wall(x,z,.8,.8)}
 for(const x of[16,17.7,19.4]){add('ball',0x8a4a2a,x,.8,138,1.6,1.7,1.6);wall(x,138,1.3,1.3)}
 // lầu và mái (ẩn khi vô nhà)
 const roof=new T.Group(),wm=RM('plaster',Y),tm=RM('plaster',W),rm=RM('tile',0x8a2f24),gm=RM('noise',0x2a4a5a),hip=new T.CylinderGeometry(.45,1,1,4).rotateY(PI/4),
  M=(m,x,y,z,sx,sy,sz,g=G.box)=>mesh(roof,g,m,x,y,z,sx,sy,sz);
 M(tm,0,3.55,133.4,28,.35,18.4);M(rm,0,4.1,133.4,20.6,.8,13.8,hip);
 M(wm,0,5.8,135.5,20,3.4,11);M(tm,0,7.65,135.5,22,.3,13);
 for(const x of[-8,-4,0,4,8]){M(gm,x,5.5,129.95,1.8,2.2,.1);M(tm,x,6.75,129.9,2.2,.22,.2)}
 M(tm,0,4.75,124.6,26,.15,.15);for(let x=-13;x<=13;x+=1.3)M(tm,x,4.25,124.6,.14,.9,.14);
 M(rm,0,9.1,135.5,17,2.6,10.6,hip);M(wm,0,10.6,135.5,6,1,3);M(rm,0,11.7,135.5,6,1.2,3.6,hip);
 scene.add(roof);
 const leaves=[-1,1].map(a=>{const g=new T.Group();g.position.set(a*2,0,128);mesh(g,G.box,RM('noise',0x5a2a18),-a,1.4,0,1.95,2.8,.1);scene.add(g);return g});
 houses.push({x:0,z:135,w:26,d:14,fr:128,f:-1,roof,leaves,open:0});
}
const carousel=new T.Group();carousel.position.set(-93,0,75);scene.add(carousel);walls.push([-93,75,5,5]);
const cp=(p,g,m,x,y,z,sx,sy,sz,rx=0)=>{const q=new T.Mesh(G[g],m);q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.rotation.x=rx;p.add(q)};
cp(carousel,'cyl',KM.wood,0,.3,0,10,.5,10);cp(carousel,'cyl',KM.inox,0,2.7,0,.6,5,.6);cp(carousel,'cone',KM.stripe,0,5.5,0,11,1.8,11);
const hm=[0xe8e0d0,0x6a4028,0x383030].map(c=>std(TX.noise,0,{color:c}));
for(let i=0;i<6;i++){const a=i*PI/3,hx=sin(a)*3.8,hz=cos(a)*3.8,g=new T.Group(),m=hm[i%3];g.position.set(hx,1.8,hz);g.rotation.y=a+PI/2;carousel.add(g);
 cp(carousel,'cyl',KM.inox,hx,2.8,hz,.1,4.4,.1);cp(g,'ball',m,0,0,0,.6,.65,1.4);cp(g,'limb',m,0,.4,.55,.3,.7,.35,.6);cp(g,'ball',m,0,.75,.88,.3,.32,.6);
 for(const u of[-.18,.18])for(const v of[-.4,.4])cp(g,'limb',m,u,-.5,v,.16,.7,.16,v)}
// Ruộng lúa, bờ đê, mương nước
addK('inox','box',0x6f7458,0,.05,-75,500,.05,3);
for(let i=0;i<12;i++)for(let j=0;j<4;j++){const cx=-220+i*40,cz=-90-j*30,green=(i+j)%3;
 addK('noise','box',0x7a6448,cx,.04,cz,36,.05,24);for(const d of[-.8,.8]){addK('concrete','box',0xc4c2b8,cx,.25,cz-14+d,40,.5,.22);addK('concrete','box',0xc4c2b8,cx+20+d,.25,cz,.22,.5,28)}addK('noise','box',0x6a7050,cx,.1,cz-14,40,.1,1.4);addK('noise','box',0x6a7050,cx+20,.1,cz,1.4,.1,28);
 for(let x=-16.5;x<=17;x+=2.8)for(let z=-11;z<=11;z+=2.8)addK('rice','rice',green?0x7fa838:0xd0b048,cx+x+random(),.05,cz+z+random(),1.5,.8+random()*.3,1.5,0,random()*6)}
for(const z of[-105,-165])addK('concrete','box',0xd8d6cc,0,.5,z,500,.14,2.6);
for(const[x,z,c]of[[-30,-80,0x2f7a42],[100,-134,0xc83a24],[-100,-134,0x2f7a42]]){
 for(const b of[-1,1])add('box',0x1c1c1c,x,.45,z+b,3.4,.8,.6);add('box',c,x,1.35,z,3.4,1,1.9);add('box',c,x+.9,2.4,z,1.6,1.1,1.7);
 addK('win','box',0xffffff,x-.5,2.5,z+.4,1,1.2,.9);add('box',0xd8a020,x-2.3,.7,z,1,.35,3.4);add('cyl',0x8a8f94,x-2.6,1.1,z,.8,3.2,.8,PI/2);add('cyl',c,x+.9,3.3,z+1.2,.25,2.4,.25,PI/2);walls.push([x,z,2.6,1.7])}
// Cầu: giằng trụ, đèn
for(const z of[-9,9])for(const y of[9,13.4])addK('concrete','box',0xe4e2da,0,y,z,10,.35,.5);
for(let z=-28;z<=28;z+=7)for(const x of[-4.2,4.2])lamps.push([x,bridgeH(z)+1.3,z,0xfff2c0]);
// Sân khấu lô tô, loa array, gian hàng
addK('noise','box',0x2a2c30,-73,.6,74,12,1.2,5);addK('noise','box',0x201830,-73,4,76.4,12,5.6,.3);board('Đoàn Lô Tô Phù Sa',-73,5.4,76.1,10,'#6a1878');
for(const a of[-6.8,6.8])for(let k=0;k<5;k++){addK('noise','box',0x17181a,-73+a,2+k*.75,72,1.3,.7,1);add('cyl',0x44484c,-73+a,2+k*.75,71.45,.45,.08,.45,PI/2)}
for(let i=0;i<30;i++)lamps.push([-79+i*.41,6.9,76,[0xff40a0,0x40e0ff,0xffe040][i%3]]);walls.push([-73,74,7.4,2.8]);
['Bánh Tráng Nướng','Phi Tiêu','Trà Chanh','Ném Vòng'].forEach((n,i)=>board(n,[-116,-104,-82,-70][i],4.4,59.5,5,'#c84810'));
['Bánh Mì - Cơm Tấm'].forEach(n=>board(n,-93,3.6,57,7,'#1f6a4a'));
const wheel=new T.Group();wheel.position.set(-73,10,92);scene.add(wheel);walls.push([-73,92,3,3]);
const steel=std(TX.noise,0,{color:0xaab4bc}),cabs=[];
for(let i=0;i<10;i++){const a=i*PI/5,x=sin(a)*8,y=cos(a)*8;
 cp(wheel,'box',steel,x/2,y/2,0,.14,8,.14);wheel.children.at(-1).rotation.z=-a;
 cp(wheel,'box',steel,sin(a+PI/10)*7.6,cos(a+PI/10)*7.6,0,5,.16,.16);wheel.children.at(-1).rotation.z=-a-PI/10;
 const c=new T.Group();c.position.set(x,y,0);wheel.add(c);cabs.push(c);const cabM=std(TX.noise,0,{color:[0xd83a4a,0x2a88c8,0xe8b020][i%3],emissive:[0x501018,0x083050,0x503800][i%3]});
 cp(c,'box',cabM,0,-.6,0,1.4,1.1,1.2);cp(c,'box',steel,0,.02,0,1.48,.1,1.28);
 cp(c,'box',std(TX.noise,0,{color:0x9fc8d8,metalness:.35,roughness:.18,transparent:true,opacity:.72}),0,-.53,.62,1.05,.68,.035);
 cp(c,'box',std(TX.noise,0,{color:0x25292d}),0,-1.18,0,1.35,.08,1.22);
 for(const side of[-1,1])cp(c,'box',steel,side*.69,-.55,0,.06,.9,1.18)}
for(const a of[-4,4]){addK('noise','box',0x6a747c,-73+a/2,5,92.9,.4,10.8,.4,0,0,a>0?.38:-.38)}
// Trụ sở Ủy ban nhân dân
addK('concrete','box',0xc4c2b8,140,.05,56,30,.1,30);

for(const x of[-8,-5,-2.4,2.4,5,8])for(const y of[2])addK('win','box',0xffffff,140+x,y,56.45,1.5,1.7,.1);

for(const x of[-3.4,3.4])addK('plaster','cyl',0xf4f1e4,140+x,1.9,55.4,.5,3.8,.5);addK('concrete','box',0xf4f1e4,140,3.9,55.7,8,.3,1.8);
for(const x of[-14,14])addK('plaster','box',0xf2c14e,140+x,.7,42,2,1.4,.6);
board('ỦY BAN NHÂN DÂN XÃ',140,6.2,56.3,11,'#b01818','#ffe14a');board('TRỤ SỞ CÔNG AN - UBND',140,4.6,54.7,7,'#14508a');
addK('inox','cyl',0xd0d4d8,128,4,47,.18,8,.18);
{const c=document.createElement('canvas');c.width=96;c.height=64;const g=c.getContext('2d');g.fillStyle='#da251d';g.fillRect(0,0,96,64);g.fillStyle='#ff0';g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5,r=i%2?7.6:20;g.lineTo(48+sin(a)*r,32-cos(a)*r)}g.fill();
 const f=new T.Mesh(new T.PlaneGeometry(3,2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.DoubleSide}));f.position.set(129.6,7,47);f.rotation.y=PI;scene.add(f)}
let jailDoor;
{const Y=0xf2c14e,B=(x,z,sx,sz)=>{addK('plaster','box',Y,x,1.7,z,sx,3.4,sz);walls.push([x,z,sx/2+.15,sz/2+.15])};
 B(134.3,56.5,8.6,.25);B(145.7,56.5,8.6,.25);B(130,62.5,.25,12);B(150,62.5,.25,12);B(140,68.5,20,.25);
 for(let z=62;z<=68.5;z+=.5)addK('inox','cyl',0x6a7078,144,1.5,z,.12,3,.12);
 for(let x=144;x<=150;x+=.5)if(x<146||x>148)addK('inox','cyl',0x6a7078,x,1.5,62,.12,3,.12);
 walls.push([144,65.2,.3,3.4],[145,62,1.1,.3],[149,62,1.1,.3]);walls.push(jailDoor=[147,62,1.1,.3]);
 addK('wood','box',0x7a4f2a,147,.4,67.5,4,.3,1.4);for(const x of[134,141])addK('wood','box',0x6b4526,x,.6,62,3,1.2,1.1);
 const roof=new T.Group(),M=(c,y,sx,sy,sz)=>mesh(roof,G.box,RM('plaster',c),140,y,62.5,sx,sy,sz);
 M(Y,5.1,20,3.4,12);M(0x9a3222,7.1,22,.6,14);M(0x9a3222,7.7,16,.7,8);scene.add(roof);
 houses.push({x:140,z:62.5,w:20,d:12,fr:56.5,f:-1,roof,leaves:[],open:0})}
// Dựng InstancedMesh theo ô 90 m để máy bỏ qua phần ngoài tầm nhìn
const M4=new T.Object3D(),col=new T.Color(),cells={};
for(const b of batch){const key=b[0]+b[1]+(b[6]>60?'big':Math.round(b[3]/90)+','+Math.round(b[5]/90));(cells[key]||(cells[key]=[])).push(b)}
for(const list of Object.values(cells)){
 const[type,k]=list[0],geo=G[type].clone(),bb=new T.Box3(),v=new T.Vector3(),m=new T.InstancedMesh(geo,KM[k],list.length);
 list.forEach(([,,c,x,y,z,sx,sy,sz,rx,ry,rz],i)=>{M4.position.set(x,y,z);M4.scale.set(sx,sy,sz);M4.rotation.set(rx,ry,rz,'YXZ');M4.updateMatrix();m.setMatrixAt(i,M4.matrix);m.setColorAt(i,col.setHex(c));
  const n=max(sx,sy,sz);bb.expandByPoint(v.set(x-n,y-n,z-n));bb.expandByPoint(v.set(x+n,y+n,z+n))});
 geo.boundingSphere=bb.getBoundingSphere(new T.Sphere());
 m.castShadow=k!=='grass'&&k!=='rice';m.receiveShadow=true;
 if(k==='frond')m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:TX.frond,alphaTest:.45});
 scene.add(m);
}
// Sông
const waterGeo=new T.PlaneGeometry(520,30,90,8).rotateX(-PI/2);
const water=new T.Mesh(waterGeo,std(TX.noise,.15,{color:0x6f6a48,roughness:.48,metalness:.15,bumpScale:.03,flatShading:true,transparent:true,opacity:.93}));
water.position.y=-1.2;scene.add(water);

/* ===== Nhân vật và phương tiện ===== */
const mats={},mat=c=>mats[c]||(mats[c]=std(TX.noise,0,{color:c,bumpScale:.02}));
function part(p,t,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0){const m=new T.Mesh(G[t],mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx,ry,rz);p.add(m);return m}
const group=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};

/* ===== Công trình điểm nhấn và sân bóng mới ===== */
{
 const site=group(scene,0,0,0), cx=176, cz=145;
 const slab=(x,y,z,w,h,d,c)=>part(site,'box',c,x,y,z,w,h,d);
 // Sân bóng cỏ tự nhiên, có khán đài bốn phía và đường biên rõ ràng.
 slab(cx,.02,cz,82,.12,58,0x777b70);
 slab(cx,.105,cz,70,.08,44,0x287b3b);
 const line=(x,z,w,d)=>slab(x,.16,z,w,.035,d,0xf3f2df);
 line(cx,cz,70,.22);line(cx,cz, .22,44);line(cx-35,cz, .22,44);line(cx+35,cz,.22,44);
 line(cx,cz-22,70,.22);line(cx,cz+22,70,.22);
 const circle=new T.Mesh(new T.TorusGeometry(6,.11,6,48),mat(0xf3f2df));circle.rotation.x=PI/2;circle.position.set(cx,.19,cz);site.add(circle);
 for(const side of [-1,1]){
  // Khán đài dạng bậc thấp, mái che và cột đỡ.
  for(let row=0;row<4;row++){
   slab(cx,.55+row*.55,cz+side*(25+row*2.1),76-row*3,.48,2.1,[0x245e9b,0xe9e8dc,0xd43c35,0x245e9b][row]);
  }
  slab(cx,3.25,cz+side*34,78,.28,3.2,0x263b50);
  for(let x=cx-34;x<=cx+34;x+=17)slab(x,2.7,cz+side*32,.22,4,.22,0xe0e3e5);
 }
 for(const side of [-1,1]){
  for(let row=0;row<3;row++)slab(cx+side*(37+row*2),.45+row*.5,cz,2.1,.42,48-row*3,[0xe9e8dc,0x245e9b,0xd43c35][row]);
 }
 // Hai khung thành và lưới.
 for(const z of [cz-21.5,cz+21.5]){
  for(const x of [cx-3.7,cx+3.7])slab(x,2,z,.18,4,.18,0xffffff);
  slab(cx,4,z,7.5,.18,.18,0xffffff);
  slab(cx,1.9,z+(z<cz?-1:1)*1.5,7.3,3,.08,0xb9cbd0);
 }
 board('SÂN VẬN ĐỘNG CÁI BÈ',cx,7,cz-36,22,'#155b35','#fff');
 // Công trình kiến trúc ven biển phong cách Vice City: khách sạn Art-Deco hiện đại,
 // thiết kế nguyên bản, không sao chép mô hình hay mặt tiền GTA.
 const tx=236,tz=145;
 slab(tx,.15,tz,34,.3,30,0x9a9c96);
 slab(tx,8,tz,25,16,22,0xe9d6b5);
 slab(tx,17,tz,22,3,19,0xf4e8d4);
 slab(tx,23,tz,18,9,16,0xe7c89d);
 slab(tx,28,tz,14,2,12,0xf4e8d4);
 for(let y=4;y<=25;y+=3){
  for(let x=tx-10;x<=tx+10;x+=4){
   const win=part(site,'box',0x5ba5b7,x,y,tz-11.12,.18,1.7,.08);
   win.material=mat(0x5ba5b7);
   part(site,'box',0x5ba5b7,x,y,tz+11.12,.18,1.7,.08);
  }
 }
 for(let x=tx-11;x<=tx+11;x+=5)part(site,'cyl',0xf2e5d0,x,3,tz-11,.25,6,.25);
 slab(tx,31,tz,8,1,8,0xe5c18e);
 board('HOTEL MIỀN NẮNG',tx,34,tz-15,13,'#174c62','#fff3d4');
 // Quán bar / lounge lớn ven trục phố: kiến trúc nguyên bản, chỉ là công trình trong game.
 const bx=270,bz=145;
 slab(bx,.15,bz,30,.3,25,0x34343d);
 slab(bx,5.2,bz,27,10,22,0x202b3b);
 slab(bx,10.5,bz,29,.7,24,0x111923);
 slab(bx,11.15,bz,24,.35,19,0x36404b);
 // Mặt tiền kính lớn và khung kim loại.
 for(let x=bx-10;x<=bx+10;x+=5){
  slab(x,4.9,bz-11.15,3.8,7.5,.16,0x315b70);
  slab(x,4.9,bz+11.15,3.8,7.5,.16,0x315b70);
  slab(x,4.9,bz-11.28,.18,8,.18,0x9aa6ad);
 }
 for(const z of[bz-11.25,bz+11.25]){
  slab(bx,1.2,z,8,2.2,.35,0x171c25);
  for(const x of[bx-12,bx+12])slab(x,4.7,z,.35,8,.35,0xc4a6d9);
 }
 // Mái che lối vào, bậc thềm và dải đèn trang trí.
 slab(bx,8.2,bz-14,13,.35,5,0x202b39);
 for(const x of[bx-5.8,bx+5.8])slab(x,5.8,bz-15.7,.35,5,.35,0xd6b5ee);
 slab(bx,.45,bz-14,15,.35,5,0x69727a);
 for(let y=2;y<=9;y+=2.2){slab(bx,y,bz-11.38,25,.12,.12,0xe36bd2);}
 // Biển hiệu lớn, nhận diện quán bar.
 board('BAR SÔNG ĐÊM',bx,12.7,bz-12.8,18,'#56245f','#fff0a8');
 // Đèn trụ và cây trang trí ở sân trước.
 for(const x of[bx-13,bx+13]){
  part(site,'cyl',0x343a40,x,2,bz-18,.12,4,.12);
  part(site,'ball',0xffd36a,x,4.15,bz-18,.42,.42,.42);
  part(site,'cyl',0x79553a,x,1.3,bz-20,.55,.5,.55);
  part(site,'ball',0x267447,x,3.3,bz-20,1.25,2,1.25);
 }

 // Showroom siêu xe lớn với mặt kính cao, khu trưng bày và nhân viên tư vấn.
 const dx=205,dz=94;
 slab(dx,.12,dz,42,.24,32,0x333b43);
 slab(dx,5.1,dz,38,10,28,0x24323b);
 slab(dx,10.35,dz,42,.55,32,0x151e27);
 slab(dx,10.8,dz,34,.25,25,0x6c7880);
 for(const x of[dx-16,dx-8,dx,dx+8,dx+16]){
  slab(x,5,dz-14.15,7.6,8.8,.18,0x6bb5c6);
  slab(x,5,dz-14.28,.16,9,.22,0xc4d1d5);
 }
 for(const x of[dx-19,dx+19])slab(x,5,dz-8,.35,10,12,0xb8c2c7);
 slab(dx,1.1,dz-14.4,10,2.1,.35,0x18232b);
 slab(dx,8.8,dz-16,18,.35,4,0x17232d);
 board('MIỀN TÂY SUPERCARS',dx,12,dz-16.5,23,'#102d45','#ffe28a');
 for(const x of[dx-14,dx+14]){
  part(site,'cyl',0x29343a,x,2,dz-19,.13,4,.13);
  part(site,'ball',0x6ee7ff,x,4.1,dz-19,.5,.5,.5);
 }
 const displayCar=(x,z,color)=>{
  const v=group(site,x,0,z);
  part(v,'box',color,0,.72,0,5.5,.72,2.65);
  part(v,'box',color,.15,1.28,-.05,3.15,.72,2.15);
  part(v,'box',0x8bc6d4,.15,1.34,-1.12,2.7,.52,.06);
  part(v,'box',0x8bc6d4,.15,1.34,1.02,2.7,.52,.06);
  part(v,'box',0x161c22,0,.54,1.34,4.9,.22,.12);
  for(const xx of[-1.75,1.75])for(const zz of[-.95,.95]){
   part(v,'tire',0x111316,xx,.48,zz,.72,.72,.72);
   part(v,'cyl',0xbfc8cc,xx,.48,zz,.35,.18,.35,PI/2);
  }
  part(v,'box',0xf4e6b5,-2.77,.82,-.82,.08,.2,.42);
  part(v,'box',0xf4e6b5,-2.77,.82,.82,.08,.2,.42);
 };
 displayCar(dx-11,dz-3,0xc51f35);displayCar(dx+11,dz-3,0x1265b5);displayCar(dx,dz+7,0xe8e9e6);
 slab(dx,1.1,dz-10,7,.22,1.5,0x76533a);
 const advisor=group(site,dx,0,dz-12.2);makeHuman(advisor,0x202d42,0x151a22,0);advisor.rotation.y=PI;

 // Cửa hàng điện máy lớn phong cách Điện Máy Xanh, đặt cạnh khu showroom.
 const ex=260,ez=132;
 slab(ex,.12,ez,34,.24,25,0x4b555b);                 // nền cửa hàng
 slab(ex,5.1,ez,31,10,22,0xe9f0e9);                 // khối nhà
 slab(ex,10.25,ez,34,.55,25,0x174b9a);              // mái xanh
 slab(ex,5,ez-11.2,26,8.8,.18,0x83c9dc);           // kính mặt tiền
 for(const x of[ex-13,ex-6.5,ex,ex+6.5,ex+13]){
  slab(x,5,ez-11.35,.16,9,.25,0xffffff);
 }
 slab(ex,1.1,ez-11.5,10,2.1,.35,0x174b9a);
 slab(ex,8.9,ez-12.5,22,.3,2,0x174b9a);
 board('ĐIỆN MÁY XANH',ex,12,ez-12.9,22,'#0877c9','#fff');
 // Tủ lạnh, máy giặt, TV và quầy tư vấn trưng bày phía sau lớp kính.
 for(const x of[ex-10,ex-4,ex+3,ex+9]){
  slab(x,2.7,ez-5.5,3.1,5.1,2.1,0xf1f4f5);
  slab(x,2.9,ez-6.62,2.65,3.8,.08,0x9bc7d4);
  slab(x,2.5,ez-4.38,2.8,4.1,.12,0x34424b);
 }
 slab(ex,1.35,ez-1.5,7,2.4,1.6,0x174b9a);
 const emStaff=group(site,ex+4,0,ez-9.2);makeHuman(emStaff,0x0877c9,0x202b38,0);emStaff.rotation.y=PI;
 for(const x of[ex-15,ex+15]){
  part(site,'cyl',0x343a40,x,2,ez-14,.12,4,.12);
  part(site,'ball',0xffe08a,x,4.1,ez-14,.42,.42,.42);
 }

 // Cửa hàng sưu tầm vũ khí mô phỏng: vật phẩm chỉ để trưng bày trong kho, không thể sử dụng.
 const ax=292,az=132;
 slab(ax,.12,az,30,.24,23,0x30353c);
 slab(ax,4.6,az,27,9,20,0x252b34);
 slab(ax,9.25,az,30,.55,23,0x161c25);
 slab(ax,4.7,az-10.2,23,8,.18,0x78a6b8);
 for(const x of[ax-11,ax-5.5,ax,ax+5.5,ax+11])slab(x,4.7,az-10.35,.16,8.2,.24,0xd5e2e7);
 slab(ax,1,az-10.5,9,2,.35,0x202a36);
 board('CỬA HÀNG VŨ KHÍ',ax,11,az-11.2,24,'#172638','#ffd36b');
 for(const x of[ax-8,ax,ax+8]){
  slab(x,2.4,az-4.8,4.1,3.7,1.1,0x3a414a);
  slab(x,3.9,az-5.4,3.5,.08,.08,0x8fd0df);
  slab(x,2.7,az-5.35,3.6,2.5,.08,0x647d8a);
  // Các mô hình trưng bày trừu tượng, không có cơ cấu hay chức năng sử dụng.
  slab(x,3.15,az-5.2,1.55,.16,.24,0x8b9298);
  slab(x-.5,3.28,az-5.2,.38,.22,.32,0x40464c);
 }
 const armoryStaff=group(site,ax+5,0,az-8.4);makeHuman(armoryStaff,0x253c58,0x20242b,0);armoryStaff.rotation.y=PI;
 for(const x of[ax-13,ax+13]){part(site,'cyl',0x343a40,x,2,az-13,.12,4,.12);part(site,'ball',0xffd36a,x,4.1,az-13,.42,.42,.42)}

}

// Người: thân thuôn, khớp gối và khuỷu, mặt mũi, tay chân
function makeHuman(man,shirtC,pantsC,hatT){
 const skin=0xc58b68,skinShadow=0x986449,hair=hatT===1?0x252321:0x171411;
 // Tỷ lệ cơ thể người trưởng thành, các khối bo tròn và khớp riêng để giữ animation cũ.
 const torso=part(man,'torso',shirtC,0,1.35,0,.66,.78,.39);
 part(man,'ball',shirtC,0,1.70,0,.34,.20,.34);
 part(man,'cyl',skin,0,1.79,0,.125,.18,.125);
 // Đầu, tóc, tai và đường nét khuôn mặt.
 part(man,'ball',skin,0,2.035,.015,.335,.405,.30);
 if(hatT===1){
  part(man,'ball',0x242629,0,2.19,-.01,.355,.15,.33);
   part(man,'cyl',0x242629,0,2.165,.01,.36,.04,.33);
   part(man,'box',0x17191b,0,2.16,.175,.28,.03,.11);
  }else{
   part(man,'ball',hair,0,2.17,-.012,.355,.19,.32);
   part(man,'ball',hair,0,2.09,-.09,.31,.22,.13);
  }
  for(const side of[-1,1]){
   part(man,'ball',skin,side*.165,2.03,.005,.04,.09,.055);
   part(man,'ball',skinShadow,side*.18,2.03,.02,.014,.04,.014);
   // Mắt, lông mày và gò má nằm sát mặt.
   part(man,'ball',0xf1e5d8,side*.064,2.06,.148,.052,.032,.022);
   part(man,'ball',0x29231e,side*.064,2.059,.158,.022,.024,.01);
   part(man,'box',hair,side*.066,2.103,.142,.072,.015,.02,0,side*.3,side*.07);
   part(man,'ball',skinShadow,side*.075,1.975,.136,.045,.018,.014);
  }
  // Mũi, môi và cằm tạo khối mặt nhìn nghiêng cũng rõ hơn.
  part(man,'ball',skin,0,2.012,.163,.036,.07,.046);
  part(man,'ball',skinShadow,0,1.982,.172,.028,.015,.02);
  part(man,'box',0x75463d,0,1.937,.141,.066,.011,.02);
  part(man,'ball',0x9c5c50,0,1.925,.139,.056,.016,.018);
  part(man,'ball',skin,0,1.872,.07,.11,.06,.08);
 // Áo có cổ, nẹp nút, đường may vai và túi ngực.
 part(man,'box',0xe0d7c7,0,1.685,.205,.245,.09,.045);
 part(man,'box',shirtC,0,1.625,.205,.075,.18,.035);
 for(let y=1.53;y>=1.25;y-=.105)part(man,'ball',0xd6c5a5,0,y,.211,.018,.018,.012);
 for(const side of[-1,1]){
  part(man,'box',shirtC,side*.285,1.62,0,.16,.20,.33,0,0,side*.08);
  part(man,'box',shirtC,side*.19,1.43,.202,.19,.19,.035);
  part(man,'box',0x34302a,side*.19,1.43,.225,.13,.012,.012);
  part(man,'box',0x5b5146,side*.19,1.32,.205,.14,.015,.012);
 }
 // Hông, thắt lưng và hai ống quần tách rời để khớp chân chuyển động tự nhiên.
 part(man,'box',pantsC,0,.99,0,.49,.25,.32);
 part(man,'box',0x292722,0,.875,.015,.50,.075,.35);
 part(man,'box',0xb69a61,0,.875,.205,.09,.07,.025);
 const legs=[],knees=[],arms=[],elbows=[];
 for(const side of[-1,1]){
  const hip=group(man,side*.145,.91,0),kn=group(hip,0,-.44,0);
  const sh=group(man,side*.355,1.65,0),el=group(sh,0,-.34,0);
  part(hip,'limb',pantsC,0,-.225,0,.205,.47,.22);
  part(hip,'ball',pantsC,0,-.405,.015,.205,.13,.22);
  part(kn,'limb',pantsC,0,-.20,0,.165,.40,.18);
  part(kn,'ball',pantsC,0,-.37,.015,.17,.12,.19);
  part(kn,'box',0x292b2d,0,-.455,.055,.19,.12,.32);
  part(kn,'box',0x111315,0,-.515,.115,.205,.055,.39);
  part(kn,'box',0x77716a,0,-.445,.224,.12,.018,.012);
  // Tay áo, khuỷu, cổ tay và bàn tay có ngón đơn giản.
  part(sh,'limb',shirtC,0,-.155,0,.185,.34,.19);
  part(sh,'box',0xe1d7c7,0,-.30,.008,.19,.045,.20);
  part(el,'limb',skin,0,-.145,0,.105,.30,.11);
  part(el,'ball',skin,0,-.30,.005,.105,.12,.105);
  part(el,'ball',skin,0,-.385,.025,.105,.105,.065);
  for(let f=0;f<3;f++)part(el,'ball',skin,(-1+f)*.043,-.435,.045,.025,.075,.025);
  legs.push(hip);knees.push(kn);arms.push(sh);elbows.push(el);
 }
 return{legs,knees,arms,elbows};
}
const man=group(scene),brown=0x7a4a2a,{legs,knees,arms,elbows}=makeHuman(man,brown,0x24242a,0);
const neck=part(man,'ring',0xffffff,0,1.77,0,.3,.6,.3);neck.visible=false;
const helm=group(man);part(helm,'ball',0x2a3038,0,2.2,0,.42,.25,.42);part(helm,'box',0x17181a,0,2.15,.2,.3,.04,.1);
const bikeM=group(scene);
for(const z of [-.95,.95]){part(bikeM,'cyl',0x17181a,0,.48,z,.96,.25,.96,0,0,PI/2);part(bikeM,'cyl',0xc9ced3,0,.48,z,.4,.28,.4,0,0,PI/2)}
const flatM=(color,o)=>std(null,0,{color,...o}),paints={},paint=c=>paints[c]||(paints[c]=flatM(c,{roughness:.4,metalness:.3}));
const vGlass=flatM(0x1a2a36,{roughness:.16,metalness:.65}),vLight=flatM(0xffffff,{emissive:0xbfd4ff,emissiveIntensity:.55}),vTail=flatM(0xb01010,{emissive:0x800000,roughness:.3}),
 vPlate=std(mk('#f4f4f0',(f,g)=>{g.fillStyle='#111';g.font='bold 140px sans-serif';g.textAlign='center';g.fillText('65A-268.86',128,175,240)}),0,{bumpScale:0});
// khối đùn theo biên dạng nhìn ngang [z,y]
function ext(g,m,pts,w,arch){const sh=new T.Shape();sh.moveTo(...pts[0]);
 if(arch){for(const z of arch){sh.lineTo(z-.57,pts[0][1]);sh.absarc(z,.45,.57,PI,0,true);sh.lineTo(z+.57,pts[0][1])}}
 for(const q of pts.slice(1))sh.lineTo(...q);
 const geo=new T.ExtrudeGeometry(sh,{depth:w-.1,bevelThickness:.05,bevelSize:.04,bevelSegments:2,curveSegments:10}).rotateY(-PI/2).translate((w-.1)/2,0,0);
 const q=new T.Mesh(geo,m);g.add(q);return q}
const box=(g,m,x,y,z,sx,sy,sz,rx=0)=>{const q=part(g,'box',0,x,y,z,sx,sy,sz,rx);q.material=m;return q};
function tyre(g,x,y,z,r){const d=r/.49;part(g,'tire',0x111214,x,y,z,d,d,d);part(g,'cyl',0x3a3e44,x,y,z,.5*d,.1,.5*d,0,0,PI/2);
 for(let k=0;k<3;k++)part(g,'box',0xc4cad0,x,y,z,.13,.05*d,.52*d,k*PI/3);part(g,'cyl',0xd8dce0,x,y,z,.14*d,.18,.14*d,0,0,PI/2)}
// gộp các chi tiết cùng vật liệu để nhẹ máy
function bake(g){const M=new Map();for(const m of[...g.children]){m.updateMatrix();const q=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrix);if(!M.has(m.material))M.set(m.material,[]);M.get(m.material).push(q);g.remove(m)}
 for(const[mt,l]of M){const b=new T.BufferGeometry();for(const[k,n]of[['position',3],['normal',3],['uv',2]])b.setAttribute(k,new T.Float32BufferAttribute(l.flatMap(q=>Array.from(q.attributes[k].array)),n));const x=new T.Mesh(b,mt);x.castShadow=x.receiveShadow=true;g.add(x)}}
{const g=bikeM,red=paint(0x9a1c22),blk=0x17181a,chr=0xb8bec4;
 for(const z of[-.95,.95])tyre(g,0,.44,z,.44);
 ext(g,red,[[-1.15,.9],[-.92,1.1],[-.05,1.02],[.18,.6],[-.25,.48],[-.55,.82],[-.9,.86]],.44);
 ext(g,red,[[.42,.45],[.7,.52],[1,1.02],[.9,1.38],[.68,1.45],[.55,1.02]],.5);
 ext(g,red,[[.55,.82],[.75,1.02],[1.15,1.02],[1.42,.7],[1.3,.7],[1.1,.9],[.8,.9]],.24);
 ext(g,paint(blk),[[-1.02,1.1],[-.98,1.2],[-.15,1.17],[.03,1.03]],.34);
 part(g,'box',blk,0,.46,.2,.46,.12,.72);part(g,'box',0x55595e,0,.46,-.3,.34,.32,.5);
 for(const a of[-.14,.14]){part(g,'cyl',chr,a,.9,.84,.08,1.05,.08,-.24);part(g,'cyl',chr,a,.75,-.78,.09,.6,.09,.5)}
 part(g,'box',0x2a2c30,0,1.55,.66,1,.08,.09);
 for(const a of[-1,1]){part(g,'cyl',blk,a*.53,1.55,.66,.12,.2,.12,0,0,PI/2);part(g,'cyl',chr,a*.36,1.69,.66,.03,.28,.03,0,0,-a*.4);part(g,'ball',0x222428,a*.44,1.83,.66,.19,.13,.09);
  box(g,vLight,a*.17,1.3,.99,.2,.045,.04,-.3).rotation.z=a*.45;part(g,'box',0xf0a020,a*.27,1.12,.95,.08,.07,.05)}
 box(g,vLight,0,1.14,1.03,.18,.13,.06,-.3);box(g,vTail,0,1.02,-1.18,.24,.09,.06);box(g,vPlate,0,.8,-1.22,.34,.22,.03,.2);
 part(g,'cyl',0x44474c,.3,.5,-.78,.2,.85,.2,PI/2-.12);part(g,'cyl',chr,.3,.55,-1.23,.21,.1,.21,PI/2-.12);
 // Lốc máy có gân tản nhiệt, đĩa phanh và ống xả kim loại.
 part(g,'box',0x777c80,0,.63,-.02,.48,.46,.62);
 for(let y=.43;y<=.79;y+=.09)part(g,'box',0x3b4145,0,y,.12,.52,.025,.56);
 for(const z of[-.95,.95]){
   part(g,'ring',0xb8c0c6,0,.48,z,.66,.66,.66);
   for(let a=0;a<8;a++){const q=a*PI/4;part(g,'cyl',0x8a9298,sin(q)*.2,.48+cos(q)*.2,z,.025,.43,.025,0,0,q)}
 }
 part(g,'cyl',0x9da5aa,.27,.47,-.82,.12,1.25,.12,PI/2-.1);
 part(g,'box',0x111315,0,.98,-.78,.34,.08,.18);
 part(g,'box',0xf0d8a0,0,1.06,.78,.28,.09,.035);
 // Gương chiếu hậu, tay nắm, ốc và cụm đồng hồ.
 for(const a of[-1,1]){part(g,'cyl',chr,a*.3,1.58,.68,.035,.56,.035,-.45);part(g,'ball',0x16191d,a*.34,1.8,.87,.12,.075,.16);}
 part(g,'box',0x252a2d,0,1.42,.68,.32,.18,.25);
 bake(g)}

const boatM=group(scene),hull=0x2f9c8f;
const hullShape=(k,y,h,c)=>{const sh=new T.Shape();sh.moveTo(-.62*k,2.4*k);sh.lineTo(.62*k,2.4*k);sh.quadraticCurveTo(1.05*k,-1.2*k,0,-3.9*k);sh.quadraticCurveTo(-1.05*k,-1.2*k,-.62*k,2.4*k);
 const q=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:h,bevelThickness:.05,bevelSize:.05,bevelSegments:2}).rotateX(-PI/2),paint(c));q.position.y=y;boatM.add(q)};
hullShape(.9,-.15,.22,0x1f5e58);hullShape(1,.08,.3,hull);hullShape(1.04,.28,.06,0xc8352b);hullShape(.84,.4,.04,0x6e7a78);
for(const z of[-.7,.9,2])part(boatM,'box',0x9a6b3f,0,.55,z,z>1.5?.8:1.35,.09,.36);
part(boatM,'box',0x2a2c30,0,1.02,-2.35,.66,.48,.82);box(boatM,paint(0xc8352b),0,1.3,-2.35,.7,.12,.86);part(boatM,'cyl',0x888c90,.2,1.45,-2.2,.1,.4,.1);
part(boatM,'box',0x33363a,0,.65,-2.4,.3,.45,.3);part(boatM,'cyl',0x9aa0a4,0,.35,-3.55,.1,3,.1,PI/2-.3);
part(boatM,'cyl',0x222222,0,1.1,-1.5,.07,1.1,.07,PI/2-.2);for(const a of[0,PI/2])part(boatM,'box',0xc0a040,0,-.1,-4.95,.42,.1,.04,0,0,a);
// Buồng lái xuồng máy, kính chắn gió, ghế bọc và lan can mạn thuyền.
part(boatM,'box',0x27343a,0,1.28,-1.72,1.05,.08,.58);
part(boatM,'box',0x34464c,0,1.55,-1.92,.78,.42,.16);
part(boatM,'box',0x18242b,0,1.83,-2.02,.72,.06,.08);
for(const x of[-.34,.34]){part(boatM,'cyl',0x8b969a,x,1.73,-2.02,.035,.54,.035,-.24);part(boatM,'box',0x9bb5bd,x,1.9,-2.05,.29,.22,.035,-.24);}
for(const z of[-1.2,.9,2.35])for(const side of[-1,1]){
 part(boatM,'cyl',0xc3c8c9,side*.83,.78,z,.045,.62,.045);
 part(boatM,'cyl',0xb9c0c2,side*.83,1.07,z,.045,.08,.045);
}
for(const z of[-.82,.85,1.8]){part(boatM,'box',0x6c4c32,0,.68,z,1.42,.12,.4);part(boatM,'box',0x9c7955,0,.77,z,1.2,.06,.32);}
part(boatM,'cyl',0x777d80,.0,1.92,-2.28,.045,.65,.045,PI/2);
part(boatM,'box',0xffd66a,.55,1.16,2.32,.16,.16,.12);part(boatM,'box',0xffd66a,-.55,1.16,2.32,.16,.16,.12);
part(boatM,'box',0xeee5cf,0,.47,2.39,.72,.08,.18);
bake(boatM);

const obj=(x,y,z,h)=>({x,y,z,h,vy:0,s:0,ground:true,wet:false});
let me;const car=obj(-16,0,36,PI/2),bike=obj(3,0,38,PI),boat=obj(19.5,-1.2,11,PI/2);
// Bóng có va chạm biên sân, ma sát và lực sút theo hướng nhân vật.
const football= new T.Mesh(new T.SphereGeometry(.72,20,14),new T.MeshStandardMaterial({color:0xf5f1df,roughness:.72}));
football.position.set(176,.9,145);football.castShadow=true;football.receiveShadow=true;scene.add(football);
let ballVx=0,ballVz=0;
let camSens=1,vib=false,ride=null,sunk=0,yaw=0,pitch=.38,lastSwipe=0;

