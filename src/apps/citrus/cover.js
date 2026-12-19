return `<rect width="360" height="190" fill="#95e0c1"/>
 ${repeat(9,i=>`<path d="M${i*45} 0V190M0 ${i*45}H360" stroke="#ffffff2c" stroke-width="20"/>`)}
 <rect x="29" y="27" width="300" height="146" rx="29" fill="#ffd894" stroke="#cc8239" stroke-width="5"/>
 <rect x="35" y="32" width="288" height="132" rx="25" fill="#fff1bb"/>
 <path d="M93 59q14-50 60-48Q149 54 93 59" fill="#399a50"/>
 ${group(95,100,1,repeat(10,i=>`<g transform="rotate(${36*i})"><path d="M0 0L-18.54-57.064A60 60 0 0 1 18.54-57.064Z" fill="${i<5?'#ffbc27':'#ff8040'}" stroke="#fff6d1" stroke-width="2.6"/><ellipse cy="-40" rx="3" ry="6" fill="#fff1b3"/></g>`))}
 <circle cx="95" cy="100" r="60" fill="none" stroke="#cc641e" stroke-width="5"/>${face(95,100,1.22)}
 <path d="M170 99h23m-10-10 10 10-10 10" stroke="#1d7960" fill="none" stroke-width="6" stroke-linecap="round"/>
 ${repeat(6,i=>group(219+i*16.3,i%2?69:124,1,`<path d="M0 0-16.3-55a57.36 57.36 0 0 1 32.6 0Z" stroke="#fff5c5" stroke-width="2" fill="${i%2?'#ff783c':'#ffb022'}"/><path d="M-16.3-55a57.36 57.36 0 0 1 32.6 0" fill="none" stroke="#c65f18" stroke-width="3"/>`,i%2?180:0))}
 ${sparkle(282,35,13)}${sparkle(323,132,9)}`
