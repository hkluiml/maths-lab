return `<rect width="360" height="190" fill="#203461"/>
 <circle cx="298" cy="42" r="25" fill="#fff7bf"/><circle cx="308" cy="35" r="22" fill="#203461"/>
 ${repeat(12,i=>sparkle((i*115+12)%360,10+(i*79)%136,3+i%6,'#bdebb6'))}
 <path d="M0 141Q66 108 159 142Q251 113 360 143V190H0Z" fill="#135164"/>
 ${fernB(26,143,.95,35)}${fernB(328,155,1.1,-19)}${fernB(283,175,.63,-19,'#31b697')}
 ${fireflyB(111,91,2.65)}${fireflyB(204,51,1.4)}${fireflyB(259,105,1.16)}${fireflyB(189,129,.96)}${fireflyB(57,35,.72)}`
