function present(n){
 const from=[0,0,4,10,16],to=[0,4,10,16,20];
 hideLine=n<4;clockAt=from[n];drawAgain();
 if(n)tween(1350,v=>toTime(from[n]+(to[n]-from[n])*v),null,x=>x)
}
