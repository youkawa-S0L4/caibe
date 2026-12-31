/* ===== Cốt truyện ===== */
const PT={cho:[77,63],hoi:[-93,54],cau:[0,36],dong:[60,-105],tay:[-80,-36],dongB:[80,-36],nha:[0,118]};
const STORY=[[["Đêm lở đất",["Út Cò: Anh Hai! Hồi khuya bờ sông lở, mất nguyên cái chái nhà bà Tư!","Hai Lúa: Tía tao hồi còn sống nói đất này trăm năm không lở.","Út Cò: Ra chợ hỏi bà con coi, rồi về nhà lục đồ của bác đi."],"cho nha",["Hai Lúa: Trong rương của Tía có cuốn sổ. Trang cuối ghi: “Đêm nào có tiếng máy, đừng ngủ.”"]],["Tiếng máy giữa khuya",["Tèo Lém: Cuốn sổ có vẽ cái dấu X ngoài đồng đó anh.","Hai Lúa: Tía giấu cái gì ngoài đó ta?"],"dong nha",["Đào lên được cái lon sữa: hình chụp sà lan hút cát, sau lưng ghi chữ “S”."]],["Tờ vé lô tô",["Tí Nổ: Ông bán vé lô tô nói từng thấy Tía anh cãi lộn với một người đeo nhẫn vàng.","Hai Lúa: Qua hội chợ."],"cau hoi",["Ông bán vé: Người đó là Sáu Sà Lan. Cãi xong ba bữa thì tía mày… té sông.","Hai Lúa: Tía tao lội giỏi nhứt xóm. Té sông sao được."]],["Giá của một mái nhà",["Sáu Sà Lan: Cháu Hai hả? Đất nhà cháu sắp xuống sông. Bán cho chú, chú trả giá hời.","Hai Lúa: Đất lở là tại ai, chú biết rõ mà."],"cau tay nha",["Sáu Sà Lan: Cứng đầu y chang tía mày. Coi chừng cũng y chang cái kết."]],["Lời hứa với Tía",["Hai Lúa: Phải gom đủ người làm chứng. Một mình tao nói không ai tin.","Út Cò: Chợ, hội chợ, xóm bên kia sông. Đi hết luôn anh!"],"cho hoi dongB nha",["Hai Lúa: Đủ chữ ký rồi. Nhưng còn thiếu người chạy máy sà lan đêm đó.","Tèo Lém: Nghe đâu… là thằng Tư Liều."]]],[["Đơn hàng béo bở",["Tí Nổ: Có mối chở dầu ban đêm, trả gấp ba. Làm không?","Tư Liều: Má tao đang chờ tiền thuốc. Làm!"],"tay dongB",["Tư Liều: Dầu này đổ cho sà lan hút cát… Thôi, coi như không thấy."]],["Ký ức đêm mưa",["Tư Liều: Đêm đó tao chạy máy. Có người bơi xuồng ra chặn, rồi xuồng lật.","Tèo Lém: Đem cơm cho thợ ngoài đồng đi, để đầu óc bớt nghĩ."],"cho dong",["Thợ gặt: Nghe chưa? Con Hai Lúa đang hỏi ai chạy máy đêm ổng mất."]],["Thằng Bảy biến mất",["Út Cò: Thằng Bảy quay được cảnh sà lan bằng điện thoại, giờ mất tiêu!","Tư Liều: Đám Sáu Sà Lan mà gặp nó trước là xong."],"hoi cho",["Thằng Bảy: Em quay được hết! Trong đó… có mặt anh nữa đó anh Tư."]],["Quay đầu",["Sáu Sà Lan: Đưa cái điện thoại đây, tao xóa nợ cho mày.","Tư Liều: Để con suy nghĩ… ngoài đường.","Tí Nổ: Vòng qua bờ bên kia, tụi nó canh đường lớn rồi!"],"dongB dong tay",["Tư Liều: Tao từng nhắm mắt một lần. Lần này không."]],["Đua với sà lan",["Tư Liều: Bằng chứng phải tới tay Hai Lúa trước khi trời sáng.","Tèo Lém: Chạy đi! Đừng ngó lại!"],"cau dongB tay hoi nha",["Tư Liều: Tui là người chạy máy đêm đó. Muốn đánh muốn chửi gì, tui chịu.","Hai Lúa: Đứng ra làm chứng. Vậy là trả được cho Tía tao rồi.","Tèo Lém: Khoan! Ai bỏ tiền mua sà lan cho Sáu? Trong sổ ghi… Ba Bảnh."]]],[["Áo gấm về làng",["Ba Bảnh: Hai chục năm xa xứ, giờ tui về đầu tư cho quê mình giàu lên!","Út Cò: Anh Ba ghé chợ coi bà con “giàu” cỡ nào đi."],"cho",["Bà bán cá: Sông nuốt nhà tui rồi. Nghe nói có ông nhà giàu bơm tiền cho tụi hút cát."]],["Chữ ký của mình",["Ba Bảnh: Công ty của Sáu nói chỉ nạo vét luồng thôi mà…","Tèo Lém: Ra đồng gặp chủ đất, coi giấy tờ thiệt giả ra sao."],"dong",["Ba Bảnh: Giấy nào cũng có chữ ký của tui. Trời đất, tui nuôi ong tay áo."]],["Gánh hát và cái bẫy",["Tí Nổ: Đoàn lô tô chịu cho mình mượn sân khấu để vạch mặt Sáu.","Ba Bảnh: Được. Tui bao trọn đêm."],"hoi",["Sáu Sà Lan: Anh Ba tính trở mặt hả? Tui chìm thì anh cũng chìm theo.","Ba Bảnh: Ừ. Vậy chìm chung."]],["Chuộc đất",["Ba Bảnh: Đất bà con lỡ bán, tui chuộc lại hết. Đi thu vốn về!"],"tay cho dongB",["Ba Bảnh: Sạch túi rồi. Mà sao thấy nhẹ người quá."]],["Đêm phán xử",["Ba Bảnh: Tối nay đãi cả xóm. Tui có chuyện phải thú trước mặt bà con.","Út Cò: Chở đồ tiệc đi anh, công an xã cũng tới đó."],"cho hoi cau nha",["Ba Bảnh: Tiền sà lan là của tui. Tui không biết, nhưng tui có lỗi.","Bà Tư: Biết nhận lỗi mà ở lại đắp bờ, thì còn là người xóm mình."]]]];
const KET=["Công an xã còng tay Sáu Sà Lan ngay giữa đêm lô tô.", "Bờ sông được đắp lại. Ba người, ba lỗi lầm, chung một con đê.", "Trang cuối cuốn sổ, Hai Lúa viết thêm: “Đêm nay ngủ được rồi, Tía ơi.”"];
const prog=[0,0,0],dlg=ui('left:5%;right:5%;bottom:18%;background:#000c;color:#fff;font:600 15px sans-serif;padding:14px;border-radius:10px;display:none;pointer-events:auto');
const sBtn=document.createElement('button');sBtn.style.cssText='position:fixed;left:10px;top:150px;padding:6px 10px;font:600 13px sans-serif';sBtn.style.borderRadius='12px';document.body.appendChild(sBtn);
let cs=null,sm=null;
function talk(lines,done){cs={lines,i:0,n:0,done};dlg.style.display='block'}
dlg.onpointerdown=e=>{e.stopPropagation();if(!cs)return;const l=cs.lines[cs.i];if(cs.n<l.length)cs.n=l.length;else if(++cs.i<cs.lines.length)cs.n=0;else{const d=cs.done;cs=null;dlg.style.display='none';d()}};
sBtn.onclick=()=>{const q=STORY[hero][prog[hero]];if(!q||job||cs||ride||wanted||arr)return say(!q?'Đã xong chuỗi nhiệm vụ':'Xuống xe, rảnh việc và hết truy nã đã');
 const h=hero;big(q[0]);talk(q[1],()=>{job={pts:q[2].split(' ').map(k=>PT[k].slice()),pay:(prog[h]+1)*1e6};sm={job,h};chooseWay(job)})};
