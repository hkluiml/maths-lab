return `<rect width="360" height="190" fill="#393980"/>
 ${repeat(24,i=>`<circle cx="${(i*53)%360}" cy="${(i*21)%187}" r="2" fill="#94bcff"/>`)}
 ${sparkle(140,30,14)}${sparkle(316,26,10,'#ffcd54')}
 <ellipse cx="192" cy="156" rx="124" ry="18" fill="#6764bf" stroke="#a6e3ff" stroke-width="6"/>
 <g stroke="#212656" stroke-linejoin="round" stroke-width="4">
 <path d="M187 29L125 60 183 84 244 51Z" fill="#aff5fb"/><path d="M125 60V125L183 153V84Z" fill="#5ed5ea"/><path d="M183 84L244 51V118L183 153Z" fill="#1792c2"/>
 <path d="M264 60L221 137A44 15 0 0 0 309 137Z" fill="#ffbe3b"/><path d="M264 60L286 150Q304 146 309 137Z" fill="#ef8644" stroke="none"/>
 </g>${group(13,21,.94,orbitBotV(),-8)}`
