function present(n){
 if(n>=1)game.action('remove',0);
 if(n>=2)game.action('remove',1);
 if(n>=3){game.action('remove',2);game.action('remove',2)}
 if(n>=4)game.action('partition');
 if(n>=5)game.action('partition')
}
