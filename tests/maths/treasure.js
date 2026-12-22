for(let a=-180;a<180;a++)for(let x of [-50,286,1150])for(let y of [-90,246,590]){
 const r=limitU(x,y,a);
 const inside=(p,k=0)=>p.x+r.x>=k&&p.x+r.x<=1080-k&&p.y+r.y>=k&&p.y+r.y<=560-k;
 assert([[-18,0],[498,0],[-18,75],[498,75]].every(c=>inside(turnU(...c,a))),'ruler inside');
 assert(inside(turnU(knobU.x,knobU.y,a),35),'knob reachable');
 cases++
}
for(let n=2;n<=8;n++)for(let which=0;which<2;which++)for(let a=which?14:-22;a<=(which?24:-13);a++){
 const o={a,n},p=goalU(o),q=aimU(which,p),len=Math.hypot(p.x-originU.x,p.y-originU.y);
 assert(Math.abs(len-60*n)<.0001,'straight distance');
 assert(q.n===n&&q.a===a,'change');
 const snap=snapU({x:originU.x+9,y:originU.y-8,a:a+3},[o]);
 assert(matchU(snap,[o])===0,'at goal');
 const tick=turnU(n*60,0,snap.a);assert(Math.abs(snap.x+tick.x-p.x)<.1&&Math.abs(snap.y+tick.y-p.y)<.1,'tick alignment');
 assert(p.y>=61&&p.y<=500,'point labels');cases++
}
for(let l=0;l<3;l++)for(let i=0;i<400;i++){
 ui.newRound(l,true);ui.reset();
 const [b,c]=targetsU.map(o=>o.n),x=taskU.x;
 assert(x===(l===0?b:l===1?c:b===c?2:b>c?0:1),'solution');
 assert(taskU.options.includes(x)&&new Set(taskU.options).size===3,'one correct option');
 assert(ui.solution().includes('cm'),'unit');cases++
}
for(let a=-22;a<=-13;a++)for(let k=14;k<=24;k++)for(let n=2;n<=8;n++){
 const r={...originU,a},c={n,a:k},p=goalU(c);
 const below=hidePinU(r,c);
 const v=turnU(p.x+14-r.x,p.y+(below?60:-38)-r.y,-a);
 assert(v.y>75+23||v.x>498+23,'C label outside ruler');
 assert(!below||p.y+60+24<560,'C inside chart');
 cases++
}

