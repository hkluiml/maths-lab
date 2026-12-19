return `<rect width="360" height="190" fill="#ade9ff"/>
 ${cloud(61,62,.84)}${cloud(294,79,1)}
 <path d="M0 96Q30 85 60 96T120 96T180 96T240 96T300 96T360 96V170H0" fill="#3bb7cc"/>
 <path d="M0 155Q164 118 360 138V190H0Z" fill="#ffe49f"/>
 <path d="M28 168H324" stroke="#9b643a" stroke-width="11" stroke-linecap="round"/><path d="M44 163H183" stroke="#ec4548" stroke-width="8" stroke-linecap="round"/>
 <g transform="translate(193 88)"><circle r="77" fill="white" stroke="#194c70" stroke-width="6"/>
 ${repeat(12,i=>group(0,0,1,`<path d="M0 0V-68A68 68 0 0 1 34-58.89Z" stroke="white" stroke-width="2" fill="${['#f55c44','#ffc34a','#24b5b6','#6ca2dd'][i%4]}"/>`,30*i))}
 <circle r="30" fill="#fff5c4" stroke="#e7aa2f" stroke-width="4"/>${face(0,-2,.99)}
 <circle cy="76" r="9" fill="#e44044" stroke="#fff" stroke-width="3"/></g>${sparkle(82,95,15)}${sparkle(289,52,13)}`
