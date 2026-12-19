const flower=(x,y,s,c,r)=>group(x,y,s,`<path d="M0 0v38" stroke="#277842" stroke-width="5"/><path d="M0 34Q-22 31-23 18Q-8 17 0 34Q8 18 18 20Q18 33 0 34" fill="#32985b"/>
 ${repeat(8,i=>`<ellipse cy="-21" rx="9" ry="16" fill="${c}" stroke="#ef9234" stroke-width="1" transform="rotate(${45*i})"/>`)}
 <circle r="19" fill="#ffbd32" stroke="#db7929" stroke-width="2"/>${face(0,0,.65)}`,r);
return `<rect width="360" height="190" fill="#ffe99b"/>${cloud(63,75,.85,'#fff7d6')}${cloud(278,49,.5)}
<path d="M0 139Q111 80 195 128T360 90V190H0" fill="#caeb7e"/><ellipse cx="181" cy="168" rx="131" ry="14" fill="#75b35f" opacity=".4"/>
<g transform="translate(186 120)">
<path d="M-130-12 0 42 130-12V4L0 60-130 5Z" fill="#b97138" stroke="#83502b" stroke-width="3"/>
<g transform="matrix(1 .42 -1 .42 0 -67)">${repeat(16,i=>`<rect x="${i%4*32}" y="${Math.floor(i/4)*32}" width="32" height="32" fill="${(i+Math.floor(i/4))%2?'#8bd857':'#69ca68'}" stroke="#41a55b" stroke-width="1.4"/>`)}</g>
<g stroke="#ad6335" stroke-width="3" fill="#fff2c4" stroke-linejoin="round">
<path d="M-128-36 0 16 128-36V-24L0 30-128-24Z"/>
${repeat(9,i=>`<path transform="translate(${i*32-128} ${41-Math.abs(4-i)*13.5})" d="M-7 4V-35L0-42 7-35V4Z"/>`)}</g></g>
${flower(142,73,1.26,'#ffe84a',-12)}${flower(214,54,1.04,'#ff896b',12)}${sparkle(275,75,16)}${sparkle(68,104,10)}`
