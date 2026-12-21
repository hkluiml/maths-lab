function dropCandy(x,y,r,c=0){
 const light=['#ffb6a9','#91e6f1'][c],body=['#fa5f6d','#18b1ce'][c],line=['#b52e53','#106f92'][c];
 return group(x,y,r/16,`<path d="M-14-5Q-12-17 1-16 15-15 16-1 15 14 4 16Q-11 17-15 5Z" fill="${body}" stroke="${line}" stroke-width="2"/>
 <path d="M-12-5Q-8-15 3-13L8-11Q-1-8-5 1L-10 6Z" fill="${light}"/>
 <path d="M-8-7Q-6-10-2-10" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M10 4Q7 11 0 11" stroke="${line}" opacity=".5" stroke-width="2.5" stroke-linecap="round" fill="none"/>`)
}
function candyWrap(){
 return `<rect width="65" height="142" x="-32.5" y="-71" rx="14" fill="#fff4bb" stroke="#9b562d" stroke-width="3"/>
 <path d="M-23-65H22M-23 65H22" stroke="#e8ab48" stroke-dasharray="5 4" stroke-linecap="round" stroke-width="4"/>`
}
function sweetHelper(x,y,z=1){
 return group(x,y,z,`<path d="M-28-7-62-26Q-71-27-66-15L-60-1-66 15Q-67 26-56 22L-26 9M28-7 62-26Q71-27 66-15L60-1 66 15Q67 26 56 22L26 9" stroke="#863761" stroke-width="4" fill="#c888f1"/>
 <rect x="-46" y="-35" width="92" height="70" rx="30" fill="#ff7b84" stroke="#aa2f54" stroke-width="4"/>
 <path d="M-33-18Q-17-33-1-26" stroke="#ffe6bc" stroke-width="8" stroke-linecap="round" fill="none"/>
 ${face(0,0,1.35)}`,-9)
}
