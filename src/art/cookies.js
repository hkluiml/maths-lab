function biscuitY([c,s,d],x,y,z=1){
 const [base,edge,light]=[['#fb94ad','#a9415b','#ffc7cd'],['#9bce54','#456920','#caef8a'],['#b77af1','#6631a1','#e3baff']][c];
 const form=['M0-42A42 42 0 1 1 0 42A42 42 0 1 1 0-42Z',
 'M-29-38H29Q38-38 38-29V29Q38 38 29 38H-29Q-38 38-38 29V-29Q-38-38-29-38Z',
 'M0 43Q-59 3-39-27Q-23-48 0-25Q21-48 39-27Q59 3 0 43Z'][s];
 const dots=[[-16,-12],[16,-12],[0,12]];
 const mark=[dots.map(([u,v])=>`<circle cx="${u}" cy="${v}" r="7" fill="#5b302a"/><ellipse cx="${u-2}" cy="${v-2}" rx="2.6" ry="1.5" fill="#bb8063"/>`).join(''),
 `<path d="M-21 -12H21M-20 2H20M-9 16H9" stroke="#78472d" stroke-width="9" stroke-linecap="round"/><path d="M-21 -13H21M-20 1H20M-9 15H9" stroke="#fff9cd" stroke-width="6" stroke-linecap="round"/>`,
 `<path d="M0-21 6-6 23-6 10 4 14 20 0 11-14 20-10 4-23-6-6-6Z" fill="#ffe74c" stroke="#9a5029" stroke-width="3.5" stroke-linejoin="round"/>`][d];
 return group(x,y,z,`<path d="${form}" transform="translate(0 5)" fill="#d78140" stroke="#803718" stroke-width="4"/>
 <path d="${form}" fill="${base}" stroke="${edge}" stroke-width="4"/>
 <path d="${form}" transform="scale(.89)" stroke="${light}" stroke-width="3.8" fill="none" stroke-dasharray="7 4"/>${mark}`)
}
function chefY(x,y,z=1){
 return group(x,y,z,`<circle cx="-34" cy="-11" r="14" fill="#b87345" stroke="#864025" stroke-width="4"/>
 <circle cx="34" cy="-11" r="14" fill="#b87345" stroke="#864025" stroke-width="4"/>
 <ellipse rx="42" ry="36" fill="#f3b560" stroke="#864025" stroke-width="4"/>
 <path d="M-31-23V-41C-60-50-39-79-21-67C-7-93 20-76 19-64C43-74 53-45 31-41V-23Z" fill="#fff" stroke="#934d29" stroke-width="4"/>
 <path d="M-27-32H27" stroke="#ff9b63" stroke-width="6"/>${face(0,1,1.3)}`)
}
