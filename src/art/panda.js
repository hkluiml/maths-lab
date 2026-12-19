// Original red panda. All coordinates are centred on the face.
function panda(x=0,y=0,z=1,{wink=false,hat=true,rot=0}={}){
 const ear=`<path fill="#fff5db" d="M-78-16C-93-36-96-70-87-83Q-75-97-36-62L-32-39Z"/><path fill="#673442" stroke="none" d="M-77-30Q-87-66-79-72Q-64-73-49-54Z"/><path fill="#f28579" stroke="none" d="M-75-37-75-60-56-44Z"/>`;
 const side=`<path fill="#fffbeb" d="M-4 58Q-59 80-83 36L-76 35Q-90 24-83 20Q-81-3-61 1C-43 7-45 32-14 28L0 40Z"/>
 <path fill="#8e3f39" d="M-58 10C-52-22-20-23-16 10Q-23 26-47 34Q-55 19-58 10"/>
 <ellipse fill="#fff7d3" cx="-38" cy="-22" rx="13" ry="8" transform="rotate(-24 -38 -22)"/>
 <ellipse fill="#ff9692" cx="-58" cy="24" rx="12" ry="7"/>`;
 const eye=`<ellipse cx="-33" cy="4" rx="9.5" ry="12" fill="#392633"/><circle cx="-30.5" cy="0" r="3.5" fill="white"/>`;
 const mirror=content=>`<g transform="scale(-1 1)">${content}</g>`;
 return group(x,y,z,`<g stroke="#753a36" stroke-linejoin="round" stroke-width="4">
 ${ear}${mirror(ear)}
 <path fill="#ed743c" d="M0-64C-55-64-83-38-84 3Q-95 17-83 21L-88 29-79 31Q-71 72 0 71Q71 72 79 31L88 29 83 21Q95 17 84 3C83-38 55-64 0-64Z"/>
 <g stroke="none">
 <path fill="#fa9144" d="M-72-4Q-64-60 0-60T72-4C59 42-59 42-72-4"/>
 <path fill="#ffc055" d="M-18-51h36L0-24Z"/>
 ${side}${mirror(side)}${eye}${wink?'<path d="M23 7q10-12 21 0" fill="none" stroke="#392633" stroke-width="6" stroke-linecap="round"/>':mirror(eye)}
 <path fill="#fffbea" d="M-28 34C-36-1 36-1 28 34L7 61H-6Z"/>
 <path fill="#392633" d="M-9 14C-9 9 9 9 9 14Q9 18 0 22Q-9 18-9 14"/>
 <path fill="#45222a" d="M-13 30Q0 36 13 30C11 53-11 53-13 30"/><path fill="#f88684" d="M-8 41Q0 35 8 41Q0 51-8 41"/>
 <path d="M-15 29Q-6 36 0 27Q6 36 15 29M0 22V27" stroke="#45222a" stroke-width="3" fill="none" stroke-linecap="round"/>
 </g>
 ${hat?`<g transform="rotate(-9 0 -50)"><path fill="#2d9f89" d="M-60-48C-56-119 50-111 55-47Z"/>
 <path fill="#62c990" stroke="none" d="M-55-56Q-48-93 3-96Q-28-83-23-59Z"/>
 <path fill="#ffbd3d" d="M-57-65Q3-69 53-60L55-46H-57Z"/>
 <path fill="#51c2a6" d="M-77-45Q-66-62 2-57Q69-56 73-40Q76-33 57-34Q-1-43-64-35Q-87-34-77-45Z"/>
 <circle cx="-9" cy="-59" r="15" fill="#ffdf67" stroke="#a6632a"/><path fill="#ef7436" stroke="none" d="m-9-70 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/></g>`:''}
 </g>`,rot)
}
function palm(x,y,z=1,r=0){
 const branch=`<path d="M0-89C30-119 70-108 77-70L60-82 59-74 46-85 44-79Q22-91 0-83Z" fill="#189c84"/>
 <path d="M0-89Q40-109 70-81Q51-124 0-89" fill="#58cf93"/>
 <path d="M0-89Q64-86 47-42L36-60 35-52 29-65 24-60Q14-81 0-81Z" fill="#22ad81"/>`;
 return group(x,y,z,`<path d="M-11 1Q15-45-5-92L6-95Q25-38 13 1Z" fill="#b57143"/>
 <path d="M-5-4Q13-42 2-82" fill="none" stroke="#edac59" stroke-width="7" stroke-dasharray="12 4 16 5"/>
 ${branch}<g transform="translate(1) scale(-.89 1) rotate(10 0 -86)">${branch}</g>
 <path d="M3-87Q-17-137 38-141L25-129 33-130 20-120 27-121Q10-110 3-87" fill="#46c37a"/>
 <circle cx="1" cy="-85" r="9" fill="#ed963c"/><circle cx="14" cy="-82" r="8" fill="#f9bb45"/>`,r);
}
