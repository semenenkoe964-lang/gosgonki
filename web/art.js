import {fleet, finishBody} from './fleet.js';
import {kit} from './editions.js';
import {profiles, coachwork} from './models.js';
// Original side elevations. Each instance has its own paint, clipping and chrome gradients.
export const paints = ['#67b9de','#393e4b','#d83b36','#e89928','#70a871','#ccd1d9','#7756b6','#f3eee1','#20242d','#ffbf18'];
export const paintNames = ['Небесный','Графит','Вишня','Янтарь','Мята','Серебро','Фиолетовый','Слоновая кость','Чёрный','Лимон'];
const shapes = [
  'M43 198 Q36 172 44 131 Q48 115 79 110 L121 92 L173 46 Q190 30 217 27 Q297 17 355 29 Q384 34 405 60 L450 112 530 121 Q566 126 573 146 L575 199 549 212 63 212Z',
  'M25 201 L26 154 52 62 Q55 48 69 47 L284 44 Q308 44 321 52 L415 122 564 136 Q585 139 589 151 L590 200 567 212 43 212Z',
  'M16 199 20 154 Q21 137 42 129 L166 109 Q257 44 350 57 Q391 60 461 121 Q563 124 586 155 Q603 174 603 206 L579 215 54 215Z'
];
const centers=[[143,479],[135,487],[136,490]];
const radii=[47,45,51];
const belt=[131,137,142];
for(const [x,x2,r,y,tail,doors,outline] of profiles) {
  centers.push([x,x2]);
  radii.push(r);
  belt.push(y);
  const truck=r===56;
  shapes.push(outline+(truck?' L578 190 44 190Z':' L600 203 579 214 42 214 19 201Z'));
}
for(const [rear,front,r,y,,,,,,outline] of fleet) {
  centers.push([rear,front]);
  radii.push(r);
  belt.push(y);
  shapes.push(outline);
}
let serial=0;
function shade(hex,k) {
  return 'rgb('+[1,3,5].map(i=>{
    const v=parseInt(hex.slice(i,i+2),16);
    return Math.round(k<0?v*(1+k):v+(255-v)*k);
  }).join(',')+')';
}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const gradient=(id,stops,xy='')=>'<linearGradient id="~'+id+'" '+(xy||'x2="0" y2="1"')+'>'+
  stops.map(([offset,color])=>'<stop offset="'+offset+'%" stop-color="'+color+'"/>').join('')+'</linearGradient>';
function wheel(x,r,kind,sport) {
  const spokes=[8,5,10,6][kind];
  const face=kind===0&&!sport?
  `<circle r="30" fill="url(#~metal)" stroke="#14191c" stroke-width="2"/>
   <circle r="26" fill="#22292d"/>${repeat(10,i=>`<path d="M-5 -24H5L3 -15H-3Z" fill="#c7c8bd" transform="rotate(${i*36})"/>`)}
   <circle r="20" fill="url(#~hub)" stroke="#c0c6c6" stroke-width="2"/>
   <circle r="15" fill="none" stroke="#424c50"/><circle r="11" fill="url(#~hub)" stroke="#ecebe4"/>`:
  `<circle r="37" fill="url(#~metal)"/><circle r="34" fill="#131619"/><circle r="28" fill="#67686b" stroke="#22242c" stroke-width="2"/>
   <circle r="23" fill="none" stroke="#333" stroke-width="2" stroke-dasharray="2 4"/>
   <rect x="-28" y="-10" width="11" height="22" rx="4" fill="#de3c22"/>
   ${repeat(spokes,i=>`<path transform="rotate(${i*360/spokes})" d="M-5 -2L-3 -34H${kind===1?10:4}L4 0Z" fill="${kind===3?'#d69843':kind===2?'#555963':'url(#~metal)'}" stroke="#151b24" stroke-width="1"/>`)}
   <circle r="10" fill="url(#~metal)"/><circle r="6" fill="#222831"/>`;
  return `<g transform="translate(${x} ${252-r}) scale(${r/48})">
    <circle r="48" stroke="#07090b" fill="url(#~rubber)"/><circle r="43" fill="none" stroke="#585754" stroke-opacity=".46"/>
    <circle r="45" fill="none" stroke="#45484c" stroke-dasharray="2 3" opacity=".5"/>
    <circle r="39" fill="none" stroke="#0a0c0e" stroke-width="2"/>${face}
    <circle r="${kind===0&&!sport?30:37}" fill="none" stroke="#d3e2e8" stroke-width="1.5"/>
    <path d="M-32 -29A43 43 0 0 1 32 -29" fill="none" stroke="#f3f8ff" stroke-width="2" opacity=".42"/>
    ${repeat(5,i=>`<circle cy="-7.5" r="1.45" fill="#171c23" stroke="#aab3bc" stroke-width=".6" transform="rotate(${i*72})"/>`)}
    </g>`;
}
const glass=`<path d="M100 39L192 35 130 126 74 126Z M213 36H226L165 126H156Z M357 34L387 44 332 129H280Z" opacity=".14" fill="#eaf9ff"/>
  <path d="M153 124V108Q156 91 172 93H213Q218 94 222 103V126M310 128L304 103H291Q281 101 293 81L304 78Q320 78 318 99L327 116V130" fill="#101820" opacity=".8"/>
  <path d="M372 123L391 108M382 100L399 118" fill="none" stroke="#101820" stroke-width="6" stroke-linecap="round"/>`;
