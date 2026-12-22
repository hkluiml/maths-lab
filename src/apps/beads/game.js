let taskQ,digitsQ,modeQ,subtotalQ,resultQ,movingQ;
const captionsQ=['分開','先合前兩串','先合後兩串','全部合起','比較'];
const setsQ=[[[0],[1],[2]],[[0,1],[2]],[[0],[1,2]],[[0,1,2]],[[0,1,2],[0,1,2]]];
const rowsQ=[[74,208,342],[122,294],[122,294],[209],[106,295]];
const addQ=(v,indices=[0,1,2])=>indices.reduce((s,i)=>s+v[i],0);
const partsQ=(v,p)=>p===1?[v[0]+v[1],v[2]]:[v[0],v[1]+v[2]];
const legalQ=v=>v.length===3&&v.every(n=>Number.isInteger(n)&&n>=0&&n<=99)&&addQ(v)<100;
function taskForQ(l){
 const a=rand(6,l===1?58:45),b=rand(2,19);
 const c=l===1?10-b%10:rand(1,Math.min(30,99-a-b));
 const v=[a,b,c],answer=[a+b,b+c,a+b+c][l];
 const picks=[a,b,c,a+b,b+c,addQ(v),answer-1,answer+1,answer+10,answer-10].filter(x=>x!==answer&&x>=0&&x<100);
 const options=shuffled([answer,...shuffled(Array.from(new Set(picks))).slice(0,2)]);
 return {l,v,answer,options}
}
function setQ(v,mode=0){
 digitsQ=v.slice();modeQ=mode;subtotalQ=resultQ=movingQ=false
}
function planQ(v,m){
 const slots=[];
 const total=addQ(v);
 const gap=Math.min(68,820/(Math.max(total,1)+Math.floor(total/10)*.28));
 const distance=k=>gap*(k+Math.floor(k/10)*.28);
 const center=k=>242+distance(k)+gap/2;
 const rack=setsQ[m].map((ids,i)=>{
  const y=rowsQ[m][i],size=addQ(v,ids);
  let n=0;
  for(const k of ids)for(let j=0;j<v[k];j++,n++){
   slots.push({key:`${m===4&&i===1?'b':'a'}-${k}-${j}`,k,x:center(n),y,r:gap*.47})
  }
  return {ids,y,size,markers:Array.from({length:Math.max(0,Math.ceil(size/10)-1)},(_,j)=>242+distance(10*(j+1))-.14*gap),
   split:242+distance(i===0?v[0]+v[1]:v[0]),stop:242+gap*size+Math.floor(Math.max(0,size-1)/10)*gap*.28}
 });
 return {slots,rack}
}
function rowNameQ(ids,i){
 const display=subtotalQ||state.solved;
 if(modeQ===4){
  const [u,v]=partsQ(digitsQ,i+1);
  return i===0?(display?u:'?')+' + '+v:u+' + '+(display?v:'?')
 }
 return ids.length===1?digitsQ[ids[0]]:(ids.length===2?display:resultQ)?addQ(digitsQ,ids):'?'
}
function rackQ(){
 const {slots,rack}=planQ(digitsQ,modeQ),compare=modeQ===4;
 return svg('0 0 1160 418',`<rect x="6" y="6" width="1148" height="406" rx="37" fill="#fffbed" stroke="#cf844e" stroke-width="10"/>
 <rect x="16" y="16" width="1128" height="386" rx="29" fill="none" stroke="#ffe7aa" stroke-width="8"/>
 ${[[37,36],[1123,36],[37,382],[1123,382]].map(([x,y])=>group(x,y,1,'<circle r="9" fill="#a86845"/><path d="M-4 0H4" stroke="#70412c" stroke-width="3"/>')).join('')}
 ${rack.map(({ids,y,markers,split,stop},i)=>{
  const label=rowNameQ(ids,i);
  const color=ids.length===1?glassQ[ids[0]][1]:'#693280';
  const bg=ids.length===1?['#ffdfde','#d8f4ff','#cdf8de'][ids[0]]:'#eee0ff';
  const brace=(x,end,fill)=>end<=x?'':`<path d="M${x} 42v13H${end}V42" stroke="${fill}" stroke-width="6" stroke-linecap="round" fill="none"/>`;
  return group(0,y,1,`<rect x="39" y="-38" width="154" height="76" rx="21" fill="${bg}" stroke="${color}" stroke-width="3"/>
  <text class="readQ" x="116" y="${compare?13:19}" font-size="${compare?36:54}" text-anchor="middle" style="fill:${color}">${label}</text>
  <path d="M218 0H1105" stroke="#75402a" stroke-width="12" stroke-linecap="round"/><path d="M218-2H1105" stroke="#f7c78c" stroke-width="4"/>
  ${markers.map(x=>`<path d="M${x} -32v64" stroke="#9a4f28" stroke-dasharray="5 5" stroke-width="3"/>`).join('')}
  ${capQ(218,0)}${capQ(1106,0)}
  ${compare?brace(242,Math.min(split,stop),i?glassQ[0][1]:color)+brace(split,stop,i?color:glassQ[2][1]):''}`)
 }).join('')}
 <g id="ballLayerQ" pointer-events="none">${slots.map(p=>`<g data-bead="${p.key}" data-y="${p.y}" transform="translate(${p.x} ${p.y})"><g transform="scale(1 ${Math.max(1,22/p.r)})">${ballQ(0,0,p.r,p.k)}</g></g>`).join('')}</g>
 ${rack.map(({y},i)=>`<rect class="trackQ drag" data-row="${i}" x="25" y="${y-51}" width="1110" height="102" rx="18" fill="transparent"/>`).join('')}`,'frameQ','三色珠串加法板')
}
function displayQ(){
 const quiz=state.challenge;
 const term=(v,i)=>quiz?`<b class="termQ t${i}Q">${v}</b>`:btn('digitQ',v+icon('pencil',20),'termQ t'+i+'Q',i,'更改第 '+(i+1)+' 個數');
 const total=resultQ?addQ(digitsQ):'?';
 const nums=digitsQ.map(term),symbol='<span>+</span>';
 const partial=quiz&&taskQ.l!==2;
 const joined=i=>`<span class="row firstQ">${nums[i]}${symbol}${nums[i+1]}</span>`;
 const plus=!partial?nums.join(symbol):taskQ.l===0?joined(0)+symbol+nums[2]:nums[0]+symbol+joined(1);
 const top=`<div class="row formulaQ">${plus}${partial&&!state.solved?'':`<span>=</span>${quiz?total:btn('totalQ',total+icon(resultQ?'eyeoff':'eye',25),'termQ answerQ',0,'總和')}`}</div>`;
 const answers=quiz?taskQ.options.map(v=>btn('choiceQ',v,'btn yellow',v)).join(''):btn('mixQ',icon('dice'),'round',0,'換三個數');
 const side=quiz?'':btn('partialQ',imageLabel(subtotalQ?'eyeoff':'eye','小計'),'btn',0,'揭開或遮起小計',(modeQ===0||modeQ===3)?'disabled':'');
 stage.innerHTML=`<div class="beadsQ"><div class="row headQ">${top}${state.solved?'':answers}</div>
 <div class="row matQ">${rackQ()}</div>
 <div class="row toolsQ">${segment('modeQ',captionsQ,modeQ,'合併方法')}${side}</div></div>`
}
function arrangeQ(n){
 if(n===modeQ)return;
 const old=new Map(planQ(digitsQ,modeQ).slots.map(p=>[p.key,p]));
 modeQ=n;displayQ();
 const from=planQ(digitsQ,n).slots.map(p=>old.get(p.key)||old.get(p.key.replace('b','a')));
 const to=planQ(digitsQ,n).slots;
 const els=$$('[data-bead]');
 movingQ=true;
 function step(t){
  els.forEach((el,i)=>{
   const a=from[i],b=to[i],x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;
   el.setAttribute('transform',`translate(${x} ${y})`)
  })
 }
 step(0);tween(610,step,()=>movingQ=false)
}
function editQ(i){
 const max=99-addQ(digitsQ)+digitsQ[i];
 integerPad('第 '+(i+1)+' 個數',digitsQ[i],0,max,v=>{
  digitsQ[i]=v;setQ(digitsQ);displayQ()
 })
}
function toggleRowQ(i){
 if(state.challenge)return;
 const ids=setsQ[modeQ][i];
 if(ids.length===1){editQ(ids[0]);return}
 if(modeQ===3)resultQ=!resultQ;
 else subtotalQ=!subtotalQ;
 displayQ()
}
run({
 init(){
  drag('.trackQ',(el,e)=>{
   if(movingQ)return;
   const r=+el.dataset.row,plate=$('.frameQ'),p=pointAt(plate,e);
   const item=rowsQ[modeQ],y=item[r];
   const strip=$$('[data-bead]').filter(a=>+a.dataset.y===y);
   const saved=strip.map(a=>a.getAttribute('transform'));
   const undo=()=>{el.removeAttribute('stroke');strip.forEach((a,i)=>a.setAttribute('transform',saved[i]))};
   return {
    move(q){
     if(modeQ>=3)return;
     const delta=clamp(pointAt(plate,q).y-p.y,57-y,361-y);
     strip.forEach((a,i)=>a.setAttribute('transform',`translate(0 ${delta}) ${saved[i]}`));
     el.setAttribute('stroke','#e7bd96');el.setAttribute('stroke-width','4')
    },
    end(q){
     undo();
     const cur=pointAt(plate,q),j=item.findIndex(u=>Math.abs(u-cur.y)<64);
     if(Math.hypot(cur.y-p.y,cur.x-p.x)<17){toggleRowQ(r);return}
     if(j<0||j===r||modeQ>=3)return;
     if(modeQ!==0){arrangeQ(3);return}
     if(Math.abs(j-r)!==1){toast('先把相鄰的兩串合起來。');return}
     arrangeQ(Math.min(j,r)+1)
    },cancel:undo
   }
  })
 },
 newRound(l,c){taskQ=c?fresh(()=>taskForQ(l),taskQ):{v:[18,7,3]}},
 reset(){setQ(taskQ.v,state.challenge&&taskQ.l!==2?taskQ.l+1:0)},
 draw:displayQ,
 prompt:()=>['先合前兩串，共有多少粒？','先合後兩串，共有多少粒？','三個數相加，和是多少？'][taskQ.l],
 action(k,n){
  if(movingQ){stopAnimation();movingQ=false;displayQ()}
  if(k==='modeQ'){arrangeQ(n);return}
  if(k==='choiceQ'){
   if(state.solved)return;
   const ok=n===taskQ.answer;
   feedback(ok,ok?taskQ.l===2?`三個數的和是 ${n}。`:`兩串合起來有 ${n} 粒。`:['只數紅珠和藍珠。','只數藍珠和綠珠。','三種顏色都要算進去。'][taskQ.l]);
   if(ok){subtotalQ=true;resultQ=true;modeQ=taskQ.l===2?3:taskQ.l+1;displayQ()}
   return
  }
  if(state.challenge)return;
  if(k==='digitQ'){editQ(n);return}
  if(k==='totalQ')resultQ=!resultQ;
  if(k==='partialQ')subtotalQ=!subtotalQ;
  if(k==='mixQ')setQ(fresh(()=>taskForQ(rand(0,2)).v,digitsQ));
  drawAgain()
 },
 solution(){
  const v=digitsQ,dir=taskQ.l===1?2:1;
  return `<div>${v.join(' + ')}</div><div>= ${partsQ(v,dir).join(' + ')}</div><div>= ${addQ(v)}</div>
  <p>${taskQ.l===1?'後兩個數先湊整十。':'由左至右，把前兩個數先加起來。'}</p>`
 }
})
