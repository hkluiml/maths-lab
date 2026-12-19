'use strict';
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>Array.from(e.querySelectorAll(s));
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const rand=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
const pick=a=>a[rand(0,a.length-1)];
function shuffled(a) {a=a.slice();for(let i=a.length-1;i>0;--i){let j=rand(0,i);[a[j],a[i]]=[a[i],a[j]]}return a}
function escapeHTML(s){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function svg(viewBox,body,cls='',label=''){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" class="${cls}" ${label?`role="img" aria-label="${escapeHTML(label)}"`:'aria-hidden="true"'}>${body}</svg>`;
}
function icon(k,size=24){
 const glyphs={
 home:'M3 11 12 3l9 8m-16-1v9q0 2 2 2h3v-7h4v7h3q2 0 2-2v-9',
 back:'M19 12H5m7-7-7 7 7 7', forward:'M5 12h14m-7-7 7 7-7 7', reset:'M4 10a8 8 0 1 1 1.5 7M4 4v6h6',
 next:'M6 5l7 7-7 7M17 5v14', full:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5', exit:'M9 4v5H4m16 0h-5V4M9 20v-5H4m16 0h-5v5',
 help:'M3 5q4-2 9 1 5-3 9-1v14q-5-2-9 1-4-3-9-1ZM12 6v14',
 close:'m6 6 12 12M18 6 6 18',check:'m4 12 5 5L20 6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 audio:'M4 9h4l5-4v14l-5-4H4ZM16 9q3 3 0 6m3-9q6 6 0 12',mute:'M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
 dice:'M7 3h10q4 0 4 4v10q0 4-4 4H7q-4 0-4-4V7q0-4 4-4zm.5 4.5h.1m8.8 0h.1M12 12h.1m-4.6 4.5h.1m8.8 0h.1',
 star:'m12 2 3 6.2 6.9 1-5 4.8 1.2 6.8-6.1-3.2-6.1 3.2L7.1 14 2 9.2l7-1Z',
 recent:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2', down:'m6 9 6 6 6-6',pause:'M8 5v14m8-14v14',
 play:'M6 4v16l13-8z',eye:'M2 12Q12-3 22 12 12 27 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 eyeoff:'M3 3l18 18M2 12q2-3 5-5m3-2q7-1 12 7l-3 4m-3 2q-7 3-14-6',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v5m0-9v.1',
 compass:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-5-4-6 2-2 6 6-2z',
 cup:'M6 4h12v5q0 7-6 7T6 9ZM6 6H3q0 6 4 6m11-6h3q0 6-4 6m-5 4v4m-4 0h8',
 filter:'M4 7h5m4 0h7M4 17h9m4 0h3M9 5v4h4V5zM13 15v4h4v-4z',
 link:'m9 15 6-6m-1-3 2-2a3 3 0 0 1 5 5l-4 4a4 4 0 0 1-5 0m-2 5-2 2a3 3 0 0 1-5-5l4-4a4 4 0 0 1 5 0',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 undo:'M3 10h11q7 0 7 6t-7 5M9 4l-6 6 6 6', rotate:'M5 9a8 8 0 1 0 1.5-3L4 9m0-6v6h6',
 pencil:'m4 15 11-11q2-2 4 0l1 1q2 2 0 4L9 20l-6 1zm9-8 5 5',
 eraser:'m3 14 11-11 7 7-11 11h-1zm5-5 7 7m-6 5h12',
 expand:'M5 9V5h4m6 14h4v-4M5 5l14 14',swap:'M3 8h17l-4-4m5 12H4l4 4',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 book:'M4 5q0-2 3-2h12v18H7q-3 0-3-3zM4 18q0-3 3-3h12M9 7h6',
 clear:'M3 7h18m-12 0V4h6v3m-10 0 1 14h12l1-14m-9 4v6m4-6v6',
 bulb:'M9 17c0-4-4-4-4-8a7 7 0 0 1 14 0c0 4-4 4-4 8zm1 4h4',
 flag:'M5 22V3c5-4 10 4 15 0v11c-5 4-10-4-15 0',
 menu:'M4 6h16M4 12h16M4 18h16',
 };
 return `<svg width="${size}" height="${size}" class="ico i-${k}" viewBox="0 0 24 24" fill="${k==="play"?'currentColor':'none'}" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[k]||glyphs.info}"/></svg>`
}
const cache={
 read(k,def=[]){try{let v=JSON.parse(localStorage.getItem('hkmath.lab.v1.'+k));return (Array.isArray(def)?Array.isArray(v):typeof def==typeof v)?v:def}catch{return def}},
 put(k,v){try{localStorage.setItem('hkmath.lab.v1.'+k,JSON.stringify(v));return true}catch{return false}},
 use(id){this.put('recent',[id,...this.read('recent').filter(x=>x!==id)].slice(0,24))}
};
function modal(html,cls=''){
 const dialog=$('#dialog'), inner=$('#modalContent');
 inner.innerHTML=html;
 dialog.className=cls;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function closeModal(){ $('#dialog').close() }
$('#dialog').addEventListener('click',e=>{
 const d=$('#dialog'),r=d.getBoundingClientRect();
 if(e.target.closest('[data-close]')|| (e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)))closeModal()
});
$('#closeDialog').innerHTML=icon('close');
function imageLabel(k,n){return `${icon(k)}<span>${n}</span>`}
function hintText(t){return escapeHTML(t).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')}
function grad(id,col1,col2,x=0,y=1) {return `<linearGradient id="${id}" x2="${x}" y2="${y}"><stop stop-color="${col1}"/><stop offset="1" stop-color="${col2}"/></linearGradient>`}
const group=(x,y,z,content,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${z})">${content}</g>`;
const sparkle=(x,y,r=12,c='#fff')=>group(x,y,r/12,`<path fill="${c}" d="M0-13Q2-2 11 0 2 2 0 13-2 2-11 0-2-2 0-13"/>`);
const cloud=(x,y,z=1,c='#fff')=>group(x,y,z,`<path fill="${c}" d="M-62 8C-64-4-48-14-35-9-36-38 7-42 13-20Q40-30 47-7C70-8 73 12 62 13H-52Q-62 13-62 8"/>`);
const face=(x,y,z=1,ink='#452d47')=>group(x,y,z,`<g fill="${ink}"><ellipse cx="-14" rx="3.1" ry="4.2"/><ellipse cx="14" rx="3.1" ry="4.2"/></g><g fill="#fb827d" opacity=".7"><ellipse cx="-20" cy="6" rx="5" ry="3"/><ellipse cx="20" cy="6" rx="5" ry="3"/></g><path d="M-4 3q4 6 8 0" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>`);
