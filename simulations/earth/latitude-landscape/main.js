(() => {
'use strict';
const $=id=>document.getElementById(id),slider=$('latitudeValue'),stage=$('latitudeStage');
const DEG=Math.PI/180;
let renderer=null,scene=null,camera=null,controls=null,earth=null,marker=null,selectedRing=null,texture=null,resizeObserver=null,resizeHandler=null,disposed=false,frame=0;
function classify(latitude){
 const a=Math.abs(latitude),hemisphere=latitude<0?'Nam':latitude>0?'Bắc':'Xích đạo';
 let zone,landscape;
 if(a<=10){zone='Vùng xích đạo';landscape='Nhiều khu vực có nhiệt độ cao quanh năm; rừng mưa nhiệt đới có thể phát triển ở nơi mưa dồi dào, nhưng vẫn có các vùng rừng thưa và cảnh quan khác tùy lượng mưa.';}
 else if(a<=23.5){zone='Đới nhiệt đới';landscape='Có thể gặp rừng nhiệt đới, xavan, thảo nguyên khô và hoang mạc; sự phân bố phụ thuộc mạnh vào hoàn lưu khí quyển và lượng mưa.';}
 else if(a<=35){zone='Đới cận nhiệt';landscape='Có thể gặp khí hậu cận nhiệt ẩm, kiểu Địa Trung Hải hoặc hoang mạc; địa hình và khoảng cách tới biển tạo khác biệt lớn.';}
 else if(a<=55){zone='Đới ôn hòa';landscape='Thường có tính mùa rõ hơn, với rừng ôn đới, đồng cỏ và các vùng khô hạn tùy vị trí lục địa và hoàn lưu gió.';}
 else if(a<=66.5){zone='Đới cận cực';landscape='Nhiệt độ thấp, mùa sinh trưởng ngắn; rừng lá kim và lãnh nguyên có thể xuất hiện theo điều kiện địa phương.';}
 else{zone='Đới cực';landscape='Bức xạ Mặt Trời thấp theo mùa; cảnh quan có thể gồm lãnh nguyên, băng tuyết và hoang mạc lạnh.';}
 return {zone,landscape,hemisphere};
}
function update(){
 const lat=Number(slider.value),info=classify(lat);
 $('latitudeOutput').textContent=Math.abs(lat)+'° '+(lat<0?'Nam':lat>0?'Bắc':'');
 $('latitudeZone').textContent=info.zone;$('latitudeHemisphere').textContent=info.hemisphere;
 $('latitudeSunAngle').textContent=(90-Math.abs(lat)).toFixed(1).replace('.',',')+'°';
 $('latitudeLandscape').textContent=info.landscape;
 if(earth&&selectedRing){
  const phi=lat*DEG,r=1.67*Math.cos(phi);
  selectedRing.geometry.dispose();selectedRing.geometry=new window.THREE.TorusGeometry(Math.max(.015,r),.014,6,120);
  selectedRing.position.y=1.67*Math.sin(phi);
  marker.position.set(1.67*Math.cos(phi),1.67*Math.sin(phi),0);
  requestRender();
 }
}
function requestRender(){if(!renderer||disposed||frame)return;frame=requestAnimationFrame(()=>{frame=0;if(!disposed)renderer.render(scene,camera);});}
function resize(){if(!renderer||!camera||disposed)return;const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();requestRender();}
function cleanup(){if(disposed)return;disposed=true;if(frame)cancelAnimationFrame(frame);resizeObserver?.disconnect();if(resizeHandler)window.removeEventListener('resize',resizeHandler);controls?.dispose?.();if(scene){scene.traverse(o=>{o.geometry?.dispose?.();if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{m.map?.dispose?.();m.dispose?.();});}});scene.clear();}texture?.dispose?.();renderer?.dispose?.();renderer?.forceContextLoss?.();renderer=null;}
function initialize(T){
 scene=new T.Scene();scene.background=new T.Color(0x10171b);camera=new T.PerspectiveCamera(40,1,.1,100);camera.position.set(0,2.8,5.6);camera.lookAt(0,0,0);
 renderer=new T.WebGLRenderer({canvas:$('latitudeCanvas'),antialias:window.devicePixelRatio<=1.5,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setSize(Math.max(1,stage.clientWidth),Math.max(1,stage.clientHeight),false);if(T.sRGBEncoding)renderer.outputEncoding=T.sRGBEncoding;
 scene.add(new T.AmbientLight(0xffffff,.55));const light=new T.DirectionalLight(0xffffff,1.2);light.position.set(-4,5,6);scene.add(light);
 earth=new T.Mesh(new T.SphereGeometry(1.65,64,48),new T.MeshPhongMaterial({color:0x477e91,shininess:8}));scene.add(earth);
 const loader=new T.TextureLoader();loader.load('../../../assets/earth-blue-marble.png',map=>{if(disposed){map.dispose();return;}texture=map;if(T.sRGBEncoding)map.encoding=T.sRGBEncoding;earth.material.map=map;earth.material.color.set(0xffffff);earth.material.needsUpdate=true;requestRender();},undefined,()=>{});
 const rings=[0,23.44,-23.44,66.56,-66.56];
 rings.forEach((lat,index)=>{const ring=new T.Mesh(new T.TorusGeometry(Math.max(.015,1.65*Math.cos(lat*DEG)),index===0?.009:.006,5,120),new T.MeshBasicMaterial({color:index===0?0xc7d4cf:0x83978f,transparent:true,opacity:index===0?.65:.35}));ring.rotation.x=Math.PI/2;ring.position.y=1.65*Math.sin(lat*DEG);scene.add(ring);});
 selectedRing=new T.Mesh(new T.TorusGeometry(1.65*Math.cos(21*DEG),.014,6,120),new T.MeshBasicMaterial({color:0xf0c879}));selectedRing.rotation.x=Math.PI/2;scene.add(selectedRing);
 marker=new T.Mesh(new T.SphereGeometry(.055,16,12),new T.MeshBasicMaterial({color:0xf0c879}));scene.add(marker);
 controls=new T.OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.enablePan=false;controls.minDistance=4;controls.maxDistance=9;controls.target.set(0,0,0);controls.addEventListener('change',requestRender);
 resizeObserver=window.ResizeObserver?new ResizeObserver(resize):null;if(resizeObserver)resizeObserver.observe(stage);else{resizeHandler=resize;window.addEventListener('resize',resizeHandler,{passive:true});}
 $('latitudeStatus').textContent='Mô hình 3D đã sẵn sàng';$('latitudeStatus').dataset.state='ready';update();resize();
}
slider.addEventListener('input',update);window.addEventListener('pagehide',cleanup,{once:true});
const a=window.SCIAVERSE_THREE_READY||Promise.reject(new Error('Thiếu thư viện 3D.')),b=window.SCIAVERSE_ORBIT_CONTROLS_READY||Promise.resolve();
Promise.all([a,b]).then(([T])=>{if(!disposed)initialize(T);}).catch(error=>{$('latitudeStatus').textContent=error.message||'Không thể khởi tạo mô hình.';$('latitudeStatus').dataset.state='error';});
update();
})();