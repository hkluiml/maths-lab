const fish=(x,y,z,c,r)=>group(x,y,z,`<path d="M-25 0Q-58-34-55-16L-50 2-55 21Q-50 33-23 6" fill="${c}" stroke="#653966" stroke-width="2"/>
<path d="M-12-17Q-6-42 17-22" fill="${c}"/><ellipse rx="36" ry="27" fill="${c}" stroke="#653966" stroke-width="2"/>
<path d="M-12-24Q-28-2-11 24" stroke="#fff3c8" stroke-width="8" fill="none"/>
${face(14,1,.76)}<path d="M-2 9Q-23 6-11 19Q-4 21-2 9" fill="#ffcc79"/>`,r);
return `<defs>${grad('reefOcean','#6ae1eb','#218fc6')}</defs><rect width="360" height="190" fill="url(#reefOcean)"/>
<path d="M63 0H98L37 190H0ZM164 0h22l-95 190h-60Z" fill="#ffffff25"/>
${repeat(14,i=>`<circle cx="${31+i*79%311}" cy="${(i*119)%185}" r="${i%4*3+3}" stroke="#c8ffff" stroke-width="2" fill="#ffffff22"/>`)}
<path d="M0 160Q67 122 147 169T360 140V190H0" fill="#286d9e"/>
${fish(99,80,1.46,'#ff8b46',-15)}
<g transform="translate(360 0) scale(-1 1)">${fish(86,125,1.08,'#b193fc',-9)}</g>
<circle cx="207" cy="78" r="57" fill="#ffffff48" stroke="#e7ffff" stroke-width="3"/>
<path d="M166 61Q170 42 189 35" stroke="white" stroke-width="7" stroke-linecap="round" fill="none"/>
<g fill="#ffce62" stroke="#176ca4" stroke-width="2"><path d="M207 38a40 40 0 0 1 0 80Z"/><path d="M207 38a40 40 0 0 0 0 80Z" fill="#fff4d5"/></g>
<path d="M63 198v-52m0 26q-24-3-23-22m24 35q23-9 20-24M320 208v-51m0 25q-14-5-14-20" stroke="#ff8b8c" fill="none" stroke-linecap="round" stroke-width="11"/>
${sparkle(149,42,11)}${sparkle(291,56,17)}`
