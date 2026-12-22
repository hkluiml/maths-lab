return `<rect width="360" height="190" fill="#f4d5ef"/>
 ${group(13,24,.39,walletW(false),-4)}
 ${group(157,51,.38,walletW(true),-3)}
 ${coinPic(10,105,93,41)}
 ${[0,1,2].map(i=>coinPic(2,204+i*49,112,27)).join('')}
 ${sparkle(228,24,14)}${sparkle(320,29,9)}`
