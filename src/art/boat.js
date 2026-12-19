function redBoat(){
 return `<g stroke-linejoin="round" stroke-linecap="round">
 <ellipse rx="166" ry="16" cy="123" fill="#009cae" opacity=".37"/>
 <g fill="none" stroke="#874131" stroke-width="38"><path d="M32 70Q156 92 135-18"/><path d="M32 70Q156 92 135-18" stroke="#ff8c3f" stroke-width="33"/><path d="M63 74Q155 87 135-18" stroke="#b74d34" stroke-width="33" stroke-dasharray="17 33"/></g>
 <path d="M-70 77C-70 4 70 12 70 77" fill="#dd5936" stroke="#753a36" stroke-width="4"/>
 <path d="M-65 62Q10 120 58 49L42 34-58 39Z" fill="#0a988b"/>
 <path d="m27 50 75 9-8-16 14-9-83-4Z" fill="#38bf9d" stroke="#137d76" stroke-width="4"/>
 ${panda(-2,-17,.98,{rot:-7})}
 <g transform="translate(-111 -4) rotate(-32)">
 <rect rx="7" x="-8" y="38" width="16" height="65" fill="#725044" stroke="#573734" stroke-width="5"/>
 <circle r="44" fill="#ffcc53" stroke="#663c40" stroke-width="5"/><circle r="34" fill="#94eeef" stroke="#a46632" stroke-width="4"/>
 <path d="M-24-8Q-18-24 2-24" fill="none" stroke="#fff" stroke-width="7"/>
 <path d="M3 32 32 3Q28 30 3 32" fill="#54ccdc"/></g>
 <ellipse cx="-78" cy="48" rx="21" ry="17" fill="#753b30" transform="rotate(-19 -78 48)"/>
 <path d="M-150 56H161L101 113Q95 122 72 122H-90Q-124 121-150 56Z" fill="#f76751" stroke="#923d3b" stroke-width="4"/>
 <path d="M-138 75H139L126 88H-132Z" fill="#ffba5a"/>
 <path d="M-150 56H161L138 76H-140Z" fill="#fff8d7"/><rect x="-157" y="51" rx="7" width="322" height="12" fill="#8a4b40"/>
 <path d="M-117 98Q-9 120 95 100L82 119H-89Z" fill="#de5046"/>
 ${repeat(3,i=>`<circle cx="${-64+61*i}" cy="88" r="13" fill="#fff3c4" stroke="#a94435" stroke-width="3"/><circle cx="${-64+61*i}" cy="88" r="8" fill="#33577a"/><path d="M${-66+61*i} 84l-2 3" stroke="white" stroke-width="3"/>`)}
 <ellipse cx="43" cy="54" rx="22" ry="16" fill="#7c3e37" stroke="#603237" stroke-width="3"/>
 <path d="M34 61v5m9-4v5m9-7v5" stroke="#e18958" stroke-width="3"/>
 <path fill="#eaffff" d="M-168 105Q-144 107-139 122Q-127 100-110 117Q-85 140-52 126Q-24 115-4 124Q42 140 64 122Q84 108 108 119Q134 94 146 113L185 121Q145 123 137 130Q108 141 85 132Q60 127 46 137H-92Z"/>
 </g>`;
}
