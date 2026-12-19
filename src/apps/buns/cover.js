
const bun=(x,y)=>group(x,y,.54,`<path d="M-43 12Q-45-21-3-34Q44-23 43 11Q39 37 0 35Q-41 35-43 12" fill="#fff5d6" stroke="#9e5325" stroke-width="4"/><path d="M-8-30Q-13-19-21-16M1-30V-16M10-27 19-16" stroke="#efa060" stroke-width="5" fill="none"/>${face(0,6)}`);
return `<rect width="360" height="190" fill="#ffdd96"/>${repeat(10,i=>`<path d="M${i*36} 0v28q18 32 36 0V0" fill="${i%2?'#fff6dd':'#ff795b'}"/>`)}
 ${panda(104,111,.81,{wink:true,rot:-8})}
 <path d="M0 151H360V190H0" fill="#db8246"/>
 <g transform="rotate(-7 240 105)"><rect x="134" y="66" width="200" height="108" rx="25" fill="#a35331"/><rect x="134" y="55" width="200" height="105" rx="22" stroke="#f6a757" stroke-width="7" fill="#c76836"/>
 ${repeat(10,i=>bun(157+i%5*38,85+Math.floor(i/5)*43))}</g>${sparkle(155,44,14)}${sparkle(334,141,14)}`
