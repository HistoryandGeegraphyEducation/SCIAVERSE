(() => {
'use strict';
const $=id=>document.getElementById(id),R=6371.0088,DEG=Math.PI/180;
const inputs=['startLat','startLon','endLat','endLon','magneticDeclination'].map($);
function wrap(deg){return (deg%360+360)%360;}
function calculate(){
 const lat1=Number($('startLat').value),lon1=Number($('startLon').value),lat2=Number($('endLat').value),lon2=Number($('endLon').value),decl=Number($('magneticDeclination').value);
 if(![lat1,lon1,lat2,lon2].every(Number.isFinite)||Math.abs(lat1)>90||Math.abs(lat2)>90||Math.abs(lon1)>180||Math.abs(lon2)>180){
  $('orientationStatus').textContent='Tọa độ không hợp lệ.';return;
 }
 const p1=lat1*DEG,p2=lat2*DEG,dl=(lon2-lon1)*DEG;
 const y=Math.sin(dl)*Math.cos(p2);
 const x=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl);
 const bearing=wrap(Math.atan2(y,x)/DEG);
 const dLat=(lat2-lat1)*DEG,dLon=dl;
 const h=Math.sin(dLat/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dLon/2)**2;
 const distance=2*R*Math.atan2(Math.sqrt(h),Math.sqrt(Math.max(0,1-h)));
 const magnetic=wrap(bearing-decl);
 $('magneticDeclinationValue').textContent=(decl>0?'+':'')+decl.toFixed(1).replace('.',',')+'°';
 $('trueBearing').textContent=bearing.toFixed(1).replace('.',',')+'°';
 $('magneticBearing').textContent=magnetic.toFixed(1).replace('.',',')+'°';
 $('orientationDistance').textContent=distance.toLocaleString('vi-VN',{maximumFractionDigits:2})+' km';
 const angle=bearing*DEG,cx=210,cy=210,r=140,ex=cx+Math.sin(angle)*r,ey=cy-Math.cos(angle)*r;
 $('bearingNeedle').setAttribute('d','M '+cx+' '+cy+'L '+ex.toFixed(1)+' '+ey.toFixed(1));
 $('orientationStatus').textContent='Độ từ thiên dương là hướng đông; phương vị la bàn = phương vị thật − độ từ thiên.';
}
inputs.forEach(input=>input.addEventListener(input.id==='magneticDeclination'?'input':'change',calculate));
calculate();
})();