function storyStep(dt){
 gfStep(dt);shipStep(dt);
 sBtn.textContent='Cốt truyện '+min(5,prog[hero]+1)+'/5';
 if(cs){cs.n+=dt*35;dlg.textContent=cs.lines[cs.i].slice(0,cs.n|0)+' ▸'}
 if(sm&&job!==sm.job){if(!sm.job.pts.length){const q=STORY[sm.h][prog[sm.h]++];big('Hoàn thành');talk(q[3],()=>{if(prog.every(v=>v>=5))talk(KET,()=>big('HẾT TRUYỆN'))})}sm=null}
}
/* ===== Làm quen bạn gái: Út Mận, 22 tuổi ===== */
const man2g=group(scene),manH=makeHuman(man2g,0xe86a9a,0x2a2430,0);
part(man2g,'limb',0x1c1512,0,1.72,-.22,.42,.7,.18);part(man2g,'cone',0xe8d9a0,0,2.38,0,.95,.32,.95);
const girl={x:46,z:46,h:0},gf=[0,1,2].map(()=>({p:0,day:-1,n:0,hoa:-1,an:-1,yeu:0}));let theo=0,gfOpen=false,gfQ=0;
const gfBtn=document.createElement('button');gfBtn.style.cssText='position:fixed;left:10px;top:202px;padding:8px 12px;font:600 14px sans-serif;border-radius:12px;display:none';document.body.appendChild(gfBtn);
const gfBox=ui('left:8%;right:8%;bottom:16%;background:#000d;color:#fff;font:600 14px sans-serif;padding:12px;border-radius:12px;display:none;text-align:center');gfBox.style.pointerEvents='auto';gfBox.onpointerdown=e=>e.stopPropagation();
const CHUYEN=[
 ['Anh thấy xóm mình sao?',['Yên bình, ở hoài không chán',8],['Cũng được',2],['Buồn hiu, muốn đi cho rồi',-6]],
 ['Má em biểu lấy chồng giàu. Anh nghĩ sao?',['Quan trọng là em thương ai',8],['Má nói cũng có lý',2],['Vậy anh chịu thua',-4]],
 ['Sông lở quá, em lo ghê.',['Để anh phụ bà con đắp bờ',9],['Trời tính, lo chi',-3],['Ừ, anh cũng lo',3]],
 ['Anh biết ăn món gì của em nấu nhứt?',['Canh chua cá linh bông điên điển',9],['Món gì em nấu cũng được',5],['Mì gói',-2]],
 ['Tối nay lô tô, anh đi không?',['Đi, miễn có em',7],['Để coi rảnh không',1],['Ồn lắm, thôi',-5]]];
