function gcd(x,y){while(y){let t=x%y;x=y;y=t}return x}
for(let a=2;a<=24;a++)for(let b=2;b<=24;b++){
 let h=gcd(a,b),d=commonStops(a,b,true),l=commonStops(a,b,false);
 assert(d.at(-1)===h&&d[0]===1&&d.every(v=>h%v===0),'HCF');
 assert(d.join()===Array.from({length:h},(_,i)=>i+1).filter(i=>h%i===0).join(),'all common factors');
 if(a<=7&&b<=7)assert(l.length&&l[0]===a*b/h&&l.every((v,i)=>v===(i+1)*a*b/h),'LCM');
 cases++
}
for(let l=0;l<=2;l++)for(let k=0;k<400;k++){
 const p=newRoute(l),s=targetStops(p.a,p.b,l);
 assert(p.a!==p.b&&s.length>0&&s.every(x=>x>0&&x<=(l?24:42)),'within board');
 if(l===2)assert(s.length>=2,'multiple factors');
 if(l===0)assert(s[0]===p.a*p.b/gcd(p.a,p.b),'least positive');
 if(l===1)assert(s[0]===gcd(p.a,p.b),'largest divisor');
 cases++
}
