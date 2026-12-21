return `<rect width="360" height="190" fill="#98defe"/>
 ${cloud(82,56,.92)}${cloud(271,64,.96)}
 <path d="M0 121Q77 69 172 122Q272 84 360 116V190H0Z" fill="#b4e989"/>
 ${repeat(4,i=>animalQ([1,3,0,4][i],53+i*84,110,.73))}
 <circle cx="221" cy="114" r="50" stroke="#ed546c" stroke-width="6" fill="none" stroke-dasharray="9 4"/>
 ${group(222,40,.96,'<path d="M-34-23H34V16H8L0 29-8 16H-34Z" stroke="#fff" stroke-width="4" fill="#ad4050"/><text y="7" text-anchor="middle" font-size="26" style="fill:white">第 3</text>')}`
