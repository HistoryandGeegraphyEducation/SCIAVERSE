(() => {
'use strict';
const $=id=>document.getElementById(id),OMEGA=7.2921150e-5,RHO=1.2;
const lat=$('windLatitude'),dp=$('windPressureDifference'),distance=$('windDistance');
function update(){
 const phi=Number(lat.value),deltaP=Number(dp.value),length=Number(distance.value);
 const f=2*OMEGA*Math.sin(phi*Math.PI/180);
 const gradient=deltaP*100/(length*1000);
 $('windLatitudeValue').textContent=Math.abs(phi)+'° '+(phi<0?'Nam':phi>0?'Bắc':'Xích đạo');
 $('windPressureDifferenceValue').textContent=deltaP.toFixed(1).replace('.',',')+' hPa';
 $('windDistanceValue').textContent=length+' km';
 $('coriolisParameter').textContent=f.toExponential(3).replace('.',',')+' s⁻¹';
 $('pressureGradient').textContent=gradient.toExponential(3).replace('.',',')+' Pa/m';
 if(Math.abs(phi)<5){
  $('geostrophicSpeed').textContent='Không áp dụng';
  $('geostrophicDirection').textContent='Không xác định';
  $('windStatus').textContent='Gần xích đạo, tham số Coriolis nhỏ; xấp xỉ địa chuyển không còn phù hợp.';
  $('windDiagram').classList.add('wind-diagram-invalid');
  $('coriolisForce').setAttribute('opacity','.15');
  $('geostrophicWind').setAttribute('opacity','.15');
  return;
 }
 $('windDiagram').classList.remove('wind-diagram-invalid');
 $('coriolisForce').setAttribute('opacity','1');
 $('geostrophicWind').setAttribute('opacity','1');
 const speed=gradient/(RHO*Math.abs(f));
 const north=phi>0;
 $('geostrophicSpeed').textContent=speed.toFixed(2).replace('.',',')+' m/s';
 $('geostrophicDirection').textContent=north?'Tây → Đông':'Đông → Tây';
 $('windStatus').textContent=north?'Bán cầu Bắc: áp thấp nằm bên trái hướng gió địa chuyển.':'Bán cầu Nam: áp thấp nằm bên phải hướng gió địa chuyển.';
 const wind=north?'M112 180H328':'M328 180H112';
 $('geostrophicWind').setAttribute('d',wind);
 $('geostrophicWind').setAttribute('marker-end','url(#windArrowGreen)');
 const coriolis=north?'M220 90V270':'M220 270V90';
 $('coriolisForce').setAttribute('d',coriolis);
 $('coriolisLabel').textContent=north?'Coriolis hướng nam':'Coriolis hướng bắc';
 $('windLabel').textContent=north?'Gió địa chuyển hướng đông':'Gió địa chuyển hướng tây';
}
[lat,dp,distance].forEach(el=>el.addEventListener('input',update));
update();
})();