for(let l=0;l<3;l++)for(let k=0;k<600;k++){
 const {nums,down}=problemJ(l);
 assert(nums.length===l+3&&new Set(nums).size===nums.length,'unique');
 assert(nums.every(n=>n>=1&&n<=(l===0?20:100)),'1-20 or 1-100');
 if(l===1)assert(nums.every(n=>Math.floor(n/10)===Math.floor(nums[0]/10)),'same tens');
 assert(troubleJ(nums,down)>=0,'starts unsorted');
 const sorted=nums.slice().sort((a,b)=>compareJ(a,b,down));
 assert(troubleJ(sorted,down)===-1,'sorted');
 assert(sorted.every((n,i)=>i===0||tieJ(sorted[i-1],down)<tieJ(n,down)),'links match order');
 for(let i=0;i<nums.length;i++){
  assert(posJ(i,nums.length)>110&&posJ(i,nums.length)<1090,'wing limits');
  const j=rand(0,nums.length-1);
  for(let tap of [true,false]){
   const next=arrangeJ(nums,i,j,tap);
   assert(next[j]===nums[i]&&arrangeJ(next,j,i,tap).join()===nums.join(),'reorder and invert');
   if(tap)assert(next[i]===nums[j],'swap both')
  }
 }
 cases++
}
for(let n=0;n<=100;n++){assert(Math.abs(tieJ(n,true)-tieJ(100-n,false))<.00001,'axis');cases++}

