function boatF(x=0,y=0,s=1){
 return group(x,y,s,`<g stroke="#175467" stroke-width="5" stroke-linejoin="round">
 <path d="M289 129V33h113v96" fill="#ffbd4d"/>
 <path d="M289 73V33h113V73Z" fill="#ed7254"/>
 <path d="M195 110V60Q195 51 206 51H280V110" fill="#fff5d9"/>
 <path d="M184 46H280" stroke-width="11" stroke-linecap="round"/>
 <path d="M213 66h18v23h-18zm34 0h18v23h-18z" fill="#3d8091" stroke-width="3"/>
 <path d="M80 99V15" stroke-width="6" stroke-linecap="round"/>
 <path d="M80 22q35-16 71-3l-8 20 8 19q-34-10-71 4Z" stroke="#b23743" stroke-width="4" fill="#ff7070"/>
 <circle cx="113" cy="39" r="9" stroke="none" fill="white"/>
 <path d="M490 97V46H605L643 101" fill="#fff4d6"/>
 <path d="M477 39H609" stroke-width="13" stroke-linecap="round"/>
 <path d="M506 58h25v24h-25zm40 0h48l14 24h-62z" fill="#62bdcc"/>
 <rect x="15" y="100" width="650" height="208" rx="19" fill="#fffbe5"/>
 <rect x="5" y="97" width="668" height="15" rx="7" fill="#1b917b"/>
 <rect x="6" y="199" width="668" height="12" rx="6" fill="#37ae94"/>
 ${repeat(18,i=>`<rect x="${32+(i%9)*69}" y="${119+97*Math.floor(i/9)}" width="61" height="72" rx="12" fill="#9edce1" stroke-width="4"/>
 <path d="M${40+(i%9)*69} ${141+97*Math.floor(i/9)}v-7q0-7 7-7h25" stroke-width="6" stroke="#c1f5f4" fill="none" stroke-linecap="round"/>`)}
 <path d="M0 297H724Q691 377 591 378H80Q25 376 0 297Z" fill="#117660"/>
 <path d="M34 353H678Q652 380 592 380H86Q50 379 34 353Z" fill="#f0564d"/>
 <rect x="-7" y="293" width="740" height="12" rx="6" fill="#ffe675"/>
 ${repeat(5,i=>`<circle cx="${153+i*96}" cy="329" r="11" fill="#f6fff2" stroke-width="4"/>`)}
 </g>${[76,612].map(x=>`<g transform="translate(${x} 323)"><circle r="22" fill="none" stroke="#fff7e6" stroke-width="14"/>
 <circle r="22" fill="none" stroke="#ff694a" stroke-width="15" stroke-dasharray="17.28 17.28"/></g>`).join('')}`)
}
function harbourF(){
 return `<rect width="1110" height="450" fill="url(#seaSkyF)"/>
 <defs>${grad('seaSkyF','#82d9fa','#fff8dd')}</defs>
 <circle cx="1014" cy="85" r="48" fill="#ffdf7e"/>${face(1016,84,1.38)}
 ${cloud(427,64,1.37)}${cloud(818,52,1.06)}${cloud(163,39,1.34)}
 <path d="M0 250Q65 179 176 160T327 211Q516 76 715 213Q970 73 1115 210V330H0Z" fill="#91cfcb"/>
 ${repeat(21,i=>`<rect x="${i*57-10}" y="${163+i*73%119}" width="51" height="176" rx="6" fill="${['#6cb6cb','#8fcbd1','#76b5c6'][i%3]}"/>`)}
 <rect y="311" width="1110" height="146" fill="#39b9d4"/>
 ${repeat(22,i=>`<path d="M${(i*163)%1110} ${329+i*31%115}q19 9 39 0t39 0" fill="none" stroke="#b0f6fc" stroke-width="6" stroke-linecap="round"/>`)}
 <g stroke="#754532" stroke-width="5" fill="#a96d44">
 <rect x="26" y="336" width="36" height="83" rx="8"/><rect x="252" y="336" width="36" height="83" rx="8"/>
 <rect x="-21" y="47" width="345" height="295" rx="28" fill="#fff0c1"/>
 <rect x="-18" y="330" width="359" height="40" rx="13" fill="#e7a557"/>
 <path d="M316 310l75-5v17l-75 6z" fill="#d69458"/></g>
 ${repeat(4,i=>`<rect x="5" y="${57+67*i}" width="310" height="61" rx="27" fill="#ffda93"/>`)}
 ${repeat(8,i=>`<rect x="${i*43-11}" y="9" width="43" height="44" rx="11" fill="${i%2?'#fff9dc':'#ff7b5f'}"/>`)}
 ${boatF(364,15,1)}
 <path d="M348 400q40-21 78 0t73 0M837 399q39-18 76 0t76 0M575 420q64-13 141 0" fill="none" stroke="#deffff" stroke-width="8" stroke-linecap="round"/>`
}
