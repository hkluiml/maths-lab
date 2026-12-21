return `<rect width="360" height="190" fill="#a6e8ff"/>
 ${cloud(244,40,1.12)}${cloud(65,21,.8)}
 <path d="M0 65Q140 27 360 83V190H0Z" fill="#c6ec81"/>
 <rect x="0" y="129" width="360" height="61" fill="#ffcd7d"/>
 ${repeat(3,i=>rabbitB(76+i*104,68,.86))}${repeat(4,i=>carrotB(66+i*77,157,.54,i%2?11:-11)) }`
