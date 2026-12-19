function present(n){
 if(n===0){limit=0;paintTrain()}
 if(n===1)game.action('goRail');
 if(n===2)chooseStation(24);
 if(n>=3){game.action('operation',1);chooseStation(n===3?4:6)}
}
