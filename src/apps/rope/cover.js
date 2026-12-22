return `<rect width="360" height="190" fill="#c3f3fa"/>${cloud(62,39,.74)}${cloud(303,35,.83)}
 <path d="M0 132Q85 71 177 140Q268 92 360 126V190H0Z" fill="#9bd873"/>
 ${squirrelZ(56,101,.58)}${squirrelZ(304,101,.58,-1)}
 <path d="M99 122C123 18 239 18 261 122" stroke="#b43e48" stroke-width="17" fill="none" stroke-linecap="round"/>
 <path d="M99 122C123 18 239 18 261 122" stroke="#fff179" stroke-width="7" stroke-dasharray="11 7" fill="none"/>
 <rect x="86" y="137" width="188" height="36" rx="7" fill="#ffea9f" stroke="#955126" stroke-width="3"/>
 ${repeat(17,i=>`<path d="M${100+i*10} 138v${i%4?11:21}" stroke="#68412f" stroke-width="3"/>`)}`
