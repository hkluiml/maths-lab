return `<rect width="360" height="190" fill="#ccc8ff"/><path d="M0 92Q101 206 360 54V190H0Z" fill="#b2dfef"/>
 <g transform="translate(58 30) rotate(-6 120 64)">
 <rect x="-8" y="-8" width="248" height="159" rx="16" fill="#52456e"/>
 ${repeat(40,i=>{let x=i%8,y=Math.floor(i/8);return group(x*29,y*28,1,`<rect width="26" height="26" rx="5" fill="${['#67ecd0','#56caef','#ffc453','#ff87a1'][(x>=5?1:0)+(y>2?2:0)]}"/><path d="M3 5H23" stroke="white" stroke-opacity=".65" stroke-width="4" stroke-linecap="round"/>`)})}
 </g>
 ${group(287,125,.87,`<rect x="-45" y="-35" width="90" height="75" rx="25" fill="#6651b0" stroke="#514086" stroke-width="4"/><rect x="-35" y="-23" width="70" height="46" rx="20" fill="#fafdff"/>${face(0,0,1.2)}<path d="M-40-24C-34-75 32-75 40-24Z" fill="#ffc447" stroke="#bd6e23" stroke-width="3"/><rect x="-49" y="-29" width="98" height="12" rx="6" fill="#ffdf7b" stroke="#bd6e23" stroke-width="3"/>`,8)}
 ${sparkle(36,32)}${sparkle(318,52,14)}`
