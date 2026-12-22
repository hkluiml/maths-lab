function skaterP(x,y,s=1,kind=0){
 const ink='#142f54',c=['#2c577c','#314671','#235978'][kind%3],w=['#ee643e','#45b28c','#9764bc','#ffb524'][kind%4];
 return group(x,y,s,`<ellipse cy="43" rx="44" ry="8" fill="#24668c" opacity=".19"/>
 <g stroke="${ink}" stroke-width="4" stroke-linejoin="round">
 <path d="M-7 35Q-25 29-34 41Q-31 48-7 44ZM7 35Q28 31 34 40Q31 48 6 44Z" fill="#ffb332"/>
 <path d="M-23-5Q-46-3-48 17Q-44 25-29 17M24-5Q36-9 44-22Q55-20 45-2L30 18" fill="${c}"/>
 <path d="M-35-8Q-37-43-3-44Q31-47 34-13L37 13Q40 41 0 41Q-41 41-37 12Z" fill="${c}"/></g>
 <ellipse cy="17" rx="26" ry="21" fill="#fffef4"/>
 <path d="M-26-10C-25-31-8-30 0-21C12-31 27-26 27-8C28 9-26 12-26-10Z" fill="white"/>
 ${[-1,1].map(k=>`<ellipse cx="${12*k}" cy="-12" rx="3.5" ry="4.5" fill="#142c50"/><ellipse cx="${19*k}" cy="-4" rx="5" ry="3.5" fill="#ff9f94"/>`).join('')}
 <path d="M-7-5Q-1-11 7-5Q0 6-7-5Z" fill="#fa9b12" stroke="#b65a20" stroke-width="1.7"/>
 <path d="M-29 7Q0 18 28 7M15 13Q18 26 32 29" fill="none" stroke="${w}" stroke-width="9" stroke-linecap="round"/>
 <path d="M-11-42l4-8Q-4-53-1-44L6-49L5-41" fill="${ink}"/>`)
}
function snowLandP(w){
 return `<path d="M0 119L92 27Q110 9 127 28L202 96L253 62L379 119ZM${w-380} 120l120-64 76 29 70-76q11-11 24 1L${w} 116Z" fill="#79afdb"/>
 <path d="M51 68L96 24Q110 10 127 27L161 59L130 54L115 66L101 50ZM${w-160} 60l46-51q11-11 24 1L${w-43} 65l-44-22-9 14-21-13Z" fill="#fbfffe"/>
 <path d="M0 115Q172 59 364 109T736 103T${w} 106V153H0Z" fill="#e2fbff"/>`
}
