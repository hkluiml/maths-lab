const balloon=(x,y,col)=>group(x,y,1.05,`<path d="M-35 0L-64-19-57 0-64 20Z" fill="#ffcc5c" stroke="#653665" stroke-width="3"/><rect x="-20" y="15" width="40" height="19" rx="8" fill="#ffd669" stroke="#824238" stroke-width="3"/>
 <ellipse rx="48" ry="29" fill="${col}" stroke="#403c76" stroke-width="3"/><path d="M-26-23Q-41 0-26 24M-10-17q19-9 30 0" fill="none" stroke="white" stroke-width="6" stroke-linecap="round"/>
 ${face(11,1,.96)}`,-8);
return `<defs>${grad('skyD','#a2c5ff','#ffebe0')}</defs><rect width="360" height="190" fill="url(#skyD)"/>
 ${cloud(76,38,.8,'#fff9')}${cloud(306,160,1.2)}
 <path d="M25 98H339M158 98V76M190 98V76" stroke="#393973" stroke-width="5" stroke-linecap="round"/>
 ${repeat(11,i=>`<path d="M${30+i*30} 89v18" stroke="#393973" stroke-width="4"/>`)}
 <path d="M150 86V42M205 86V48" stroke="#4e61a0" stroke-width="4" stroke-dasharray="5 5"/>
 ${balloon(105,63,'#ff805e')}${balloon(239,132,'#8781f5')}
 ${sparkle(223,45,14)}${sparkle(146,131,12)}
 <text x="72" y="153" font-size="30">0.47</text><text x="238" y="73" font-size="30">0.5</text>`