function gfShow(text,opts){gfOpen=true;gfBox.style.display='block';gfBox.textContent=text;for(const[n,f]of opts){const b=big2(gfBox,n,f);b.style.cssText+=';display:block;margin:8px auto 0;padding:8px 14px'}}
function gfClose(){gfOpen=false;gfBox.style.display='none'}
function gfMenu(msg){
 const g=gf[hero],h=heroes[hero],ten='Út Mận (tình cảm '+g.p+'/100)';
 if(gf.some((v,i)=>v.yeu&&i!==hero))return gfShow('Út Mận: Em có người thương rồi, mình làm bạn thôi nghen.',[['Đóng',gfClose]]);
 if(g.day!==dayN){g.day=dayN;g.n=0}
 const tra=(m,cost,plus,key,ok)=>{if(g[key]===dayN)return gfMenu('Út Mận: Hôm nay đủ rồi anh, để mai.');if(h.m<cost)return gfMenu('Không đủ tiền.');h.m-=cost;g[key]=dayN;g.p=min(100,g.p+plus);gfMenu(ok)};
 const o=[['Trò chuyện',()=>{if(g.n>=3)return gfMenu('Út Mận: Nói nhiều rồi, mai gặp lại nghen.');g.n++;const q=CHUYEN[gfQ++%CHUYEN.length];
   gfShow('Út Mận: '+q[0],q.slice(1).map(([a,d])=>[a,()=>{g.p=max(0,min(100,g.p+d));gfMenu(d>5?'Út Mận cười tủm tỉm.':d>0?'Út Mận gật đầu.':'Út Mận xịu mặt.')}]))}],
  ['Tặng bông (200.000đ)',()=>tra(0,2e5,10,'hoa','Út Mận: Bông đẹp quá, cảm ơn anh!')]];
 if(g.p>=30)o.push(['Mời ăn chè (500.000đ)',()=>tra(0,5e5,15,'an','Út Mận: Chè ngọt, mà người mời còn ngọt hơn.')]);
 if(g.p>=50)o.push(['Rủ đi dạo',()=>{theo=t+90;gfClose();say('Út Mận đi cùng bạn một lát')}]);
 if(g.p>=80&&!g.yeu)o.push(['Tỏ tình',()=>{g.yeu=1;g.p=100;big('CÓ BẠN GÁI');gfMenu('Út Mận: Em chờ câu này lâu rồi đó!')}]);
 if(g.yeu)o.push(['Tâm sự (hồi máu)',()=>{hp=100;energy=1;gfMenu('Út Mận: Đi đâu cũng cẩn thận, em đợi.')}]);
 o.push(['Đóng',gfClose]);gfShow(ten+(msg?'. '+msg:''),o);
}
gfBtn.onclick=()=>{if(wanted)return say('Đang bị truy nã, Út Mận không dám nói chuyện');if((heroes[hero].bi||0)>=3)return say('Út Mận tránh mặt vì bạn bị bắt nhiều lần');gfMenu()};
function gfStep(dt){
 const d=hypot(me.x-girl.x,me.z-girl.z);let di=false;
 if(t<theo&&!wanted){if(!ride&&!me.wet&&d>2.2&&d<30){const x=girl.x,z=girl.z;walk(girl,me.x,me.z,d>6?7:4,dt);if(floorAt(girl.x,girl.z,0)===null&&!(abs(girl.x)<4.3&&abs(girl.z)<30)){girl.x=x;girl.z=z}else di=true}}
 else{const[x,z]=chợMở()?[46,46]:hour<.6?[20,222]:[-93,43];if(d>40&&hypot(me.x-x,me.z-z)>40){girl.x=x;girl.z=z}}
 if(!di)girl.h=d<8?Math.atan2(me.x-girl.x,me.z-girl.z):girl.h;
 man2g.position.set(girl.x,abs(girl.x)<4.3&&abs(girl.z)<30?bridgeH(girl.z):0,girl.z);man2g.rotation.y=girl.h;walkAnim(manH,di);
 const gan=d<3.5&&!ride&&!cs&&!arr&&!jail;gfBtn.style.display=gan&&!gfOpen?'':'none';gfBtn.textContent=gf[hero].yeu?' Gặp Út Mận':' Làm quen';
 if(gfOpen&&(d>6||wanted||arr))gfClose();
}
/* ===== Điện thoại: màn hình app ===== */
const ph=$('phone'),app=document.createElement('div');app.id='app';ph.prepend(app);
{const c=document.createElement('style');c.textContent='#phone{max-height:calc(100% - 80px);overflow-y:auto;touch-action:pan-y}#phone .off{display:none!important}#app{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:5px;color:#fff;font:600 13px sans-serif}#app p,#app input,#app .w{grid-column:1/-1;margin:2px;text-align:center}#app input{padding:8px;border-radius:8px;user-select:text;-webkit-user-select:text}';document.head.appendChild(c)}
const tien=v=>v.toLocaleString('vi-VN')+'đ',APPS=[['goi',' Gọi điện'],['nhan',' Nhắn tin'],['viec',' Công việc'],['gift',' Giftcode'],['map',' Bản đồ'],['bac',' Bầu cua'],['dat',' Đặt hàng'],['nhac',' Nhạc'],['khac',' Tiện ích']];
const NHOM={kin:'goi',c0:'goi',c1:'goi',c2:'goi',bike:'goi',boat:'goi',ship:'viec',race:'viec'};
function el(tag,text,fn,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;if(fn)e.onclick=ev=>{ev.stopPropagation();fn(e)};app.appendChild(e);return e}
const ban=()=>{if(jail||arr){say('Đang bị giữ, chưa làm được');return true}return false};
function appScreen(cat){
 app.textContent='';
 for(const c of ph.children)if(c!==app&&c.id!=='mlist')c.classList.toggle('off',(NHOM[c.dataset.a]||(c.dataset.a==='music'?'nhac':'khac'))!==cat);
 if(!cat){for(const[k,n]of APPS)el('button',n,()=>{if(k==='map'){ph.hidden=true;$('map').onpointerdown({stopPropagation(){}})}else if(k==='nhac'){appScreen('nhac');mView(true)}else appScreen(k)});return}
 el('button','⬅ Màn hình chính',()=>appScreen(),'w');
 ({goi:goiApp,nhan:nhanApp,viec:viecApp,gift:giftApp,bac:bacApp,dat:datApp,bank:bankApp}[cat]||(()=>{}))();
}
let so='';
function goiApp(){
 const m=el('p',so||'Bấm số: 113, 115, 1080');
 for(const k of'123456789*0#')el('button',k,()=>{so=(so+k).slice(0,11);m.textContent=so});
 el('button','⌫',()=>{so=so.slice(0,-1);m.textContent=so});
 el('button',' Gọi',()=>{const n=so,h=heroes[hero];so='';ph.hidden=true;
  if(n==='113'){if(jail||arr)return say('Công an đang giữ bạn đây');if(wanted){say('Bạn ra đầu thú');bust()}else say('Công an xã nghe: không có gì thì đừng phá máy nha')}
  else if(ban())return;
  else if(n==='115'){if(h.m<5e5)return say('Không đủ tiền viện phí');h.m-=5e5;hp=100;say('Cấp cứu tới, đã hồi máu')}
  else if(n==='1080')say('Tổng đài: chợ họp buổi sáng, đừng bơi xa bờ')
  else say('Số '+(n||'trống')+' không liên lạc được')});
}
const tin=[];
function nhanApp(){
 for(const q of tin.slice(-4))el('p',q);
 for(const[ten,cau,dap]of[['Út Mận','Em ăn cơm chưa?','Dạ rồi, anh nhớ ăn nghen'],['Má','Con nhớ má','Má gửi 500 ngàn ăn sáng nè'],['Tèo Lém','Đâu rồi mậy?','Đang nhậu, rảnh ghé'],['Tí Nổ','Xe tao ổn hông?','Ổn, nổ máy nghe sướng tai'],['Út Cò','Có tin gì mới?','Sà lan hút cát còn lảng vảng đó']])
  el('button',ten+': '+cau,()=>{tin.push('Bạn: '+cau,ten+': '+dap);
   if(ten==='Má'&&own.ma!==dayN){own.ma=dayN;heroes[hero].m+=5e5;save()}
   const g=gf[hero];if(ten==='Út Mận'&&g.nhan!==dayN){g.nhan=dayN;g.p=min(100,g.p+3)}
   appScreen('nhan')},'w');
}
function viecApp(){
 for(const[n,k,pay]of[['Giao cơm ra đồng','dong',8e5],['Chở khách ra hội chợ','hoi',6e5],['Chuyển đồ qua xóm bên','tay',1e6]])
  el('button',n+' ('+tien(pay)+')',()=>{if(ban())return;ph.hidden=true;start({pts:[PT[k].slice()],pay},'Nhận việc: '+n)},'w');
}
const CODE={XOMLO:5e6,MIENTAY:3e6,TET2027:1e7};
function giftApp(){
 el('p','Mã: XOMLO, MIENTAY, TET2027');
 const i=el('input','');i.placeholder='Nhập giftcode';i.onkeydown=e=>e.stopPropagation();
 el('button','Nhận quà',()=>{const k=i.value.trim().toUpperCase(),v=CODE[k];own.codes=own.codes||{};
  if(!v)return say('Mã không đúng');if(own.codes[k])return say('Mã này nhận rồi');own.codes[k]=1;heroes[hero].m+=v;save();say('Nhận '+tien(v))},'w');
}
let cuoc=1e5,kq='Tiền trong game. Chọn mức cược rồi chọn con.';
function bacApp(){
 const h=heroes[hero],CON=[' Bầu',' Cua',' Tôm',' Cá',' Gà',' Nai'];
 el('p',kq);el('p','Có '+tien(h.m));
 for(const v of[1e5,5e5,1e6])el('button',(v===cuoc?'● ':'')+v/1e3+'k',()=>{cuoc=v;appScreen('bac')});
 CON.forEach((c,i)=>el('button',c,()=>{if(ban())return;if(h.m<cuoc)return say('Không đủ tiền');
  const x=[0,1,2].map(()=>random()*6|0),n=x.filter(v=>v===i).length,an=n?n*cuoc:-cuoc;h.m+=an;
  kq=x.map(v=>CON[v].split(' ')[0]).join(' ')+(an>0?' Thắng '+tien(an):' Thua '+tien(cuoc));save();appScreen('bac')}));
}
/* Đặt hàng: shipper chạy xe tới tận nơi */
const HANG=[[' Cơm tấm',5e4,()=>hp=min(100,hp+50)],[' Trà sữa',3e4,()=>energy=1],[' Áo giáp',6e5,()=>armor=100],[' Bông tặng Út Mận',25e4,()=>gf[hero].p=min(100,gf[hero].p+10)]];
const shipG=group(scene);{const m=bikeM.clone();m.position.set(0,0,0);m.rotation.set(0,0,0);m.visible=true;shipG.add(m);
 const r=group(shipG,0,.25,-.15),h=makeHuman(r,0x1faa50,0x24242a,1);h.legs.forEach(q=>q.rotation.x=-1.35);h.knees.forEach(q=>q.rotation.x=1.35);h.arms.forEach(q=>q.rotation.x=-.9);part(shipG,'box',0x1faa50,0,1.35,-.95,.7,.6,.6)}
