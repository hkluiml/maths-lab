return `<rect width="360" height="190" fill="#c8efa8"/><rect x="18" y="12" width="324" height="167" rx="19" fill="#fdfbe1" stroke="#dca75f" stroke-width="9"/>
 ${repeat(40,i=>`<circle cx="${47+38*(i%8)}" cy="${32+32*Math.floor(i/8)}" r="4.4" fill="#ce9c58"/>`)}
 <path d="M47 96L123 32 237 64 199 160 85 160Z" fill="#8de4cf" stroke="#00766c" stroke-width="8" stroke-linejoin="round"/>
 ${[[47,96],[123,32],[237,64],[199,160],[85,160]].map(([x,y])=>knobP(x,y,.63)).join('')}
 ${snailP(278,127,.96)}${sparkle(286,50,16,'#f9c02e')}`
