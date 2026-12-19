function present(n){
 begin=n>=4?65:n===3?45:0;arcA=n>=4?295:65;
 maskA=[0,1,4].includes(n);
 if(n<2)rulerA={x:434,y:394,a:24};
 else rulerA={x:370,y:340,a:rulerTarget(begin,arcA)};
 radarDraw();
 if(n===1)alignA()
}
