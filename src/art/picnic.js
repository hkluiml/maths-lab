function cubD(x,y,s=1,h=0){
 const coat=['#dea16a','#f5c57d','#fff1cf','#d89068'][h%4],edge='#673928';
 return group(x,y,s,`<g fill="${coat}" stroke="${edge}" stroke-width="4">
 ${[-1,1].map(i=>`<circle cx="${i*24}" cy="-19" r="12"/><circle cx="${i*24}" cy="-19" r="6" fill="#f39476" stroke="none"/>`).join('')}
 <path d="M-31 1Q-31-26-1-25Q31-26 31 3Q31 27-2 27Q-31 27-31 1Z"/></g>
 <ellipse rx="15" ry="11" cy="10" fill="#fffaf0"/>${face(0,0,.93,'#4c2b2c')}
 <ellipse cy="6" rx="5" ry="3.5" fill="#5a3431"/>`)
}
function picnicD(x,y,s=1,i=0){
 const c=['#ffb758','#f88e6a','#ffbb5f','#ec8d71','#ffb666'][i%5];
 return group(x,y,s,`<rect x="-62" y="-59" width="124" height="126" rx="14" fill="#ad563a"/>
 <rect x="-62" y="-62" width="124" height="124" rx="14" fill="${c}" stroke="#874830" stroke-width="4"/>
 <rect x="-54" y="-54" width="108" height="108" rx="12" fill="none" stroke="#ffecaf" stroke-width="4" stroke-dasharray="8 5"/>
 <ellipse cy="5" rx="39" ry="40" fill="#ab553f" opacity=".41"/>
 <circle r="39" fill="#fff9d9" stroke="#fff" stroke-width="4"/>
 <circle r="30" fill="#ffd882" stroke="#e2bc86" stroke-width="2.5"/>
 ${repeat(5,j=>group(0,0,1,`<circle cy="-16" r="10" fill="${j%2?'#f87d55':'#dd3f55'}"/><path d="M-3-21l4-2" stroke="#ffa98b" stroke-width="4" stroke-linecap="round"/>`,j*72+i*24))}
 <circle r="9" fill="#fffacc"/>`)
}
function chairD(x,y,s=1,angle=0){
 return group(x,y,s,`<rect x="-24" y="-19" width="48" height="38" rx="13" fill="#1a726e" stroke="#235864" stroke-width="3"/>
 <rect x="-19" y="-11" width="38" height="28" rx="9" fill="#86e6c5"/>
 <path d="M-16-11H16" stroke="#32b7a0" stroke-width="7" stroke-linecap="round"/>`,angle)
}
