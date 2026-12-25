// Stripe, secondary paint, door inscription and roof equipment.
const editions = {
  post:      ['#10478e','#fff','ПОЧТА','mail'],
  taxi:      ['#151820','#ffd449','ТАКСИ','taxi'],
  bakery:    ['#bb4225','#ffebac','ПИРОЖКИ','basket'],
  dosaaf:    ['#f5f2d8','#204a8b','ДОСААФ','race'],
  gai:       ['#1259a7','#fff','ГАИ','beacon'],
  cassette:  ['#2c174f','#ff679c','STEREO','wave'],
  medic:     ['#d52426','#fff','СКОРАЯ  03','medic'],
  forest:    ['#15442f','#e3e1a6','ЛЕСНАЯ ОХРАНА','rack'],
  rally:     ['#c72f23','#ffcd37','05','race'],
  geology:   ['#344038','#ffce71','ГЕОЛОГИЯ','rack'],
  cab:       ['#151c21','#fff','24','taxi'],
  wedding:   ['#a82846','#fff4d8','СОВЕТ ДА ЛЮБОВЬ','rings'],
  kvass:     ['#793217','#ffea95','КВАС','barrel'],
  route:     ['#272d30','#ffe67e','66   ВОКЗАЛ','route'],
  dps:       ['#1858ba','#fff','ДПС','police'],
  bank:      ['#135334','#fff09c','ИНКАССАЦИЯ','secure'],
  turbo:     ['#063687','#93f8ff','08','race'],
  berry:     ['#6c153c','#ffacbd','ЯГОДА','wave'],
  service:   ['#164281','#fff','ГОСУСЛУГИ','service'],
  south:     ['#292c35','#ffd278','ЮГ  05','black'],
  black:     ['#15161b','#eed194','ГАЗ','beacon'],
  search:    ['#353533','#ffcd4f','ПОИСК','rack'],
  tv:        ['#16428e','#fff','ТВ  •  ЭФИР','dish'],
  sport:     ['#b82426','#fff','VESTA','race'],
  patrol:    ['#1256b4','#fff','ПОЛИЦИЯ','police'],
  rescue:    ['#183c84','#ff932b','МЧС','police'],
  pass:      ['#151823','#fff','TOUGE  86','black'],
  polar:     ['#e7ebed','#163877','СЕВЕР  01','rack'],
  star:      ['#123778','#fff','1961','cosmos'],
  parade:    ['#11131d','#fada86','ПАРАД','flag'],
  snow:      ['#1641bb','#f9e94e','555','race'],
  intercept: ['#272b31','#eeeeed','ПЕРЕХВАТ','police'],
  groupB:    ['#e43117','#36383e','4','race'],
  sakura:    ['#712043','#ff94bb','SAKURA','wave'],
  diplomat:  ['#221b1d','#edc389','ДИПЛОМАТ','flag'],
  trophy:    ['#292924','#ffbc36','4×4','rack'],
  signal:    ['#192139','#f8da93','СПЕЦСВЯЗЬ','secure'],
  phoenix:   ['#702114','#ffd652','07','wave'],
  guard:     ['#182c46','#d3e2f0','ОХРАНА','secure'],
  arctic:    ['#14486e','#a6ecff','АРКТИКА','rack'],
  convoy:    ['#101520','#a7bacd','КОРТЕЖ','beacon'],
  baikal:    ['#1a317b','#93f5ff','БАЙКАЛ','wave'],
  storm:     ['#202026','#fdc042','68','race'],
  tokyo:     ['#3d1755','#39fbf4','TOKYO','wave'],
  sheriff:   ['#eef1f3','#182636','SHERIFF','police'],
  space:     ['#161e60','#ffd044','КОСМОС','cosmos'],
  pace:      ['#221d26','#eee','SAFETY CAR','pace'],
  general:   ['#141620','#d7ad5f','ГЕНСЕК','flag'],
  president: ['#10161f','#ffdb95','ПРЕЗИДЕНТ','flag'],
  gos:       ['#102e65','#fff','ГОСГОНКИ','gos']
};

