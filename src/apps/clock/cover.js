return `<rect width="360" height="190" fill="#b8e4ff"/>${cloud(68,55,.74)}${cloud(294,86,1)}
<path d="M0 139Q111 95 209 140Q275 103 360 135V190H0" fill="#8acb75"/>
<path d="M0 182Q129 113 360 173V192H0" fill="#4b9968"/>
<g transform="translate(180 111)"><path d="M-87 18Q-97-30-84-93L-42-75Q0-95 42-75L84-93Q97-30 87 18Q82 69 0 70Q-82 69-87 18" fill="#c87840" stroke="#883e30" stroke-width="4"/>
${[-31,31].map(x=>group(x,-58,1,`<circle r="23" fill="#fffadd" stroke="#834324" stroke-width="3"/><circle r="13" fill="#4a3242"/><circle cx="5" cy="-5" r="4" fill="white"/>`)).join('')}
<path d="M-10-47 0-33 10-47Z" fill="#ffde55"/>
<circle cy="18" r="57" fill="#fffbe2" stroke="#87452f" stroke-width="4"/>
${repeat(12,i=>group(0,18,1,'<path d="M0-48v7" stroke="#5f4139" stroke-width="4" stroke-linecap="round"/>',30*i))}
<path d="M0 18-20 0" stroke="#e45646" stroke-width="9" stroke-linecap="round"/><path d="M0 18 33 0" stroke="#187391" stroke-width="7" stroke-linecap="round"/><circle cy="18" r="6" fill="#ffd94a"/></g>
${sparkle(284,65,14)}${sparkle(66,114,16)}`
