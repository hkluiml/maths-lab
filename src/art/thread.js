function yarnL(x,y,s=1){
 return group(x,y,s,`<g stroke="#924e47" stroke-width="4">
 <rect x="-37" y="-50" width="74" height="100" rx="12" fill="#ffbd60"/>
 <rect x="-50" y="-56" width="100" height="17" rx="9" fill="#ffe081"/>
 <rect x="-50" y="39" width="100" height="17" rx="9" fill="#ffe081"/>
 <rect x="-43" y="-39" width="86" height="78" rx="19" fill="#fe87a2"/>
 <path d="M-36-18Q8-9 36-23M-29 24Q7 29 35 16M-37-29L20-34M-16 35L30 30" fill="none" stroke="#ffd0c3" stroke-linecap="round"/></g>
 ${face(0,1,1.14)}`,-12)
}
function pinL(x,y,s=1){
 return group(x,y,s,`<circle cy="4" r="20" fill="#122846" opacity=".4"/>
 <circle r="20" fill="#ffce59" stroke="#fffbdc" stroke-width="5"/>
 <circle r="7" fill="#913754"/><circle cx="-7" cy="-10" r="4" fill="white"/>`)
}
