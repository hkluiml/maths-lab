function truckP(x,y,s){
 return group(x,y,s,`<g stroke="#30324e" stroke-width="5.5" stroke-linejoin="round">
 <path d="M-208-10H151V42H-195Q-208 42-208 26Z" fill="#558cca"/>
 <rect x="-222" y="-14" width="339" height="25" rx="6" fill="#ffba39"/>
 ${repeat(11,i=>`<path d="M${-216+i*30}-11l17 19h12l-17-19Z" stroke="none" fill="#c87337"/>`)}
 <path d="M116 30V-114Q116-133 132-133H177Q194-133 196-119L215-56V28Q215 49 190 49H116Z" fill="#f75d4f"/>
 <path d="M134-112H177Q181-112 182-106L195-62H134Z" fill="#b6eeff"/>
 <path d="M143-79L164-102M160-76L175-91" stroke="white" stroke-width="6" stroke-linecap="round"/>
 <rect x="200" y="-37" width="17" height="23" rx="5" fill="#ffe268"/>
 <rect x="189" y="18" width="37" height="20" rx="6" fill="#e2e8f0"/>
 ${face(159,-26,1.16)}
 ${[-161,-88,153].map(v=>group(v,43,1,`<circle r="35" fill="#364362"/><circle r="19" fill="#f2f9ff"/><circle r="8" fill="#869dbb" stroke="none"/>`)).join('')}
 </g>`)
}
function brickP(x,y,n,z=1){
 const ten=n===10,edge=ten?'#185381':'#a23b45',fill=ten?'#4faef4':'#ff7072';
 return group(x,y,z,repeat(n,i=>group(0,-i*28,1,`<rect x="-14" y="-28" width="28" height="28" rx="3" fill="${fill}" stroke="${edge}" stroke-width="2.4"/>
 <path d="M-8-8v-14H7" fill="none" stroke="#fff" stroke-width="3" opacity=".62" stroke-linecap="round"/>`)))
}

