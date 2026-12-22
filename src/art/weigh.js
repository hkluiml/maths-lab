const waresW=[
 ['麵包',200,`<path fill="#e79240" d="M-45-28C-58-75-23-81 2-80C44-81 62-48 41-31V-9Q39 0 27 0H-33Q-46 0-45-10Z"/>
 <path fill="#ffe6ae" stroke="#be7133" d="M-35-36C-50-63-16-74 9-70Q53-61 32-36V-10H-35Z"/>${face(-2,-38,1.2)}`],
 ['蘋果',160,`<path d="M0-56Q-5-79-18-85M-2-69Q8-91 29-85Q27-65-2-69Z" fill="#7aca42"/>
 <path fill="#ff5c53" d="M-2-61C36-83 56-39 26-6Q19 3 0-3Q-26 8-36-19Q-53-65-19-68Z"/>
 <path d="M-29-40q0-10 9-13" fill="none" stroke="#ffce95" stroke-width="6"/>${face(4,-30,.92)}`],
 ['罐頭',400,`<rect x="-30" y="-63" width="60" height="60" rx="8" fill="#66cbd9"/>
 <path d="M-31-48Q-6-31 31-48V-25Q-4-9-31-25" fill="#fff4c3" stroke="none"/>
 <rect x="-33" y="-70" width="66" height="10" rx="5" fill="#e1f1ee"/>
 <rect x="-33" y="-10" width="66" height="10" rx="5" fill="#e1f1ee"/>
 ${face(0,-36,.85)}`],
 ['牛奶',500,`<path d="M-31-7V-70L-18-90H19L31-70V-6Q31 0 25 0H-25Q-31 0-31-7Z" fill="#fff"/>
 <path d="M-31-68L-18-87H18L31-68ZM-30-27Q-18-39 1-25T31-27V-2H-30Z" fill="#5bb4f9"/>
 <rect x="-20" y="-97" width="40" height="10" rx="4" fill="#b6e8ff"/>${face(0,-49,.88)}`],
 ['米',1000,`<path d="M-40-75L-41-93H41L38-73Q54-54 44-8L47 0H-47L-41-12Q-54-51-40-75Z" fill="#ffedba"/>
 <path d="M-39-77H38M-35-13H38" stroke="#ca7743" stroke-dasharray="5 6"/>
 <circle cy="-45" r="27" fill="#f06941" stroke="none"/><text font-size="36" y="-32" text-anchor="middle" stroke="none" style="fill:white">米</text>`],
 ['方塊',100,`<path fill="#fdb533" d="M-30-61H28V-3H-30Z"/>
 <path fill="#ffdd57" d="M-30-61L-15-74H42L28-61Z"/><path fill="#eb802e" d="M42-74V-17L28-3V-61Z"/>
 <rect x="-19" y="-50" width="36" height="36" rx="6" fill="#ffdd57" stroke="none"/>`],
 ['包裹',0,`<path d="M-40-57H40V-4H-40Z" fill="#d19363"/>
 <path d="M-44-69H44V-51H-44ZM-8-69H8V-4H-8Z" fill="#ffe28d"/>
 <path d="M11-38H32V-20H11Z" fill="#fff" stroke="none"/>`]
];
function goodW(x,y,z,id){
 return group(x,y,z,`<g stroke="#66382c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${waresW[id][2]}</g>`)
}
function dialW(a){
 const r=a/2000*270-135;
 return `<circle r="182" fill="#e2544b" stroke="#6b2c37" stroke-width="6"/>
 <path d="M-160-16Q-151-140-36-160" stroke="#ffac79" stroke-width="11" stroke-linecap="round" fill="none"/>
 <circle r="151" fill="#fffcf0" stroke="#603945" stroke-width="5"/>
 ${repeat(101,i=>group(0,0,1,`<path d="M0-146V-${i%10===0?122:i%5===0?127:137}" stroke="#33405a" stroke-width="${i%10===0?4.3:i%5===0?3:1.9}"/>`,i*2.7-135))}
 <g class="needleW" transform="rotate(${r})"><path d="M-8 29L-3-107L0-145L3-107L8 29Q0 41-8 29Z" fill="#e33647" stroke="#a12840" stroke-width="1.5"/></g>
 ${repeat(11,i=>group(0,0,1,group(0,-99,1,`<text text-anchor="middle" font-size="20.5" style="stroke:#fffcf0;stroke-width:3;paint-order:stroke" y="7">${i*200}</text>`,135-i*27),i*27-135))}
 <text text-anchor="middle" y="98" font-size="27" style="fill:#176950">g</text>
 <circle r="15" fill="#fcbd42" stroke="#833841" stroke-width="5"/>`
}

