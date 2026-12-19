
const rad=a=>a*Math.PI/180,norm=a=>(a%360+360)%360,pxA=(r,d)=>[r*Math.cos(rad(d)),-r*Math.sin(rad(d))];
const readA=(x,y)=>norm(Math.round(Math.atan2(-y,x)*180/Math.PI));
const signedA=a=>norm(a+180)-180;
let taskA,rulerA,begin,arcA,hideA,maskA;
function nameA(a){return a<90?'銳角':a===90?'直角':a<180?'鈍角':a===180?'平角':'反角'}
function rulerTarget(b,a){return norm(b+(a>180?180:0))}
function makeA(l){
 const answer=l===0?rand(2,18)*10:l===1?rand(3,35)*5:l===2?rand(38,69)*5:rand(2,34)*5;
 return {l,answer,b:l===0||l===3?0:pick([25,45,80,120,155,180,215,255,325])}
}
function rayA(x,y,b){return clamp(norm(readA(x,y)-b)||1,1,359)}
function labelA(x,y,msg,color='#154461',s=33){
 return `<text text-anchor="middle" x="${x}" y="${y+10}" font-size="${s}" style="fill:${color};paint-order:stroke;stroke:#fffef3;stroke-width:7;stroke-linejoin:round">${msg}</text>`
}
function dialA(){
 const numbers=(i,r,v,ink)=>group(...pxA(r,i),1,`<text font-size="17" y="6" text-anchor="middle" style="fill:${ink}">${v}</text>`,90-i);
 return `<g id="dialA">
 <g class="drag" id="slideA">
 <path d="M-257 22V0A257 257 0 0 1 257 0V22Z" stroke="#1f5577" stroke-width="4" fill="#ffffffad"/>
 <path d="M-170 0A170 170 0 0 1 170 0" fill="#e4f4ff80" stroke="#6f9bc4" stroke-width="2"/>
 ${repeat(181,i=>`<path d="M${pxA(255,i)}L${pxA(i%10?i%5?245:239:229,i)}" stroke="#13405e" stroke-width="${i%10?1.4:2.7}"/>`)}
 ${repeat(19,i=>`<g class="aTick" data-read="${10*i}">${numbers(i*10,216,i*10,'#174988')}${numbers(i*10,185,180-i*10,'#a1411a')}</g>`)}
 <path d="M-254 0H254M0-28V23" fill="none" stroke="#153b63" stroke-width="3" stroke-dasharray="8 3"/>
 <circle r="16" fill="#fff6" stroke="#146d87" stroke-width="3"/><circle r="4" fill="#103955"/>
 <circle r="40" fill="transparent"/></g>
 <g id="twistA" class="drag" transform="translate(132 29)">
 <circle r="34" fill="transparent"/><circle r="23" fill="#08816d" stroke="white" stroke-width="4"/>
 <path d="M-10 0a10 10 0 1 1 6 9M-14-5l4 7 7-6" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/></g>
 </g>`
}
function airRays(){
 const r=88,active=!state.challenge||taskA.l===3&&!state.solved,reflex=arcA>180;
 const plane=`<path d="M27 0Q24-8 6-7L-7-28-14-27-9-7-21-5-28-15-32-14-30 0-32 14-28 15-21 5-9 7-14 27-7 28 6 7Q24 8 27 0" fill="#f14d34" stroke="#932b23" stroke-width="2.7" stroke-linejoin="round"/><path d="M14-4V4" stroke="#fff" stroke-width="6"/>`;
 const course=`M0 0L${pxA(r,begin)}A${r} ${r} 0 ${reflex?1:0} 0 ${pxA(r,begin+arcA)}Z`;
 const side=reflex?-1:1;
 return `<path id="zoneA" d="${course}" stroke="#e89716" fill="#ffce4fbd" stroke-width="4"/>
 <path d="M0 0L${pxA(268,begin)}" stroke="#156eb2" stroke-width="7" stroke-linecap="round"/>
 <path id="redRay" d="M0 0L${pxA(273,begin+arcA)}" stroke="#de452d" stroke-width="6" stroke-linecap="round"/>
 <circle r="7" fill="#164669"/>
 ${labelA(...pxA(300,begin-6*side),'A','#0368b2')}
 ${labelA(...pxA(311,begin+arcA+7*side),'C','#c04325')}
 ${labelA(...pxA(43,begin+arcA/2+180),'B')}
 <g id="flyA" class="${active?'drag':''}" transform="translate(${pxA(277,begin+arcA)}) rotate(${-begin-arcA})">
 ${active?'<circle r="39" fill="#fff2"/>':''}${plane}</g>`
}
function bandA(a){
 const pos=a>180?a-180:a,start=clamp(Math.floor(pos/10)*10-10,0,150);
 return {pos,start,read:a>180?180-pos:pos}
}
function scaleStrip(a){
 const {pos,start}=bandA(a);
 const x=30+10*(pos-start);
 return svg('0 0 360 95',`<rect width="360" height="95" rx="14" fill="#e0f5fb"/>
 <path d="M30 31H330" stroke="#2f5270" stroke-width="2"/>
 ${repeat(31,i=>`<path d="M${30+i*10} 31v-${i%10?i%5?9:15:21}" stroke="#274863" stroke-width="${i%5?1.5:2.5}"/>`)}
 ${repeat(4,i=>labelA(30+i*100,44,start+i*10,'#174988',22)+labelA(30+i*100,72,180-start-i*10,'#a1411a',22))}
 <path d="M${x} 31V2" stroke="#e03721" stroke-width="3.5"/>
 <path d="M${x-7} 2l7 9 7-9" fill="#e03721"/>`,'stripA','量角器局部放大')
}
function refreshRadar(){
 const r=$('#dialA');
 r.setAttribute('transform',`translate(${rulerA.x} ${rulerA.y}) rotate(${-rulerA.a})`);
 r.style.display=hideA?'none':'';
 const scale=$('#numbersA');scale.style.display=r.style.display;scale.setAttribute('transform',r.getAttribute('transform'));
 const onCentre=rulerA.x===370&&rulerA.y===340,aligned=norm(rulerA.a-rulerTarget(begin,arcA))===0;
 $('#matchA').textContent=hideA?'量角器已收起':!onCentre?'移到頂點 B':aligned?'已對準 · 從 0 讀起':'轉動綠色手柄';
 $('#matchA').classList.toggle('ready',onCentre&&aligned&&!hideA);
 $('#drawA').innerHTML=airRays();
 $('#stripA').innerHTML=onCentre&&aligned&&!hideA?scaleStrip(arcA):'';
 if($('#valueA')){
  $('#valueA').textContent=maskA?'？':arcA+'°';
  $('#typeA').textContent=maskA?'':nameA(arcA)
 }
 if($('#rangeA'))$('#rangeA').value=arcA;
 if($('[data-act=lessA]')){
  $('[data-act=lessA]').disabled=arcA===1||state.solved;
  $('[data-act=moreA]').disabled=arcA===359||state.solved;
 }
 if($('#switchSweep'))$('#switchSweep').textContent=arcA>180?'看小角':'看反角'
}
function radarDraw(){
 const c=state.challenge,drawing=c&&taskA.l===3;
 const adjust=!c||drawing;
 const input=$('#countA')?.value;
 stage.innerHTML=`<div class="radarStage">
 <div class="airRing">
 <svg id="radar" viewBox="0 0 740 680" role="img" aria-label="角 ABC 和可移動的量角器">
 ${repeat(4,i=>`<circle cx="370" cy="340" r="${(i+1)*78}" stroke="#83bccb" stroke-width="2" stroke-dasharray="7 10" fill="none"/>`)}
 ${dialA()}
 <g id="drawA" transform="translate(370 340)"></g><g id="numbersA" pointer-events="none"></g>
 </svg></div>
 <div class="radarDesk plate">
 <div class="row labelABC">∠ABC ${c?drawing?`= <b id="wantedA">${taskA.answer}°</b>`:'= ？':`= <button id="valueA" data-act="showA" aria-label="遮起或顯示角度"></button>`}</div>
 ${!c?'<span id="typeA"></span>':''}
 ${adjust?`<div class="row adjustA">${btn('lessA',icon('minus',20),'round','','減一度')}<input type="range" min="1" max="359" id="rangeA" aria-label="紅色飛機方向">${btn('moreA',icon('plus',20),'round','','加一度')}</div>`:''}
 <div class="row">${btn('rulerA',hideA?'量角器':'收起尺','btn')}${btn('alignA','對準','btn yellow')}</div>
 <output id="matchA"></output><div id="stripA"></div>
 ${!c?`<div class="row">${btn('rotateA',imageLabel('rotate','轉方向'),'btn primary')}<button class="btn" id="switchSweep" data-act="sweepA" ${arcA===180?'disabled':''}></button></div>`:
 `<div class="row guessA">${drawing?'':field('countA','角度',3)+' °'}${btn('check','檢查','btn primary')}</div>`}
 </div></div>`;
 $('#numbersA').append(...$$('.aTick'));
 if(input)$('#countA').value=input;
 if(state.solved&&$('#countA'))$('#countA').disabled=true;
 if(state.solved&&$('#rangeA'))$('#rangeA').disabled=true;
 refreshRadar()
}
function changeArc(a){
 arcA=clamp(a,1,359);
 if($('#switchSweep'))$('#switchSweep').disabled=arcA===180;
 refreshRadar()
}
function alignA(){
 if(hideA){hideA=false;radarDraw()}
 const p={...rulerA},d=signedA(rulerTarget(begin,arcA)-p.a);
 tween(470,t=>{rulerA={x:p.x+t*(370-p.x),y:p.y+t*(340-p.y),a:t===1?rulerTarget(begin,arcA):norm(p.a+Math.round(d*t))};refreshRadar()})
}
function checkA(){
 if(!state.challenge||state.solved)return;
 const {answer,l}=taskA,a=l===3?arcA:numberOf('countA');
 if(a===answer){
  feedback(true,`${a}°，${nameA(a)}！`);
  if($('#countA'))$('#countA').disabled=true;
  if($('#rangeA'))$('#rangeA').disabled=true;
  refreshRadar()
 }else feedback(false,l===3?(a>answer?'把紅邊往回轉。':'再張開一點。'):l===2?'由 360° 減去較小的角。':a===180-answer?'留意藍邊對着哪一圈的 0。':'對準 B，從藍邊的 0 讀起。')
}
run({
 init(){
  drag('#slideA,#twistA,#flyA.drag',(el,e)=>{
   stopAnimation();const start={...rulerA},a0=arcA,svgA=$('#radar'),p=pointAt(svgA,e),k=el.id;
   const orig=readA(p.x-start.x,p.y-start.y);
   const move=ev=>{
    const u=pointAt(svgA,ev);
    if(k==='slideA'){
     const x=clamp(Math.round(u.x-p.x+start.x),258,482),y=clamp(Math.round(u.y-p.y+start.y),259,421);
     const snap=Math.hypot(x-370,y-340)<15;
     rulerA={x:snap?370:x,y:snap?340:y,a:start.a}
    }else if(k==='twistA'){
     let a=norm(start.a+readA(u.x-start.x,u.y-start.y)-orig),dest=rulerTarget(begin,arcA);
     rulerA.a=Math.abs(signedA(a-dest))<=2?dest:a
    }else if(Math.hypot(u.x-370,u.y-340)>20)return changeArc(rayA(u.x-370,u.y-340,begin));
    refreshRadar()
   };
   return {move,end:move,cancel(){rulerA=start;changeArc(a0)}}
  });
  stage.addEventListener('input',e=>{if(e.target.id==='rangeA'&&!state.solved){stopAnimation();changeArc(+e.target.value)}})
 },
 newRound(l,c){taskA=c?fresh(()=>makeA(l),taskA):{l:-1,b:0,answer:65}},
 reset(){begin=taskA.b;arcA=taskA.l===3?40:taskA.answer;maskA=hideA=false;rulerA={x:370,y:340,a:0}},
 draw:radarDraw,prompt:()=>['量出着色的角。','先對準量角器。','量出反角。','移動飛機，畫出指定的角。'][state.level],
 action(k){
  stopAnimation();
  if(k==='rotateA'){begin=norm(begin+45);refreshRadar()}
  if(k==='sweepA'){begin=norm(begin+arcA);changeArc(360-arcA);alignA()}
  if(k==='showA'){maskA=!maskA;refreshRadar()}
  if(k==='rulerA'){hideA=!hideA;drawAgain()}
  if(k==='alignA')alignA();
  if(k==='lessA'||k==='moreA')changeArc(arcA+(k==='lessA'?-1:1));
  if(k==='check')checkA()
 },
 solution(){
  const a=taskA.answer;
  return `<p>頂點是 B，先對準 BA 的方向。</p>${a>180?`<p>較小的角為 ${360-a}°。</p>360° − ${360-a}° = ${a}°<br>`:''}∠ABC = ${a}°（${nameA(a)}）`
 }
})
