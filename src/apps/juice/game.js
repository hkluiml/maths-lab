
const caps=[1000,2000],scoops=[10,50,100,250];
let juiceQ,ml,glassWide,scoop,coverMl,litres;
function mixture(amt){
 const l=Math.floor(amt/1000),r=amt%1000;
 return l?`${l} L${r?' '+r+' mL':''}`:r+' mL'
}
function toOther(v,src,size){
 const result=v.slice(),dest=1-src;
 const delta=Math.min(v[src],size,caps[dest]-v[dest]);
 result[src]-=delta;result[dest]+=delta;
 return result
}
function juiceProblem(l){
 const idx=l===0?rand(0,1):1,gap=idx===0?50:100;
 const target=l===0?rand(1,caps[idx]/gap-1)*gap:l===1?rand(3,39)*50:1000+pick([10,20,30,50,80,90,120,210,310,500,640,880,970]);
 return {l,idx,target,wide:!!rand(0,1)}
}
function glassShape(idx,wide){
 const w=idx===0?(wide?205:126):(wide?308:247),h=caps[idx]*40/w;
 return {w,h,max:caps[idx],major:idx===0?200:500,step:idx===0?50:100}
}
const waterY=(i,amt)=>365-amt*40/glassShape(i,glassWide[i]).w;
function cupFace(x,y,z){
 return group(x,y,z,`<path d="M-9-19q-24-10-25-27 22-6 35 22 4-29 33-27-1 25-32 31" fill="#119261"/>
 <circle r="29" fill="#ffbe23" stroke="#fa8a35" stroke-width="4"/>
 <path d="M-21-10q4-9 12-10" stroke="#fff7b7" stroke-width="5" stroke-linecap="round"/>${face(1,1,.85)}`,-9)
}
function cupArt(i){
 const {w,h,max,major,step}=glassShape(i,glassWide[i]);
 const x=204-w/2,y=365-h,cap=caps[i],handle=i===0?-1:1,edge=204+handle*w/2;
 const free=!state.challenge||juiceQ.l===1;
 const tick=(j)=>{
  const v=j*step,long=v%major===0,pos=waterY(i,v);
  return `<path d="M${x+5} ${pos}h${long?36:18}" stroke="#215654" stroke-width="${long?4:2.6}" stroke-linecap="round"/>
  ${long?`<text x="${x+47}" y="${pos+7}" font-size="22" style="fill:#134b4a;paint-order:stroke;stroke:#fffcdf;stroke-width:5;stroke-linejoin:round">${v}</text>`:''}`
 };
 return `<ellipse cx="203" cy="384" rx="${w*.54}" ry="12" fill="#35726b2e"/>
 <g transform="translate(${edge} ${y+32}) scale(${handle} 1)">
 <path d="M0 0H16Q45 0 45 25V${h*.33}Q45 ${h*.48} 0 ${h*.49}" stroke="#428a8d" fill="none" stroke-width="17" stroke-linejoin="round"/>
 <path d="M0 0H16Q45 0 45 25V${h*.33}Q45 ${h*.48} 0 ${h*.49}" stroke="#b8f8ed" fill="none" stroke-width="9"/></g>
 <path d="M${x} ${y-7}v${h+7}h${w}V${y-7}" stroke="#296b78" stroke-width="9" stroke-linejoin="round" fill="#fafffdc9"/>
 <rect id="drink${i}" x="${x}" y="${waterY(i,ml[i])}" width="${w}" height="${ml[i]*40/w}" fill="url(#drinkGrad)" data-ml="${ml[i]}"/>
 <path d="M${x+w-13} ${y+5}V350" stroke="white" stroke-width="9" opacity=".75" stroke-linecap="round"/>
 <path id="surface${i}" stroke="#c35c12" fill="none" stroke-width="4"/>
 
 <text x="${x+4}" y="${y-19}" font-size="23" style="fill:#1a5758">mL</text>
 <path d="M${x-14} ${y-9}H${x+w+14}" stroke="#286879" stroke-width="7" stroke-linecap="round"/>
 ${repeat(cap/step+1,tick)}
 ${w>=200?cupFace(x+w-57,365-h*.34,.97):''}
 ${free?`<rect class="drag cupHit" data-cup="${i}" x="${x}" y="${y-6}" width="${w}" height="${h+15}" fill="transparent"/>`:''}`
}
function syncMl(i,v){
 const {w}=glassShape(i,glassWide[i]),x=204-w/2,y=waterY(i,v),drink=$('#drink'+i);
 if(!drink)return;
 drink.setAttribute('y',y);drink.setAttribute('height',365-y);drink.setAttribute('data-ml',Math.round(v));
 $('#surface'+i).setAttribute('d',v>0?`M${x} ${y}h${w}`:'');
 if($('#amount'+i))$('#amount'+i).textContent=coverMl?'？':litres?mixture(Math.round(v)):Math.round(v)+' mL';
}
function cupColumn(i){
 const c=state.challenge,allow=!c||juiceQ.l===1;
 const button=(n)=>btn('juiceChange',icon(n>0?'plus':'minus',23),'round',n*(i+1),(n>0?'加果汁':'減果汁')+(i?'右杯':'左杯'));
 return `<div class="cupColumn cup${i}">
 ${svg('0 0 408 400',cupArt(i),'jar','最高刻度 '+caps[i]+' 毫升')}
 ${allow?`<div class="row juiceButtons">${button(-1)}<output id="amount${i}"></output>${button(1)}</div>`:''}
 ${c?'':`<div class="row juiceAux">${btn('shape',glassWide[i]?'窄杯':'闊杯','chip',i)}${btn('fillGlass','注滿','chip',i)}${btn('emptyGlass','倒清','chip',i)}</div>`}
 </div>`
}
function juiceDraw(){
 const c=state.challenge,{idx,l,target}=juiceQ;
 const step=`<div class="row juiceStep">${segment('pourSize',scoops,scoop,'每次注入或倒出')}mL</div>`;
 const explore=`${cupColumn(0)}
 <div class="pourDesk">
 ${svg('0 0 140 120',cupFace(71,68,1.65),'juiceMascot')}
 ${btn('decant',imageLabel('forward','倒到右杯'),'btn primary',0)}
 ${btn('decant',imageLabel('back','倒到左杯'),'btn primary',1)}
 <div class="row">${btn('bottle',litres?'用 mL':'用 L','btn')}${btn('hideJuice',icon(coverMl?'eyeoff':'eye'),'round','','顯示水量')}</div>
 </div>${cupColumn(1)}`;
 const play=!c?'':`${cupColumn(idx)}
 <div class="juiceAsk plate">
 ${svg('0 0 140 120',cupFace(71,68,1.6),'juiceMascot')}
 <h2>${l===0?'杯中有多少果汁？':l===1?`注入 <span id="orderMl">${mixture(target)}</span>`:`<span id="orderMl">${mixture(target)}</span>`}</h2>
 ${l===1?step:`<div class="row mlInput">${l===2?'=':''} ${field('mlInput','毫升',4)} mL</div>`}
 ${btn('check','檢查','btn primary')}</div>`;
 stage.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${grad('drinkGrad','#ffce37','#ff953e')}</defs></svg>
 <div class="juiceBar"><div class="juiceLine">${c?play:explore}</div>${c?'':step}</div>`;
 updateGlasses()
}
function updateGlasses(){
 ml.forEach((v,i)=>syncMl(i,v));
 $$('[data-act=juiceChange]').forEach(el=>{
   const n=+el.dataset.n,i=Math.abs(n)-1;
   el.disabled=state.solved||(n>0?ml[i]>=caps[i]:ml[i]<=0)
 });
 $$('[data-act=decant]').forEach((el,i)=>el.disabled=!ml[i]||ml[1-i]===caps[1-i])
}
function pourTo(v){
 stopAnimation();
 const start=ml.map((x,i)=>Number($('#drink'+i)?.getAttribute('data-ml')??x));
 ml=v;
 const dist=Math.max(...v.map((x,i)=>Math.abs(start[i]-x)));
 tween(clamp(155+dist*.45,155,860),p=>v.forEach((x,i)=>syncMl(i,start[i]+(x-start[i])*p)),updateGlasses)
}
function juiceCheck(){
 if(state.solved||!state.challenge)return;
 stopAnimation();updateGlasses();const {target,l,idx}=juiceQ,n=l===1?ml[idx]:numberOf('mlInput');
 if(!Number.isInteger(n))return feedback(false,'先填上毫升數。');
 if(n===target){
  if($('#mlInput'))$('#mlInput').disabled=true;
  feedback(true,`答對了！${target} mL。`);updateGlasses()
 }else feedback(false,l===1?(n>target?'倒走一些。':'再加一些。'):l===0?`每小格是 ${glassShape(idx,glassWide[idx]).step} mL。`:'1 L 是 1000 mL。')
}
run({
 init(){
  drag('.cupHit',el=>{
   if(state.solved)return;
   const i=+el.dataset.cup,old=ml[i],s=el.closest('svg'),shape=glassShape(i,glassWide[i]);
   stopAnimation();
   const move=e=>{
    const {y}=pointAt(s,e),step=scoops[scoop];
    ml[i]=clamp(Math.round((365-y)*shape.w/40/step)*step,0,caps[i]);updateGlasses()
   };
   return {move,end:move,cancel(){ml[i]=old;updateGlasses()}}
  })
 },
 newRound(l,c){juiceQ=c?fresh(()=>juiceProblem(l),juiceQ):{idx:0}},
 reset(){
  const {idx,l,wide,target}=juiceQ;
  coverMl=litres=false;scoop=2;ml=[600,600];glassWide=[false,false];
  if(state.challenge){ml[idx]=l===1?0:target;glassWide[idx]=wide;scoop=1}
 },
 draw:juiceDraw,prompt:()=>['數清楚刻度之間的小格。','拖動水面，或按加減。','把升化成毫升。'][state.level],
 action(k,n){
  const v=ml.slice();
  if(k==='check')return juiceCheck();
  if(k==='juiceChange'&&!state.solved){
   const i=Math.abs(n)-1;v[i]=clamp(v[i]+Math.sign(n)*scoops[scoop],0,caps[i]);return pourTo(v)
  }
  if(k==='decant')return pourTo(toOther(ml,n,scoops[scoop]));
  if(k==='fillGlass'||k==='emptyGlass'){v[n]=k==='fillGlass'?caps[n]:0;return pourTo(v)}
  if(k==='shape')glassWide[n]=!glassWide[n];
  if(k==='hideJuice')coverMl=!coverMl;
  if(k==='bottle')litres=!litres;
  if(k==='pourSize')scoop=n;
  stopAnimation();drawAgain()
 },
 solution(){
  const {l,idx,target}=juiceQ,step=idx===0?50:100;
  return l===0?`<p>由 0 數到水面，共 ${target/step} 小格。</p>${target/step} × ${step} = ${target} mL`:`<p>1 L = 1000 mL</p>${target>=1000?mixture(target)+' = ':''}${target} mL`
 }
})
