return `<rect width="360" height="190" fill="#c4c8ff"/>
 <rect x="23" y="18" width="314" height="154" rx="16" fill="#fffdf7"/>
 ${repeat(10,i=>`<path d="M${30+32*i} 20V170" stroke="#e4e4ec" stroke-width="1.8"/>`)}
 ${repeat(5,i=>`<path d="M23 ${32+32*i}H337" stroke="#e4e4ec" stroke-width="1.8"/>`)}
 ${artM([[48,107],[248,107],[210,149],[92,149]],2)}${artM([[126,105],[126,32],[56,105]],1)}
 ${artM([[140,104],[140,31],[221,104]],0)}${artM([[284,65],[26]],5,true)}
 ${scissorsM(272,142,1.2,44)}${sparkle(236,48,11,'#ffbb37')}${sparkle(60,51,14,'#80beda')}`