function shell(i,light,dark,paint) {
  if(i>=20)return finishBody(i,light,dark,paint,glass);
  if(i>=3)return coachwork(i,light,dark,paint,glass);
  if(i===0)return `
    <path d="M44 145Q160 125 445 130L573 143 565 134 440 118 92 116Z" fill="${light}" opacity=".57"/>
    <path d="M84 114Q114 111 143 86L190 43Q210 25 356 33L391 49 351 31 204 31 179 42 116 93Z" fill="#fff" opacity=".55"/>
    <path d="M111 111L177 51 149 92 135 108Z M371 40Q394 48 413 67L449 113H438Z" fill="url(#~glass)" stroke="${dark}" stroke-width="3"/>
    <path d="M263 124L266 39Q343 33 370 47Q394 57 426 111L429 184Q428 199 411 200L269 201Q259 201 259 191Z" fill="none" stroke="${dark}" stroke-width="2"/>
    <path d="M261 117L266 116 263 199" fill="none" stroke="${light}"/>
    <g fill="#121c26" stroke="#b1babd" stroke-width="3">
     <path d="M156 105Q173 74 198 55Q209 47 251 46V111H162Q155 111 156 105Z"/>
     <path d="M274 45Q325 41 357 47Q378 50 410 106Q413 111 405 111H275Z"/>
    </g>
    <path id="~panes" d="M162 105Q201 49 214 55L246 51 245 106Z M280 50Q333 45 355 52Q374 56 404 106H280Z" fill="url(#~glass)"/>
    <clipPath id="~windows"><use href="#~panes"/></clipPath><g clip-path="url(#~windows)">${glass}</g>
    <path d="M369 57L369 108M198 58L172 101" stroke="#e0e5e3" stroke-width="3"/>
    <path d="M47 125Q184 115 409 119L557 131" fill="none" stroke="#fafffd" stroke-width="2" opacity=".85"/>
    <path d="M43 136L158 128 430 127 554 137" stroke="${dark}" stroke-width="2" fill="none"/>
    <path d="M50 132L157 125H430L555 134" stroke="url(#~metal)" stroke-width="4" fill="none"/>
    <g transform="translate(194 137) skewX(-11)">
     <rect width="56" height="28" rx="5" fill="${dark}" stroke="${light}" stroke-width="2"/>
     ${repeat(9,j=>`<path d="M${5+j*5.7} 3v22" stroke="${light}" stroke-width="2"/>`)}
    </g>
    <rect x="368" y="130" width="29" height="6" rx="3" fill="url(#~metal)" stroke="${dark}"/>
    <path d="M418 125L399 102" stroke="#0b1417" stroke-width="5"/><path d="M418 124L400 101" stroke="#e6edef" stroke-width="2"/>
    <ellipse cx="399" cy="101" rx="11" ry="7" fill="url(#~metal)" stroke="#0e1219"/>
    <path d="M541 131Q575 122 577 148L572 162 538 164Z" fill="${paint}"/>
    <ellipse cx="572" cy="143" rx="9" ry="17" fill="url(#~metal)" stroke="#54545a"/>
    <ellipse cx="576" cy="142" rx="5" ry="13" fill="#fff5c9"/>
    <rect x="562" y="164" width="14" height="7" rx="3" fill="#ff8716" stroke="#5d2f12"/>
    <rect x="39" y="141" width="12" height="33" rx="5" fill="#ae1610" stroke="#c8d6dd" stroke-width="3"/>
    <path d="M40 143H49V153H40Z" fill="#ff6a0a"/>
    <path d="M196 201H425" stroke="url(#~metal)" stroke-width="6"/>
    <g fill="url(#~metal)" stroke="#313941" stroke-width="1.5">
      <rect x="27" y="181" width="51" height="14" rx="6"/><rect x="546" y="182" width="43" height="14" rx="5"/>
      <rect x="44" y="176" width="9" height="26" rx="3"/><rect x="566" y="177" width="9" height="27" rx="3"/>
    </g>
    <path d="M75 143Q141 128 200 138M446 122Q524 126 550 142" stroke="${light}" fill="none" stroke-width="2"/>
  `;
  if(i===1)return `
    <path d="M22 139H436L576 147 565 136 421 120 25 122Z" fill="${light}" opacity=".58"/>
    <path d="M31 117L56 52H278Q307 52 320 60L403 121Z" fill="#121921" stroke="${dark}" stroke-width="3"/>
    <path id="~panes" d="M46 111L68 59H190V112Z M211 59L278 59Q299 59 313 65L382 115H211Z" fill="url(#~glass)"/>
    <clipPath id="~windows"><use href="#~panes"/></clipPath><g clip-path="url(#~windows)">${glass}</g>
    <path d="M47 110L68 59H190M211 59H282L305 62" fill="none" stroke="#d7e5ed" stroke-width="2"/>
    <path d="M199 50V201H398L403 121 314 53Z" fill="none" stroke="${dark}" stroke-width="2"/>
    <path d="M360 122L363 103H387Q396 104 391 116L374 119 373 124Z" fill="#161c22"/>
    <path d="M360 105H386" stroke="#fff" opacity=".6" stroke-width="2"/>
    <path d="M33 126L415 129M416 125L569 141" fill="none" stroke="${light}" stroke-width="3"/>
    <rect x="211" y="133" width="34" height="8" rx="2" fill="#1e2228"/>
    <path d="M215 135H242" stroke="#666e77" stroke-width="2"/>
    <path d="M32 170H584" stroke="#13171e" stroke-width="13"/><path d="M32 166H584" stroke="#6b6672" stroke-width="2"/>
    <path d="M31 44H130V53H31Z" fill="#1e2226"/>
    <path d="M26 133L68 132 64 163 25 163Z" fill="#a01617" stroke="#15171e" stroke-width="4"/><path d="M29 135H65L64 144H28Z" fill="#f57b32"/>
    <path d="M567 142L589 144 592 163H566Z" fill="url(#~metal)" stroke="#232327" stroke-width="3"/>
    <path d="M13 176H88V205H14Z M532 171H601V202H528Z M185 201H440V215H185Z" fill="#191c23"/>
    <path d="M14 181H84M540 177H599" stroke="#737179" stroke-width="2"/>
    <path d="M556 182H585V189H556Z" fill="#f7ad52"/>
  `;
  return `
    <path d="M158 121Q281 42 353 63Q379 65 452 121H459Q406 113 376 142L348 192Q331 213 284 213H182Q164 145 77 143Z" fill="${dark}"/>
    <path d="M167 121Q276 46 348 63Q378 65 442 122Z" fill="#10171e"/>
    <path id="~panes" d="M217 115Q289 56 351 71Q373 74 421 116L220 119Z" fill="url(#~glass)"/>
    <clipPath id="~windows"><use href="#~panes"/></clipPath><g clip-path="url(#~windows)">${glass}</g>
    <path d="M349 58Q289 42 239 90C184 147 190 201 244 206L373 202" fill="none" stroke="#e2eced" stroke-width="5"/>
    <path d="M233 128L392 125 373 157Q359 196 326 197L255 198Q212 198 233 128Z" fill="url(#~paint)" stroke="${dark}" stroke-width="2"/>
    <path d="M220 125L208 134Q201 176 238 195Z" fill="#080d12"/>
    <path d="M355 197Q387 134 449 129L557 145" fill="none" stroke="${light}" stroke-width="4"/>
    <path d="M191 207H431L427 217H184Z M531 208L607 200 608 218H533Z" fill="#121a20"/>
    <path d="M569 155Q586 151 597 171L568 166Z" fill="#f9f9ee" stroke="#55545d" stroke-width="2"/>
    <path d="M545 176L593 181 595 196 566 200Z" fill="#11161b"/>
    <path d="M21 136L63 137 56 149 17 150Z" fill="#a3000b" stroke="#120e12" stroke-width="3"/>
    <path d="M33 169L74 184 69 210H15Z" fill="#131820"/>
    <rect x="378" y="105" width="31" height="13" rx="6" fill="${paint}" stroke="#131722" stroke-width="2"/>
    <rect x="253" y="133" width="26" height="5" rx="2" fill="url(#~metal)"/>
  `;
}
function vinyl(kind,x,y) {
  const options=['',`<path d="M20 0H553" stroke="#fff" stroke-width="11"/><path d="M20 9H553" stroke="#fff" stroke-width="3"/>`,
    `<path d="M15 -8L333 1 270 -12 515 -2 350 -1 405 8Z" fill="#25252b"/><path d="M144 -6L290 0 224 -13 385 -6 261 -6 338 4Z" fill="#f5c032"/>`,
    `<circle cx="316" cy="11" r="26" fill="#f5efdf" stroke="#292729" stroke-width="2"/><text x="316" y="24" font-size="35" text-anchor="middle" font-family="Race, sans-serif" fill="#1a1f2c">66</text>`,
    `<path d="M30 19H558" stroke="#1b2025" stroke-width="19"/><path d="M50 14H558M60 24H558" stroke="white" stroke-width="9" stroke-dasharray="10 10"/>`,
    `<path d="M36 17Q120 -15 320 22Q440 28 563 -20L552 1Q444 51 324 34Q203 3 36 26Z" fill="#ffdd54"/><path d="M36 16Q120 -18 320 20Q440 26 565 -23" stroke="#e74936" stroke-width="7" fill="none"/>`];
  return `<g transform="translate(${x} ${y})">${options[kind]}</g>`;
}
export function car({body:model,edition},style) {
  const [color,rim,decal,wing,low,tint,neon,scoop]=String(style).padStart(8,'0').split('').reverse().map(Number);
  const base=paints[color],light=shade(base,.63),dark=shade(base,-.58);
  const r=radii[model],xs=centers[model], cy=252-r;
  const body=shapes[model];
  const defs=gradient('paint',[[0,light],[8,base],[37,shade(base,-.14)],[46,light],[50,base],[66,shade(base,-.12)],[83,shade(base,-.39)],[92,base],[98,dark],[100,'#191a1c']])+
    gradient('glass',[[0,'#a6bdc9'],[34,'#5d757f'],[58,'#283f50'],[100,'#152633']])+
    gradient('metal',[[0,'#fff'],[34,'#b5c5ce'],[50,'#3f505a'],[74,'#a0a5a9'],[91,'#f8f6ea'],[100,'#515964']])+
    gradient('rubber',[[0,'#1b1b1d'],[42,'#393b3e'],[68,'#131516'],[100,'#06080b']]);
  const offset=low*5;
  const profile=fleet[model-20];
  const tail=profile?profile[4]:model<3?[104,51,127][model]:profiles[model-3][4];
  const neonColor=['','#32dfff','#da58ff','#6aff6d','#ff4639'][neon];
  const roof=profile?profile[5]:[27,44,57,44,53,27,51,60,78,56,51,54,66,69,64,87,64,80,77,85][model];
  const {top,side}=edition?kit(edition,roof,belt[model]):{top:'',side:''};
  const hood=profile?profile[7]:[117,128,123,115,126,109,115,134,135,123,117,122,130,136,125,133,132,143,141,148][model];
  const classic=[0,3,5,6,20,21,22,23,30,31,32,33,34,35,36].includes(model);
  const height=profile?.[8]==='jeep'?9:model===35?13:model===36?19:model===5?5:30;
  const stripeLeft=model===20?113:model===35?86:71;
  const stripeRight=model===20?480:model===34?498:model===35?518:539;
  const svg=`<svg viewBox="0 0 620 270" class="car" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
   <defs>${defs}
   <radialGradient id="~hub" cx=".35" cy=".2"><stop stop-color="#f8ffff"/><stop offset=".64" stop-color="#a4b9c9"/><stop offset=".68" stop-color="#313a40"/><stop offset="1" stop-color="#ecdbb9"/></radialGradient>
   <radialGradient id="~shadow"><stop stop-opacity=".95"/><stop offset=".75" stop-opacity=".65"/><stop offset="1" stop-opacity="0"/></radialGradient>
   ${neon?`<radialGradient id="~glow"><stop stop-color="${neonColor}"/><stop offset="1" stop-color="${neonColor}" stop-opacity="0"/></radialGradient>`:''}
   <clipPath id="~body"><path d="${body}"/></clipPath>
   </defs>
   <ellipse cx="310" cy="246" rx="304" ry="21" fill="url(#~shadow)"/>
   ${neon?`<ellipse cx="310" cy="245" rx="275" ry="20" fill="url(#~glow)"/><rect x="178" y="${217+offset}" width="260" height="4" fill="${neonColor}"/>`:''}
   <rect x="69" y="184" width="472" height="${height+offset}" fill="#101317"/>
   <g transform="translate(0 ${offset})">
   ${model===18&&!wing?`<path d="M24 134V80H121L114 88H52L60 133Z" fill="${base}" stroke="#14181e" stroke-width="2"/>`:''}
   ${wing?`<g transform="translate(${model===20?52:0} ${Math.max(39,tail)})"><path d="M52 22L35 -${wing*14}H49L67 19Z" fill="#141b24"/><path d="M17 -${wing*14}h79l-6 -7H18Z" fill="${wing===1?base:'#171c24'}" stroke="#191d23" stroke-width="2"/></g>`:''}
   <path d="${body}" stroke="#14171b" stroke-width="3" fill="url(#~paint)"/>
   <g clip-path="url(#~body)">
    <path d="M0 175Q353 220 614 168V201H0Z" fill="#fff" opacity=".09"/>
    <path d="M68 96L240 34 175 131 51 159Z M240 132L324 20H378L295 132Z" fill="#fff" opacity=".07"/>
   </g>
   ${model<3?shell(model,light,dark,base):`<g clip-path="url(#~body)">${shell(model,light,dark,base)}</g>`}
   ${tint?`<rect width="620" height="160" clip-path="url(#~windows)" opacity="${tint===1?.4:.84}" fill="#030919"/>`:''}
   ${scoop?`<g transform="translate(${model===20?416:model===19?505:449} ${hood})">
   <path d="M0 3L48 -${scoop*10}H67L74 8Z" fill="${base}" stroke="${dark}" stroke-width="2"/>
   <path d="M50 -${scoop*10-3}H65L70 2H50Z" fill="#151922"/><path d="M5 2L48 -${scoop*10-1}" stroke="${light}" stroke-width="2"/></g>`:''}
   <g clip-path="url(#~body)">
    ${side?`<clipPath id="~stripe"><path d="M${stripeLeft} 0H${stripeRight}L${stripeRight+15} 234H${stripeLeft-12}Z"/></clipPath>
    <g clip-path="url(#~stripe)">${side}</g>
    <g transform="translate(0 ${belt[model]+47}) scale(1 .56)">${vinyl(decal,0,0)}</g>`:vinyl(decal,0,belt[model]+17)}
    <path d="M${xs[0]+r} 202H${xs[1]-r}" stroke="#0f1822" opacity=".7" stroke-width="3"/>
    <path d="M2 ${belt[model]+3}Q310 ${belt[model]-5} 614 ${belt[model]+6}" stroke="#fff" opacity=".39" stroke-width="2" fill="none"/>
    <path d="M23 201Q321 211 601 199" fill="none" stroke="#fff" opacity=".32" stroke-width="2"/>
    ${xs.map(x=>`<circle cx="${x}" cy="${cy-offset}" r="${r+6}" fill="#0b0c0f" stroke="${dark}" stroke-width="6"/>
      <path d="M${x-r-9} ${cy-offset}a${r+9} ${r+9} 0 0 1 ${2*r+18} 0" fill="none" stroke="${model===1?'#333640':light}" stroke-width="${model===1?10:3}"/>`).join('')}
   </g>
   ${top}
   </g>
   ${xs.map(x=>wheel(x,r,rim,!classic)).join('')}
  </svg>`;
  return svg.replaceAll('~','v'+(++serial)+'-');
}
