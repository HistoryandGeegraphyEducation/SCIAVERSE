(() => {
'use strict';
const $=id=>document.getElementById(id);
const temp=$('cloudAirTemp'),dew=$('cloudDewPoint'),lift=$('cloudLift'),rainButton=$('cloudRain');
let rainOn=false;
function update(){
 const T=Number(temp.value),Td=Math.min(Number(dew.value),T),z=Number(lift.value);
 const lcl=Math.max(0,125*(T-Td));
 const parcelT=z<=lcl?T-9.8*z/1000:T-9.8*lcl/1000-6*(z-lcl)/1000;
 const dewT=Td-1.8*z/1000;
 const cloud=z>=lcl;
 $('cloudAirTempValue').textContent=T+'°C';
 $('cloudDewPointValue').textContent=Td+'°C';
 $('cloudLiftValue').textContent=z.toLocaleString('vi-VN')+' m';
 $('cloudBase').textContent=lcl.toLocaleString('vi-VN')+' m';
 $('parcelTemperature').textContent=parcelT.toFixed(1).replace('.',',')+'°C';
 $('cloudState').textContent=cloud?'Đã đạt mực ngưng kết':'Chưa đạt mực ngưng kết';
 const y=350-Math.min(4000,lcl)/4000*250;
 const cloudOffset=y-120;
 $('cloudGraphic').setAttribute('transform','translate(0 '+cloudOffset.toFixed(1)+')');
 $('rainGraphic').setAttribute('transform','translate(0 '+cloudOffset.toFixed(1)+')');
 $('cloudGraphic').setAttribute('opacity',cloud?'1':'0');
 $('rainGraphic').setAttribute('opacity',cloud&&rainOn?'1':'0');
 $('lclGuide').setAttribute('d','M80 '+y.toFixed(1)+'H540');
 $('lclGuide').setAttribute('opacity',cloud?'1':'.35');
 $('lclDiagramLabel').setAttribute('y',Math.max(32,y-8).toFixed(1));
 rainButton.disabled=!cloud;
 if(!cloud&&rainOn){rainOn=false;rainButton.setAttribute('aria-pressed','false');rainButton.textContent='Minh họa mưa';}
 if(Number(dew.value)>T)dew.value=String(T);
 rainButton.dataset.cloud=String(cloud);
}
[temp,dew,lift].forEach(el=>el.addEventListener('input',update));
rainButton.addEventListener('click',()=>{if(rainButton.disabled)return;rainOn=!rainOn;rainButton.setAttribute('aria-pressed',String(rainOn));rainButton.textContent=rainOn?'Tắt minh họa mưa':'Minh họa mưa';update();});
update();
})();