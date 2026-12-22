const kiteInkJ=[['#fc7959','#ffb36a','#a83e38'],['#ffbe28','#ffe579','#9e5619'],['#9564db','#ceabff','#613997'],['#00ada0','#6edac2','#116459'],['#ef5685','#ff92b5','#a73469']];
function kiteJ(x,y,s,i,text,focus=false,hide=false){
 const [main,light,edge]=kiteInkJ[i];
 const n=String(text),show=hide&&text<100;
 const unit=show?'?':n.slice(-1);
 const value=n.length===2?`<text x="-25" y="26" text-anchor="middle" font-size="77" style="fill:#215986">${n[0]}</text><text x="25" y="26" text-anchor="middle" font-size="77" style="fill:#ae3451">${unit}</text>`:
 `<text text-anchor="middle" y="${n.length===3?22:27}" font-size="${n.length===3?64:80}" style="fill:${n.length===3?'#214669':'#ae3451'}">${show?'?':n}</text>`;
 return group(x,y,s,`<g stroke-linejoin="round" stroke-linecap="round">
 <path d="M0 125Q28 149-9 170T7 215" fill="none" stroke="${edge}" stroke-width="5"/>
 ${[0,1].map(j=>group(j?-8:10,141+j*42,.83,`<path d="M-25-14L0-3 25-14V14L0 2-25 14Z" fill="${light}" stroke="${edge}" stroke-width="4"/><circle r="7" fill="${main}" stroke="${edge}" stroke-width="3"/>`,j?32:-14)).join('')}
 <path d="M0-98Q51-87 102-22Q82 47 0 123Q-82 47-102-22Q-51-87 0-98Z" fill="${main}" stroke="${edge}" stroke-width="6"/>
 <path d="M-99-22Q-54-82 0-96V110Q-71 45-99-22Z" fill="${light}"/>
 <path d="M-99-22Q-5-43 99-22M0-95V119" stroke="${edge}" stroke-width="4" opacity=".65" fill="none"/>
 <path d="M-66-47Q-46-69-28-74" stroke="white" opacity=".75" stroke-width="8" fill="none"/>
 <rect x="-72" y="-48" width="144" height="96" rx="31" fill="#fffef3" stroke="${focus?'#162e5d':edge}" stroke-width="${focus?8:4}"/>
 ${value}${face(0,70,.95,'#4f3045')}</g>`)
}

