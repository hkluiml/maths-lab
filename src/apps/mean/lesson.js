function present(n){
exampleH=n===5?2:n>=3?1:0;startH=presetsM[exampleH];resetCity();
 if(n===2)heights=transferM(heights,0,3);
 meanLine=n===4;meanDraw();
 if(n===1)sendHeight(0,3);
 if(n===2||n===5)equalM()
}
