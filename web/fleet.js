// Dimensions in the car's 620 × 270 side view. Each profile has its own
// roof, glass, axles, hood height and trim. Editions share the donor body.
export const fleet = [
  // rear axle, front axle, radius, belt, tail, roof, pillar, hood, trim, silhouette, windows
  [155,457,48,120,40,32,220,128,'compact',
    'M66 159L83 46Q85 31 106 31H308Q330 30 347 55L396 118 516 133 541 151V210H65Z',
    'M95 112L104 45H211V112Z M230 45H311Q321 45 329 60L371 112H230Z'],
  [139,479,43,122,110,41,270,116,'classic',
    'M26 195V111L140 107 190 49Q194 39 221 40H347L419 111 578 115Q594 119 594 142V206H25Z',
    'M161 104L204 50H263V104Z M276 50H342L397 106H276Z'],
  [144,480,44,121,45,38,277,116,'wagon',
    'M24 208V61L47 37H341Q358 38 365 53L424 110 584 116 595 143V208Z',
    'M41 107L44 56 60 49H137V107Z M149 49H270V107H149Z M284 49H346L403 107H284Z'],
  [142,484,43,120,108,43,276,114,'box',
    'M20 205V109L146 104 194 43H355L420 109 589 114 598 133V206Z',
    'M165 103L204 52H270V103Z M282 52H349L401 103H282Z'],
  [142,479,45,129,69,55,180,126,'compact',
    'M23 205L22 133 91 61 302 53Q321 52 335 63L420 116 579 132 595 155V209Z',
    'M59 116L109 69 174 66V114Z M188 66L309 63 394 114H188Z'],
  [136,484,44,126,112,54,257,131,'round',
    'M14 202L21 112 102 105Q188 41 315 55Q340 55 426 118Q555 125 587 143L600 203 575 213H34Z',
    'M117 107Q177 65 250 64L250 111Z M264 64Q320 61 344 79L398 115 264 112Z'],
  [140,481,44,123,53,49,222,127,'compact',
    'M18 202L20 126 86 55 300 48Q317 48 335 60L418 115 557 127Q586 129 598 152V210H41Z',
    'M54 111L99 64 216 60V111Z M229 60L307 58 392 111H229Z'],
  [136,483,46,124,111,51,260,131,'round',
    'M11 202L22 113 109 106Q188 45 275 51Q336 48 361 76L420 117 552 129Q590 135 601 159V203L572 212H35Z',
    'M137 105Q191 62 252 61V110Z M266 61Q315 59 348 81L399 115 266 111Z'],
  [129,474,48,121,52,36,239,130,'compact',
    'M38 211L31 156 59 53Q97 32 260 36Q310 35 340 65L396 114Q548 121 568 155L582 206Z',
    'M58 115L80 60Q141 44 231 47V112Z M247 48Q305 44 371 110H247Z'],
  [131,488,47,128,109,55,277,130,'sport',
    'M12 194L19 111 114 104Q219 40 310 57Q349 58 440 119Q549 122 595 150L608 212H28Z',
    'M131 104Q211 60 268 63V113Z M285 64Q321 58 410 117L285 114Z'],
  [146,473,44,121,108,42,281,115,'classic',
    'M27 202V105L133 110 190 49Q213 32 347 46L413 109 574 113 586 127V208H35Z',
    'M153 106L202 53H274V106Z M288 54H342L394 106H288Z'],
  [141,481,47,121,113,36,263,118,'retro',
    'M11 195Q11 142 44 119L128 106Q173 35 233 36H318Q357 36 381 76L412 108Q582 99 606 143L600 202 578 210H30Z',
    'M146 106Q179 49 222 48H255V106Z M271 48H317Q348 48 389 106H271Z'],
  [137,483,42,125,94,58,264,117,'fins',
    'M9 199L8 92 131 111 169 73Q182 57 203 57H344L395 109 583 114 608 124V204H22Z',
    'M144 109L185 68H258V109Z M270 68H338L380 109H270Z'],
  [123,491,42,119,108,55,283,113,'limo',
    'M7 198V105H108L151 54H351L403 107 603 112V201H11Z',
    'M128 102L162 64H195V102Z M205 64H271V102H205Z M290 64H346L386 102H290Z'],
  [149,471,60,112,43,31,266,108,'jeep',
    'M45 181V40L67 30H335L394 101 543 107 561 119V183H50Z',
    'M61 95V46H152V95Z M167 46H258V95H167Z M276 46H330L371 95H276Z'],
  [148,467,52,111,48,30,392,109,'van',
    'M38 192L43 62Q44 29 82 29H462Q505 29 521 52L564 108Q579 118 578 180L563 194H54Z',
    'M61 52H152V98H61Z M166 52H265V98H166Z M279 52H377V98H279Z M402 50H481Q506 54 542 99H402Z'],
  [129,482,47,111,45,25,359,127,'cargo',
    'M20 201V42Q22 25 44 25H390Q431 24 467 61L509 115 580 131 601 155V200Z',
    'M36 44H126V98H36Z M139 44H235V98H139Z M248 44H344V98H248Z M373 43H406Q427 43 485 106H373Z'],
  [138,474,55,113,44,28,270,111,'jeep',
    'M28 193L48 49Q60 28 92 28H335L416 105 566 114 591 150V195Z',
    'M59 95L74 43H149V97Z M163 43H263V97H163Z M278 43H331L393 99H278Z'],
  [133,489,48,124,108,56,279,115,'lux',
    'M12 198L14 111 104 104Q169 52 227 55H306Q347 55 408 106L574 112 606 127 608 204 586 212H28Z',
    'M127 105L169 77 191 70V107Z M202 67L271 65V109L202 107Z M289 66Q342 62 389 108H289Z'],
  [132,481,45,124,105,47,267,119,'lux',
    'M11 199L13 105 125 102 178 55Q184 46 210 46H320Q345 46 361 67L412 110 574 119 605 138V201L581 209H32Z',
    'M145 103L191 57H259V105Z M275 57H325Q342 57 391 108H275Z'],
  [143,485,46,121,107,48,269,118,'box',
    'M15 197L23 106 130 102 192 48H336L409 109 577 118 600 135V208H26Z',
    'M154 102L202 58H262V104Z M276 58H331L389 106H276Z'],
  [135,489,46,123,108,51,263,116,'box',
    'M14 207V106L123 105 181 54 212 50H331L400 111 592 118 601 132V207Z',
    'M140 107L150 96 197 61H256V107Z M270 61H325L383 107H270Z'],
  [134,486,47,125,113,54,278,117,'lux',
    'M9 208L15 111 122 107Q172 52 216 54H329Q345 55 408 110L593 119 606 141V208Z',
    'M141 105Q178 66 209 65H271V108Z M286 65H326L387 108H286Z'],
  [150,471,50,123,83,56,202,121,'sport',
    'M26 208V114L108 65 284 54Q309 53 328 65L400 116 578 122 588 137V207Z',
    'M59 111L123 72 194 68V110Z M210 68L306 65 380 111H210Z'],
  [131,484,47,130,54,44,243,131,'compact',
    'M24 208L30 136 69 54Q131 35 277 44Q320 44 350 77L405 119Q536 123 587 151L598 207Z',
    'M56 116L86 65Q140 53 235 54V111Z M251 54Q310 48 384 113H251Z'],
  [139,483,46,125,106,58,266,118,'sport',
    'M13 203L16 110 128 103Q193 53 255 57H317Q342 58 415 111L574 119 601 141V210H24Z',
    'M147 104Q212 63 259 67V109Z M273 67H316Q340 67 394 110H273Z'],
  [141,484,46,124,102,57,195,124,'box',
    'M18 203L22 106 164 57H323L408 114 580 127 599 153V208Z',
    'M60 106L167 68H187V106Z M205 68H316L385 110 205 106Z'],
  [134,486,50,144,122,71,232,140,'sport',
    'M12 204L19 124Q98 114 164 91Q261 55 318 78L403 133Q545 133 593 164L606 214H31Z',
    'M132 118Q185 91 224 87L216 122Z M242 84Q312 68 381 131L231 124Z'],
  [138,491,50,133,110,62,222,119,'muscle',
    'M10 208L14 106 103 110 200 63H311L396 118 585 117 606 133V206Z',
    'M122 111L210 74H218V115Z M230 74H303L375 115H230Z'],
  [129,493,64,109,61,44,258,109,'jeep',
    'M17 184V110L103 62 167 44H344L385 100 579 105 603 120V184Z',
    'M111 93L176 54H249V93Z M267 54H338L368 93H267Z']
];

