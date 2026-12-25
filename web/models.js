// Each outline follows the upper silhouette from the rear light to the nose.
// The window openings also serve as masks for reflections and tint.
export const profiles = [
  // rear axle, front axle, tyre radius, belt height, tail height, doors, roofline, windows, details
  [137,481,43,122,116,4,
   'M22 135L27 114 142 108 192 51Q198 44 222 44H355L426 111 579 121 590 131',
   'M159 107L204 52H267V107Z M279 52H349L401 107H279Z','chrome'],
  [142,476,44,124,62,4,
   'M21 132L81 62Q85 56 105 55L303 53 329 59 419 115 573 131 586 139',
   'M57 115L99 65H202V112Z M214 64H319L396 112H214Z','hatch'],
  [150,464,56,112,39,2,
   'M42 126L54 46Q56 28 76 27H312Q330 26 340 40L414 103 548 114 573 126',
   'M62 100L71 40H200V100Z M216 40H325L386 100H216Z','offroad'],
  [143,482,46,124,120,4,
   'M9 132L11 117 115 109Q142 94 185 63Q207 44 328 52Q348 52 365 70L427 110 587 118 604 133',
   'M145 107L197 65Q226 57 267 60V108Z M278 60L338 62 406 108H278Z','chrome'],
  [150,480,45,138,88,2,
   'M31 143L45 111 97 76Q120 61 197 61Q286 55 320 75L425 129Q558 135 584 155',
   'M66 122L119 76 185 71 194 125Z M206 71Q270 62 313 84L394 126H210Z','hatch'],
  [132,486,47,146,134,2,
   'M22 153Q28 130 80 135L172 136 202 114 236 114 245 135 345 133 392 76 403 77 425 133Q574 135 600 165',
   'M352 130L398 85 414 130Z','open'],
  [139,490,46,130,116,2,
   'M24 134L24 114 109 110 171 62 195 56H330L407 119 580 128 594 141',
   'M127 109L183 65H237V114H127Z M249 64H323L387 114H249Z','box'],
  [136,484,48,128,119,4,
   'M22 148L38 116 118 106Q147 52 231 51H305Q329 50 364 75L415 114 535 119 582 135 596 149',
   'M129 107Q166 56 246 62V111Z M257 62L316 63 394 113H257Z','rally'],
  [130,488,49,128,120,4,
   'M18 146L28 116 109 109 165 61Q187 49 308 54L335 57 418 117 565 126 592 143',
   'M127 110L179 64 246 62V114Z M259 63L324 65 397 115H259Z','rally'],
  [138,489,48,137,123,2,
   'M15 142L19 121 123 119 184 76Q193 67 229 66H309L329 69 415 125 569 136 597 149',
   'M151 115L204 75H241V121Z M251 74H321L394 121H252Z','box'],
  [134,482,51,145,131,2,
   'M22 147Q45 125 117 124L174 96Q225 57 296 70Q347 74 424 134Q548 135 595 169',
   'M150 123L210 88 228 83V122Z M242 80Q316 66 398 133L245 126Z','round'],
  [142,484,51,134,117,2,
   'M9 144L22 116 80 116 202 64 306 64 398 125 569 124 605 144',
   'M110 113L212 73H230V115Z M242 73H298L376 118H242Z','muscle'],
  [151,475,55,147,146,2,
   'M35 165Q65 105 171 142L218 143 242 120 258 123 264 149 346 149 361 87 371 89 381 140Q451 114 539 136Q578 139 586 170',
   'M351 142L365 93 376 142Z','open'],
  [139,486,52,144,135,2,
   'M20 167Q21 144 99 128Q196 65 256 64Q320 57 402 131Q430 141 490 128Q567 124 598 169',
   'M144 124Q190 88 241 76L253 126Z M253 74Q310 64 386 128H264Z','round'],
  [141,489,51,153,129,2,
   'M12 146L25 124 88 122 210 83Q245 71 299 83L401 140Q569 143 605 165',
   'M134 122L223 90H243V126Z M257 88L294 91 380 135 259 129Z','muscle'],
  [132,483,53,147,131,2,
   'M17 142L19 122 137 117 202 77 313 77 428 135 556 145 604 175',
   'M154 116L215 85H233V123Z M245 85H306L399 132 245 125Z','wedge'],
  [146,491,52,150,132,2,
   'M18 142L39 126 162 95Q243 71 312 85L491 144 573 158 607 178',
   'M173 116L247 88 266 90 255 121Z M278 89L309 93 451 141 265 122Z','wedge']
];

