/* Property checks run the exact app logic with a tiny non-visual harness.
   Browser tests separately exercise the shipped HTML without stubs. */
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
let seed=48297;
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
function verify(id,code){
 const read=p=>fs.readFileSync(path.join(root,'src',p),'utf8');
 const info=JSON.parse(read('apps/'+id+'/meta.json'));
 const mock=`
 let ui, state={challenge:true,round:0,level:0};
 function run(o){ui=o}
 const fmt=(n,d=3)=>String(+Number(n).toFixed(d)).replace('-','−');
 function fresh(make,prev){for(let i=0;i<21;i++){let r=make();if(i===20||JSON.stringify(r)!==JSON.stringify(prev))return r}}
 const matchMedia=()=>({matches:false});
 const assert=(x,msg)=>{if(!x)throw Error(msg); checks.count++};
 const document={querySelector(){return null},querySelectorAll(){return []}};
 let cases=0;
 `;
 const script=mock+read('common/base.js').split("const cache=")[0]+
   '\n'+read('apps/'+id+'/game.js')+'\n'+code+'\nchecks.cases=cases;';
 const math=Object.create(Math);math.random=random;
 const c={Math:math,info,checks:{count:0},clearTimeout(){},cancelAnimationFrame(){},console};
 vm.runInNewContext(script,c,{filename:id+'.js',timeout:9000});
 assert.ok(c.checks.count>0&&c.checks.cases>0);
 return c.checks
}
const tests={
 ten:`
 for(let l=0;l<2;l++)for(let i=0;i<400;i++){
  ui.newRound(l,true);
  assert(a>=5&&a<=9&&b<=9&&a+b<=18&&a+b>=10,'range');
  assert(new Set(options).size===3&&options.includes(a+b),'one answer');
  assert((l===0)===(10-a<=2),'level');
  for(let m=0;m<=target();m++)assert((a+m)+(b-m)===a+b&&b-m>=0,'conservation');
  cases++
 }`,
 reef:`
 for(let l=0;l<4;l++)for(let i=0;i<300;i++){
  [topN,topD,botN,botD]=task(l);
  assert(topD>=2&&topD<=12&&botD>=2&&botD<=12&&topN>0&&botN>0&&topN<topD&&botN<botD,'proper');
  assert(answer()===Math.sign(topN/topD-botN/botD),'comparison');
  let t=topD*botD/gcd(topD,botD);
  assert(t%topD===0&&t%botD===0,'common partition');
  if(l===0)assert(topD===botD,'same denominator');
  if(l===1)assert(topN===botN&&topD!==botD,'same numerator');
  if(l===2)assert(Math.max(topD,botD)%Math.min(topD,botD)===0,'subdivide');
  if(l===3)assert(topD!==botD&&t<=36,'different denominators');
  cases++
 }`,
 garden:`
 const independent=g=>{
  let p=0;
  for(let i of g)p+=4-2*Number(i%8<7&&g.has(i+1))-2*Number(g.has(i+8));
  return p
 };
 for(let l=0;l<2;l++)for(let i=0;i<350;i++){
  const g=new Set(randomGarden(l));
  assert(g.size>0&&[...g].every(x=>x>=0&&x<48),'inside');
  assert(joined(g)&&!hollow(g),'attainable goal');
  assert(perimeter(g)===independent(g),'perimeter');
  cases++;
 }
 for(let k=0;k<100;k++){
  const g=new Set(Array.from({length:48},(_,i)=>i).filter(()=>Math.random()<.45));
  assert(perimeter(g)===independent(g),'arbitrary shape');
  cases++;
 }
 assert(!joined(new Set([7,8]))&&!joined(new Set([0,9])),'corner');
 let hole=rectSet(3,3,0,0);hole.delete(9);
 assert(hollow(hole)&&perimeter(hole)===16,'hole');
 assert(perimeter(forms[0])===14&&perimeter(forms[1])===16,'counterexample');
 `
};
for(const f of fs.readdirSync(path.join(__dirname,'maths')).sort()){
 if(f.endsWith('.js'))tests[f.slice(0,-3)]=fs.readFileSync(path.join(__dirname,'maths',f),'utf8');
}
const report={};
for(const [k,t] of Object.entries(tests)){
 if(process.argv.length>2&&!process.argv.slice(2).includes(k))continue;
 report[k]=verify(k,t)
}
console.log(JSON.stringify(report,null,2));
