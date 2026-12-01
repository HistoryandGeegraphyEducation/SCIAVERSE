(() => {
'use strict';
const $=id=>document.getElementById(id);
const lon=$('timeZoneLongitude'),date=$('utcDate'),time=$('utcTime'),city=$('timeZoneCity');
const selected=$('selectedMeridian');
function dateTimeUTC(){return new Date(date.value+'T'+time.value+':00Z');}
function shiftedDate(hours){return new Date(dateTimeUTC().getTime()+hours*3600000);}
function clock(d){return d.toISOString().slice(0,16).replace('T',' ');}
function offsetText(offset){return 'UTC'+(offset>=0?'+':'')+offset;}
function update(){
 const longitude=Number(lon.value),utc=dateTimeUTC();
 const zone=Math.max(-12,Math.min(12,Math.round(longitude/15)));
 const solar=shiftedDate(longitude*4/60);
 const ideal=shiftedDate(zone);
 const angle=longitude*Math.PI/180;
 const x=210+Math.sin(angle)*132,y=175-Math.cos(angle)*132;
 const x2=210-Math.sin(angle)*132,y2=175+Math.cos(angle)*132;
 selected.setAttribute('d','M '+x.toFixed(2)+' '+y.toFixed(2)+' L '+x2.toFixed(2)+' '+y2.toFixed(2));
 $('timeZoneLongitudeValue').textContent=Math.abs(longitude)+'° '+(longitude<0?'Tây':longitude>0?'Đông':'');
 $('theoreticalZone').textContent=offsetText(zone);
 $('meanSolarTime').textContent=clock(solar);
 $('idealZoneTime').textContent=clock(ideal);
 const zoneName=city.value;
 const formatted=new Intl.DateTimeFormat('vi-VN',{timeZone:zoneName,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(utc);
 const offsetPart=new Intl.DateTimeFormat('en-US',{timeZone:zoneName,timeZoneName:'shortOffset'}).formatToParts(utc).find(part=>part.type==='timeZoneName')?.value||'UTC';
 $('ianaTime').textContent=formatted;
 $('ianaOffset').textContent=offsetPart.replace('GMT','UTC');
}
[lon,date,time,city].forEach(el=>el.addEventListener(el===city?'change':'input',update));
update();
})();