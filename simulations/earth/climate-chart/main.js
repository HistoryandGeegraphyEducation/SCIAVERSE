(() => {
'use strict';
const $=id=>document.getElementById(id),svgNS='http://www.w3.org/2000/svg';
let dataset=null,selected=8;
const months=['Tháng 1','Tháng 2','Tháng 3','Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8','Tháng 9','Tháng 10','Tháng 11','Tháng 12'];
function node(tag,attrs={},text){const el=document.createElementNS(svgNS,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));if(text!==undefined)el.textContent=text;return el;}
function chartSize(){return window.matchMedia('(max-width:640px)').matches?{w:360,h:450,left:42,right:12,top:28,bottom:380}:{w:900,h:430,left:58,right:54,top:28,bottom:350};}
function renderChart(){
 if(!dataset)return;
 const svg=$('climateChart'),size=chartSize(),{w,h,left,right,top,bottom}=size;
 const mobile=w===360,plotW=w-left-right,plotH=bottom-top;
 svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.replaceChildren();
 const x=i=>left+(i+.5)*plotW/12;
 const yRain=v=>bottom-v/300*plotH;
 const yTemp=v=>bottom-(v-20)/16*plotH;
 [0,100,200,300].forEach(value=>{
  const y=yRain(value);
  svg.append(node('line',{x1:left,y1:y,x2:w-right,y2:y,stroke:'#52655f','stroke-width':1,'stroke-dasharray':'3 5',opacity:.6}));
  svg.append(node('text',{x:left-8,y:y+4,'text-anchor':'end',fill:'#aebdb8','font-size':mobile?9:12},String(value)));
  svg.append(node('text',{x:w-right+8,y:y+4,'text-anchor':'start',fill:'#aebdb8','font-size':mobile?9:12},String(20+value/300*16)));
 });
 svg.append(node('line',{x1:left,y1:bottom,x2:w-right,y2:bottom,stroke:'#9aaca5','stroke-width':1.2}));
 const area=[];
 dataset.months.forEach((m,i)=>area.push([x(i),yTemp(m.tmax)]));
 dataset.months.slice().reverse().forEach((m,j)=>{const i=11-j;area.push([x(i),yTemp(m.tmin)]);});
 const areaPath='M '+area.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L ')+' Z';
 svg.append(node('path',{d:areaPath,fill:'#d5ad72',opacity:.13}));
 dataset.months.forEach((m,i)=>{
  const cx=x(i),barWidth=mobile?13:34,topRain=yRain(m.precipitation);
  const bar=node('rect',{x:cx-barWidth/2,y:topRain,width:barWidth,height:bottom-topRain,rx:3,fill:'#6c9daf',opacity:i===selected?1:.75,'data-month-index':i,class:'climate-rain-bar'});
  svg.append(bar);
  svg.append(node('text',{x:cx,y:bottom+18,'text-anchor':'middle',fill:'#c3cfca','font-size':mobile?9:12},m.monthShort));
 });
 const lineFor=(key,color)=>{
  const d=dataset.months.map((m,i)=>(i?'L ':'M ')+x(i).toFixed(1)+' '+yTemp(m[key]).toFixed(1)).join(' ');
  svg.append(node('path',{d,fill:'none',stroke:color,'stroke-width':mobile?2:3,'stroke-linecap':'round','stroke-linejoin':'round'}));
  dataset.months.forEach((m,i)=>svg.append(node('circle',{cx:x(i),cy:yTemp(m[key]),r:mobile?2.7:4,fill:color,stroke:'#10171b','stroke-width':1})));
 };
 lineFor('tmin','#82b7c6');lineFor('tmax','#e2b36f');
 const selectedMonth=dataset.months[selected];
 svg.append(node('line',{x1:x(selected),y1:top,x2:x(selected),y2:bottom,stroke:'#edf4f1','stroke-width':1.2,'stroke-dasharray':'4 4',opacity:.65}));
 svg.append(node('text',{x:left,y:16,fill:'#aebdb8','font-size':mobile?9:12},'Lượng mưa (mm)'));
 svg.append(node('text',{x:w-right,y:16,'text-anchor':'end',fill:'#aebdb8','font-size':mobile?9:12},'Nhiệt độ (°C)'));
}
function updateMonth(){
 const m=dataset.months[selected];
 $('climateMonth').value=String(selected);
 $('climateTmin').textContent=m.tmin.toFixed(1).replace('.',',')+'°C';
 $('climateTmax').textContent=m.tmax.toFixed(1).replace('.',',')+'°C';
 $('climateRain').textContent=m.precipitation.toFixed(1).replace('.',',')+' mm';
 $('climateRainDays').textContent=m.rainDays.toFixed(1).replace('.',',')+' ngày';
 renderChart();
}
fetch('../../../data/climate-ho-chi-minh-1991-2020.json').then(response=>{if(!response.ok)throw new Error('Không tải được bộ dữ liệu khí hậu.');return response.json();}).then(data=>{
 dataset=data;
 $('climateLocation').textContent=data.location;
 $('climatePeriod').textContent='Chuẩn khí hậu '+data.period;
 data.months.forEach((m,i)=>{const option=document.createElement('option');option.value=String(i);option.textContent=m.month;$('climateMonth').append(option);});
 $('climateMonth').addEventListener('change',event=>{selected=Number(event.target.value);updateMonth();});
 $('climateChart').addEventListener('click',event=>{const bar=event.target.closest('[data-month-index]');if(bar){selected=Number(bar.dataset.monthIndex);updateMonth();}});
 window.addEventListener('resize',renderChart,{passive:true});
 $('climateStatus').textContent='Dữ liệu đã tải';$('climateStatus').dataset.state='ready';
 updateMonth();
}).catch(error=>{$('climateStatus').textContent=error.message;$('climateStatus').dataset.state='error';});
})();