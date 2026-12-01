(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const mapObject = byId('mapObject');
  const mapStatus = byId('mapStatus');
  const countryList = byId('countryList');
  const eventList = byId('eventList');
  const soundToggle = byId('soundToggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const arrowColors = { german:'#9d403b', soviet:'#947b3d', italian:'#9a6d43' };

  const categories = [
    { fill:'#df4a4d', order:['GERMANY'] },
    { fill:'#cdc045', order:['POLAND','FRANCE','NETHERLANDS','BELGIUM','NORWAY','DENMARK','YUGOSLAVIA','GREECE','ESTONIA','LATVIA','LITHUANIA'] },
    { fill:'#ce974a', order:['ITALY','ROMANIA','HUNGARY','SLOVAKIA','BULGARIA','FINLAND','ALBANIA'] },
    { fill:'#afa239', order:['ESTONIA','LATVIA','LITHUANIA'] },
    { fill:'#82bd59', order:['UNITED KINGDOM','USSR','SWEDEN','SWITZERLAND','SPAIN','PORTUGAL','IRELAND','TÜRKIYE'] },
    { fill:'#e0e0e0', order:['SWEDEN','SWITZERLAND','SPAIN','PORTUGAL','IRELAND','TÜRKIYE'] }
  ];

  const translations = {
    GERMANY:'Đức', USSR:'Liên Xô', FRANCE:'Pháp', SPAIN:'Tây Ban Nha',
    MOROCCO:'Ma-rốc', ALGERIA:'An-giê-ri', TUNISIA:'Tuy-ni-di',
    ROMANIA:'Ru-ma-ni', POLAND:'Ba Lan', PORTUGAL:'Bồ Đào Nha',
    ITALY:'I-ta-li-a', BELGIUM:'Bỉ', NETHERLANDS:'Hà Lan',
    DENMARK:'Đan Mạch', SWEDEN:'Thụy Điển', NORWAY:'Na Uy',
    FINLAND:'Phần Lan', ESTONIA:'Estonia', LATVIA:'Latvia',
    LITHUANIA:'Litva', SLOVAKIA:'Slovakia', HUNGARY:'Hung-ga-ri',
    BULGARIA:'Bun-ga-ri', TÜRKIYE:'Thổ Nhĩ Kỳ', SYRIA:'Xi-ri',
    IRAQ:'I-rắc', ALBANIA:'An-ba-ni', GREECE:'Hy Lạp',
    YUGOSLAVIA:'Nam Tư', IRELAND:'Ai-len', 'UNITED KINGDOM':'Anh'
  };

  const placeTranslations = {
    'Mediterranean Sea':'Địa Trung Hải', 'ATLANTIC OCEAN':'Đại Tây Dương',
    'Black Sea':'Biển Đen', 'North Sea':'Biển Bắc', 'Baltic Sea':'Biển Ban-tích',
    'Afrika Korps':'Quân đoàn Phi châu'
  };

  const attackEvents = [
    { id:'1939-09-01-poland', date:'1939-09-01', dateLabel:'1-9-1939', label:'Đức tấn công Ba Lan', from:'GERMANY', to:'POLAND', side:'german', width:5, curve:-28, priority:1, year:1939 },
    { id:'1939-09-17-poland', date:'1939-09-17', dateLabel:'17-9-1939', label:'Liên Xô tiến vào miền đông Ba Lan', from:'USSR', to:'POLAND', side:'soviet', width:3.7, curve:24, priority:2, year:1939 },

    { id:'1940-04-09-norway', date:'1940-04-09', dateLabel:'9-4-1940', label:'Đức tấn công Na Uy', from:'GERMANY', to:'NORWAY', side:'german', width:4.4, curve:36, priority:2, year:1940 },
    { id:'1940-04-09-denmark', date:'1940-04-09', dateLabel:'9-4-1940', label:'Đức chiếm Đan Mạch', from:'GERMANY', to:'DENMARK', side:'german', width:3.8, curve:-10, priority:3, year:1940 },
    { id:'1940-05-10-west', date:'1940-05-10', dateLabel:'10-5-1940', label:'Đức tiến công Tây Âu, hướng chủ yếu vào Pháp', from:'GERMANY', to:'FRANCE', side:'german', width:5, curve:-18, priority:1, year:1940 },
    { id:'1940-05-10-netherlands', date:'1940-05-10', dateLabel:'10-5-1940', label:'Đức tiến công Hà Lan', from:'GERMANY', to:'NETHERLANDS', side:'german', width:3.2, curve:-16, priority:4, year:1940 },
    { id:'1940-05-10-belgium', date:'1940-05-10', dateLabel:'10-5-1940', label:'Đức tiến công Bỉ', from:'GERMANY', to:'BELGIUM', side:'german', width:2.6, curve:20, priority:5, year:1940 },
    { id:'1940-10-28-greece', date:'1940-10-28', dateLabel:'28-10-1940', label:'Italia tấn công Hy Lạp từ Albania', from:'ALBANIA', to:'GREECE', side:'italian', width:2.3, curve:18, priority:6, year:1940 },

    { id:'1941-04-06-yugoslavia', date:'1941-04-06', dateLabel:'6-4-1941', label:'Đức và đồng minh tiến công Nam Tư', from:'GERMANY', to:'YUGOSLAVIA', side:'german', width:3, curve:20, priority:4, year:1941 },
    { id:'1941-04-06-greece', date:'1941-04-06', dateLabel:'6-4-1941', label:'Đức tiến công Hy Lạp qua Bulgaria', from:'BULGARIA', to:'GREECE', side:'german', width:2.5, curve:18, priority:5, year:1941 },
    { id:'1941-06-22-moscow', date:'1941-06-22', dateLabel:'22-6-1941', label:'Hướng tiến công chủ yếu về Mát-xcơ-va', from:'GERMANY', to:'USSR', side:'german', width:5, curve:-42, priority:1, year:1941, toOffset:{x:130,y:-20}, endLabel:'Mát-xcơ-va' },
    { id:'1941-06-22-leningrad', date:'1941-06-22', dateLabel:'22-6-1941', label:'Hướng tiến công lên Leningrad', from:'GERMANY', to:'USSR', side:'german', width:4.2, curve:66, priority:2, year:1941, toOffset:{x:82,y:-180}, endLabel:'Leningrad' },
    { id:'1941-06-22-kyiv', date:'1941-06-22', dateLabel:'22-6-1941', label:'Hướng tiến công xuống Ukraine', from:'GERMANY', to:'USSR', side:'german', width:3.6, curve:18, priority:3, year:1941, toOffset:{x:125,y:110}, endLabel:'Ki-ép' },

    { id:'1942-06-28-voronezh', date:'1942-06-28', dateLabel:'28-6-1942', label:'Đức mở cuộc tiến công mùa hè, hướng Voronezh', from:'USSR', to:'USSR', side:'german', width:5, curve:-16, priority:1, year:1942, fromOffset:{x:-70,y:10}, toOffset:{x:110,y:30}, endLabel:'Voronezh' },
    { id:'1942-07-23-stalingrad', date:'1942-07-23', dateLabel:'23-7-1942', label:'Hướng tiến công về Stalingrad', from:'USSR', to:'USSR', side:'german', width:4, curve:-12, priority:2, year:1942, fromOffset:{x:110,y:30}, toOffset:{x:178,y:42}, endLabel:'Stalingrad' },
    { id:'1942-07-23-caucasus', date:'1942-07-23', dateLabel:'23-7-1942', label:'Hướng tiến công về Kavkaz', from:'USSR', to:'USSR', side:'german', width:3.2, curve:22, priority:3, year:1942, fromOffset:{x:110,y:30}, toOffset:{x:150,y:150}, endLabel:'Kavkaz' }
  ];

  let mapInitialized = false;
  let mapDocument = null;
  let mapRoot = null;
  let mapLayer = null;
  let arrowLayer = null;
  let countryCenters = new Map();
  let countriesByCategory = new Map();
  let categoriesByCountry = new Map();
  let arrowElements = new Map();
  const selectedCategories = new Set();
  const selectedEvents = new Set();
  let selectedCountryKey = null;
  let soundEnabled = false;
  let audioContext = null;

  function fillOf(path) {
    const style = path.getAttribute('style') || '';
    const match = style.match(/(?:^|;)\s*fill:\s*([^;]+)/i);
    return match ? match[1].trim().toLowerCase() : '';
  }

  function centerInLayer(element) {
    const box = element.getBBox();
    const relative = mapLayer.getCTM().inverse().multiply(element.getCTM());
    const point = new DOMPoint(box.x + box.width / 2, box.y + box.height / 2).matrixTransform(relative);
    return { x:point.x, y:point.y };
  }

  function injectMapStyles() {
    const style = mapDocument.createElementNS('http://www.w3.org/2000/svg','style');
    style.textContent = [
      ':root{--history-territory-outline:#243c42;--history-country-focus:#173c39;--history-focus-stroke:#f7f5e9;--history-arrow-label:#17272a;--history-label-outline:#f5f7f5;--history-arrow-flow:#f8f6ed}',
      '.territory-shape{cursor:pointer;transition:opacity 220ms ease,filter 220ms ease,stroke-width 220ms ease,stroke 220ms ease}',
      '.territory-shape.is-dimmed{opacity:.28;filter:saturate(.48)}',
      '.territory-shape.is-highlighted{opacity:1;stroke:var(--history-territory-outline)!important;stroke-width:2.2!important}',
      '.territory-shape.is-country-focus{stroke:var(--history-focus-stroke)!important;stroke-width:4!important}',
      'text.is-country-label{cursor:pointer;paint-order:stroke;stroke:transparent;stroke-width:0;transition:opacity 220ms ease,fill 220ms ease}',
      'text.is-country-label.is-dimmed{opacity:.36}',
      'text.is-country-label.is-highlighted{opacity:1;font-weight:bold}',
      'text.is-country-label.is-country-focus{fill:var(--history-country-focus)!important;stroke:var(--history-focus-stroke)!important;stroke-width:3!important;font-weight:bold!important}',
      '.attack-arrow{fill:none;stroke-linecap:round;stroke-linejoin:round;opacity:.2;stroke-dasharray:none;transition:opacity 220ms ease,filter 220ms ease}',
      '.attack-arrow.is-active{opacity:1}',
      '.attack-arrow-flow{fill:none;stroke:var(--history-arrow-flow);stroke-width:2.2;stroke-linecap:round;stroke-dasharray:.04 .1;stroke-dashoffset:0;opacity:0;pointer-events:none}',
      '.attack-arrow-flow.is-active{opacity:.9;animation:history-arrow-flow 1.45s linear infinite}',
      '.attack-arrow-label{font-family:Arial,sans-serif;font-size:18px;font-weight:bold;fill:var(--history-arrow-label);stroke:var(--history-label-outline);stroke-width:4px;paint-order:stroke;opacity:.22;transition:opacity 220ms ease}',
      '.attack-arrow-label.is-active{opacity:1}',
      '@keyframes history-arrow-flow{to{stroke-dashoffset:-.17}}',
      '@media(prefers-reduced-motion:reduce){.territory-shape,.attack-arrow,.attack-arrow-label,.attack-arrow-flow{animation:none!important;transition:none!important}.attack-arrow-flow.is-active{display:none}}'
    ].join('');
    mapRoot.appendChild(style);
  }

  function hideSourceArrowsAndLegend() {
    const legendTextIds = [
      'text4093','text4097','text4103','text4114','text4118','text4122',
      'text4134','text4138','text4142','text4146'
    ];
    legendTextIds.forEach(id => {
      const element = mapDocument.getElementById(id);
      if (element) element.style.display = 'none';
    });

    ['path4126','path4128','path4130','path4132'].forEach(id => {
      const element = mapDocument.getElementById(id);
      if (element) element.style.display = 'none';
    });

    const arrowFills = new Set([
      '#a01a1e','#ae731f','#92862a','#928731','#9f292c',
      'url(#lineargradient26928)','url(#lineargradient24982)','url(#lineargradient6094)'
    ]);

    mapDocument.querySelectorAll('path').forEach(path => {
      const fill = fillOf(path);
      const style = path.getAttribute('style') || '';
      const stroke = (style.match(/(?:^|;)\s*stroke:\s*([^;]+)/i) || [,''])[1].trim().toLowerCase();
      if ((fill === 'none' && stroke === '#787878') || arrowFills.has(fill)) {
        path.style.display = 'none';
      }
    });
  }

  function translateMapLabels() {
    mapDocument.querySelectorAll('text').forEach(element => {
      const original = element.textContent.replace(/\s+/g,' ').trim();
      const key = original.toUpperCase().replace(/\s+/g,' ').replace('UNITEDKINGDOM','UNITED KINGDOM');
      if (translations[key]) {
        element.textContent = translations[key];
        element.setAttribute('data-country-key',key);
        element.classList.add('is-country-label');
      } else if (placeTranslations[original]) {
        element.textContent = placeTranslations[original];
      }
    });
  }

  function buildCountryGroups() {
    const categoryFills = new Set(categories.map(item => item.fill));
    const labels = [...mapDocument.querySelectorAll('text[data-country-key]')].map(element => ({
      key:element.getAttribute('data-country-key'),
      element,
      center:centerInLayer(element)
    }));

    const groups = new Map(categories.map(item => [item.fill,new Map()]));
    const paths = [...mapDocument.querySelectorAll('path')].filter(path => {
      const fill = fillOf(path);
      if (!categoryFills.has(fill) || path.style.display === 'none') return false;
      try {
        const box = path.getBBox();
        const center = centerInLayer(path);
        return box.width * box.height > 1 && center.x > -20 && center.x < 1250 && center.y > -20 && center.y < 1035;
      } catch {
        return false;
      }
    });

    paths.forEach(path => {
      const center = centerInLayer(path);
      let nearest = null;
      let nearestDistance = Infinity;
      labels.forEach(label => {
        const distance = Math.hypot(center.x - label.center.x, center.y - label.center.y);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = label;
        }
      });
      if (!nearest || nearestDistance > 245) return;

      const fill = fillOf(path);
      const group = groups.get(fill);
      if (!group.has(nearest.key)) {
        group.set(nearest.key,{
          key:nearest.key,
          name:translations[nearest.key],
          label:nearest.element,
          paths:[]
        });
      }
      const country = group.get(nearest.key);
      if (!country.paths.includes(path)) country.paths.push(path);
      path.classList.add('territory-shape');
      path.setAttribute('data-country-key',nearest.key);
      path.setAttribute('data-category',fill);
    });

    groups.forEach((group,fill) => {
      const category = categories.find(item => item.fill === fill);
      const rank = new Map((category?.order || []).map((key,index) => [key,index]));
      const countries = [...group.values()].sort((a,b) => {
        const ar = rank.has(a.key) ? rank.get(a.key) : 100;
        const br = rank.has(b.key) ? rank.get(b.key) : 100;
        return ar - br || a.name.localeCompare(b.name,'vi');
      });
      group.clear();
      countries.forEach(country => group.set(country.key,country));
    });

    countriesByCategory = groups;
    categoriesByCountry = new Map();
    groups.forEach((group,fill) => group.forEach((country,key) => {
      if (!categoriesByCountry.has(key)) categoriesByCountry.set(key,new Set());
      categoriesByCountry.get(key).add(fill);
    }));
    countryCenters = new Map(labels.map(label => [label.key,label.center]));

    const mappedKeys = new Set([...groups.values()].flatMap(group => [...group.keys()]));
    labels.forEach(label => {
      if (!mappedKeys.has(label.key)) return;
      label.element.setAttribute('tabindex','0');
      label.element.setAttribute('role','button');
      label.element.setAttribute('aria-label',translations[label.key]);
      label.element.addEventListener('click',() => selectCountryFromMap(label.key));
      label.element.addEventListener('keydown',event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectCountryFromMap(label.key);
        }
      });
    });

    paths.forEach(path => {
      path.addEventListener('click',() => {
        const key = path.getAttribute('data-country-key');
        if (key) selectCountryFromMap(key);
      });
    });

    applyTerritoryState();
  }

  function renderCountryList() {
    countryList.replaceChildren();
    const countries = [];
    selectedCategories.forEach(fill => {
      const group = countriesByCategory.get(fill);
      if (group) countries.push(...group.values());
    });

    const unique = new Map(countries.map(country => [country.key,country]));
    [...unique.values()].forEach(country => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = country.name;
      button.dataset.country = country.key;
      button.setAttribute('aria-pressed',String(selectedCountryKey === country.key));
      button.classList.toggle('is-current',selectedCountryKey === country.key);
      button.addEventListener('click',() => {
        selectedCountryKey = selectedCountryKey === country.key ? null : country.key;
        applyTerritoryState();
        renderCountryList();
        playSound('country');
      });
      countryList.appendChild(button);
    });
  }

  function applyTerritoryState() {
    const hasSelection = selectedCategories.size > 0;
    mapDocument.querySelectorAll('.territory-shape').forEach(path => {
      const selected = selectedCategories.has(path.getAttribute('data-category'));
      const focused = path.getAttribute('data-country-key') === selectedCountryKey;
      path.classList.toggle('is-dimmed',hasSelection && !selected);
      path.classList.toggle('is-highlighted',selected);
      path.classList.toggle('is-country-focus',focused);
    });

    mapDocument.querySelectorAll('text.is-country-label').forEach(label => {
      const key = label.getAttribute('data-country-key');
      const categoryFills = categoriesByCountry.get(key) || new Set();
      const selected = [...categoryFills].some(fill => selectedCategories.has(fill));
      label.classList.toggle('is-dimmed',hasSelection && !selected);
      label.classList.toggle('is-highlighted',selected);
      label.classList.toggle('is-country-focus',key === selectedCountryKey);
    });

    document.querySelectorAll('.territory-choice').forEach(button => {
      const selected = selectedCategories.has(button.dataset.category);
      button.classList.toggle('is-selected',selected);
      button.setAttribute('aria-pressed',String(selected));
    });
  }

  function toggleCategory(fill) {
    if (selectedCategories.has(fill)) {
      selectedCategories.delete(fill);
      if (selectedCountryKey && countriesByCategory.get(fill)?.has(selectedCountryKey)) selectedCountryKey = null;
    } else {
      selectedCategories.add(fill);
    }
    applyTerritoryState();
    renderCountryList();
    playSound('country');
  }

  function selectCountryFromMap(key) {
    for (const [fill,group] of countriesByCategory.entries()) {
      if (!group.has(key)) continue;
      selectedCategories.add(fill);
      selectedCountryKey = key;
      applyTerritoryState();
      renderCountryList();
      playSound('country');
      return;
    }
  }

  function addMarker(defs,id,color) {
    const marker = mapDocument.createElementNS('http://www.w3.org/2000/svg','marker');
    marker.setAttribute('id',id);
    marker.setAttribute('markerWidth','7');
    marker.setAttribute('markerHeight','7');
    marker.setAttribute('refX','6');
    marker.setAttribute('refY','3.5');
    marker.setAttribute('orient','auto');
    marker.setAttribute('markerUnits','strokeWidth');
    const shape = mapDocument.createElementNS('http://www.w3.org/2000/svg','path');
    shape.setAttribute('d','M0 0 L7 3.5 L0 7 Z');
    shape.setAttribute('fill',color);
    marker.appendChild(shape);
    defs.appendChild(marker);
  }

  function setupArrowLayer() {
    const defs = mapDocument.querySelector('defs') || mapDocument.createElementNS('http://www.w3.org/2000/svg','defs');
    if (!defs.parentNode) mapRoot.insertBefore(defs,mapRoot.firstChild);
    addMarker(defs,'history-arrow-german',arrowColors.german);
    addMarker(defs,'history-arrow-soviet',arrowColors.soviet);
    addMarker(defs,'history-arrow-italian',arrowColors.italian);

    arrowLayer = mapDocument.createElementNS('http://www.w3.org/2000/svg','g');
    arrowLayer.setAttribute('id','history-war-arrows');
    arrowLayer.setAttribute('aria-label','Hướng tiến công theo mốc sự kiện');
    mapLayer.appendChild(arrowLayer);

    attackEvents.forEach(eventData => {
      const arrow = arrowPath(eventData);
      if (!arrow) return;
      arrow.path.dataset.eventId = eventData.id;
      arrowLayer.appendChild(arrow.path);
      arrowLayer.appendChild(arrow.flowPath);
      if (arrow.label) {
        arrow.label.dataset.eventId = eventData.id;
        arrowLayer.appendChild(arrow.label);
      }
      arrowElements.set(eventData.id,arrow);
    });
    applyArrowState();
  }

  function arrowPath(eventData) {
    const startBase = countryCenters.get(eventData.from);
    const endBase = countryCenters.get(eventData.to);
    if (!startBase || !endBase) return null;

    const start = {x:startBase.x + (eventData.fromOffset?.x || 0),y:startBase.y + (eventData.fromOffset?.y || 0)};
    const end = {x:endBase.x + (eventData.toOffset?.x || 0),y:endBase.y + (eventData.toOffset?.y || 0)};
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const length = Math.max(1,Math.hypot(dx,dy));
    const normal = {x:-dy/length,y:dx/length};
    const curve = eventData.curve || 0;
    const c1 = {x:start.x + dx * .32 + normal.x * curve,y:start.y + dy * .32 + normal.y * curve};
    const c2 = {x:start.x + dx * .7 + normal.x * curve,y:start.y + dy * .7 + normal.y * curve};

    const path = mapDocument.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('class','attack-arrow');
    path.setAttribute('d','M ' + start.x + ' ' + start.y + ' C ' + c1.x + ' ' + c1.y + ', ' + c2.x + ' ' + c2.y + ', ' + end.x + ' ' + end.y);
    path.setAttribute('pathLength','1');
    path.setAttribute('stroke-width',String(eventData.width));
    path.setAttribute('stroke',arrowColors[eventData.side]);
    path.setAttribute('marker-end','url(#history-arrow-' + eventData.side + ')');
    path.setAttribute('aria-label',eventData.dateLabel + ': ' + eventData.label);

    const flowPath = path.cloneNode(false);
    flowPath.setAttribute('class','attack-arrow-flow');
    flowPath.removeAttribute('marker-end');
    flowPath.setAttribute('stroke-width',String(Math.max(1.6,eventData.width * .42)));

    let label = null;
    if (eventData.endLabel) {
      label = mapDocument.createElementNS('http://www.w3.org/2000/svg','text');
      label.setAttribute('class','attack-arrow-label');
      label.setAttribute('x',String(end.x + 12));
      label.setAttribute('y',String(end.y - 12));
      label.textContent = eventData.endLabel;
    }
    return {path,flowPath,label};
  }

  function renderEventList() {
    eventList.replaceChildren();
    const years = [...new Set(attackEvents.map(item => item.year))].sort((a,b) => a-b);

    years.forEach(year => {
      const groupItem = document.createElement('li');
      groupItem.className = 'event-year';
      const heading = document.createElement('h3');
      heading.textContent = String(year);
      const list = document.createElement('ol');
      const events = attackEvents.filter(item => item.year === year).sort((a,b) => a.date.localeCompare(b.date) || a.priority - b.priority);

      events.forEach(eventData => {
        const item = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'event-choice';
        button.dataset.eventId = eventData.id;
        button.setAttribute('aria-pressed',String(selectedEvents.has(eventData.id)));
        button.classList.toggle('is-selected',selectedEvents.has(eventData.id));

        const date = document.createElement('time');
        date.dateTime = eventData.date;
        date.textContent = eventData.dateLabel;
        const label = document.createElement('span');
        label.textContent = eventData.label;
        button.append(date,label);
        button.addEventListener('click',() => toggleEvent(eventData.id));
        item.appendChild(button);
        list.appendChild(item);
      });

      groupItem.append(heading,list);
      eventList.appendChild(groupItem);
    });
  }

  function applyArrowState() {
    arrowElements.forEach((arrow,id) => {
      const selected = selectedEvents.has(id);
      arrow.path.classList.toggle('is-active',selected);
      arrow.path.classList.toggle('is-dimmed',selectedEvents.size > 0 && !selected);
      arrow.flowPath.classList.toggle('is-active',selected);
      if (arrow.label) {
        arrow.label.classList.toggle('is-active',selected);
        arrow.label.classList.toggle('is-dimmed',selectedEvents.size > 0 && !selected);
      }
    });

    eventList.querySelectorAll('.event-choice').forEach(button => {
      const selected = selectedEvents.has(button.dataset.eventId);
      button.classList.toggle('is-selected',selected);
      button.setAttribute('aria-pressed',String(selected));
    });
  }

  function toggleEvent(id) {
    if (selectedEvents.has(id)) selectedEvents.delete(id);
    else selectedEvents.add(id);
    applyArrowState();
    playSound('event');
  }

  function playSound(kind) {
    if (!soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      audioContext ||= new AudioContextClass();
      if (audioContext.state === 'suspended') audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(kind === 'event' ? 560 : 420,now);
      oscillator.frequency.exponentialRampToValueAtTime(kind === 'event' ? 760 : 520,now + .075);
      gain.gain.setValueAtTime(.0001,now);
      gain.gain.exponentialRampToValueAtTime(.045,now + .012);
      gain.gain.exponentialRampToValueAtTime(.0001,now + .12);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + .13);
    } catch {
      soundEnabled = false;
      soundToggle.setAttribute('aria-pressed','false');
      soundToggle.textContent = 'Âm thanh tắt';
    }
  }

  function initializeMap() {
    if (mapInitialized) return;
    mapDocument = mapObject.contentDocument;
    if (!mapDocument) {
      mapStatus.textContent = 'Không tải được lược đồ';
      return;
    }

    mapRoot = mapDocument.documentElement;
    mapRoot.setAttribute('viewBox','0 0 1255.7856 1075.4692');
    mapRoot.setAttribute('preserveAspectRatio','xMidYMid meet');
    mapLayer = mapDocument.getElementById('layer1');
    if (!mapLayer) {
      mapStatus.textContent = 'Không xác định được lớp bản đồ';
      return;
    }

    mapInitialized = true;
    injectMapStyles();
    hideSourceArrowsAndLegend();
    translateMapLabels();
    buildCountryGroups();
    setupArrowLayer();
    renderEventList();
    mapStatus.hidden = true;

    document.querySelectorAll('.territory-choice').forEach(button => {
      button.addEventListener('click',() => toggleCategory(button.dataset.category));
    });

    soundToggle.addEventListener('click',() => {
      soundEnabled = !soundEnabled;
      soundToggle.setAttribute('aria-pressed',String(soundEnabled));
      soundToggle.textContent = soundEnabled ? 'Âm thanh bật' : 'Âm thanh tắt';
      if (soundEnabled) playSound('event');
    });
  }

  mapObject.addEventListener('load',initializeMap);
  mapObject.addEventListener('error',() => {
    mapStatus.textContent = 'Không tải được lược đồ';
  });
  if (mapObject.contentDocument?.documentElement) initializeMap();
})();
