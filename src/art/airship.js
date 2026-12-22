function zeppelinU(x,y,k=1){
 return group(x,y,k,`<g stroke="#29395b" stroke-linejoin="round" stroke-width="4">
 <path d="M-61-12L-97-52H-69L-23-18M-65 8L-97 40H-58L-35 12" fill="#ff7957"/>
 <path d="M-36 14L-26 51Q-5 65 24 51L33 17Z" fill="#ffc044"/>
 <path d="M-23 23V43H22V23" fill="#d5ffff"/><path d="M-8 25V43M7 25V43"/>
 <path d="M-76-6C-68-54 68-73 92-8C81 47-51 50-76-6Z" fill="#ff784f"/>
 <path d="M-74-4C-24-31 51-33 90-8C49 16-40 21-74-4Z" fill="#ffda4b" stroke="none"/>
 <path d="M-35-26Q5-45 42-29" stroke="#ffdfad" stroke-linecap="round" stroke-width="7" fill="none"/>
 <path d="M-60-8L-96-21V3H-61Z" fill="#ffd65f"/>
 <path d="M-86-8H-109M-109-25V9" stroke-linecap="round" stroke-width="6"/>
 <path d="M-18 1H27L-6 22L-36 19Z" fill="#f04a48"/>
 </g>${face(57,-6,.89)}`)
}
function floatU(x,y,k,top,cliff,flip=1){
 return group(x,y,k,`<g transform="scale(${flip},1)">
 <path fill="${cliff}" stroke="#66416a" stroke-width="4" d="M-101 1L-78 51-36 66-16 101 22 84 32 56 81 43 105 4Z"/>
 <path fill="#fff" opacity=".35" d="M-60 4L-27 6-17 81-38 48ZM40 9L64 0 50 41 32 51Z"/>
 <path fill="${top}" stroke="#3d6377" stroke-width="4" d="M-104-10Q-92-23-66-15Q-15-30 28-20C56-30 100-25 106-11Q119 23 77 16Q40 34 15 18Q-16 31-31 16Q-65 31-72 15Q-116 23-104-10Z"/>
 <path fill="#faedd4" stroke="#674769" stroke-width="4" d="M6-9V-79H50V-9Z"/>
 <path fill="#f47359" stroke="#713b5b" stroke-linejoin="round" stroke-width="4" d="M-3-75L28-121 59-75Z"/>
 <path fill="#4c547e" d="M18-8V-26a10 10 0 0 1 20 0V-8ZM22-51a6 6 0 0 1 12 0V-41H22Z"/>
 <path stroke="#634a71" stroke-width="4" d="M28-118V-153L65-142 28-133Z" fill="#fff055"/>
 ${[-60,-28,73].map((n,i)=>group(n,-12,i===1?1:.66,`<path d="M0 11V-15" stroke="#783c58" stroke-width="6"/><path d="M0-73L-21-32H-13L-29-6Q-3 5 24-6L10-32H18Z" fill="#278774" stroke="#275667" stroke-width="4" stroke-linejoin="round"/>`)).join('')}</g>`)
}

