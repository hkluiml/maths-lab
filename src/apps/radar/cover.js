
return `<defs>${grad('rfSky','#7ac5ff','#cff9ee')}</defs><rect width="360" height="190" fill="url(#rfSky)"/>
 ${cloud(286,57,1.11,'#ffffffc2')}${cloud(55,96,.96,'#ffffffbc')}
 <g transform="translate(171 151)">
 <path d="M-134 9V0A134 134 0 0 1 134 0V9Z" stroke="#225c86" stroke-width="4" fill="#fffef6d6"/>
 ${repeat(61,i=>`<path d="M0-132v${i%5?9:22}" transform="rotate(${-90+i*3})" stroke="#367994" stroke-width="${i%5?1.7:3.2}"/>`)}
 <path d="M0 0H67A67 67 0 0 0 33.5-58Z" fill="#ffbd3b" stroke="#ec9224" stroke-width="3"/>
 <path d="M0 0H150" stroke="#1d57b1" stroke-width="5"/><path d="M0 0L71-123" stroke="#d45231" stroke-width="5"/>
 <circle r="7" fill="#193750"/>
 <path d="M25 0Q22-6 5-6L-7-25-14-24-8-6-21-4-29-12-31-9-27 0-31 9-29 12-21 4-8 6-14 24-7 25 5 6Q22 6 25 0" transform="translate(69 -119) rotate(-60) scale(1.25)" fill="#fb6746" stroke="#a53923" stroke-width="3"/>
 <text x="-85" y="-33" font-size="36">60°</text></g>${sparkle(307,78,12)}${sparkle(74,50,14)}`
