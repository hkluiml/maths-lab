function carrotB(x,y,z=1,r=0){
 return group(x,y,z,`<g stroke="#167d43" stroke-width="4" fill="#65c961" stroke-linejoin="round">
 <path d="M0-16Q-32-24-39-47Q-24-55-9-42Q-8-72 6-68Q22-64 13-41Q38-61 36-42Q33-21 0-16Z"/>
 <path d="M-27-13Q-23-35 1-31Q34-28 30-7Q14 39 2 49Q-6 54-11 38Q-26 10-27-13Z" fill="#ff9636" stroke="#a44215"/>
 <path d="M-24-7h12M24 2H8M-13 20h10" stroke="#d45a1c" stroke-linecap="round"/>
 <path d="M-16-18Q-12-25 6-23" stroke="#ffdc7b" stroke-width="6" fill="none" stroke-linecap="round"/>
 </g>`,r)
}
function rabbitB(x,y,z=1){
 return group(x,y,z,`<ellipse cy="56" rx="40" ry="7" fill="#417536" opacity=".25"/>
 <path d="M-28 15Q-44 55-1 53Q46 58 27 13" fill="#ffcf62" stroke="#793953" stroke-width="4"/>
 <g fill="white" stroke="#793953" stroke-width="4"><ellipse cx="-22" cy="49" rx="14" ry="10"/><ellipse cx="22" cy="49" rx="14" ry="10"/></g>
 ${animalV(0,0,-4,1.03)}<path d="M-9 30L0 36 9 30" fill="none" stroke="#f06466" stroke-width="5" stroke-linecap="round"/>`)
}
function fenceB(){
 return `<rect width="1110" height="427" fill="#bfeeff"/><path d="M0 120Q120 24 369 91Q541 13 813 84Q978 9 1110 90V429H0Z" fill="#92d977"/>
 ${cloud(936,32,1.1)}${cloud(92,28,1.45)}
 <path d="M0 99H1110" stroke="#d49251" stroke-width="29"/>
 ${repeat(24,i=>`<path d="M${i*47-4} 143V68l16-15 16 15v75Z" fill="#f4c17a" stroke="#b57340" stroke-width="3"/>`)}
 <path d="M0 124Q234 105 526 120Q808 103 1110 123V427H0Z" fill="#c4ed93"/>
 <rect x="5" y="34" width="1100" height="245" rx="67" fill="#f8ffe5" opacity=".49"/>
 <rect x="5" y="291" width="1100" height="130" rx="57" fill="#ecc27a" stroke="#c38b47" stroke-width="5"/>
 <path d="M36 354H1074" stroke="#c18651" stroke-width="14" opacity=".4" stroke-linecap="round" stroke-dasharray="34 34"/>`
}
