(() => {
'use strict';
const $=id=>document.getElementById(id);
const number=n=>Number(n).toLocaleString('vi-VN',{maximumFractionDigits:2});
let regions=null,density=null;
function renderRegions(){
 const max=Math.max(...regions.regions.map(x=>x.population));
 $('worldPopulation').textContent=(regions.world/1e9).toFixed(3).replace('.',',')+' tỉ';
 $('populationYear').textContent='Ước tính giữa năm '+regions.year;
 const root=$('regionPopulationChart');root.replaceChildren();
 regions.regions.forEach(item=>{
  const row=document.createElement('div');row.className='population-bar-row';
  const label=document.createElement('div');label.className='population-bar-label';label.textContent=item.region;
  const track=document.createElement('div');track.className='population-bar-track';
  const fill=document.createElement('div');fill.className='population-bar-fill';fill.style.width=(item.population/max*100)+'%';track.append(fill);
  const value=document.createElement('div');value.className='population-bar-value';value.textContent=(item.population/1e6).toFixed(1).replace('.',',')+' triệu';
  const share=document.createElement('small');share.className='population-share';share.textContent=(item.population/regions.world*100).toFixed(1).replace('.',',')+'% thế giới';
  row.append(label,track,value,share);root.append(row);
 });
}
function renderDensity(){
 const max=Math.max(...density.countries.map(x=>x.density));
 const root=$('countryDensityChart');root.replaceChildren();
 density.countries.slice().sort((a,b)=>b.density-a.density).forEach(item=>{
  const row=document.createElement('div');row.className='population-bar-row';
  const label=document.createElement('div');label.className='population-bar-label';label.textContent=item.country;
  const track=document.createElement('div');track.className='population-bar-track';
  const fill=document.createElement('div');fill.className='population-bar-fill density-fill';fill.style.width=(item.density/max*100)+'%';track.append(fill);
  const value=document.createElement('div');value.className='population-bar-value';value.textContent=number(item.density);
  row.append(label,track,value);root.append(row);
 });
 density.countries.forEach((item,index)=>{const option=document.createElement('option');option.value=item.code;option.textContent=item.country;$('populationCountry').append(option);});
 $('populationCountry').addEventListener('change',showCountry);
 showCountry();
}
function showCountry(){
 const item=density.countries.find(x=>x.code===$('populationCountry').value);
 $('countryDensityValue').textContent=number(item.density)+' người/km²';
}
function mode(name){
 $('populationRegions').hidden=name!=='regions';$('populationDensity').hidden=name!=='density';
 document.querySelectorAll('[data-population-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.populationMode===name)));
}
document.querySelectorAll('[data-population-mode]').forEach(button=>button.addEventListener('click',()=>mode(button.dataset.populationMode)));
Promise.all([
 fetch('../../../data/population-regions-2024.json').then(r=>{if(!r.ok)throw new Error('Không tải được dân số khu vực.');return r.json();}),
 fetch('../../../data/population-density-2024.json').then(r=>{if(!r.ok)throw new Error('Không tải được mật độ quốc gia.');return r.json();})
]).then(([a,b])=>{regions=a;density=b;renderRegions();renderDensity();}).catch(error=>{$('populationYear').textContent=error.message;});
mode('regions');
})();