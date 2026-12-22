function novelL(x,y,s,k=0){
 const [fill,border,front]=k?['#fc9078','#912b36','#f96153']:['#50cfbd','#15636b','#27a39e'];
 return group(x,y,s,`<rect x="-20" y="-54" rx="5" width="40" height="108" fill="${fill}" stroke="${border}" stroke-width="3.5"/>
 <path d="M13-49v98" stroke="${front}" stroke-width="7" stroke-linecap="round"/>
 <path d="M-18-35H17M-18 34H17" stroke="${border}" stroke-width="6"/>
 <path d="M-15-42H13M-15 41H13" stroke="#ffe8a9" stroke-width="5" stroke-linecap="round"/>
 <rect x="-11" y="-23" rx="4" width="22" height="28" fill="#fffae5"/>
 <circle cx="-1" cy="20" r="6" fill="#fff6b5"/>`)
}
function librarianL(x,y,z,k){
 const body=k?'#be7045':'#498c92',s=k?'#723833':'#205362';
 return group(x,y,z,`<g stroke="${s}" stroke-width="4.2" stroke-linejoin="round">
 <path d="M-50-5L-53-49L-26-32Q4-46 29-32L52-49L48-7Q63 53 0 58Q-63 51-50-5Z" fill="${body}"/>
 <ellipse cy="27" rx="33" ry="25" stroke="none" fill="#fff2c5"/>
 ${[-1,1].map(i=>`<circle cx="${i*21}" cy="-6" r="24" fill="#fffdee"/>
 <circle cx="${i*21+4}" cy="-7" r="10" fill="#342837" stroke="none"/>
 <circle cx="${i*21+7}" cy="-11" r="3.8" fill="white" stroke="none"/>
 <path d="M${i*17} 54v5m${i*9}-5v4" stroke="#ac521d" stroke-linecap="round" stroke-width="7"/>`).join('')}
 <path d="M-11 11L0 24L11 11L0 7Z" fill="#ffbc23" stroke="#a95914"/></g>`)
}
