(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const mapObject = byId('mapObject');
  const mapStatus = byId('mapStatus');
  const territorySelect = byId('territorySelect');
  const eventSelect = byId('eventSelect');
  const soundToggle = byId('soundToggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const arrowColors = { german:'#202625', soviet:'#202625', italian:'#202625' };

  const categories = [
    { fill:'#a9c98e', name:'Các nước trung lập', keys:['SWEDEN','SWITZERLAND','TÜRKIYE'] },
    { fill:'#efb17e', name:'Những vùng bị chiếm đóng', keys:['POLAND','FRANCE','NETHERLANDS','BELGIUM','NORWAY','DENMARK','YUGOSLAVIA','GREECE','ROMANIA','BULGARIA','SLOVAKIA','HUNGARY'] },
    { fill:'#9da3a5', name:'Đức, Italia và các quốc gia đồng minh', keys:['GERMANY','ITALY','FINLAND','ALBANIA','AUSTRIA','CZECHOSLOVAKIA'] },
    { fill:'#f0dc83', name:'Các quốc gia không liên quan đến chiến trường chính', keys:['USSR','SPAIN','PORTUGAL','UNITED KINGDOM','IRELAND'] }
  ];

  const translations = {
    GERMANY:'Đức', USSR:'Liên Xô', FRANCE:'Pháp', SPAIN:'Tây Ban Nha', SWITZERLAND:'Thụy Sĩ', AUSTRIA:'Áo', CZECHOSLOVAKIA:'Tiệp Khắc',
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

    { id:'1940-04-09-norway-land', date:'1940-04-09', dateLabel:'9-4-1940', label:'Đức tiến công Na Uy trên bộ', from:'GERMANY', to:'NORWAY', side:'german', width:4.4, curve:36, priority:2, year:1940, routeType:'land' },
    { id:'1940-04-09-norway-sea', date:'1940-04-09', dateLabel:'9-4-1940', label:'Hạm đội Đức đổ bộ lên bờ biển Na Uy', from:'DENMARK', to:'NORWAY', side:'german', width:5.2, curve:-78, priority:1, year:1940, routeType:'sea', fromOffset:{x:-28,y:-12}, toOffset:{x:-12,y:42}, endLabel:'Bờ biển Na Uy' },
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
      ':root{--history-territory-outline:#293c34;--history-country-focus:#173c39;--history-focus-stroke:#fffdf5;--history-arrow-label:#202625;--history-label-outline:#f5f7f5;--history-arrow-flow:#202625}',
      '.territory-shape{cursor:pointer;transition:opacity 200ms ease,filter 200ms ease,stroke-width 200ms ease,stroke 200ms ease}',
      '.territory-shape.is-dimmed{opacity:.7}',
      '.territory-shape.is-highlighted{opacity:1;stroke:var(--history-territory-outline)!important;stroke-width:2.4!important;filter:brightness(1.05)}',
      '.territory-shape.is-country-focus{stroke:var(--history-focus-stroke)!important;stroke-width:4!important}',
      'text.is-country-label{cursor:pointer;paint-order:stroke;stroke:transparent;stroke-width:0;transition:opacity 200ms ease,fill 200ms ease}',
      'text.is-country-label.is-dimmed{opacity:.62}',
      'text.is-country-label.is-highlighted{opacity:1;font-weight:bold}',
      'text.is-country-label.is-country-focus{fill:var(--history-country-focus)!important;stroke:var(--history-focus-stroke)!important;stroke-width:3!important;font-weight:bold!important}',
      '.attack-arrow{fill:none;stroke:#202625;stroke-linecap:round;stroke-linejoin:round;opacity:1;stroke-dasharray:1;stroke-dashoffset:0;display:none}',
      '.attack-arrow.is-active{display:inline;animation:history-arrow-draw 720ms cubic-bezier(.2,.7,.2,1) both}',
      '.attack-arrow-flow{display:none;fill:none;stroke:#fff7df;stroke-width:2.1;stroke-linecap:round;stroke-dasharray:3 13;opacity:0}',
      '.attack-arrow-flow.is-active{display:inline;opacity:1;animation:history-arrow-flow 1.35s linear infinite}',
      '.attack-arrow-label{display:none;font-family:Arial,sans-serif;font-size:17px;font-weight:bold;fill:var(--history-arrow-label);stroke:var(--history-label-outline);stroke-width:4px;paint-order:stroke}',
      '.attack-arrow-label.is-active{display:inline}',
      '.historical-border{fill:none!important;stroke:#45413b!important;stroke-width:2.1!important;stroke-dasharray:none!important;opacity:1!important;pointer-events:none}',
      'text.is-country-label{transition:opacity 180ms ease,fill 180ms ease}',
      'text.is-country-label.is-hidden-context{display:none}',
      '@keyframes history-arrow-draw{from{stroke-dasharray:0 1}to{stroke-dasharray:1 0}}',
      '@keyframes history-arrow-flow{to{stroke-dashoffset:-32}}',
      '@media(prefers-reduced-motion:reduce){.territory-shape,.attack-arrow,.attack-arrow-label,.attack-arrow-flow{animation:none!important;transition:none!important}}'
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

    const borderPaths = [];
    mapDocument.querySelectorAll('path').forEach(path => {
      const fill = fillOf(path);
      const style = path.getAttribute('style') || '';
      const stroke = (style.match(/(?:^|;)\s*stroke:\s*([^;]+)/i) || [,''])[1].trim().toLowerCase();
      if (arrowFills.has(fill)) {
        path.style.display = 'none';
      } else if (fill === 'none' && stroke === '#787878') {
        borderPaths.push(path);
      }
    });
    const boundaryOverlay = mapDocument.createElementNS('http://www.w3.org/2000/svg','g');
    boundaryOverlay.setAttribute('id','historical-boundary-overlay');
    boundaryOverlay.setAttribute('pointer-events','none');
    borderPaths.forEach(sourcePath => {
      try {
        const path = sourcePath.cloneNode(true);
        const relative = mapRoot.getCTM().inverse().multiply(sourcePath.getCTM());
        path.setAttribute('transform',
          'matrix(' + [relative.a,relative.b,relative.c,relative.d,relative.e,relative.f].join(' ') + ')');
        path.setAttribute('class','historical-border');
        path.setAttribute('style',
          'fill:none!important;stroke:#45413b!important;stroke-width:2.8px!important;stroke-linecap:round!important;stroke-linejoin:round!important;stroke-opacity:1!important;opacity:1!important;display:inline!important;visibility:visible!important;vector-effect:non-scaling-stroke');
        boundaryOverlay.appendChild(path);
      } catch {}
    });
    mapRoot.appendChild(boundaryOverlay);

    ['path9048','path10019'].forEach(id => {
      const boundary=mapDocument.getElementById(id);
      if(!boundary) return;
      boundary.setAttribute('style','fill:none;stroke:#343a38;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;stroke-opacity:1;display:inline;visibility:visible;pointer-events:none');
      boundary.setAttribute('class','historical-border');
      mapLayer.appendChild(boundary);
    });
  }

  function translateMapLabels() {
    mapDocument.querySelectorAll('text').forEach(element => {
      const original = element.textContent.replace(/\s+/g,' ').trim();
      if (/^\(?\d{1,2}[-./]\d{4}\)?$/.test(original) || /^\(?\d{1,2}[-./]\d{1,2}[-./]\d{2,4}\)?$/.test(original) || /\b19(?:39|40|41|42|43|44|45)\b/.test(original)) {
        element.style.display='none';
        return;
      }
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

  function localCenterIsNorthernPoland(path, polandCenter) {
    try {
      const box=path.getBBox();
      const center=new DOMPoint(box.x+box.width/2,box.y+box.height/2)
        .matrixTransform(path.getCTM())
        .matrixTransform(mapLayer.getCTM().inverse());
      return center.y < polandCenter.y - 22 && center.x > polandCenter.x - 95 && center.x < polandCenter.x + 95;
    } catch {
      return false;
    }
  }

  function localCenterIsFinland(path, finlandCenter) {
    try {
      const box=path.getBBox();
      const center=new DOMPoint(box.x+box.width/2,box.y+box.height/2)
        .matrixTransform(path.getCTM())
        .matrixTransform(mapLayer.getCTM().inverse());
      return center.x >= finlandCenter.x - 48 &&
        center.x <= finlandCenter.x + 58 &&
        center.y >= finlandCenter.y - 118 &&
        center.y <= finlandCenter.y + 92;
    } catch {
      return false;
    }
  }

  function buildCountryGroups() {
    const sourceFills = new Set(['#df4a4d','#cdc045','#ce974a','#afa239','#82bd59','#e0e0e0','#dd8686']);
    const labels = [...mapDocument.querySelectorAll('text[data-country-key]')].map(element => ({
      key:element.getAttribute('data-country-key'),element,center:centerInLayer(element)
    }));
    const groups = new Map(categories.map(item => [item.fill,new Map()]));
    countryCenters = new Map(labels.map(label => [label.key,label.center]));
    const paths = [...mapDocument.querySelectorAll('path')].filter(path => {
      if (!sourceFills.has(fillOf(path)) || path.style.display === 'none') return false;
      try { const box=path.getBBox(); return box.width*box.height>1; } catch { return false; }
    });

    const swissAnchor = (() => {
      const france=countryCenters.get('FRANCE');
      const italy=countryCenters.get('ITALY');
      const germany=countryCenters.get('GERMANY');
      if(!france||!italy||!germany) return null;
      return {key:'SWITZERLAND',element:null,center:{
        x:france.x*.42+italy.x*.38+germany.x*.20,
        y:france.y*.38+italy.y*.42+germany.y*.20
      }};
    })();
    const ownershipLabels=swissAnchor?[...labels,swissAnchor]:labels;

    paths.forEach(path => {
      let owner=null,nearest=Infinity;
      try {
        const layerMatrix=mapLayer.getCTM();
        const pathInverse=path.getCTM().inverse();
        owner=ownershipLabels.find(label=>{
          try {
            const point=new DOMPoint(label.center.x,label.center.y)
              .matrixTransform(layerMatrix)
              .matrixTransform(pathInverse);
            return path.isPointInFill(point);
          } catch {
            return false;
          }
        }) || null;
        if(!owner){
          const box=path.getBBox();
          const localCenter=new DOMPoint(box.x+box.width/2,box.y+box.height/2)
            .matrixTransform(path.getCTM())
            .matrixTransform(mapLayer.getCTM().inverse());
          ownershipLabels.forEach(label=>{
            const distance=Math.hypot(localCenter.x-label.center.x,localCenter.y-label.center.y);
            if(distance<nearest){nearest=distance;owner=label;}
          });
        }
      } catch {}
      const finlandSector=localCenterIsFinland(path,countryCenters.get('FINLAND') || {x:489,y:198});
      const polandNorthernSector=owner?.key==='POLAND' && localCenterIsNorthernPoland(path,owner.center);
      if(finlandSector) owner=ownershipLabels.find(label=>label.key==='FINLAND') || owner;
      const category=polandNorthernSector || finlandSector
        ? categories[2]
        : owner
          ? categories.find(item=>item.keys.includes(owner.key)) || categories[3]
          : categories[3];
      path.classList.add('territory-shape');
      if(owner) path.setAttribute('data-country-key',owner.key);
      path.setAttribute('data-category',category.fill);
      if(owner && category.keys.includes(owner.key)) {
        const group=groups.get(category.fill);
        if(!group.has(owner.key)) group.set(owner.key,{key:owner.key,name:translations[owner.key],label:owner.element,paths:[]});
        group.get(owner.key).paths.push(path);
      }
      path.style.setProperty('fill',category.fill,'important');
    });

    categoriesByCountry=new Map();
    groups.forEach((group,fill)=>group.forEach((country,key)=>{
      categoriesByCountry.set(key,new Set([fill]));
      if(country.label){
        country.label.setAttribute('tabindex','0');
        country.label.setAttribute('role','button');
        country.label.setAttribute('aria-label',translations[key]);
        country.label.addEventListener('click',()=>selectCountryFromMap(key));
        country.label.addEventListener('keydown',event=>{
          if(event.key==='Enter'||event.key===' '){event.preventDefault();selectCountryFromMap(key);}
        });
      }
    }));
    paths.forEach(path=>path.addEventListener('click',()=>{
      const key=path.getAttribute('data-country-key');
      if(key) selectCountryFromMap(key);
    }));
    applyTerritoryState();
  }

  function applyTerritoryState() {
    const hasSelection=selectedCategories.size>0 || selectedEvents.size>0;
    const relevantCountries=new Set();
    selectedEvents.forEach(id=>{
      const eventData=attackEvents.find(item=>item.id===id);
      if(eventData){relevantCountries.add(eventData.from);relevantCountries.add(eventData.to);}
    });
    mapDocument.querySelectorAll('.territory-shape').forEach(path=>{
      const selected=selectedCategories.has(path.getAttribute('data-category'));
      const focused=path.getAttribute('data-country-key')===selectedCountryKey;
      path.classList.toggle('is-dimmed',selectedCategories.size>0&&!selected);
      path.classList.toggle('is-highlighted',selected);
      path.classList.toggle('is-country-focus',focused);
    });
    mapDocument.querySelectorAll('text.is-country-label').forEach(label=>{
      const key=label.getAttribute('data-country-key');
      const selected=[...(categoriesByCountry.get(key)||[])].some(fill=>selectedCategories.has(fill));
      const related=relevantCountries.has(key);
      const visible=!hasSelection || selected || related || key===selectedCountryKey;
      label.classList.toggle('is-hidden-context',!visible);
      label.classList.toggle('is-dimmed',selectedCategories.size>0&&!selected&&!related);
      label.classList.toggle('is-highlighted',selected||related);
      label.classList.toggle('is-country-focus',key===selectedCountryKey);
    });
    [...territorySelect.options].forEach(option=>{option.selected=selectedCategories.has(option.value);});
  }

  function syncTerritorySelection() {
    selectedCategories.clear();
    [...territorySelect.selectedOptions].forEach(option=>selectedCategories.add(option.value));
    if(selectedCountryKey && ![...(categoriesByCountry.get(selectedCountryKey)||[])].some(fill=>selectedCategories.has(fill))) selectedCountryKey=null;
    applyTerritoryState();
    playSound('country');
  }

  function selectCountryFromMap(key) {
    const fills=categoriesByCountry.get(key);
    if(!fills?.size) return;
    selectedCategories.add([...fills][0]);
    selectedCountryKey=key;
    applyTerritoryState();
    playSound('country');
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
      const motionDot=mapDocument.createElementNS('http://www.w3.org/2000/svg','circle');
      motionDot.setAttribute('r',eventData.routeType==='sea'?'4.2':'3.2');
      motionDot.setAttribute('fill','#fff7df');
      motionDot.setAttribute('stroke','#202625');
      motionDot.setAttribute('stroke-width','1.8');
      motionDot.setAttribute('visibility','hidden');
      const motion=mapDocument.createElementNS('http://www.w3.org/2000/svg','animateMotion');
      motion.setAttribute('dur',eventData.routeType==='sea'?'2.8s':'2.1s');
      motion.setAttribute('repeatCount','indefinite');
      motion.setAttribute('begin','0s');
      const motionPath=mapDocument.createElementNS('http://www.w3.org/2000/svg','mpath');
      motionPath.setAttributeNS('http://www.w3.org/1999/xlink','href','#'+arrow.path.id);
      motion.appendChild(motionPath);
      motionDot.appendChild(motion);
      arrowLayer.appendChild(motionDot);
      arrow.motionDot=motionDot;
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
    path.id='history-route-'+eventData.id;
    path.setAttribute('d','M ' + start.x + ' ' + start.y + ' C ' + c1.x + ' ' + c1.y + ', ' + c2.x + ' ' + c2.y + ', ' + end.x + ' ' + end.y);
    path.setAttribute('pathLength','1');
    path.setAttribute('stroke-width',String(eventData.width));
    if(eventData.routeType==='sea') path.setAttribute('stroke-dasharray','none');
    path.setAttribute('stroke',arrowColors[eventData.side]);
    path.setAttribute('marker-end','url(#history-arrow-' + eventData.side + ')');
    path.setAttribute('aria-label',eventData.dateLabel + ': ' + eventData.label);

    const flowPath = path.cloneNode(false);
    flowPath.setAttribute('class','attack-arrow-flow');
    flowPath.removeAttribute('marker-end');
    flowPath.setAttribute('stroke-width',String(Math.max(1.8,eventData.width * .42)));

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
    eventSelect.replaceChildren();
    [...new Set(attackEvents.map(item=>item.year))].sort((a,b)=>a-b).forEach(year=>{
      const group=document.createElement('optgroup');
      group.label=String(year);
      attackEvents.filter(item=>item.year===year).sort((a,b)=>a.date.localeCompare(b.date)||a.priority-b.priority).forEach(eventData=>{
        const option=document.createElement('option');
        option.value=eventData.id;
        option.textContent=eventData.dateLabel+' — '+eventData.label;
        group.appendChild(option);
      });
      eventSelect.appendChild(group);
    });
  }

  function applyArrowState() {
    arrowElements.forEach((arrow,id)=>{
      const selected=selectedEvents.has(id);
      arrow.path.classList.toggle('is-active',selected);
      arrow.flowPath.classList.toggle('is-active',selected);
      if(arrow.label) arrow.label.classList.toggle('is-active',selected);
      if(arrow.motionDot) arrow.motionDot.setAttribute('visibility',selected&&!reducedMotion.matches?'visible':'hidden');
    });
    applyTerritoryState();
    [...eventSelect.options].forEach(option=>{option.selected=selectedEvents.has(option.value);});
  }

  function syncEventSelection() {
    selectedEvents.clear();
    [...eventSelect.selectedOptions].forEach(option=>selectedEvents.add(option.value));
    applyArrowState();
    const seaSelected=[...selectedEvents].some(id=>attackEvents.find(item=>item.id===id)?.routeType==='sea');
    playSound(seaSelected?'sea':'event');
  }

  function playSound(kind) {
    if (!soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      audioContext ||= new AudioContextClass();
      if (audioContext.state === 'suspended') audioContext.resume();
      const now=audioContext.currentTime;
      const osc=audioContext.createOscillator();
      const gain=audioContext.createGain();
      const filter=audioContext.createBiquadFilter();
      const sea=kind==='sea';
      osc.type=sea?'triangle':'sine';
      osc.frequency.setValueAtTime(sea?185:(kind==='event'?510:390),now);
      osc.frequency.exponentialRampToValueAtTime(sea?92:(kind==='event'?740:560),now+.16);
      filter.type='lowpass';
      filter.frequency.setValueAtTime(sea?420:1500,now);
      gain.gain.setValueAtTime(.0001,now);
      gain.gain.exponentialRampToValueAtTime(sea?.055:.04,now+.018);
      gain.gain.exponentialRampToValueAtTime(.0001,now+(sea?.34:.17));
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioContext.destination);
      osc.start(now);
      osc.stop(now+(sea?.36:.19));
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

    territorySelect.addEventListener('change',syncTerritorySelection);
    eventSelect.addEventListener('change',syncEventSelection);

    reducedMotion.addEventListener?.('change',applyArrowState);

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
