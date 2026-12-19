
for(let s=0;s<360;s+=15)for(let a=1;a<360;a++){
 const pos=pxA(277,s+a),delta=rayA(pos[0],pos[1],s);
 assert(a===delta,'red ray round trip');
 const b=bandA(a);
 assert(b.read===Math.min(a,360-a)&&b.pos-b.start<=30&&b.pos>=b.start,'magnified scale');
 assert(norm((s+a)-rulerTarget(s,a))===b.pos,'zero alignment');
 assert(nameA(a)===(a>180?'反角':a===180?'平角':a>90?'鈍角':a===90?'直角':'銳角'),'classification');
 cases++
}
for(let l=0;l<4;l++)for(let j=0;j<260;j++){
 const {b,answer}=makeA(l);
 assert(answer>0&&answer<360&&answer%5===0&&b>=0&&b<360,'scope');
 assert((l===2)===(answer>180),'reflex');cases++
}
