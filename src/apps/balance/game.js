let origin,box,stack=[],split=false,proven=false,trial='',testX=null;
function equation(a,b,x){return {a,b,x,c:a*x+b}}
function makeBalance(l){return equation(l===0?1:rand(2,4),l===1?0:rand(1,6),rand(2,9))}
function expr(a,b){return (a===1?'':a)+'x'+(b?' + '+b:'')}
function subline(v){
 const p=origin;
 return `${p.a===1?'':p.a+' × '}${v}${p.b?' + '+p.b:''} ${v===p.x?'=':v>p.x?'>':'<'} ${p.c}`
}
function diff(p=box){return p.a*p.x+p.b-p.c}
function take(which,p){
 if(which!==1&&p.b<1||which!==0&&p.c<1)return null;
 return {...p,b:p.b-Number(which!==1),c:p.c-Number(which!==0)}
}
function leftBox(x,y,z=1){
 return group(x,y,z,`<rect x="-29" y="-48" width="58" height="48" rx="9" fill="#5f54bd" stroke="#45326a" stroke-width="3"/>
 <rect x="-27" y="-44" width="54" height="38" rx="7" fill="url(#bbx)"/>
 <path d="M-25-42Q-19-47-4-46H19" stroke="#bba8ff" stroke-width="4" fill="none" stroke-linecap="round"/>
 <text text-anchor="middle" y="-10" font-size="${testX>9?34:44}" style="fill:white">${testX??'x'}</text>`)
}
function mass(x,y,z,w){
 return group(x,y,z,`<circle cy="-49" r="9" fill="none" stroke="#a46627" stroke-width="8"/>
 <circle cy="-49" r="9" fill="none" stroke="#ffdc6f" stroke-width="4"/>
 <path d="M-19-45Q-25-45-26-37L-32-8Q-33 0-25 0H25Q33 0 32-8L26-37Q25-45 19-45Z" fill="url(#bgold)" stroke="#9c582a" stroke-width="3"/>
 <path d="M-22-36Q-22-41-17-41H15" fill="none" stroke="#fff2b5" stroke-width="4" stroke-linecap="round"/>
 <text y="-8" text-anchor="middle" font-size="36" style="fill:#5f371e">${w}</text>`)
}
function star(x,y,z){
 return group(x,y,z,`<path d="M0-29 9-10 30-9 14 6 18 28 0 17-18 28-14 6-30-9-9-10Z" fill="#ffec87" stroke="#b06c38" stroke-linejoin="round" stroke-width="4"/>`)
}
function balancedStars(){
 return `<div class="starlight">${svg('0 0 1300 740',`${repeat(54,i=>sparkle(i*257%1270+12,i*193%672+25,3+i%5,'#fffcd792'))}
 <g transform="translate(1175 171) rotate(-24)"><circle r="58" fill="#df9ef0"/><path d="M-52-26Q0-8 52-26M-40 39Q0 50 40 39" fill="none" stroke="#efb8ff" stroke-width="10"/><path d="M-53-12C-151-13-42 35 67 12Q143-4 52-11" fill="none" stroke="#ffdeb6" stroke-width="9"/></g>
 <circle cx="130" cy="460" r="64" fill="#79c6e4"/><path d="M82 422Q122 473 190 462" stroke="#96e3ef" fill="none" stroke-width="12"/>
 <g fill="#aea0de">${cloud(112,737,3.2,'#b0adf088')}${cloud(1260,692,2.8,'#b0adf088')}${cloud(1210,755,3.1,'#e2d7ff7a')}</g>`)}</div>`
}
function scalePicture(box,split){
 const d=testX===null?diff(box):origin.a*(testX-origin.x),dy=-Math.sign(d)*Math.min(35,19+5*Math.abs(d));
 const pan=side=>{
  const n=side?split?box.a:box.c?1:0:box.a+(box.b?1:0),s=Math.min(n>1?1.3:1.65,246/(n*70||70));
  const stuff=repeat(n,i=>{
   const x=(i-(n-1)/2)*69*s;
   const obj=side?mass(x,0,s,split?box.c/box.a:box.c):i<box.a?leftBox(x,0,s):mass(x,0,s,box.b);
   return split?`<g class="pair"><rect x="${x-33*s}" y="${-65*s}" width="${66*s}" height="${69*s}" rx="12" fill="#fff9c3" stroke="#fb804e" stroke-dasharray="6 4" stroke-width="3"/>${obj}</g>`:obj
  });
  return `<g class="pendulum" style="transform:translate(${side?633:167}px,${64+(side?dy:-dy)}px)">
   <path d="M-132 171 0 0 132 171" fill="none" stroke="#6e4b50" stroke-width="10" stroke-linejoin="round"/>
   <path d="M-132 171 0 0 132 171" fill="none" stroke="#ffd77d" stroke-width="5"/>
   <circle r="13" fill="url(#bgold)" stroke="#97542f" stroke-width="4"/><circle r="6" fill="#9f5e36"/>
   <g transform="translate(0 165)">${stuff}</g>
   <path d="M-141 167Q-135 209 0 211Q130 209 141 167Z" fill="url(#bpan)" stroke="#9c5230" stroke-width="4"/>
   <rect x="-148" y="164" width="296" height="13" rx="7" fill="#ffde85" stroke="#91502a" stroke-width="3"/>
   <path d="M-132 168H131" stroke="#fff6be" stroke-width="4" stroke-linecap="round"/>
  </g>`
 };
 return svg('0 0 800 334',`<defs>${grad('bbx','#b495ff','#7055d6')}${grad('bgold','#fff391','#f7ab3a')}${grad('bpan','#fda14f','#ffc04a')}</defs>
 <ellipse cx="400" cy="309" rx="103" ry="17" fill="#251d544f"/>
 <path d="M386 64H414L430 290H370Z" fill="url(#bgold)" stroke="#90482c" stroke-width="4"/>
 <path d="M396 90 387 280" stroke="#fff6bc" stroke-width="8"/>
 <g class="arm" style="transform:rotate(${Math.asin(dy/233)}rad)">
 <rect x="162" y="53" width="476" height="22" rx="11" fill="url(#bgold)" stroke="#90482c" stroke-width="4"/>
 <path d="M175 59H625" stroke="#fff4bd" stroke-width="5"/></g>
 ${pan(0)}${pan(1)}
 <circle cx="400" cy="64" r="36" fill="#ffbb56" stroke="#9c5937" stroke-width="4"/><circle cx="400" cy="64" r="28" fill="#8657c8" stroke="#ffe47c" stroke-width="4"/>
 ${star(400,62,.63)}
 <path d="M361 277H439Q468 277 476 305H324Q332 277 361 277Z" fill="url(#bgold)" stroke="#9f5831" stroke-width="4"/>
 <rect x="314" y="298" width="172" height="16" rx="8" fill="#febe52" stroke="#9b4a2f" stroke-width="4"/>
 <circle cx="400" cy="197" r="41" fill="${d?'#ffeabb':'#c8ffec'}" stroke="#8e4d42" stroke-width="4"/>
 <text x="400" y="214" text-anchor="middle" font-size="60" style="fill:${d?'#983918':'#135e56'}">${d>0?'&gt;':d<0?'&lt;':'='}</text>`,'scaleView',d>0?'左邊較重':d<0?'右邊較重':'兩邊平衡')
}
function changed(){return box.b!==origin.b||box.c!==origin.c||split||box.a!==origin.a}
function current(){
 return split?`${box.a}x ÷ ${box.a} = ${box.c} ÷ ${box.a}`:`${expr(box.a,box.b)} ${diff()===0?'=':diff()>0?'&gt;':'&lt;'} ${box.c}`
}
function stepPart(){
 const d=diff(),disable=b=>b||state.solved?'disabled':'',can=box.a>1&&!box.b&&!d&&!split;
 return `<div class="operate row">
 ${btn('remove','左邊 −1','btn',0,'',disable(!box.b||split))}
 ${btn('remove','兩邊 −1','btn yellow',2,'',disable(!box.c||!box.b||split))}
 ${btn('remove','右邊 −1','btn',1,'',disable(!box.c||split))}
 </div><div class="row divide">
 ${btn('rewind',icon('undo'),'round','','上一步',disable(!stack.length))}
 ${btn('partition',split?'看一份':'兩邊平分','btn primary','','',disable(!can&&!split))}
 ${!state.challenge?btn('examples',icon('dice'),'round','','換一題'):''}
 </div>`
}
function hintBalance(){
 return diff()?'天平傾斜了！兩邊各取走了多少？':split?'每份有一個星盒，看看每份的重量。':box.b?'怎樣只留下星盒？':box.a>1?'把兩邊分成相同份數。':'把 x 的值放回原式。'
}
function resetBalance(){
 box={...origin};stack=[];split=false;trial='';proven=false;testX=null
}
function remember(){
 stack.push({box,split})
}
function updateBalance(trying=false){
 if(!trying)testX=null;
 const prev=$('.arm')?.style.transform;
 const pans=$$('.pendulum').map(n=>n.style.transform);
 trial=$('#guess')?.value??trial;
 drawAgain();
 if(prev&&!reduce()&&$('.arm')?.animate){
  [$('.arm'),...$$('.pendulum')].forEach((el,i)=>{
   el.animate([{transform:[prev,...pans][i]},{transform:el.style.transform}],{duration:410,easing:'cubic-bezier(.22,1.48,.68,1)'})
  })
 }
 clearResult();
}
function testAnswer(){
 const v=numberOf('guess');
 if(!Number.isInteger(v)){feedback(false,'先填上 x 的值。');return}
 trial=String(v);
 testX=v;
 if(v===origin.x){
  proven=true;box={...origin};split=false;stack=[];drawAgain();
  feedback(true,'代入後兩邊相等，驗算成功！')
 }else{
  updateBalance(true);
  feedback(false,v>origin.x?'左邊太重，試一個較小的數。':'左邊太輕，試一個較大的數。')
 }
}
run({
 newRound(l,c){origin=c?fresh(()=>makeBalance(l),origin):equation(2,3,4)},
 reset:resetBalance,
 prompt:hintBalance,
 draw(){
  const now=testX!==null?subline(testX).replace(' < ',' &lt; '):current();
  stage.innerHTML=`${balancedStars()}
  <div class="equations"><div class="original">${changed()||testX!==null?expr(origin.a,origin.b)+' = '+origin.c:'每個星盒一樣重'}</div>
  <div class="math" id="workline">${now}</div></div>
  ${testX===null?scalePicture(box,split):scalePicture(origin,false)}
  <div class="scaleFoot">
  ${proven?'':testX!==null?btn('untry','回到方程','btn'):stepPart()}
  ${state.challenge?`<div class="solve row">x = ${proven?`<b>${origin.x}</b>`:field('guess','x 的值',2,false,trial)+btn('check','驗算','btn primary')}</div>`:`<p class="instruction">${hintBalance()}</p>`}
  </div>`
 },
 action(k,n){
  if(k==='setbalance'){
   origin=equation(+$('#coef').value,+$('#extra').value,+$('#valueX').value);
   closeModal();state.challenge=false;startRound(false);return
  }
  if(state.solved)return;
  if(k==='untry'){trial='';$('#guess').value='';updateBalance()}
  if(k==='remove'&&!split){
   const z=take(n,box);if(!z)return;
   remember();box=z;updateBalance()
  }
  if(k==='partition'&&box.a>1&&!box.b&&!diff()){
   remember();
   if(split){box=equation(1,0,box.x);split=false}else split=true;
   updateBalance()
  }
  if(k==='rewind'&&stack.length){({box,split}=stack.pop());updateBalance()}
  if(k==='examples'){origin=fresh(()=>makeBalance(rand(0,2)),origin);startRound(false)}
  if(k==='check'&&state.challenge)testAnswer()
 },
 controls(){
  const select=(id,name,a,b,v)=>`<label>${name} <select id="${id}">${repeat(b-a+1,i=>`<option ${v===a+i?'selected':''}>${a+i}</option>`)}</select></label>`;
  return `<h3>自訂示範</h3><div class="row wrap">${select('coef','盒數',1,4,origin.a)}${select('extra','另加',0,6,origin.b)}${select('valueX','每盒',1,9,origin.x)}${btn('setbalance','套用','chip')}</div>`
 },
 solution(){
  const {a,b,c,x}=origin;
  return `${expr(a,b)} = ${c}${b?`<p>兩邊同減 ${b}</p>${expr(a,0)} = ${c-b}`:''}${a>1?`<p>兩邊同除以 ${a}</p>x = ${c-b} ÷ ${a} = ${x}`:''}<p>驗算　${subline(x)}</p>`
 }
})