function equipment(kind,accent) {
  switch(kind) {
    case 'beacon':
    case 'medic':
    case 'secure':
      return `<path d="M-21 1H22" stroke="#1b2431" stroke-width="7"/>
        <path d="M-15 -3L-13 -21Q0 -27 13 -21L15 -3Z" fill="#1845be" stroke="#152553" stroke-width="2"/>
        <path d="M-10 -6L-8 -20H1V-6Z" fill="#52d7ff"/><path d="M-7 -18H10" stroke="#faffff" stroke-width="3"/>`;
    case 'pace':
    case 'police':
      return `<path d="M-43 0H43" stroke="#131926" stroke-width="10"/>
        <rect x="-54" y="-19" width="108" height="15" rx="4" fill="${kind==='pace'?'#ff8b16':'#165cdd'}" stroke="#121624" stroke-width="2"/>
        <path d="M0 -18H50V-5H0Z" fill="${kind==='pace'?'#ffbf18':'#e12636'}"/>
        <path d="M-49 -14H48" stroke="#fff" opacity=".8" stroke-width="4"/><path d="M-9 -12H9" stroke="#d7efff" stroke-width="13"/>`;
    case 'mail':
      return '<path d="M-65 0H65" stroke="#262931" stroke-width="8"/><rect x="-53" y="-25" width="57" height="22" rx="2" fill="#d08a50" stroke="#542f17" stroke-width="2"/><rect x="7" y="-16" width="40" height="13" fill="#f3bf80"/><path d="M-26 -24V-3M28 -17V-3" stroke="#ffdf94" stroke-width="7"/>';
    case 'route':
      return '<rect x="-42" y="-22" width="84" height="22" rx="3" fill="#201c16" stroke="#de9e36" stroke-width="2"/><text x="0" y="-4" text-anchor="middle" fill="#fff49e" font-size="20" font-family="Race,sans-serif">№ 66</text>';
    case 'taxi': 
      return `<path d="M-38 0L-30 -21H30L38 0Z" fill="#ffbc27" stroke="#201919" stroke-width="3"/>
        <path d="M-26 -13h50m-43 7h44" stroke="#191e23" stroke-width="7" stroke-dasharray="7 7"/>`;
    case 'dish':
      return '<path d="M-60 0H38M-13 0L18 -17" stroke="#151b1e" stroke-width="6"/><path d="M-35 -22Q-18 17 42 -8Z" fill="url(#~metal)" stroke="#333842" stroke-width="2"/>';
    case 'barrel':
      return '<rect x="-70" y="-26" width="139" height="26" rx="13" fill="#ecb532" stroke="#572d17" stroke-width="3"/><path d="M-50 -26V0M41 -26V0" stroke="#644532" stroke-width="7"/><path d="M-40 -20H35" stroke="#fff4b1" stroke-width="3"/>';
    case 'rack':
    case 'basket': 
      return `<rect x="-100" y="-19" width="121" height="18" fill="${accent}" rx="6"/>
        <path d="M-119 -4H87M-90 -22V1M-10 -22V1M-107 -18H67" fill="none" stroke="#1a2127" stroke-width="5"/>
        <path d="M-118 -6H86" stroke="#acbec4" stroke-width="2"/>
        <path d="M40 -11h36" stroke="#ffefb9" stroke-dasharray="10 3" stroke-width="10"/>`;
    case 'rings':
      return '<g stroke="#ffda62" fill="none" stroke-width="5"><circle cy="-13" cx="-10" r="13"/><circle cy="-13" cx="10" r="13"/></g>';
    default: return '';
  }
}

