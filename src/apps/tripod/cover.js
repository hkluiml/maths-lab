return `<rect width="360" height="190" fill="#aaedff"/>
${cloud(69,69,.85)}${cloud(287,49,.67)}
<path d="M0 128 81 42 152 128 267 44 360 113V152H0Z" fill="#69b7aa"/>
<path d="M0 134Q170 97 360 129V193H0Z" fill="#9eda76"/>
<path d="M0 176Q80 144 360 154V190H0Z" fill="#72bc63"/>
<ellipse cx="180" cy="161" rx="123" ry="16" fill="#206a5366"/>
<path d="M181 57V13" stroke="#814526" stroke-width="6"/>
<path d="M184 11 234 26 184 38Z" fill="#ef5559" stroke="#ac382e" stroke-width="3"/>
<path d="M64 159 180 51 296 159Z" fill="#ffe49a"/>
<path d="M180 54 132 157H228Z" fill="#c76d45"/>
<path d="M64 159 180 51 296 159Z" fill="none" stroke="#764828" stroke-width="14" stroke-linejoin="round"/>
<path d="M64 159 180 51" stroke="#ff855d" stroke-width="8"/>
<path d="M296 159 180 51" stroke="#72dcd6" stroke-width="8"/>
<path d="M64 159H296" stroke="#ffc23c" stroke-width="8"/>
${[[64,159],[180,51],[296,159]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#fff6bf" stroke="#824e23" stroke-width="3"/>`).join('')}
${sparkle(104,84,14)}${sparkle(246,69,12)}`
