const engine=(x,y,primary,edge)=>group(x,y,1,`<rect x="-58" y="-38" width="53" height="67" rx="6" fill="${primary}" stroke="${edge}" stroke-width="4"/>
<path d="M30-21V-48H49V-16" fill="#ffcd62" stroke="${edge}" stroke-width="4"/>
<rect x="-11" y="-17" width="69" height="42" rx="12" fill="${primary}" stroke="${edge}" stroke-width="4"/>
<rect x="-47" y="-26" width="30" height="27" rx="6" fill="#fffdd7"/>
<rect x="-66" y="-45" width="66" height="11" rx="5" fill="#ffda67" stroke="${edge}" stroke-width="3"/>
<rect x="-64" y="19" width="130" height="12" rx="6" fill="#ffc052" stroke="${edge}" stroke-width="3"/>
${face(24,-1,.87)}${repeat(3,i=>`<circle cx="${-43+i*43}" cy="32" r="14" fill="#284260"/><circle cx="${-43+i*43}" cy="32" r="7" fill="#f2f9fd"/>`)}`);
return `<rect width="360" height="190" fill="#b6edfb"/>${cloud(118,48,1.3,'#ffffffee')}${cloud(250,52,.9,'#fff9')}
<path d="M0 110Q70 40 178 115Q290 55 360 103V191H0Z" fill="#99d982"/>
<rect y="148" width="360" height="43" fill="#eab778"/>
<path d="M0 151H360" stroke="#946644" stroke-width="18" stroke-dasharray="22 14"/>
<path d="M0 145H360" stroke="#40536e" stroke-width="8"/>
${engine(96,98,'#f87951','#a9452a')}${engine(264,98,'#4a97d8','#194c7b')}
<g transform="translate(180 45)"><circle r="29" fill="#ffeb7a" stroke="#ae7c29" stroke-width="4"/><text text-anchor="middle" font-size="29" y="10">12</text></g>`
