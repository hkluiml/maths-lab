function knobP(x,y,z=1){
 return group(x,y,z,`<circle cy="4" r="19" fill="#485242" opacity=".36"/><circle r="18" fill="#ffb62e" stroke="#74350a" stroke-width="3"/>
 <circle cy="-3" r="14" fill="#ffe777" stroke="#cc6818" stroke-width="2"/><ellipse cx="-4" cy="-9" rx="6" ry="3" fill="#fff"/>`)
}
function snailP(x,y,z=1){
 return group(x,y,z,`<g stroke="#6f3448" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-33-5l-6-29m29 27 5-28" fill="none"/><circle cx="-39" cy="-34" r="5" fill="#ff917f"/><circle cx="-5" cy="-35" r="5" fill="#ff917f"/>
 <path d="M-47 8Q-55-17-28-20-4-22 4-7L16 15Q44 36 63 18Q70 11 67 24Q58 44 26 43H-12Q-43 43-47 8Z" fill="#ffaea0"/>
 <circle cx="27" cy="-2" r="34" fill="#cd9bf5"/>
 <path d="M31 18Q6 17 8-5T33-26Q57-21 51-1T27 9Q16 2 26-9Q36-14 39-6" stroke="#753477" fill="none" stroke-width="6"/>
 </g>${face(-24,1,.75)}`)
}
