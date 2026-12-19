const W=8,H=6;
const neigh=(k)=>[k>=W?k-W:-1,k%W===W-1?-1:k+1,k<(H-1)*W?k+W:-1,k%W?k-1:-1];
const rectSet=(w,h,l=Math.floor((W-w)/2),t=Math.floor((H-h)/2))=>new Set(Array.from({length:w*h},(_,i)=>l+i%w+(t+Math.floor(i/w))*W));
const perimeter=g=>[...g].reduce((n,k)=>n+neigh(k).filter(j=>!g.has(j)).length,0);
function flood(start,allowed){
 const queue=start.filter(allowed),result=new Set(queue);
 for(let k of queue)for(let j of neigh(k))if(j>=0&&allowed(j)&&!result.has(j)){result.add(j);queue.push(j)}
 return result
}
const joined=g=>g.size>0&&flood([[...g][0]],k=>g.has(k)).size===g.size;
const hollow=g=>{
 const rim=Array.from({length:W*H},(_,k)=>k).filter(k=>neigh(k).includes(-1));
 return flood(rim,k=>!g.has(k)).size+g.size<W*H
};
function randomGarden(l){
 const w=rand(2,6),h=rand(2,4),pool=rectSet(w,h);
 if(l&&w>=3&&h>=3){
  const corner=[...pool][0];
  const bite=rand(1,w-1);for(let t=0;t<bite;t++)pool.delete(corner+t)
 }
 return [...pool]
}
let plots,goals,historyList,saved,model,showCount;
const forms=[rectSet(4,3),rectSet(6,2),new Set([10,11,18,19,26,27,28,29,34,35,36,37]),rectSet(3,3),rectSet(4,2)];
function mini(g){
 return svg('0 0 80 60',repeat(W*H,i=>`<rect x="${i%W*10+.5}" y="${Math.floor(i/W)*10+.5}" width="9" height="9" rx="1.4" fill="${g.has(i)?'#51ad61':'#e4e9de'}"/>`),'miniGrid','花園記錄')
}
function landscape(){
 const tree=(x,y,z)=>group(x,y,z,`<ellipse rx="44" ry="8" fill="#477443" opacity=".18"/><rect x="-9" y="-62" width="18" height="69" rx="7" fill="#9d6337"/>
 <path d="M-48-55Q-74-86-27-123Q5-178 38-113Q72-45 26-39Q-14-34-48-55" fill="#4baa62"/>
 <path d="M-48-76Q-51-114-8-140Q20-153 31-122Q25-71-48-76" fill="#80cd5a"/><path d="M-32-96Q-33-105-21-117" stroke-linecap="round" stroke="#b4ed69" stroke-width="9" fill="none"/>`);
 return `<svg class="fields" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 ${cloud(95,224,1.5,'#fffef0')}${cloud(1280,130,1.2,'#ffffffc9')}
 <path fill="#c2df75" d="M0 480Q260 221 622 463T1440 303V900H0"/>
 <path fill="#98d366" d="M0 378Q337 570 710 486T1440 469V900H0"/>
 <path fill="#cce985" d="M0 580Q539 364 1440 642V900H0"/>
 ${tree(1380,564,1.9)}${tree(1262,492,1.1)}${tree(17,548,1.8)}
 <path fill="#a6d967" d="M0 726Q273 652 575 803T1440 671V900H0"/>
 ${repeat(40,i=>group((i*197)%1440,644+(i*61)%249,.48+i%5*.12,i%2?'<path d="M0 0q-19-39-18-16L0 0Q12-29 10-20L0 0" fill="#54ae5e"/>':blossom(i%3?'#fff3b1':'#ff9871')))}
 </svg>`
}
function blossom(c){return `<g fill="${c}">${repeat(5,i=>`<ellipse cy="-8" rx="6" ry="7.1" transform="rotate(${72*i})"/>`)}<circle r="5.6" fill="#f9ad27"/>`}
function showPlots(){
 const count=plots.size,border=perimeter(plots);
 let lines='';
 const all=$$('.plot');
 for(const el of all){
  const k=+el.dataset.k,x=k%W*50,y=Math.floor(k/W)*50;
  el.setAttribute('aria-pressed',String(plots.has(k)));
  if(plots.has(k)){
   const corners=[[x,y],[x+50,y],[x+50,y+50],[x,y+50]];
   neigh(k).forEach((j,i)=>{
    if(plots.has(j))return;
    let p=corners[i],q=corners[(i+1)%4];
    lines+=`M${p.join(' ')}L${q.join(' ')}`
   })
  }
 }
 $('#fences').innerHTML=lines?`<g stroke-linecap="round" fill="none"><path d="${lines}" stroke="#8d3e24" stroke-width="7"/><path d="${lines}" stroke="#ff9854" stroke-width="3.5" stroke-dasharray="42 8" stroke-dashoffset="-4"/></g>`:'';
 $('#area').textContent=showCount?count:'?';$('#length').textContent=showCount?border:'?';
 $('#undoPlot').disabled=!historyList.length;
 $('#clearPlot').disabled=!count;
 if(!state.challenge){
  $('#cover').innerHTML=icon(showCount?'eyeoff':'eye',22);
  $('#cover').setAttribute('aria-label',showCount?'隱藏數值':'顯示數值');
  $('#saved').hidden=!saved;
  if(saved)$('#saved').innerHTML=mini(saved)+`<div>${saved.size} m²　${perimeter(saved)} m</div>`+btn('load',icon('swap',21),'round',0,'交換方案');
  $('#savePlot').disabled=!count;
  $('#countNote').textContent=hollow(plots)?'包括內圈的圍欄':count&&!joined(plots)?'各塊草地合計':'';
 }
}
function changePlots(g,remember=true){
 if(state.solved)return;
 if(remember)historyList.push(new Set(plots));
 if(historyList.length>60)historyList.shift();
 plots=g;showPlots();
 if(state.challenge)clearResult()
}
function drawGarden(){
 stage.innerHTML=landscape()+`<section class="gardenScene">
 <div class="gardenGrid">
  <div class="measure">1 m</div>
  <div class="canvasBox">
   <div class="plots drag" aria-label="八列、六行，每格一平方米">
   ${repeat(W*H,k=>`<button data-k="${k}" class="plot" data-act="plant" data-n="${k}" aria-label="第${Math.floor(k/W)+1}行第${k%W+1}列" tabindex="${k?'-1':'0'}">${svg('0 0 50 50',k%5===2?group(25,25,1,blossom(k%2?'#fff':'#ffec77')):'<path d="M24 35Q2 8 21 19L25 30Q31 7 37 16L28 35" fill="#279d54"/><path d="M24 21Q15 8 26 10" fill="#a6eb6b"/>')}</button>`)}
   </div><svg id="fences" viewBox="0 0 400 300" aria-hidden="true"></svg>
  </div>
 </div>
 <div class="plan">
 ${state.challenge?`<div class="targetGarden">${icon('flag')}圍出 ${goals.size} m²${state.level?'，周界 '+perimeter(goals)+' m':''}</div>`:''}
 <div class="plate gardenStats">
 <div class="metric"><small><i></i>面積</small><b><span id="area"></span> m²</b></div>
 <div class="metric"><small><i></i>周界</small><b><span id="length"></span> m</b></div>
 ${state.challenge?'':'<button class="round" id="cover" data-act="cover"></button>'}
 </div>
 <div class="row plantTools">
 <button class="btn" data-act="undo" id="undoPlot">${imageLabel('undo','上一步')}</button>
 <button class="btn" data-act="clear" id="clearPlot">${imageLabel('clear','清空')}</button></div>
 ${state.challenge?btn('check',imageLabel('check','檢查'),'btn primary checkGarden',0,'','id="checkGarden"'):`<div class="row plantTools"><button class="btn yellow" id="savePlot" data-act="save">記下</button>${btn('shape',imageLabel('swap','換形狀'),'btn primary')}</div><div id="saved" hidden></div><div id="countNote"></div><p class="plantHint">按格子或掃過去種草</p>`}
 </div></section>`;
 showPlots()
}
function testGarden(){
 if(state.solved)return;
 const size=plots.size,len=perimeter(plots);
 if(size!==goals.size)return feedback(false,`${size<goals.size?'還差':'多了'} ${Math.abs(goals.size-size)} 個方格。`);
 if(!joined(plots))return feedback(false,'用共用邊把所有草地連起來。');
 if(hollow(plots))return feedback(false,'中間有空格，試把草地移一移。');
 if(state.level&&len!==perimeter(goals))return feedback(false,len>perimeter(goals)?'格數正確！增加共用邊，周界就會縮短。':'格數正確！少一些共用邊，周界就會變長。');
 feedback(true,`做到了！面積 ${size} m²，周界 ${len} m。`);
 $('#checkGarden')?.setAttribute('disabled','')
}
run({
 init(){
  drag('.plots',(el,e)=>{
   if(state.solved)return;
   const before=new Set(plots),r=el.getBoundingClientRect();
   let fill,prev;
   function move(t){
    const x=Math.floor((t.clientX-r.left)/r.width*W),y=Math.floor((t.clientY-r.top)/r.height*H);
    if(x<0||y<0||x>=W||y>=H){prev=null;return}
    const k=x+y*W;
    if(fill===undefined)fill=!before.has(k);
    const sx=prev?.x??x,sy=prev?.y??y;
    const steps=Math.max(Math.abs(x-sx),Math.abs(y-sy),1);
    for(let i=1;i<=steps;i++){
     const j=Math.round(sx+(x-sx)*i/steps)+W*Math.round(sy+(y-sy)*i/steps);
     if(fill)plots.add(j);else plots.delete(j)
    }
    prev={x,y};showPlots();
   }
   if(state.challenge)clearResult();
   move(e);
   return {move,end(t){move(t);historyList.push(before);if(historyList.length>60)historyList.shift();showPlots()},cancel(){plots=before;showPlots()}}
  });
  stage.addEventListener('keydown',e=>{
   if(!e.target.matches('.plot'))return;
   const i=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);
   if(i<0)return;
   e.preventDefault();
   const j=neigh(+e.target.dataset.k)[i];
   if(j>=0){e.target.tabIndex=-1;const next=$('.plot[data-k="'+j+'"]');next.tabIndex=0;next.focus()}
  });
 },
 newRound(l,c){if(c)goals=new Set(fresh(()=>randomGarden(l),goals?[...goals]:[]))},
 reset(){model=0;plots=state.challenge?new Set():new Set(forms[0]);historyList=[];saved=null;showCount=true},
 draw:drawGarden,prompt:()=>'把草地連成一片，不留內洞。',
 action(k,n,el,e){
  if(state.solved)return;
  if(k==='plant'&&e.detail===0){let g=new Set(plots);if(g.has(n))g.delete(n);else g.add(n);changePlots(g)}
  if(k==='undo'&&historyList.length)changePlots(historyList.pop(),false);
  if(k==='clear')changePlots(new Set());
  if(k==='cover'){showCount=!showCount;showPlots()}
  if(k==='shape'){model=(model+1)%forms.length;changePlots(new Set(forms[model]))}
  if(k==='save'){saved=new Set(plots);showPlots()}
  if(k==='load'){const a=saved;saved=new Set(plots);changePlots(new Set(a))}
  if(k==='check')testGarden()
 },
 solution:()=>`<p>其中一種圍法</p>${mini(goals)}<p>${goals.size} 格，共 ${goals.size} m²。<br>沿草地走一圈，共 ${perimeter(goals)} m。</p>`
})
