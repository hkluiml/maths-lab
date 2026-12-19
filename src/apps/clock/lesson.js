function present(n){
minutes=[180,180,530,530,540,1440][n];show24=n===5;mark=n>=2&&n<=4?530:null;guideDots=mark!==null;
 clockView();
 if(n===1||n===3||n===4)adjust([0,210,0,540,545,0][n])
}
