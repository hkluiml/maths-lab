return `<defs>${grad('tbg','#9eece7','#d5fffd')}${grad('twa','#47d5f7','#4287d3')}</defs>
 <rect width="360" height="190" fill="url(#tbg)"/>
 <path d="M0 155Q250 133 360 162V190H0Z" fill="#7fcbc8"/>
 <ellipse cx="176" cy="172" rx="122" ry="11" fill="#537695" opacity=".24"/>
 <path d="M78 73H262V171H78Z" fill="url(#twa)"/>
 <path d="M67 38H78V163Q78 171 87 171H253Q262 171 262 163V38H273" fill="none" stroke="#356782" stroke-width="6" stroke-linejoin="round"/>
 ${repeat(8,i=>`<path d="M78 ${150-i*14}h${i%2?16:28}" stroke="#275372" stroke-width="3"/>`)}
 <path d="M83 73h174" stroke="#1688af" stroke-width="4"/>
 <path d="M185 0V35" stroke="#3d5479" stroke-width="6"/>
 <g transform="translate(182 88) rotate(12)">
 <path d="M-13-60 28-51 58-14 39 32 10 58-43 42-60-12Z" fill="#c191ed" stroke="#6542a4" stroke-width="5" stroke-linejoin="round"/>
 <path d="M-13-57-12-10 27-49 54-15-12-10 36 30 10 54-12-10-41 39-57-12Z" fill="#8154d0"/>
 <path d="M-12-10 54-15 36 30Z" fill="#a782fa"/>
 <path d="M-13-57 27-49-12-10Z" fill="#e8cef7"/>
 ${sparkle(-38,-24,15)}${sparkle(25,10,9)}</g>
 <g fill="white" opacity=".68">${repeat(10,i=>`<circle cx="${i%2===0?29+13*i%42:284+7*i%69}" cy="${56+27*i%96}" r="${5+i%7}"/>`)}</g>
 <path d="M251 49V140" stroke="#fff" stroke-width="8" opacity=".64" stroke-linecap="round"/>`
