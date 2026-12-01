(() => {
'use strict';
const $=id=>document.getElementById(id),dayInput=$('seasonDay'),stage=$('seasonsStage'),canvas=$('seasonsCanvas'),status=$('seasonsStatus');
const DEG=Math.PI/180,TAU=Math.PI*2,tilt=23.44*DEG;
let renderer=null,scene=null,camera=null,controls=null,earthGroup=null,earth=null,axis=null,texture=null,resizeObserver=null,resizeHandler=null,frame=0,disposed=false;
function seasonFor(day){if(day>=80&&day<172)return 'Xuân';if(day>=172&&day<266)return 'Hạ';if(day>=266&&day<355)return 'Thu';return 'Đông';}
function declination(day){return 23.44*Math.sin(TAU*(day-80)/365);}
function update(){
 const day=Number(dayInput.value),dec=declination(day);
 $('seasonDayValue').textContent='Ngày '+day;
 $('seasonDeclination').textContent=dec.toFixed(2).replace('.',',')+'°';
 $('northSeason').textContent=seasonFor(day);
 const opposite={Xuân:'Thu',Hạ:'Đông',Thu:'Xuân',Đông:'Hạ'};
 $('southSeason').textContent=opposite[seasonFor(day)];
 if(earthGroup){
  const theta=Math.PI/2+(day-80)/365*TAU;
  earthGroup.position.set(Math.cos(theta)*5,0,Math.sin(theta)*5);
  requestRender();
 }
}
function requestRender(){if(!renderer||disposed||frame)return;frame=requestAnimationFrame(()=>{frame=0;if(!disposed&&renderer)renderer.render(scene,camera);});}
function resize(){if(!renderer||!camera||disposed)return;const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();requestRender();}
function cleanup(){if(disposed)return;disposed=true;if(frame)cancelAnimationFrame(frame);resizeObserver?.disconnect();if(resizeHandler)window.removeEventListener('resize',resizeHandler);controls?.dispose?.();if(scene){scene.traverse(o=>{o.geometry?.dispose?.();if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{m.map?.dispose?.();m.dispose?.();});}});scene.clear();}texture?.dispose?.();renderer?.dispose?.();renderer?.forceContextLoss?.();renderer=null;}
function initialize(T){
 scene=new T.Scene();scene.background=new T.Color(0x10171b);
 camera=new T.PerspectiveCamera(42,1,.1,100);camera.position.set(0,8.5,13);camera.lookAt(0,0,0);
 renderer=new T.WebGLRenderer({canvas,antialias:window.devicePixelRatio<=1.5,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setSize(Math.max(1,stage.clientWidth),Math.max(1,stage.clientHeight),false);if(T.sRGBEncoding)renderer.outputEncoding=T.sRGBEncoding;
 scene.add(new T.AmbientLight(0xffffff,.16));
 const sun=new T.Mesh(new T.SphereGeometry(.62,32,24),new T.MeshBasicMaterial({color:0xffd27a}));scene.add(sun);
 const light=new T.PointLight(0xffe2ad,35,0,2);scene.add(light);
 const orbit=new T.Mesh(new T.TorusGeometry(5,.012,6,180),new T.MeshBasicMaterial({color:0x83958e,transparent:true,opacity:.48}));orbit.rotation.x=Math.PI/2;scene.add(orbit);
 earthGroup=new T.Group();earthGroup.rotation.z=-tilt;scene.add(earthGroup);
 earth=new T.Mesh(new T.SphereGeometry(.72,48,36),new T.MeshPhongMaterial({color:0x4d8292,shininess:7}));earthGroup.add(earth);
 const axisGeo=new T.BufferGeometry().setFromPoints([new T.Vector3(0,-1.15,0),new T.Vector3(0,1.15,0)]);
 axis=new T.Line(axisGeo,new T.LineBasicMaterial({color:0xd8e3de,transparent:true,opacity:.9}));earthGroup.add(axis);
 const equator=new T.Mesh(new T.TorusGeometry(.73,.009,6,72),new T.MeshBasicMaterial({color:0xd6e0db,transparent:true,opacity:.55}));equator.rotation.x=Math.PI/2;earthGroup.add(equator);
 const loader=new T.TextureLoader();loader.load('../../../assets/earth-blue-marble.png',map=>{if(disposed){map.dispose();return;}texture=map;if(T.sRGBEncoding)map.encoding=T.sRGBEncoding;earth.material.map=map;earth.material.color.set(0xffffff);earth.material.needsUpdate=true;requestRender();},undefined,()=>{});
 controls=new T.OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.enablePan=false;controls.minDistance=8;controls.maxDistance=24;controls.target.set(0,0,0);controls.addEventListener('change',requestRender);
 resizeObserver=window.ResizeObserver?new ResizeObserver(resize):null;if(resizeObserver)resizeObserver.observe(stage);else{resizeHandler=resize;window.addEventListener('resize',resizeHandler,{passive:true});}
 status.textContent='Mô hình 3D đã sẵn sàng';status.dataset.state='ready';update();resize();
}
dayInput.addEventListener('input',update);
document.querySelectorAll('[data-day]').forEach(button=>button.addEventListener('click',()=>{dayInput.value=button.dataset.day;update();}));
window.addEventListener('pagehide',cleanup,{once:true});
const threeReady=window.SCIAVERSE_THREE_READY||Promise.reject(new Error('Thiếu thư viện 3D.'));
const controlsReady=window.SCIAVERSE_ORBIT_CONTROLS_READY||Promise.resolve();
Promise.all([threeReady,controlsReady]).then(([T])=>{if(!disposed)initialize(T);}).catch(error=>{status.textContent=error.message||'Không thể khởi tạo mô hình.';status.dataset.state='error';});
update();
})();