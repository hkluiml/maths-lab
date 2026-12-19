function present(n){
 if(n>2)return game.action('example',n===3?1:3);
 poles=[[2,2,5],[2,3,5],[3,3,5]][n];folding=0;drawCamp();game.action('join')
}
