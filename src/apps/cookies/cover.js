return `<rect width="360" height="190" fill="#aceed4"/><rect x="14" y="25" width="332" height="152" rx="24" fill="#e49b56" stroke="#a85d32" stroke-width="4"/>
 ${[25,135,245].map((x,i)=>`<rect x="${x}" y="35" width="90" height="130" rx="18" fill="#fff3d2"/>${biscuitY([i,i%2,0],x+45,71,.65)}${biscuitY([i,1-i%2,1],x+45,132,.65)}`).join('')}
 ${chefY(228,44,.53)}${sparkle(33,32,13)}${sparkle(326,163,15)}`
