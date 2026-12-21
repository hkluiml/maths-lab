function duckD(x,y,z=1,left=false){
 return group(x,y,z,`<g transform="scale(${left?-1:1} 1)">
 <ellipse cy="25" rx="52" ry="10" fill="#176890" opacity=".25"/>
 <path d="M-27-10C-59-14-57-28-49-3C-61 30-8 35 22 27Q58 18 39-7Q51-42 19-44Q-11-47-11-12Z" fill="#ffde45" stroke="#aa601d" stroke-width="4"/>
 <path d="M-33-5Q-44 4-31 14Q-9 26 3 10C12-9-11-7-20-3Q-25-2-33-5Z" fill="#ffb53e" stroke="#ec8c25" stroke-width="3"/>
 <circle cx="23" cy="-25" r="5" fill="#56352d"/>
 <ellipse cx="13" cy="-13" rx="8" ry="4" fill="#ff9684"/>
 <path d="M36-20Q52-20 56-13Q50-4 36-8" fill="#ff8338" stroke="#ad581f" stroke-width="3" stroke-linejoin="round"/>
 <path d="M2-30Q9-39 18-37M-48 25q12 10 30 7M13 34q12 5 26-3" fill="none" stroke="#fffce0" stroke-width="5" stroke-linecap="round"/>
 </g>`)
}
function lilyD(x,y,s=1){
 return group(x,y,s,`<path d="M0 0l27-21A36 28 0 1 0 34 10Z" fill="#4bbb74" stroke="#208d6a" stroke-width="3"/>
 <g stroke="#d86089" stroke-width="2" fill="#ffbdd5"><path d="M-6 8Q-32-19-23-22Q-6-22-6 8M-5 8Q18-12 12-22Q-8-20-5 8"/>
 <path d="M-6 8Q-23-20-6-34Q9-19-6 8" fill="#ffe2f3"/></g><ellipse cx="-6" cy="3" rx="10" ry="6" fill="#ffd668"/>`)
}
function pondD(x,y,s,i){
 return group(x,y,s,`<rect x="-233" y="-159" width="466" height="329" rx="125" fill="#64aa62"/>
 <rect x="-232" y="-165" width="464" height="326" rx="125" fill="${i?'#52c2ec':'#4cd5d2'}" stroke="${i?'#2262aa':'#0d877f'}" stroke-width="7"/>
 <rect x="-221" y="-154" width="442" height="303" rx="116" stroke="#c0f6ff" fill="none" stroke-width="5"/>
 ${repeat(12,j=>`<path d="M${-174+((j*47)%277)} ${-99+(j*87)%234}q10 7 21 0 10 7 21 0" stroke="#fff" fill="none" stroke-width="5" stroke-linecap="round" opacity=".28"/>`)}
 ${lilyD(-205,111,1.1)}${lilyD(194,-120,.91)}
 </g>`)
}
