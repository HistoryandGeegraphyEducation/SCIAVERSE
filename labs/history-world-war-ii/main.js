(function(){var s=document.getElementById('stage'),m=document.getElementById('map'),k=1,x=0,y=0,d=null;
function ap(){m.style.transform='translate('+x+'px,'+y+'px) scale('+k+')'}
s.addEventListener('wheel',function(e){e.preventDefault();var f=e.deltaY<0?1.15:1/1.15,n=Math.min(40,Math.max(1,k*f));x=e.clientX-(e.clientX-x)*n/k;y=e.clientY-(e.clientY-y)*n/k;k=n;if(k===1){x=0;y=0}ap()},{passive:false});
s.addEventListener('pointerdown',function(e){d=[e.clientX-x,e.clientY-y]});window.addEventListener('pointerup',function(){d=null});
window.addEventListener('pointermove',function(e){if(d){x=e.clientX-d[0];y=e.clientY-d[1];ap()}});})();
