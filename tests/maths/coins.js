for(let v=0;v<=100;v++){
 assert(priceK(v)==='$'+(v/10).toFixed(2),'price');
 const a=amountK(v);
 const back=(Number(a.match(/(\d+) 元/)?.[1])||0)*10+(Number(a.match(/(\d+) 角/)?.[1])||0);
 assert(back===v&&a.length>0,'amount');
 const r=changeCoins(v,bills);
 assert(totalK(r)===v&&r.every(k=>bills.includes(k)),'valid mix');
 cases++
}
for(let unit of [1,10])for(let f of [2,5,10]){
 const target=f*unit;
 const allowed=[unit,2*unit,5*unit].filter(n=>n<target);
 assert(JSON.stringify(allowed)===JSON.stringify(exchangeSet(unit,target)),'exchange');
 newMarket(2,{unit,target});
 const ways=new Set();
 for(let i=0;i<=10;i++)for(let j=0;j<=5;j++)for(let k=0;k<=2;k++){
  if(i+2*j+5*k!==f)continue;
  const combo=[...Array(i).fill(unit),...Array(j).fill(2*unit),...Array(k).fill(5*unit)];
  if(combo.length>1)ways.add(combo.join(','))
 }
 assert(ways.size>0,'available');
 for(let k of bills)assert(fitsK(2,target,unit,k)===allowed.includes(k),'allowed');
 const n=ways.size;
 for(let i=0;i<n;i++){
  swapK();
  assert(totalK(coinsK)===target&&ways.delete(coinsK.join(',')),'preserves total and nonrepeat');
  cases++
 }
 assert(ways.size===0,'all decompositions offered')
}
for(let l=0;l<3;l++)for(let i=0;i<900;i++){
 const r=priceTask(l),t=r.target;
 assert(r.l===l&&Number.isInteger(t)&&t>=1&&t<=100,'limits');
 if(!l)assert(r.choices.length===3&&new Set(r.choices).size===3&&r.choices.includes(t)&&r.choices.every(v=>bills.includes(v)),'choices');
 if(l===2)assert([1,10].includes(r.unit)&&[2,5,10].includes(t/r.unit)&&bills.includes(t),'P1 conversion groups');
 const small=changeCoins(t,l===2?exchangeSet(r.unit,t):bills);
 assert(totalK(small)===t&&small.every(v=>fitsK(l,t,r.unit,v)),'always solvable');
 cases++
}
