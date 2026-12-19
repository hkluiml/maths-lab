function summitCab(x,y,z=1){
 return group(x,y,z,`<g stroke="#294968" stroke-linejoin="round">
 <rect x="-25" y="-7" width="50" height="14" rx="7" stroke-width="3" fill="#6b9dc1"/>
 <path d="M-11 5L2 21H23" stroke-width="7" stroke-linecap="round" fill="none"/>
 <path d="M-40 22H40Q58 23 60 48L64 88Q64 111 39 113H-39Q-64 111-64 88L-60 48Q-58 23-40 22Z" fill="#ff6640" stroke-width="4"/>
 <rect x="-52" y="35" width="104" height="40" rx="12" fill="#abedff" stroke-width="3"/>
 <path d="M-44 68-21 41H-9L-31 68ZM16 68 38 41H44L22 68Z" fill="#fff" opacity=".7" stroke="none"/>
 <path d="M-11 36V73M11 36V73" stroke-width="4"/>
 <path d="M-43 26H43M-56 82H56" stroke="#ffca6c" stroke-linecap="round" stroke-width="5"/>
 </g>${face(0,96,.86)}`)
}
function summitHills(){
 const fir=(x,y,z,c)=>group(x,y,z,`<rect x="-5" y="-20" width="10" height="27" rx="4" fill="#915643"/><path d="M0-85-25-39H-16L-34-6H34L16-39H25Z" fill="${c}"/><path d="M0-85-25-39H-16L-34-6H0Z" fill="#ffffff21"/>`);
 return `<path d="M-300 250 -40 129 70 173 245 63 325 119 372 91 548 195 780 55 870 123 938 80 1400 244V420H-300Z" fill="#7fc9da"/>
 <path d="M164 114 245 63 325 119 292 110 268 125 234 96 203 117ZM687 111 780 55 859 115 822 105 805 114 773 92 733 115Z" fill="#fffdfa"/>
 <path d="M-300 120Q-102 65 135 154T541 166Q733 92 965 143T1400 116V400H-300Z" fill="#57b9a2"/>
 <path d="M-300 160Q-16 125 221 197T630 189Q914 85 1400 168V400H-300Z" fill="#a4d864"/>
 ${repeat(10,i=>fir(-46+i*128,190-(i>5?20:0),.48+i%3*.14,['#419774','#27836e','#207672'][i%3]))}
 <path d="M-300 208Q20 162 250 204T605 210Q891 149 1400 203V400H-300Z" fill="#c9e890"/>`
}
