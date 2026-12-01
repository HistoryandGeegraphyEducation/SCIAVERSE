(() => {
'use strict';
const $=id=>document.getElementById(id);
const factors={
 climate:['Khí hậu','Nhiệt độ và lượng mưa chi phối phong hóa, rửa trôi và hoạt động sinh học trong đất.'],
 organisms:['Sinh vật','Rễ cây, vi sinh vật và động vật đất bổ sung chất hữu cơ, làm biến đổi cấu trúc và trộn vật liệu đất.'],
 relief:['Địa hình','Độ dốc, vị trí sườn và khả năng thoát nước ảnh hưởng đến xói mòn, tích tụ và độ dày tầng đất.'],
 parent:['Đá mẹ','Vật liệu mẹ cung cấp khoáng vật và ảnh hưởng đến thành phần, kết cấu cùng tốc độ hình thành đất.'],
 time:['Thời gian','Các tầng đất phát triển qua thời gian dài; tốc độ và mức độ phát triển phụ thuộc các nhân tố còn lại.']
};
function updateFactor(id){
 const item=factors[id];$('soilFactorName').textContent=item[0];$('soilFactorDescription').textContent=item[1];
 document.querySelectorAll('[data-factor]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.factor===id)));
}
function updateErosion(){
 const rain=Number($('soilRain').value),slope=Number($('soilSlope').value),cover=Number($('soilCover').value);
 $('soilRainOutput').textContent=rain+' mm/h';$('soilSlopeOutput').textContent=slope+'°';$('soilCoverOutput').textContent=cover+'%';
 $('soilRainValue').textContent=rain+' mm/h';$('soilSlopeValue').textContent=slope+'°';$('soilCoverValue').textContent=cover+'%';
 const visual=rain/100*(slope/35)*(1-cover/100);
 $('soilRunoff').style.opacity=String(.12+visual*.88);
 $('soilRainGraphic').style.opacity=String(.15+rain/100*.85);
 $('soilVegetation').style.opacity=String(.2+cover/100*.8);
 $('soilProfile').dataset.surfaceState=visual>.45?'high':visual>.15?'medium':'low';
}
document.querySelectorAll('[data-factor]').forEach(button=>button.addEventListener('click',()=>updateFactor(button.dataset.factor)));
['soilRain','soilSlope','soilCover'].forEach(id=>$(id).addEventListener('input',updateErosion));
updateFactor('climate');updateErosion();
})();