return `<rect width="360" height="190" fill="#d1efcf"/>
 ${repeat(12,i=>`<path d="M${i*30} 0h30v32a15 15 0 0 1-30 0Z" fill="${i%2?'#fff5cc':'#35a985'}"/>`)}
 <rect y="141" width="360" height="50" fill="#ffbf76"/>
 ${group(188,100,.465,dialW(1200))}${goodW(65,169,1.16,1)}${goodW(304,170,.99,3)}`
