function handV(k,x,y,w){
 const d=[
 'M0 0Q1-8 9-6L25 0 22-25Q22-35 29-32Q32-31 36-12L39-15 44-42Q46-49 52-47Q57-46 54-20L57-20 66-41Q70-48 75-43Q78-41 69-14L89-5Q97-11 100 0Q100 4 91 10L76 18Q64 35 59 37V48H30V35L6 9Q0 5 0 0Z',
 'M0 0V-51Q4-66 19-59L21-47V-78Q33-92 44-77V-85Q55-100 68-84V-72Q82-83 88-64V-41Q100-40 100-28V0Q98 31 83 44V57H24V40Q5 31 0 0Z',
 'M0 0V-151C0-222 100-222 100-151V0L98 42H2Z'
 ][k];
 return group(x,y,w/100,`<path d="${d}" fill="#ffbe91" stroke="#a55139" stroke-width="${k===2?5:2.3}" stroke-linejoin="round"/>
 ${[`<path d="M31 12q11-8 20-3M38 19q8-1 12 4" fill="none" stroke="#d67d59" stroke-width="2"/>`,
 `<path d="M21-47V-8M44-77V-18M68-72V-18M88-41V-8M31 7Q50 1 64 12" stroke="#c87153" fill="none" stroke-width="3.4"/>`,
 `<rect x="20" y="-180" width="60" height="65" rx="22" fill="#ffe6d0" stroke="#cc7455" stroke-width="4"/><path d="M18-55Q50-48 82-55M17-39Q50-30 81-39" fill="none" stroke="#d7896d" stroke-width="4"/>`][k]}
 <path d="M-6 0H106" fill="none" stroke="#804064" stroke-width="${k===2?4:2}" stroke-dasharray="6 5"/>`)
}
function spoolV(x,y,z=1){
 return group(x,y,z,`<rect x="-32" y="-32" width="64" height="64" rx="8" fill="#f55177" stroke="#992d55" stroke-width="4"/>
 ${repeat(6,i=>`<path d="M-31 ${-23+i*9}l62 -4" stroke="#ffa9b7" stroke-width="3"/>`)}
 ${[-36,30].map(t=>`<rect x="-40" y="${t}" width="80" height="11" rx="5.5" fill="#fbb557" stroke="#9b4f2b" stroke-width="3"/>`).join('')}
 ${face(0,0,1)}`)
}
