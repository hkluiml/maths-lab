return `<rect width="360" height="190" fill="#ffdfb8"/><path d="M0 12H360M0 180H360" stroke="#ff8288" stroke-width="24" stroke-dasharray="33 20" opacity=".65"/>
 <g transform="translate(77 99) rotate(-10)">${group(0,0,1,candyWrap())}${repeat(10,i=>dropCandy(-14+28*(i%2),-51+25.5*Math.floor(i/2),11.3,0))}</g>
 ${repeat(3,i=>dropCandy(151+i*39,133+(i%2*16),18,1))}
 ${sweetHelper(235,70,1.19)}${sparkle(314,122,16)}${sparkle(137,46,14)}`
