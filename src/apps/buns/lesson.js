function present(n){
bunBoxes=[1,1,2,2,3,3][n];bunSingles=[14,14,4,4,0,0][n];bunHidden=n<2;bunDraw();
 if(n===1)moveBuns('wrap');
 if(n===3)moveBuns('unwrap');
 if(n===5)moveBuns('oneUp')
}
