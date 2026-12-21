function pencilU(x,y,s,hue=0,r=0){
 const [a,b,c]=[['#ff8d7f','#e64a59','#993253'],['#83def0','#259dca','#155c89'],['#ffda68','#fa9631','#a45a1b']][hue];
 return group(x,y,s,`<g stroke="${c}" stroke-width="2" stroke-linejoin="round">
 <path d="M-13-35L0-62 13-35V46H-13Z" fill="#ffdfb7"/>
 <path d="M-6-51L0-62 6-51Z" fill="${c}"/>
 <path d="M-13-34L-6-40 0-34 6-40 13-34V42H-13Z" fill="${b}"/>
 <path d="M-10-34L-6-38-2-34V40H-10Z" stroke="none" fill="${a}"/>
 <rect x="-13" y="35" width="26" height="19" rx="4" fill="${a}"/>
 <path d="M-13 35H13V43H-13Z" fill="#fff2cc"/></g>`,r)
}
function mascotU(x,y,s){
 return group(x,y,s,`<ellipse cy="66" rx="59" ry="12" fill="#875741" opacity=".18"/>
 <path d="M-54-6L-45-74L-34-6M-11-6L2-83L6-6M16-6L52-64L32 0" fill="none" stroke="#665065" stroke-width="7" stroke-linecap="round"/>
 ${pencilU(-26,-31,.76,2,-16)}${pencilU(25,-36,.9,1,14)}
 <path d="M-54-12H54L44 51Q0 80-44 51Z" fill="#ed7487" stroke="#8c3154" stroke-width="5"/>
 <rect x="-59" y="-18" width="118" height="19" rx="8" fill="#ffb6ba" stroke="#8c3154" stroke-width="5"/>
 ${face(0,25,1.55)}`,-8)
}
