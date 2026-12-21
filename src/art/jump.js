function frogH(x,y,z=1,angle=0){
 return group(x,y,z,`<g stroke="#265753" stroke-width="4">
 <ellipse cx="-37" cy="28" rx="22" ry="13" fill="#50b878"/>
 <ellipse cx="37" cy="28" rx="22" ry="13" fill="#50b878"/>
 <ellipse cy="18" rx="36" ry="30" fill="#9bda69"/>
 <ellipse cy="-5" rx="51" ry="34" fill="#78d878"/>
 <g fill="#78d878">${[-28,28].map(cx=>`<circle cx="${cx}" cy="-32" r="21"/>`).join('')}</g></g>
 ${[-28,28].map(cx=>`<circle cx="${cx}" cy="-32" r="16" fill="#fff"/><circle cx="${cx+2}" cy="-31" r="9" fill="#2f3652"/><circle cx="${cx-1}" cy="-34" r="3" fill="white"/><ellipse cx="${cx+Math.sign(cx)*4}" rx="8" ry="5" fill="#ffa395"/>`).join('')}
 <path d="M-15-7Q0 15 15-7" stroke="#224450" stroke-linecap="round" stroke-width="4" fill="none"/>
 <path d="M-21 29Q0 22 21 29L0 45Z" fill="#ffcc64" stroke="#855329" stroke-width="3" stroke-linejoin="round"/>
 `,angle)
}
