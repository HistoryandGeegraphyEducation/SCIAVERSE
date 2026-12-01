(() => {
  'use strict';
  const byId=id=>document.getElementById(id);
  const canvas=byId('rainforestCanvas');
  const stage=byId('rainforestStage');
  const status=byId('rainforestStatus');
  const listeners=[];
  const layerInfo={
    emergent:{
      name:'Tầng vượt tán',
      description:'Một số cây cao vươn lên trên mặt tán chung, tạo thành các đỉnh cây phân tán.',
      conditions:'Nhận ánh sáng trực tiếp và chịu tác động mạnh hơn của gió, mưa và biến động nhiệt.',
      organisms:'Các cây gỗ cao vượt khỏi tầng tán; số lượng thường ít hơn các cây thuộc tầng tán.'
    },
    canopy:{
      name:'Tầng tán',
      description:'Các tán cây lớn liên kết thành lớp mái thực vật chủ yếu của rừng.',
      conditions:'Nhận phần lớn ánh sáng trực tiếp; tán cây làm giảm ánh sáng và thay đổi lượng nước đi xuống tầng thấp.',
      organisms:'Cây gỗ trưởng thành, dây leo, thực vật phụ sinh và nhiều nhóm động vật sống trên tán.'
    },
    understory:{
      name:'Tầng dưới tán',
      description:'Nằm dưới tầng tán, gồm cây non, cây bụi và các dạng thực vật thấp hơn.',
      conditions:'Ánh sáng yếu hơn, độ ẩm thường cao và vi khí hậu chịu ảnh hưởng của lớp tán phía trên.',
      organisms:'Cây non, cây bụi, dương xỉ, cau cọ thấp và dây leo.'
    },
    floor:{
      name:'Tầng mặt đất',
      description:'Lớp nền rừng nhận lá rụng, cành gãy và các vật chất hữu cơ từ những tầng phía trên.',
      conditions:'Ánh sáng hạn chế; nền rừng thường ẩm. Phân giải vật chất hữu cơ diễn ra mạnh trong điều kiện nóng ẩm.',
      organisms:'Thảm mục, nấm, vi khuẩn, động vật không xương sống và cây con chịu bóng.'
    }
  };
  let renderer=null,scene=null,camera=null,controls=null,resizeObserver=null;
  let frame=0,lastTime=0,disposed=false,raining=false,rainPoints=null;
  let rainPositions=null,rainSpeeds=null;
  const layerGroups={};
  const canopyCrowns=[];
  const TRef=()=>window.THREE;

  function listen(target,event,handler,options){
    target.addEventListener(event,handler,options);
    listeners.push([target,event,handler,options]);
  }
  function statusText(message,state){
    status.textContent=message;
    status.dataset.state=state;
  }
  function requestRender(){
    if(disposed||!renderer||frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      if(!disposed&&renderer&&scene&&camera)renderer.render(scene,camera);
    });
  }
  function makeMaterial(T,color,roughness=0.95){
    return new T.MeshStandardMaterial({color,roughness,metalness:0});
  }
  function addTree(T,group,x,z,height,crownRadius,seed,layer){
    const tree=new T.Group();
    tree.position.set(x,0,z);
    const trunk= new T.Mesh(
      new T.CylinderGeometry(Math.max(.08,height*.018),Math.max(.13,height*.026),height*.72,8),
      makeMaterial(T,0x66513a)
    );
    trunk.position.y=height*.36;
    tree.add(trunk);
    const greens=[0x345b3e,0x416a46,0x4b744b,0x2e523b];
    for(let i=0;i<3;i++){
      const crown=new T.Mesh(
        new T.SphereGeometry(crownRadius*(i===0?1:.68),18,14),
        makeMaterial(T,greens[(seed+i)%greens.length])
      );
      crown.scale.set(1.25,.76,1);
      crown.position.set((i-1)*crownRadius*.48,height*.72+(i===1?crownRadius*.38:0),(i%2?1:-1)*crownRadius*.18);
      crown.userData.crownBaseScale=crown.scale.clone();
      tree.add(crown);
      if(layer==='canopy')canopyCrowns.push(crown);
    }
    group.add(tree);
    return tree;
  }
  function addUnderstoryPlant(T,group,x,z,scale,seed){
    const plant=new T.Group();
    plant.position.set(x,0,z);
    const stem=new T.Mesh(new T.CylinderGeometry(.035,.055,scale*1.1,6),makeMaterial(T,0x6a6340));
    stem.position.y=scale*.55;
    plant.add(stem);
    for(let i=0;i<5;i++){
      const leaf=new T.Mesh(new T.ConeGeometry(scale*.22,scale*.9,5),makeMaterial(T,[0x3f6848,0x527c50,0x355d40][(seed+i)%3]));
      leaf.position.set(Math.cos(i*1.256)*scale*.22,scale*.5,Math.sin(i*1.256)*scale*.22);
      leaf.rotation.z=(i-2)*.16;
      plant.add(leaf);
    }
    group.add(plant);
  }
  function buildLayers(T){
    const floor=makeMaterial(T,0x3c4937);
    const ground=new T.Mesh(new T.PlaneGeometry(26,22),floor);
    ground.rotation.x=-Math.PI/2;
    ground.position.y=-.08;
    scene.add(ground);

    ['emergent','canopy','understory','floor'].forEach(id=>{
      layerGroups[id]=new T.Group();
      scene.add(layerGroups[id]);
    });

    [[-6,-3,13,1.65,0],[0,1,14,1.85,1],[6,-2,12.5,1.55,2]].forEach(item=>{
      addTree(T,layerGroups.emergent,item[0],item[1],item[2],item[3],item[4],'emergent');
    });

    const canopyPositions=[
      [-8,-6],[-4,-6],[0,-6],[4,-6],[8,-6],
      [-8,0],[-4,0],[0,0],[4,0],[8,0],
      [-6,6],[-2,6],[2,6],[6,6]
    ];
    canopyPositions.forEach((p,i)=>addTree(T,layerGroups.canopy,p[0],p[1],7.5+(i%3)*.55,1.75+(i%2)*.18,i,'canopy'));

    const understoryPositions=[
      [-8,-4],[-5,-1],[-2,-4],[2,-3],[5,-1],[8,-4],
      [-7,4],[-3,3],[1,4],[5,4],[8,2]
    ];
    understoryPositions.forEach((p,i)=>addUnderstoryPlant(T,layerGroups.understory,p[0],p[1],2.3+(i%3)*.35,i));

    for(let i=0;i<24;i++){
      const x=((i*37)%230)/10-11.5;
      const z=((i*53)%180)/10-9;
      addUnderstoryPlant(T,layerGroups.floor,x,z,.35+(i%4)*.08,i+2);
    }

    const guides=[2.6,7.2,11.8];
    guides.forEach((y,index)=>{
      const lineGeometry=new T.BufferGeometry().setFromPoints([
        new T.Vector3(-12,y,0),new T.Vector3(12,y,0)
      ]);
      scene.add(new T.Line(lineGeometry,new T.LineBasicMaterial({color:0x91a69b,transparent:true,opacity:.22,dashSize:.25,gapSize:.18})));
    });
  }
  function buildRain(T){
    const count=220;
    rainPositions=new Float32Array(count*3);
    rainSpeeds=new Float32Array(count);
    for(let i=0;i<count;i++){
      rainPositions[i*3]=((i*37)%250)/10-12.5;
      rainPositions[i*3+1]=((i*61)%150)/10;
      rainPositions[i*3+2]=((i*43)%210)/10-10.5;
      rainSpeeds[i]=4+(i%7)*.6;
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(rainPositions,3));
    rainPoints=new T.Points(geometry,new T.PointsMaterial({color:0xa9c7d5,size:.045,transparent:true,opacity:.7}));
    rainPoints.visible=raining;
    scene.add(rainPoints);
  }
  function updateLayer(id){
    Object.entries(layerGroups).forEach(([key,group])=>{
      group.traverse(object=>{
        if(!object.isMesh||!object.material)return;
        if(!object.material.userData.baseColor)object.material.userData.baseColor=object.material.color.getHex();
        const selected=key===id;
        object.material.color.setHex(selected?object.material.userData.baseColor:0x68736a);
        if(object.material.emissive)object.material.emissive.setHex(selected?0x102417:0x000000);
      });
    });
    document.querySelectorAll('[data-layer]').forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.layer===id));
    });
    const info=layerInfo[id];
    byId('rainforestLayerName').textContent=info.name;
    byId('rainforestLayerDescription').textContent=info.description;
    byId('rainforestLayerConditions').textContent=info.conditions;
    byId('rainforestLayerOrganisms').textContent=info.organisms;
    requestRender();
  }
  function updateCanopyDensity(){
    const factor={sparse:.78,medium:1,dense:1.2}[byId('canopyDensity').value]||1;
    canopyCrowns.forEach(crown=>{
      const base=crown.userData.crownBaseScale;
      crown.scale.set(base.x*factor,base.y*factor,base.z*factor);
    });
    requestRender();
  }
  function animate(timestamp){
    frame=0;
    if(disposed||!renderer||!raining||document.hidden)return;
    const delta=lastTime?Math.min((timestamp-lastTime)/1000,.05):0;
    lastTime=timestamp;
    for(let i=0;i<rainSpeeds.length;i++){
      const index=i*3+1;
      rainPositions[index]-=rainSpeeds[i]*delta;
      if(rainPositions[index]<0)rainPositions[index]=14;
    }
    rainPoints.geometry.attributes.position.needsUpdate=true;
    renderer.render(scene,camera);
    frame=requestAnimationFrame(animate);
  }
  function setRain(value){
    raining=Boolean(value);
    if(rainPoints)rainPoints.visible=raining;
    byId('rainforestRain').setAttribute('aria-pressed',String(raining));
    byId('rainforestRain').textContent=raining?'Tắt mưa':'Bật mưa';
    if(raining){lastTime=0;if(!frame)frame=requestAnimationFrame(animate);}
    else{if(frame)cancelAnimationFrame(frame);frame=0;requestRender();}
  }
  function resize(){
    if(!renderer||!camera||disposed)return;
    const width=Math.max(1,stage.clientWidth),height=Math.max(1,stage.clientHeight);
    renderer.setSize(width,height,false);
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
    requestRender();
  }
  function cleanup(){
    if(disposed)return;
    disposed=true;
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    resizeObserver?.disconnect();
    listeners.forEach(([target,event,handler,options])=>target.removeEventListener(event,handler,options));
    controls?.dispose?.();
    if(scene){
      scene.traverse(object=>{
        object.geometry?.dispose?.();
        if(object.material){
          const materials=Array.isArray(object.material)?object.material:[object.material];
          materials.forEach(material=>material.dispose?.());
        }
      });
      scene.clear();
    }
    renderer?.dispose?.();
    renderer?.forceContextLoss?.();
    renderer=null;
  }
  function initialize(T){
    scene=new T.Scene();
    scene.background=new T.Color(0x10171b);
    camera=new T.PerspectiveCamera(42,1,.1,100);
    camera.position.set(13,10,17);
    camera.lookAt(0,6,0);
    renderer=new T.WebGLRenderer({canvas,antialias:window.devicePixelRatio<=1.5,alpha:false,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.setSize(Math.max(1,stage.clientWidth),Math.max(1,stage.clientHeight),false);
    if(T.sRGBEncoding)renderer.outputEncoding=T.sRGBEncoding;
    scene.add(new T.HemisphereLight(0xdbe8df,0x28352b,1.05));
    const sunlight=new T.DirectionalLight(0xffedcf,1.45);
    sunlight.position.set(-8,16,6);
    scene.add(sunlight);
    buildLayers(T);
    buildRain(T);
    controls=new T.OrbitControls(camera,renderer.domElement);
    controls.enableDamping=false;
    controls.enablePan=false;
    controls.minDistance=11;
    controls.maxDistance=34;
    controls.maxPolarAngle=Math.PI*.49;
    controls.target.set(0,5.8,0);
    controls.addEventListener('change',requestRender);
    resizeObserver=window.ResizeObserver?new ResizeObserver(resize):null;
    if(resizeObserver)resizeObserver.observe(stage);
    else listen(window,'resize',resize,{passive:true});
    updateLayer('canopy');
    updateCanopyDensity();
    statusText('Mô hình 3D đã sẵn sàng','ready');
    resize();
    if(raining&&!frame)frame=requestAnimationFrame(animate);
  }

  document.querySelectorAll('[data-layer]').forEach(button=>listen(button,'click',()=>updateLayer(button.dataset.layer)));
  listen(byId('canopyDensity'),'change',updateCanopyDensity);
  listen(byId('rainforestRain'),'click',()=>setRain(!raining));
  listen(document,'visibilitychange',()=>{
    if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0;lastTime=0;}
    else if(raining&&!frame)frame=requestAnimationFrame(animate);
    else requestRender();
  });
  listen(window,'pagehide',cleanup,{once:true});
  const threeReady=window.SCIAVERSE_THREE_READY||Promise.reject(new Error('Thiếu bộ nạp thư viện 3D.'));
  const controlsReady=window.SCIAVERSE_ORBIT_CONTROLS_READY||Promise.resolve();
  Promise.all([threeReady,controlsReady]).then(([T])=>{
    if(!disposed)initialize(T);
  }).catch(error=>{
    statusText(error.message||'Không thể khởi tạo mô hình 3D.','error');
  });
})();
