function present(n){
 if(n===1)return game.action('separate');
 chosenLayer=n>=2&&n<=4?n-1:0;overhead=n===5;peekCount=n>=2;drawAgain()
}
