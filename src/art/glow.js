function fireflyB(x,y,z=1){
 return group(x,y,z,`<circle r="25" fill="#ffe75d" opacity=".11"/>
 <ellipse rx="14" ry="15.7" fill="#fff275" stroke="#ffb331" stroke-width="2.2"/>
 <path d="M-8-8Q-22-24-18-5Q-17 1-11 2M7-8Q22-24 18-5Q17 1 11 2" fill="#a4fffa" stroke="#488eb3" stroke-width="1.2"/>
 <ellipse cy="-6" rx="11" ry="8.9" fill="#533555"/>
 <circle cx="-4.5" cy="-6.5" r="1.9" fill="#fff"/><circle cx="4.5" cy="-6.5" r="1.9" fill="#fff"/>
 <path d="M-2-5q2 3 4 0M-7 7l5 4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>`)
}
function fernB(x,y,z=1,rot=0,col='#20756f'){
 return group(x,y,z,`<path d="M0 58Q-2 2 17-42" fill="none" stroke="${col}" stroke-width="5"/>
 ${repeat(4,i=>`<path d="M${i*i} ${46-i*23}q-36-9-38-45q36 5 38 45M${i*i} ${46-i*23}q38-13 42-37q-36 2-42 37" fill="${col}"/>`)}`,rot)
}
