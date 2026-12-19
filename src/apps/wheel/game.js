const TAU=Math.PI*2;
let wheelTask,radius,angleLine,cut,mode,progress,paintRim;
const diameter=r=>2*r;
const chordSize=(r,u)=>2*r*Math.sqrt(1-u*u);
const rollLength=(r,u)=>TAU*r*u;
function wheelQuestion(l){
 const r=rand(2,10),giveD=(l===0||l===4)&&!!rand(0,1);
 return {l,r,giveD}
}
function wheelValue({l,r,giveD}){
 if(l===0||l===4)return giveD?r:diameter(r);
 const part=[0,1,2,4][l];
 return Math.round((628*r/part+(l===1?0:r*200)))/100
}
function wheelWhy(p){
 const {l,r,giveD}=p,d=r*2;
 if(l===4)return `<p>π 取 3.14。</p>直徑 ≈ ${fmt(6.28*r,2)} ÷ 3.14 = ${d} cm${giveD?`<p>半徑 ≈ ${d} ÷ 2 = ${r} cm</p>`:''}`;
 if(!l)return giveD?`${d} ÷ 2 = ${r} cm`:`${r} × 2 = ${d} cm`;
 const names=['','圓周','半圓周界','四分一圓周界'];
 const exp=l===1?`${d} × 3.14`:`${d} × 3.14 ÷ ${l===2?2:4} + ${l===2?d:r+' × 2'}`;
 return `<p>π 取 3.14。${l>=2?'沿彎邊走完，還要加上直邊。':''}</p><p>${names[l]} ≈ ${exp}</p>≈ ${fmt(wheelValue(p),2)} cm`
}
function centrePoint(cx,cy,r,deg){
 const a=deg/180*Math.PI;
 return [cx+r*Math.cos(a),cy+r*Math.sin(a)]
}
function spokes(R){
 return `<circle r="${R}" fill="#fffdf1" stroke="#2b5374" stroke-width="9"/>${repeat(12,i=>`<g transform="rotate(${i*30})">
 <path d="M0 0L0 ${-R+9}A${R-9} ${R-9} 0 0 1 ${(R-9)*.5} ${-(R-9)*Math.sqrt(3)/2}Z" fill="${['#fa735a','#ffcf53','#46b9b2','#77b7ea'][i%4]}"/>
 <path d="M0 0V${-R+9}" stroke="white" stroke-width="2.6"/></g>`)}
 <circle r="${R*.35}" fill="white" stroke="#ffe59a" stroke-width="6"/>
 ${face(0,0,R/98)}`
}
function pierBackdrop(){
 return `<div class="wharf">${svg('0 0 1400 690',`${cloud(124,122,1.86,'#fff9')}${cloud(1089,159,1.68,'#fff9')}${cloud(621,39,1.2,'#fff9')}
 <g fill="#fff9">${repeat(18,i=>sparkle((i*323)%1400,(i*61)%437,8+i%7,'#fff9'))}</g>
 <path d="M0 393Q250 322 471 409Q793 334 1133 407Q1250 367 1400 395V592H0" fill="#6cd3cb"/>
 <path d="M0 533Q287 463 657 564Q1105 494 1400 510V690H0" fill="#ffe19a"/>
 ${repeat(11,i=>`<path d="M${i*143} ${455+19*i%56}q19-8 37 0t37 0" fill="none" stroke="#edfffe" stroke-width="7" stroke-linecap="round"/>`)}`)}</div>`
}
function labelWheel(x,y,s,c='#284867',z=30){
 return `<text x="${x}" y="${y}" style="fill:${c};paint-order:stroke;stroke:#fffef7;stroke-width:8px;stroke-linejoin:round" font-size="${z}" text-anchor="middle">${s}</text>`
}
function observeCircle(){
 const p=wheelTask,c=state.challenge,R=119+radius*9,C=[300,232];
 const a=centrePoint(...C,R,angleLine),d=centrePoint(...C,R,angleLine+180);
 const off=cut/100,dY=R*off,x=chordSize(R,off)/2;
 const upper=232-dY;
 const line=(p,q,col,extra='')=>`<path d="M${p}L${q}" stroke="${col}" stroke-width="8" stroke-linecap="round" ${extra}/>`;
 return `<circle cx="300" cy="232" r="${R+12}" fill="#6aafc744"/>
 <circle cx="300" cy="232" r="${R}" stroke="#236d8a" stroke-width="6" fill="#fffce9"/>
 ${!c||p.giveD?line(C,d,'#da7451','stroke-dasharray="8 9"'):''}
 ${line(C,a,'#e45836')}
 ${!c?`<g id="chordGrip" class="drag">${line([300-x,upper],[300+x,upper],'#0a86a6')}
 <path d="M${300-x} ${upper}H${300+x}" stroke="transparent" stroke-width="42"/>
 <circle cx="${300-x}" cy="${upper}" r="11" fill="#98f9f0" stroke="#095e88" stroke-width="4"/><circle cx="${300+x}" cy="${upper}" r="11" fill="#98f9f0" stroke="#095e88" stroke-width="4"/></g>`:''}
 <circle cx="300" cy="232" r="10" fill="#2d385b" stroke="white" stroke-width="3" pointer-events="none"/>
 <g id="radial" class="drag" transform="translate(${a})"><circle r="32" fill="transparent"/><circle r="14" fill="#f16647" stroke="white" stroke-width="4"/></g>
 ${labelWheel(300,484,c?`${p.giveD?'直徑':'半徑'} ${p.giveD?2*radius:radius} cm`:`半徑 ${radius} cm`,'#a64424',35)}`
}
function runWheel(){
 const scale=63+3.15*radius,sy=236,x0=117,line=rollLength(scale,1),here=x0+rollLength(scale,progress);
 return `<rect x="24" y="${sy}" width="812" height="22" rx="10" fill="#685368"/><path d="M${x0} ${sy}H${x0+line}" stroke="#fff" stroke-width="8" stroke-dasharray="11 9"/>
 <path id="trail" d="M${x0} ${sy}H${here}" stroke="#d94d39" stroke-width="10" stroke-linecap="round"/>
 ${group(here,sy-scale,1,`${spokes(scale)}<circle cy="${scale}" r="10" fill="#ec4141" stroke="#ffedbe" stroke-width="4"/>`,360*progress)}
 <path d="M${x0} 278H${x0+line}" stroke="#d58a3f" stroke-width="4"/>
 ${repeat(4,i=>`<path d="M${x0+2*i*scale} 254V288" stroke="#664b3b" stroke-width="4"/>
 ${i<3?labelWheel(x0+(2*i+1)*scale,320,'1 個直徑','#784536',26):''}`)}
 <path d="M${x0+line} 231V288" stroke="#c4272c" stroke-width="5"/>
 ${labelWheel(430,39,state.challenge&&wheelTask.l===4?`圓周約 ${fmt(6.28*radius,2)} cm`:`直徑 ${diameter(radius)} cm`,'#804028',31)}`
}
function boundary(){
 const half=wheelTask.l===2;
 const pc=paintRim;
 const curve=half?'M91 334A209 209 0 0 1 509 334':'M146 85A306 306 0 0 1 452 391';
 const extra=half?'L91 334':'L146 391V85';
 const shape=curve+extra;
 return `<path d="${shape}" stroke="#286580" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="#fff3ba"/>
 <path d="${shape}" stroke="#da4938" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none" pathLength="100" stroke-dasharray="${pc*100} 110"/>
 <circle cx="${half?300:146}" cy="${half?334:391}" r="10" fill="#253c5f"/>
 ${half?`<path d="M300 334V125" stroke="#87653c" stroke-width="5" stroke-dasharray="10 7"/>`:''}
 ${labelWheel(300,459,`半徑 ${radius} cm`,'#a64424',35)}`
}
function syncWheel(){
 const c=state.challenge;
 const art=$('#wheelGraphic');
 art.innerHTML=mode===1?runWheel():mode===2?boundary():observeCircle();
 if(mode===0&&!c){
  $('#lengthBar').textContent=cut===0?`直徑 ${2*radius} cm`:'比直徑短';
  $('#moveChord').value=cut;$('#angleLine').value=modAngle(angleLine)
 }
 if(mode===1){
  $('#rollSlide').value=Math.round(progress*100);
  $('[data-act=roll]').textContent=progress>=1?'回起點':'滾一圈';
  if($('#ratio'))$('#ratio').textContent=progress>=1?`圓周 ÷ 直徑 ≈ 3.14`:progress===0?'紅點在地面':`滾了約 ${fmt(rollLength(radius,progress),2)} cm`
 }
}
const modAngle=a=>(Math.round(a)%360+360)%360;
function wheelDraw(){
 const c=state.challenge,p=wheelTask;
 const question=['求'+(p.giveD?'半徑':'直徑'),'求圓周','求半圓的周界','求四分一圓的周界','求'+(p.giveD?'半徑':'直徑')][p.l];
 const slide=(id,label,min,max,value)=>`<label class="row slideW"><span>${label}</span><input id="${id}" type="range" min="${min}" max="${max}" value="${value}"></label>`;
 stage.innerHTML=`${pierBackdrop()}<div class="wheelSet pane${mode}">
  <svg id="wheelGraphic" role="img" aria-label="${['圓心、半徑與線段','圓周與直徑','彎邊和直邊'][mode]}" viewBox="${mode===1?'0 0 860 347':'0 0 600 512'}"></svg>
  <div class="wheelDesk">
  ${!c?segment('wheelTab',['認識圓','滾輪子'],mode,'示範'):`<h2 id="wAsk">${question}</h2>`}
  ${!c?`<div class="row radControl">半徑 ${stepper('radius',radius,2,10,'半徑')} cm</div>`:''}
  ${mode===1?`<div class="row rollControls">${btn('roll','滾一圈','btn yellow')}<input type="range" min="0" max="100" value="0" aria-label="滾動進度" id="rollSlide"></div>`+(!c?'<span id="ratio"></span>':''):
  !c?`${slide('angleLine','轉半徑',0,359,angleLine)}${slide('moveChord','移藍線',-90,90,cut)}<div class="row">${btn('centre','穿過圓心','btn yellow')}<span id="lengthBar"></span></div>`:mode===2?btn('trace','沿周界走','btn yellow'):''}
  ${c?`${p.l?'<p class="approx">π 取 3.14</p>':''}<div class="row wheelGuess">${field('rim','答案',6,true)} cm ${btn('check','檢查','btn primary')}</div>`:''}
  </div></div>`;
 syncWheel()
}
function resetWheel(){
 mode=state.challenge?(wheelTask.l===4?1:clamp(wheelTask.l,0,2)):0;angleLine=320;cut=44;radius=wheelTask.r;progress=paintRim=0
}
run({
 init(){
  drag('#radial,#chordGrip',(el,e)=>{
   stopAnimation();const view=$('#wheelGraphic'),oldAngle=angleLine,prev=cut;
   const move=ev=>{const p=pointAt(view,ev);
    if(el.id==='radial')angleLine=modAngle(Math.atan2(p.y-232,p.x-300)*180/Math.PI);
    else cut=clamp(Math.round((232-p.y)*100/(119+9*radius)),-90,90);
    syncWheel()
   };
   return {move,end:move,cancel(){angleLine=oldAngle;cut=prev;syncWheel()}}
  });
  stage.addEventListener('input',e=>{
   const k=e.target.id,v=+e.target.value;
   if(!['angleLine','moveChord','rollSlide'].includes(k))return;
   stopAnimation();
   if(k==='angleLine')angleLine=v;
   if(k==='moveChord')cut=v;
   if(k==='rollSlide')progress=v/100;
   syncWheel()
  })
 },
 newRound(l,c){wheelTask=c?fresh(()=>wheelQuestion(l),wheelTask):{l:0,r:5}},
 reset:resetWheel,draw:wheelDraw,
 prompt:()=>['找出半徑和直徑的關係。','輪子滾一圈的長度。','別漏了直邊。','彎邊和兩條直邊。','從圓周找出直徑。'][state.level],
 action(k,n){
  if(k==='wheelTab'){stopAnimation();mode=n;progress=0;drawAgain()}
  if(k==='radius'){stopAnimation();radius+=n;progress=0;drawAgain()}
  if(k==='centre'){const x=cut;tween(530,t=>{cut=Math.round(x*(1-t));syncWheel()})}
  if(k==='roll'){const start=progress,target=start>=1?0:1;tween(2150,t=>{progress=start+t*(target-start);syncWheel()})}
  if(k==='trace')tween(1950,t=>{paintRim=t;syncWheel()},null,t=>t);
  if(k==='check'&&!state.solved){
   const v=numberOf('rim'),answer=wheelValue(wheelTask);
   if(!Number.isFinite(v))return feedback(false,'先填上長度。');
   if(Math.abs(v-answer)<1e-8){$('#rim').disabled=true;feedback(true,`${state.level?'約 ':''}${fmt(answer,2)} cm，答對了！`)}
   else feedback(false,['兩條半徑接起來是直徑。','圓周是直徑的 π 倍。','半個圓周，還要加一條直徑。','四分一圓周，還要加兩條半徑。','先用圓周除以 π 求直徑。'][state.level])
  }
 },
 solution:()=>wheelWhy(wheelTask)
})
