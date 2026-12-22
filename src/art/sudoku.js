function botD(x,y,z=1,rot=0){
 return group(x,y,z,`<g stroke="#362668" stroke-width="4.7" stroke-linejoin="round">
 <path d="M0-38 7-64" stroke-linecap="round"/><circle cx="8" cy="-64" r="11" fill="#ffb635"/>
 <rect x="-74" y="-12" width="148" height="38" rx="12" fill="#ffba3a"/>
 <rect x="-61" y="-42" width="122" height="94" rx="36" fill="#fcfbff"/>
 <rect x="-49" y="-25" width="98" height="61" rx="26" fill="#272959"/>
 <g fill="#93faf1" stroke="none"><rect x="-29" y="-9" width="11" height="22" rx="5.5"/><rect x="18" y="-9" width="11" height="22" rx="5.5"/></g>
 <path d="M-8 13q8 10 16 0" stroke="#d0faff" stroke-width="4" stroke-linecap="round" fill="none"/>
 <path d="M-35 42q-22 1-21 15t28 3q16-18-7-18M35 42q22 1 21 15t-28 3q-16-18 7-18" fill="#ffba3a"/></g>`,rot)
}
function planetD(x,y,z=1,rot=-23){
 return group(x,y,z,`<circle r="58" fill="#f8ab49"/><path d="M-54-21Q-4-3 55-18M-54 14Q-12 41 45 30" fill="none" stroke="#ffda6f" stroke-width="16"/>
 <path d="M-53-17C-141-3-82 24 0 23S143-6 56-17" stroke="#fff0bf" stroke-width="12" fill="none"/>
 <circle cx="21" cy="-31" r="7" fill="#ed853c"/><circle cx="37" cy="-17" r="4" fill="#ed853c"/>`,rot)
}
