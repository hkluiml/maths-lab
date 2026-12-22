const displayT=[['#bc4164','#fc98a0'],['#1666a1','#67c6ff'],['#22744f','#75df91'],['#7e47b6','#d99aff'],['#a14f1d','#ffb745']];
function cardT(x,y,z,num,col){
 const [bg,top]=displayT[col];
 return group(x,y,z,`<rect x="-50" y="-55" width="100" height="118" rx="16" fill="#233350"/><rect x="-49" y="-57" width="98" height="111" rx="16" fill="${bg}" stroke="#293450" stroke-width="4"/>
 <path d="M-47 0V-40Q-47-55-32-55H32Q47-55 47-39V0" fill="${top}" opacity=".32"/>
 <text text-anchor="middle" y="34" font-size="98" style="fill:white">${num}</text>
 <path d="M-48 0H48" opacity=".35" stroke="#16354d" stroke-width="3"/>
 <rect x="-53" y="-10" width="11" height="20" rx="5" fill="#ffd978" stroke="#353858" stroke-width="3"/>
 <rect x="42" y="-10" width="11" height="20" rx="5" fill="#ffd978" stroke="#353858" stroke-width="3"/>`)
}
function robinT(x,y,z=1){
 return group(x,y,z,`<g stroke="#783a29" stroke-linejoin="round" stroke-width="4"><path d="M25-7l25-5-13 24" fill="#e88237"/><path d="M-40 2Q-43-40 0-36Q35-32 36 8T-5 39Q-36 39-40 2Z" fill="#ffac3e"/>
 <path d="M-39-10l-16 9 16 7" fill="#ffe65a"/><path d="M-15 2q-7 21 29 21Q38 18 20 5T-15 2" fill="#ffca60"/>
 <path d="M-24 32v11h-8M8 35v8H0" stroke-linecap="round" fill="none"/></g>
 <circle cx="-25" cy="-9" r="4" fill="#522b42"/><circle cx="-27" cy="4" r="5" fill="#ed7753"/>`)
}
