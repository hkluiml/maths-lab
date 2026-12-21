function palG(i,x,y,z=1){
 const coat=['#f26673','#45b6bf','#ffae44'][i],trim=['#993458','#285b86','#984523'][i],foot=['#fff','#ffbd4f','#b1baef'][i];
 return group(x,y,z,`<ellipse cy="59" rx="51" ry="9" fill="#294949" opacity=".25"/>
 <g stroke-width="4" stroke="${trim}" fill="${foot}"><ellipse cx="-18" cy="52" rx="14" ry="9"/><ellipse cx="18" cy="52" rx="14" ry="9"/>
 <path d="M-24 22Q-57 36-38 43L-23 40M24 22Q57 36 38 43L23 40"/>
 <path d="M-25 16Q-45 56 0 51Q45 56 25 16Z" fill="${coat}"/></g>
 <path d="M-10 29L0 43 10 29" fill="#fff6d4"/>${animalV(i,0,-2,.97)}`)
}
function blossomG(x,y,s=1,c='#ffeb99'){
 return group(x,y,s,repeat(5,i=>`<circle cy="-9" r="7" fill="${c}" transform="rotate(${i*72})"/>`)+'<circle r="6" fill="#f78544"/>')
}
function treeG(x,y,s=1){
 return group(x,y,s,`<ellipse cx="4" cy="152" rx="76" ry="16" fill="#327556" opacity=".18"/>
 <path d="M-28 151Q-10 89-23 38L26 27Q10 97 32 151Q0 162-28 151" fill="#b66d40" stroke="#874726" stroke-width="6"/>
 <path d="M-12 142Q-9 122-9 99M6 137v-17" stroke="#e89d5a" stroke-width="7" stroke-linecap="round" fill="none"/>
 <path d="M-74 68C-123 60-124-12-83-27Q-91-80-52-86C-31-166 66-130 68-76Q116-61 92-19C147 51 79 87 44 73Q-8 110-74 68" fill="#50c77e" stroke="#259867" stroke-width="6"/>
 <path d="M-104 8Q-99-23-75-26Q-87-71-48-80C-6-162 72-100 60-65Q23-92 5-50Q-38-61-59-12Q-94-12-104 8" fill="#9de872"/>
 <path d="M-97 29Q-73 52-28 35Q0 64 34 33Q93 55 97 13Q123 59 48 71Q-7 107-68 66Q-102 58-97 29" fill="#36b17b"/>
 ${blossomG(-51,-34,.79)}${blossomG(46,-7,.8,'#ffe6eb')}${blossomG(-13,21,.72)}`)
}
function meadowG(depth){
 return `<rect width="1000" height="454" fill="url(#airG)"/>
 <defs>${grad('airG','#65d6f6','#faffdc')}${grad('grassG','#b5ec72','#74cf72')}</defs>
 <circle cx="815" cy="95" r="57" fill="#ffe470" stroke="#fff4b6" stroke-width="11"/>${face(814,95,1.5)}
 ${cloud(230,60,1.46,'#fffef3')}${cloud(665,92,1.1,'#fffef3')}${cloud(935,81,1.25,'#fffef3')}
 <path d="M-6 199Q121 50 285 173Q391 101 499 172Q665 64 793 159Q985 52 1009 149V453H-8Z" fill="#74cc94"/>
 <path d="M-5 190Q195 135 365 195Q637 118 1010 198V455H-5Z" fill="url(#grassG)"/>
 ${depth?`<path d="M429 108H571L857 452H143Z" fill="#ab6537" stroke="#874022" stroke-width="8"/>
 ${repeat(14,i=>{
  const yy=j=>109+346*(j/14)**1.64;
  const a=yy(i),b=yy(i+1),x=y=>73+(y-109)*.826;
  return `<path d="M${500-x(a)} ${a}H${500+x(a)}L${500+x(b)} ${b}H${500-x(b)}Z" fill="${i%2?'#ffd388':'#ffbf73'}" stroke="#b46c40" stroke-width="3"/>`
 })}${repeat(2,i=>`<g transform="translate(500 0) scale(${i?-1:1} 1)"><path d="M-355 369L-79 92" stroke="#88431e" stroke-width="16" stroke-linecap="round"/><path d="M-355 365L-79 88" stroke="#ffc067" stroke-width="8" stroke-linecap="round"/>
 ${repeat(4,j=>group(-90-(j*j*26),115+(j*j*33),.45+j*.27,'<rect x="-14" y="-66" width="28" height="71" rx="6" fill="#bf763e" stroke="#85431e" stroke-width="4"/><ellipse cy="-62" rx="17" ry="9" fill="#ffdb9a" stroke="#85431e" stroke-width="4"/>'))}</g>`)}`:''}
 ${treeG(65,130,1.21)}${treeG(930,172,1.07)}
 ${repeat(20,i=>blossomG(i%2?30+(i*43)%130:856+(i*51)%120,306+(i*53)%124,.65+(i%3)*.22,i%3?'#ffedf3':'#ffeb97'))}`
}
