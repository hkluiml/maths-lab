const glassQ=[['#ff6472','#9a2346','#ffbfc3'],['#2596c5','#115085','#9aebff'],['#3db174','#125e46','#b8f174']];
function ballQ(x,y,r,k){
 const [main,edge,shine]=glassQ[k];
 return group(x,y,r/20,`<circle cy="1" r="19.5" fill="${edge}"/><circle cy="-1.6" r="17.7" fill="${main}"/><path d="M-11-2q0-9 10-10" stroke="${shine}" stroke-width="5" stroke-linecap="round" fill="none"/>
 <circle r="2" cx="8" cy="-11" fill="#fff"/>`)
}
function capQ(x,y,z=1){
 return group(x,y,z,`<rect x="-17" y="-29" width="34" height="58" rx="14" stroke="#763823" stroke-width="4" fill="#d38750"/><path d="M-10 9v-24q0-7 7-7" fill="none" stroke="#f4b877" stroke-width="5" stroke-linecap="round"/>`)
}