shipG.visible=false;let don=null;
function datApp(){
 el('p',don?'Shipper đang tới, chờ chút nha':'Phí giao 20.000đ');
 for(const[n,gia,fx]of HANG)el('button',n+' '+tien(gia),()=>{if(ban())return;const h=heroes[hero];if(don)return say('Đang có đơn chưa giao');if(h.m<gia+2e4)return say('Không đủ tiền');
  h.m-=gia+2e4;const x=clamp(me.x+(me.x>0?-60:60),-250,250),z=me.z<0?-36:36;don={n,fx,hero,o:{x,z,h:0},path:route(x,z,me.x,me.z),re:4,xong:0};shipG.visible=true;ph.hidden=true;say('Đã đặt '+n+'. Shipper đang tới')},'w');
}
function shipStep(dt){
 if(!don)return;const o=don.o;
 if(don.xong){if((don.xong-=dt)<=0){don=null;shipG.visible=false}return}
 const d=hypot(me.x-o.x,me.z-o.z);
 if(d<3&&!me.wet&&!arr){if(don.hero===hero)don.fx();say('Shipper: Hàng tới rồi anh ơi! '+don.n);don.xong=3;return}
 if((don.re-=dt)<=0){don.re=4;don.path=route(o.x,o.z,me.x,me.z)}
 const[x,z]=d<12||!don.path.length?[me.x,me.z]:don.path[0];
 if(!me.wet&&d>=3&&go(o,x,z,16,dt))don.path.shift();
 shipG.position.set(o.x,abs(o.x)<4.3&&abs(o.z)<30?bridgeH(o.z):0,o.z);shipG.rotation.y=o.h;
}
new MutationObserver(()=>{if(!ph.hidden)appScreen()}).observe(ph,{attributes:true,attributeFilter:['hidden']});
ph.addEventListener('click',e=>{if(e.target.dataset.a==='mback')appScreen()});
/* Đường GPS theo trục đường, qua cầu khi khác bờ sông */
function gps(o){
 const d=job?job.pts[0]:way;if(!d)return;const[x,z]=d,a=o.z<0?-36:36,b=z<0?-36:36,path=[[o.x,o.z],[o.x,a],...(a!==b?[[0,a],[0,b]]:[]),[x,b],[x,z]];
 mm.strokeStyle='#ffd23c';mm.lineWidth=2.5;mm.setLineDash([5,4]);mm.lineDashOffset=-t*14;mm.beginPath();path.forEach(([px,pz],i)=>mm[i?'lineTo':'moveTo'](px,pz));mm.stroke();mm.setLineDash([]);
}
/* Khóa mục tiêu mềm */
const ring=ui('width:26px;height:26px;margin:-13px;border:3px solid #ff4030;border-radius:50%;box-shadow:0 0 0 1px #000,0 0 8px #ff4030;display:none'),pv=new T.Vector3();
let lock=null;
let flick=0;
/* đạn không xuyên tường và nhà */
function clear(o,c){const dx=c.x-o.x,dz=c.z-o.z,n=Math.ceil(hypot(dx,dz)/.5);
 const inH=(h,x,z)=>abs(x-h.x)<h.w/2&&abs(z-h.z)<h.d/2;
 for(let i=1;i<n;i++){const x=o.x+dx*i/n,z=o.z+dz*i/n;
  if(walls.some(w=>abs(x-w[0])<w[2]&&abs(z-w[1])<w[3])||houses.some(h=>inH(h,x,z)&&!inH(h,o.x,o.z)&&!inH(h,c.x,c.z)))return false}
 return true}
