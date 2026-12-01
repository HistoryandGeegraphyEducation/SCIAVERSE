(() => {
'use strict';
const $=id=>document.getElementById(id),g=9.81;
const modes=['wave','tide','current'];
function showMode(mode){
 modes.forEach(name=>{$('ocean'+name[0].toUpperCase()+name.slice(1)+'Mode').hidden=name!==mode;document.querySelector('[data-ocean-mode="'+name+'"]').setAttribute('aria-pressed',String(name===mode));});
}
function updateWave(){
 const T=Number($('wavePeriod').value),A=Number($('waveAmplitude').value);
 const L=g*T*T/(2*Math.PI),c=L/T;
 $('wavePeriodValue').textContent=T.toFixed(1).replace('.',',')+' s';
 $('waveAmplitudeValue').textContent=A.toFixed(1).replace('.',',')+' m';
 $('waveLength').textContent=L.toFixed(1).replace('.',',')+' m';
 $('waveSpeed').textContent=c.toFixed(2).replace('.',',')+' m/s';
 const points=[];
 for(let x=0;x<=700;x+=5){const y=150-A*22*Math.sin(2*Math.PI*x/Math.max(100,L*4));points.push((x===0?'M ':'L ')+x+' '+y.toFixed(1));}
 $('waveSurface').setAttribute('d',points.join(' '));
}
function updateTide(){
 const A=Number($('tideAmplitude').value),t=Number($('tideTime').value),period=12.42,omega=2*Math.PI/period;
 const height=A*Math.cos(omega*t),rate=-A*omega*Math.sin(omega*t);
 $('tideAmplitudeValue').textContent=A.toFixed(1).replace('.',',')+' m';
 $('tideTimeValue').textContent=t.toFixed(1).replace('.',',')+' giờ';
 $('tideHeight').textContent=height.toFixed(2).replace('.',',')+' m';
 $('tideTrend').textContent=rate>.02?'Đang lên':rate<-.02?'Đang xuống':'Gần đỉnh / chân triều';
 const path=[];for(let x=0;x<=700;x+=4){const hour=x/700*24,y=150-heightAt(hour,A,omega)*42;path.push((x===0?'M ':'L ')+x+' '+y.toFixed(1));}
 $('tideCurve').setAttribute('d',path.join(' '));
 const markerX=t/24*700;$('tideMarker').setAttribute('x1',markerX);$('tideMarker').setAttribute('x2',markerX);
}
function heightAt(t,A,omega){return A*Math.cos(omega*t);}
function compassName(deg){const names=['Bắc','Đông Bắc','Đông','Đông Nam','Nam','Tây Nam','Tây','Tây Bắc'];return names[Math.round(deg/45)%8];}
function updateCurrent(){
 const speed=Number($('currentSpeed').value),direction=Number($('currentDirection').value),rad=direction*Math.PI/180;
 const scale=55+speed*55,cx=350,cy=150,ex=cx+Math.sin(rad)*scale,ey=cy-Math.cos(rad)*scale;
 $('currentSpeedValue').textContent=speed.toFixed(1).replace('.',',')+' m/s';
 $('currentDirectionValue').textContent=direction+'°';
 $('currentCompass').textContent=compassName(direction);
 $('currentSpeedResult').textContent=speed.toFixed(1).replace('.',',')+' m/s';
 $('currentVector').setAttribute('d','M '+cx+' '+cy+'L '+ex.toFixed(1)+' '+ey.toFixed(1));
 const angle=Math.atan2(ey-cy,ex-cx),head=18;
 const p1=[ex-head*Math.cos(angle-.55),ey-head*Math.sin(angle-.55)],p2=[ex-head*Math.cos(angle+.55),ey-head*Math.sin(angle+.55)];
 $('currentArrowHead').setAttribute('d','M '+ex+' '+ey+'L '+p1[0]+' '+p1[1]+'L '+p2[0]+' '+p2[1]+'Z');
}
document.querySelectorAll('[data-ocean-mode]').forEach(button=>button.addEventListener('click',()=>showMode(button.dataset.oceanMode)));
['wavePeriod','waveAmplitude'].forEach(id=>$(id).addEventListener('input',updateWave));
['tideAmplitude','tideTime'].forEach(id=>$(id).addEventListener('input',updateTide));
['currentSpeed','currentDirection'].forEach(id=>$(id).addEventListener('input',updateCurrent));
showMode('wave');updateWave();updateTide();updateCurrent();
})();