import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const json=relative=>JSON.parse(read(relative));
const exists=relative=>fs.existsSync(path.join(root,relative));
const filesUnder=directory=>fs.readdirSync(path.join(root,directory),{withFileTypes:true}).flatMap(entry=>{
  const relative=path.posix.join(directory,entry.name);
  return entry.isDirectory()?filesUnder(relative):[relative];
});

test('Registry IDs and implementation paths are unique and present',()=>{
  const registry=json('data/model-registry.json');
  const ids=registry.map(item=>item.id);
  assert.equal(new Set(ids).size,ids.length,'duplicate model IDs');
  const paths=registry.filter(item=>item.implementationPath).map(item=>item.implementationPath);
  assert.equal(new Set(paths).size,paths.length,'duplicate implementation paths');
  for(const relative of paths)assert.ok(exists(relative),'missing implementation: '+relative);
});

test('Every pilot page has the shared knowledge-level module',()=>{
  const registry=json('data/model-registry.json').filter(item=>item.implementationPath);
  const index=json('data/model-knowledge-index.json');
  assert.equal(Object.keys(index).length,registry.length);
  for(const model of registry){
    assert.ok(index[model.id],'missing knowledge index: '+model.id);
    assert.ok(exists(index[model.id]),'missing model audit: '+index[model.id]);
    const html=read(model.implementationPath);
    assert.ok(html.includes('<script src="../../model-levels.js')&&html.includes(' defer></script>'),model.id+' must load the shared knowledge-level module');

  }
  assert.ok(exists('simulations/model-levels.js'));
  assert.ok(read('space.js').includes('dataset.spatialCoverage'));
  assert.ok(read('space.js').includes('dataset.units'));
  assert.ok(read('space.js').includes('dataset.license'));
  assert.ok(read('space.js').includes('properties.magType'));
  assert.ok(read('space.js').includes('space-data-chart-section'));
  assert.ok(read('space.js').includes('resource.relatedItems'));
  assert.ok(exists('simulations/model-accessibility.css'));
  assert.match(read('simulations/model-levels.js'),/model-accessibility\.css/);
});

