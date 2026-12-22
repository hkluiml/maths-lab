function purseFaceW(x,y,z=1,dog=false){
 const c=dog?'#a86143':'#e58444',e=dog?'#673529':'#833625',p=dog?'#ffdf9f':'#ffbe68';
 return group(x,y,z,`<g stroke="${e}" stroke-width="4" stroke-linejoin="round">
 ${dog?'<path d="M-18-28Q-42-46-50-3Q-58 27-22 11M18-28Q42-46 50-3Q58 27 22 11" fill="#b8714a"/>':
 '<path d="M-37 6L-39-42Q-38-49-10-26L16-25Q37-44 40-42L39 3" fill="#ffad63"/>'}
 <path d="M-37-1Q-33-32 0-30Q35-31 37 1Q42 34 0 33Q-41 34-37-1Z" fill="${p}"/>
 </g>
 ${dog?`<ellipse cy="14" rx="21" ry="15" fill="#fff1d4"/><ellipse cy="8" rx="6" ry="4" fill="${e}"/>`:
 `<path d="M-9-26l1 6M0-27v9M10-26l-1 6M-49 5L-32 7M-47 19l15-4M48 6L32 7M47 19l-15-4" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`}
 ${face(0,4,1.09,'#57312e')}`)
}
function walletW(dog){
 const pocket=dog?'#f6ab74':'#62c9b0',edge=dog?'#ae5431':'#237366',top=dog?'#ffe2ae':'#caffe9';
 return `<path d="M58 35Q58 20 79 20H449Q486 20 485 60L510 136V297Q510 337 467 337H60Q12 337 12 300V134Z" fill="${edge}"/>
 <rect x="25" y="14" width="470" height="265" rx="38" fill="${pocket}" stroke="${edge}" stroke-width="7"/>
 <path d="M17 109Q17 76 49 76H472Q504 76 504 109V294Q504 324 470 324H49Q17 324 17 289Z" fill="${top}" stroke="${edge}" stroke-width="7"/>
 <rect x="29" y="89" width="463" height="223" rx="19" fill="none" stroke="${edge}" stroke-width="2.5" stroke-dasharray="9 7" opacity=".66"/>
 <rect x="59" y="30" rx="9" width="411" height="11" fill="${edge}"/>
 <path d="M74 35H442" stroke="#ffecb1" stroke-width="8" stroke-dasharray="5 5"/>
 <path d="M410 28Q418 20 425 30L448 53Q449 64 436 62L412 46Z" stroke="#9c5e20" stroke-width="3" fill="#ffce62"/>
 ${purseFaceW(85,46,.98,dog)}`
}
