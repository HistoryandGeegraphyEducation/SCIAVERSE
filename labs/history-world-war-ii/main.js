(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const mapObject = byId('mapObject');
  const mapStatus = byId('mapStatus');
  const countryList = byId('countryList');
  const eventList = byId('eventList');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const categories = [
    { fill:'#df4a4d', order:['GERMANY'] },
    { fill:'#cdc045', order:['POLAND','FRANCE','NETHERLANDS','BELGIUM','NORWAY','DENMARK','YUGOSLAVIA','GREECE'] },
    { fill:'#ce974a', order:['ITALY','ROMANIA','HUNGARY','SLOVAKIA','BULGARIA','FINLAND','ALBANIA'] },
    { fill:'#afa239', order:['ESTONIA','LATVIA','LITHUANIA'] },
    { fill:'#82bd59', order:['UNITED KINGDOM','USSR'] },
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

  const attackEvents = {
    1939: [
      { date:'1-9-1939', label:'Đức tấn công Ba Lan', from:'GERMANY', to:'POLAND', side:'german', width:5, curve:-28, priority:1 },
      { date:'17-9-1939', label:'Liên Xô tiến vào miền đông Ba Lan', from:'USSR', to:'POLAND', side:'soviet', width:3.7, curve:24, priority:2 }
    ],
    1940: [
      { date:'9-4-1940', label:'Đức tấn công Na Uy', from:'GERMANY', to:'NORWAY', side:'german', width:4.4, curve:36, priority:1 },
      { date:'9-4-1940', label:'Đức chiếm Đan Mạch', from:'GERMANY', to:'DENMARK', side:'german', width:3.8, curve:-10, priority:2 },
      { date:'10-5-1940', label:'Đức tiến công Tây Âu, hướng chủ yếu vào Pháp', from:'GERMANY', to:'FRANCE', side:'german', width:5, curve:-18, priority:3 },
      { date:'10-5-1940', label:'Hướng tiến công vào Hà Lan', from:'GERMANY', to:'NETHERLANDS', side:'german', width:3.2, curve:-16, priority:4 },
      { date:'10-5-1940', label:'Hướng tiến công vào Bỉ', from:'GERMANY', to:'BELGIUM', side:'german', width:2.6, curve:20, priority:5 },
      { date:'28-10-1940', label:'Italia tấn công Hy Lạp từ Albania', from:'ALBANIA', to:'GREECE', side:'italian', width:2.3, curve:18, priority:6 }
    ],
    1941: [
      { date:'6-4-1941', label:'Đức và đồng minh tiến công Nam Tư', from:'GERMANY', to:'YUGOSLAVIA', side:'german', width:3, curve:20, priority:1 },
      { date:'6-4-1941', label:'Đức tiến công Hy Lạp qua Bulgaria', from:'BULGARIA', to:'GREECE', side:'german', width:2.5, curve:18, priority:2 },
      { date:'22-6-1941', label:'Hướng tiến công chủ yếu về Mát-xcơ-va', from:'GERMANY', to:'USSR', side:'german', width:5, curve:-42, priority:3, toOffset:{x:130,y:-20}, endLabel:'Mát-xcơ-va' },
      { date:'22-6-1941', label:'Hướng tiến công lên Leningrad', from:'GERMANY', to:'USSR', side:'german', width:4.2, curve:66, priority:4, toOffset:{x:82,y:-180}, endLabel:'Leningrad' },
      { date:'22-6-1941', label:'Hướng tiến công xuống Ukraine', from:'GERMANY', to:'USSR', side:'german', width:3.6, curve:18, priority:5, toOffset:{x:125,y:110}, endLabel:'Ki-ép' }
    ],
    1942: [
      { date:'28-6-1942', label:'Đức mở cuộc tiến công mùa hè, hướng Voronezh', from:'USSR', to:'USSR', side:'german', width:5, curve:-16, priority:1, fromOffset:{x:-70,y:10}, toOffset:{x:110,y:30}, endLabel:'Voronezh' },
      { date:'23-7-1942', label:'Hướng tiến công về Stalingrad', from:'USSR', to:'USSR', side:'german', width:4, curve:-12, priority:2, fromOffset:{x:110,y:30}, toOffset:{x:178,y:42}, endLabel:'Stalingrad' },
      { date:'23-7-1942', label:'Hướng tiến công về Kavkaz', from:'USSR', to:'USSR', side:'german', width:3.2, curve:22, priority:3, fromOffset:{x:110,y:30}, toOffset:{x:150,y:150}, endLabel:'Kavkaz' }
    ]
  };

  let mapInitialized = false;
  let mapDocument = null;
  let mapRoot = null;
  let mapLayer = null;
  let arrowLayer = null;
  let countryCenters = new Map();
  let countriesByCategory = new Map();
  let activeCategory = null;
  let sequenceTimer = 0;
  let arrowTimers = [];

  function fillOf(path) {
    const style = path.getAttribute('style') || '';
    const match = style.match(/(?:^|;)\s*fill:\s*([^;]+)/i);
    return match ? match[1].trim().toLowerCase() : '';
  }

  function centerInLayer(element) {
    const box = element.getBBox();
    const relative = mapLayer.getCTM().inverse().multiply(element.getCTM());
    const point = new DOMPoint(box.x + box.width / 2, box.y + box.height / 2).matrixTransform(relative);
    return { x:point.x, y:point.y, area:Math.max(1,box.width * box.height) };
  }

  function injectMapStyles() {
    const style = mapDocument.createElementNS(SVG_NS,'style');
    style.textContent = [
      '#layer1>path{stroke:#8da0a4!important;stroke-width:1.05px!important;stroke-linejoin:round!important}',
      '#rect4234{fill:#e5eef0!important}',
      '#layer1 text{font-family:Arial,sans-serif;fill:#23383d}',
      '.territory-shape{cursor:pointer;transition:opacity 180ms ease,filter 180ms ease,stroke-width 180ms ease}',
      '.territory-shape.is-muted{opacity:.18}',
      '.territory-shape.is-revealed{opacity:1;stroke:#315d58!important;stroke-width:2.2!important}',
      '.territory-shape.is-current{opacity:1;stroke:#183f3b!important;stroke-width:3.8!important;filter:brightness(1.08)}',
      'text.is-country-label{cursor:pointer;paint-order:stroke;stroke:transparent;stroke-width:0}',
      'text.is-country-label.is-muted{opacity:.28}',
      'text.is-country-label.is-current{fill:#0d5b52!important;stroke:#f7faf8!important;stroke-width:3!important;font-weight:bold!important}',
      '.attack-arrow{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;opacity:0;transition:stroke-dashoffset 760ms cubic-bezier(.2,.75,.25,1),opacity 180ms ease}',
      '.attack-arrow.is-visible{stroke-dashoffset:0;opacity:1}',
      '.attack-arrow-label{font-family:Arial,sans-serif;font-size:18px;font-weight:bold;fill:#17272a;stroke:#f5f7f5;stroke-width:4px;paint-order:stroke;opacity:0}',
      '.attack-arrow-label.is-visible{opacity:1}',
      '@media(prefers-reduced-motion:reduce){.territory-shape,.attack-arrow,.attack-arrow-label{transition:none!important}}'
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
    const categoryByFill = new Map(categories.map(item => [item.fill,item]));
    const labels = [...mapDocument.querySelectorAll('text[data-country-key]')].map(element => ({
      key:element.getAttribute('data-country-key'),
      element,
      center:centerInLayer(element)
    }));
    const candidates = new Map();
    const paths = [...mapDocument.querySelectorAll('#layer1>path')].filter(path => {
      const fill = fillOf(path);
      if (!categoryByFill.has(fill) || path.style.display === 'none') return false;
      try {
        const box = path.getBBox();
        return box.width * box.height > 1;
      } catch {
        return false;
      }
    });

    paths.forEach(path => {
      const shape = centerInLayer(path);
      let nearest = null;
      let nearestDistance = Infinity;
      labels.forEach(label => {
        const distance = Math.hypot(shape.x - label.center.x,shape.y - label.center.y);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = label;
        }
      });
      if (!nearest || nearestDistance > 245) return;

      const fill = fillOf(path);
      const countryCandidates = candidates.get(nearest.key) || new Map();
      const entry = countryCandidates.get(fill) || { area:0, paths:[] };
      entry.area += shape.area;
      entry.paths.push(path);
      countryCandidates.set(fill,entry);
      candidates.set(nearest.key,countryCandidates);
    });

    const groups = new Map(categories.map(item => [item.fill,new Map()]));
    candidates.forEach((fillCandidates,key) => {
      const permitted = categories.filter(category => category.order.includes(key));
      if (!permitted.length) return;
      let winner = null;
      let winnerArea = -1;
      permitted.forEach(category => {
        const candidate = fillCandidates.get(category.fill);
        if (candidate && candidate.area > winnerArea) {
          winner = { category, candidate };
          winnerArea = candidate.area;
        }
      });
      if (!winner) return;

      const label = labels.find(item => item.key === key)?.element;
      if (!label) return;
      const country = {
        key,
        name:translations[key] || key,
        label,
        paths:winner.candidate.paths
      };
      groups.get(winner.category.fill).set(key,country);
      country.paths.forEach(path => {
        path.classList.add('territory-shape');
        path.setAttribute('data-country-key',key);
        path.setAttribute('data-category',winner.category.fill);
        path.addEventListener('click',() => selectCountryFromMap(key));
      });
    });

    groups.forEach((group,fill) => {
      const order = new Map(categories.find(item => item.fill === fill).order.map((key,index) => [key,index]));
      const sorted = [...group.values()].sort((a,b) => order.get(a.key) - order.get(b.key));
      group.clear();
      sorted.forEach(country => group.set(country.key,country));
    });

    countriesByCategory = groups;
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
  }

  function clearTerritoryClasses() {
    mapDocument.querySelectorAll('.territory-shape').forEach(path => {
      path.classList.remove('is-muted','is-revealed','is-current');
    });
    mapDocument.querySelectorAll('text.is-country-label').forEach(label => {
      label.classList.remove('is-muted','is-current');
      label.setAttribute('aria-pressed','false');
    });
  }

  function stopCountrySequence() {
    if (sequenceTimer) window.clearTimeout(sequenceTimer);
    sequenceTimer = 0;
  }

  function setCurrentCountry(country,revealed) {
    if (!country) return;
    mapDocument.querySelectorAll('.territory-shape').forEach(path => {
      path.classList.add('is-muted');
      path.classList.remove('is-current','is-revealed');
    });
    mapDocument.querySelectorAll('text.is-country-label').forEach(label => {
      label.classList.add('is-muted');
      label.classList.remove('is-current');
      label.setAttribute('aria-pressed','false');
    });

    const group = countriesByCategory.get(activeCategory);
    if (group) {
      group.forEach(item => {
        if (revealed.has(item.key)) {
          item.paths.forEach(path => {
            path.classList.remove('is-muted');
            path.classList.add('is-revealed');
          });
          item.label.classList.remove('is-muted');
        }
      });
    }

    country.paths.forEach(path => {
      path.classList.remove('is-muted','is-revealed');
      path.classList.add('is-current');
    });
    country.label.classList.remove('is-muted');
    country.label.classList.add('is-current');
    country.label.setAttribute('aria-pressed','true');

    countryList.querySelectorAll('button').forEach(button => {
      const selected = button.dataset.country === country.key;
      button.classList.toggle('is-current',selected);
      button.setAttribute('aria-pressed',String(selected));
    });
  }

  function selectCategory(fill) {
    stopCountrySequence();
    activeCategory = fill;
    const group = countriesByCategory.get(fill);
    const countries = group ? [...group.values()] : [];
    document.querySelectorAll('.territory-choice').forEach(button => {
      const selected = button.dataset.category === fill;
      button.classList.toggle('is-selected',selected);
      button.setAttribute('aria-pressed',String(selected));
    });

    clearTerritoryClasses();
    countryList.replaceChildren();
    countries.forEach(country => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = country.name;
      button.dataset.country = country.key;
      button.setAttribute('aria-pressed','false');
      button.addEventListener('click',() => {
        stopCountrySequence();
        setCurrentCountry(country,new Set([country.key]));
      });
      countryList.appendChild(button);
    });

    if (!countries.length) return;
    const revealed = new Set();
    const step = index => {
      if (index >= countries.length) return;
      const country = countries[index];
      revealed.add(country.key);
      setCurrentCountry(country,revealed);
      if (!reducedMotion.matches && index < countries.length - 1) {
        sequenceTimer = window.setTimeout(() => step(index + 1),620);
      } else if (reducedMotion.matches) {
        countries.forEach(item => revealed.add(item.key));
        setCurrentCountry(countries[countries.length - 1],revealed);
      }
    };
    step(0);
  }

  function selectCountryFromMap(key) {
    let foundCategory = null;
    let country = null;
    for (const [fill,group] of countriesByCategory.entries()) {
      if (group.has(key)) {
        foundCategory = fill;
        country = group.get(key);
        break;
      }
    }
    if (!country) return;
    if (activeCategory !== foundCategory) selectCategory(foundCategory);
    stopCountrySequence();
    setCurrentCountry(country,new Set([key]));
  }

  function addMarker(defs,id,color) {
    const marker = mapDocument.createElementNS(SVG_NS,'marker');
    marker.setAttribute('id',id);
    marker.setAttribute('markerWidth','7');
    marker.setAttribute('markerHeight','7');
    marker.setAttribute('refX','6');
    marker.setAttribute('refY','3.5');
    marker.setAttribute('orient','auto');
    marker.setAttribute('markerUnits','strokeWidth');
    const shape = mapDocument.createElementNS(SVG_NS,'path');
    shape.setAttribute('d','M0 0 L7 3.5 L0 7 Z');
    shape.setAttribute('fill',color);
    marker.appendChild(shape);
    defs.appendChild(marker);
  }

  function setupArrowLayer() {
    const defs = mapDocument.querySelector('defs') || mapDocument.createElementNS(SVG_NS,'defs');
    if (!defs.parentNode) mapRoot.insertBefore(defs,mapRoot.firstChild);
    addMarker(defs,'history-arrow-german','#9d403b');
    addMarker(defs,'history-arrow-soviet','#947b3d');
    addMarker(defs,'history-arrow-italian','#9a6d43');

    arrowLayer = mapDocument.createElementNS(SVG_NS,'g');
    arrowLayer.setAttribute('id','history-war-arrows');
    arrowLayer.setAttribute('aria-label','Hướng tiến công theo năm');
    mapLayer.appendChild(arrowLayer);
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

    const path = mapDocument.createElementNS(SVG_NS,'path');
    path.setAttribute('class','attack-arrow');
    path.setAttribute('d','M ' + start.x + ' ' + start.y + ' C ' + c1.x + ' ' + c1.y + ', ' + c2.x + ' ' + c2.y + ', ' + end.x + ' ' + end.y);
    path.setAttribute('pathLength','1');
    path.setAttribute('stroke-width',String(eventData.width));
    path.setAttribute('stroke',eventData.side === 'soviet' ? '#947b3d' : eventData.side === 'italian' ? '#9a6d43' : '#9d403b');
    path.setAttribute('marker-end','url(#history-arrow-' + eventData.side + ')');
    path.style.strokeDasharray = '1';
    path.style.strokeDashoffset = '1';
    path.setAttribute('aria-label',eventData.date + ': ' + eventData.label);

    let label = null;
    if (eventData.endLabel) {
      label = mapDocument.createElementNS(SVG_NS,'text');
      label.setAttribute('class','attack-arrow-label');
      label.setAttribute('x',String(end.x + 12));
      label.setAttribute('y',String(end.y - 12));
      label.textContent = eventData.endLabel;
    }
    return {path,label};
  }

  function clearArrowTimers() {
    arrowTimers.forEach(timer => window.clearTimeout(timer));
    arrowTimers = [];
  }

  function dateKey(value) {
    const [day,month,year] = value.split('-').map(Number);
    return year * 10000 + month * 100 + day;
  }

  function renderYear(year) {
    clearArrowTimers();
    if (arrowLayer) arrowLayer.replaceChildren();

    document.querySelectorAll('.year-controls button').forEach(button => {
      const selected = button.dataset.year === String(year);
      button.classList.toggle('is-selected',selected);
      button.setAttribute('aria-pressed',String(selected));
    });

    const events = [...(attackEvents[year] || [])].sort((a,b) => dateKey(a.date) - dateKey(b.date) || a.priority - b.priority);
    eventList.replaceChildren();
    events.forEach(eventData => {
      const item = document.createElement('li');
      const date = document.createElement('time');
      date.textContent = eventData.date;
      const label = document.createElement('span');
      label.textContent = eventData.label;
      item.append(date,label);
      eventList.appendChild(item);
    });

    events.forEach((eventData,index) => {
      const arrow = arrowPath(eventData);
      if (!arrow) return;
      arrowLayer.appendChild(arrow.path);
      if (arrow.label) arrowLayer.appendChild(arrow.label);
      if (reducedMotion.matches) {
        arrow.path.classList.add('is-visible');
        arrow.path.style.strokeDashoffset = '0';
        if (arrow.label) arrow.label.classList.add('is-visible');
      } else {
        const timer = window.setTimeout(() => {
          arrow.path.classList.add('is-visible');
          arrow.path.style.strokeDashoffset = '0';
          if (arrow.label) arrow.label.classList.add('is-visible');
        },index * 540 + 80);
        arrowTimers.push(timer);
      }
    });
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
    mapStatus.hidden = true;

    document.querySelectorAll('.territory-choice').forEach(button => {
      button.addEventListener('click',() => selectCategory(button.dataset.category));
    });
    document.querySelectorAll('.year-controls button').forEach(button => {
      button.addEventListener('click',() => renderYear(Number(button.dataset.year)));
    });
    renderYear(1939);
  }

  mapObject.addEventListener('load',initializeMap);
  mapObject.addEventListener('error',() => {
    mapStatus.textContent = 'Không tải được lược đồ';
  });
  if (mapObject.contentDocument?.documentElement) initializeMap();

  window.addEventListener('pagehide',() => {
    stopCountrySequence();
    clearArrowTimers();
  },{once:true});
})();