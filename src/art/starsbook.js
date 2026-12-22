function starBook(x,y,s,blue=false){
 const a=blue?'#77d7f1':'#ffca45',b=blue?'#25558d':'#ad5425';
 return group(x,y,s,`<path d="M0-42Q5-41 13-17L40-14Q47-11 41-4L22 11L27 35Q26 43 20 39L0 27L-21 39Q-30 41-27 32L-22 11L-41-5Q-47-12-39-14L-14-17Q-5-43 0-42Z" fill="${a}" stroke="${b}" stroke-width="5.3" stroke-linejoin="round"/>
 <path d="M-24-6L-8-9 -2-22" stroke="#fff8d4" stroke-width="6" stroke-linecap="round" fill="none"/>
 ${face(0,5,.8)}`)
}
function stickerPet(x,y,s,cat){
 return group(x,y,s,`<g fill="${cat?'#ffc38b':'#fffdf8'}" stroke="${cat?'#6a4136':'#783650'}" stroke-width="4.2">
 ${cat?' <path d="M-41 10L-44-42Q-38-51-12-27H10Q38-48 42-42L40 5Z"/>':'<ellipse cx="-20" cy="-26" rx="13" ry="33" transform="rotate(-12 -20 -26)"/><ellipse cx="20" cy="-26" rx="13" ry="33" transform="rotate(12 20 -26)"/>'}
 ${cat?'':'<path d="M-25-45l5 26M25-45l-5 26" stroke="#f59cb8" stroke-width="9" stroke-linecap="round"/>'}
 <path d="M-39-8Q-32-31 3-29Q39-28 43 6Q51 46 0 46Q-51 46-43 5Z"/>
 ${cat?'<path d="M-5-25L0-12 5-25M-41 8L-27 14M-41 21L-29 22M41 8L27 14M41 21L29 22" fill="none" stroke="#d38450" stroke-width="5" stroke-linecap="round"/>':''}</g>
 ${face(1,7,1.14)}`)
}

