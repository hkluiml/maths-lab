function rooK(x,y,z=1,dir=1,jump=0){
 const edge='#743e2f',orange='#ed9852',cream='#ffefd5';
 return group(x,y,z,`<g transform="scale(${dir} 1)" stroke="${edge}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-14-35Q-46-17-79-42Q-84-46-82-38Q-66-7-20-10L-6-16" fill="#dd8247"/>
 <path d="M14-23L12-6Q40-11 40-4Q41 2 14 0L4-11" fill="#ca6932" transform="rotate(${-17*jump} 15 -23)"/>
 <path d="M-25-25Q-27-46 1-72L22-61Q28-44 23-27Q15-9-7-10Z" fill="${orange}"/>
 <path d="M9-54Q1-41 4-21Q19-12 24-32L22-55Z" fill="${cream}" stroke="none"/>
 <path d="M-31-17Q-44-38-24-42Q-5-45-4-27L-10-10Q15-14 19-5Q18 2-17 0Z" fill="${orange}" transform="rotate(${21*jump} -20 -25)"/>
 <path d="M7-47Q20-32 32-42Q36-48 27-49L21-55" fill="${orange}"/>
 <g transform="rotate(${-7*jump} 9 -70)">
 <path d="M-20-103Q-49-127-40-145Q-19-145-7-111M8-107Q5-145 26-151Q39-135 20-105" fill="${orange}"/>
 <path d="M-19-114Q-35-124-35-136Q-26-134-15-115M14-113Q15-131 25-141Q30-131 18-113" fill="#f47980" stroke="none"/>
 <path d="M-30-85Q-30-113 0-115Q29-116 32-91Q55-89 52-75Q48-56 13-56Q-26-55-30-85Z" fill="${orange}"/>
 <path d="M3-72Q10-92 38-87Q58-82 44-68Q31-54 9-60Z" fill="${cream}" stroke="none"/>
 <path d="M36-88Q51-94 55-85Q56-78 44-77Q33-81 36-88" fill="#472c37" stroke="none"/>
 <ellipse cx="12" cy="-90" rx="5" ry="7" fill="#462d33" stroke="none"/><circle cx="14" cy="-92" r="2" fill="white" stroke="none"/>
 <ellipse cx="-4" cy="-78" rx="8" ry="5" stroke="none" fill="#f47470"/>
 <path d="M19-74Q22-66 33-70" fill="none" stroke-width="3"/>
 <path d="M-13-65L-37-72L-33-60L-49-56Q-35-47-16-52" fill="#0d9580"/>
 <path d="M-11-64Q9-53 26-58L23-49Q8-42-14-54Z" fill="#24c397"/>
 </g></g>`)
}
function gumK(x,y,z){
 return group(x,y,z,`<path d="M-11 0L-7-84L-54-113L-47-119L-9-100L-4-167L8-162L6-94L40-119L45-112L8-74L13 0Z" fill="#a16b4d"/>
 <path d="M-89-139Q-86-166-56-161Q-56-196-11-176Q17-216 47-174Q88-184 81-146Q120-105 47-100Q26-82-3-108Q-49-87-57-115Q-99-102-89-139" fill="#3eab71"/>
 <path d="M-89-139Q-86-166-56-161Q-56-196-11-176Q17-216 47-174Q88-184 81-146Q49-131 30-148Q13-117-20-139Q-43-120-59-141Q-78-128-89-139" fill="#7cca69"/>`)
}
