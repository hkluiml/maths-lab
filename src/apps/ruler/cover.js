return `<rect width="360" height="190" fill="#cbefad"/>
 ${repeat(12,i=>group(13+i*126%356,37+i*39%146,.7,`<path d="M0 0Q-45-21-22-66Q24-51 0 0Z" fill="#a0d578"/>`,i*13))}
 <g transform="translate(176 110) rotate(-6)">
 <rect x="-142" y="0" width="284" height="59" rx="9" fill="#bd6c27"/><rect x="-142" y="-6" width="284" height="57" rx="9" fill="#ffe678" stroke="#b96a31" stroke-width="3"/>
 ${repeat(9,i=>`<path d="M${i*32-128}-4v20" stroke="#673b29" stroke-width="3"/><text x="${i*32-128}" y="40" font-size="22" text-anchor="middle">${i}</text>`)}
 <rect x="-97" y="-49" width="161" height="36" rx="8" fill="#fe886b" stroke="#ae4e30" stroke-width="3"/><path d="M-71-49H64L99-31 64-13H-71Z" fill="#ffbf45" stroke="#b65a2f" stroke-width="3"/><path d="M77-42 99-31 77-20Z" fill="#52333f"/>
 <g transform="translate(45 -76)" stroke="#4e7f32" stroke-width="3"><circle cx="-49" cy="7" r="21" fill="#92d747"/><circle cx="-31" cy="2" r="24" fill="#b1e552"/>
 <path d="M-7-8Q-22-39-36-39M7-12Q10-44 30-44" stroke-width="5" fill="none" stroke-linecap="round"/>
 <ellipse rx="37" ry="32" fill="#c1ee61"/></g>${face(48,-78,1.3)}</g>${sparkle(291,57,13)}${sparkle(59,66,12)}`
