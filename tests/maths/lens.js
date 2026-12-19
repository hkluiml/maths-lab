
for(let l=0;l<4;l++)for(let j=0;j<420;j++){
 const {a,b,dp,fd}=decimalTask(l);
 assert([a,b].every(n=>Number.isInteger(n)&&n>=0&&n<=1e4),'bounds');
 if(fd)assert(100%fd[1]===0&&a*fd[1]===fd[0]*10000,'decimal conversion');
 assert(Number(decimalString(a,dp[0]))===a/1e4&&Number(decimalString(b,dp[1]))===b/1e4,'no rounding');
 assert(compareSign(a,b)===['＜','=','＞'][Math.sign(a/10000-b/10000)+1],'order');
 const d=focusDepth(a,b),v=Math.min(a,b),path=zoomPath(v,d);
 assert(d>=1&&d<=3&&path.length===d,'zoom depth');
 for(let i=0;i<=d;i++){
  const q=linePosition(v,path[i-1]||0,i);
  assert(q>=0&&q<=100,'nested exact bounds')
 }
 cases++
}
for(let i=0;i<=10000;i+=10){
 let z=zoomPath(i,3);
 assert(+decimalString(i,4)===+decimalString(i)&&decimalString(i,4).length===6,'padded equality');
 assert(linePosition(i,z[2],3)===(i===10000?100:0),'zoom at boundary');cases++
}
