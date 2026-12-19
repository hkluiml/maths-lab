return `<defs>${grad('bgSky','#413580','#9e86dc')}${grad('bgAu','#ffec91','#ed8e42')}</defs><rect width="360" height="190" fill="url(#bgSky)"/>
${repeat(17,i=>sparkle(14+i*89%332,13+i*33%154,4+i%4,'#fffaad'))}
<g stroke="#854333" fill="url(#bgAu)" stroke-width="3" stroke-linejoin="round">
<path d="M173 49H187L194 158H166Z"/><rect x="65" y="46" width="230" height="12" rx="6"/>
<rect x="140" y="158" width="80" height="14" rx="7"/>
<circle cx="180" cy="51" r="23"/><circle cx="180" cy="51" r="16" fill="#8553ad"/></g>
${sparkle(180,51,12,'#ffec88')}
${[77,283].map((x,i)=>group(x,52,.96,`<path d="M-58 92 0 0 58 92" fill="none" stroke="#ffc269" stroke-width="4"/>
<circle r="9" fill="#ffdd83" stroke="#b96a31" stroke-width="4"/>
${i?`<circle cy="32" r="10" fill="none" stroke="#ffcf64" stroke-width="6"/><path d="M-28 35H28L40 91H-40Z" fill="url(#bgAu)" stroke="#9c582a" stroke-width="3"/>${face(0,63,1.21)}`:`<rect x="-33" y="25" width="67" height="69" rx="10" fill="#9f84f6" stroke="#392974" stroke-width="4"/><path d="M-24 39V35H15" fill="none" stroke="#ccb0ff" stroke-width="6" stroke-linecap="round"/><text text-anchor="middle" y="76" font-size="61" style="fill:white">x</text>`}
<path d="M-62 91Q-58 115 0 115Q58 115 62 91Z" fill="url(#bgAu)" stroke="#985333" stroke-width="3"/><rect x="-65" y="88" width="130" height="8" rx="4" fill="#ffe188"/>`)).join('')}`
