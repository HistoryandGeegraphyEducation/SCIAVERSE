(() => {
'use strict';
const $ = id => document.getElementById(id);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAGMA = {
 basaltic: {name:'Bazơ (basalt)', silica:'45–53%', viscosity:'Thấp', reach:9, w:.55, description:'Magma bazan thường có độ nhớt thấp, khí dễ thoát hơn và thường tạo dòng dung nham.'},
 andesitic: {name:'Trung tính (andesite)', silica:'54–62%', viscosity:'Trung bình', reach:6.8, w:.8, description:'Magma andesit có thành phần và độ nhớt trung gian. Kiểu phun thay đổi đáng kể theo lượng khí, nhiệt độ, tinh thể và điều kiện giảm áp.'},
 rhyolitic: {name:'Axit (rhyolite)', silica:'Khoảng 69% trở lên', viscosity:'Cao', reach:4.6, w:1.1, description:'Magma rhyolit thường có độ nhớt cao; khí khó thoát hơn và có thể tích tụ áp suất, làm tăng xu hướng phun nổ.'}
};
const GAS = {low:'thấp', medium:'trung bình', high:'cao'}, GK = {low:.6, medium:1, high:1.4};
const NOTE = {
 quiet:'Yên tĩnh (minh họa): không có vật liệu phun ra bề mặt. Cấu trúc bên trong vẫn được vẽ để quan sát.',
 effusive:'Phun tràn (minh họa): magma dâng trong ống dẫn, ra miệng núi lửa thành dung nham và chảy xuống sườn. Magma ở dưới mặt đất, dung nham là phần đã ra bề mặt.',
 explosive:'Phun nổ (minh họa): khí giãn nở và magma vỡ thành vật liệu vụn. Tro và khí tạo cột bay lên rồi lan ra; mảnh lớn bay theo quỹ đạo cong.'
};
const VIEWS = {front:[0,10,25], back:[0,10,-25], left:[-25,10,0], right:[25,10,0], top:[.1,35,.1], bottom:[.1,-25,.1], side:[25,10,0], tilt:[18,16,20]};
const RB = 9.85, RC = 1.62, HT = 7.15, R0 = .35;

const ERUPTIONS={hawaiian:{state:'effusive',text:'Dung nham bazan loãng trào tương đối liên tục, có thể tạo vòi phun và dòng chảy dài.'},strombolian:{state:'explosive',text:'Các đợt nổ ngắt quãng phóng bom núi lửa và lapilli theo quỹ đạo đạn đạo.'},vulcanian:{state:'explosive',text:'Các vụ nổ ngắn, mạnh, tạo cột tro đặc và vật liệu vụn.'},plinian:{state:'explosive',text:'Cột phun duy trì cao, giàu khí và tro; có thể sụp đổ tạo dòng mật độ pyroclastic.'},pelean:{state:'explosive',text:'Mái vòm dung nham nhớt phát triển rồi sụp đổ, tạo dòng khối và tro nóng.'},icelandic:{state:'effusive',text:'Dung nham phun dọc khe nứt kéo dài, tạo vòi phun tuyến tính và các lớp phủ rộng.'},surtseyan:{state:'explosive',text:'Magma tương tác với nước nông, tạo cột phun ẩm và tro ướt.'},phreatic:{state:'explosive',text:'Nổ hơi nước do nước tiếp xúc đá nóng; chủ yếu phóng đá cũ, không nhất thiết có magma mới.'},phreatomagmatic:{state:'explosive',text:'Magma tiếp xúc trực tiếp với nước, bị phân mảnh mạnh thành vật liệu hạt mịn.'},pillow:{state:'effusive',text:'Dung nham phun dưới nước nguội nhanh, tạo các khối dạng gối có vỏ đông đặc.'}};
const MORPHOLOGIES=['strato','shield','cinder','dome','fissure','caldera','maar','submarine'];
const COMPATIBLE={strato:['hawaiian','strombolian','vulcanian','plinian','pelean','phreatic','phreatomagmatic'],shield:['hawaiian','strombolian','phreatic'],cinder:['strombolian','vulcanian'],dome:['pelean','vulcanian'],fissure:['hawaiian','icelandic','phreatomagmatic'],caldera:['hawaiian','vulcanian','plinian'],maar:['phreatic','phreatomagmatic','surtseyan'],submarine:['pillow','surtseyan','phreatomagmatic']};
const AUTO_SEQUENCE=[['strato','strombolian'],['strato','plinian'],['shield','hawaiian'],['cinder','strombolian'],['dome','pelean'],['fissure','icelandic'],['caldera','vulcanian'],['maar','phreatomagmatic'],['submarine','pillow'],['submarine','surtseyan']];

const top = r => r < RC ? 6.0 + (HT - 6.0) * Math.pow(Math.max(0,r/RC),.72) : HT * Math.pow(Math.max(0,1-(r-RC)/(RB-RC)),1.32);
let magma = 'basaltic', gas = 'low', state = ERUPTIONS.hawaiian.state, morphology = 'strato', eruptionStyle = 'hawaiian', sec = false, ready = false, needs = true, raf = 0, tween = null, autoMode = false, autoClock = 0, autoIndex = 0;
const show = {ground:1, cone:1, conduit:1, mush:1, lava:1, ash:1};
let T, renderer, scene, camera, controls, stage, model, G = {}, lava, mats, dots, ash, bombs, lp = 0, last = 0;
let initPhase = 'chờ thư viện', firstFrameRendered = false, diagnosticTimer = 0;
let animationPlaying = true, animationSpeed = 1;

function setGroup(id, attr, value) {
 document.querySelectorAll('#' + id + ' button').forEach(b => {
  const on = b.dataset[attr] === value;
  b.classList.toggle('is-selected', on);
  b.setAttribute('aria-pressed', String(on));
 });
}
function updateText() {
 const m = MAGMA[magma];
 $('silicaValue').textContent = m.silica;
 $('viscosityValue').textContent = m.viscosity;
 let t, e;
 if (magma === 'basaltic' && gas === 'low') { t = 'Xu hướng thường gặp: phun tràn'; e = m.description + ' Khí hòa tan đang ở mức thấp trong lựa chọn minh họa.'; }
 else if (gas === 'high' && magma !== 'basaltic') { t = 'Xu hướng phun nổ tăng'; e = m.description + ' Khi khí hòa tan cao, khả năng khí bị giữ lại và giải phóng đột ngột tăng lên; đây không phải dự báo một vụ phun trào cụ thể.'; }
 else { t = 'Chưa thể phân loại chỉ từ hai biến'; e = m.description + ' Mức khí được chọn là ' + GAS[gas] + '. Cần thêm dữ liệu về nhiệt độ, tinh thể, hàm lượng nước, tốc độ giảm áp và tương tác với nước bên ngoài.'; }
 $('eruptionTendency').textContent = t;
 $('eruptionExplanation').textContent = e;
 $('stateNote').textContent = state==='quiet' ? NOTE.quiet : NOTE[state] + ' ' + ERUPTIONS[eruptionStyle].text;
}
function fail(phase, error) {
 if (diagnosticTimer) clearTimeout(diagnosticTimer);
 const m = $('stageMsg');
 if (!m) return;
 const detail = error && error.message ? ': ' + error.message : '';
 m.textContent = 'Lỗi mô hình 3D tại bước ' + phase + detail;
 m.hidden = false;
}

function solid(pts, mat, order) {
 const v = pts.map(p => new T.Vector2(p[0], p[1])); v.push(v[0].clone());
 const a0 = sec ? Math.PI / 2 : 0, len = sec ? Math.PI : Math.PI * 2, g = new T.Group();
 g.add(new T.Mesh(new T.LatheGeometry(v, 56, a0, len), mat));
 if (sec) {
  const geo = new T.ShapeGeometry(new T.Shape(v));
  [a0, a0 + len].forEach(a => { const m = new T.Mesh(geo, mat); m.rotation.y = a - Math.PI / 2; g.add(m); });
 }
 g.renderOrder = order || 0;
 return g;
}
function mkMats() {
 const s = c => new T.MeshLambertMaterial({color:c, side:T.DoubleSide});
 const o = (c, f) => { const m = s(c); m.polygonOffset = true; m.polygonOffsetFactor = f; m.polygonOffsetUnits = f; return m; };
 mats = {rockA:s(0x7a6a58), rockB:s(0x5f5a56), ash:s(0xb9b2a6), lavaR:s(0x5b4b44), mush:o(0xb0482c, -2), conduit:o(0x6b3b2c, -4)};
}

function buildMorphology(){
 if(!model||!T)return;
 for(const key of ['morph','water','waterJet','morphFlows'])if(G[key]){const old=G[key];model.remove(old);old.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});}
 G.morph=new T.Group();G.water=new T.Group();G.waterJet=new T.Group();G.morphFlows=new T.Group();
 const rock=new T.MeshStandardMaterial({color:0x76695b,roughness:.96,flatShading:true}),dark=new T.MeshStandardMaterial({color:0x403b36,roughness:1}),hot=new T.MeshStandardMaterial({color:0xd95725,emissive:0x5a1605});
 const lathe=p=>{const m=new T.Mesh(new T.LatheGeometry(p.map(v=>new T.Vector2(v[0],v[1])),112),rock);G.morph.add(m);};
 if(morphology!=='submarine'){const base=new T.Mesh(new T.CircleGeometry(13,128),new T.MeshStandardMaterial({color:0x343b3b,roughness:1}));base.rotation.x=-Math.PI/2;base.position.y=-.22;G.morph.add(base);}
 const ring=(r,t,y)=>{const m=new T.Mesh(new T.TorusGeometry(r,t,10,128),dark);m.rotation.x=Math.PI/2;m.position.y=y;G.morph.add(m);};
 const ball=(x,y,z,sx,sy,sz,mat=rock)=>{const m=new T.Mesh(new T.SphereGeometry(1,24,16),mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);G.morph.add(m);};
 G.cone.visible=morphology==='strato';G.ground.visible=morphology!=='submarine';
 if(morphology==='shield'){lathe([[0,0],[10.8,0],[10.2,.18],[9.1,.48],[7.5,.92],[5.5,1.42],[3.3,1.85],[1.5,2.08],[0,2.15]]);ring(1.1,.12,2.13);for(let k=0;k<5;k++){const a=k*Math.PI*2/5,pts=[];for(let q=0;q<=32;q++){const r=1.05+q/32*9.4;pts.push(new T.Vector3(Math.cos(a)*r,2.15*Math.pow(Math.max(0,1-r/10.8),.72)+.08,Math.sin(a)*r));}const curve=new T.CatmullRomCurve3(pts);G.morphFlows.add(new T.Mesh(new T.TubeGeometry(curve,80,.12,8,false),hot));}}
 if(morphology==='cinder'){lathe([[0,0],[4.8,0],[4.35,.45],[3.55,1.3],[2.65,2.45],[1.85,3.55],[1.25,4.25],[.8,4.3],[.65,3.8],[.35,3.35],[0,3.3]]);ring(1.12,.16,4.18);}
 if(morphology==='dome'){ball(0,1.35,0,3.15,2.35,3);for(let i=0;i<9;i++){const a=i/9*Math.PI*2;ball(Math.cos(a)*2.15,1,Math.sin(a)*2.15,.5,.75,.42,dark);}for(let k=0;k<3;k++){const a=k*2.1,pts=[];for(let q=0;q<=24;q++){const t=q/24,r=1.4+t*5.6;pts.push(new T.Vector3(Math.cos(a)*r,2.9*(1-t)+.08,Math.sin(a)*r));}G.morphFlows.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),64,.24,8,false),new T.MeshStandardMaterial({color:0x514f50,roughness:1})));}}
 if(morphology==='fissure'){ball(0,.48,0,8.8,.72,3.2);for(const x of [-2.5,2.5]){const flow=new T.Mesh(new T.BoxGeometry(5,.06,.52),hot);flow.position.set(x,1.18,0);G.morphFlows.add(flow);}const c=new T.Mesh(new T.BoxGeometry(13,.16,.32),dark);c.position.y=1.13;G.morph.add(c);const g=new T.Mesh(new T.BoxGeometry(12,.07,.18),hot);g.position.y=1.23;G.morph.add(g);for(let i=0;i<11;i++){const f=new T.Mesh(new T.ConeGeometry(.16,.7+(i%3)*.25,12),hot);f.position.set(-5+i,1.55,0);G.morph.add(f);}}
 if(morphology==='caldera'){lathe([[0,.15],[3.2,.15],[4.2,.35],[5,1],[5.8,2.25],[6.5,3.05],[7.1,3.25],[7.8,2.6],[8.4,1],[8.8,0],[0,0]]);ring(7.2,.2,3.18);}
 if(morphology==='maar'){lathe([[0,-.25],[2.5,-.25],[3.6,-.05],[4.5,.35],[5,.95],[5.5,1.15],[6,.85],[6.5,.2],[7,0],[0,0]]);ring(5.5,.16,1);}
 if(morphology==='submarine'){
  G.ground.visible=false;G.cone.visible=false;
  const floor=new T.Mesh(new T.CircleGeometry(14,128),new T.MeshStandardMaterial({color:0x263b43}));floor.rotation.x=-Math.PI/2;floor.position.y=-5;G.morph.add(floor);
  lathe([[0,-5],[8,-5],[7.4,-4.2],[6.5,-3.2],[5.2,-2],[3.6,-.7],[2,.35],[.7,.8],[0,.8]]);
  const water=new T.Mesh(new T.CircleGeometry(14,128),new T.MeshStandardMaterial({color:0x0875a5,transparent:true,opacity:.23,side:T.DoubleSide}));water.rotation.x=-Math.PI/2;water.position.y=3.5;G.water.add(water);
  const pillows=new T.MeshStandardMaterial({color:0x343f43,roughness:.85,flatShading:true});
  for(let i=0;i<105;i++){const a=i*2.399,r=.5+(i%17)*.29,y=-.2+Math.sin(i*1.7)*.48;ball(Math.cos(a)*r,y,Math.sin(a)*r,.28+(i%4)*.08,.22+(i%3)*.07,.35+(i%5)*.05,pillows);}
  for(let k=0;k<3;k++){const c=new T.Mesh(new T.CylinderGeometry(.12,.2,1.3+k*.3,12),dark);c.position.set(2.7+k*.5,-2.4,1.1);G.morph.add(c);}
 const jet=new T.Mesh(new T.CylinderGeometry(.18,.65,5.2,24,1,true),new T.MeshStandardMaterial({color:0xc5d0d0,transparent:true,opacity:.32,side:T.DoubleSide}));jet.position.y=2.5;G.waterJet.add(jet);
 for(let i=0;i<18;i++){const puff=new T.Mesh(new T.IcosahedronGeometry(.45+(i%4)*.14,1),new T.MeshStandardMaterial({color:0xbfc8c8,transparent:true,opacity:.36,roughness:1}));const a=i*2.4,r=.35+(i%5)*.18;puff.position.set(Math.cos(a)*r,4.7+(i%6)*.38,Math.sin(a)*r);G.waterJet.add(puff);}
  G.mush.position.y=-3.2;G.conduit.position.y=-3;
 }
 model.add(G.morph);model.add(G.water);model.add(G.waterJet);model.add(G.morphFlows);G.water.visible=morphology==='submarine';G.waterJet.visible=false;G.morph.visible=true;
 if(morphology!=='submarine'){G.mush.position.y=0;G.conduit.position.y=0;}
 G.ground.visible=morphology==='strato';G.cone.visible=morphology==='strato';G.mush.visible=sec&&morphology==='strato';G.conduit.visible=sec&&morphology==='strato';
 updateEruptionAvailability();
 applyVis();
}
function setMorphology(v){if(!MORPHOLOGIES.includes(v))return;morphology=v;$('morphologySelect').value=v;if(ready)buildMorphology();if(!COMPATIBLE[v].includes(eruptionStyle))setEruption(COMPATIBLE[v][0]);updateEruptionAvailability();updateText();}
function updateEruptionAvailability(){const select=$('eruptionSelect');Array.from(select.options).forEach(o=>{o.disabled=!COMPATIBLE[morphology].includes(o.value);});select.value=eruptionStyle;}
function setEruption(v){if(!ERUPTIONS[v]||!COMPATIBLE[morphology].includes(v))return;eruptionStyle=v;state=ERUPTIONS[v].state;$('eruptionSelect').value=v;updateText();if(ready){prestep();applyVis();}}

