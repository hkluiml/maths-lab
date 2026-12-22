return `<rect width="360" height="190" fill="#94dfed"/>
 ${cloud(57,36,.62)}${cloud(307,43,.85)}
 <path fill="#ffe4a2" d="M0 90Q52 58 161 103T360 75V190H0Z"/>
 ${otterK(284,82,.92)}
 <rect x="13" y="44" width="200" height="84" rx="13" fill="#fffaf2" stroke="#357994" stroke-width="4"/>
 ${repeat(10,i=>group(35+39*(i%5),66+40*Math.floor(i/5),1,`<g opacity="${i>6?.27:1}">${shellK(0,0,.48)}</g>${i>6?'<path d="M-12-12L12 12M12-12L-12 12" stroke="#934076" stroke-width="4"/>':''}`))}
 ${repeat(3,i=>shellK(65+48*i,156,.54,true))}`
