function shellK(x,y,s=1,pink=false){
 const [base,top,edge]=pink?['#f46793','#ffb9b9','#9f365e']:['#ffad2e','#ffe785','#a65524'];
 return group(x,y,s,`<ellipse cy="27" rx="29" ry="7" fill="#4a3952" opacity=".15"/>
 <g fill="${base}" stroke="${edge}" stroke-width="3.7" stroke-linejoin="round">
 <path d="M-18 17L-23 27Q-16 32-3 28L20 30 17 16"/>
 <path d="M-5 24Q-52-2-29-16Q-28-29-14-26Q-1-39 13-26Q30-29 31-13Q48 1 5 24Q0 27-5 24Z"/>
 <path d="M-8 16L-27-12M-3 16L-13-22M2 16L11-22M7 16L27-12" stroke="${top}" stroke-width="7" stroke-linecap="round"/>
 </g><path d="M-21-15l-3 4M-8-23L-6-19M19-15l-2 4" stroke="#fff6cb" stroke-width="4" fill="none" stroke-linecap="round"/>`)
}
function otterK(x,y,z){
 return group(x,y,z,`<g stroke="#643d33" stroke-width="5" stroke-linejoin="round">
 <path d="M26 45Q102 49 87 95Q75 73 25 78Z" fill="#a05737"/>
 <ellipse cx="-3" cy="40" rx="52" ry="61" fill="#b86d40"/>
 <ellipse cx="-3" cy="47" rx="36" ry="45" fill="#ffd59b" stroke="none"/>
 <circle cx="-53" cy="-33" r="15" fill="#c5784d"/><circle cx="53" cy="-33" r="15" fill="#c5784d"/>
 <ellipse rx="65" ry="49" cy="-11" fill="#c98251"/>
 <path d="M-45 16Q-65-7-34-19Q-8-11 0-22Q16-11 36-19Q64-15 53 9Q11 62-45 16Z" fill="#ffe0aa" stroke="none"/>
 <path d="M-9 2Q0-3 9 2L0 8Z" fill="#482f36"/>
 <path d="M0 7Q-4 18-13 10M0 7Q6 18 14 10M-39 6L-66 1M-40 12L-64 20M39 6L66 1M40 12L64 20" stroke-width="3" fill="none" stroke-linecap="round"/>
 <g fill="#402636"><circle cx="-28" cy="-12" r="5"/><circle cx="28" cy="-12" r="5"/></g>
 <g fill="#ff9972" stroke="none"><ellipse cx="-30" cy="3" rx="8" ry="5"/><ellipse cx="30" cy="3" rx="8" ry="5"/></g>
 <path d="M-50 46Q-71 75-19 64M48 46Q67 75 19 64" fill="#ad593b"/></g><path d="M-33 46Q-15 31 1 50Q16 31 33 46V71Q17 82 1 63Q-15 82-33 71Z" fill="#45d0bb" stroke="#165765" stroke-width="4"/><circle cy="57" r="12" fill="#a4ffdd" stroke="#165765" stroke-width="4"/>`)
}

