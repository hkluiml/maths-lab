function present(n){
 if(n===1)game.action('centre');
 if(n>=2){radius=n===4?10:5;mode=1;drawAgain();if(n>2)game.action('roll')}
}
