(() => {
'use strict';
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
const scenarios={
 'forest-crop':{from:'forest',to:'crop',impact:'Chuyển rừng sang nông nghiệp có thể làm thay đổi nơi cư trú, trữ lượng carbon, dòng chảy mặt và nguy cơ xói mòn. Mức tác động phụ thuộc phương thức canh tác và quản lí đất.'},
 'forest-urban':{from:'forest',to:'urban',impact:'Đô thị hóa làm tăng bề mặt không thấm nước và chia cắt sinh cảnh; hệ thống thoát nước và không gian xanh ảnh hưởng đến dòng chảy và vi khí hậu.'},
 'wetland-crop':{from:'wetland',to:'crop',impact:'Chuyển đất ngập nước sang canh tác có thể làm thay đổi khả năng trữ nước, sinh cảnh thủy sinh và chu trình vật chất.'},
 'grass-pasture':{from:'grass',to:'grass',impact:'Chuyển đổi đồng cỏ tự nhiên sang chăn thả có quản lí có thể làm thay đổi thành phần thực vật, độ che phủ và trạng thái đất; cường độ chăn thả quyết định hướng biến đổi.'},
 'mangrove-aqua':{from:'mangrove',to:'aquaculture',impact:'Chuyển rừng ngập mặn sang ao nuôi có thể làm suy giảm chức năng chắn sóng, nơi ươm dưỡng sinh vật và khả năng lưu trữ carbon ven biển.'}
};
const colors={forest:'#426a48',crop:'#b9a05e',urban:'#7c8990',wetland:'#4d8291',grass:'#879d63',mangrove:'#456e63',aquaculture:'#8a9fb2'};
function svg(tag,attrs){const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));return e;}
function draw(root,cover,scenario,extent,after){
 root.replaceChildren();
 const cols=6,rows=4,cellW=42,cellH=42,gap=6,startX=16,startY=16;
 const changed=Math.round(cols*rows*extent/100);
 for(let i=0;i<cols*rows;i++){
  const x=startX+(i%cols)*(cellW+gap),y=startY+Math.floor(i/cols)*(cellH+gap);
  const current=after&&i<changed?scenario.to:cover;
  const rect=svg('rect',{x,y,width:cellW,height:cellH,rx:5,fill:colors[current],stroke:'#d8e2dc','stroke-opacity':'.24','stroke-width':1});
  rect.setAttribute('data-cell',String(i));root.append(rect);
 }
}
function update(){
 const scenario=scenarios[$('landScenario').value],extent=Number($('landChangeExtent').value);
 $('landChangeExtentValue').textContent=extent+'%';$('landChangeArea').textContent=extent+'%';
 draw($('landBefore'),scenario.from,scenario,extent,false);
 draw($('landAfter'),scenario.from,scenario,extent,true);
 $('landChangeImpact').textContent=scenario.impact;
 document.querySelectorAll('[data-cover]').forEach(item=>{item.style.background=colors[item.dataset.cover];});
}
$('landScenario').addEventListener('change',update);$('landChangeExtent').addEventListener('input',update);
update();
})();