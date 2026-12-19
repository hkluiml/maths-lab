function present(n){
 pageShape=startPaper(n<=2?0:n-2);
 if(n===2)pageShape.s=4;
 visibleFormula=n===2;
 drawFold();
 if(n&&n!==2)tween(1450,t=>transform(t),()=>{visibleFormula=true;drawPaper()})
}
