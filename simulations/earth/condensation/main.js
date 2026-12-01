(() => {
'use strict';
const $=id=>document.getElementById(id);
const air=$('condAirTemp'),rh=$('condHumidity'),surface=$('condSurfaceTemp');
function dewPoint(temp,humidity){
 const a=17.62,b=243.12;
 const gamma=Math.log(humidity/100)+(a*temp)/(b+temp);
 return b*gamma/(a-gamma);
}
function update(){
 const T=Number(air.value),RH=Number(rh.value),Ts=Number(surface.value);
 const Td=dewPoint(T,RH),margin=Ts-Td,condenses=margin<=0;
 $('condAirTempValue').textContent=T+'°C';
 $('condHumidityValue').textContent=RH+'%';
 $('condSurfaceTempValue').textContent=Ts+'°C';
 $('dewPointResult').textContent=Td.toFixed(1).replace('.',',')+'°C';
 $('surfaceMargin').textContent=(margin>0?'+':'')+margin.toFixed(1).replace('.',',')+'°C';
 $('condensationState').textContent=condenses?'Có điều kiện ngưng tụ':'Chưa đạt điểm sương';
 $('condensationDrops').setAttribute('opacity',condenses?'1':'0');
 $('condensationVessel').classList.toggle('is-condensing',condenses);
}
[air,rh,surface].forEach(el=>el.addEventListener('input',update));
update();
})();