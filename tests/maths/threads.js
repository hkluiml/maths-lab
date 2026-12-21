for(let y=177;y<=275;y+=14)for(let z=177;z<=275;z+=14)for(let h=-132;h<=132;h+=4){
 const pins=[[217,y],[664,z]],c=curveL(pins,h),[[x1,y1],[x2,y2]]=pins;
 assert(Math.abs(c.mid[1]-(y+2*c.control[1]+z)/4)<1e-8,'quadratic midpoint');
 assert(Math.abs(c.mid[0]-(x1+x2)/2)<1e-8&&c.mid[1]>=44&&c.mid[1]<=408,'handle position');
 const lineSlope=(z-y)/(x2-x1);
 assert((Math.abs((y-c.left)/x1-lineSlope)<1e-7)===(h===0),'uniquely straight');
 assert(Math.abs((y-c.left)/x1-(c.control[1]-y)/(c.control[0]-x1))<1e-7,'left tangent');
 assert(Math.abs((c.right-z)/(960-x2)-(z-c.control[1])/(x2-c.control[0]))<1e-7,'right tangent');
 cases++
}
for(let i=0;i<650;i++){
 const pts=stretchL(stretchL([[0,0],[0,0]],0,[rand(-500,960),rand(-500,700)]),1,[rand(-400,1400),rand(-500,700)]);
 assert(pts[1][0]-pts[0][0]>=232&&pts.every(v=>v[1]>=177&&v[1]<=275),'distinct positions');
 const history=[0,-45,29];
 assert(storedL(history,0).length===3&&storedL(history,-45).length===3,'not duplicated');
 assert(storedL(history,126).length===4&&storedL(Array(10).fill(0),82).length===10,'bounded');
 for(let l=0;l<3;l++){
  const q=sampleL(l);
  if(l===0)assert(q.answer===Number(q.bend!==0),'curve');
  if(l===1)assert(q.answer===0&&Math.abs(q.bend)>65,'straightening');
  if(l===2){
   const lines=q.lines.map(([y,s])=>q.points.filter(([u,v])=>Math.abs(y+(u-64)*s-v)<1e-6).length);
   assert(lines[q.answer]===2&&lines.filter(a=>a===1).length===2,'one through both');
   const ys=q.lines.map(a=>a[0]).sort((a,b)=>a-b);
   assert(ys[0]>31&&ys[2]<420&&ys[1]-ys[0]>59&&ys[2]-ys[1]>59,'non-overlapping labels')
  }
  cases++
 }
}
