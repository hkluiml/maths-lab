for(let i=0;i<6;i++){
 const u=10**(i+3);
 for(let v of [0,1,u/2-1,u/2,u/2+1,u-1,u,u+1,limitU-u/2-1,limitU-u/2,limitU-1,limitU,123456789]){
  const s=spanU(v,i);
  assert(s.lo>=0&&s.hi<=limitU&&v>=s.lo&&v<=s.hi&&s.hi-s.lo===u,'scale');
  assert(s.rounded===Math.round(v/u)*u,'tie + carry');
  assert((s.left+s.right)===u&&s.mid===s.lo+u/2,'distances');
  assert(s.next===Math.floor(v/10**(2+i))%10,'next place');cases++
 }
}
assert(spanU(123456789,1).rounded===123460000,'EDB example');
for(let l=0;l<4;l++)for(let j=0;j<1250;j++){
 const {i,a}=nextU(l),s=spanU(a,i);
 assert(a>=0&&a<=limitU&&Number.isInteger(a),'valid');
 assert(s.rounded===Math.round(a/s.unit)*s.unit,'nearest');
 assert(s.x>=150&&s.x<=1050&&Math.abs(s.left/s.unit-(s.x-150)/900)<1e-9,'distance proportional');
 assert([i===0,i===1||i===2,i>2&&i<6,Math.abs(a-s.mid)<=1][l],'level');
 assert(s.hi!==s.lo&&[s.lo,s.hi].includes(s.rounded),'unique');cases++
}

