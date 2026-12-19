function present(n){
 autoPair=false;
 if(n===3){board[7]=0}
 else{
  board=blank();axis=n===4?2:0;board[17]=2;
  if(n>0)board[reflected(17,axis)]=2;
  if(n===4)board[27]=4
 }
 drawMirror();if(n===2||n===3)game.action('foldIt')
}
