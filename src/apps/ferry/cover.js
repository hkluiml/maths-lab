return `<rect width="360" height="190" fill="#a6ecff"/>${cloud(82,49,.9)}${cloud(250,41,1.3)}
 <rect y="147" width="360" height="45" fill="#39b6d5"/>
 ${boatF(13,1,.45)}
 ${repeat(12,i=>animalV(i>8?0:1,41+(i%9)*31,75+44*Math.floor(i/9),.246))}
 ${sparkle(203,30,12)}${sparkle(331,79,14)}`
