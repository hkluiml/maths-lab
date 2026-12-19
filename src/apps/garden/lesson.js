function present(n){
model=[0,0,1,4,0][n];plots=new Set(forms[model]);showCount=n>0;
 saved=n>=2?new Set(forms[n===3?3:0]):null;
 if(n===4)plots.delete(Math.min(...plots));
 drawGarden()
}
