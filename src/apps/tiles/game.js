let factoryQ, tileA,tileB,splitX,splitY,columnT,totalT,focusT,gridT;
const tilesInk=['#137673','#146e85','#ae5620','#953659'];
const tilesPaint=['#73d9c1','#7dceee','#ffc05c','#f692a6'];
const floor10=n=>10*Math.floor(n/10);
function partsT(a,b,x,y){
 return [y,b-y].flatMap((h,v)=>[x,a-x].map((w,u)=>({w,h,t:w*h,x:u?x:0,y:v?y:0,k:2*v+u}))).filter(t=>t.w&&t.h)
}
function timesQ(level){
 const a=rand(1,5)*10+rand(1,9),b=level===0?rand(2,9):10*rand(1,3)+rand(1,9);
 return {a,b,level,answer:a*(level===1?floor10(b):b)}
}
function placeT(a,b){
 const s=Math.min(548/a,352/b,46);
 // A shallow array can use wider bricks. Within the same array every brick has the same dimensions.
 const dx=Math.max(s,Math.min(548/a,20)),dy=Math.max(s,Math.min(352/b,31));
 return {ox:355-a*dx/2,oy:252-b*dy/2,dx,dy}
}
function tenCuts(){
 splitX=floor10(tileA);splitY=floor10(tileB);focusT=-1
}
function paintT(){
 const a=tileA,b=tileB,{ox,oy,dx,dy}=placeT(a,b),w=a*dx,h=b*dy;
 const ax=ox+splitX*dx,ay=oy+splitY*dy;
 const parts=partsT(a,b,splitX,splitY);
 const chunks=parts.map(({w,h,t,x,y,k})=>{
  const l=ox+dx*x,v=oy+dy*y,ww=dx*w,hh=dy*h;
  const hot=focusT<0||(columnT?k>>1: k)===focusT;
  return `<rect class="tileChunk" data-tile="${k}" x="${l}" y="${v}" width="${ww}" height="${hh}" fill="${tilesPaint[k]}" opacity="${hot?1:.19}"/>`
 }).join('');
 const label=(x,y,n,c='#263b65',fs=30)=>`<text x="${x}" y="${y}" font-size="${fs}" style="fill:${c};paint-order:stroke;stroke:#fffef9;stroke-width:6px;stroke-linejoin:round" text-anchor="middle">${n}</text>`;
 function knob(k,x,y,f){
  const icon=f?'M-17 0H17M-17 0l8-9m-8 9 8 9m26-9-8-9m8 9-8 9':'M0-17V17M0-17l-9 8m9-8 9 8M0 17l-9-8m9 8 9-8';
  return `<g class="drag" data-handle="${k}" tabindex="0" role="slider" aria-label="${f?'直分界':'橫分界'}" aria-valuenow="${f?splitX:splitY}" aria-valuemin="0" aria-valuemax="${f?a:b}" transform="translate(${x} ${y})">
   <circle r="33" fill="transparent"/><circle r="26" fill="#5c47a3" stroke="white" stroke-width="5"/>
   <path d="${icon}" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/></g>`
 }
 const showX=splitX>0&&splitX<a,showY=splitY>0&&splitY<b;
 return `<rect x="${ox-7}" y="${oy-7}" width="${w+14}" height="${h+17}" fill="#344766" rx="9"/>
 <rect x="${ox}" y="${oy}" width="${w}" height="${h}" fill="#fffdf6"/>
 ${chunks}
 ${gridT?repeat(a-1,i=>`<path d="M${ox+dx*(i+1)} ${oy}v${h}" stroke="white" stroke-opacity=".84" stroke-width="${dx<10?1:2}"/>`)+repeat(b-1,i=>`<path d="M${ox} ${oy+dy*(i+1)}h${w}" stroke="white" stroke-opacity=".84" stroke-width="${dy<10?1:2}"/>`):''}
 ${showX?`<path d="M${ax} ${oy-6}v${h+14}" stroke="#344766" stroke-width="6" />`:''}
 ${showY?`<path d="M${ox-6} ${ay}h${w+14}" stroke="#344766" stroke-width="6" />`:''}
 ${showX?label((ox+ax)/2,oy-20,splitX)+label((ax+ox+w)/2,oy-20,a-splitX):label(ox+w/2,oy-20,a)}
 ${showY?label(ox-40,(oy+ay)/2+10,splitY)+label(ox-40,(ay+oy+h)/2+10,b-splitY):label(ox-40,oy+h/2+10,b)}
 ${parts.map(({w,h,t,x,y,k})=>{
  const on=focusT<0||(columnT?k>>1:k)===focusT;
  const f=Math.min(37,(w*dx-9)/(String(t).length*.67),(h*dy-6)*.78);
  return (on&&f>=21&&!columnT&&(!state.challenge||state.level===2||state.solved)?label(ox+dx*(x+w/2),oy+dy*(y+h/2)+f*.35,t,tilesInk[k],f):'')+
   `<rect x="${ox+dx*x}" y="${oy+dy*y}" width="${dx*w}" height="${dy*h}" fill="transparent" class="hitT" data-n="${columnT?k>>1:k}"/>`
 }).join('')}
 ${columnT||state.challenge?'':knob('x',ax,oy+h+43,true)+knob('y',ox+w+42,ay,false)}`
}
function chooseT(key){focusT=focusT===key?-1:key;tileSync()}
function rowsT(){
 const a=tileA,b=tileB,parts=partsT(a,b,splitX,splitY),conceal=state.challenge&&!state.solved;
 if(!columnT){
  return `<div class="productsT">${parts.map(({w,h,t,k})=>btn('hitT',`<i></i><span>${w} × ${h}</span><span>=</span><b>${conceal&&state.level===0?'?':t}</b>`,'rectT',k,'',`aria-pressed="${focusT===k}" style="--patch:${tilesPaint[k]};--pin:${tilesInk[k]}"`)).join('')}</div>`
 }
 const digits=(n,dim=false)=>`<span class="digitsT">${String(n).split('').map((ch,i)=>`<i class="${dim&&i===String(n).length-1?'zeroT':''}">${ch}</i>`).join('')}</span>`;
 const product=(k,d)=>btn('hitT',`<span>${a} × ${d}</span>${digits(conceal&&(k===0||b<10)?'?':a*d,k===0&&!conceal)}`,'rowT',k,'',`aria-pressed="${focusT===k}" style="--patch:${tilesPaint[2*k]}"`);
 return `<div class="longT"><div>${digits(a)}</div>
 <div class="factorT"><span>×</span>${digits(b)}</div>
 ${product(1,b%10)}${b>=10?product(0,floor10(b)):''}
 ${conceal?'':`<div class="sumLineT">${state.challenge?'<small>合共</small>':btn('seeT',icon(totalT?'eyeoff':'eye'),'round',0,'顯示或遮起總數')}<b id="totalT">${digits(totalT?a*b:'?')}</b></div>`}</div>`
}
function tileSync(){
 $('#boardT').innerHTML=paintT();
 $('#partialsT').innerHTML=rowsT()
}
function tileDraw(){
 const test=state.challenge,hide=test&&!state.solved,control=(v,k)=>test?`<b>${v}</b>`:btn('valueT',v+' '+icon('down',21),'btn faceT',k,k?'乘數':'被乘數');
 const total=test&&!state.solved?`<div class="row guessT">${field('targetT','填寫乘積',4)}${btn('check','核對','btn yellow')}</div>`:
 `<div class="row totalT">合共 <b id="totalT">${totalT?tileA*tileB:'?'}</b>${test?'':btn('seeT',icon(totalT?'eyeoff':'eye'),'round',0,'顯示或遮起總數')}</div>`;
 stage.innerHTML=`<div class="sheetT">
 <div class="tileVisual"><div class="row factorsT">${control(tileA,0)} × ${control(tileB,1)}</div>
 <svg id="boardT" viewBox="0 0 710 511" aria-label="${tileB} 行，每行 ${tileA} 塊磚"></svg>
 <div class="row">${btn('gridT',imageLabel('grid','格線'),'btn',0,'',`aria-pressed="${gridT}"`)}
 ${test?'':(columnT?'':btn('tensT','按位值分','btn'))+btn('taskT',icon('dice',24),'round',0,'更換例子')}</div>
 </div>
 <div class="plate mathT">
 ${test?`<h2>${state.level===1?'十位這行是多少？':'共有多少塊磚？'}</h2>`:segment('formT',['分拆','直式'],Number(columnT),'乘法表示')}
 <div id="partialsT"></div>${columnT&&!hide?'':total}</div></div>`;
 tileSync()
}

