
const jar=(x,w,h,a)=>{
 const y=161-h;
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fbfffd" stroke="#277383" stroke-width="5"/>
 <rect x="${x+3}" y="${161-a}" width="${w-6}" height="${a-2}" fill="#ffb02e"/>
 <path d="M${x-5} ${y}h${w+10}M${x+w} ${y+12}q26-3 22 15v22q0 18-22 17" stroke="#37737a" stroke-width="6" fill="none" stroke-linecap="round"/>
 ${repeat(Math.floor(h/13),i=>`<path d="M${x} ${150-i*13}h${i%2?23:12}" stroke="#12626c" stroke-linecap="round" stroke-width="4"/>`)}${face(x+w*.62,138,1)}`
};
return `<defs>${grad('juicePet','#77dec9','#fff7c1')}</defs>
<rect width="360" height="190" fill="url(#juicePet)"/>
<path d="M0 139H360V190H0" fill="#efa664"/>
${jar(50,77,121,94)}${jar(196,114,99,62)}
<path d="M146 64Q171 42 207 62M193 43 207 62 184 65" stroke="#087865" fill="none" stroke-linecap="round" stroke-width="7"/>
${sparkle(44,116,12)}${sparkle(275,39,15)}
<g transform="translate(165 145)"><path d="M-1-20Q-8-55 44-46Q36-15-1-20" fill="#34875b"/><circle r="25" fill="#ffac1d" stroke="#ea7324" stroke-width="3"/>${face(0,0,.8)}</g>`
