const paperColorsM=[['#ffcb49','#b0650a'],['#ff766d','#a9384b'],['#57d9c0','#117a76'],['#aa93ff','#5743ad'],['#78c3ff','#3267ac'],['#fa93cf','#ab457a']];
function scissorsM(x,y,z=1,angle=0){
 return group(x,y,z,`<path d="M-7 7 20-22Q25-10 1 6L-5 11M7 7-20-22Q-25-10-1 6L5 11" fill="#c7e1ee" stroke="#404868" stroke-width="2.6" stroke-linejoin="round"/>
 <circle r="3" fill="#404868"/><g stroke-width="6" stroke="#c42e54" fill="none"><circle cx="-10" cy="13" r="7"/><circle cx="10" cy="13" r="7"/></g>`,angle)
}
function artM(points,hue,circle=false,edge=3){
 const [fill,stroke]=paperColorsM[hue];
 const shape=(opts)=>circle?`<circle cx="${points[0][0]}" cy="${points[0][1]}" r="${points[1][0]}" ${opts}/>`:`<polygon points="${points.join(' ')}" ${opts}/>`;
 return shape(`fill="${fill}" stroke="${stroke}" stroke-width="${edge}" stroke-linejoin="round"`)+shape(`fill="none" stroke="white" stroke-opacity=".46" stroke-width="${edge*.61}" stroke-linejoin="round" stroke-dasharray="${edge*2} ${edge*2}"`)
}
