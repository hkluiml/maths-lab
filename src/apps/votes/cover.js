return `<rect width="360" height="190" fill="#b8eaff"/>
 ${cloud(273,49,1.18)}${cloud(79,43,.93)}
 <path d="M0 120Q116 55 221 108T360 93V190H0" fill="#86d287"/>
 <path d="M0 143Q111 171 207 125T360 123V190H0" fill="#addf77"/>
 ${repeat(3,i=>`<g transform="translate(${76+i*105} 165)">
 <rect width="72" x="-36" y="${-[54,90,37][i]}" height="${[54,90,37][i]}" rx="9" fill="${['#fa879c','#ffbb39','#8399ed'][i]}" stroke="#fffce7" stroke-width="4"/>
 ${animalV(i,0,-[54,90,37][i]-24,.85,[8,-4,7][i])}</g>`)}
 <path d="M23 167H338" stroke="#326443" stroke-width="6" stroke-linecap="round"/>${sparkle(128,55,13)}${sparkle(307,83,10)}`
