return `<rect width="360" height="190" fill="#ffe9be"/>
 ${repeat(5,i=>`<path d="M${i*90} 0v190" stroke="#ecce9f" stroke-width="5"/>`)}
 ${[116,244].map((x,i)=>picnicD(x,93,.98,i)+cubD(x,23,.71,i)+cubD(x,166,.72,i+1)).join('')}
 ${cubD(29,96,.74,0)}${chairD(333,96,.89,90)}`
