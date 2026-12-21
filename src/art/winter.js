function iceJ(x,y,len,z=0){
 const color=['#69cbea','#799ff4'][z],edge=['#21759c','#275fa5'][z],h=z?48:40;
 return group(x,y,1,`<rect x="1.5" y="${-h/2}" width="${len-3}" height="${h}" rx="7" stroke="${edge}" stroke-width="3" fill="${color}"/>
 <path d="M7 ${h/2-9}V${-h/2+7}H${len-9}" fill="none" stroke="#dffaff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
 <path d="M${len*.43} 5l8-10" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".87"/>`)
}
function scarfJ(x,y,len,i){
 const [base,border,stripe]=i?['#ff7663','#b12f4d','#ffcc75']:['#37beaf','#126877','#a8f2c2'];
 return group(x,y,1,`<rect x="2" y="-29" width="${len-4}" height="58" rx="6" fill="${base}" stroke="${border}" stroke-width="4"/>
 ${repeat(Math.floor(len/43),j=>`<path d="M${j*43+6} 26l18-52h13l-18 52Z" fill="${stripe}"/>`)}
 <path d="M5 19H${len-5}M5-19H${len-5}" stroke="${border}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 7" opacity=".64"/>
 <g stroke="${border}" stroke-width="4">${[13,len-13].map(t=>`<path d="M${t}-27v54"/>`).join('')}</g>`)
}
function flagsJ(x,y,len,i){
 const line=i?'#aa3052':'#126772',main=i?'#ff795d':'#21bdac';
 return group(x,y,1,`<path d="M0 28H${len}" stroke="${line}" stroke-width="5" stroke-dasharray="10 7"/>
 ${[0,len].map((a,j)=>`<g transform="translate(${a} 0) scale(${j?-1:1} 1)">
 <ellipse cy="28" rx="28" ry="7" fill="#537cad" opacity=".28"/>
 <path d="M0 28V-45" stroke="#5c4439" stroke-width="7" stroke-linecap="round"/>
 <path d="M0-45q10 10 30 1t33 2v42q-16-9-33-1T0-3Z" fill="${main}" stroke="${line}" stroke-width="4"/>
 <circle cx="32" cy="-22" r="10" fill="#ffe996"/><circle cy="-51" r="7" fill="#ffcf56" stroke="#844d2d" stroke-width="3"/>
 </g>`).join('')}`)
}
function snowBearJ(x,y,z=1){
 return group(x,y,z,`<g fill="#fff" stroke="#375c86" stroke-width="4">
 <circle cx="-35" cy="-38" r="18"/><circle cx="35" cy="-38" r="18"/>
 <path d="M-34 7Q-71 87 0 84Q71 87 34 7"/><path d="M-49-4C-52-76 52-76 49-4Q51 36 0 33Q-51 36-49-4Z"/></g>
 <ellipse cy="8" rx="19" ry="15" fill="#ffedda"/>
 ${face(0,-7,1.2,'#1b365e')}<ellipse rx="7" ry="5" fill="#1b365e"/>
 <path d="M-37 24Q-4 39 40 24Q55 37 35 44L49 76 24 81 14 48Q-34 53-42 39Z" fill="#ff8874" stroke="#ae3352" stroke-width="4"/>
 <path d="M-25 33L-19 44M-6 35L-1 46M13 34L18 45M30 57L39 53" stroke="#ffdf77" stroke-width="7"/>`)
}
