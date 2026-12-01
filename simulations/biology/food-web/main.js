(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const species = [
    {id:'grass',name:'Cỏ',role:'producer',label:'Sinh vật sản xuất'},
    {id:'grasshopper',name:'Châu chấu',role:'primary',label:'Tiêu thụ bậc một'},
    {id:'rabbit',name:'Thỏ',role:'primary',label:'Tiêu thụ bậc một'},
    {id:'mouse',name:'Chuột đồng',role:'primary',label:'Tiêu thụ bậc một'},
    {id:'frog',name:'Ếch',role:'secondary',label:'Tiêu thụ bậc cao'},
    {id:'snake',name:'Rắn',role:'secondary',label:'Tiêu thụ bậc cao'},
    {id:'hawk',name:'Diều hâu',role:'secondary',label:'Sinh vật tiêu thụ đỉnh'},
    {id:'detritus',name:'Mùn hữu cơ',role:'detritus',label:'Vật chất hữu cơ chết'},
    {id:'fungi',name:'Nấm phân giải',role:'decomposer',label:'Sinh vật phân giải'},
    {id:'bacteria',name:'Vi khuẩn phân giải',role:'decomposer',label:'Sinh vật phân giải'}
  ];
  const edges = [
    ['grass','grasshopper'],['grass','rabbit'],['grass','mouse'],
    ['grasshopper','frog'],['frog','snake'],['mouse','snake'],
    ['rabbit','hawk'],['snake','hawk'],
    ['grass','detritus'],['grasshopper','detritus'],['rabbit','detritus'],
    ['mouse','detritus'],['frog','detritus'],['snake','detritus'],['hawk','detritus'],
    ['detritus','fungi'],['detritus','bacteria']
  ];
  const positions = {
    desktop:{
      grass:[18,192],grasshopper:[205,42],rabbit:[205,170],mouse:[205,298],
      frog:[410,60],snake:[410,260],hawk:[615,170],detritus:[410,405],
      fungi:[615,355],bacteria:[615,425]
    },
    mobile:{
      grass:[120,18],grasshopper:[5,145],rabbit:[120,145],mouse:[235,145],
      frog:[5,300],snake:[235,300],hawk:[120,445],detritus:[120,555],
      fungi:[5,665],bacteria:[235,665]
    }
  };
  const widths={desktop:128,mobile:120};
  const heights={desktop:48,mobile:44};
  const active = new Set(species.map(item=>item.id));
  const byId = id => document.getElementById(id);
  const svgNode = (tag,attrs={}) => {
    const element=document.createElementNS(NS,tag);
    Object.entries(attrs).forEach(([key,value])=>element.setAttribute(key,String(value)));
    return element;
  };

  function buildGraph(svg,layout) {
    const mode=layout==='mobile'?'mobile':'desktop';
    const pos=positions[mode];
    const w=widths[mode],h=heights[mode];
    if(mode==='mobile'){
      const defs=svgNode('defs');
      const marker=svgNode('marker',{id:'foodArrowMobile',markerWidth:7,markerHeight:7,refX:5,refY:3,orient:'auto'});
      marker.append(svgNode('path',{d:'M0 0 L6 3 L0 6Z',fill:'#a9bbb5'}));
      defs.append(marker);svg.append(defs);
    }
    edges.forEach(([from,to],index)=>{
      const a=pos[from],b=pos[to];
      const x1=a[0]+w/2,y1=a[1]+h/2,x2=b[0]+w/2,y2=b[1]+h/2;
      const midX=(x1+x2)/2,midY=(y1+y2)/2;
      const curve=svgNode('path',{
        d:'M '+x1+' '+y1+' Q '+(midX+(index%2?8:-8))+' '+midY+' '+x2+' '+y2,
        class:'food-web-edge',
        'data-from':from,'data-to':to,
        'marker-end':'url(#'+(mode==='mobile'?'foodArrowMobile':'foodArrow')+')'
      });
      svg.append(curve);
    });
    species.forEach(item=>{
      const [x,y]=pos[item.id];
      const group=svgNode('g',{
        class:'food-web-node role-'+item.role,
        transform:'translate('+x+' '+y+')',
        'data-species':item.id,
        role:'button',
        tabindex:0,
        'aria-label':item.name+', '+item.label,
        'aria-pressed':'true'
      });
      group.append(svgNode('rect',{width:w,height:h,rx:9}));
      const text=svgNode('text',{x:w/2,y:h/2+5,'text-anchor':'middle'});
      text.textContent=item.name;
      group.append(text);
      svg.append(group);
    });
  }

  function updateGraph() {
    document.querySelectorAll('.food-web-node').forEach(node=>{
      const enabled=active.has(node.dataset.species);
      node.classList.toggle('is-disabled',!enabled);
      node.setAttribute('aria-pressed',String(enabled));
    });
    document.querySelectorAll('.food-web-edge').forEach(edge=>{
      const enabled=active.has(edge.dataset.from)&&active.has(edge.dataset.to);
      edge.classList.toggle('is-disabled',!enabled);
    });
    byId('foodWebStatus').textContent=active.size+' / '+species.length+' mắt xích đang hiển thị';
    document.querySelectorAll('#foodWebSpecies button').forEach(button=>{
      button.setAttribute('aria-pressed',String(active.has(button.dataset.species)));
    });
  }

  function toggleSpecies(id) {
    if(active.has(id)) active.delete(id);
    else active.add(id);
    updateGraph();
  }

  function updateEnergy() {
    const base=Number(byId('producerEnergy').value);
    const efficiency=Number(byId('transferEfficiency').value)/100;
    byId('producerEnergyValue').textContent=base.toLocaleString('vi-VN')+' kJ/m²/năm';
    byId('transferEfficiencyValue').textContent=(efficiency*100).toFixed(0)+'%';
    const values=[base];
    for(let i=1;i<5;i++)values.push(values[i-1]*efficiency);
    ['energyProducer','energyPrimary','energySecondary','energyTertiary','energyQuaternary'].forEach((id,index)=>{
      byId(id).textContent=values[index].toLocaleString('vi-VN',{maximumFractionDigits:2});
    });
  }

  species.forEach(item=>{
    const button=document.createElement('button');
    button.type='button';
    button.dataset.species=item.id;
    button.textContent=item.name;
    button.setAttribute('aria-pressed','true');
    button.addEventListener('click',()=>toggleSpecies(item.id));
    byId('foodWebSpecies').append(button);
  });
  [['foodWebDesktop','desktop'],['foodWebMobile','mobile']].forEach(([id,mode])=>buildGraph(byId(id),mode));
  document.querySelectorAll('.food-web-node').forEach(node=>{
    node.addEventListener('click',()=>toggleSpecies(node.dataset.species));
    node.addEventListener('keydown',event=>{
      if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleSpecies(node.dataset.species);}
    });
  });
  byId('foodWebReset').addEventListener('click',()=>{
    species.forEach(item=>active.add(item.id));
    updateGraph();
  });
  byId('producerEnergy').addEventListener('input',updateEnergy);
  byId('transferEfficiency').addEventListener('input',updateEnergy);
  updateGraph();
  updateEnergy();
})();