function build() {
 if (model) { scene.remove(model); model.traverse(o => { if (o.geometry) o.geometry.dispose(); if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();} }); }
 model = new T.Group(); G = {};
 const rand = (() => { let s = 481516; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })();
 const noise = (a,b) => Math.sin(a*2.17 + Math.cos(b*3.11))*0.48 + Math.sin(a*5.3-b*1.7)*0.22 + Math.cos(a*8.1+b*4.2)*0.12 + Math.sin(a*13.7+b*2.8)*.075;
 const radial = (a,r) => {
  const n = noise(a,r) + .62*Math.sin(a*3+1.1) + .34*Math.cos(a*7-2.2) + .18*Math.sin(a*15+r*.7);
  const rim = 7.15 + .48*n + .25*Math.sin(a*5) + .16*Math.sin(a*11) + .09*Math.sin(a*19);
  if (r < 1.62) { const q=Math.max(0,Math.min(1,r/1.62)); const smooth=q*q*(3-2*q); return 4.95+(rim-4.95)*smooth+.13*n; }
  const t = Math.max(0,Math.min(1,(r-1.62)/(9.85-1.62)));
  const shoulder = 1 + .075*Math.sin(a*9+1.4)*Math.sin(Math.PI*t) + .035*Math.sin(a*17)*Math.sin(Math.PI*t);
  const flank = rim*Math.pow(1-t,1.18)*shoulder + .34*n*Math.sin(Math.PI*t);
  const ridge = .22*Math.sin(a*6.2+r*.48)*Math.sin(Math.PI*t);
  return Math.max(0,flank+ridge);
 };
 const makeSurface = (rMax, segments, rings, heightFn, material, yOffset=0) => {
  const p=[], uv=[], colors=[], idx=[], angleStart=sec?Math.PI/2:0, angleLength=sec?Math.PI:Math.PI*2;
  const isCone=rMax<10, lowColor=new T.Color(isCone?0x65704a:0x68704c), midColor=new T.Color(isCone?0x74614e:0x5b6045), highColor=new T.Color(isCone?0x918477:0x66604b), color=new T.Color();
  for(let j=0;j<=rings;j++){const r=rMax*j/rings;for(let i=0;i<=segments;i++){const a=angleStart+i/segments*angleLength,y=heightFn(a,r)+yOffset;p.push(Math.cos(a)*r,y,Math.sin(a)*r);uv.push(i/segments,j/rings);
   const h=isCone?Math.max(0,Math.min(1,(y-1.2)/5.8)):Math.max(0,Math.min(1,r/10.8));
   if(isCone){color.copy(lowColor).lerp(midColor,Math.max(0,Math.min(1,h*1.5)));if(h>.48)color.lerp(highColor,(h-.48)*.72);const variation=.91+.09*Math.sin(a*17+r*2.4);color.multiplyScalar(variation);}
   else {color.copy(lowColor).lerp(midColor,h*.72);color.multiplyScalar(.94+.06*Math.sin(a*8+r*1.6));}
   colors.push(color.r,color.g,color.b);
  }}
  for(let j=0;j<rings;j++)for(let i=0;i<segments;i++){const a=j*(segments+1)+i,b=a+segments+1;idx.push(a,a+1,b,b,a+1,b+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();material.vertexColors=true;material.color.set(0xffffff);return new T.Mesh(g,material);
 };
 const mat=(color,rough=.94)=>new T.MeshStandardMaterial({color,roughness:rough,metalness:.02,flatShading:true});
 const rockMats=[mat(0x574b43),mat(0x766457),mat(0x8b7764),mat(0x4d4540),mat(0x9a8873)];
 const groundMats=[mat(0x4b5140),mat(0x66614e),mat(0x3d4438)];
 G.ground=new T.Group();G.cone=new T.Group();
 if(morphology==='strato'){
 // Deep-water disk and irregular shoreline around the volcanic island.
 const ocean=new T.Mesh(new T.CircleGeometry(14.2,160),new T.MeshStandardMaterial({color:0x063c61,roughness:.28,metalness:.24,transparent:true,opacity:.92}));
 ocean.rotation.x=-Math.PI/2;ocean.position.y=-1.92;G.ground.add(ocean);
 const waterRim=new T.Mesh(new T.TorusGeometry(12.1,.075,8,180),new T.MeshBasicMaterial({color:0x31b8e8,transparent:true,opacity:.72}));
 waterRim.rotation.x=Math.PI/2;waterRim.position.y=-1.78;G.ground.add(waterRim);
 const baseGeo=new T.CylinderGeometry(10.45,10.9,1.8,128,5);const base=new T.Mesh(baseGeo,mat(0x514638));base.position.y=-.9;base.scale.set(1,.92,.88);G.ground.add(base);
 // Broken, layered cliff face with a varying shoreline profile.
 const cliffPos=[],cliffIdx=[],cliffCols=[];
 const cliffSeg=192,cliffRows=8;
 for(let j=0;j<=cliffRows;j++){
  const v=j/cliffRows;
  for(let i=0;i<=cliffSeg;i++){
   const a=i/cliffSeg*Math.PI*2;
   const n=noise(a*1.2,j*.7);
   const radius=10.2+v*.55+.2*Math.sin(a*7)+.12*Math.sin(a*17+j);
   const y=-1.82+v*1.65+.18*Math.sin(a*9+j*.8)*(1-v);
   cliffPos.push(Math.cos(a)*radius,y,Math.sin(a)*radius);
   const shade=.27+.18*Math.sin(a*11+j*1.8)+.08*n;
   cliffCols.push(Math.max(.12,shade),Math.max(.1,shade*.88),Math.max(.08,shade*.72));
  }
 }
 for(let j=0;j<cliffRows;j++)for(let i=0;i<cliffSeg;i++){const a=j*(cliffSeg+1)+i,b=a+cliffSeg+1;cliffIdx.push(a,b,a+1,b,b+1,a+1);}
 const cliffGeo=new T.BufferGeometry();cliffGeo.setAttribute('position',new T.Float32BufferAttribute(cliffPos,3));cliffGeo.setAttribute('color',new T.Float32BufferAttribute(cliffCols,3));cliffGeo.setIndex(cliffIdx);cliffGeo.computeVertexNormals();
 const cliff=new T.Mesh(cliffGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true,side:T.DoubleSide}));G.ground.add(cliff);
 // Small fractured blocks on the exposed cliff face; varied scale avoids a clean cylindrical edge.
 const faceGeo=new T.DodecahedronGeometry(1,0),faceMat=new T.MeshStandardMaterial({color:0xffffff,roughness:1,flatShading:true});
 const faceBits=new T.InstancedMesh(faceGeo,faceMat,520),faceDummy=new T.Object3D(),faceTone=new T.Color();
 for(let i=0;i<520;i++){
  const a=rand()*Math.PI*2,v=.08+rand()*.88,r=10.2+v*.55+.2*Math.sin(a*7)+.12*Math.sin(a*17+i*.01);
  const y=-1.82+v*1.65+.18*Math.sin(a*9+i*.03)*(1-v),s=.035+rand()*.13;
  faceDummy.position.set(Math.cos(a)*r,y,Math.sin(a)*r);
  faceDummy.rotation.set(rand()*3,rand()*3,rand()*3);faceDummy.scale.set(s*(.8+rand()),s*(.5+rand()),s*(.7+rand()));
  faceDummy.updateMatrix();faceBits.setMatrixAt(i,faceDummy.matrix);
  faceTone.setHex([0x51463d,0x766456,0x92806d,0x3f3935][Math.floor(rand()*4)]);faceBits.setColorAt(i,faceTone);
 }
 faceBits.instanceMatrix.needsUpdate=true;if(faceBits.instanceColor)faceBits.instanceColor.needsUpdate=true;G.ground.add(faceBits);
 // Broken strata seams across the exposed cliff wall.
 for(let j=1;j<cliffRows;j+=2){const pts=[];for(let i=0;i<=cliffSeg;i+=2){const a=i/cliffSeg*Math.PI*2,r=10.2+(j/cliffRows)*.55+.2*Math.sin(a*7)+.12*Math.sin(a*17+j);pts.push(new T.Vector3(Math.cos(a)*r,-1.82+(j/cliffRows)*1.65+.18*Math.sin(a*9+j*.8),Math.sin(a)*r));}const curve=new T.CatmullRomCurve3(pts);G.ground.add(new T.Mesh(new T.TubeGeometry(curve,cliffSeg,.035,4,false),mat(0x302b28)));}
 const groundTop=makeSurface(10.8,160,32,(a,r)=>{const edge=Math.max(0,Math.min(1,(10.8-r)/.65));const shelf=.18*Math.sin(a*5)+.12*Math.sin(a*11)+.1*noise(a,r);return -.05+edge*(.35+shelf)+.2*noise(a,r)*Math.min(1,r/3);},mat(0x596044));G.ground.add(groundTop);
 for(let i=0;i<170;i++){
  const a=rand()*Math.PI*2,r=8.5+rand()*2.2,x=Math.cos(a)*r,z=Math.sin(a)*r,s=.055+rand()*.22;
  const rock=new T.Mesh(new T.DodecahedronGeometry(s,0),rockMats[Math.floor(rand()*rockMats.length)]);
  rock.position.set(x,.08+s*.25,z);rock.rotation.set(rand()*2,rand()*3,rand()*2);rock.scale.set(1+rand(),.55+rand()*.5,.8+rand()*.7);G.ground.add(rock);
 }
 const terrain=makeSurface(9.85,220,112,(a,r)=>radial(a,r)+.12*noise(a*1.4,r*.9)+.045*Math.sin(a*22+r*1.7),mat(0x66584b));G.cone.add(terrain);
 // Exposed alternating volcanic strata follow the irregular outer slope.
 for(let band=0;band<7;band++){
  const pts=[];const radius=1.85+band*.91;
  for(let i=0;i<=180;i++){const a=i/180*Math.PI*2,r=radius+.12*noise(a,radius);pts.push(new T.Vector3(Math.cos(a)*r,radial(a,r)+.035,Math.sin(a)*r));}
  const curve=new T.CatmullRomCurve3(pts);const line=new T.Mesh(new T.TubeGeometry(curve,220,.035+band*.002,5,false),band%2?mat(0x9a8068):mat(0x403b37));G.cone.add(line);
 }
 // Jagged crater rim: a thick broken ring around a true depressed bowl.
 const rimPts=[];for(let i=0;i<=180;i++){const a=i/180*Math.PI*2,r=1.62+.17*noise(a,2)+.09*Math.sin(a*5)+.05*Math.sin(a*13);rimPts.push(new T.Vector3(Math.cos(a)*r,7.15+.28*noise(a,3)+.14*Math.sin(a*7),Math.sin(a)*r));}
 const rimCurve=new T.CatmullRomCurve3(rimPts);G.cone.add(new T.Mesh(new T.TubeGeometry(rimCurve,220,.19,8,true),mat(0x51443a)));
 // Radial erosion gullies and dark lava scars.
 for(let k=0;k<13;k++){
  const a=k/13*Math.PI*2+.18*noise(k,1),pts=[];
  for(let j=0;j<=28;j++){const r=1.25+j/28*7.8,aa=a+.035*Math.sin(j*.48+k);pts.push(new T.Vector3(Math.cos(aa)*r,radial(aa,r)+.045,Math.sin(aa)*r));}
  const c=new T.CatmullRomCurve3(pts);G.cone.add(new T.Mesh(new T.TubeGeometry(c,90,.065+rand()*.075,5,false),mat(0x302d2a)));
 }
 // Angular rock outcrops scattered over the cone.
 for(let i=0;i<300;i++){
  const a=rand()*Math.PI*2,r=1.65+rand()*7.9,y=radial(a,r),s=.035+rand()*.17;
  const b=new T.Mesh(new T.IcosahedronGeometry(s,0),rockMats[Math.floor(rand()*rockMats.length)]);
  b.position.set(Math.cos(a)*r,y+s*.2,Math.sin(a)*r);b.rotation.set(rand()*3,rand()*3,rand()*3);b.scale.set(.7+rand(),.5+rand(),.7+rand());G.cone.add(b);
 }
 // Fine talus: hundreds of small, irregular fragments break up the mathematically smooth flank.
 const talusGeo=new T.IcosahedronGeometry(1,0);
 const talusMat=new T.MeshStandardMaterial({color:0xffffff,roughness:1,vertexColors:true,flatShading:true});
 const talus=new T.InstancedMesh(talusGeo,talusMat,1250),dummy=new T.Object3D(),tone=new T.Color();
 for(let i=0;i<1250;i++){
  const a=rand()*Math.PI*2,r=2.0+rand()*7.7,y=radial(a,r),s=.018+Math.pow(rand(),2)*.105;
  dummy.position.set(Math.cos(a)*r,y+s*.25,Math.sin(a)*r);
  dummy.rotation.set(rand()*Math.PI,rand()*Math.PI,rand()*Math.PI);
  dummy.scale.set(s*(.65+rand()),s*(.45+rand()*.7),s*(.6+rand()));
  dummy.updateMatrix();talus.setMatrixAt(i,dummy.matrix);
  tone.setHex(rockMats[Math.floor(rand()*rockMats.length)].color.getHex()).multiplyScalar(.72+rand()*.55);talus.setColorAt(i,tone);
 }
 talus.instanceMatrix.needsUpdate=true;if(talus.instanceColor)talus.instanceColor.needsUpdate=true;G.cone.add(talus);
 // Fine-grained volcanic rock surface. Grains are partially embedded and color-matched
 // to the host rock so they read as natural roughness, not isolated polka-dot particles.
 const grainGeo=new T.IcosahedronGeometry(1,0);
 const grainMat=new T.MeshStandardMaterial({color:0xffffff,roughness:1,flatShading:true,vertexColors:true});
 const grainCount=(navigator.hardwareConcurrency||4)<=4?2400:4200;
 const grains=new T.InstancedMesh(grainGeo,grainMat,grainCount),grainDummy=new T.Object3D(),grainColor=new T.Color();
 const grainPalette=[0x625449,0x69594b,0x716052,0x786957,0x5c5148,0x74685b];
 for(let i=0;i<grainCount;i++){
  const a=rand()*Math.PI*2;
  const r=1.72+Math.pow(rand(),.82)*7.95;
  const s=.018+Math.pow(rand(),1.7)*.048;
  const y=radial(a,r)-s*.58;
  grainDummy.position.set(Math.cos(a)*r,y,Math.sin(a)*r);
  grainDummy.rotation.set(rand()*Math.PI,rand()*Math.PI,rand()*Math.PI);
  grainDummy.scale.set(s*(.8+rand()*.5),s*(.55+rand()*.55),s*(.8+rand()*.5));
  grainDummy.updateMatrix();grains.setMatrixAt(i,grainDummy.matrix);
  grainColor.setHex(grainPalette[Math.floor(rand()*grainPalette.length)]).multiplyScalar(.94+rand()*.12);
  grains.setColorAt(i,grainColor);
 }
 grains.instanceMatrix.needsUpdate=true;if(grains.instanceColor)grains.instanceColor.needsUpdate=true;G.cone.add(grains);
 // A sparse number of subdued mineral flecks, embedded below the rock surface.
 const crystalGeo=new T.TetrahedronGeometry(1,0);
 const crystalMat=new T.MeshStandardMaterial({color:0xffffff,roughness:.9,metalness:0,vertexColors:true,flatShading:true});
 const crystalCount=(navigator.hardwareConcurrency||4)<=4?90:180;
 const crystals=new T.InstancedMesh(crystalGeo,crystalMat,crystalCount),crystalDummy=new T.Object3D(),crystalColor=new T.Color();
 for(let i=0;i<crystalCount;i++){
  const a=rand()*Math.PI*2,r=2+rand()*7.5,s=.012+rand()*.014;
  crystalDummy.position.set(Math.cos(a)*r,radial(a,r)-s*.35,Math.sin(a)*r);
  crystalDummy.rotation.set(rand()*3,rand()*3,rand()*3);
  crystalDummy.scale.set(s*.7,s*(.7+rand()*.5),s*.7);
  crystalDummy.updateMatrix();crystals.setMatrixAt(i,crystalDummy.matrix);
  crystalColor.setHex([0x887b6a,0x80796c,0x77756c][Math.floor(rand()*3)]);crystals.setColorAt(i,crystalColor);
 }
 crystals.instanceMatrix.needsUpdate=true;if(crystals.instanceColor)crystals.instanceColor.needsUpdate=true;G.cone.add(crystals);
 // Sparse vegetation at the foot only.
 const greenMats=[mat(0x526b38),mat(0x6d8145),mat(0x405c35)],trunk=mat(0x574332);
 for(let i=0;i<92;i++){
  const a=rand()*Math.PI*2,r=7.8+rand()*2.65,x=Math.cos(a)*r,z=Math.sin(a)*r;
  const h=.16+rand()*.34;
  const stem=new T.Mesh(new T.CylinderGeometry(.025,.065,h,6),trunk);stem.position.set(x,h/2,z);G.ground.add(stem);
  const crown=new T.Mesh(new T.IcosahedronGeometry(.10+rand()*.14,1),greenMats[Math.floor(rand()*greenMats.length)]);crown.position.set(x,h+.12,z);crown.scale.set(.9+rand()*.45,1.15+rand()*.6,.9+rand()*.45);G.ground.add(crown);
 }
 }
 const glow=new T.Mesh(new T.CircleGeometry(.72,64),new T.MeshBasicMaterial({color:0xff6a16,side:T.DoubleSide}));glow.rotation.x=-Math.PI/2;glow.position.y=5.05;G.mush=new T.Group();G.mush.add(glow);
 const inner=new T.Mesh(new T.CircleGeometry(.47,64),new T.MeshBasicMaterial({color:0xffc04b,side:T.DoubleSide}));inner.rotation.x=-Math.PI/2;inner.position.y=5.07;G.mush.add(inner);
 // A visible magma reservoir and a tapered central conduit, shown in cutaway mode.
 const reservoir=new T.Mesh(new T.SphereGeometry(2.45,48,28),new T.MeshStandardMaterial({color:0x8e3827,emissive:0x361006,roughness:.65}));reservoir.scale.set(1,.48,.82);reservoir.position.y=-2.8;G.mush.add(reservoir);
 G.conduit=new T.Group();
 const pipe=new T.Mesh(new T.CylinderGeometry(.31,.55,9.4,32,1,true),new T.MeshStandardMaterial({color:0xff7625,emissive:0x742000,side:T.DoubleSide,roughness:.5}));pipe.position.y=2.45;G.conduit.add(pipe);
 const pipeCore=new T.Mesh(new T.CylinderGeometry(.16,.29,9.45,24,1,true),new T.MeshBasicMaterial({color:0xffc14b,side:T.DoubleSide}));pipeCore.position.y=2.45;G.conduit.add(pipeCore);
 // Volcanic ash plume: layered soft billows above the vent, visible only during explosive activity.
 G.plume=new T.Group();
 const plumeMats=[new T.MeshStandardMaterial({color:0x514f50,roughness:1,transparent:true,opacity:.72}),new T.MeshStandardMaterial({color:0x777274,roughness:1,transparent:true,opacity:.58}),new T.MeshStandardMaterial({color:0xaaa3a0,roughness:1,transparent:true,opacity:.42})];
 for(let i=0;i<34;i++){
  const h=7.8+rand()*4.4, a=rand()*Math.PI*2, radius=.35+((h-7.8)/4.4)*1.35+rand()*.45;
  const puff=new T.Mesh(new T.IcosahedronGeometry(.48+rand()*.75,2),plumeMats[Math.floor(rand()*plumeMats.length)]);
  puff.position.set(Math.cos(a)*radius,h,Math.sin(a)*radius);puff.scale.set(1.15+rand()*.8,.8+rand()*.75,1.05+rand()*.7);G.plume.add(puff);
 }
 G.plume.visible=false;
 // Cutaway hides the far half of the edifice while retaining a solid exterior in full view.
 if(sec){G.cone.rotation.y=0;G.ground.rotation.y=0;G.mush.rotation.y=0;G.conduit.rotation.y=0;}
 Object.keys(G).forEach(k=>model.add(G[k]));
 model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
 scene.add(model);
 buildMorphology();
}
function buildLava() {
 if(lava){scene.remove(lava);lava.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});}
 const group=new T.Group(),m=MAGMA[magma],hotMat=new T.MeshStandardMaterial({color:0xff6a16,emissive:0xff3b00,emissiveIntensity:1.8,roughness:.42}),crustMat=new T.MeshStandardMaterial({color:0x342b27,roughness:.96});
 // Crater lake: nested glowing discs with a dark, irregular crust rim.
 const lake=new T.Mesh(new T.CircleGeometry(.78,72),hotMat);lake.rotation.x=-Math.PI/2;lake.position.y=5.16;group.add(lake);
 const lakeCore=new T.Mesh(new T.CircleGeometry(.48,64),new T.MeshBasicMaterial({color:0xffc04b}));lakeCore.rotation.x=-Math.PI/2;lakeCore.position.y=5.18;group.add(lakeCore);
 const rim=new T.Mesh(new T.TorusGeometry(.88,.16,8,80),crustMat);rim.rotation.x=Math.PI/2;rim.position.y=5.2;group.add(rim);
 // Several separate channels descend along irregular paths instead of one flat ribbon.
 const streamMat=new T.MeshStandardMaterial({color:0xff7b18,emissive:0xd93600,emissiveIntensity:1.35,roughness:.38});
 const coreMat=new T.MeshBasicMaterial({color:0xffc24a});
 for(let k=0;k<5;k++){
  const a=k/7*Math.PI*2+.16*Math.sin(k*4.1),pts=[],core=[];
  const length=4.8+(k%3)*1.05;
  for(let j=0;j<=34;j++){
   const t=j/34,r=1.1+t*length,aa=a+.10*Math.sin(t*8+k)*t;
   const y=radialHeightForLava(aa,r);
   pts.push(new T.Vector3(Math.cos(aa)*r,y+.075,Math.sin(aa)*r));
   core.push(new T.Vector3(Math.cos(aa)*r,y+.105,Math.sin(aa)*r));
  }
  const curve=new T.CatmullRomCurve3(pts),c2=new T.CatmullRomCurve3(core);
  // A lava flow is a broad, uneven sheet conforming to the volcano flank, not a thin pipe.
  const ribbonPos=[],ribbonIdx=[],corePos=[],coreIdx=[];
  const samples=100;
  for(let j=0;j<=samples;j++){
   const t=j/samples,p=curve.getPoint(t),tangent=curve.getTangent(t);
   const side=new T.Vector3(-tangent.z,0,tangent.x).normalize();
   const width=(.075+(k%3)*.025)*(0.48+Math.sin(Math.PI*t)*.62)*(0.78+.22*Math.sin(t*31+k));
   const left=p.clone().addScaledVector(side,width),right=p.clone().addScaledVector(side,-width);
   left.y+=.025;right.y+=.025;
   ribbonPos.push(left.x,left.y,left.z,right.x,right.y,right.z);
   if(j<samples){const a=j*2,b=a+1;ribbonIdx.push(a,b,a+2,b,b+2,a+2);}
   const cp=c2.getPoint(t),cw=width*.26,cl=cp.clone().addScaledVector(side,cw),cr=cp.clone().addScaledVector(side,-cw);
   cl.y+=.045;cr.y+=.045;corePos.push(cl.x,cl.y,cl.z,cr.x,cr.y,cr.z);
   if(j<samples){const a=j*2,b=a+1;coreIdx.push(a,b,a+2,b,b+2,a+2);}
  }
  const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(ribbonPos,3));rg.setIndex(ribbonIdx);rg.computeVertexNormals();
  const cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(corePos,3));cg.setIndex(coreIdx);cg.computeVertexNormals();
  group.add(new T.Mesh(rg,streamMat));group.add(new T.Mesh(cg,coreMat));
 }
 lava=group;lava.userData.N=100;scene.add(lava);lp=RM?1:0;setLava();
}
function radialHeightForLava(a,r){
 const n=Math.sin(a*2.17+Math.cos(r*3.11))*.48+Math.sin(a*5.3-r*1.7)*.22+Math.cos(a*8.1+r*4.2)*.12;
 const rim=7.15+.48*n+.25*Math.sin(a*5)+.16*Math.sin(a*11)+.09*Math.sin(a*19);
 if(r<1.62){const q=Math.max(0,Math.min(1,r/1.62)),smooth=q*q*(3-2*q);return 4.95+(rim-4.95)*smooth+.13*n;}
 const t=Math.max(0,Math.min(1,(r-1.62)/(9.85-1.62)));
 return Math.max(0,rim*Math.pow(1-t,1.18)*(1+.075*Math.sin(a*9+1.4)*Math.sin(Math.PI*t))+.34*n*Math.sin(Math.PI*t));
}
function setLava() { if (lava) lava.visible = morphology==='strato' && (state === 'effusive' || eruptionStyle==='pelean') && lp > 0; }
function mkPts(n, color, size, op) {
 const g = new T.BufferGeometry(), p = new Float32Array(n * 3);
 for (let i = 0; i < n; i++) p[i * 3 + 1] = -999;
 g.setAttribute('position', new T.BufferAttribute(p, 3));
 const o = new T.Points(g, new T.PointsMaterial({color, size, transparent:true, opacity:op, depthWrite:false}));
 o.frustumCulled = false; scene.add(o);
 return {o, p, v:new Float32Array(n * 3), l:new Float32Array(n), n};
}
function hide(S, i) { S.p[i * 3 + 1] = -999; S.l[i] = 0; }
function resetPts() {
 for (let i = 0; i < dots.n; i++) { const a = Math.random() * 6.283, r = Math.random() * .22; dots.v[i * 3] = r * Math.cos(a); dots.v[i * 3 + 2] = r * Math.sin(a); dots.p[i * 3] = dots.v[i * 3]; dots.p[i * 3 + 1] = -4.6 + Math.random() * 8.5; dots.p[i * 3 + 2] = dots.v[i * 3 + 2]; }
 for (let i = 0; i < ash.n; i++) hide(ash, i);
 for (let i = 0; i < bombs.n; i++) hide(bombs, i);
}
function step(dt) {
 const k = GK[gas], ex = state === 'explosive';
 if(autoMode){autoClock+=dt;if(autoClock>=8){autoClock=0;autoIndex=(autoIndex+1)%AUTO_SEQUENCE.length;const pair=AUTO_SEQUENCE[autoIndex];setMorphology(pair[0]);setEruption(pair[1]);}}
 if (state !== 'quiet') for (let i = 0; i < dots.n; i++) {
  let y = dots.p[i * 3 + 1];
  y += (ex ? 2 + (y + 4.6) * .45 : 1.2) * dt;
  if (y > 3.9) y = -4.6;
  dots.p[i * 3 + 1] = y;
 }
 const na = Math.floor(ash.n * (.4 + .6 * k / 1.4)), nb = Math.floor(bombs.n * (.4 + .6 * k / 1.4));
 for (let i = 0; i < ash.n; i++) {
  if (!ex || eruptionStyle==='pillow' || (morphology==='submarine'&&eruptionStyle!=='surtseyan') || i >= na) { if (ash.l[i]) hide(ash, i); continue; }
  const p = ash.p, v = ash.v, j = i * 3;
  if (ash.l[i] <= 0) {
   if (Math.random() < dt * 2) { const a = Math.random() * 6.283, r = Math.random() * .5, sp = .3 + Math.random() * .8; ash.l[i] = 5 + Math.random() * 4; p[j] = r * Math.cos(a); p[j + 1] = 4.2; p[j + 2] = r * Math.sin(a); v[j] = Math.cos(a) * sp; v[j + 1] = (4 + Math.random() * 2.5) * k; v[j + 2] = Math.sin(a) * sp; }
  } else {
   ash.l[i] -= dt;
   const h = Math.max(0, p[j + 1] - 4.2), sx = 1 + h * .5;
   v[j + 1] *= Math.exp(-.55 * dt);
   p[j] += v[j] * sx * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * sx * dt;
   if (ash.l[i] <= 0) hide(ash, i);
  }
 }
 for (let i = 0; i < bombs.n; i++) {
  if (!ex || eruptionStyle==='phreatic' || eruptionStyle==='pillow' || (morphology==='submarine'&&eruptionStyle!=='surtseyan') || i >= nb) { if (bombs.l[i]) hide(bombs, i); continue; }
  const p = bombs.p, v = bombs.v, j = i * 3;
  if (bombs.l[i] <= 0) {
   if (Math.random() < dt * 1.2) { const a = Math.random() * 6.283, el = 1 + Math.random() * .5, sp = (5 + Math.random() * 3) * k; v[j] = Math.cos(a) * sp * Math.cos(el); v[j + 1] = sp * Math.sin(el); v[j + 2] = Math.sin(a) * sp * Math.cos(el); p[j] = 0; p[j + 1] = 4.3; p[j + 2] = 0; bombs.l[i] = 1; }
  } else {
   v[j + 1] -= 7 * dt;
   p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * dt;
   const r = Math.hypot(p[j], p[j + 2]);
   if (p[j + 1] <= top(Math.min(r, RB)) + .05 || r > RB + 4) hide(bombs, i);
  }
 }
 if (state === 'effusive' || eruptionStyle==='pelean') { lp += dt / 10; if (lp > 1.25) lp = 0; setLava(); }
 [dots, ash, bombs].forEach(S => S.o.geometry.attributes.position.needsUpdate = true);
}
function applyVis() {
 if (!ready) return;
 G.ground.visible=morphology==='strato';G.cone.visible=morphology==='strato';G.mush.visible=sec&&morphology==='strato';G.conduit.visible=sec&&morphology==='strato';if(G.morph)G.morph.visible=true;if(G.water)G.water.visible=morphology==='submarine';if(G.morphFlows)G.morphFlows.visible=(state==='effusive'&&morphology==='shield'&&eruptionStyle==='hawaiian')||(state==='effusive'&&morphology==='fissure'&&eruptionStyle==='icelandic')||(state==='explosive'&&morphology==='dome'&&eruptionStyle==='pelean');
 if(G.waterJet)G.waterJet.visible=morphology==='submarine'&&['surtseyan','phreatomagmatic'].includes(eruptionStyle);
 if(G.plume){const height=eruptionStyle==='plinian'?1.85:eruptionStyle==='vulcanian'?1.05:eruptionStyle==='pelean'?1.2:.78;G.plume.scale.set(1,height,1);}
 const act = state !== 'quiet', ex = state === 'explosive';
 mats.conduit.color.set(act ? 0xff7a1a : 0x6b3b2c); mats.conduit.emissive.set(act ? 0x7a2a00 : 0x000000);
 mats.mush.color.set(act ? 0xc9502a : 0xb0482c); mats.mush.emissive.set(act ? 0x3a1200 : 0x000000);
 dots.o.visible = !!show.conduit && act && !['phreatic','phreatomagmatic','pillow'].includes(eruptionStyle);
 ash.o.visible=!!show.ash&&ex&&eruptionStyle!=='pillow'&&(morphology!=='submarine'||eruptionStyle==='surtseyan'||eruptionStyle==='phreatomagmatic');bombs.o.visible=!!show.ash&&ex&&!['phreatic','pillow','surtseyan','phreatomagmatic'].includes(eruptionStyle)&&morphology!=='submarine';
 if(G.plume)G.plume.visible=ex&&morphology!=='submarine'&&['plinian','vulcanian','phreatic','phreatomagmatic','surtseyan'].includes(eruptionStyle);
 if(lava){setLava();if(eruptionStyle==='phreatic'||eruptionStyle==='pillow')lava.visible=false;}
 needs = true;
}
function prestep() {
 resetPts();
 lp = 0;
 setLava();
 if (RM) {
  for (let i = 0; i < 240; i++) step(.05);
  lp = state === 'effusive' ? 1 : 0;
  setLava();
 }
 needs = true;
}
function setView(n) {
 const p = VIEWS[n]; if (!p || !ready) return;
 if (RM) { camera.position.set(p[0], p[1], p[2]); controls.update(); needs = true; return; }
 tween = {from:camera.position.clone(), to:new T.Vector3(p[0], p[1], p[2]), t:0};
}
function resize() {
 if (!ready) return;
 const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
 renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); needs = true;
}
function loop(ts) {
 raf = requestAnimationFrame(loop);
 try {
  const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
  if (tween) { tween.t += dt / .6; const k = Math.min(1, tween.t), e = k * k * (3 - 2 * k); camera.position.lerpVectors(tween.from, tween.to, e); if (k >= 1) tween = null; needs = true; }
  controls.update();
  if (!RM && animationPlaying) { step(dt * animationSpeed); needs = true; }
  if (needs) {
   renderer.render(scene, camera);
   needs = false;
   if (!firstFrameRendered) {
    firstFrameRendered = true;
    if (diagnosticTimer) clearTimeout(diagnosticTimer);
    const stats = renderer.info && renderer.info.render;
    if (!stats || stats.calls === 0 || stats.triangles === 0) {
     cancelAnimationFrame(raf);
     fail('khung hình đầu tiên không có hình học', new Error('Three.js đã kết xuất nhưng không ghi nhận đối tượng hình học.'));
     return;
    }
   }
  }
 } catch (e) { cancelAnimationFrame(raf); console.error('[Volcano] Lỗi khi kết xuất khung hình:', e); fail('kết xuất khung hình', e); }
}
function dispose() {
 cancelAnimationFrame(raf);
 if (!scene) return;
 scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose && o.material.dispose(); });
 Object.keys(mats || {}).forEach(k => mats[k].dispose());
 if (controls) controls.dispose();
 if (renderer) renderer.dispose();
}
function init() {
 stage = $('stage');
 try {
  initPhase = 'kiểm tra thư viện';
  T = window.THREE;
  if (!T || !T.OrbitControls) throw new Error('Thiếu Three.js hoặc OrbitControls.');

  initPhase = 'tạo bộ kết xuất WebGL';
  renderer = new T.WebGLRenderer({antialias:true, alpha:true});
  const mobileGPU = matchMedia('(max-width:760px)').matches || (navigator.hardwareConcurrency || 4) <= 4;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileGPU ? 1.15 : 1.5));
  renderer.shadowMap.enabled = !mobileGPU;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  if (T.SRGBColorSpace) renderer.outputColorSpace = T.SRGBColorSpace;
  if (T.ACESFilmicToneMapping) renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  stage.appendChild(renderer.domElement);

  initPhase = 'khởi tạo cảnh và camera';
  scene = new T.Scene();
  scene.background = new T.Color(0x182328);
  scene.fog = new T.Fog(0x182328, 26, 58);
  camera = new T.PerspectiveCamera(40, 1, .1, 200);
  camera.position.set(VIEWS.tilt[0], VIEWS.tilt[1], VIEWS.tilt[2]);

  initPhase = 'khởi tạo điều khiển camera';
  controls = new T.OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 3.3, 0); controls.enableDamping = !RM; controls.screenSpacePanning = true;
  controls.minDistance = 8; controls.maxDistance = 70; controls.maxPolarAngle = Math.PI * .62;
  controls.addEventListener('change', () => { needs = true; });

  initPhase = 'tạo ánh sáng và vật liệu';
  scene.add(new T.HemisphereLight(0xffffff, 0x445566, .85));
  const dl = new T.DirectionalLight(0xffe2c1, 2.1); dl.position.set(-9, 16, 11); dl.castShadow = !mobileGPU; dl.shadow.mapSize.set(mobileGPU ? 512 : 1024, mobileGPU ? 512 : 1024); dl.shadow.camera.left = -16; dl.shadow.camera.right = 16; dl.shadow.camera.top = 16; dl.shadow.camera.bottom = -16; scene.add(dl);
  const low = (navigator.hardwareConcurrency || 4) <= 4;
  mkMats();
  dots = mkPts(50, 0xffd27a, .22, 1);
  ash = mkPts(low ? 220 : 450, 0x9a9a96, .5, .6);
  bombs = mkPts(low ? 20 : 36, 0xff6a2a, .32, 1);

  initPhase = 'dựng hình học núi lửa';
  ready = true;
  build();
  buildLava();
  prestep();
  applyVis();

  initPhase = 'thiết lập kích thước khung hình';
  resize();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);

  renderer.domElement.addEventListener('webglcontextlost', e => {
   e.preventDefault();
   cancelAnimationFrame(raf);
   fail('mất kết nối WebGL', new Error('Ngữ cảnh đồ họa đã bị trình duyệt thu hồi.'));
  });
  window.addEventListener('pagehide', dispose);

  initPhase = 'bắt đầu kết xuất';
  raf = requestAnimationFrame(loop);
 } catch (e) {
  console.error('[Volcano] Lỗi tại bước ' + initPhase + ':', e);
  fail(initPhase, e);
 }
}
function onChoice(id, attr, fn) {
 $(id).addEventListener('click', e => { const b = e.target.closest('[data-' + attr + ']'); if (b) fn(b.dataset[attr]); });
}
$('morphologySelect').addEventListener('change',e=>setMorphology(e.target.value));
$('eruptionSelect').addEventListener('change',e=>setEruption(e.target.value));
$('magmaSelect').addEventListener('change',e=>{magma=e.target.value;updateText();if(ready){buildLava();prestep();applyVis();}});
$('gasSelect').addEventListener('change',e=>{gas=e.target.value;updateText();if(ready)prestep();});
$('viewSelect').addEventListener('change',e=>setView(e.target.value));
$('playAnim').addEventListener('click', () => { animationPlaying = !animationPlaying; $('playAnim').textContent = animationPlaying ? 'Tạm dừng' : 'Tiếp tục'; $('playAnim').setAttribute('aria-pressed', String(animationPlaying)); needs = true; });
$('autoAnim').addEventListener('click',()=>{autoMode=!autoMode;autoClock=0;$('autoAnim').setAttribute('aria-pressed',String(autoMode));$('autoAnim').textContent=autoMode?'Dừng tự động':'Tự động';if(autoMode){autoIndex=0;setMorphology(AUTO_SEQUENCE[0][0]);setEruption(AUTO_SEQUENCE[0][1]);}});
$('resetAnim').addEventListener('click', () => { autoMode=false;$('autoAnim').setAttribute('aria-pressed','false');$('autoAnim').textContent='Tự động';prestep(); animationPlaying = true; $('playAnim').textContent = 'Tạm dừng'; $('playAnim').setAttribute('aria-pressed', 'true'); needs = true; });
$('speedSelect').addEventListener('change',e=>{animationSpeed=Number(e.target.value);});
$('secBtn').addEventListener('click', () => { sec = !sec; $('secBtn').setAttribute('aria-pressed', String(sec)); if (ready) build(); });
document.querySelectorAll('.volcano-group').forEach(d=>d.open=false);
updateText();
diagnosticTimer = setTimeout(() => {
 if (!firstFrameRendered) {
  console.error('[Volcano] Chưa có khung hình đầu tiên. Giai đoạn hiện tại:', initPhase);
  fail('khởi tạo hoặc kết xuất khung hình đầu tiên', new Error('Quá 12 giây nhưng chưa có khung hình 3D đầu tiên. Giai đoạn: ' + initPhase + '.'));
 }
}, 12000);
Promise.all([window.SCIAVERSE_THREE_READY, window.SCIAVERSE_ORBIT_CONTROLS_READY]).then(init).catch(e => { console.error('[Volcano] Không tải được thư viện 3D:', e); fail('tải thư viện Three.js hoặc OrbitControls', e); });
})();