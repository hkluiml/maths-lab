function expressBus(x,y,z=1){
 return group(x,y,z,`<ellipse cy="40" rx="84" ry="8" fill="#142c4436"/>
 <rect x="-85" y="-54" width="170" height="88" rx="13" fill="#ef5355" stroke="#8e3447" stroke-width="4"/>
 <rect x="-82" y="-47" width="164" height="28" rx="6" fill="#fff6dd"/>
 <rect x="-82" y="-13" width="164" height="28" rx="6" fill="#ffd66d"/>
 ${repeat(2,j=>repeat(5,i=>`<rect x="${-78+32*i}" y="${-44+j*34}" width="28" height="22" rx="4" fill="${i===4?'#245677':'#347193'}"/>
 <path d="M${-74+32*i} ${-30+j*34}l8-9" stroke="#b4f3ff" stroke-width="3.4" stroke-linecap="round" opacity=".65"/>`))}
 <path d="M-68 18H70" stroke="#fee6b3" stroke-width="3"/>
 <rect x="68" y="21" width="16" height="8" rx="3" fill="#fff1a7"/>
 ${[-54,52].map(cx=>`<circle cx="${cx}" cy="32" r="15" fill="#203554"/><circle cx="${cx}" cy="32" r="8" fill="#b3d0dc"/><circle cx="${cx}" cy="32" r="4" fill="#516888"/>`).join('')}`)
}