function updateCutT(key,v){
 if(key==='x')splitX=clamp(Math.round(v),0,tileA);
 else splitY=clamp(Math.round(v),0,tileB);
 focusT=-1;tileSync()
}
run({
 init(){
  drag('.hitT',(el,e)=>({end:up=>{if(Math.hypot(up.clientX-e.clientX,up.clientY-e.clientY)<15)chooseT(+el.dataset.n)}}));
  drag('[data-handle]',(el,e)=>{
   const key=el.dataset.handle,x=key==='x',old=x?splitX:splitY;
   const {ox,oy,dx,dy}=placeT(tileA,tileB);
   const move=ev=>{const p=pointAt($('#boardT'),ev);updateCutT(key,x?(p.x-ox)/dx:(p.y-oy)/dy)};
   return {move,end:move,cancel:()=>updateCutT(key,old)}
  });
  stage.addEventListener('keydown',e=>{
   const key=e.target.dataset?.handle;
   if(!key)return;
   const prev=key==='x'?splitX:splitY;
   const next={ArrowLeft:prev-1,ArrowRight:prev+1,ArrowDown:prev+1,ArrowUp:prev-1,Home:0,End:key==='x'?tileA:tileB}[e.key];
   if(next!==undefined){e.preventDefault();updateCutT(key,next);$('[data-handle='+key+']').focus({preventScroll:true})}
  })
 },
 newRound(l,c){factoryQ=c?fresh(()=>timesQ(l),factoryQ):{a:23,b:14}},
 reset(){tileA=factoryQ.a;tileB=factoryQ.b;columnT=state.challenge&&state.level===1;totalT=false;gridT=true;tenCuts()},
 draw:tileDraw,
 prompt:()=>state.level===1?'十位數字表示多少個十？':'把同色的一組先算出來。',
 action(k,n){
  if(k==='hitT')chooseT(n);
  if(k==='gridT'){gridT=!gridT;drawAgain()}
  if(k==='formT'){columnT=!!n;tenCuts();drawAgain()}
  if(k==='tensT'){tenCuts();tileSync()}
  if(k==='taskT'){
   const t=fresh(()=>{const {a,b}=timesQ(pick([0,2]));return {a,b}},{a:tileA,b:tileB});
   tileA=t.a;tileB=t.b;totalT=false;tenCuts();drawAgain()
  }
  if(k==='seeT'){totalT=!totalT;drawAgain()}
  if(k==='valueT')integerPad(n?'乘數':'被乘數',n?tileB:tileA,n?1:10,99,v=>{
   if(n)tileB=v;else tileA=v;
   totalT=false;tenCuts();drawAgain()
  });
  if(k==='check'&&!state.solved){
   const x=numberOf('targetT');
   if(x===factoryQ.answer){
    totalT=true;feedback(true,state.level===1?`${tileA} × ${floor10(tileB)} = ${x}。`:`${tileA} × ${tileB} = ${x}。`);tileDraw()
   }else feedback(false,!Number.isFinite(x)?'請填寫整數。':state.level===1?`十位的 ${Math.floor(tileB/10)} 表示 ${floor10(tileB)}，個位應填 0。`:'點一個色塊，核對它的行數和每行的格數。')
  }
 },
 solution(){
  const {a,b,level:l}=factoryQ;
  const p=partsT(a,b,floor10(a),floor10(b));
  return l===1?`<p>十位表示 ${floor10(b)} 行，每行 ${a} 塊磚。</p>${a} × ${floor10(b)} = ${a*floor10(b)}`:
   `<p>${p.map(r=>r.w+' × '+r.h+' = '+r.t).join('　')}</p>${p.map(r=>r.t).join(' + ')} = ${a*b}`
 }
})
