const toyColorsY=[['#55d0c1','#1a977f','#195565'],['#70bfff','#467fe3','#164779'],['#ec9fef','#a958b9','#633677'],['#ffbb44','#f27e30','#8f4327'],['#ff8389','#e64567','#8b2846']];
function toyY(i,x,y,z){
 const [light,deep,ink]=toyColorsY[i];
 const figures=[
 `<path d="M-38-23L-5-42L39-26L8-5Z" fill="${light}"/><path d="M8-5L39-26V22L8 43Z" fill="${deep}"/><path d="M-38-23L8-5V43L-38 25Z"/>`,
 `<path d="M-30-28H30V28A30 12 0 0 1-30 28Z"/><path d="M13-21V36" stroke="${deep}" stroke-width="13"/>
 <ellipse cy="-26" rx="30" ry="13" fill="#c1e7ff"/>`,
 `<path d="M1-43L-42 23L12 40Z"/><path d="M1-43L12 40L43 18Z" fill="${deep}"/>`,
 `<path d="M0-43L-36 22A36 15 0 0 0 36 22Z"/><path d="M0-43L19 34Q36 30 36 22Z" fill="${deep}" stroke="none"/>`,
 `<circle r="37"/><path d="M-29 16Q7 40 31-6Q33 14 17 27Q-8 40-29 16" fill="${deep}" stroke="none"/><ellipse cx="-14" cy="-15" rx="10" ry="7" fill="#fff3d5" stroke="none"/>`
 ];
 return group(x,y,z,`<g fill="${light}" stroke="${ink}" stroke-width="4" stroke-linejoin="round">${figures[i]}</g>`)
}
function wheelY(x,y,z){
 return group(x,y,z,`<g stroke="#653444" stroke-width="4">
 <rect x="-58" y="-46" width="116" height="70" rx="31" fill="#ffe681"/>
 <circle cx="-36" cy="24" r="14" fill="#734854"/><circle cx="36" cy="24" r="14" fill="#734854"/>
 <path d="M-31-46Q-19-82 17-69Q30-63 32-46Z" fill="#ed765e"/>
 <path d="M-48-17Q0-47 48-17V2Q-1 22-48 2Z" fill="#fff7cd"/></g>${face(0,-9,1.3)}`)
}

