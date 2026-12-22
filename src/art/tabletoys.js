function ballQ(x,y,s=1){
 return group(x,y,s,`<circle r="69" fill="#ad2c42" stroke="#9f243c" stroke-width="4"/>
 <circle cx="-5" cy="-8" r="60" fill="#f54c55"/><circle cx="-10" cy="-17" r="48" fill="#ff6461"/>
 <path d="M-48-22Q-38-47-18-49" stroke="#fff2df" fill="none" stroke-linecap="round" stroke-width="12"/>
 <circle cx="1" cy="-49" r="5" fill="#fff7e8"/>
 <path d="M-49 32Q-15 68 24 48" stroke="#de344a" stroke-width="8" stroke-linecap="round" fill="none"/>`)
}
function presentTopQ(x,y,z=1){
 return group(x,y,z,`<rect x="-54" y="-54" width="108" height="108" rx="8" stroke="#155382" stroke-width="6" fill="#59c5f5"/>
 <path d="M-54 0H54M0-54V54" stroke="#ffe06d" stroke-width="19"/>
 <path d="M-35-21Q-28-45 0 0Q37-39 35-16Q48 7 0 2Q-37 9-35-21Z" stroke="#9f632a" stroke-width="5" stroke-linejoin="round" fill="#ffce44"/>
 <circle r="12" fill="#ffb82f" stroke="#a46327" stroke-width="4"/>`)
}
function lensQ(x,y,z=1,chosen=false){
 return group(x,y,z,`<circle r="36" fill="${chosen?'#ffda56':'#fffdf5'}" stroke="${chosen?'#a65f2c':'#936b9d'}" stroke-width="4"/>
 <path d="M-25 0Q0-31 25 0Q0 31-25 0Z" stroke="#243951" fill="white" stroke-width="4"/>
 <circle r="11" fill="#254365"/><circle cx="4" cy="-4" r="3" fill="white"/>`)
}
