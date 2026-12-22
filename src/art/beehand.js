function pencilBee(x,y,s,angle=0){
 return group(x,y,s,`<g stroke-linecap="round" stroke="#50302d" stroke-width="4">
 <path d="M11-26Q1-79-18-76Q-35-72-3-33M11-29Q49-76 53-55Q54-34 16-19" fill="#ceffff"/>
 <path d="M37-3L59 4L34 15Z" fill="#513239"/>
 <ellipse cx="8" cy="2" rx="39" ry="32" fill="#ffcf37"/>
 <path d="M17-26Q30-1 14 31M35-18Q44-2 31 23" fill="none" stroke-width="10"/>
 <path d="M-40-27Q-51-41-60-43M-20-30Q-19-46-27-51" fill="none"/>
 <circle cx="-60" cy="-43" r="4"/><circle cx="-27" cy="-51" r="4"/>
 <ellipse cx="-23" cy="1" rx="36" ry="34" fill="#ffdc59"/>
 <path d="M-48 20L-71 43L-63 53L-39 30Z" fill="#fffef6"/>
 <path d="M-36 26Q-39 35-48 33" fill="#ffdf76"/>
 </g>${face(-25,0,1.03)}`,angle)
}
const penShapesY=[
 ['M51 15C3 15 3 135 51 135C99 135 99 15 51 15Z'],
 ['M50 15V135'],
 ['M17 45C20 5 83 5 83 48C83 71 48 98 16 135H86'],
 ['M15 34C30 7 82 7 82 42C82 62 62 73 42 73C103 71 94 135 50 135Q24 135 14 116'],
 ['M56 15L10 98H91','M71 57V135'],
 ['M77 15H24L18 73C38 54 85 57 85 96C85 140 33 146 14 117'],
 ['M74 15C44 30 14 59 14 96C14 148 86 148 86 98C86 56 27 49 14 96'],
 ['M13 16H87L36 135'],
 ['M50 71C8 55 14 15 50 15C86 15 92 55 50 71C-3 91 11 135 50 135C89 135 103 91 50 71'],
 ['M84 57C84 3 14 3 14 52C14 101 84 98 84 57Q84 102 41 135']
];