test('All four spaces have registered content and required metadata',()=>{
  const spaces=json('data/spaces.json');
  assert.equal(spaces.length,4);
  for(const item of spaces){
    assert.ok(item.implementationStatus,item.id+' missing implementationStatus');
  }
  for(const id of ['virtual-laboratories','scientific-data','learning-library']){
    assert.equal(spaces.find(item=>item.id===id).implementationStatus,'functional-pilot');
  }
  const labs=json('data/virtual-labs.json');
  assert.ok(labs.length>0);
  for(const lab of labs){
    for(const key of ['title','fieldId','experimentQuestion','variables','procedure','safetyNotes','dataModel','sources','implementationPath'])assert.ok(lab[key],lab.id+' missing '+key);
    assert.ok(exists(lab.implementationPath));
  }
  const datasets=json('data/scientific-datasets.json');
  assert.ok(datasets.length>0);
  for(const item of datasets){
    for(const key of ['title','provider','sourceUrl','timeRange','spatialCoverage','units','methodology','license'])assert.ok(item[key],item.id+' missing '+key);
    assert.ok(Object.values(item.feedUrls).every(url=>/^https:\/\//.test(url)));
  }
  const resources=json('data/learning-resources.json');
  assert.ok(resources.length>=5);
  assert.ok(resources.some(item=>item.resourceType==='SCIAVERSE biên soạn'));
  assert.ok(resources.some(item=>item.resourceType==='Tài liệu gốc'));
  assert.ok(resources.some(item=>item.resourceType==='Tài liệu diễn giải'));
  for(const item of resources){
    for(const key of ['title','creator','publisher','sourceUrl','license','relatedFields','resourceType','relatedItems'])assert.ok(item[key],item.id+' missing '+key);
    assert.ok(/^https:\/\//.test(item.sourceUrl));
  }
});

test('Local Three.js runtime is pinned and does not depend on public CDNs',()=>{
  const loader=read('three-loader.js');
  assert.match(loader,/vendor\/three-r128\.min\.js/);
  assert.match(loader,/vendor\/OrbitControls-r128\.js/);
  assert.doesNotMatch(loader,/cdnjs|jsdelivr|unpkg/i);
  assert.ok(exists('vendor/three-r128.min.js'));
  assert.ok(exists('vendor/OrbitControls-r128.js'));
  assert.ok(exists('vendor/THREE-LICENSE.txt'));
});

test('Model playback and lab controls are present',()=>{
  const water=read('simulations/hydrology/water-cycle/index.html');
  const orbit=read('simulations/astronomy/earth-revolution/index.html');
  const lab=read('labs/simple-pendulum/index.html');
  for(const id of ['waterPlay','waterPause','waterReset','waterSpeed'])assert.ok(water.includes('id="'+id+'"'));
  for(const id of ['orbitDay','orbitPlay','orbitPause','orbitReset','orbitSpeed'])assert.ok(orbit.includes('id="'+id+'"'));
  for(const id of ['pendulumLength','pendulumGravity','pendulumMass','pendulumAngle','pendulumPlay','pendulumPause'])assert.ok(lab.includes('id="'+id+'"'));
  assert.ok(lab.includes('pendulum-safety'));
  assert.ok(lab.includes('Vật nặng được coi là chất điểm'));
});

test('No middle-dot separators in newly introduced space and knowledge files',()=>{
  const paths=[
    'space.js','space.html','spaces.css','field.html','field.js','field-profile.css','data/fields.json','simulations/model-levels.js',
    'data/virtual-labs.json','data/scientific-datasets.json','data/climate-ho-chi-minh-1991-2020.json','data/population-regions-2024.json','data/population-density-2024.json',
    'data/learning-resources.json','data/model-knowledge-index.json',
    'labs/simple-pendulum/index.html','labs/simple-pendulum/main.js','labs/simple-pendulum/styles.css',
    'simulations/astronomy/day-night/index.html','simulations/astronomy/day-night/main.js','simulations/astronomy/day-night/styles.css',
    'simulations/biology/food-web/index.html','simulations/biology/food-web/main.js','simulations/biology/food-web/styles.css',
    'simulations/biology/rainforest/index.html','simulations/biology/rainforest/main.js','simulations/biology/rainforest/styles.css',
    'simulations/earth/time-zones/index.html','simulations/earth/time-zones/main.js','simulations/earth/time-zones/styles.css',
    'simulations/earth/seasons/index.html','simulations/earth/seasons/main.js','simulations/earth/seasons/styles.css',
    'simulations/earth/pressure-wind/index.html','simulations/earth/pressure-wind/main.js','simulations/earth/pressure-wind/styles.css',
    'simulations/earth/clouds-rain/index.html','simulations/earth/clouds-rain/main.js','simulations/earth/clouds-rain/styles.css',
    'simulations/earth/condensation/index.html','simulations/earth/condensation/main.js','simulations/earth/condensation/styles.css',
    'simulations/earth/greenhouse/index.html','simulations/earth/greenhouse/main.js','simulations/earth/greenhouse/styles.css',
    'simulations/earth/climate-chart/index.html','simulations/earth/climate-chart/main.js','simulations/earth/climate-chart/styles.css',
'simulations/earth/glacier/index.html','simulations/earth/glacier/main.js','simulations/earth/glacier/styles.css',
    'simulations/earth/ocean-motion/index.html','simulations/earth/ocean-motion/main.js','simulations/earth/ocean-motion/styles.css',
    'simulations/earth/soil/index.html','simulations/earth/soil/main.js','simulations/earth/soil/styles.css',
    'simulations/earth/field-orientation/index.html','simulations/earth/field-orientation/main.js','simulations/earth/field-orientation/styles.css',
    'simulations/earth/latitude-landscape/index.html','simulations/earth/latitude-landscape/main.js','simulations/earth/latitude-landscape/styles.css',
    'simulations/earth/population/index.html','simulations/earth/population/main.js','simulations/earth/population/styles.css',
    'simulations/earth/land-change/index.html','simulations/earth/land-change/main.js','simulations/earth/land-change/styles.css',
    'simulations/earth/sustainable-resources/index.html','simulations/earth/sustainable-resources/main.js','simulations/earth/sustainable-resources/styles.css'
  ];
  for(const relative of paths){
    const value=read(relative);
    const prohibitedSeparators=[String.fromCodePoint(0x2022),String.fromCodePoint(0x00B7)];
    assert.ok(!prohibitedSeparators.some(separator=>value.includes(separator)),relative+' contains a prohibited separator');
  }
});


test('Registry schema and implementation states are internally consistent',()=>{
  const registry=json('data/model-registry.json');
  const scientificStates=new Set(['validated','in-review','not-reviewed']);
  const implementationStates=new Set(['verified-in-build','sciaverse-pilot-in-progress','not-migrated']);
  const implementationTypes=new Set(['independent-module','shared-catalog','shared-process-engine']);
  for(const model of registry){
    for(const key of ['id','title','fieldId','sourceProject','sourcePath','implementationType','scientificStatus','implementationStatus','notes']){
      assert.ok(typeof model[key]==='string'&&model[key].trim(),model.id+' missing '+key);
    }
    assert.ok(scientificStates.has(model.scientificStatus),model.id+' has unknown scientificStatus');
    assert.ok(implementationStates.has(model.implementationStatus),model.id+' has unknown implementationStatus');
    assert.ok(implementationTypes.has(model.implementationType),model.id+' has unknown implementationType');
    if(model.implementationStatus==='not-migrated'){
      assert.equal(model.implementationPath,undefined,model.id+' must not claim an implementation path before migration');
    }else{
      assert.ok(typeof model.implementationPath==='string'&&model.implementationPath.trim(),model.id+' needs an implementation path');
    }
    if(model.acceptanceRecord){
      for(const key of ['status','date','basis'])assert.ok(model.acceptanceRecord[key],model.id+' acceptanceRecord missing '+key);
      assert.match(model.acceptanceRecord.date,/^\d{4}-\d{2}-\d{2}$/);
    }
  }
});


test('Registry acceptance records and simulation page inventory are consistent',()=>{
  const registry=json('data/model-registry.json');
  const implemented=registry.filter(model=>model.implementationPath);
  const registeredPaths=new Set(implemented.map(model=>model.implementationPath));
  for(const model of registry){
    if(model.implementationPath){
      assert.ok(!path.isAbsolute(model.implementationPath),model.id+' implementation path must be relative');
      assert.ok(!model.implementationPath.split('/').includes('..'),model.id+' implementation path must stay inside the repository');
      assert.equal(path.extname(model.implementationPath),'.html',model.id+' implementation path must point to an HTML entry page');
    }
    if(model.scientificStatus==='validated'){
      assert.ok(model.acceptanceRecord,model.id+' validated model needs an acceptance record');
    }
    if(model.acceptanceRecord){
      assert.equal(model.scientificStatus,'validated',model.id+' has an acceptance record but is not scientifically validated');
      assert.equal(model.acceptanceRecord.status,'accepted',model.id+' acceptance record must be accepted');
      const date=model.acceptanceRecord.date;
      assert.match(date,/^\d{4}-\d{2}-\d{2}$/,model.id+' acceptance date must use YYYY-MM-DD');
      assert.equal(new Date(date+'T00:00:00Z').toISOString().slice(0,10),date,model.id+' acceptance date must be a real calendar date');
      assert.ok(typeof model.acceptanceRecord.basis==='string'&&model.acceptanceRecord.basis.trim(),model.id+' acceptance record needs a basis');
    }
  }
  const simulationPages=filesUnder('simulations').filter(relative=>path.basename(relative)==='index.html');
  for(const relative of simulationPages){
    assert.ok(registeredPaths.has(relative),'unregistered simulation page: '+relative);
  }
  assert.equal(simulationPages.length,implemented.length,'Registry and simulation page inventory must have the same number of entries');
});


test('Six scientific fields have independent profiles and declared laboratory scope',()=>{
  const fields=json('data/fields.json');
  assert.equal(fields.length,6);
  const ids=new Set(fields.map(field=>field.id));
  assert.equal(ids.size,6);
  for(const field of fields){
    assert.ok(field.profile,field.id+' missing science profile');
    for(const key of ['scope','foundations','objects','methods','tools','labScope','labStatus']){
      assert.ok(field.profile[key],field.id+' missing profile '+key);
    }
    for(const key of ['foundations','objects','methods','tools']){
      assert.ok(Array.isArray(field.profile[key])&&field.profile[key].length>=3,field.id+' needs '+key);
    }
  }
});

test('Superseded Registry entries resolve to one existing implementation',()=>{
  const registry=json('data/model-registry.json');
  const ids=new Set(registry.map(model=>model.id));
  for(const model of registry.filter(item=>item.supersededBy)){
    assert.ok(ids.has(model.supersededBy),model.id+' points to an unknown superseding model');
    const target=registry.find(item=>item.id===model.supersededBy);
    assert.ok(target.implementationPath,model.id+' superseding model needs an implementation');
    assert.equal(model.implementationStatus,'not-migrated');
    assert.equal(model.implementationPath,undefined);
  }
  const pending=registry.filter(model=>model.implementationStatus==='not-migrated'&&!model.supersededBy);
  assert.equal(pending.length,0,'pending implementation count must exclude superseded aliases');
});


test('Ho Chi Minh City climate normals retain source metadata and all months',()=>{
  const data=json('data/climate-ho-chi-minh-1991-2020.json');
  assert.equal(data.period,'1991–2020');
  assert.match(data.sourceUrl,/worldweather\.wmo\.int/);
  assert.equal(data.months.length,12);
  const september=data.months[8];
  assert.equal(september.tmin,25.0);
  assert.equal(september.tmax,32.6);
  assert.equal(september.precipitation,273.0);
  assert.equal(september.rainDays,18.0);
});


test('Population datasets retain source metadata and internally consistent regional totals',()=>{
  const regions=json('data/population-regions-2024.json');
  const density=json('data/population-density-2024.json');
  assert.equal(regions.year,2024);
  assert.equal(regions.regions.reduce((sum,item)=>sum+item.population,0),regions.world);
  assert.equal(regions.regions[1].population,4806898000);
  assert.match(regions.sourceUrl,/population\.un\.org/);
  assert.equal(density.year,2024);
  assert.equal(density.countries.length,10);
  assert.equal(density.countries.find(item=>item.code==='BGD').density,1333.35);
  assert.match(density.sourceUrl,/data\.worldbank\.org/);
});
