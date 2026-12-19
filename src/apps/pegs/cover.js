
const points=[[57,126],[128,44],[289,44],[218,126]];
return `<rect width="360" height="190" fill="#ceb6ff"/>
 <rect x="19" y="16" width="322" height="162" rx="22" fill="#ffe8bc" stroke="#d49756" stroke-width="7"/>
 ${repeat(32,i=>`<circle cx="${44+i%8*39}" cy="${39+Math.floor(i/8)*38}" r="5" fill="#b27448"/>`)}
 <path d="M${points.join('L')}Z" stroke="#6857c4" stroke-width="8" stroke-linejoin="round" fill="#76dec6"/>
 ${points.map(([x,y])=>group(x,y,1,'<circle r="14" fill="#fd8662" stroke="white" stroke-width="4"/><circle cx="-3" cy="-5" r="4" fill="#ffdf85"/>')).join('')}
 ${face(169,84,1.62)}${sparkle(292,105,17)}${sparkle(238,148,11)}`
