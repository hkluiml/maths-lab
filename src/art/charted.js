function palmU(x,y,s=1){
 return group(x,y,s,`<ellipse cx="-5" cy="8" rx="55" ry="15" fill="#a8773c" opacity=".2"/>
 <path d="M-5 7Q-8-24 14-72" stroke="#955938" stroke-width="17" stroke-linecap="round" fill="none"/>
 <path d="M-3-2l5-12M5-27l8-18" fill="none" stroke="#d2934f" stroke-width="10"/>
 <g fill="#339f70" stroke="#0c675a" stroke-width="3.5" stroke-linejoin="round">
 <path d="M11-61Q-37-63-48-25Q-45-84 11-74Q-23-97-55-83Q-11-121 13-79Q19-110 80-91Q34-88 23-72Q67-90 77-41Q48-67 11-61Z"/>
 <path d="M13-68Q-2-49-34-47Q-20-86 11-73Q37-69 44-30Q15-46 13-68Z" fill="#70bf63"/></g>
 <g stroke="#75452b" stroke-width="3" fill="#bd7232"><circle cx="7" cy="-61" r="9"/><circle cx="22" cy="-59" r="8"/></g>`)
}
function chestU(x,y,s=1){
 return group(x,y,s,`<ellipse cy="29" rx="55" ry="11" fill="#ac682d" opacity=".33"/>
 <g stroke="#67352c" stroke-width="4" stroke-linejoin="round">
 <path d="M-44 25V-12Q-44-38-21-38H22Q44-38 44-12V25Z" fill="#d77334"/>
 <path d="M-33-36H-18V27H-33ZM19-36H33V27H19Z" fill="#ffdb53"/>
 <path d="M-45-12H45V0H-45Z" fill="#ff9c20"/>
 <rect x="-12" y="-14" width="24" height="26" rx="5" fill="#fff675"/>
 <path d="M0-7V5" stroke-width="6"/></g>
 ${sparkle(32,-42,15,'#ffbb10')}${sparkle(-32,-53,10,'#fff472')}`,-5)
}
function pirateU(x,y,s){
 return group(x,y,s,`<path d="M-41 28H61L36 59H-20Z" fill="#b7653d" stroke="#6a4336" stroke-width="4"/>
 <path d="M0 32V-76" stroke="#73413a" stroke-width="6"/>
 <path d="M1-62Q-38-70-30 18Q1 10 31 16Q47-67 1-62Z" fill="#fffce3" stroke="#8c6040" stroke-width="4"/>
 <path d="M-13-8L-27-27M-29-10L-12-26M4-9L21-24M6-26L20-9" stroke="#9f5434" stroke-width="4" opacity=".4"/>
 <path d="M-2-75L41-69L24-59L35-48H-2Z" fill="#e45051"/>
 <path d="M-56 48Q-41 43-24 49T8 50T36 49T70 49" stroke="white" stroke-width="6" fill="none" stroke-linecap="round"/>`)
}
function compassU(x,y,s){
 return group(x,y,s,`<circle r="54" stroke="#9b6727" stroke-width="5" fill="#ffce63"/><circle r="46" fill="#ffffec" stroke="#c99755" stroke-width="3"/>
 ${repeat(16,i=>group(0,0,1,`<path d="M0-42v${i%4?5:10}" stroke="#71522d" stroke-width="4"/>`,i*22.5))}
 <g transform="rotate(32)"><path d="M-11 0L0-38L11 0Z" fill="#de4544"/><path d="M-11 0L0 38L11 0Z" fill="#2583a5"/><circle r="6" fill="white" stroke="#703c29" stroke-width="2"/></g>`)
}
