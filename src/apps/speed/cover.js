return `<rect width="360" height="190" fill="#a9e6ff"/>
${cloud(243,43,.85)}${cloud(76,65,.94)}
<path d="M0 89Q61 46 138 92Q256 43 360 75V124H0Z" fill="#78d0be"/>
${repeat(12,i=>`<rect x="${i*31}" y="${54+i*17%48}" width="29" height="77" rx="4" fill="${i%2?'#7ebad1':'#68a4c6'}"/>`)}
<path d="M0 121H360V190H0Z" fill="#70d2e0"/>
<path d="M0 145H360V190H0Z" fill="#536d85"/><path d="M0 175H360" stroke="#fff4b2" stroke-width="4" stroke-dasharray="24 14"/>
<path d="M23 107 92 46H230L292 16" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
${[[23,107],[92,46],[230,46],[292,16]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#ffca44" stroke="#bd702e" stroke-width="3"/>`).join('')}
${expressBus(179,115,1.14)}`
