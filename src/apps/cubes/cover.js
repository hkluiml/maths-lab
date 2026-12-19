const tile=(x,y,z)=>{
 const cs=[['#9ef1df','#22b5a7','#168485','#135e67'],['#ffe6a6','#ffb337','#ef8c24','#ad5c28'],['#ffb5a7','#f77768','#c84656','#993646']][z];
 return group(151+32*(x-y),75+16*(x+y)-35*z,1,`<g stroke="${cs[3]}" stroke-width="2.6" stroke-linejoin="round"><path d="M0-16 32 0 0 16-32 0Z" fill="${cs[0]}"/><path d="M-32 0 0 16V51L-32 35Z" fill="${cs[1]}"/><path d="M32 0 0 16V51L32 35Z" fill="${cs[2]}"/></g>`)
};
return `<rect width="360" height="190" fill="#ffe7a7"/>
<circle cx="171" cy="93" r="129" fill="#fff2c6"/>
<ellipse cx="177" cy="154" rx="120" ry="25" fill="#b36a2938"/>
<g transform="translate(20 25) scale(.88)">${repeat(3,k=>repeat(4-k,i=>repeat(2,j=>tile(i,j,k))))}</g>
${sparkle(54,96,14)}${sparkle(272,56,21)}${sparkle(317,99,10)}`
