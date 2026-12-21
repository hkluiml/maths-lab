function animalQ(i,x,y,z=1){
 const duo=s=>s+`<g transform="scale(-1 1)">${s}</g>`;
 const k=i%6,ink=['#744458','#833d2b','#394274','#874220','#1c7154','#a26a21'][k];
 let head;
 if(k<3)head=animalV(k,0,0,1);
 else if(k===3)head=duo(`<circle cx="-30" cy="-27" r="17" fill="#cf8353" stroke="${ink}" stroke-width="4"/><circle cx="-30" cy="-27" r="9" fill="#ffd282"/>`)+
 `<ellipse rx="42" ry="35" stroke="${ink}" stroke-width="4" fill="#d28a51"/><ellipse cy="10" rx="18" ry="14" fill="#ffda9c"/>${face(0,2,1.2)}<path d="M-6 1h12q0 10-6 10T-6 1Z" fill="#673624"/>`;
 else if(k===4)head=`<ellipse rx="45" ry="31" stroke="${ink}" stroke-width="4" fill="#76d880"/>
 ${duo(`<circle cx="24" cy="-23" r="17" fill="#74dd8c" stroke="${ink}" stroke-width="4"/><circle cx="24" cy="-23" r="12" fill="white"/><circle cx="23" cy="-22" r="6" fill="#273a48"/><ellipse cx="30" cy="5" rx="8" ry="5" fill="#fb9b8c"/>`)}
 <path d="M-12 7q13 14 24 0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else head=`<path d="M-13-24Q-28-64-2-41Q0-61 12-55T15-24" fill="#ffb527" stroke="${ink}" stroke-width="4"/>
 <ellipse rx="40" ry="36" stroke="${ink}" stroke-width="4" fill="#ffdf5b"/>${face(0,-4,1.25)}<path d="M-11 6Q0-5 11 6Q0 21-11 6Z" fill="#ff933d" stroke="#b96526" stroke-width="2"/>`;
 const band=group(0,31,1,`<path d="M-27-6L-25 15 0 8 25 15 27-6 0 1Z" fill="${['#5bb2f4','#fb6d88','#ffd369','#79dbb3'][Math.floor(i/6)%4]}" stroke="${ink}" stroke-width="3"/><circle cy="5" r="7" fill="#fff0b9" stroke="${ink}" stroke-width="3"/>`);
 return group(x,y,z,`<ellipse cy="72" rx="47" ry="9" fill="#52854b" opacity=".34"/>
 <g fill="${['#ffffff','#ffae45','#b6baf1','#eaa264','#77dc8a','#ffde53'][k]}" stroke="${ink}" stroke-width="4">
 <ellipse cx="-21" cy="65" rx="15" ry="10"/><ellipse cx="21" cy="65" rx="15" ry="10"/>
 <ellipse cy="38" rx="32" ry="26"/><ellipse cx="-31" cy="36" rx="8" ry="13"/><ellipse cx="31" cy="36" rx="8" ry="13"/></g>
 ${head}${band}`)
}
function buntingQ(width){
 return repeat(16,i=>{
  const x=(i+.5)*width/16,t=Math.sin((i+.5)*Math.PI/16);
  return `<g transform="translate(${x} ${-7+32*t}) rotate(${12-i*1.6})">
  <path d="M${-width/32} 0H${width/32}" stroke="#8c5334" stroke-width="4"/>
  <path d="M-25 0H25L0 35Z" fill="${['#f26e6b','#ffd05a','#20b797','#648be5'][i%4]}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>`
 })
}
