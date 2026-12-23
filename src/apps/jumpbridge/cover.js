return `<rect width="360" height="190" fill="#a6ebe9"/>
 ${cloud(46,32,.66)}${cloud(281,40,.86)}
 <path d="M0 103Q94 66 260 98L360 77V190H0Z" fill="#97d980"/>
 ${gumK(305,119,.61)}
 <path d="M0 121H360V190H0Z" fill="#c37b43"/>
 ${repeat(5,j=>group(36+j*72,152,1,`<rect x="-34" y="-27" width="68" height="57" rx="13" fill="${j===1?'#ffe573':'#fff1cc'}" stroke="#a06638" stroke-width="3"/><text text-anchor="middle" y="19" font-size="46">${4+j}</text>`))}
 <path d="M113 115Q150 33 180 115Q219 33 252 110M234 102L252 114L256 95" fill="none" stroke="#147771" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
 ${rooK(105,121,.73)}${sparkle(188,47,13,'#fff')}`
