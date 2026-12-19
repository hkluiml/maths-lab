function present(n){
 initRuler({n:5,s:n===0?0:3,cut:n===4?2:0,item:0});
 drawAgain();
 if(n===2)jump(5);
 if(n===3){goBug(5);game.action('length')}

}
