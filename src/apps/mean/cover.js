return `<defs>${grad('meanBlue','#9ddaff','#fbffd4')}</defs><rect width="360" height="190" fill="url(#meanBlue)"/>
${cloud(180,60,.7)}${cloud(37,104,1.17,'#fffc')}
<circle cx="269" cy="55" r="32" fill="#ffe575"/>
<path d="M0 151Q100 104 202 145T360 129V190H0" fill="#74cf9f"/>
${[6,2,5,3].map((n,i)=>group(48+i*69,162,1,repeat(n,j=>`<rect x="0" y="${-20*(j+1)}" width="56" height="20" rx="5" fill="${['#f98c56','#319dba','#8367c1','#189c80'][i]}" stroke="#fff6dd" stroke-width="2"/>${j===n-1?face(28,-20*j-11,.88):`<path stroke="#ffeb97" stroke-width="7" stroke-dasharray="9 7" d="M7 ${-20*j-10}h42"/>`}`))).join('')}
<path d="M23 82H340" stroke="#9b2253" stroke-width="4" stroke-dasharray="9 6"/>
<path d="M98 34Q149 10 158 61M145 53 158 64 170 49" stroke="#1e5076" stroke-width="5.5" fill="none" stroke-linecap="round"/>`
