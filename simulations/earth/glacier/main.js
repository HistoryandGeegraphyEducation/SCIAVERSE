(() => {
'use strict';
const $=id=>document.getElementById(id),acc=$('glacierAccumulation'),abl=$('glacierAblation');
function update(){
 const a=Number(acc.value),b=Number(abl.value),balance=a-b;
 $('glacierAccumulationValue').textContent=a.toFixed(1).replace('.',',')+' m w.e./năm';
 $('glacierAblationValue').textContent=b.toFixed(1).replace('.',',')+' m w.e./năm';
 $('glacierBalance').textContent=(balance>0?'+':'')+balance.toFixed(1).replace('.',',')+' m w.e./năm';
 $('glacierState').textContent=balance>0?'Tăng khối lượng':balance<0?'Mất khối lượng':'Cân bằng';
 $('glacierDiagram').dataset.balance=balance>0?'positive':balance<0?'negative':'balanced';
 $('glacierSnowfall').setAttribute('opacity',String(.25+a/4*.75));
 $('glacierMelt').setAttribute('opacity',String(.25+b/4*.75));
}
[acc,abl].forEach(el=>el.addEventListener('input',update));update();
})();