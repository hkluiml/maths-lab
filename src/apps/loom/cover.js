
return `<rect width="360" height="190" fill="#f6d4d8"/>${repeat(28,i=>`<path d="M${i*20-100} 190l160-190" stroke="#fff3" stroke-width="7"/>`)}
 ${group(55,48,.82,`<rect width="226" height="147" rx="15" y="5" fill="#c98244"/><rect width="226" height="147" rx="15" fill="#ffc377" stroke="#a7643b" stroke-width="4"/>
 ${repeat(12,i=>group(15+i%4*49,16+Math.floor(i/4)*38,1,`<rect width="49" height="38" fill="${['#fffbdf','#66c5e8','#fc92b6','#8a53af'][(i%4<3?1:0)+(i<8?2:0)]}" stroke="#fff5d6" stroke-width="3"/>
 ${i<8&&i%4<3?'<path d="M24 8 35 19 24 30 13 19Z" fill="#ffdf7a"/>':''}`))}
 ${repeat(8,i=>`<path d="M${25+i*25} 146v14" stroke="${i%2?'#c75883':'#7a61b0'}" stroke-width="8" stroke-linecap="round"/>`)}`,-6)}
 ${group(272,116,1,`<circle r="44" fill="#f47eab" stroke="#a73775" stroke-width="4"/>
 <path d="M-39 16Q-15-38 38-21M-33 24Q4-34 42-12M-1 43Q-37 0-25-35M21 37Q40 5 35-20" stroke="#fdbdcc" fill="none" stroke-width="5" stroke-linecap="round"/>
 ${face(3,2,1.2)}`)}
 ${sparkle(287,45,13)}${sparkle(49,135,13)}`
