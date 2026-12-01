import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root=process.cwd();
const mime={
  '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8',
  '.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml'
};
const server=http.createServer((req,res)=>{
  const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  const relative=pathname.replace(/^\/+/, '')||'index.html';
  const file=path.resolve(root,relative);
  if(!file.startsWith(root)){res.writeHead(403).end();return;}
  fs.readFile(file,(error,buffer)=>{
    if(error){res.writeHead(404).end('Not found');return;}
    res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'});
    res.end(buffer);
  });
});
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist']});
const base='http://127.0.0.1:4173';
async function inspect(page,url,width,height=900){
  await page.setViewportSize({width,height});
  const pageErrors=[];
  const onError=error=>pageErrors.push(error.message);
  page.on('pageerror',onError);
  await page.goto(base+url,{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForTimeout(250);
  if(url.startsWith('/simulations/')){
    await page.waitForSelector('.model-knowledge',{timeout:10000});
  }
  const metrics=await page.evaluate(()=>({
    width:innerWidth,scrollWidth:document.documentElement.scrollWidth,
    knowledge:Boolean(document.querySelector('.model-knowledge')),
    accessibilityStyle:Boolean(document.querySelector('link[data-sciaverse-accessibility]')),
    title:document.title
  }));
  assert.ok(metrics.scrollWidth<=metrics.width+1,url+' horizontal overflow at '+width+'px: '+JSON.stringify(metrics));
  assert.equal(pageErrors.length,0,url+' page errors: '+pageErrors.join(' | '));
  page.off('pageerror',onError);
  return metrics;
}
try{
  const modelRegistry=JSON.parse(fs.readFileSync(path.join(root,'data/model-registry.json'),'utf8')).filter(item=>item.implementationPath);
  const modelPage=await browser.newPage({viewport:{width:390,height:844}});
  for(const model of modelRegistry){
    for(const width of [320,360,390,430]){
      const metrics=await inspect(modelPage,'/'+model.implementationPath,width,844);
      assert.ok(metrics.knowledge,'missing knowledge-level switch: '+model.id);
      assert.ok(metrics.accessibilityStyle,'missing accessibility stylesheet: '+model.id);
    }
    await modelPage.waitForFunction(()=>document.querySelector('button,a,input,select,textarea,summary'));
    await modelPage.keyboard.press('Tab');
    const keyboardFocus=await modelPage.evaluate(()=>({
      tag:document.activeElement?.tagName,
      outline:getComputedStyle(document.activeElement).outlineStyle,
      outlineWidth:getComputedStyle(document.activeElement).outlineWidth
    }));
    assert.notEqual(keyboardFocus.tag,'BODY','model controls must be reachable by keyboard: '+model.id);
    assert.equal(keyboardFocus.outline,'solid','keyboard focus must be visible: '+model.id);
    assert.equal(keyboardFocus.outlineWidth,'2px','keyboard focus outline must be visible: '+model.id);
    await modelPage.emulateMedia({reducedMotion:'reduce'});
    const reducedMotion=await modelPage.evaluate(()=>{
      const element=document.querySelector('.standalone-page *');
      const style=getComputedStyle(element);
      return {matches:matchMedia('(prefers-reduced-motion: reduce)').matches,animation:style.animationName,transition:style.transitionDuration};
    });
    assert.equal(reducedMotion.matches,true,'reduced-motion preference must be active: '+model.id);
    assert.equal(reducedMotion.animation,'none','model page animation must respect reduced motion: '+model.id);
    assert.equal(reducedMotion.transition,'0s','model page transitions must respect reduced motion: '+model.id);
    await modelPage.emulateMedia({reducedMotion:'no-preference'});
    await modelPage.locator('.model-knowledge-switch button').nth(1).click();
    await modelPage.waitForFunction(()=>document.querySelector('.model-knowledge-panel')?.dataset.loaded==='true',{timeout:10000});
    const advancedText=await modelPage.locator('.model-knowledge-panel').textContent();
    assert.ok(advancedText.trim().length>20,'empty advanced knowledge content: '+model.id);
    await modelPage.locator('.model-knowledge-switch button').nth(0).click();
  }
  await modelPage.close();

  const fieldData=JSON.parse(fs.readFileSync(path.join(root,'data/fields.json'),'utf8'));
  const fieldRegistry=JSON.parse(fs.readFileSync(path.join(root,'data/model-registry.json'),'utf8'));
  const fieldLabs=JSON.parse(fs.readFileSync(path.join(root,'data/virtual-labs.json'),'utf8'));
  const fieldPage=await browser.newPage({viewport:{width:390,height:844}});
  for(const field of fieldData){
    for(const width of [320,360,390,430]){
      await inspect(fieldPage,'/field.html?id='+encodeURIComponent(field.id),width,844);
      await fieldPage.waitForFunction(name=>document.querySelector('#fieldTitle')?.textContent===name&&document.querySelectorAll('.field-profile-block').length===7,field.name,{timeout:10000});
      assert.ok((await fieldPage.title()).includes(field.name),'field title must match the selected discipline');
      assert.equal(await fieldPage.locator('.field-profile-block').count(),7,'field-specific science profile must render all seven content groups');
      const displayed=await fieldPage.locator('#fieldModels a').evaluateAll(links=>links.map(link=>link.getAttribute('href')));
      const expected=fieldRegistry.filter(model=>model.fieldId===field.id&&model.scientificStatus==='validated'&&model.implementationStatus==='verified-in-build').map(model=>model.implementationPath)
        .concat(fieldLabs.filter(lab=>lab.fieldId===field.id&&lab.implementationPath).map(lab=>lab.implementationPath));
      assert.deepEqual(displayed.sort(),expected.sort(),'field page must show only accepted models and implemented labs: '+field.id);
    }
  }
  await fieldPage.close();

  const aModelPage=await browser.newPage({viewport:{width:390,height:844}});
  await aModelPage.goto(base+'/simulations/astronomy/solar-system/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#solarLoading')?.hidden===true,{timeout:30000});
  if(await aModelPage.locator('#solarPlay').getAttribute('aria-pressed')==='true'){
    await aModelPage.locator('#solarPlay').click();
  }
  await aModelPage.locator('#solarReset').click();
  const solarTimeBefore=await aModelPage.locator('#solarTime').textContent();
  await aModelPage.locator('#solarPlay').click();
  await aModelPage.waitForTimeout(450);
  await aModelPage.locator('#solarPlay').click();
  assert.notEqual(await aModelPage.locator('#solarTime').textContent(),solarTimeBefore,'planetary time must advance');
  await aModelPage.locator('[data-body="venus"]').click();
  assert.match(await aModelPage.locator('#solarDirection').textContent(),/nghịch hành/);

  await aModelPage.goto(base+'/simulations/astronomy/daylight-duration/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#daylightStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#daylightSeason').selectOption('june');
  await aModelPage.locator('#daylightLatitude').evaluate(element=>{
    element.value='90';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#dayHours').textContent(),'24,00 giờ');
  await aModelPage.locator('#daylightSeason').selectOption('december');
  assert.equal(await aModelPage.locator('#dayHours').textContent(),'0,00 giờ');

  await aModelPage.goto(base+'/simulations/cartography/compass/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#compassStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#declinationRange').evaluate(element=>{
    element.value='0.5';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#trueBearingValue').textContent(),'045.5°');
  await aModelPage.locator('#declinationRange').evaluate(element=>{
    element.value='-0.5';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#trueBearingValue').textContent(),'044.5°');

  await aModelPage.goto(base+'/simulations/cartography/contour-terrain/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#contourStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#contourInterval').selectOption('50');
  assert.equal(await aModelPage.locator('#contourIntervalValue').textContent(),'50 m');

  await aModelPage.goto(base+'/simulations/cartography/globe-projection/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#projectionStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#projectionType').selectOption('mercator');
  assert.equal(await aModelPage.locator('#projectionName').textContent(),'Mercator');
  await aModelPage.locator('#projectionType').selectOption('azimuthal');
  assert.match(await aModelPage.locator('#projectionName').textContent(),/Phương vị cách đều/);

  await aModelPage.goto(base+'/simulations/cartography/map-scale/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#mapScaleStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#scaleRatio').selectOption('100000');
  await aModelPage.locator('#mapLength').evaluate(element=>{
    element.value='4';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#groundDistance').textContent(),'4 km');

  await aModelPage.goto(base+'/simulations/cartography/map-distance/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#distanceStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#toggleMeasure').click();
  const distanceCanvas=aModelPage.locator('#distanceStage canvas');
  const distanceBounds=await distanceCanvas.boundingBox();
  assert.ok(distanceBounds&&distanceBounds.width>0,'distance map canvas must render');
  await distanceCanvas.click({position:{x:distanceBounds.width*.35,y:distanceBounds.height*.5}});
  await distanceCanvas.click({position:{x:distanceBounds.width*.65,y:distanceBounds.height*.5}});
  assert.notEqual(await aModelPage.locator('#groundLengthOutput').textContent(),'—','two map points must produce a ground distance');

  await aModelPage.goto(base+'/simulations/cartography/route-finding/index.html',{waitUntil:'domcontentloaded'});
  const routeBefore=await aModelPage.locator('#routeSequence').textContent();
  await aModelPage.locator('#routeEdgeList input[data-edge="FG"]').uncheck();
  const routeAfter=await aModelPage.locator('#routeSequence').textContent();
  assert.notEqual(routeAfter,routeBefore,'blocking a route edge must recalculate the shortest path');
  assert.match(await aModelPage.locator('#routeDistance').textContent(),/km/);

  await aModelPage.goto(base+'/simulations/cartography/terrain-profile/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#profileStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#profileRoute').selectOption('cd');
  assert.match(await aModelPage.locator('#profileSummary').textContent(),/^Tuyến CD:/);
  await aModelPage.goto(base+'/simulations/earth/field-orientation/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('#startLat').fill('0');
  await aModelPage.locator('#startLon').fill('0');
  await aModelPage.locator('#endLat').fill('0');
  await aModelPage.locator('#endLon').fill('10');
  assert.equal(await aModelPage.locator('#trueBearing').textContent(),'90,0°');
  assert.match(await aModelPage.locator('#orientationDistance').textContent(),/1\.111,95/);
  await aModelPage.locator('#magneticDeclination').evaluate(element=>{element.value='10';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#magneticBearing').textContent(),'80,0°');

  await aModelPage.goto(base+'/simulations/earth/latitude-landscape/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#latitudeStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#latitudeValue').evaluate(element=>{element.value='0';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#latitudeZone').textContent(),'Vùng xích đạo');
  assert.equal(await aModelPage.locator('#latitudeSunAngle').textContent(),'90,0°');
  await aModelPage.locator('#latitudeValue').evaluate(element=>{element.value='70';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#latitudeZone').textContent(),'Đới cực');

  await aModelPage.goto(base+'/simulations/earth/population/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelectorAll('#regionPopulationChart .population-bar-row').length===6,{timeout:10000});
  assert.equal(await aModelPage.locator('#worldPopulation').textContent(),'8,162 tỉ');
  await aModelPage.locator('[data-population-mode="density"]').click();
  await aModelPage.locator('#populationCountry').selectOption('BGD');
  assert.equal(await aModelPage.locator('#countryDensityValue').textContent(),'1.333,35 người/km²');

  await aModelPage.goto(base+'/simulations/earth/land-change/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('#landScenario').selectOption('grass-pasture');
  const beforeCover=await aModelPage.locator('#landBefore rect').first().getAttribute('fill');
  const afterCover=await aModelPage.locator('#landAfter rect').first().getAttribute('fill');
  assert.notEqual(beforeCover,afterCover);
  await aModelPage.locator('#landChangeExtent').evaluate(element=>{element.value='60';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#landChangeArea').textContent(),'60%');

  await aModelPage.goto(base+'/simulations/earth/sustainable-resources/index.html',{waitUntil:'domcontentloaded'});
  const renewableStock=Number((await aModelPage.locator('#resourceFinalValue').textContent()).replace(',','.').replace(' đơn vị',''));
  assert.ok(renewableStock>0);
  await aModelPage.locator('#resourceHarvest').evaluate(element=>{element.value='100';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#resourceFinalValue').textContent(),'0,0 đơn vị');
  await aModelPage.locator('#resourceType').selectOption('nonrenewable');
  await aModelPage.locator('#resourceHarvest').evaluate(element=>{element.value='20';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#resourceFinalValue').textContent(),'0,0 đơn vị');

  await aModelPage.goto(base+'/simulations/earth/glacier/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('#glacierAccumulation').evaluate(element=>{element.value='2.5';element.dispatchEvent(new Event('input',{bubbles:true}));});
  await aModelPage.locator('#glacierAblation').evaluate(element=>{element.value='1.0';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#glacierState').textContent(),'Tăng khối lượng');
  await aModelPage.locator('#glacierAblation').evaluate(element=>{element.value='3.0';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#glacierState').textContent(),'Mất khối lượng');

  await aModelPage.goto(base+'/simulations/earth/ocean-motion/index.html',{waitUntil:'domcontentloaded'});
  assert.match(await aModelPage.locator('#waveLength').textContent(),/m$/);
  await aModelPage.locator('[data-ocean-mode="tide"]').click();
  await aModelPage.locator('#tideTime').evaluate(element=>{element.value='0';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#tideHeight').textContent(),'1,00 m');
  await aModelPage.locator('[data-ocean-mode="current"]').click();
  await aModelPage.locator('#currentDirection').evaluate(element=>{element.value='180';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#currentCompass').textContent(),'Nam');

  await aModelPage.goto(base+'/simulations/earth/soil/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('[data-factor="time"]').click();
  assert.equal(await aModelPage.locator('#soilFactorName').textContent(),'Thời gian');
  const runoffBefore=await aModelPage.locator('#soilRunoff').evaluate(element=>Number(element.style.opacity));
  await aModelPage.locator('#soilCover').evaluate(element=>{element.value='0';element.dispatchEvent(new Event('input',{bubbles:true}));});
  const runoffAfter=await aModelPage.locator('#soilRunoff').evaluate(element=>Number(element.style.opacity));
  assert.ok(runoffAfter>runoffBefore,'lower vegetation cover should increase illustrative runoff intensity');

  await aModelPage.goto(base+'/simulations/earth/time-zones/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('#timeZoneLongitude').evaluate(element=>{element.value='106';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#theoreticalZone').textContent(),'UTC+7');
  await aModelPage.locator('#timeZoneCity').selectOption('Asia/Ho_Chi_Minh');
  assert.match(await aModelPage.locator('#ianaTime').textContent(),/19:00/);

  await aModelPage.goto(base+'/simulations/earth/seasons/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#seasonsStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#seasonDay').evaluate(element=>{element.value='172';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#northSeason').textContent(),'Hạ');
  assert.equal(await aModelPage.locator('#southSeason').textContent(),'Đông');
  await aModelPage.locator('#seasonDay').evaluate(element=>{element.value='355';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#northSeason').textContent(),'Đông');
  assert.equal(await aModelPage.locator('#southSeason').textContent(),'Hạ');

  await aModelPage.goto(base+'/simulations/earth/pressure-wind/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('#windLatitude').evaluate(element=>{element.value='30';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.match(await aModelPage.locator('#coriolisParameter').textContent(),/^7/);
  assert.match(await aModelPage.locator('#geostrophicSpeed').textContent(),/m\/s/);
  await aModelPage.locator('#windLatitude').evaluate(element=>{element.value='0';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#geostrophicSpeed').textContent(),'Không áp dụng');

  await aModelPage.goto(base+'/simulations/earth/clouds-rain/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('#cloudLift').evaluate(element=>{element.value='2000';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#cloudState').textContent(),'Đã đạt mực ngưng kết');
  assert.equal(await aModelPage.locator('#cloudRain').isDisabled(),false);
  await aModelPage.locator('#cloudRain').click();
  assert.equal(await aModelPage.locator('#cloudRain').getAttribute('aria-pressed'),'true');
  await aModelPage.locator('#cloudLift').evaluate(element=>{element.value='0';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#cloudRain').isDisabled(),true);

  await aModelPage.goto(base+'/simulations/earth/condensation/index.html',{waitUntil:'domcontentloaded'});
  assert.equal(await aModelPage.locator('#condensationState').textContent(),'Có điều kiện ngưng tụ');
  await aModelPage.locator('#condSurfaceTemp').evaluate(element=>{element.value='30';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#condensationState').textContent(),'Chưa đạt điểm sương');

  await aModelPage.goto(base+'/simulations/earth/greenhouse/index.html',{waitUntil:'domcontentloaded'});
  const initialGreenhouse=Number((await aModelPage.locator('#surfaceTemp').textContent()).replace(',','.').replace('°C',''));
  await aModelPage.locator('#infraredEmissivity').evaluate(element=>{element.value='0.95';element.dispatchEvent(new Event('input',{bubbles:true}));});
  const strongerGreenhouse=Number((await aModelPage.locator('#surfaceTemp').textContent()).replace(',','.').replace('°C',''));
  assert.ok(strongerGreenhouse>initialGreenhouse,'higher effective infrared emissivity should increase the one-layer model surface temperature');

  await aModelPage.goto(base+'/simulations/earth/climate-chart/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#climateStatus')?.dataset.state==='ready',{timeout:10000});
  await aModelPage.locator('#climateMonth').selectOption('8');
  assert.equal(await aModelPage.locator('#climateTmin').textContent(),'25,0°C');
  assert.equal(await aModelPage.locator('#climateTmax').textContent(),'32,6°C');
  assert.equal(await aModelPage.locator('#climateRain').textContent(),'273,0 mm');
  assert.equal(await aModelPage.locator('#climateRainDays').textContent(),'18,0 ngày');

  await aModelPage.goto(base+'/simulations/biology/food-web/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForSelector('#foodWebDesktop .food-web-node',{timeout:10000});
  assert.equal(await aModelPage.locator('#foodWebDesktop .food-web-node').count(),10);
  await aModelPage.locator('#foodWebSpecies button[data-species="grass"]').click();
  assert.equal(await aModelPage.locator('#foodWebDesktop [data-species="grass"]').getAttribute('aria-pressed'),'false');
  await aModelPage.locator('#foodWebReset').click();
  assert.equal(await aModelPage.locator('#foodWebDesktop [data-species="grass"]').getAttribute('aria-pressed'),'true');
  await aModelPage.locator('#producerEnergy').evaluate(element=>{element.value='15000';element.dispatchEvent(new Event('input',{bubbles:true}));});
  await aModelPage.locator('#transferEfficiency').evaluate(element=>{element.value='20';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#energyPrimary').textContent(),'3.000');
  assert.equal(await aModelPage.locator('#energySecondary').textContent(),'600');
  assert.equal(await aModelPage.locator('#energyQuaternary').textContent(),'24');

  await aModelPage.goto(base+'/simulations/biology/rainforest/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#rainforestStatus')?.dataset.state==='ready',{timeout:30000});
  assert.ok(await aModelPage.locator('#rainforestCanvas').count());
  await aModelPage.locator('[data-layer="emergent"]').click();
  assert.equal(await aModelPage.locator('#rainforestLayerName').textContent(),'Tầng vượt tán');
  await aModelPage.locator('#canopyDensity').selectOption('dense');
  await aModelPage.locator('#rainforestRain').click();
  assert.equal(await aModelPage.locator('#rainforestRain').getAttribute('aria-pressed'),'true');
  await aModelPage.locator('#rainforestRain').click();
  assert.equal(await aModelPage.locator('#rainforestRain').getAttribute('aria-pressed'),'false');

  await aModelPage.goto(base+'/simulations/astronomy/day-night/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#dayNightStatus')?.dataset.state==='ready',{timeout:30000});
  assert.ok(await aModelPage.locator('#dayNightCanvas').count(),'day and night model must include its WebGL canvas');
  await aModelPage.locator('#dayNightLatitude').evaluate(element=>{element.value='0';element.dispatchEvent(new Event('input',{bubbles:true}));});
  await aModelPage.locator('#dayNightDate').evaluate(element=>{element.value='80';element.dispatchEvent(new Event('input',{bubbles:true}));});
  await aModelPage.locator('#dayNightTime').evaluate(element=>{element.value='9';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.match(await aModelPage.locator('#solarAltitude').textContent(),/^\d/,'morning solar altitude at the equator should be positive near the equinox');
  assert.equal(await aModelPage.locator('#dayLength').textContent(),'12,00 giờ');
  await aModelPage.locator('#dayNightTime').evaluate(element=>{element.value='21';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.match(await aModelPage.locator('#solarAltitude').textContent(),/−|-/,'night-time solar altitude should be negative');
  await aModelPage.locator('#dayNightLatitude').evaluate(element=>{element.value='90';element.dispatchEvent(new Event('input',{bubbles:true}));});
  await aModelPage.locator('#dayNightDate').evaluate(element=>{element.value='172';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#dayNightState').textContent(),'Ngày cực');
  assert.equal(await aModelPage.locator('#dayLength').textContent(),'24,00 giờ');
  await aModelPage.locator('#dayNightDate').evaluate(element=>{element.value='355';element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await aModelPage.locator('#dayNightState').textContent(),'Đêm cực');
  assert.equal(await aModelPage.locator('#dayLength').textContent(),'0,00 giờ');
  await aModelPage.locator('#dayNightReset').click();
  assert.equal(await aModelPage.locator('#dayNightTime').inputValue(),'12');

  await aModelPage.goto(base+'/simulations/earth/rotation/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#earthModelLoading')?.hidden===true,{timeout:30000});
  const earthCanvasBounds=await aModelPage.locator('#earthRotationCanvas').boundingBox();
  assert.ok(earthCanvasBounds&&earthCanvasBounds.width>0,'Earth rotation canvas must render');
  const worldClockSelect=aModelPage.locator('#worldClockGrid select');
  assert.equal(await worldClockSelect.locator('option').count(),15);
  await worldClockSelect.selectOption('UTC');
  assert.equal(await aModelPage.locator('#worldClockGrid .world-clock-offset').textContent(),'UTC +0');
  const earthRotationSource=await aModelPage.evaluate(async()=>await (await fetch('main.js')).text());
  assert.match(earthRotationSource,/greenwichSiderealAngle\(simulatedJulianDate\)\s*-\s*greenwichSiderealAngle\(simulationStartJulianDate\)/);
  assert.match(earthRotationSource,/TorusGeometry\(3\.55/);

  await aModelPage.goto(base+'/simulations/astronomy/earth-revolution/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#orbitStatus')?.dataset.state==='ready',{timeout:30000});
  assert.equal(await aModelPage.locator('#orbitDay').getAttribute('max'),'365.2422');
  await aModelPage.locator('#orbitSeason').selectOption('march');
  assert.equal(await aModelPage.locator('#orbitResultTitle').textContent(),'Xuân phân');
  await aModelPage.locator('#orbitSeason').selectOption('september');
  assert.equal(await aModelPage.locator('#orbitResultTitle').textContent(),'Thu phân');
  await aModelPage.locator('#orbitSeason').selectOption('december');
  assert.equal(await aModelPage.locator('#orbitResultTitle').textContent(),'Đông chí');
  await aModelPage.locator('#orbitDay').evaluate(element=>{
    element.value='172';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#orbitResultTitle').textContent(),'Hạ chí');
  const orbitDayBefore=await aModelPage.locator('#orbitDayValue').textContent();
  await aModelPage.locator('#orbitPlay').click();
  await aModelPage.waitForTimeout(350);
  await aModelPage.locator('#orbitPause').click();
  assert.notEqual(await aModelPage.locator('#orbitDayValue').textContent(),orbitDayBefore,'Earth orbit playback must advance');

  await aModelPage.goto(base+'/simulations/tectonics/plate-motion/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#plateStatus')?.dataset.state==='ready',{timeout:30000});
  assert.equal(await aModelPage.locator('#plateResultTitle').textContent(),'Ranh giới tách giãn');
  await aModelPage.locator('#plateBoundaryChoice [data-boundary="convergent"]').click();
  assert.equal(await aModelPage.locator('#plateResultTitle').textContent(),'Ranh giới hội tụ: đại dương – lục địa');
  await aModelPage.locator('#plateVelocity').evaluate(element=>{
    element.value='20';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#plateVelocityValue').textContent(),'20 cm/năm');
  await aModelPage.locator('#plateBoundaryChoice [data-boundary="transform"]').click();
  assert.equal(await aModelPage.locator('#plateResultTitle').textContent(),'Ranh giới trượt ngang');

  await aModelPage.goto(base+'/simulations/geophysics/seismic-waves/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#seismicStatus')?.dataset.state==='ready',{timeout:30000});
  await aModelPage.locator('#seismicWaveChoice [data-wave="s"]').click();
  assert.match(await aModelPage.locator('#seismicResultText').textContent(),/không truyền qua chất lỏng/);
  const seismicSource=await aModelPage.evaluate(async()=>await (await fetch('main.js')).text());
  assert.match(seismicSource,/outerCoreBoundary\s*=\s*new THREE\.Vector3\(0,1\.34,0\)/);
  await aModelPage.locator('#seismicWaveChoice [data-wave="p"]').click();
  assert.match(await aModelPage.locator('#seismicResultText').textContent(),/chất rắn và chất lỏng/);

  await aModelPage.goto(base+'/simulations/geomorphology/weathering-erosion-deposition/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#surfaceStatus')?.dataset.state==='ready',{timeout:30000});
  assert.equal(await aModelPage.locator('#surfaceResultTitle').textContent(),'Phong hóa cơ học');
  await aModelPage.locator('#surfaceProcessChoice [data-process="erosion"]').click();
  assert.equal(await aModelPage.locator('#surfaceResultTitle').textContent(),'Xâm thực do dòng chảy');
  await aModelPage.locator('#surfaceProcessChoice [data-process="deposition"]').click();
  assert.equal(await aModelPage.locator('#surfaceResultTitle').textContent(),'Bồi tụ trầm tích');
  const weatheringSource=await aModelPage.evaluate(async()=>await (await fetch('main.js')).text());
  assert.doesNotMatch(weatheringSource,/delta\.rotation\.x\s*=\s*Math\.PI\s*\/\s*2/);
  assert.match(weatheringSource,/const deltaBaseY\s*=\s*terrainHeight/);
  await aModelPage.goto(base+'/simulations/meteorology/tropical-cyclone/index.html',{waitUntil:'domcontentloaded'});
  assert.match(await aModelPage.locator('#cycloneDirection').textContent(),/Bắc bán cầu/);
  assert.match(await aModelPage.locator('#latitudeState').textContent(),/\+3,77 × 10⁻⁵ s⁻¹/);
  await aModelPage.locator('#hemisphereChoice [data-hemisphere="south"]').click();
  assert.match(await aModelPage.locator('#cycloneDirection').textContent(),/Nam bán cầu/);
  assert.match(await aModelPage.locator('#latitudeState').textContent(),/−3,77 × 10⁻⁵ s⁻¹/);
  await aModelPage.locator('#cycloneLatitude').evaluate(element=>{
    element.value='0';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.match(await aModelPage.locator('#latitudeState').textContent(),/f = 0 s⁻¹/);
  await aModelPage.locator('#cycloneSst').evaluate(element=>{
    element.value='25';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.match(await aModelPage.locator('#sstState').textContent(),/Thấp hơn mốc tham khảo/);
  await aModelPage.locator('#cycloneHumidity').evaluate(element=>{
    element.value='40';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.match(await aModelPage.locator('#humidityState').textContent(),/khô hơn/);
  await aModelPage.locator('#cycloneShear').evaluate(element=>{
    element.value='20';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.match(await aModelPage.locator('#shearState').textContent(),/Đứt gió lớn hơn/);

  await aModelPage.goto(base+'/simulations/hydrology/flash-flood/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('#rainDuration').evaluate(element=>{
    element.value='0.5';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#peakDischarge').textContent(),'Không áp dụng');
  await aModelPage.locator('#rainDuration').evaluate(element=>{
    element.value='1';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#peakDischarge').textContent(),'0,19 m³/s');
  assert.equal(await aModelPage.locator('#basinArea').getAttribute('max'),'79');
  const floodSource=await aModelPage.evaluate(async()=>await (await fetch('main.js')).text());
  assert.match(floodSource,/a<80&&t\*60>=tc/);
  assert.match(await aModelPage.locator('#floodFormula').textContent(),/phương pháp Rational/);

  await aModelPage.goto(base+'/simulations/oceanography/tsunami/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('#waterDepth').evaluate(element=>{
    element.value='1000';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  await aModelPage.locator('#elapsedTime').evaluate(element=>{
    element.value='2';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.match(await aModelPage.locator('#waveSpeed').textContent(),/^99(?:,0)? m\/s$/);
  assert.equal(await aModelPage.locator('#waveDistance').textContent(),'713,1 km');

  await aModelPage.goto(base+'/simulations/hydrology/saltwater-intrusion/index.html',{waitUntil:'domcontentloaded'});
  const estuaryShapeBefore=await aModelPage.locator('#saltWedge').getAttribute('d');
  await aModelPage.locator('#riverFlow [data-value="low"]').click();
  await aModelPage.locator('#tideStrength [data-value="high"]').click();
  assert.notEqual(await aModelPage.locator('#saltWedge').getAttribute('d'),estuaryShapeBefore);
  assert.match(await aModelPage.locator('#saltTendency').textContent(),/tiến sâu hơn/);
  await aModelPage.locator('#saltMode [data-mode="aquifer"]').click();
  assert.equal(await aModelPage.locator('#aquiferPanel').isVisible(),true);
  const aquiferShapeBefore=await aModelPage.locator('#aquiferTransition').getAttribute('d');
  await aModelPage.locator('#pumpingLevel [data-value="high"]').click();
  await aModelPage.locator('#rechargeLevel [data-value="low"]').click();
  assert.notEqual(await aModelPage.locator('#aquiferTransition').getAttribute('d'),aquiferShapeBefore);
  assert.match(await aModelPage.locator('#saltTendency').textContent(),/dịch chuyển vào đất liền/);

  await aModelPage.goto(base+'/simulations/coastal/sea-level-rise/index.html',{waitUntil:'domcontentloaded'});
  assert.equal(await aModelPage.locator('#floodFill').getAttribute('d'),'');
  await aModelPage.locator('#seaRise').evaluate(element=>{
    element.value='1';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.notEqual(await aModelPage.locator('#floodFill').getAttribute('d'),'');
  assert.equal(await aModelPage.locator('#seaLevelValue').textContent(),'1,0 m');
  await aModelPage.locator('#seaRise').evaluate(element=>{
    element.value='2';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#seaLevelValue').textContent(),'2,0 m');

  await aModelPage.goto(base+'/simulations/geophysics/earthquake/index.html',{waitUntil:'domcontentloaded'});
  assert.match(await aModelPage.locator('#seismicMoment').textContent(),/1,8/);
  assert.equal(await aModelPage.locator('#momentMagnitude').textContent(),'Mw 6,77');
  await aModelPage.locator('#faultLength').evaluate(element=>{
    element.value='80';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.match(await aModelPage.locator('#seismicMoment').textContent(),/3,6/);
  assert.equal(await aModelPage.locator('#momentMagnitude').textContent(),'Mw 6,97');
  await aModelPage.locator('#quakeDepth').evaluate(element=>{
    element.value='301';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#depthClass').textContent(),'Sâu');
  await aModelPage.locator('#quakeTrigger').click();
  assert.equal(await aModelPage.locator('.quake-diagram').getAttribute('class').then(value=>value.includes('is-active')),true);
  await aModelPage.locator('#quakeReset').click();
  assert.equal(await aModelPage.locator('#faultLength').inputValue(),'40');

  await aModelPage.goto(base+'/simulations/geophysics/volcano/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#stage canvas')?.width>0,{timeout:30000});
  await aModelPage.locator('.volcano-group').nth(0).locator('summary').click();
  await aModelPage.locator('#magmaSelect').selectOption('andesitic');
  await aModelPage.locator('#gasSelect').selectOption('high');
  assert.equal(await aModelPage.locator('#eruptionTendency').textContent(),'Xu hướng phun nổ tăng');
  await aModelPage.locator('#magmaSelect').selectOption('basaltic');
  await aModelPage.locator('#gasSelect').selectOption('low');
  assert.match(await aModelPage.locator('#eruptionTendency').textContent(),/phun tràn/);
  await aModelPage.locator('#magmaSelect').selectOption('andesitic');
  await aModelPage.locator('#gasSelect').selectOption('medium');
  assert.match(await aModelPage.locator('#eruptionTendency').textContent(),/Chưa thể phân loại/);
  await aModelPage.locator('#morphologySelect').selectOption('shield');
  assert.equal(await aModelPage.locator('#morphologySelect').inputValue(),'shield');
  await aModelPage.locator('#eruptionSelect').selectOption('hawaiian');
  await aModelPage.locator('.volcano-group').nth(1).locator('summary').click();
  await aModelPage.locator('#secBtn').click();
  assert.equal(await aModelPage.locator('#secBtn').getAttribute('aria-pressed'),'true');
  await aModelPage.locator('#secBtn').click();
  assert.equal(await aModelPage.locator('#secBtn').getAttribute('aria-pressed'),'false');

  await aModelPage.goto(base+'/simulations/geotechnical/landslide/index.html',{waitUntil:'domcontentloaded'});
  assert.equal(await aModelPage.locator('#safetyFactor').textContent(),'1,14');
  await aModelPage.locator('#porePressure').evaluate(element=>{
    element.value='20';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#slopeState').textContent(),'Mất ổn định');
  await aModelPage.locator('#porePressure').evaluate(element=>{
    element.value='50';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await aModelPage.locator('#safetyFactor').textContent(),'Không xác định');
  assert.equal(await aModelPage.locator('#slopeState').textContent(),'Ngoài miền áp dụng');

  await aModelPage.goto(base+'/simulations/hydrology/water-cycle/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#waterStatus')?.dataset.state==='ready',{timeout:30000});
  const waterProcesses=[['evaporation','Bốc hơi'],['condensation','Ngưng tụ'],['precipitation','Mưa'],['runoff','Dòng chảy mặt'],['groundwater','Nước ngầm']];
  for(const [key,title] of waterProcesses){
    await aModelPage.locator('[data-process="'+key+'"]').click();
    assert.equal(await aModelPage.locator('#waterResultTitle').textContent(),title);
  }
  await aModelPage.locator('[data-process="evaporation"]').click();
  await aModelPage.locator('#waterSpeed').selectOption('2');
  await aModelPage.locator('#waterPlay').click();
  await aModelPage.waitForTimeout(2800);
  await aModelPage.locator('#waterPause').click();
  assert.equal(await aModelPage.locator('[data-process="condensation"]').getAttribute('aria-pressed'),'true');
  await aModelPage.locator('#waterReset').click();
  assert.equal(await aModelPage.locator('#waterResultTitle').textContent(),'Bốc hơi');


  await aModelPage.goto(base+'/simulations/geography/coordinates/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.waitForFunction(()=>document.querySelector('#coordinateStage canvas')?.width>0,{timeout:30000});
  assert.ok(await aModelPage.evaluate(()=>Boolean(window.THREE&&window.THREE.OrbitControls)),'coordinate pilot must initialize local WebGL runtime');
  await aModelPage.locator('#latitudeNumber').fill('12.34');
  await aModelPage.locator('#latitudeNumber').press('Tab');
  assert.match(await aModelPage.locator('#coordinateOutput').textContent(),/12\.34° Bắc/);
  await aModelPage.locator('#longitudeNumber').fill('-56.78');
  await aModelPage.locator('#longitudeNumber').press('Tab');
  assert.match(await aModelPage.locator('#coordinateOutput').textContent(),/56\.78° Tây/);
  await aModelPage.locator('#latitudeNumber').fill('90');
  await aModelPage.locator('#latitudeNumber').press('Tab');
  assert.equal(await aModelPage.locator('#longitudeNumber').isDisabled(),true);
  assert.match(await aModelPage.locator('#coordinateOutput').textContent(),/Kinh độ không xác định tại cực/);
  await aModelPage.locator('#resetPoint').click();
  await aModelPage.waitForFunction(()=>['success','error'].includes(document.querySelector('#textureStatus')?.dataset.state),{timeout:35000});
  const textureState=await aModelPage.locator('#textureStatus').getAttribute('data-state');
  if(textureState==='success'){
    console.log('NASA Blue Marble texture: loaded in Chromium');
  }else{
    assert.ok(await aModelPage.locator('#coordinateStage canvas').count(),'coordinate globe canvas must remain available when external imagery fails');
    assert.equal(await aModelPage.locator('#latitudeNumber').isDisabled(),false,'coordinate input must remain usable without external imagery');
    console.log('NASA Blue Marble texture: unavailable; coordinate controls and untextured globe fallback remain available');
  }
  assert.equal(await aModelPage.locator('#longitudeNumber').isDisabled(),false);
  assert.match(await aModelPage.locator('#coordinateOutput').textContent(),/0\.00° \(Xích đạo\)/);

  await aModelPage.goto(base+'/simulations/earth/interior/index.html',{waitUntil:'domcontentloaded'});
  await aModelPage.locator('[data-layer="mantle"]').click();
  assert.equal(await aModelPage.locator('#layerName').textContent(),'Lớp phủ');
  await aModelPage.locator('[data-layer="outer"]').click();
  assert.equal(await aModelPage.locator('#layerState').textContent(),'Lỏng');
  await aModelPage.locator('[data-layer="inner"]').click();
  assert.equal(await aModelPage.locator('#layerState').textContent(),'Rắn');
  await aModelPage.locator('[data-wave="s"]').click();
  assert.equal(await aModelPage.locator('[data-wave="s"]').getAttribute('aria-pressed'),'true');
  assert.match(await aModelPage.locator('#waveExplanation').textContent(),/không truyền qua nhân ngoài lỏng/);
  await aModelPage.locator('[data-wave="p"]').click();
  assert.match(await aModelPage.locator('#waveExplanation').textContent(),/truyền được qua chất rắn và chất lỏng/);

  await aModelPage.close();

  const responsivePages=[
    '/space.html?id=virtual-laboratories',
    '/space.html?id=scientific-data',
    '/space.html?id=learning-library',
    '/labs/simple-pendulum/index.html',
    '/simulations/hydrology/water-cycle/index.html',
    '/simulations/astronomy/earth-revolution/index.html'
  ];
  const page=await browser.newPage();
  for(const width of [320,360,390,430]){
    for(const url of responsivePages)await inspect(page,url,width,width===320?760:844);
  }

  await page.route('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/**',route=>route.fulfill({
    status:200,contentType:'application/json',
    body:JSON.stringify({
      type:'FeatureCollection',
      metadata:{generated:Date.now(),count:1},
      features:[{
        type:'Feature',
        properties:{mag:4.2,magType:'mww',place:'Browser test event',time:Date.now(),url:'https://earthquake.usgs.gov/'},
        geometry:{type:'Point',coordinates:[105,10,12.5]}
      }]
    })
  }));
  await page.goto(base+'/space.html?id=scientific-data',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('.space-data-status')?.dataset.state==='ready',{timeout:10000});
  assert.match(await page.locator('.space-data-status').textContent(),/1\/1 sự kiện phù hợp/);
  assert.equal(await page.locator('.space-data-chart-section rect.space-data-bar').count(),6);
  assert.match(await page.locator('.space-data-analysis').textContent(),/độ lớn lớn nhất 4,2/);
  assert.equal(await page.locator('.space-data-table tbody tr td').nth(2).textContent(),'mww');

  await page.goto(base+'/space.html?id=learning-library',{waitUntil:'domcontentloaded'});
  await page.locator('input[type="search"]').fill('Pendulums');
  assert.equal(await page.locator('.space-content-card').count(),1);
  assert.ok(await page.locator('.space-content-card').textContent().then(text=>text.includes('Tài liệu diễn giải')));
  assert.equal(await page.locator('.space-content-card a[href="labs/simple-pendulum/index.html"]').count(),1);
  await page.locator('input[type="search"]').fill('Các quá trình trong mô hình vòng tuần hoàn nước');
  assert.equal(await page.locator('.space-content-card').count(),1);
  assert.match(await page.locator('.space-content-card').textContent(),/SCIAVERSE biên soạn/);
  assert.equal(await page.locator('.space-content-card a[href="simulations/hydrology/water-cycle/index.html"]').count(),1);

  await page.goto(base+'/labs/simple-pendulum/index.html',{waitUntil:'domcontentloaded'});
  const periodBefore=await page.locator('#pendulumPeriod').textContent();
  await page.locator('#pendulumLength').evaluate(element=>{
    element.value='2';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  const periodAfter=await page.locator('#pendulumPeriod').textContent();
  assert.notEqual(periodBefore,periodAfter,'pendulum period must change with length');
  await page.locator('#pendulumMass').evaluate(element=>{
    element.value='2';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.equal(await page.locator('#pendulumPeriod').textContent(),periodAfter,'ideal pendulum period must not depend on bob mass');
  await page.locator('#pendulumPlay').click();
  await page.waitForTimeout(120);
  await page.locator('#pendulumPause').click();

  await page.goto(base+'/simulations/hydrology/water-cycle/index.html',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#waterStatus')?.dataset.state==='ready',{timeout:30000});
  assert.ok(await page.evaluate(()=>Boolean(window.THREE&&window.THREE.OrbitControls)),'local Three.js and OrbitControls must initialize');
  await page.locator('#waterSpeed').selectOption('2');
  await page.locator('#waterPlay').click();
  await page.waitForTimeout(2800);
  await page.locator('#waterPause').click();
  assert.equal(await page.locator('[data-process="condensation"]').getAttribute('aria-pressed'),'true','water cycle must advance to condensation');

  await page.goto(base+'/simulations/astronomy/earth-revolution/index.html',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#orbitStatus')?.dataset.state==='ready',{timeout:30000});
  assert.ok(await page.evaluate(()=>Boolean(window.THREE&&window.THREE.OrbitControls)),'local Three.js and OrbitControls must initialize');
  const orbitalDayBefore=await page.locator('#orbitDayValue').textContent();
  await page.locator('#orbitPlay').click();
  await page.waitForTimeout(300);
  await page.locator('#orbitPause').click();
  assert.notEqual(await page.locator('#orbitDayValue').textContent(),orbitalDayBefore,'orbital time must advance continuously');
  await page.locator('#orbitDay').evaluate(element=>{
    element.value='250';element.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.match(await page.locator('#orbitDayValue').textContent(),/Ngày mô phỏng/);

  await page.goto(base+'/simulations/astronomy/earth-revolution/index.html',{waitUntil:'domcontentloaded'});
  await page.locator('.model-knowledge-switch button').nth(1).click();
  await page.waitForFunction(()=>document.querySelector('.model-knowledge-panel h3'),{timeout:10000});
  await page.close();

  const navigationPage=await browser.newPage({viewport:{width:390,height:844}});
  await navigationPage.goto(base+'/',{waitUntil:'domcontentloaded'});
  const homepageImages=await navigationPage.locator('img.scene-photo').evaluateAll(images=>Promise.all(images.map(image=>new Promise(resolve=>{
    const probe=new Image();
    const timeout=window.setTimeout(()=>resolve({src:image.src,loaded:false,reason:'timeout'}),15000);
    probe.onload=()=>{window.clearTimeout(timeout);resolve({src:image.src,loaded:true});};
    probe.onerror=()=>{window.clearTimeout(timeout);resolve({src:image.src,loaded:false,reason:'network'});};
    probe.src=image.src;
  }))));
  for(const result of homepageImages)console.log('Homepage external image '+(result.loaded?'loaded: ':'unavailable: ')+result.src);
  await navigationPage.locator('#openMenu').click();
  assert.equal(await navigationPage.locator('#openMenu').getAttribute('aria-expanded'),'true');
  assert.equal(await navigationPage.locator('#mobileDrawer').getAttribute('aria-hidden'),'false');
  assert.equal(await navigationPage.locator('.app-shell').evaluate(element=>element.inert),true);
  assert.equal(await navigationPage.locator('#closeMenu').evaluate(element=>element===document.activeElement),true);
  await navigationPage.keyboard.press('Shift+Tab');
  assert.equal(await navigationPage.locator('#mobileDrawer a[href="#library"]').evaluate(element=>element===document.activeElement),true);
  await navigationPage.keyboard.press('Tab');
  assert.equal(await navigationPage.locator('#closeMenu').evaluate(element=>element===document.activeElement),true);
  await navigationPage.keyboard.press('Escape');
  assert.equal(await navigationPage.locator('#openMenu').getAttribute('aria-expanded'),'false');
  assert.equal(await navigationPage.locator('#openMenu').evaluate(element=>element===document.activeElement),true);
  await navigationPage.locator('#openMenu').click();
  await navigationPage.locator('#mobileDrawer a[href="#fields"]').click();
  assert.equal(new URL(navigationPage.url()).hash,'#fields');
  assert.equal(await navigationPage.locator('#mobileDrawer').getAttribute('aria-hidden'),'true');
  await navigationPage.waitForFunction(()=>window.scrollY>0);
  await navigationPage.locator('#fieldGrid a[href^="field.html"]').first().click();
  await navigationPage.waitForFunction(()=>document.querySelector('#fieldTitle')?.textContent!=='Đang tải lĩnh vực…');
  assert.equal(await navigationPage.locator('#fieldTitle').textContent(),'Trái Đất và môi trường');
  await navigationPage.waitForSelector('#fieldModels a');
  await navigationPage.locator('#fieldModels a').first().click();
  await navigationPage.waitForURL(url=>url.pathname.includes('/simulations/'));
  await navigationPage.locator('.standalone-back').click();
  await navigationPage.waitForURL(url=>url.pathname.endsWith('/space.html')&&url.searchParams.get('id')==='simulations');
  await navigationPage.waitForFunction(()=>document.querySelector('#spaceTitle')?.textContent==='Mô phỏng khoa học');
  await navigationPage.locator('.standalone-back').click();
  await navigationPage.waitForURL(url=>url.pathname.endsWith('/index.html')&&url.hash==='#spaces');
  await navigationPage.close();

  const dataPage=await browser.newPage({viewport:{width:390,height:844}});
  const usgsFeed='https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson';
  await dataPage.route(usgsFeed,route=>route.abort());
  await dataPage.goto(base+'/space.html?id=scientific-data',{waitUntil:'domcontentloaded'});
  await dataPage.waitForSelector('.space-data-status[data-state="error"]');
  assert.match(await dataPage.locator('.space-data-status').textContent(),/Không tải được dữ liệu USGS/);
  assert.equal(await dataPage.getByRole('link',{name:'Mở nguồn dữ liệu USGS'}).getAttribute('href'),'https://earthquake.usgs.gov/earthquakes/feed/v1.0/');
  await dataPage.unroute(usgsFeed);
  await dataPage.route(usgsFeed,route=>route.fulfill({
    status:200,
    contentType:'application/geo+json',
    body:JSON.stringify({
      metadata:{generated:Date.now()},
      features:[{properties:{mag:4.2,time:Date.now(),magType:'mb',place:'Kiểm thử dữ liệu',url:'https://earthquake.usgs.gov/earthquakes/eventpage/test'},geometry:{coordinates:[106.7,10.8,12]}}]
    })
  }));
  await dataPage.locator('.space-data-explorer button').click();
  await dataPage.waitForSelector('.space-data-status[data-state="ready"]');
  assert.equal(await dataPage.locator('.space-data-table tbody tr').count(),1);
  await dataPage.close();

  const liveDataPage=await browser.newPage({viewport:{width:390,height:844}});
  await liveDataPage.goto(base+'/space.html?id=scientific-data',{waitUntil:'domcontentloaded'});
  for(const range of ['day','week','month']){
    if(range!=='day')await liveDataPage.locator('#datasetRange').selectOption(range);
    await liveDataPage.waitForFunction(()=>['ready','error'].includes(document.querySelector('.space-data-status')?.dataset.state),{timeout:60000});
    const liveFeedState=await liveDataPage.locator('.space-data-status').getAttribute('data-state');
    if(liveFeedState==='ready'){
      assert.match(await liveDataPage.locator('.space-data-status').textContent(),/Cập nhật:/);
      assert.ok(await liveDataPage.locator('.space-data-table tbody tr').count()<=50,'live USGS feed must respect the 50-row display limit');
      console.log('USGS ComCat '+range+' feed: loaded in Chromium');
    }else{
      assert.equal(await liveDataPage.getByRole('link',{name:'Mở nguồn dữ liệu USGS'}).getAttribute('href'),'https://earthquake.usgs.gov/earthquakes/feed/v1.0/');
      console.log('USGS ComCat '+range+' feed: unavailable; source-link fallback rendered');
    }
  }
  await liveDataPage.close();

  const touchContext=await browser.newContext({
    viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2
  });
  const touchPage=await touchContext.newPage();
  const touchErrors=[];
  touchPage.on('pageerror',error=>touchErrors.push(error.message));
  await touchPage.goto(base+'/labs/simple-pendulum/index.html',{waitUntil:'domcontentloaded'});
  await touchPage.locator('#pendulumPlay').tap();
  await touchPage.locator('#pendulumPause').tap();
  await touchPage.goto(base+'/simulations/hydrology/water-cycle/index.html',{waitUntil:'domcontentloaded'});
  await touchPage.waitForFunction(()=>document.querySelector('#waterStatus')?.dataset.state==='ready',{timeout:30000});
  await touchPage.locator('#waterPlay').tap();
  await touchPage.locator('#waterPause').tap();
  await touchPage.goto(base+'/simulations/astronomy/earth-revolution/index.html',{waitUntil:'domcontentloaded'});
  await touchPage.waitForFunction(()=>document.querySelector('#orbitStatus')?.dataset.state==='ready',{timeout:30000});
  await touchPage.locator('#orbitPlay').tap();
  await touchPage.locator('#orbitPause').tap();
  await touchPage.emulateMedia({reducedMotion:'reduce'});
  await touchPage.goto(base+'/simulations/astronomy/solar-system/index.html',{waitUntil:'domcontentloaded'});
  await touchPage.waitForSelector('#solarPlay');
  await touchPage.waitForFunction(()=>document.querySelector('#solarLoading')?.hidden===true,{timeout:30000});
  await touchPage.waitForFunction(()=>document.querySelector('#solarPlay')?.getAttribute('aria-pressed')==='false',{timeout:30000});
  assert.equal(touchErrors.length,0,'touch interaction page errors: '+touchErrors.join(' | '));
  await touchContext.close();
  console.log('Browser smoke test passed: 35 model pages at 4 widths with advanced content, keyboard focus and reduced motion; 35 model-specific interaction checks; 6 field pages and 6 key pages at 4 widths, live data analysis, lab and 3D controls, touch input.');
}finally{
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
