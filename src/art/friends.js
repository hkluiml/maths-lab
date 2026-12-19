
function animalV(i,x=0,y=0,s=1,angle=0){
 const duo=b=>b+`<g transform="scale(-1 1)">${b}</g>`;
 const pair=duo(`<path d="M11-23Q7-76 26-71 51-68 30-13" fill="#fffdfa" stroke="#793953" stroke-width="4"/><path d="M21-27Q17-56 26-57Q34-54 26-26" stroke="#fc9ca9" stroke-width="5" fill="none"/>`);
 const cat=duo(`<path d="M12-20 34-45Q41-51 42-38L39-2" fill="#fbaa3a" stroke="#804931" stroke-width="4"/><path d="M22-22 36-37 34-13Z" fill="#f48578"/>`);
 const koala=duo(`<circle cx="35" cy="-15" r="22" fill="#afbde9" stroke="#37457e" stroke-width="4"/><circle cx="35" cy="-15" r="12" fill="#ecbada"/>`);
 const base=['#fffefa','#ffc152','#aebdee'][i],ink=['#793953','#804931','#37457e'][i];
 return group(x,y,s,`${[pair,cat,koala][i]}
 <path d="M-40 2Q-41-29 0-31Q41-29 40 2C47 41-47 41-40 2Z" fill="${base}" stroke="${ink}" stroke-width="4"/>
 ${i===1?`${duo('<path d="M-21-25l10 15 3-18" fill="#dc732a"/><path d="M-29 13l-21-6M-30 18l-19 6" stroke="#804931" stroke-width="3" stroke-linecap="round"/>')}<path d="M-4-29 0-14 5-29" fill="#dc732a"/>`:''}
 ${face(0,2,1.24,'#3b3047')}
 ${i===2?'<ellipse cy="3" rx="8" ry="11" fill="#37457e"/><ellipse cx="-3" rx="2" ry="3" fill="#fff"/>':'<path d="M-4 1H4L0 5Z" fill="#c15a52"/>'}`,angle)
}