export function kit(key,roof,y) {
  if(!key)return {top:'',side:''};
  const [ink,accent,label,kind]=editions[key];
  const official=kind==='flag'||kind==='gos';
  const racing=kind==='race'||kind==='wave';
  const executive=official||['secure','black','beacon'].includes(kind)&&key!=='gai';
  const flag=official?`<path d="M530 ${y}l1 -71" stroke="#d7e1eb" stroke-width="4"/>
    <g transform="translate(472 ${y-69})"><path d="M0 0H56V36H0Z" fill="#fff"/><path d="M0 12H56V25H0Z" fill="#1644a2"/><path d="M0 24H56V36H0Z" fill="#e62731"/></g>`:'';
  const top=`<g transform="translate(265 ${roof})">${equipment(kind,accent)}</g>${flag}`;
  const title=`<text x="310" y="33" font-family="Race, sans-serif" font-size="${label.length>10?17:21}" text-anchor="middle" fill="${accent}" stroke="${ink}" stroke-width="1" paint-order="stroke">${label}</text>`;
  let side;
  if(racing){
    side=`<path d="M0 12L214 40 170 10 607 65 0 64Z" fill="${ink}"/>
      <path d="M5 8L296 47 172 4 496 55 440 53 239 22 330 52 5 18Z" fill="${accent}"/>
      ${kind==='race'?`<path d="M217 0H302L282 58H198Z" fill="white" stroke="${ink}" stroke-width="3"/>
        <text x="250" y="${label.length>3?36:43}" text-anchor="middle" font-family="Race, sans-serif" font-size="${label.length>3?19:36}" fill="#141619">${label}</text>
        <path d="M361 4h55m-60 7h55" stroke="${ink}" stroke-dasharray="7 7" stroke-width="7"/>`:
        `<path d="M0 24Q141 -23 272 27T592 20Q453 65 258 32T0 43Z" fill="${accent}"/>
         <g transform="translate(0 11)"><path d="M257 12H373L356 40H240Z" fill="${ink}"/>${title}</g>`}`;
  } else if(executive){
    side=`<path d="M8 3H603M15 54H609" stroke="${accent}" stroke-width="3"/>
      <path d="M241 12H379L370 39H232Z" fill="${ink}" stroke="${accent}" stroke-width="2"/>
      ${title}`;
  } else {
    side=`<path d="M0 8H620V42H0Z" fill="${ink}"/>
      <path d="M0 4H620M0 46H620" stroke="${accent}" stroke-width="3"/>${title}`;
  }
  if(kind==='taxi')side+=`<path d="M0 17H236M396 17H610M14 31H236M410 31H620" stroke="${accent}" stroke-width="14" stroke-dasharray="14 14"/>`;
  if(kind==='cosmos')side+='<path d="M190 -2L198 16H219L203 28 209 48 190 36 173 48 179 28 161 16H182Z" fill="#e63319" stroke="white" stroke-width="2"/>';
  if(kind==='medic')side+='<rect x="181" y="-63" width="68" height="49" fill="#fff"/><path d="M214 -57v38M195 -38h38" stroke="#de252b" stroke-width="14"/>';
  if(kind==='service'||kind==='gos')side+='<path d="M0 9H220L179 27H0ZM600 9H431L390 27H600Z" fill="#1658bd"/><path d="M0 27H179L142 44H0ZM600 27H390L363 44H600Z" fill="#da302b"/>';
  if(kind==='mail')side+='<path d="M208 14H241V36H208Z" fill="#fff"/><path d="M208 15L225 28 241 15" fill="none" stroke="#1c489e" stroke-width="3"/>';
  if(kind==='police'||kind==='beacon'){
    side+=`<path d="M204 12H228L226 28 216 36 206 28Z" fill="#eee2b4" stroke="#755419" stroke-width="2"/>
      <path d="M209 16H223L216 29Z" fill="#2251a1"/><path d="M209 20H223" stroke="#ef3942" stroke-width="3"/>`;
  }
  if(key==='sakura')side+='<path d="M127 5l10 8 12-6-4 14 9 10-16-2-9 10-1-14-13-7 12-2Z" fill="#fff1ee"/>';
  if(kind==='rack')side+=`<path d="M100 38L137 10 162 25 182 11 216 38Z" fill="${accent}"/>`;
  return {top,side:`<g transform="translate(0 ${y})">${side}</g>`};
}