const angTo=(o,c)=>abs(wrap(Math.atan2(c.x-o.x,c.z-o.z)-yaw));
function foes(){return[...activeCops().filter(c=>c.m.visible&&!c.dead).map(c=>c.foot?Object.assign(c.foot,{ra:1,cop:c}):c),...desk,...npcs.filter(n=>n.st<3)]}
function pickLock(o,range){
 let best=null,bs=1e9;
 for(const c of foes()){
  const d=hypot(c.x-o.x,c.z-o.z),g=angTo(o,c),danger=(c.ra&&wanted)||(c.g&&(c.st===2||c===thief));
  /* người vô can chỉ bị ghim khi cố ý chĩa thẳng vào */
  if(d>range||g>(danger?(aim?.6:.9):.12))continue;
  const score=g*18+d*.2-(danger?14:0)-(c===thief?6:0);
  if(score<bs&&clear(o,c)){bs=score;best=c}
 }
 return best}
function lockStep(o,dt){
 const gunOn=wi>1&&(aim||firing||gunT>0)&&!own.noLock&&!jail,r=W[wi].r;
 if(!gunOn||performance.now()-flick<220)lock=null;
 else if(aim&&heliAim(o,.35))lock=heli.position;
 else{
  const keep=lock&&lock!==heli.position&&lock.st!==3&&!(lock.cop||lock).dead&&hypot(lock.x-o.x,lock.z-o.z)<r*1.15&&angTo(o,lock)<1&&clear(o,lock);
  if(!keep)lock=pickLock(o,r);
 }
 if(lock){yaw+=wrap(Math.atan2(lock.x-o.x,lock.z-o.z)-yaw)*(1-Math.exp(-14*dt));pv.set(lock.x,lock===heli.position?lock.y:(lock.y||0)+1.3,lock.z).project(cam)}
 ring.style.display=lock&&pv.z<1?'':'none';ring.style.left=(pv.x+1)*50+'%';ring.style.top=(1-pv.y)*50+'%';
}
/* ===== Cửa hàng, giáp, gara ===== */
const bar=ui('left:50%;bottom:6px;transform:translateX(-50%);display:flex;flex-wrap:wrap-reverse;justify-content:center;gap:6px;width:max-content;max-width:36vw;opacity:.85');
const btn=(top,fn)=>{const b=document.createElement('button');b.className='hb';b.style.cssText='padding:6px 10px;border-radius:12px;font:600 13px sans-serif;display:none;pointer-events:auto';b.onclick=fn;b.onpointerdown=e=>e.stopPropagation();bar.appendChild(b);return b};
const kickB=btn(0,()=>{
 const o=ride||me,dx=football.position.x-o.x,dz=football.position.z-o.z;
 if(hypot(dx,dz)>5.2)return;
 const h=ride?ride.h:me.h;
 ballVx+=sin(h)*19;ballVz+=cos(h)*19;
 football.position.y=Math.max(football.position.y,1.15);
 say('Sút bóng!');
});kickB.textContent=' Đá bóng';
let dealerTalk=0;
const dealerB=btn(0,()=>{
 const lines=['Nhân viên: Xin chào! Chào mừng đến Miền Tây Supercars.','Nhân viên: Bên em có nhiều mẫu siêu xe thể thao và xe sang đang trưng bày.','Nhân viên: Anh/chị cứ xem xe thoải mái, cần tư vấn mẫu nào em giới thiệu nhé.','Nhân viên: Cảm ơn đã ghé showroom. Chúc anh/chị tham quan vui vẻ!'];
 say(lines[dealerTalk%lines.length]);dealerTalk++;
});dealerB.textContent=' Tư vấn siêu xe';
let emTalk=0;
const emB=btn(0,()=>{
 const lines=['Nhân viên: Xin chào! Chào mừng đến Điện Máy Xanh.','Nhân viên: Cửa hàng có tivi, tủ lạnh, máy giặt và nhiều thiết bị gia dụng.','Nhân viên: Anh/chị muốn xem sản phẩm nào? Em có thể tư vấn và giới thiệu khu trưng bày.','Nhân viên: Cảm ơn anh/chị đã ghé cửa hàng!'];
 say(lines[emTalk%lines.length]);emTalk++;
});emB.textContent=' Tư vấn điện máy';
let armor=0,paintC=null,rimC=null,neonC=null,shop=null;
const pay=v=>{const r=own.rep||0;if(r<=-5){say('Bà con đuổi, không bán cho bạn');return false}if(r>=3)v*=.8;if(heroes[hero].m<v){say('Không đủ tiền');return false}heroes[hero].m-=v;return true};
const SHOPS=[{i:'com',x:-80,z:70,n:'Cơm tấm'},{i:'giap',x:100,z:80,n:'Chợ đen'},{i:'',x:26,z:42,n:'Gara độ xe'},{i:'du',x:-30,z:60,n:'Tháp nhảy dù'}];
for(const q of SHOPS)board(q.n,q.x,4,q.z,7,'#7a2010','#fff');
part(scene,'cyl',0x777c80,-30,1.8,60,.3,3.6,.3);
const paintMat=c=>std(null,0,{color:c,roughness:.3,metalness:.5});
function mod(){
 const v=ride===car?carM:ride===bike?bikeM:null;if(!v)return;
 v.traverse(m=>{if(!m.isMesh)return;const u=m.userData;
  if(u.kind===undefined)u.kind=m.material===mats[0x3a3e44]?2:Object.values(paints).includes(m.material)&&m.material.color.getHex()!==0xf4f4f0?1:0;
  if(u.kind===1&&paintC!==null)m.material=paintMat(paintC);if(u.kind===2&&rimC!==null)m.material=paintMat(rimC)});
}
const COL=[0xd01828,0x1060d0,0x101014,0xf0c010,0x10a060],RIM=[0xf0c860,0xe8eef4,0xd03030],NEO=[0xff2bd6,0x20e0ff,0x60ff40];
const next=(a,v)=>a[(a.indexOf(v)+1)%a.length];
const gar=[['Sơn 2tr',2e6,()=>paintC=next(COL,paintC)],['Mâm 1tr',1e6,()=>rimC=next(RIM,rimC)],['Neon 3tr',3e6,()=>neonC=next(NEO,neonC)]].map(([l,c,f],i)=>{const b=btn(185+i*34,()=>{if(pay(c)){f();mod();save()}});b.textContent=l;return b});
const act=btn(185,()=>{if(!shop)return;
 if(shop.i==='com'&&pay(3e4)){hp=100;say('Ăn no, hồi đầy máu')}
 if(shop.i==='giap'&&pay(5e5)){armor=100;say('Đã mặc giáp')}
 if(shop.i==='du'){me.y=45;me.vy=0;me.ground=false;say('Nhảy!')}save()});
