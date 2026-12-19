let a,b,moved,openSum,auto;
const target=()=>10-a;
const vertical=matchMedia('(max-width:720px) and (orientation:portrait)');
function orient(){
 if(!$('#trays'))return;
 const swap=s=>vertical.matches?s.replaceAll('左箱','上箱').replaceAll('右箱','下箱'):s.replaceAll('上箱','左箱').replaceAll('下箱','右箱');
 for(const el of $$('.apple,.crate'))el.setAttribute('aria-label',swap(el.getAttribute('aria-label')));
 for(const el of $$('#fruitWhat,#msg span'))el.textContent=swap(el.textContent)
}
vertical.addEventListener?.('change',orient);
function fruitShape(gold){
 return `<g stroke-linejoin="round" stroke-linecap="round">
 <ellipse cy="31" rx="31" ry="6" fill="#975831" opacity=".18"/>
 <path d="M1-19Q0-33-6-38" fill="none" stroke="#76382c" stroke-width="6"/>
 <path d="M0-25Q-1-46 25-41Q23-24 0-25" fill="#30af66" stroke="#228851" stroke-width="2"/>
 <path d="M2-27 16-36" stroke="#8ce465" stroke-width="2"/>
 <path d="M0-21C54-42 37 28 15 33Q7 35 0 31Q-12 38-21 30C-46 9-42-39 0-21Z" fill="url(#${gold?'gold':'red'}Apple)" stroke="${gold?'#c87816':'#c13539'}" stroke-width="2.5"/>
 <path d="M-24-6Q-23-14-15-14" fill="none" stroke="#fffadd" stroke-width="6" opacity=".82"/>
 <circle cx="-26" cy="3" r="2.5" fill="white" opacity=".8"/>
 ${face(2,6,.98)}
 </g>`
}
function orchard(){
 const tree=(x,y,z,r)=>group(x,y,z,`<path d="M-34 12q31-76 1-220h56L38 0" fill="#a06845"/>
 <path d="M-18-43q14-49-7-82" stroke="#ca9262" stroke-width="13" fill="none"/>
 <g fill="#4cbd74"><circle cy="-230" r="105"/><circle cx="56" cy="-180" r="82"/><circle cx="-55" cy="-185" r="84"/></g>
 <path d="M-131-186Q-120-272-92-268Q-38-378 58-311Q115-272 103-217Q63-173 11-203Q-76-130-131-186" fill="#79d766"/>
 <path d="M-59-272q30-36 64-29" fill="none" stroke="#a9e86b" stroke-width="18" stroke-linecap="round"/>
 ${group(-53,-200,.59,fruitShape(0),-15)}${group(67,-227,.58,fruitShape(0),18)}${group(12,-144,.53,fruitShape(1))}
`,r);
 return `<svg class="orchard" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs>${grad('redApple','#ff8060','#f24446')}${grad('goldApple','#ffec63','#ffb51c')}${grad('field','#9bdf65','#dff39c')}</defs>
 ${cloud(190,146,1.62,'#ffffffbd')}${cloud(1142,105,1.4,'#ffffffd9')}${cloud(1300,205,.7,'#fff')}
 <path d="M-150 458Q203 226 739 474T1610 385V800H-150" fill="#97e2bf"/>
 <path d="M-120 465Q202 285 617 507T1450 330V800H-120" fill="#79cda0"/>
 <path d="M-120 574Q542 368 1620 499V900H-120" fill="#6ab984"/>
 <g fill="#ffebac" stroke="#eeb674" stroke-width="4">
 ${repeat(24,i=>`<path d="M${i*64} 550v-89l19-15 18 15v89Z"/>`)}
 <path d="M0 476H1440v23H0Z"/></g>
 <path d="M0 515Q598 461 1440 531V800H0" fill="url(#field)"/>
 ${tree(36,547,1.23,6)}${tree(1417,546,1.1,-6)}
 ${repeat(28,i=>group(i*129%1430,536+i*77%240,.72+(i%4)*.15,i%3?'<path d="M0 0q-14-30-18-16L0 0Q5-24 10-20L0 0" fill="#6ac45f"/>':`<g fill="#fffde9">${repeat(5,j=>`<circle cy="-8" r="6" transform="rotate(${72*j})"/>`)}<circle r="5" fill="#ffb934"/></g>`,i*17%29))}
 </svg>`;
}
function apple(kind,i){
 const fixed=kind==='red',inside=kind==='in';
 let fruit=svg('-45 -47 90 92',fruitShape(!fixed),'fruit');
 return fixed?`<span class="staticApple">${fruit}</span>`:btn('fruit',fruit,'drag apple',i,inside?'把黃果移回右箱':'把黃果移到左箱',`data-from="${inside?'left':'right'}"`)
}
function crate(isLeft){
 let n=isLeft?a+moved:b-moved;
 return `<div class="crate ${isLeft?'left':'right'}" aria-label="${isLeft?'左':'右'}箱，${n}個">
 ${repeat(10,i=>`<div class="spot ${isLeft&&i>=n?'vacant':''}">${i<n?(isLeft?i<a?apple('red',i):apple('in',i-a):apple('out',b-1-i)):''}</div>`)}
 </div>`
}
function formula(){
 const filled=moved===target(),show=openSum||state.solved;
 return `<div class="math tenSum">
 <span class="redN">${a}</span><span>+</span><span class="yellowN">${b}</span>
 ${moved?`<span>=</span><span>${a+moved}</span><span>+</span><span class="yellowN">${b-moved}</span>`:''}
 <span>=</span>${state.challenge?`<b class="sumSlot">${show?a+b:'?'}</b>`:btn('show',show?a+b:'?','sumSlot',0,show?'隱藏答案':'顯示答案')}
 </div>`
}
let options=[];
function refresh(animate=false){
 $('#sum').innerHTML=formula();
 const items=$('#trays');
 let prev={};
 if(animate)for(const e of $$('.apple',items))prev[e.dataset.n]=e.getBoundingClientRect();
 items.innerHTML=crate(true)+crate(false);
 if(animate&&!reduce())for(const el of $$('.apple',items)){
  const p=prev[el.dataset.n],r=el.getBoundingClientRect();
  if(p&&Math.abs(p.left-r.left)+Math.abs(p.top-r.top)>8){
   el.style.zIndex=3;
   const dx=p.left-r.left,dy=p.top-r.top;
   let an=el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx*.55}px,${dy*.55-32}px) rotate(-15deg)`},{transform:'none'}],{duration:350,easing:'ease-in-out'});
   an.onfinish=()=>el.style.zIndex=''
  }
 }
 $('#fruitWhat').textContent=moved<target()?'把黃果移到左箱':b===moved?'剛好湊成 10！':'湊成 10，右箱還有幾個？';
 orient();
 if(!state.challenge){
  $('#tenActs').innerHTML=btn('undo',imageLabel('undo','移回'),'btn',0,'',moved===0?'disabled':'')+btn('fill',imageLabel(moved===target()?'eye':'play',moved===target()?(openSum?'隱藏答案':'看答案'):'幫我湊十'),'btn primary');
 }else{
  $('#tenActs').innerHTML=options.map(v=>btn('guess',v,`btn guess ${state.solved&&v===a+b?'primary':''}`,v,'',state.solved?'disabled':'')).join('');
 }
}
function move(d){
 if(state.solved)return;
 const n=clamp(moved+d,0,target());
 if(n===moved){if(d>0)toast('已經有 10 個了');return}
 moved=n;openSum=false;
 if(state.challenge)clearResult(moved===target()?'一共有多少個？':'先湊成 10');
 refresh(true)
}
function resetTen(){clearTimeout(auto);moved=0;openSum=false}
function undoAuto(){clearTimeout(auto)}
function fill(){
 if(moved>=target()){openSum=!openSum;refresh();return}
 move(1);
 if(moved<target())auto=setTimeout(fill,440)
}
function drawTen(){
 stage.innerHTML=orchard()+`<section class="tenScene">
 <div id="sum"></div><p id="fruitWhat"></p>
 <div id="trays"></div>
 ${state.challenge?'':`<div id="editFruit" class="row">${stepper('a',a,5,9,'紅果')}<b>+</b>${stepper('b',b,target(),9,'黃果')}</div>`}
 <div id="tenActs" class="row"></div></section>`;
 refresh()
}
run({
 init(){
  drag('.apple',(el,e)=>{
   if(state.solved)return;
   undoAuto();
   const d=el.dataset.from==='left'?-1:1;
   const ghost=el.querySelector('svg').cloneNode(true);
   const rect=el.getBoundingClientRect();
   let active=false;
   function remove(){ghost.remove();el.style.opacity='';}
   return {move(t){
    if(!active&&Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)>6){
     active=true;el.style.opacity='.15';stage.append(ghost);
     ghost.style.cssText=`position:fixed;pointer-events:none;width:${rect.width}px;height:${rect.height}px;z-index:12;filter:drop-shadow(0 7px 4px #57331442)`;
    }
    if(active){ghost.style.left=(t.clientX-rect.width/2)+'px';ghost.style.top=(t.clientY-rect.height/2)+'px'}
   },end(t){
    remove();
    const targetBox=$(d>0?'.crate.left':'.crate.right').getBoundingClientRect();
    if(!active||(t.clientX>=targetBox.left-8&&t.clientX<=targetBox.right+8&&t.clientY>=targetBox.top-8&&t.clientY<=targetBox.bottom+8))move(d)
   },cancel:remove}
  })
 },
 newRound(level,challenge){
  if(!challenge){a=8;b=5;return}
  [a,b]=fresh(()=>{const t=level?rand(5,7):rand(8,9);return [t,rand(10-t,9)]},[a,b]);
  let sum=a+b;
  options=shuffled([sum,...shuffled([...new Set([sum-1,sum+1,sum-target(),sum+target(),sum-2,sum+2,10].filter(n=>n!==sum&&n>=8&&n<=18))]).slice(0,2)])
 },
 reset:resetTen,draw:drawTen,prompt:()=> '先湊成 10',
 action(k,n,el,e){
  undoAuto();
  if(k==='fruit'&&e.detail===0)move(el.dataset.from==='right'?1:-1);
  if(k==='show'){openSum=!openSum;refresh()}
  if(k==='fill')fill();
  if(k==='undo')move(-1);
  if(k==='a'||k==='b'){
   if(k==='a'){a=clamp(a+n,5,9);b=Math.max(b,target())}
   else b=clamp(b+n,target(),9);
   resetTen();drawAgain()
  }
  if(k==='guess'&&!state.solved){
   if(moved!==target())return feedback(false,`還有 ${target()-moved} 格，先補滿吧！`);
   const correct=n===a+b;
   feedback(correct,correct?`10 加 ${b-moved} 就是 ${a+b}！`:`已有 10 個，再數右箱的黃果。`);
   if(correct)refresh()
  }
 },
 solution:()=>`<p>從 ${b} 個黃果移 ${target()} 個來湊十。</p><div class="math">${a} + ${target()} = 10</div><div class="math">10 + ${b-target()} = ${a+b}</div>`
})
