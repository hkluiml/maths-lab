function present(n){
coverMl=n===0;glassWide=[n===2,false];litres=n===5;
 ml=n===3?[1000,0]:n===4?[0,1000]:n===5?[0,1030]:[600,600];scoop=n>=4?0:2;juiceDraw();
 if(n===3)pourTo(toOther(ml,0,1000));
 if(n===4)pourTo([0,1030])
}
