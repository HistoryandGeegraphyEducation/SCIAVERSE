(() => {
'use strict';
const $=id=>document.getElementById(id),K=1000,YEARS=50;
const NS='http://www.w3.org/2000/svg';
function svg(tag,attrs,text){const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));if(text!==undefined)e.textContent=text;return e;}
function renderGrid(){
 const root=$('resourceGrid');root.replaceChildren();
 const left=55,right=780,top=35,bottom=320;
 [0,250,500,750,1000].forEach(v=>{const y=bottom-v/K*(bottom-top);root.append(svg('line',{x1:left,y1:y,x2:right,y2:y,stroke:'#52655f','stroke-dasharray':'3 5',opacity:.55}));root.append(svg('text',{x:left-10,y:y+4,'text-anchor':'end',fill:'#b8c7c3','font-size':12},String(v)));});
 [0,10,20,30,40,50].forEach(v=>{const x=left+v/YEARS*(right-left);root.append(svg('line',{x1:x,y1:bottom,x2:x,y2:bottom+5,stroke:'#91a49c'}));root.append(svg('text',{x,y:bottom+22,'text-anchor':'middle',fill:'#b8c7c3','font-size':12},String(v)));});
}
function simulate(){
 const type=$('resourceType').value,initial=K*Number($('resourceInitial').value)/100,r=Number($('resourceGrowth').value),harvest=Number($('resourceHarvest').value);
 const stock=[initial];let value=initial;
 for(let year=1;year<=YEARS;year++){
  const regeneration=type==='renewable'?r*value*(1-value/K):0;
  value=Math.max(0,Math.min(K,value+regeneration-harvest));
  stock.push(value);
 }
 const msy=type==='renewable'?r*K/4:0,final=stock[stock.length-1];
 $('resourceInitialOutput').textContent=(initial/K*100).toFixed(0)+'%';
 $('resourceGrowthOutput').textContent=r.toFixed(2).replace('.',',')+' /năm';
 $('resourceHarvestOutput').textContent=harvest+' đơn vị/năm';
 $('resourceInitialValue').textContent=initial.toFixed(0)+' đơn vị';
 $('resourceFinalValue').textContent=final.toFixed(1).replace('.',',')+' đơn vị';
 $('resourceMSY').textContent=type==='renewable'?msy.toFixed(1).replace('.',',')+' đơn vị/năm':'Không tái sinh';
 $('resourceStatus').textContent=final<=0?'Trữ lượng cạn trong kịch bản 50 năm.':type==='nonrenewable'?'Trữ lượng giảm do không có tái sinh.':harvest>msy?'Lượng khai thác vượt MSY lí thuyết của mô hình.':final>initial*1.05?'Trữ lượng tăng trong kịch bản.':final<initial*.95?'Trữ lượng giảm trong kịch bản.':'Trữ lượng gần ổn định trong kịch bản.';
 const left=55,right=780,top=35,bottom=320;
 const path=stock.map((v,i)=>(i?'L ':'M ')+(left+i/YEARS*(right-left)).toFixed(1)+' '+(bottom-v/K*(bottom-top)).toFixed(1)).join(' ');
 $('resourceCurve').setAttribute('d',path);
 $('resourceHarvestLine').setAttribute('opacity',type==='renewable'&&harvest>msy?'.8':'.25');
 $('resourceGrowth').disabled=type==='nonrenewable';
}
['resourceType','resourceInitial','resourceGrowth','resourceHarvest'].forEach(id=>$(id).addEventListener(id==='resourceType'?'change':'input',simulate));
renderGrid();simulate();
})();