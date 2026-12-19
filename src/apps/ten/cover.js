const apple=(x,y,z,g,r)=>group(x,y,z,`<path d="M0-21Q0-35-6-39" fill="none" stroke="#743628" stroke-width="7" stroke-linecap="round"/><path fill="#34b066" stroke="#198552" stroke-width="2" d="M0-25Q0-47 26-40Q25-22 0-25Z"/><path d="M0-21C54-42 37 28 15 33Q7 35 0 31Q-12 38-21 30C-46 9-42-39 0-21Z" fill="url(#${g?'ty':'tr'})" stroke="${g?'#d37e21':'#c7383e'}" stroke-width="2.5"/>
 <path d="M-24-6Q-23-14-15-14" fill="none" stroke="#fffadd" stroke-width="6" opacity=".82" stroke-linecap="round"/>${face(1,6,1)}`,r);
return `<defs>${grad('tr','#ff8568','#f33f3f')}${grad('ty','#fff372','#ffbf22')}</defs>
<rect width="360" height="190" fill="#b8f0d6"/>${cloud(60,70,.8,'#ffffffb0')}${cloud(289,34,.6,'#ffffffb8')}
<path d="M0 86Q65 50 166 102T360 61V190H0" fill="#90d978"/>
<path d="M0 138Q169 84 360 121V190H0" fill="#c7ef82"/>
<ellipse cx="179" cy="165" rx="115" ry="12" fill="#569a52" opacity=".36"/>
<g transform="translate(183 115) rotate(-5)"><path d="M-98-22H96L76 49H-81Z" fill="#d88839" stroke="#a15832" stroke-width="4"/>
${repeat(7,i=>`<path d="M${-79+i*26}-12v52" stroke="#fbbb61" stroke-width="12"/>`)}
</g>${apple(220,85,1.35,true,15)}${apple(137,79,1.6,false,-14)}
<g transform="translate(182 122) rotate(-5)"><rect x="-111" y="-9" rx="6" width="222" height="22" fill="#ffcb6e" stroke="#a85b2d" stroke-width="4"/>
<rect x="-36" y="-20" rx="10" width="72" height="51" fill="#fff7d9" stroke="#af672c" stroke-width="3"/>
<text text-anchor="middle" y="20" font-size="41" style="fill:#8b4820">10</text></g>
${sparkle(55,92,16)}${sparkle(279,47,13)}${sparkle(307,119,9)}`
