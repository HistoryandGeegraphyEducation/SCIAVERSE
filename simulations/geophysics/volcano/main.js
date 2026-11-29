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
const VIEWS = {top:[.1,34,.1], side:[26,3,26], tilt:[19,17,19]};
const RB = 10, RC = 1.4, HT = 4.5, R0 = .35;
const top = r => r < .6 ? 3.9 : r < RC ? 3.9 + (r - .6) / (RC - .6) * (HT - 3.9) : HT * Math.pow(Math.max(0, 1 - (r - RC) / (RB - RC)), 1.4);
let magma = 'basaltic', gas = 'low', state = 'quiet', sec = true, ready = false, needs = true, raf = 0, tween = null;
const show = {ground:1, cone:1, conduit:1, mush:1, lava:1, ash:1};
let T, renderer, scene, camera, controls, stage, model, G = {}, lava, mats, dots, ash, bombs, lp = 0, last = 0;
let initPhase = 'chờ thư viện', firstFrameRendered = false, diagnosticTimer = 0;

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
 $('stateNote').textContent = NOTE[state];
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
 const a0 = sec ? Math.PI / 2 : 0, len = sec ? Math.PI * 1.5 : Math.PI * 2, g = new T.Group();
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
function build() {
 if (model) { scene.remove(model); model.traverse(o => o.geometry && o.geometry.dispose()); }
 model = new T.Group(); G = {};
 G.ground = new T.Group();
 G.ground.add(solid([[R0,0],[14,0],[14,-2.5],[R0,-2.5]], mats.rockA), solid([[R0,-2.5],[14,-2.5],[14,-7],[R0,-7]], mats.rockB));
 const rs = [.35,.6,1,1.4,2,2.8,3.8,5,6.3,7.6,8.8,10], cols = [mats.ash, mats.lavaR, mats.ash, mats.lavaR, mats.ash];
 const th = [[0,.4],[.4,.9],[.9,1.5],[1.5,2.2],[2.2,null]];
 G.cone = new T.Group();
 th.forEach((t, i) => G.cone.add(solid(rs.map(r => [r, Math.max(0, top(r) - t[0])]).concat(rs.slice().reverse().map(r => [r, t[1] == null ? 0 : Math.max(0, top(r) - t[1])])), cols[i])));
 const ell = []; for (let k = 0; k <= 18; k++) { const a = k / 18 * Math.PI; ell.push([2.8 * Math.sin(a) * (1 + .12 * Math.sin(3 * a)), -5 + 1.1 * Math.cos(a)]); }
 G.mush = new T.Group(); G.mush.add(solid(ell, mats.mush, 1));
 const cp = [], a0 = sec ? Math.PI / 2 : 0, len = sec ? Math.PI * 1.5 : Math.PI * 2;
 for (let i = 0; i < 120; i++) { const a = a0 + Math.random() * len, y = -5 + (Math.random() - .5) * 1.7, r = Math.sqrt(Math.random()) * 2.5 * Math.sqrt(Math.max(0, 1 - Math.pow((y + 5) / 1.1, 2))); cp.push(r * Math.sin(a), y, r * Math.cos(a)); }
 const cg = new T.BufferGeometry(); cg.setAttribute('position', new T.Float32BufferAttribute(cp, 3));
 G.mush.add(new T.Points(cg, new T.PointsMaterial({color:0xf3e4c8, size:.14})));
 G.conduit = new T.Group(); G.conduit.add(solid([[0,-4.6],[R0,-4.6],[R0,3.9],[0,3.9]], mats.conduit, 2));
 Object.keys(G).forEach(k => model.add(G[k]));
 scene.add(model);
 applyVis();
}
function buildLava() {
 if (lava) { scene.remove(lava); lava.geometry.dispose(); }
 const m = MAGMA[magma], N = 28, ph = 5.4, sn = Math.sin(ph), cs = Math.cos(ph), pos = [], col = [], idx = [];
 const hot = new T.Color(0xffa63a), crust = new T.Color(0x4a2f25);
 for (let i = 0; i <= N; i++) {
  const s = i / N, r = RC + s * (m.reach - RC), y = top(r) + .05, w = m.w * (1 - .35 * s) / 2, c = hot.clone().lerp(crust, s);
  pos.push(r * sn + w * cs, y, r * cs - w * sn, r * sn - w * cs, y, r * cs + w * sn);
  col.push(c.r, c.g, c.b, c.r, c.g, c.b);
  if (i < N) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
 }
 const g = new T.BufferGeometry();
 g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
 g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
 g.setIndex(idx);
 lava = new T.Mesh(g, new T.MeshBasicMaterial({vertexColors:true, side:T.DoubleSide}));
 lava.userData.N = N;
 scene.add(lava);
 lp = RM ? 1 : 0; setLava();
}
function setLava() { if (lava) lava.geometry.setDrawRange(0, Math.floor(Math.min(1, lp) * lava.userData.N) * 6); }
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
 if (state !== 'quiet') for (let i = 0; i < dots.n; i++) {
  let y = dots.p[i * 3 + 1];
  y += (ex ? 2 + (y + 4.6) * .45 : 1.2) * dt;
  if (y > 3.9) y = -4.6;
  dots.p[i * 3 + 1] = y;
 }
 const na = Math.floor(ash.n * (.4 + .6 * k / 1.4)), nb = Math.floor(bombs.n * (.4 + .6 * k / 1.4));
 for (let i = 0; i < ash.n; i++) {
  if (!ex || i >= na) { if (ash.l[i]) hide(ash, i); continue; }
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
  if (!ex || i >= nb) { if (bombs.l[i]) hide(bombs, i); continue; }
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
 if (state === 'effusive') { lp += dt / 10; if (lp > 1.25) lp = 0; setLava(); }
 [dots, ash, bombs].forEach(S => S.o.geometry.attributes.position.needsUpdate = true);
}
function applyVis() {
 if (!ready) return;
 Object.keys(G).forEach(k => G[k].visible = !!show[k]);
 const act = state !== 'quiet', ex = state === 'explosive';
 mats.conduit.color.set(act ? 0xff7a1a : 0x6b3b2c); mats.conduit.emissive.set(act ? 0x7a2a00 : 0x000000);
 mats.mush.color.set(act ? 0xc9502a : 0xb0482c); mats.mush.emissive.set(act ? 0x3a1200 : 0x000000);
 dots.o.visible = !!show.conduit && act;
 ash.o.visible = bombs.o.visible = !!show.ash && ex;
 if (lava) lava.visible = !!show.lava && state === 'effusive';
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
  if (!RM) { step(dt); needs = true; }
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
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  stage.appendChild(renderer.domElement);

  initPhase = 'khởi tạo cảnh và camera';
  scene = new T.Scene();
  camera = new T.PerspectiveCamera(40, 1, .1, 200);
  camera.position.set(VIEWS.tilt[0], VIEWS.tilt[1], VIEWS.tilt[2]);

  initPhase = 'khởi tạo điều khiển camera';
  controls = new T.OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 3, 0); controls.enableDamping = !RM; controls.screenSpacePanning = true;
  controls.minDistance = 8; controls.maxDistance = 70; controls.maxPolarAngle = Math.PI * .62;
  controls.addEventListener('change', () => { needs = true; });

  initPhase = 'tạo ánh sáng và vật liệu';
  scene.add(new T.HemisphereLight(0xffffff, 0x445566, .85));
  const dl = new T.DirectionalLight(0xffffff, .8); dl.position.set(10, 18, 8); scene.add(dl);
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
onChoice('magmaChoice', 'magma', v => { magma = v; setGroup('magmaChoice', 'magma', v); updateText(); if (ready) { buildLava(); prestep(); applyVis(); } });
onChoice('gasChoice', 'gas', v => { gas = v; setGroup('gasChoice', 'gas', v); updateText(); if (ready) prestep(); });
onChoice('stateChoice', 'state', v => { state = v; setGroup('stateChoice', 'state', v); updateText(); if (ready) { prestep(); applyVis(); } });
onChoice('viewChoice', 'view', setView);
$('secBtn').addEventListener('click', () => { sec = !sec; $('secBtn').setAttribute('aria-pressed', String(sec)); if (ready) build(); });
$('showToggles').addEventListener('change', e => { const k = e.target.dataset.show; if (k) { show[k] = e.target.checked ? 1 : 0; applyVis(); } });
if (matchMedia('(max-width:760px)').matches) document.querySelectorAll('.volcano-group').forEach((d, i) => { if (i > 0) d.open = false; });
updateText();
diagnosticTimer = setTimeout(() => {
 if (!firstFrameRendered) {
  console.error('[Volcano] Chưa có khung hình đầu tiên. Giai đoạn hiện tại:', initPhase);
  fail('khởi tạo hoặc kết xuất khung hình đầu tiên', new Error('Quá 12 giây nhưng chưa có khung hình 3D đầu tiên. Giai đoạn: ' + initPhase + '.'));
 }
}, 12000);
Promise.all([window.SCIAVERSE_THREE_READY, window.SCIAVERSE_ORBIT_CONTROLS_READY]).then(init).catch(e => { console.error('[Volcano] Không tải được thư viện 3D:', e); fail('tải thư viện Three.js hoặc OrbitControls', e); });
})();