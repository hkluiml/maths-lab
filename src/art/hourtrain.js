function engineH(x,y,s=1,turn=0){
 const ink='#60373a';
 return group(x,y,s,`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round">
  <path d="M20-50V-76h17v26" fill="#ffb635"/><rect x="14" y="-82" width="29" height="10" rx="4" fill="#f14943"/>
  <rect x="-52" y="-78" width="54" height="65" rx="7" fill="#f04647"/>
  <rect x="-59" y="-84" width="68" height="12" rx="5" fill="#8273d9"/>
  <rect x="-43" y="-64" width="35" height="32" rx="9" fill="#b3f1fa"/>
  <path d="M-38-37l22-22" stroke="white" stroke-width="5"/>
  <rect x="-6" y="-57" width="60" height="42" rx="15" fill="#ffca49"/>
  <path d="M8-50h30" stroke="#fff1a6" stroke-linecap="round" stroke-width="5"/>
  <rect x="-56" y="-27" width="117" height="13" rx="6" fill="#de504e"/>
  <path d="M55-15 66-4H45V-15" fill="#7362c1"/>
  ${[-34,4,37].map((x,i)=>group(x,-14,i?.83:1,`<circle r="15" fill="#43455e"/><circle r="8.5" fill="#81dfe8" stroke-width="2"/><path d="M0-7v14M7 0H-7" stroke="#fff" stroke-width="3"/>`,turn)).join('')}
 </g>${face(24,-41,.71)}`)
}
function stationH(h,secondary=false,visible=true,small=false){
 const rim=secondary?'#d74444':'#087486',shadow=secondary?'#923639':'#164d61',hi=secondary?'#ff9280':'#48cdd2';
 return `<g>
 <path d="M-96 95l-20 30q-5 14 23 11l22-22M96 95l20 30q5 14-23 11l-22-22" fill="${rim}" stroke="${shadow}" stroke-width="5"/>
 <circle cy="3" r="134" fill="${rim}" stroke="${shadow}" stroke-width="5"/>
 <circle cy="-2" r="132" fill="${rim}" stroke="${hi}" stroke-width="6"/>
 <circle r="119" fill="#fffefa" stroke="${shadow}" stroke-width="4"/>
 ${repeat(small?12:60,i=>group(0,0,1,(small||!(i%5))?'<path d="M0-111v7" stroke="#304666" stroke-width="4" stroke-linecap="round"/>':'<path d="M0-113v5" stroke="#a7b4ca" stroke-width="2.3"/>',i*(small?30:6)))}
 ${small?'':repeat(12,i=>`<text x="${84*Math.sin(i*Math.PI/6)}" y="${10-84*Math.cos(i*Math.PI/6)}" text-anchor="middle" font-size="27">${i||12}</text>`)}
 <g class="handsH" opacity="${+visible}">
 <g class="hoursH" transform="rotate(${h*30})"><path d="M0 10V-48" stroke="#e23a45" stroke-width="13" stroke-linecap="round"/></g>
 <g class="minutesH" transform="rotate(${h*360})"><path d="M0 13V-65" stroke="#20568f" stroke-width="8" stroke-linecap="round"/></g>
 <circle r="10" fill="#ffd151" stroke="#5b4544" stroke-width="3"/></g>
 ${visible?'':'<text y="32" font-size="99" text-anchor="middle" style="fill:#ab4237">?</text>'}
 </g>`
}
