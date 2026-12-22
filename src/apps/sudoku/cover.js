return `<rect width="360" height="190" fill="#5545a0"/>${planetD(309,45,.41,-29)}${sparkle(207,23,13,'#fff8b9')}${sparkle(29,117,12)}
 ${group(39,14,1,`<rect x="-6" y="-6" width="171" height="171" rx="20" fill="#332873"/>
 ${repeat(16,i=>group(19+40*(i%4),19+40*Math.floor(i/4),1,`<rect x="-17" y="-17" width="34" height="34" rx="8" fill="${i===6?'#ffd858':(i%4>1)^(i>7)?'#b3f9ee':'#fff'}"/><text font-size="28" y="10" text-anchor="middle">${[1,'',3,4,3,4,'?',2,2,'',4,'',4,3,2,1][i]}</text>`))}`)}
 ${botD(260,116,.82,13)}${sparkle(330,138,16,'#aaffe4')}`
