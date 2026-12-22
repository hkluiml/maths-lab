return `<rect width="360" height="190" fill="#ffe7a4"/><rect x="14" y="17" width="332" height="155" rx="30" fill="#fff9df" stroke="#dd8851" stroke-width="5"/>
 ${repeat(3,k=>group(0,50+k*46,1,`<path d="M41 0H313" stroke="#864433" stroke-width="8"/>
 ${capQ(41,0,.6)}${capQ(319,0,.6)}${repeat([4,6,9][k],i=>ballQ(69+i*28,0,14,k===2?(i<4?0:i<6?1:2):k))}`))}
 ${sparkle(252,32,12,'#ffac25')}${sparkle(271,121,9,'#ffbd26')}`
