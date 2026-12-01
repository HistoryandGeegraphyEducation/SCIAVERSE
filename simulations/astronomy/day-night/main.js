(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const canvas = byId('dayNightCanvas');
  const stage = byId('dayNightStage');
  const fallback = byId('dayNightFallback');
  const status = byId('dayNightStatus');
  const timeInput = byId('dayNightTime');
  const latitudeInput = byId('dayNightLatitude');
  const dateInput = byId('dayNightDate');
  const TAU = Math.PI * 2;
  const DEG = Math.PI / 180;
  const listeners = [];
  let renderer = null;
  let scene = null;
  let camera = null;
  let controls = null;
  let earth = null;
  let sunLight = null;
  let sunMarker = null;
  let observerMarker = null;
  let resizeObserver = null;
  let frame = 0;
  let disposed = false;
  let texture = null;

  function listen(target, event, handler, options) {
    target.addEventListener(event, handler, options);
    listeners.push([target, event, handler, options]);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function solarDeclination(dayOfYear) {
    const gamma = TAU / 365 * (dayOfYear - 1);
    return 0.006918
      - 0.399912 * Math.cos(gamma)
      + 0.070257 * Math.sin(gamma)
      - 0.006758 * Math.cos(2 * gamma)
      + 0.000907 * Math.sin(2 * gamma)
      - 0.002697 * Math.cos(3 * gamma)
      + 0.00148 * Math.sin(3 * gamma);
  }

  function formatClock(hour) {
    if (!Number.isFinite(hour)) return '—';
    const totalMinutes = Math.round(hour * 60);
    const normalized = ((totalMinutes % 1440) + 1440) % 1440;
    return String(Math.floor(normalized / 60)).padStart(2, '0') + ':' + String(normalized % 60).padStart(2, '0');
  }

  function calculateDaylight(latitude, declination) {
    const phi = latitude * DEG;
    const cosH0 = -Math.tan(phi) * Math.tan(declination);
    if (cosH0 <= -1) return { kind: 'polar-day', length: 24, sunrise: null, sunset: null };
    if (cosH0 >= 1) return { kind: 'polar-night', length: 0, sunrise: null, sunset: null };
    const h0 = Math.acos(clamp(cosH0, -1, 1));
    const hours = h0 / (15 * DEG);
    return { kind: 'normal', length: 2 * hours, sunrise: 12 - hours, sunset: 12 + hours };
  }

  function updateScene(latitude, declination, localSolarTime, daylight) {
    if (!window.THREE || !sunLight || !sunMarker || !observerMarker) return;
    const T = window.THREE;
    const hourAngle = (localSolarTime - 12) * 15 * DEG;
    const sunDirection = new T.Vector3(
      Math.cos(declination) * Math.cos(hourAngle),
      Math.sin(declination),
      -Math.cos(declination) * Math.sin(hourAngle)
    ).normalize();
    sunLight.position.copy(sunDirection).multiplyScalar(12);
    sunMarker.position.copy(sunDirection).multiplyScalar(7);
    const phi = latitude * DEG;
    observerMarker.position.set(Math.cos(phi) * 2.025, Math.sin(phi) * 2.025, 0);
    const sineAltitude = Math.sin(phi) * Math.sin(declination)
      + Math.cos(phi) * Math.cos(declination) * Math.cos(hourAngle);
    const daylightAtPoint = sineAltitude > 0;
    observerMarker.material.color.set(daylightAtPoint ? 0xf0c879 : 0x8b9aa1);
    if (controls) controls.update();
    requestRender();
  }

  function update() {
    const localSolarTime = Number(timeInput.value);
    const latitude = Number(latitudeInput.value);
    const dayOfYear = Number(dateInput.value);
    const declination = solarDeclination(dayOfYear);
    const phi = latitude * DEG;
    const hourAngle = (localSolarTime - 12) * 15 * DEG;
    const sineAltitude = clamp(
      Math.sin(phi) * Math.sin(declination)
      + Math.cos(phi) * Math.cos(declination) * Math.cos(hourAngle),
      -1, 1
    );
    const altitude = Math.asin(sineAltitude) / DEG;
    const daylight = calculateDaylight(latitude, declination);

    byId('dayNightTimeValue').textContent = formatClock(localSolarTime);
    byId('dayNightLatitudeValue').textContent = Math.abs(latitude) + '° ' + (latitude < 0 ? 'Nam' : latitude > 0 ? 'Bắc' : 'Bắc/Nam');
    byId('dayNightDateValue').textContent = 'Ngày ' + dayOfYear;
    byId('solarDeclination').textContent = (declination / DEG).toFixed(2).replace('.', ',') + '°';
    byId('solarAltitude').textContent = altitude.toFixed(1).replace('.', ',') + '°';
    byId('sunriseTime').textContent = daylight.sunrise === null ? 'Không mọc' : formatClock(daylight.sunrise);
    byId('sunsetTime').textContent = daylight.sunset === null ? 'Không lặn' : formatClock(daylight.sunset);
    byId('dayLength').textContent = daylight.length.toFixed(2).replace('.', ',') + ' giờ';
    byId('dayNightState').textContent = daylight.kind === 'polar-day' ? 'Ngày cực' : daylight.kind === 'polar-night' ? 'Đêm cực' : altitude > 0.15 ? 'Ban ngày' : altitude < -0.15 ? 'Ban đêm' : 'Gần đường chân trời';
    updateScene(latitude, declination, localSolarTime, daylight);
  }

  function requestRender() {
    if (!renderer || disposed || frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      if (!disposed && renderer && scene && camera) renderer.render(scene, camera);
    });
  }

  function resize() {
    if (!renderer || !camera || disposed) return;
    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    requestRender();
  }

  function showStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state;
  }

  function cleanup() {
    if (disposed) return;
    disposed = true;
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    resizeObserver?.disconnect();
    resizeObserver = null;
    listeners.forEach(([target, event, handler, options]) => target.removeEventListener(event, handler, options));
    listeners.length = 0;
    controls?.dispose?.();
    if (scene) {
      scene.traverse(object => {
        object.geometry?.dispose?.();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(material => {
            material.map?.dispose?.();
            material.dispose?.();
          });
        }
      });
      scene.clear();
    }
    texture?.dispose?.();
    renderer?.dispose?.();
    renderer?.forceContextLoss?.();
    renderer = null;
  }

  function showFallback(message) {
    canvas.hidden = true;
    fallback.hidden = false;
    showStatus(message, 'error');
  }

  function initialize(THREE) {
    const T = THREE;
    scene = new T.Scene();
    scene.background = new T.Color(0x10171b);
    camera = new T.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 1.1, 6.8);
    camera.lookAt(0, 0, 0);
    renderer = new T.WebGLRenderer({
      canvas,
      antialias: window.devicePixelRatio <= 1.5,
      alpha: false,
      powerPreference: 'low-power'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(Math.max(1, stage.clientWidth), Math.max(1, stage.clientHeight), false);
    if (T.sRGBEncoding) renderer.outputEncoding = T.sRGBEncoding;

    scene.add(new T.AmbientLight(0xffffff, 0.16));
    sunLight = new T.DirectionalLight(0xffffff, 2.2);
    scene.add(sunLight);
    const sphere = new T.SphereGeometry(2, 64, 48);
    const earthMaterial = new T.MeshPhongMaterial({ color: 0x477e91, shininess: 8 });
    earth = new T.Mesh(sphere, earthMaterial);
    scene.add(earth);

    const axisGeometry = new T.BufferGeometry().setFromPoints([
      new T.Vector3(0, -2.55, 0), new T.Vector3(0, 2.55, 0)
    ]);
    scene.add(new T.Line(axisGeometry, new T.LineBasicMaterial({ color: 0xb8c7c3, transparent: true, opacity: 0.7 })));

    const equator = new T.Mesh(
      new T.TorusGeometry(2.012, 0.008, 6, 96),
      new T.MeshBasicMaterial({ color: 0xd7e1dd, transparent: true, opacity: 0.52 })
    );
    equator.rotation.x = Math.PI / 2;
    scene.add(equator);

    sunMarker = new T.Mesh(
      new T.SphereGeometry(0.22, 20, 16),
      new T.MeshBasicMaterial({ color: 0xf0c879 })
    );
    scene.add(sunMarker);
    observerMarker = new T.Mesh(
      new T.SphereGeometry(0.055, 16, 12),
      new T.MeshBasicMaterial({ color: 0xf0c879 })
    );
    scene.add(observerMarker);

    const loader = new T.TextureLoader();
    loader.setCrossOrigin('anonymous');
    loader.load('../../../assets/earth-blue-marble.png', loadedTexture => {
      if (disposed) {
        loadedTexture.dispose();
        return;
      }
      texture = loadedTexture;
      if (T.sRGBEncoding) texture.encoding = T.sRGBEncoding;
      earth.material.map = texture;
      earth.material.color.set(0xffffff);
      earth.material.needsUpdate = true;
      requestRender();
    }, undefined, () => {
      if (!disposed) showStatus('Ảnh bề mặt không tải được; đang dùng quả cầu màu giản lược.', 'ready');
    });

    if (T.OrbitControls) {
      controls = new T.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = false;
      controls.enablePan = false;
      controls.minDistance = 4.6;
      controls.maxDistance = 10;
      controls.target.set(0, 0, 0);
      controls.addEventListener('change', requestRender);
    }

    resizeObserver = window.ResizeObserver ? new ResizeObserver(resize) : null;
    if (resizeObserver) resizeObserver.observe(stage);
    else listen(window, 'resize', resize, { passive: true });

    showStatus('Mô hình 3D đã sẵn sàng', 'ready');
    update();
    resize();
  }

  listen(timeInput, 'input', update);
  listen(latitudeInput, 'input', update);
  listen(dateInput, 'input', update);
  listen(byId('dayNightReset'), 'click', () => {
    timeInput.value = '12';
    latitudeInput.value = '21';
    dateInput.value = '172';
    update();
  });
  listen(document, 'visibilitychange', () => {
    if (document.hidden && frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    } else requestRender();
  });
  listen(window, 'pagehide', cleanup, { once: true });

  update();
  const threeReady = window.SCIAVERSE_THREE_READY || Promise.reject(new Error('Thiếu bộ nạp thư viện 3D.'));
  const controlsReady = window.SCIAVERSE_ORBIT_CONTROLS_READY || Promise.resolve();
  Promise.all([threeReady, controlsReady])
    .then(([THREE]) => {
      if (!disposed) initialize(THREE);
    })
    .catch(error => {
      if (!disposed) showFallback(error.message || 'Không thể khởi tạo mô hình 3D.');
    });
})();