const coupe = new Set([20,24,43,46,47,48]);
export function finishBody(model,light,dark,paint,glass) {
  const [rear,front,r,y,tail,roof,pillar,hood,kind,,windows]=fleet[model-20];
  const chrome=['classic','wagon','retro','fins','limo','lux','muscle'].includes(kind);
  const van=kind==='cargo'||kind==='van';
  const jeep=kind==='jeep';
  const trim=chrome?'url(#~metal)':'#171d25';
  const left=model===20?65:model===35?40:model===34?45:18;
  const right=({20:536,28:563,30:578,34:555,35:573,37:574,44:577})[model]??592;
  const bottom=jeep?181:van?191:204;
  const mirror=model===20?356:van?model===35?516:466:jeep?355:383;
  const nose=hood+8;
  const classic=['retro','classic','wagon','fins'].includes(kind);
  const headlight=classic?
    '<ellipse cx="-5" cy="8" rx="11" ry="15" fill="#fffbd8" stroke="#939ea7" stroke-width="4"/><ellipse cx="-4" cy="6" rx="4" ry="9" fill="#fff"/>':
    '<path d="M-27 4L-8 7V14H-17Z" fill="#fff"/><path d="M-9 5V17M-4 6V18" stroke="#b3c2c7" stroke-width="2"/>';
  const door=van?mirror+21:mirror+24;

  const bmw=model===41||model===42;
  return `
    <path d="M0 ${y-8}Q318 ${y-22} 620 ${y+1}L620 ${y+11}Q294 ${y-4} 0 ${y+7}Z" fill="${light}" opacity=".72"/>
    <path d="M50 ${roof+4}H411" stroke="#fff" opacity=".66" stroke-width="3"/>
    <path d="${windows}" stroke="${trim}" stroke-width="9" stroke-linejoin="round" fill="url(#~glass)"/>
    <clipPath id="~windows"><path d="${windows}"/></clipPath>
    <g clip-path="url(#~windows)">${glass}</g>
    <path d="${windows}" fill="none" stroke="#d3efff" opacity=".65" stroke-width="2"/>
    <path d="M${pillar} ${roof+5}V${bottom-8}H${door-12}L${door} ${y-11} M${rear+2} ${y-13}L${rear+r+15} ${bottom-8}H${pillar}" fill="none" stroke="${dark}" stroke-width="2"/>
    <path d="M${pillar+2} ${y}v${bottom-y-11}" stroke="${light}" opacity=".7"/>
    <path d="M${pillar+12} ${y+7}h24 ${coupe.has(model)?'':'M'+(rear+24)+' '+(y+6)+'h23'}" stroke="#101720" stroke-width="7" stroke-linecap="round"/>
    <path d="M${pillar+12} ${y+6}h24 ${coupe.has(model)?'':'M'+(rear+24)+' '+(y+5)+'h23'}" stroke="${chrome?trim:light}" stroke-width="4" stroke-linecap="round"/>
    <path d="M23 ${y+33}Q250 ${y+40} 607 ${y+28}" fill="none" stroke="${trim}" stroke-width="${chrome?5:9}" opacity=".86"/>
    <path d="M0 ${y+29}Q250 ${y+36} 607 ${y+24}" fill="none" stroke="${light}" stroke-width="2"/>
    <path d="M${mirror} ${y-4}l-9-15q2-9 24-5l5 8-7 10Z" fill="${chrome?trim:paint}" stroke="#111923" stroke-width="3"/>
    <path d="M${mirror-6} ${y-19}h21" stroke="#ecfaff" stroke-width="3"/>
    <g transform="translate(${left} ${y+2})">
     <path d="M-9 0H43L36 24H-9Z" fill="#6a1118" stroke="#140e10" stroke-width="3"/>
     <path d="M-5 5H35M-5 19H31" stroke="#ff3930" stroke-width="5"/><path d="M4 12H30" stroke="#ffb982" stroke-width="4"/>
    </g>
    <g transform="translate(${right} ${nose})">
     <path d="M-52 -4L10 3V24H-28Z" fill="url(#~metal)" stroke="#273243" stroke-width="3"/>
     <path d="M-39 2L5 6V16H-23Z" fill="#f3ffff"/>
     <path d="M-37 3l12 13" stroke="#ffac27" stroke-width="7"/>
     ${headlight}
     ${bmw?'<path d="M-12 0V20M-22 0V17" stroke="#434651" stroke-width="3"/>':''}
    </g>
    <path d="M0 ${bottom-19}H77V${bottom-4}H0Z M${right-42} ${bottom-20}h65v16h-65Z" fill="${trim}"/>
    <path d="M0 ${bottom-17}H74M${right-42} ${bottom-18}h66M146 ${bottom-5}H475" stroke="${light}" stroke-width="3"/>
    ${jeep?'<path d="M0 173H620" stroke="#24282b" stroke-width="13"/><path d="M200 182H420" stroke="url(#~metal)" stroke-width="6"/>':''}
    ${van?`<path d="M154 39V187H${pillar-12}V38M35 105H${pillar}" stroke="${dark}" stroke-width="3" fill="none"/><path d="M60 182H550" stroke="#333b40" stroke-width="7"/>`:''}
    ${kind==='fins'?'<path d="M0 93L292 156 572 123 230 176Z" fill="url(#~metal)"/><path d="M10 105L244 162" stroke="white" stroke-width="3"/>':''}
    ${kind==='limo'||kind==='lux'?'<path d="M18 167H592M14 114H599" stroke="url(#~metal)" stroke-width="4"/><path d="M421 126h22" stroke="#edc26c" stroke-width="5"/>':''}
    ${model===46?'<path d="M0 168H620V209H0Z" fill="#161c22"/>':''}
    ${kind==='muscle'||kind==='sport'?'<path d="M196 184L423 170 393 188 208 191Z" fill="#0b1219" opacity=".48"/>':''}
    ${model===49?'<path d="M404 105h68m-68 7h68m-68 7h68M100 149H542" stroke="#171e28" stroke-width="4"/>':''}
    <path d="M${right-30} ${bottom-12}h19" stroke="#ffcc5a" stroke-width="5"/>
    <path d="M${rear-55} ${y-4}h59M${front-15} ${y+2}h57" stroke="#fff" stroke-width="2" opacity=".62"/>
    ${model===38?'<path d="M584 113V168M590 114V170M596 114V171M602 116V172" stroke="url(#~metal)" stroke-width="4"/>':''}
    ${model===35?'<path d="M60 162h38m-38 6h38m-38 6h38" stroke="#242936" stroke-width="3"/>':''}
    ${model===49||model===34?'<path d="M187 170H430" stroke="#262725" stroke-width="13"/><path d="M230 172H385" stroke="#949995" stroke-width="4" stroke-dasharray="15 7"/>':''}
    ${model===29?'<path d="M157 133L237 167 196 199 M452 134L373 167 420 203" fill="none" stroke="url(#~metal)" stroke-width="5"/>':''}`;
}
