(() => {
'use strict';
const $=id=>document.getElementById(id);
const S0=1361,SIGMA=5.670374419e-8;
const albedo=$('planetAlbedo'),emissivity=$('infraredEmissivity');
function update(){
 const a=Number(albedo.value),e=Number(emissivity.value);
 const incoming=S0/4,absorbed=incoming*(1-a),effective=Math.pow(absorbed/SIGMA,.25),surface=Math.pow(absorbed/(SIGMA*(1-e/2)),.25);
 $('planetAlbedoValue').textContent=a.toFixed(2).replace('.',',');
 $('infraredEmissivityValue').textContent=e.toFixed(2).replace('.',',');
 $('effectiveTemp').textContent=(effective-273.15).toFixed(1).replace('.',',')+'°C';
 $('surfaceTemp').textContent=(surface-273.15).toFixed(1).replace('.',',')+'°C';
 $('greenhouseWarming').textContent=(surface-effective).toFixed(1).replace('.',',')+' K';
 $('absorbedSolar').textContent=absorbed.toFixed(1).replace('.',',')+' W/m²';
 const reflected=1-a;
 $('reflectedEnergyArrow').setAttribute('opacity',String(.25+reflected*.9));
 $('infraredDownArrow').setAttribute('opacity',String(.18+e*.82));
 $('infraredUpArrow').setAttribute('opacity',String(.4+e*.6));
}
[albedo,emissivity].forEach(el=>el.addEventListener('input',update));
update();
})();