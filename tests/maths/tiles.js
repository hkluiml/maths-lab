for(let a=10;a<=99;a++)for(let b=1;b<=99;b++){
 const p=placeT(a,b);
 assert(p.ox>70&&p.oy>70&&p.ox+a*p.dx<640&&p.oy+b*p.dy<432,'array fits');
 const chunks=partsT(a,b,floor10(a),floor10(b));
 assert(chunks.reduce((v,r)=>v+r.t,0)===a*b,'area');
 assert(chunks.filter(c=>c.k<2).reduce((v,r)=>v+r.t,0)===10*Math.floor(b/10)*a,'tens');
 assert(chunks.filter(c=>c.k>=2).reduce((v,r)=>v+r.t,0)===b%10*a,'units');
 const x=rand(0,a),y=rand(0,b),free=partsT(a,b,x,y);
 assert(free.reduce((v,r)=>v+r.t,0)===a*b,'any partition');
 for(const c of free)assert(c.w>0&&c.h>0&&c.x+c.w<=a&&c.y+c.h<=b&&c.t===c.w*c.h,'valid parts');
 cases++
}
for(let i=0;i<300;i++)for(let l=0;l<3;l++){
 const {a,b,answer}=timesQ(l);
 assert(l===0?b<10:b>=10,'level');
 assert(answer===(l===1?b-b%10:b)*a&&answer>0&&answer<10000,'exact value');
 cases++
}
