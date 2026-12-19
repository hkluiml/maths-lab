return `<rect width="360" height="190" fill="#a8ebff"/>${cloud(81,66,.67)}${cloud(320,48,.76)}
${group(5,59,.33,summitHills())}
<path d="M0 29H360" stroke="#365575" stroke-width="5"/>
<path d="M14 157H346" stroke="white" stroke-width="22" stroke-linecap="round"/>
<path d="M14 157H218" stroke="#fb8b39" stroke-width="14" stroke-linecap="round"/>
${repeat(9,i=>`<path d="M${16+41*i} 147v21" stroke="#194a64" stroke-width="4" stroke-linecap="round"/>`)}
${summitCab(218,30,.95)}
<rect x="42" y="68" width="84" height="62" rx="19" fill="#fffdf0" stroke="#296187" stroke-width="4"/>
<text x="84" y="116" text-anchor="middle" font-size="48" style="fill:#0c6375">%</text>`
