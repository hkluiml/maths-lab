const wing=`<path d="M-5 0C-160-161-145 15-83 12C-132 60-44 111-5 28Z" fill="#f7779b" stroke="#713968" stroke-width="5"/>
<path d="M-88-52Q-49-46-27-13Q-83 5-100-23Z" fill="#ffe587"/>
<circle cx="-57" cy="41" r="19" fill="#ffba65"/><circle cx="-57" cy="41" r="10" fill="#fff5ba"/>
 <circle cx="-86" cy="-28" r="10" fill="#fffdf1"/>`;
return `<rect width="360" height="190" fill="#c7f1df"/>
 ${repeat(14,i=>`<circle cx="${i*57%350}" cy="${i*31%193}" r="${4+i%10}" fill="#fffb" opacity=".8"/>`)}
 <g transform="translate(180 97)">${wing}<g transform="scale(-1 1)">${wing}</g>
 <path d="M-25-76Q-2-68 0-22Q1-66 25-76" fill="none" stroke="#5a3654" stroke-width="5" stroke-linecap="round"/>
 <ellipse cy="18" rx="16" ry="46" fill="#634163"/><circle cy="-18" r="27" fill="#ffca6e" stroke="#713968" stroke-width="4"/>${face(0,-21,.91)}</g>
 <path d="M180 0V190" stroke="#fff" stroke-width="3" stroke-dasharray="7 6" opacity=".82"/>${sparkle(31,76,14)}${sparkle(312,131,10)}`
