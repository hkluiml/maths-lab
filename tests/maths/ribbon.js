for(let c=1;c<=8;c++)for(let a=1;a<=2*c;a++)for(let d=1;d<=8;d++)for(let b=1;b<=d;b++){
 const r=ratioR(a,c,b,d);
 const {span,p}=cutsR(r);
 assert(span%r.grid===0&&r.need*r.unit<=span&&span*p<=960.0001,'fits');
 assert(r.total*d*c===a*r.grid*d&&r.unit*d===b*r.grid,'subunits');
 assert(r.full===Math.floor(a*d/(b*c))&&r.need===Math.ceil(a*d/(b*c)),'full segments');
 assert(r.answer.n*b*c===a*d*r.answer.d,'exact answer');
 assert(r.left>=0&&r.left<r.unit&&r.rest.n*c*d===(a*d-r.full*b*c)*r.rest.d,'metres left');
 assert(r.last.n*c*b===(a*d-r.full*c*b)*r.last.d,'fraction of the missing piece');
 for(const x of [r.last,r.rest,r.answer])for(let j=2;j<=x.d;j++)assert(x.n%j||x.d%j,'simplified');
 cases++
}
for(let l=0;l<3;l++)for(let i=0;i<425;i++){
 const r=ribbonTask(l),choices=ribbonOptions(r,l);
 assert(l===0?r.left===0:r.left>0,'level');
 assert(choices.length===3&&new Set(choices.map(v=>v.n/v.d)).size===3,'three different possibilities');
 assert(choices.filter(z=>[z.n===r.full*z.d,z.n*r.unit===r.left*z.d,z.n*r.unit===r.total*z.d][l]).length===1,'unique');
 cases++
}
const example=ratioR(2,3,1,4);
assert(example.rest.n===1&&example.rest.d===6&&example.last.n===2&&example.last.d===3,'two meanings')