export function coachwork(i,light,dark,paint,glass) {
  const [rear,front,r,y,tail,doors,,win,kind]=profiles[i-3];
  const classic=kind==='chrome'||kind==='offroad';
  const low=kind==='muscle'||kind==='wedge'||kind==='round';
  const b=i===5?187:207, pillar=i===3||i===6?273:i===4?209:252;
  const left=i===5?44:i===8||i===15?35:22;
  const right=i===5?574:i===15?584:i===4?586:i===3?590:597;
  const me=i===19?448:i===15?371:391;
  const trim=classic?'url(#~metal)':'#171d26';
  const vents=kind==='wedge'||i===13||i===17||i===14;
  return `
    <path d="M10 ${y} Q304 ${y-15} 614 ${y+10} L610 ${y+16} Q333 ${y} 0 ${y+12}Z" fill="${light}" opacity=".57"/>
    <path d="${win}" fill="url(#~glass)" stroke="${trim}" stroke-width="8" stroke-linejoin="round"/>
    <clipPath id="~windows"><path d="${win}"/></clipPath>
    <g clip-path="url(#~windows)">${glass}</g>
    <path d="${win}" fill="none" stroke="#e5f6ff" stroke-width="2" opacity=".53"/>
    <path d="M28 ${y+6}L${me+14} ${y-2} 585 ${y+12}" fill="none" stroke="${light}" stroke-width="2"/>
    <path d="M${pillar} ${y-7}L${pillar-5} ${b-7}H394L${me+19} ${y+6} 397 ${y-3}" fill="none" stroke="${dark}" stroke-width="2"/>
    <path d="M${pillar+8} ${y+9}h26" stroke="${trim}" stroke-width="6" stroke-linecap="round"/>
    ${doors===4?`<path d="M${rear+2} ${y-12}L${rear+53} ${b-6}H${pillar}" fill="none" stroke="${dark}" stroke-width="2"/>
      <rect x="${rear+19}" y="${y+7}" width="27" height="6" rx="3" fill="${trim}"/>`:''}
    ${classic||kind==='hatch'||kind==='box'?`<rect x="18" y="${y+36}" width="580" height="${classic?5:10}" fill="${trim}"/>`:''}
    <path d="M${me} ${y-2}l-9-15q2-9 24-5l5 8-7 10Z" fill="${trim}"/>
    <path d="M${me-6} ${y-17}h19" stroke="${light}" stroke-width="2"/>
    <path d="M${left-6} ${y+6}l49 2-7 17h-47Z" fill="#85151b" stroke="#27222a" stroke-width="3"/>
    <path d="M${left} ${y+10}h32" stroke="#ff5742" stroke-width="6"/>
    <path d="M${right-48} ${y+10}l51 6v14h-29Z" fill="#e1edee" stroke="#39404b" stroke-width="3"/>
    <path d="M${right-31} ${y+15}l22 4" stroke="#fffacc" stroke-width="6"/>
    <path d="M${left-3} ${b-20}h67v15h-67Z M${right-48} ${b-21}h53v15h-53Z" fill="${trim}"/>
    <path d="M${rear+r} ${b-2}H${front-r}" stroke="${trim}" stroke-width="9"/>
    <path d="M${rear+r} ${b-8}H${front-r}" stroke="${light}" stroke-width="2"/>
    ${low?'<path d="M14 210H601" stroke="#151b28" stroke-width="6"/>':''}
    ${vents?`<path d="M201 148L239 153 207 191Z M414 150L443 147 411 187Z" fill="#121a20"/>
    <path d="M202 150L235 153M414 151L435 149" stroke="${light}" stroke-width="2"/>`:''}
    ${i===5?'<path d="M58 108H551" stroke="#fff4cc" stroke-width="4"/>':''}
    ${i===15?'<rect x="213" y="207" width="203" height="14" rx="6" fill="url(#~metal)"/>':''}
    ${i===16?'<ellipse cx="550" cy="147" rx="19" ry="10" transform="rotate(22 550 147)" fill="url(#~metal)"/>':''}
    ${classic?`<path d="M${right-35} ${y+13}h39v17h-39Z" fill="url(#~metal)" stroke="#303237" stroke-width="2"/>
    <rect x="${right-36}" y="${y+13}" width="10" height="17" fill="#fd9f17"/>`:''}
    ${kind==='rally'?`<path d="M${left} ${y-14}h29l-7 32H${left}Z" fill="#941f28" stroke="#23262d" stroke-width="2"/><path d="M${left+3} ${y-4}h19" stroke="white" stroke-width="6"/>`:''}
    ${i===14?'<path d="M13 136H68V162H13Z" fill="#1b1b20"/><path d="M26 139v19m14-19v19m14-19v19" stroke="#f23924" stroke-width="8"/>':''}
    ${i===12?'<path d="M21 136H63V158H21Z" fill="#28252b"/><circle cx="33" cy="146" r="9" fill="#fb4537"/><circle cx="52" cy="146" r="8" fill="#fa4035"/>':''}
    ${i===18?'<path d="M74 140l15-14m-3 14 15-14m-3 14 15-14" stroke="#1b2025" stroke-width="6"/>':''}
  `;
}
