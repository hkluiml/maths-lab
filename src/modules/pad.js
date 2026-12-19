// Compact, self-contained integer keypad for projection without opening an on-screen keyboard.
function integerPad(label,current,min,max,apply,valid=()=>true,message=''){
 let text=String(current),first=true;
 const digitLimit=String(max).length;
 modal(`<h2>${escapeHTML(label)}</h2>
 <div class="padScreen"><output id="padValue" aria-live="polite"></output><span>${min} – ${max}</span></div>
 <div class="padKeys">${['1','2','3','4','5','6','7','8','9','退格','0','完成'].map(s=>`<button data-pad="${s}" class="btn ${s==='完成'?'primary':''}">${s}</button>`).join('')}</div>
 <div id="padNotice" role="status"></div>`,'numberPad');
 const keys=$('.padKeys');
 function update(){
  const inBounds=text!==''&&+text>=min&&+text<=max;
  const ok=inBounds&&valid(+text);
  $('#padValue').textContent=text||'—';
  $('#padValue').classList.toggle('replaceNext',first);
  $('[data-pad=完成]').disabled=!ok;
  $('#padNotice').textContent=first?'':inBounds&&!ok?message:'';
 }
 function hit(k){
  if(/^\d$/.test(k)){
   if(first||text==='0')text=k;
   else if(text.length<digitLimit)text+=k;
  }
  if(k==='退格')text=text.slice(0,-1);
  if(k==='完成'&&!$('[data-pad=完成]').disabled){closeModal();apply(+text);return}
  first=false;update()
 }
 keys.onclick=e=>{const b=e.target.closest('[data-pad]');if(b)hit(b.dataset.pad)};
 keys.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(/^\d$/.test(e.key)||['Backspace','Enter'].includes(e.key)){
   e.preventDefault();hit(e.key==='Backspace'?'退格':e.key==='Enter'?'完成':e.key)
  }
 };
 keys.tabIndex=-1;keys.focus({preventScroll:true});update()
}
