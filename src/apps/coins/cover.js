return `<rect width="360" height="190" fill="#a4eee0"/><path d="M0 120H360V190H0Z" fill="#ffdb9e"/>
 ${repeat(9,i=>`<rect x="${40*i}" y="-16" width="40" height="52" rx="14" fill="${i%2?'#fff2bb':'#ff8261'}"/>`)}
 ${clerkCoin(108,100,1.35)}
 <rect x="0" y="132" width="360" height="22" rx="6" fill="#cd7740"/>
 ${coinPic(100,239,110,65)}${coinPic(1,302,138,40)}${sparkle(163,55,13)}${sparkle(320,72,14)}`
