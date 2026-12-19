function present(n){
[topN,topD,botN,botD]=n<2?[1,3,1,5]:n<4?[1,2,2,4]:[2,3,3,4];
 near=n>0;cut=n>=3;peek=[1,3,4].includes(n);drawReef()
}
