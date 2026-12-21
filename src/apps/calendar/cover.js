return `<rect width="360" height="190" fill="#ffd993"/>${cloud(72,78,.9,'#ffefd2')}${sparkle(44,34,16)}${sparkle(302,143,18)}
 ${group(70,29,1,`<rect y="6" width="188" height="142" fill="#ad644b" rx="20"/><rect width="188" height="142" fill="#fffff9" rx="20"/><path d="M0 40V18Q0 0 18 0H170Q188 0 188 18V40" fill="#934eb9"/>
 ${repeat(4,i=>`<rect x="${25+41*i}" y="-11" rx="6" width="12" height="31" fill="#82dceb" stroke="#563775" stroke-width="4"/>`)}
 ${repeat(21,i=>group(19+i%7*25,61+Math.floor(i/7)*28,1,`<rect x="-10" y="-10" width="20" height="20" rx="6" fill="${i===10?'#fa6260':i%7?'#d9e1ff':'#ffdad1'}"/>`))}
 <path d="M81 88l11 10 17-22" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`,-6)}
 ${birdK(273,79,1.13,10)}${sparkle(28,135,12)}${sparkle(333,22,10)}`
