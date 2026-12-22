function raceBoatV(x,y,s,i){
 const ink=i?'#123566':'#8b3244',dark=i?'#176ac1':'#dd4152',pale=i?'#99d6ff':'#ff9992';
 return group(x,y,s,`<path d="M-85 8Q-44 2-29 8T32 7Q53 3 76 8L51 14H-78" fill="#bdf4ff"/>
 <g stroke="${ink}" stroke-linejoin="round" stroke-width="4">
 <path d="M1-12V-104" stroke="#343e58" stroke-linecap="round"/>
 <path d="M0-105L-32-100L-23-93L-35-88L1-87Z" fill="${dark}"/>
 <path d="M-5-81Q-29-38-57-24L-5-24Z" fill="#fff8dd"/>
 <path d="M7-91Q49-66 56-27L7-24Z" fill="${dark}"/>
 <path d="M14-66Q29-60 42-42" stroke="${pale}" stroke-width="9" fill="none"/>
 <path d="M-65-22Q1-14 69-24L47 2Q38 8-44 5Z" fill="${dark}"/>
 <path d="M-48-16Q22-11 54-18" stroke="white" stroke-width="5" fill="none"/>
 </g>
 <path d="M-77 7Q-66 3-51 7T-22 7T7 7T38 7T76 7" fill="none" stroke="#f1feff" stroke-width="4" stroke-linecap="round"/>`)
}
function towerV(x,y,s){
 return group(x,y,s,`<path d="M-64 2L-39-16L4-22L36-13L61 2Z" fill="#669880"/>
 <g stroke="#314969" stroke-width="3" stroke-linejoin="round">
 <path d="M-20-9L-13-76H14L22-9Z" fill="#fffdf5"/>
 <path d="M-15-57H16L18-44H-16ZM-19-29H20L22-17H-19Z" fill="#f36556" stroke="none"/>
 <path d="M-14-78V-103H14V-78Z" fill="#ffdd51"/>
 <path d="M-21-104L0-123L22-104ZM-22-82H22V-76H-22Z" fill="#c64f50"/>
 <path d="M0-29V-13" stroke-width="8"/></g>`)
}
