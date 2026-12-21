const namesU=['合起來','拿走','比一比'],verbsU=['合拼','售出','對齊'],asksU=['合共有多少枝？','還有多少枝？','紅筆比藍筆多多少枝？'],targetsU=['合共','餘下','相差'];
let shopU,kU,aU,bU,pU,equationU,revealU,activeU;
function dataU(k,a,b){
 const v=k===0?a+b:a-b;
 const valid=[a,b].every(x=>Number.isInteger(x)&&x>0&&x<100)&&(k===0?v<=99:a>=b&&a%10>=b%10);
 const width=Math.min(37,884/(k===0?v:a));
 return {valid,v,width,na:k===1?v:a,nb:b}
}
function scenarioU(k){
 let a=rand(12,k===0?79:98),b;
 if(!k)b=rand(2,99-a);
 else b=pick(Array.from({length:a-1},(_,i)=>i+1).filter(x=>dataU(k,a,x).valid));
 const {v}=dataU(k,a,b);
 const near=v===99?98:v===0?1:v+pick([-1,1]);
 const others=[v-10,v+10,k?a+b:Math.abs(a-b),v-(near-v)].filter(n=>n>=0&&n<100&&n!==near&&n!==v);
 return {k,a,b,options:shuffled([v,near,pick(others)])}
}
function planU(k,a,b,p){
 const {v,width:w}=dataU(k,a,b);
 const x=132,top=121,low=310;
 if(k===0)return [[x,top+81*p],[x+a*w*p,low-108*p]];
 if(k===1)return [[x,top],[x+v*w*(1-p),top+(low-top)*p]];
 return [[x,top],[x+(1-p)*(884-b*w),low]]
}
function rowU(n,w,hue){
 return repeat(n,i=>{
  const detail=w>=21;
  return `<g class="penU" transform="translate(${(i+.5)*w} 0)">
  ${detail?`<g transform="scale(${w/33} 1)">${pencilU(0,0,.95,hue)}</g>`:
  `<path d="M${-w*.45} 51V-39L0-58 ${w*.45}-39V51Z" fill="${hue?'#198aba':'#da455e'}" stroke="${hue?'#15456b':'#8a2943'}" stroke-width=".8"/>
  <path d="M${-.25*w} 46V-36" stroke="${hue?'#70d3df':'#ff9881'}" stroke-width="${.25*w}"/>`}</g>`
 })
}
function paperU(){
 const {na,nb,width:w,v}=dataU(kU,aU,bU);
 const starts=kU===2?132+bU*w:132,end=132+(kU===2?aU:v)*w;
 const mid=clamp((starts+end)/2,215,952);
 const y=kU?190:286;
 return svg('0 0 1080 410',`<rect width="1080" height="410" fill="#fffdf4"/>
 ${repeat(12,i=>`<path d="M0 ${22+i*34}H1080" stroke="#d8e9e8" stroke-width="2"/>`)}
 <path d="M110 0V410" stroke="#f6afb0" stroke-width="4"/>
 ${repeat(5,i=>`<circle cx="24" cy="${41+i*81}" r="11" fill="#e9bf80" stroke="#db9e5a" stroke-width="3"/>`)}
 ${mascotU(68,341,.58)}
 <g id="floorU" stroke="#aa7a55" stroke-width="4" stroke-dasharray="9 8" fill="none">
 <path d="M132 48V367"/><path d="M${end} 48V367"/>
 ${kU===2?`<path d="M${starts} 48V367"/>`:''}
 </g>
 <g id="firstU">${rowU(na,w,0)}</g>
 <g id="secondU">${rowU(nb,w,kU===1?0:1)}</g>
 ${kU===1?`<g id="soldU"><path d="M130 318L${132+bU*w} 286" stroke="#783c4b" stroke-width="7" stroke-linecap="round"/><text x="${149+bU*w*.5}" y="397" font-size="30" text-anchor="middle">售出</text></g>`:''}
 <g id="relationU">
 <path d="M${starts} ${y}v12H${end}v-12" fill="none" stroke="#713367" stroke-width="5" stroke-linecap="round"/>
 <rect x="${mid-91}" y="${y+18}" width="182" height="42" rx="19" fill="#ffe69b"/>
 <text id="valueU" x="${mid}" y="${y+49}" font-size="32" text-anchor="middle">${targetsU[kU]} ${revealU?v:'?'} 枝</text></g>`,'paperU')
}
function renderU(p){
 pU=p;
 const [a,b]=planU(kU,aU,bU,p);
 $('#firstU').setAttribute('transform','translate('+a.join(' ')+')');
 $('#secondU').setAttribute('transform','translate('+b.join(' ')+')');
 for(const k of ['relationU','soldU','floorU'])$('#'+k)?.setAttribute('opacity',clamp(p*5-4,0,1));
 $('#secondU').setAttribute('opacity',kU===1?1-p*.46:1);
 const label=p===1?'放回':verbsU[kU];
 const key=$('[data-act=moveU]');
 if(key)key.textContent=label
}
function animateU(end){
 const start=pU;
 activeU=true;tween(680,r=>renderU(start+(end-start)*r),()=>{activeU=false;renderU(end)})
}
function setU(k,a,b){
 kU=k;aU=a;bU=b;pU=0;equationU=revealU=activeU=false
}
function loadU(){
 const test=state.challenge,amount=dataU(kU,aU,bU).v;
 const tag=(val,i)=>{
  const name=(kU===1?['原有','售出']:['紅筆','藍筆'])[i];
  const text=`${name}<b>${val}</b>枝`;
  return test?`<div class="row tagU tag${i}U">${text}</div>`:btn('editU',text+icon('pencil',19),'btn tagU tag'+i+'U',i,'更改'+name+'枝數')
 };
 const inputs=`<div class="row controlsU">${test?'':segment('modeU',namesU,kU,'問題類型')}
 ${tag(aU,0)}${tag(bU,1)}${test?`<strong>${asksU[kU]}</strong>`:btn('mixU',icon('dice',25),'round',0,'換一組數')}</div>`;
 const calc=`<div class="row math equationU">${aU} ${kU?'−':'+'} ${bU} = ${test?amount:btn('revealU',(revealU?amount:'?')+icon(revealU?'eyeoff':'eye',23),'btn totalU',0,'揭開或遮起答案')}</div>`;
 const interact=test?shopU.options.map(v=>btn('chooseU',v,'btn yellow',v)).join(''):btn('calcU',equationU?'收起橫式':'列式','btn yellow');
 stage.innerHTML=`<div class="pencilShopU">
 ${inputs}
 <div class="sheetU">${paperU()}</div>
 <div class="row lowerU">${btn('moveU',verbsU[kU],'btn primary')}${state.solved?calc:interact+(equationU?calc:'')}</div></div>`;
 renderU(pU)
}
function editU(i){
 const hi=i?(kU?aU:99-aU):99;
 integerPad((kU===1?['原有','售出']:['紅筆','藍筆'])[i]+'枝數',i?bU:aU,1,hi,v=>{
  setU(kU,i?aU:v,i?v:bU);loadU()
 },v=>dataU(kU,i?aU:v,i?v:bU).valid,kU?'紅筆或原有數量不能較少，減法不用退位。':'合共不可超過 99 枝。')
}
run({
 newRound(l,c){shopU=c?fresh(()=>scenarioU(l),shopU):{k:0,a:16,b:6}},
 reset(){setU(shopU.k,shopU.a,shopU.b)},
 draw:loadU,
 prompt:()=>['把兩種彩筆合起來。','想想售出後還剩多少。','每枝對一枝，看看多出多少。'][kU],
 action(k,n){
  if(k==='moveU'){animateU(activeU?(pU<.5?1:0):pU===1?0:1);return}
  if(k==='chooseU'){
   if(state.solved)return;
   const answer=dataU(kU,aU,bU).v,ok=answer===n;
   feedback(ok,ok?`${targetsU[kU]} ${n} 枝。`:['要求合共，兩組都要數。','售出的不用再數。','兩排對齊後，只數多出來的。'][kU]);
   if(ok){stopAnimation();activeU=false;revealU=true;pU=1;loadU()}
   return
  }
  if(activeU){stopAnimation();activeU=false;renderU(pU>.5?1:0)}
  if(k==='editU'){editU(n);return}
  if(k==='modeU'){
   if(!dataU(n,aU,bU).valid){const [a,b]=n?[26,14]:[16,6];setU(n,a,b);toast(n?'改用不用退位的一組數。':'改用合共不超過 99 枝的一組數。')}
   else setU(n,aU,bU)
  }
  if(k==='mixU'){const {a,b}=scenarioU(kU);setU(kU,a,b)}
  if(k==='calcU'){equationU=!equationU;if(!equationU)revealU=false}
  if(k==='revealU')revealU=!revealU;
  loadU()
 },
 solution(){
  const answer=dataU(kU,aU,bU).v;
  return `<p>${['兩組合起來','原有的減去售出的','紅筆較多，減去和藍筆一樣多的部分'][kU]}</p>
  <div class="math">${aU} ${kU?'−':'+'} ${bU} = ${answer}</div><p>${targetsU[kU]} ${answer} 枝。</p>`
 }
})
