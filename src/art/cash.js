// Deliberately simplified classroom counters. The numbers and edge shapes are compared in class.
function coinPic(v,x=0,y=0,r=50){
 const brass=v<10,mix=v===100,edge=v===2||v===20;
 const c=brass?'#fcd568':'#e4edf4',light=brass?'#fff6b0':'#fff',ink=brass?'#734314':'#374d65',border=brass?'#a66922':'#667d93';
 const shape=k=>edge?`<path d="${repeat(144,i=>{const a=i*Math.PI/72,R=k*(.967+.033*Math.cos(a*12));return (i?'L':'M')+(Math.sin(a)*R).toFixed(2)+' '+(Math.cos(a)*R).toFixed(2)})}Z"/>`:`<circle r="${k}"/>`;
 const words={1:'壹 毫',2:'貳 毫',5:'伍 毫',10:'壹 圓',20:'貳 圓',50:'伍 圓',100:''};
 const type=brass?'CENTS':v===10?'DOLLAR':'DOLLARS';
 return group(x,y,r/60,`<g transform="translate(0 4)" stroke-width="3" stroke="${border}" fill="${border}">${shape(58)}</g>
 <g stroke-width="3" stroke="${border}" fill="${c}">${shape(58)}</g>
 <path d="M-45-24Q-30-52 2-51" stroke="${light}" stroke-width="6" stroke-linecap="round" fill="none"/>
 <circle r="48" stroke="${mix?'#b18236':border}" stroke-width="1.7" fill="${mix?'#ffcf5b':'none'}" ${edge||!brass?'stroke-dasharray="2.9 2.4"':''}/>
 <g text-anchor="middle">
 <text font-size="18" y="-23" style="fill:${ink}">${words[v]}</text>
 <text font-size="${mix?56:46}" y="${mix?16:18}" style="fill:${mix?'#7b4617':ink}">${brass?v*10:v/10}</text>
 <text font-size="${mix?11:10}" y="35" style="fill:${mix?'#7b4617':ink};letter-spacing:.65px">${type}</text>
 </g>`)
}
function clerkCoin(x=0,y=0,z=1){
 const ear=k=>`<circle cx="${k*36}" cy="-24" r="17" fill="#c37a36" stroke="#733a23" stroke-width="3"/><circle cx="${k*36}" cy="-24" r="9" fill="#feb385"/>`;
 return group(x,y,z,`${ear(-1)}${ear(1)}
 <path d="M-45 8Q-46-39-1-39Q44-39 46 6Q49 41 0 39Q-49 40-45 8Z" stroke="#753b22" stroke-width="3" fill="#de8e48"/>
 <ellipse cy="16" rx="23" ry="17" fill="#fff3ce"/>
 ${face(0,3,1.36,'#5e301d')}<ellipse cy="8" rx="6" ry="4.7" fill="#603222"/>
 <path d="M-40-21Q-33-51 0-48Q31-47 38-23L-6-26Z" fill="#278e83" stroke="#135956" stroke-width="3"/>
 <rect x="-42" y="-28" width="82" height="12" rx="6" stroke="#135956" stroke-width="3" fill="#6fdec1"/>
 <path d="M-30-6q-9 8 0 16" stroke="#edc48c" stroke-width="4" fill="none" stroke-linecap="round"/>`)
}
function snackCoin(x,y,z=1){
 return group(x,y,z,`<ellipse cy="18" rx="72" ry="25" fill="#d7a86f" opacity=".26"/>
 <path d="M-64 2-57 24Q-7 48 56 27L64 2Z" fill="#e5992b" stroke="#a55b1e" stroke-width="3"/>
 <ellipse rx="64" ry="26" fill="#ffdb75" stroke="#ae6322" stroke-width="3"/>
 <ellipse rx="48" ry="18" fill="#fdaf16" stroke="#d4871a" stroke-width="2"/>
 <path d="M-40 1Q-31-12-5-12" stroke="#ffe699" stroke-width="6" fill="none" stroke-linecap="round"/>
 ${repeat(9,i=>`<path d="M${-52+i*13} ${15+10*Math.sin(i*Math.PI/8)}l3 11" stroke="#b06421" stroke-width="3" stroke-linecap="round"/>`)}`,-6)
}
