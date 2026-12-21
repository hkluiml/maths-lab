return `<rect width="360" height="190" fill="#cabdf8"/>
 ${repeat(15,i=>group(42+i%5*60,38+Math.floor(i/5)*55,1,`<rect x="-26" y="-23" width="52" height="46" rx="11" fill="${i%2?'#fffdef':'#ffe25e'}"/><text y="11" text-anchor="middle" font-size="30">${i+1}</text>`))}
 ${frogH(285,112,1.14,9)}${sparkle(292,30,15)}`
