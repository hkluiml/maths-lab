return `<rect width="360" height="190" fill="#b9eafd"/>${cloud(56,54,.88)}${cloud(295,38,.64)}
 ${floatU(59,151,.5,'#6dd9aa','#7c8dbb')}${floatU(304,151,.5,'#b9db6a','#ac799c',-1)}
 <path d="M48 111H312" stroke="#364365" stroke-width="6" stroke-linecap="round"/>${repeat(11,i=>`<path d="M${48+i*26.4} 102v18" stroke="#364365" stroke-width="4"/>`)}
 <circle cx="207" cy="111" r="9" fill="#ff6453" stroke="#fff" stroke-width="3"/>${zeppelinU(207,51,.75)}
 <text text-anchor="middle" x="180" y="158" font-size="27">≈</text>`
