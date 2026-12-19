let parcelQ,calcD,indexD,guessD,maskD;
const placesD=['個位','十位','百位'];
const unitD=['個一','個十','個百'];
function divisionD(a,d){
 const digits=Array.from(String(a),Number),rows=[];
 let rest=0;
 for(let i=0;i<digits.length;i++){
  const partial=rest*10+digits[i],p=digits.length-i-1,q=Math.floor(partial/d);
  rest=partial%d;
  if(q||rows.length||!p)rows.push({partial,q,p,i,used:q*d,rest,bring:digits[i+1]})
 }
 return {a,d,digits,rows,q:Math.floor(a/d),r:rest}
}
function questionD(l){
 if(l===1){
  const d=rand(2,8),a=d*100+rand(0,9);
  return {a,d,i:1,l}
 }
 const d=l===0?rand(2,9):rand(11,35),a=rand(l===0?d*10:Math.max(100,d*6),l===0?Math.min(999,d*78):999);
 const calc=divisionD(a,d);
 return {a,d,l,i:rand(0,calc.rows.length-1)}
}
function trialD(calc,i,guess){
 const row=calc.rows[i],taken=guess*calc.d,r=row.partial-taken;
 return {taken,r,kind:r<0?'over':r>=calc.d?'more':'fit'}
}
function askD(i){
 indexD=i;guessD=calcD.rows[i].q;cargoDraw()
}
function resultD(data){
 return data.q+(data.r?' … '+data.r:'')
}
function equationD(){
 const {a,d,digits,rows}=calcD;
 const shown=!maskD&&(!state.challenge||state.solved);
 const active=trialD(calcD,indexD,guessD),tried=active.kind!=='fit',cur=rows[indexD];
 // Each digit is aligned on the same grid from quotient to remainder.
 const col=46,base=digits.length===2?308:336,fontsize=39;
 const x=p=>base-col*p;
 const text=(v,pos,y,fill='#233a51',f=fontsize)=>`<text x="${pos}" y="${y}" text-anchor="middle" font-size="${f}" style="fill:${fill}">${v}</text>`;
 const groupNum=(num,p,y,fill)=>Array.from(String(num)).reverse().map((ch,j)=>text(ch,x(p+j),y,fill)).join('');
 const y0=111,start=x(digits.length-1)-32,ht=145+rows.length*89;
 const curX=x(cur.p);
 let lines=`<rect x="${curX-23}" y="9" width="46" height="${ht-22}" rx="16" fill="#ffedb2"/>
  <path d="M${start-11} 125q20-29 0-57H373" fill="none" stroke="#2c5362" stroke-width="4.3" stroke-linecap="round"/>
  ${groupNum(a,0,y0)}${text(d,start-53,y0,'#126662')}`;
 for(const [idx,row] of rows.entries()){
  const hot=idx===indexD,yy=y0+89*idx,xx=x(row.p);
  const previous=idx<indexD;
  const display=previous||shown&&(!tried||idx<=indexD);
  const quotient=display?(hot?guessD:row.q):'?';
  const tint=hot&&tried?'#ab4310':'#125f62';
  lines+=`<g class="pickPlaceD" data-n="${idx}"><rect x="${xx-21}" y="8" width="42" height="52" rx="12" fill="${hot?'#0c706b':'#d7f1ec'}"/>${text(quotient,xx,48,hot?'#fff':tint)}</g>`;
  const reveal=display||previous;
  const used=hot?active.taken:row.used,rem=hot?active.r:row.rest;
  if(reveal){
   const cutX=Math.min(xx-(String(used).length-1)*col,xx-(String(row.partial).length-1)*col);
   lines+=text('−',cutX-44,yy+42,'#917456',30)+groupNum(used,row.p,yy+42,tint)+
    `<path d="M${cutX-24} ${yy+54}H${xx+22}" stroke="#355065" stroke-width="3.5" stroke-linecap="round"/>`;
   if(rem>=0){
    if(rem||!row.p||tried&&hot)lines+=groupNum(rem,row.p,yy+89,hot?'#a3490f':'#263c57');
    if(row.p&&!(hot&&tried))lines+=text(row.bring,x(row.p-1),yy+89,'#7046a5')
   }
  }
 }
 return svg('0 0 400 '+ht,lines,'longD','除法直式')
}
function cargoBox(n,x,y,z,bad){
 const cells=Array.from({length:n},(_,i)=>{const row=Math.floor(i/3),cols=Math.min(3,n-3*row);
  const size=n<=2?25:n<=3?19:n<=6?17:13;
  const px=47+((i%3)-(cols-1)/2)*(size+5),py=35+(row-(Math.ceil(n/3)-1)/2)*(size+3);
  return `<rect class="boxD" x="${px-size/2}" y="${py-size/2}" width="${size}" height="${size}" rx="3" fill="${bad?'#d38d85':'#f59b3a'}" stroke="${bad?'#8e4448':'#a75525'}" stroke-width="1.5"/>`
 });
 const pieces=cells.join('');
 return group(x,y,z,`<rect x="1" y="4" width="92" height="70" rx="15" fill="${bad?'#f9cbba':'#80c9af'}" stroke="${bad?'#b74235':'#286b65'}" stroke-width="3.3"/>
 <rect x="8" y="11" width="78" height="49" rx="9" fill="${bad?'#fee7dc':'#fffadc'}"/>
 <path d="M12 66H81" stroke="#ffffff84" stroke-width="4" stroke-linecap="round"/>
 ${pieces}${bad?'<path d="M13 14L79 63M13 63 79 14" fill="none" stroke="#bd3036" stroke-width="5" stroke-linecap="round"/>':''}`)
}
function packsD(){
 const {d,rows}=calcD,row=rows[indexD];
 if(maskD&&!state.challenge)return `<div class="mystD">${row.partial} ÷ ${d} = ?</div>`;
 const fits=i=>(i+1)*guessD<=row.partial;
 let boxes;
 if(d<=20){
  const cols=d<=4?d:Math.ceil(d/2),nr=Math.ceil(d/cols);
  const z=Math.min(530/(cols*104),180/(nr*86));
  const ox=(530-(cols*104-10)*z)/2,oy=(182-(nr*86-5)*z)/2;
  boxes=repeat(d,i=>cargoBox(guessD,ox+z*104*(i%cols),oy+z*86*Math.floor(i/cols),z,!fits(i)))
 }else{
  boxes=cargoBox(guessD,34,9,2,!fits(d-1))+`<text x="360" y="116" font-size="62" text-anchor="middle">× ${d} 箱</text>`
 }
 return svg('0 0 530 182',boxes,'cratesD','每箱放 '+guessD+unitD[row.p]+'，共 '+d+' 箱')
}
function detailD(){
 const row=calcD.rows[indexD],u=unitD[row.p],t=trialD(calcD,indexD,guessD);
 if(maskD&&!state.challenge)return `<b>${row.partial} ${u}，平均分到 ${calcD.d} 箱</b>`;
 const msg=t.kind==='over'?`多了 ${-t.r} ${u}`:t.kind==='more'?`每箱還可多分 1 ${u}`:row.p===0?`餘數 ${t.r} < ${calcD.d}`:`${t.r} ${u} = ${t.r*10} ${unitD[row.p-1]}　<span>${t.r*10} + ${row.bring} = ${t.r*10+row.bring}</span>`;
 return `<div class="calcD">${row.partial} − ${t.taken} = ${t.r<0?'?':t.r}</div><div id="reasonD" class="${t.kind}">${msg}</div>`
}
function cargoDraw(){
 const {digits,a,d,rows}=calcD,cur=rows[indexD],hidden=maskD&&!state.challenge,solved=state.solved;
 const entry=(k,v)=>state.challenge?`<b>${v}</b>`:btn('valD',v+icon('down',20),'btn',k,k?'除數':'被除數');
 const after=trialD(calcD,indexD,guessD);
 stage.innerHTML=`<div class="freightD">
 <div class="paperD plate">
 <div class="row eqD">${entry(0,a)} ÷ ${entry(1,d)}</div>
 ${equationD()}
 <div class="row endD">${state.challenge?'':btn('maskD',icon(maskD?'eye':'eyeoff'),'round',0,maskD?'揭開':'遮起')}
 <div id="quotD">${a} ÷ ${d} = ${hidden||state.challenge&&!solved||after.kind!=='fit'?'?':resultD(calcD)}</div>
 </div></div>
 <div class="stationD">
 ${state.challenge?`<h2>商的${placesD[cur.p]}是幾？</h2>`:segment('placeD',rows.map(x=>placesD[x.p]),indexD,'選擇位值')}
 <div class="loadD">
 <div class="topD">${cur.partial} ${unitD[cur.p]} <span>平均分到 ${d} 箱</span></div>
 ${packsD()}</div>
 <div class="infoD">${detailD()}</div>
 ${hidden?btn('maskD','揭開','btn primary'):`<div class="row trialD"><span>試商</span>${stepper('tryD',guessD,0,9,'試商')}
 ${state.challenge?btn('check','核對','btn yellow'):btn('fitD','看商','btn yellow',0,'求這一位的商')}</div>`}
 </div></div>`;
 if(solved)$$('.trialD button').forEach(b=>b.disabled=true)
}
function testD(){
 const t=trialD(calcD,indexD,guessD),row=calcD.rows[indexD];
 if(t.kind==='fit'){
  feedback(true,`商的${placesD[row.p]}填 ${row.q}，餘 ${t.r}，比 ${calcD.d} 小。`);cargoDraw()
 }else feedback(false,t.kind==='over'?'不夠分給每一箱，試小一點。':'每箱還能多分一個單位，試大一點。')
}
run({
 init(){
  drag('.pickPlaceD',(el,e)=>{
   if(state.challenge)return;
   return {end:up=>{if(Math.hypot(up.clientX-e.clientX,up.clientY-e.clientY)<18)askD(+el.dataset.n)}}
  })
 },
 newRound(l,c){parcelQ=c?fresh(()=>questionD(l),parcelQ):{a:156,d:12,i:0}},
 reset(){calcD=divisionD(parcelQ.a,parcelQ.d);indexD=parcelQ.i;guessD=state.challenge?0:calcD.rows[indexD].q;maskD=false},
 draw:cargoDraw,
 action(k,n){
  if(k==='valD')integerPad(n?'除數':'被除數',n?calcD.d:calcD.a,n?1:10,n?99:999,v=>{
   calcD=divisionD(n?calcD.a:v,n?v:calcD.d);askD(0)
  });
  if(k==='tryD'&&!state.solved){
   guessD=clamp(guessD+n,0,9);if(state.challenge)clearResult();
   drawAgain()
  }
  if(k==='placeD')askD(n);
  if(k==='fitD')askD(indexD);
  if(k==='maskD'){maskD=!maskD;askD(indexD)}
  if(k==='check')testD()
 },
 prompt:()=>state.level===1?'沒有可裝的十，商的十位要填甚麼？':'試一個商，讓餘數比除數小。',
 solution(){
  const row=calcD.rows[indexD];
  return `<p>${row.partial} ÷ ${calcD.d} = ${row.q}，餘 ${row.rest}。商的${placesD[row.p]}填 ${row.q}。</p>
  ${calcD.a} ÷ ${calcD.d} = ${resultD(calcD)}
  <p>驗算　${calcD.d} × ${calcD.q} + ${calcD.r} = ${calcD.a}</p>`
 }
})

