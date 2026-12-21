return `<rect width="360" height="190" fill="#ffdcab"/><rect width="322" x="19" y="17" height="156" rx="19" fill="#fffaf1"/>
 <path d="M38 92H324V122H38Z" fill="#ed7492"/><path d="M38 97H324M38 117H324" stroke="#fff" stroke-width="3" stroke-dasharray="8 5"/>
 <rect x="37" y="124" width="289" height="32" rx="6" fill="#ffcb55" stroke="#bd7626" stroke-width="2"/>
 ${repeat(26,i=>`<path d="M${44+11*i} 124v${i%5===0?21:13}" stroke="#6b3c37" stroke-width="2.5"/>`)}
 ${handV(0,115,85,143)}${spoolV(75,57,.84)}${sparkle(287,43,15,'#f9a62e')}${sparkle(275,72,9,'#ee8f7f')}`