/* ===== Radio: file am/<tên>.mp3 ===== */
const SONG={passo:'assets/media_07.mp3',aura:'assets/media_08.mp3',viral:'assets/media_09.mp3'};
const FM=[['Tắt'],['Nhạc trẻ','nhactre'],['Cải lương','cailuong'],['Bolero','bolero'],['Aura Phonk',SONG.aura]],radio=new Audio();radio.loop=true;let station=0;
radio.onerror=()=>say('Thiếu file cho đài này trong am/');
const MUS=[{n:'Aura Phonk',s:SONG.aura},{n:'MONTAGEM TOMADA',s:SONG.viral},{n:'PASSO BEM SOLTO (slowed)',s:SONG.passo}],mus=new Audio();let mIdx=0;
mus.onplay=mus.onpause=()=>mLabel();mus.onended=()=>mSet(mIdx+1,true);
function mLabel(){const b=$('mplay');if(b)b.textContent=(mus.paused?'▶ ':'⏸ ')+MUS[mIdx].n}
function mSet(i,play){mIdx=(i+MUS.length)%MUS.length;mus.src=MUS[mIdx].s;radio.pause();if(play)mus.play().catch(()=>{});mLabel()}
function mView(on){for(const c of $('phone').children)if(c.id!=='mlist')c.style.display=on?'none':'';$('mlist').hidden=!on}
function mToggle(){if(!mus.src)return mSet(mIdx,true);if(mus.paused){radio.pause();mus.play().catch(()=>{})}else mus.pause()}
const rBtn=btn(290,()=>{station=(station+1)%FM.length;radio.pause();if(station){radio.src=FM[station][1].startsWith('data:')?FM[station][1]:'am/'+FM[station][1]+'.mp3';radio.play().catch(()=>{})}});
/* ===== Lưu game ===== */
const KEY_S='xomlo-save',own={};let paused=false,mute=false,fixQ=false;
let weaponCollection=[]; // Vật phẩm sưu tầm mô phỏng, chỉ hiển thị trong kho.
let carriedCollection=[]; // Vật phẩm trang trí đang lấy ra khỏi túi đồ.
// Vị trí mặc định trong hai ô gara bên trong biệt thự; vẫn có thể lái xe ra ngoài.
Object.assign(car,{x:-4.8,y:0,z:134,h:PI,s:0});
Object.assign(bike,{x:4.8,y:0,z:134,h:PI,s:0});
function save(){try{localStorage.setItem(KEY_S,JSON.stringify({sv:2,gf,dn:dayN,dd:npcs.map((n,i)=>n.dead!==undefined?[i,n.dead,n.x,n.z]:0).filter(Boolean),hero,h:heroes.map(h=>[h.m,h.p.x,h.p.z,h.bi||0]),wanted,jail,own,prog,armor,paintC,rimC,neonC,veh:[car.x,car.z,car.h,bike.x,bike.z,bike.h],weaponCollection,carriedCollection}))}catch(e){}}
try{const d=JSON.parse(localStorage.getItem(KEY_S));if(d){if(Array.isArray(d.veh)&&d.veh.length>=6){Object.assign(car,{x:d.veh[0],z:d.veh[1],h:d.veh[2]});Object.assign(bike,{x:d.veh[3],z:d.veh[4],h:d.veh[5]})}dayN=d.dn||0;(d.dd||[]).forEach(([i,day,x,z])=>{const n=npcs[i];if(n)Object.assign(n,{st:3,dead:day,hp:0,tm:0,x,z})});wanted=d.wanted||0;Object.assign(own,d.own);weaponCollection=Array.isArray(d.weaponCollection)?d.weaponCollection:[];carriedCollection=Array.isArray(d.carriedCollection)?d.carriedCollection:[];d.h.forEach(([m,x,z,bi=0],i)=>Object.assign(heroes[i],{m,bi}).p&&Object.assign(heroes[i].p,{x,z}));d.gf&&d.gf.forEach((v,i)=>Object.assign(gf[i],v));d.sv===2&&d.prog.forEach((v,i)=>prog[i]=v);({armor,paintC,rimC,neonC}=d);hero=d.hero;me=heroes[hero].p;dress();if(me.x>143&&me.x<151&&me.z>61.5&&me.z<69){wanted=0;if(d.jail>0){jail=d.jail;jailDoor[2]=1.1}else jailDoor[2]=0}}}catch(e){}
addEventListener('pagehide',save);let saveT=5;
// Quầy mua vật phẩm sưu tầm mô phỏng và kho lưu trữ trong game.
const armoryItems=[
 {id:'replica-a',name:'Mô hình vũ khí A',price:250000,icon:'▰'},
 {id:'replica-b',name:'Mô hình vũ khí B',price:450000,icon:'◆'},
 {id:'replica-c',name:'Mô hình vũ khí C',price:650000,icon:'⬟'}
];
const armoryBtn=document.createElement('button');armoryBtn.textContent=' Cửa hàng vũ khí';armoryBtn.style.cssText='position:fixed;z-index:80;right:14px;bottom:276px;display:none;padding:11px 14px;border:2px solid #e7c36b;border-radius:12px;background:#172638;color:#fff;font:700 14px system-ui;box-shadow:0 3px 12px #0008';document.body.appendChild(armoryBtn);
const armoryPanel=document.createElement('div');armoryPanel.style.cssText='position:fixed;z-index:120;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,430px);max-height:78vh;overflow:auto;display:none;padding:16px;border:2px solid #d5b66a;border-radius:16px;background:#17212c;color:#fff;box-shadow:0 12px 40px #000b;font:14px system-ui';document.body.appendChild(armoryPanel);
function renderArmory(){
 const cash=heroes[hero].m;
 armoryPanel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:19px">CỬA HÀNG VŨ KHÍ</b><button id="armClose" style="padding:7px 11px">Đóng </button></div><p style="color:#d8c99d">Nhân viên tư vấn: “Chào anh! Đây là các mô hình sưu tầm trưng bày.”</p><p>Số dư: <b>'+cash.toLocaleString('vi-VN')+'đ</b></p><div id="armItems"></div><hr style="border-color:#53606b"><b> KHO SƯU TẦM CỦA BẠN</b><div id="armInventory" style="margin-top:8px"></div><small style="display:block;color:#bdc7d0;margin-top:10px">Các vật phẩm này chỉ là mô hình trang trí, không thể trang bị hoặc sử dụng.</small>';
 armoryPanel.querySelector('#armClose').onclick=()=>armoryPanel.style.display='none';
 const list=armoryPanel.querySelector('#armItems');
 armoryItems.forEach(it=>{const owned=weaponCollection.filter(x=>x===it.id).length;const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px;margin:7px 0;background:#293746;border-radius:10px';const info=document.createElement('div');info.innerHTML='<b>'+it.icon+' '+it.name+'</b><div style="color:#e3cb83">'+it.price.toLocaleString('vi-VN')+'đ · Đã mua: '+owned+'</div>';const b=document.createElement('button');b.textContent='Mua';b.style.cssText='padding:8px 12px;border-radius:8px';b.onclick=()=>{if(heroes[hero].m<it.price){say('Không đủ tiền trong game!');return}heroes[hero].m-=it.price;weaponCollection.push(it.id);save();say('Đã thêm '+it.name+' vào kho sưu tầm!');renderArmory()};row.append(info,b);list.append(row)});
 const inv=armoryPanel.querySelector('#armInventory');if(!weaponCollection.length)inv.textContent='Kho hiện chưa có vật phẩm.';else inv.innerHTML=weaponCollection.map(id=>{const it=armoryItems.find(x=>x.id===id);return it?'<div style="padding:5px 0">'+it.icon+' '+it.name+'</div>':''}).join('');
}
armoryBtn.onclick=()=>{renderArmory();armoryPanel.style.display='block'};
// Túi đồ cá nhân: cho phép lấy/cất các vật phẩm sưu tầm dạng mô hình trang trí.
const bagBtn=document.createElement('button');bagBtn.textContent=' Kho đồ';bagBtn.style.cssText='position:fixed;z-index:85;right:14px;bottom:222px;padding:11px 14px;border:2px solid #79c9b0;border-radius:12px;background:#173b35;color:#fff;font:700 14px system-ui;box-shadow:0 3px 12px #0008';document.body.appendChild(bagBtn);
const bagPanel=document.createElement('div');bagPanel.style.cssText='position:fixed;z-index:125;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,430px);max-height:78vh;overflow:auto;display:none;padding:16px;border:2px solid #79c9b0;border-radius:16px;background:#17212c;color:#fff;box-shadow:0 12px 40px #000b;font:14px system-ui';document.body.appendChild(bagPanel);
function renderBag(){
 bagPanel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:19px"> KHO ĐỒ TRONG NGƯỜI</b><button id="bagClose" style="padding:7px 11px">Đóng </button></div><p style="color:#c9d8d5">Vật phẩm đã mua có thể lấy ra để trưng bày hoặc cất lại. Đây là mô hình sưu tầm, không thể sử dụng làm vũ khí.</p><b>Trong túi</b><div id="bagOwned" style="margin:8px 0 14px"></div><hr style="border-color:#53606b"><b>Đang lấy ra / trưng bày</b><div id="bagOut" style="margin-top:8px"></div>';
 bagPanel.querySelector('#bagClose').onclick=()=>bagPanel.style.display='none';
 const owned=bagPanel.querySelector('#bagOwned');
 const counts={};weaponCollection.forEach(id=>counts[id]=(counts[id]||0)+1);
 if(!weaponCollection.length)owned.textContent='Túi đồ hiện đang trống. Hãy ghé cửa hàng để mua vật phẩm sưu tầm.';
 else armoryItems.forEach(it=>{const total=counts[it.id]||0;const out=carriedCollection.filter(id=>id===it.id).length;const available=total-out;if(!total)return;const row=document.createElement('div');row.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px;margin:7px 0;background:#293746;border-radius:10px';const label=document.createElement('div');label.innerHTML='<b>'+it.icon+' '+it.name+'</b><div style="color:#cbd6dc">Có: '+total+' · Đang lấy ra: '+out+'</div>';const b=document.createElement('button');b.textContent=available>0?'Lấy ra':'Đã lấy hết';b.disabled=available<=0;b.style.cssText='padding:8px 12px;border-radius:8px';b.onclick=()=>{carriedCollection.push(it.id);save();renderBag()};row.append(label,b);owned.append(row)});
 const out=bagPanel.querySelector('#bagOut');if(!carriedCollection.length)out.textContent='Chưa có vật phẩm nào được lấy ra.';else carriedCollection.forEach((id,index)=>{const it=armoryItems.find(x=>x.id===id);if(!it)return;const row=document.createElement('div');row.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px;margin:6px 0;background:#293746;border-radius:9px';const label=document.createElement('span');label.textContent=it.icon+' '+it.name;const b=document.createElement('button');b.textContent='Cất vào túi';b.style.cssText='padding:7px 10px;border-radius:8px';b.onclick=()=>{carriedCollection.splice(index,1);save();renderBag()};row.append(label,b);out.append(row)});
}
bagBtn.onclick=()=>{renderBag();bagPanel.style.display='block'};

/* ===== Vật cản vỡ được ===== */
const props=new T.InstancedMesh(G.cyl,new T.MeshStandardMaterial(),48);props.frustumCulled=false;props.castShadow=true;scene.add(props);
const pr3=Array.from({length:48},(_,i)=>{const x=i<24?46+i*2.7:-126+(i-24)*2.8,z=i%2?60:69;props.setColorAt(i,new T.Color([0xd03030,0x2060c0,0xa0603a][i%3]));return{x,z,x0:x,z0:z,y:.3,vx:0,vy:0,vz:0,a:0,dead:0,set:0}});
const po=new T.Object3D();
function propStep(o,dt){
 pr3.forEach((q,i)=>{
  if(!q.dead&&ride&&abs(o.s)>3&&hypot(o.x-q.x,o.z-q.z)<1.8){q.vx=sin(o.h)*o.s*.8+random()*4-2;q.vz=cos(o.h)*o.s*.8+random()*4-2;q.vy=4+random()*4;q.dead=15;q.set=0;noise(.2,.12)}
  if(q.dead){q.x+=q.vx*dt;q.z+=q.vz*dt;q.y+=q.vy*dt;q.vy-=20*dt;if(q.y<.2){q.y=.2;q.vy*=-.3;q.vx*=.85;q.vz*=.85}q.a+=hypot(q.vx,q.vz)*dt;if((q.dead-=dt)<=0)Object.assign(q,{dead:0,x:q.x0,z:q.z0,y:.3,a:0,set:0})}
  else if(q.set)return;
  q.set=1;po.position.set(q.x,q.y,q.z);po.rotation.set(q.a,0,q.a*.7);po.scale.set(.5,.6,.5);po.updateMatrix();props.setMatrixAt(i,po.matrix);props.instanceMatrix.needsUpdate=true});
}
/* ===== Cướp giật ===== */
let thief=null,thT=60;
const mark=new T.Mesh(G.cone,new T.MeshBasicMaterial({color:0xff2020}));mark.rotation.x=PI;mark.visible=false;scene.add(mark);
function thiefStep(o,dt){
 if(!thief){if((thT-=dt)>0||wanted||job||cs)return;thT=10;const n=npcs.find(n=>!n.st&&hypot(n.x-o.x,n.z-o.z)>6&&hypot(n.x-o.x,n.z-o.z)<30);if(!n)return;thief=n;Object.assign(n,{st:1,tm:25,call:false,a:Math.atan2(n.x-o.x,n.z-o.z)});say('Cướp! Cướp! Bắt nó lại!');return}
 const n=thief,d=hypot(n.x-o.x,n.z-o.z);mark.visible=true;mark.position.set(n.x,3.3,n.z);mark.scale.set(.6,.8,.6);
 const got=n.st===3||d<2;if(got){const k=3e5;heroes[hero].m+=k;helped();say('Bắt được cướp, thưởng '+k.toLocaleString('vi-VN')+'đ');if(n.st===1)n.st=0;save()}
 if(got||n.st!==1||d>90){thief=null;mark.visible=false;thT=90+random()*60}
}
/* ===== Dù ===== */
const chute=group(scene);part(chute,'cone',0xe84830,0,4.2,0,4,1.2,4);for(const x of[-1.2,1.2])part(chute,'box',0xdddddd,x/2,2.8,0,.03,2,.03,0,0,-x*.4);chute.visible=false;
function extras(o,dt){
 chute.visible=!ride&&!me.ground&&!me.wet&&(me.vy<-9||chute.visible);if(chute.visible){me.vy=max(me.vy,-5);chute.position.set(me.x,me.y,me.z)}
 shop=ride?null:SHOPS.find(q=>q.i!==''&&hypot(q.x-me.x,q.z-me.z)<6)||null;
 act.style.display=shop?'':'none';if(shop)act.textContent=({com:'Ăn 30.000đ',giap:'Mua giáp 500.000đ',du:'Nhảy dù'})[shop.i];
 const nearDealer=!ride&&!fly&&hypot(o.x-205,o.z-82)<12;
 dealerB.style.display=nearDealer?'':'none';
 const nearElectronics=!ride&&!fly&&hypot(o.x-260,o.z-120)<14;
 emB.style.display=nearElectronics?'':'none';
 const atG=(ride===car||ride===bike)&&!wanted&&hypot(o.x-26,o.z-42)<10;gar.forEach(b=>b.style.display=atG?'':'none');
 rBtn.id='radioBtn';rBtn.style.display=ride?'':'none';{const x=''+FM[station][0];if(rBtn._x!==x)rBtn.textContent=rBtn._x=x}radio.volume=.6;if(!ride&&!radio.paused)radio.pause();else if(ride&&station&&radio.paused&&!radio.error&&mus.paused)radio.play().catch(()=>{});
 if(neonC!==null&&(ride===bike||ride===car)){neon=true;neonM.color.setHex(neonC);neonL.color.setHex(neonC)}
 for(const n of npcs)if(n.st===3&&n.kv>.3){const x=n.x+sin(n.ka)*n.kv*dt,z=n.z+cos(n.ka)*n.kv*dt;if(!blocked(n,x,z)){n.x=x;n.z=z}n.kv*=Math.pow(.1,dt)}
 propStep(o,dt);thiefStep(o,dt);if((saveT-=dt)<=0){saveT=5;window.requestIdleCallback?requestIdleCallback(save,{timeout:2000}):save()}
}
const inLight=new T.PointLight(0xffe6c0,0,11,1.5);scene.add(inLight);
let fp=false;
function indoorView(o,inside){
 const on=inside&&!ride&&!fly&&!cs;
 if(on!==fp){fp=on;cam.near=on?.08:.5;cam.updateProjectionMatrix()}
 inLight.intensity=on?.9:0;
 if(!on)return;
 man.visible=false;
 inLight.position.set(o.x,o.y+2.7,o.z);
 cam.position.set(o.x,o.y+2.05,o.z);
 cam.lookAt(o.x+sin(yaw)*cos(pitch),o.y+2.05-sin(pitch),o.z+cos(yaw)*cos(pitch));
}
