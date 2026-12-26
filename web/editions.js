// Stripe, secondary paint, door inscription and roof equipment.
const editions = {
  satellite:    ['#142d65','#ffe38c','СПУТНИК','orbit'],
  sprint:       ['#13222c','#ffcc2b','16','race'],
  eclipse:      ['#151327','#b499ff','ECLIPSE','orbit'],
  flame:        ['#6d1624','#ffd33d','ОГОНЬ','flame'],
  stereo:       ['#241546','#83f4ea','БИТ','equalizer'],
  ranger:       ['#153227','#f7c15d','ЕГЕРЬ','rack'],
  neva:         ['#153961','#f9f2cc','НЕВА','river'],
  synth:        ['#24173b','#5af6fa','SYNTH','equalizer'],
  breeze:       ['#0b3e50','#f6f2cc','BREEZE','river'],
  circuit:      ['#13356e','#ffcb50','30','race'],
  avalanche:    ['#123a78','#f0faff','ЛАВИНА','peaks'],
  charge:       ['#211d35','#ffdf28','EVO','bolt'],
  horizon:      ['#1c2358','#ff8896','SKYLINE','sunset'],
  sunset:       ['#432040','#ffd152','SUPRA','sunset'],
  detroit:      ['#27162d','#ffaf2c','DETROIT','skyline'],
  cobra:        ['#132d57','#fffdea','427','wings'],
  stuttgart:    ['#1c2030','#f5f7fb','911','checker'],
  lightning:    ['#221837','#ffff80','Z06','bolt'],
  monza:        ['#8b111d','#fff1cb','40','checker'],
  atom:         ['#151b24','#bfff4d','ATOM','orbit'],
  pizza:        ['#9d2529','#fff0ad','ПИЦЦА','pizza'],
  lighthouse:   ['#063b59','#fff3ae','МАЯК','river'],
  dacha:        ['#294d2c','#fff3b0','ДАЧА','luggage'],
  school:       ['#0756ab','#ffffff','АВТОШКОЛА','learner'],
  eightbit:     ['#302054','#77faff','8-BIT','pixel'],
  energy:       ['#0f3141','#5fffe7','ЭНЕРГИЯ','bolt'],
  rhythm:       ['#201737','#f589c7','РИТМ','equalizer'],
  caspian:      ['#093856','#7de4ee','КАСПИЙ','river'],
  lime:         ['#112f28','#ceff65','LIME','pixel'],
  vector:       ['#172035','#f9e384','ВЕКТОР','wings'],
  radio:        ['#42254c','#f9da82','РАДИО','dish'],
  aerowing:     ['#144786','#eaf5ff','АВИА','wings'],
  moscow:       ['#2f1e2c','#f2c783','МОСКВА','skyline'],
  premier:      ['#121c37','#fce5a4','ПРЕМЬЕР','flag'],
  ridge:        ['#283129','#ffedbe','ПЕРЕВАЛ','peaks'],
  tourist:      ['#154754','#ffe28c','ТУРИСТ','luggage'],
  fire:         ['#9d1c28','#fff6dc','ПОЖАРНАЯ','ladder'],
  expedition:   ['#212f30','#f5dd79','ЭКСПЕДИЦИЯ','rack'],
  senate:       ['#181d2b','#ffe0a4','СЕНАТ','flag'],
  nightshift:   ['#100f27','#83ceff','600','skyline'],
  blitz:        ['#132447','#f7da50','BLITZ','bolt'],
  berlin:       ['#111a2b','#f1bc83','BERLIN','skyline'],
  motorway:     ['#181b25','#ffe2a9','750','wings'],
  alps:         ['#18284a','#ff6544','ALPEN','peaks'],
  courier:      ['#3c2454','#ffb555','КУРЬЕР','mail'],
  mirage:       ['#31184e','#ff7d97','MIRAGE','sunset'],
  switchback:   ['#32303d','#ff993f','86','checker'],
  rotor:        ['#272033','#ffe076','ROTOR','orbit'],
  torch:        ['#271823','#ffa522','R/T','flame'],
  quarry:       ['#22272b','#ffbb21','КАРЬЕР','hazard'],
  soda:         ['#125549','#fff080','ЛИМОНАД','soda'],
  pixel:        ['#211947','#75ffef','PIXEL','pixel'],
  ski:          ['#143368','#ffe864','ЛЫЖНИК','skis'],
  delivery:     ['#392424','#ffea93','ДОСТАВКА','mail'],
  surf:         ['#113f5e','#ffe681','ВОЛНА','surf'],
  disco:        ['#200e39','#ff7fd8','ДИСКО','equalizer'],
  road:         ['#1c2834','#ffcd3a','ДОРОГИ','hazard'],
  port:         ['#17304f','#8de3ff','ПОРТ','river'],
  elbrus:       ['#183d62','#eaf8ff','ЭЛЬБРУС','skis'],
  riviera:      ['#1c1944','#ffee89','RIVIERA','sunset'],
  arcade:       ['#24154a','#ff8cc3','ARCADE','pixel'],
  marathon:     ['#232338','#ffda5b','42','checker'],
  typhoon:      ['#1b2639','#66ffe3','TYPHOON','bolt'],
  coast:        ['#46204a','#ff9270','ЗАКАТ','sunset'],
  ring:         ['#114190','#ff4b40','01','race'],
  brigade:      ['#792025','#fff6e1','01','ladder'],
  comet:        ['#192550','#ffe074','COMET','orbit'],
  nitro:        ['#261923','#ffb341','NITRO','flame'],
  metro:        ['#111331','#66f5ff','METRO','skyline'],
  glacier:      ['#122453','#f4fdff','GLACIER','peaks'],
  arrow:        ['#841b25','#fff5a6','F40','wings'],
  prairie:      ['#321830','#ffd395','PRAIRIE','sunset'],
  volt:         ['#202429','#fdff8a','VOLT','bolt'],
  capital:      ['#171731','#ebb557','СТОЛИЦА','skyline'],
  strato:       ['#0c2253','#fff6c7','STRATO','wings'],
  nova:         ['#180936','#f8a4ff','NOVA','orbit'],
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
    case 'luggage':
      return `<path d="M-104 0H101" stroke="#182231" stroke-width="6"/>
        <rect x="-78" y="-25" width="93" height="23" rx="5" fill="#ab5528" stroke="#38271e" stroke-width="3"/>
        <rect x="17" y="-20" width="58" height="18" rx="7" fill="${accent}" stroke="#1b3745" stroke-width="3"/>
        <path d="M-61 -24V-3M-5 -24V-3M44 -20V-3" stroke="#f7c571" stroke-width="6"/>`;
    case 'skis':
      return `<path d="M-43 0V-18M55 0V-18" stroke="#252934" stroke-width="8"/>
        <path d="M-142 -13H119Q139 -13 146 -25M-143 -6H123Q144 -6 151 -18" fill="none" stroke="${accent}" stroke-width="5"/>`;
    case 'surf':
      return `<path d="M-58 0V-12M59 0V-12" stroke="#20252c" stroke-width="8"/>
        <path d="M-131 -11Q-161 -22 -74 -22Q95 -28 158 -14Q63 -2 -131 -11Z" fill="${accent}" stroke="#164258" stroke-width="3"/>
        <path d="M-60 -23V-9M60 -23V-8" stroke="#d95029" stroke-width="6"/>`;
    case 'ladder':
      return `<path d="M-114 -3H137M-114 -18H137" stroke="#1a2431" stroke-width="7"/>
        <path d="M-114 -3H137M-114 -18H137" stroke="#d9e3ed" stroke-width="3"/>
        <path d="M-110 -11H134" stroke="#98abbc" stroke-dasharray="5 15" stroke-width="12"/>`;
    case 'hazard':
      return `<rect x="-35" y="-17" width="70" height="17" rx="5" fill="#f58911" stroke="#272635" stroke-width="3"/>
        <path d="M-26 -11H26" stroke="#fff4b1" stroke-width="5"/>`;
    case 'learner':
      return `<path d="M-25 0L0 -30 25 0Z" fill="#fff" stroke="#dc2929" stroke-width="4" stroke-linejoin="round"/>
        <text y="-4" text-anchor="middle" font-family="Race,sans-serif" font-size="17">У</text>`;
    case 'pizza':
      return `<path d="M-44 0L-37 -22Q0 -32 37 -22L44 0Z" fill="#a82923" stroke="#45251b" stroke-width="3"/>
        <path d="M-20 -19Q0 -25 20 -19L0 -3Z" fill="${accent}"/>
        <circle cx="-6" cy="-16" r="3" fill="#d04524"/><circle cx="5" cy="-12" r="3" fill="#d04524"/>`;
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

function themedSide(kind, ink, accent, title) {
  const panel = `<path d="M56 9H559L516 45H85Z" fill="${ink}"/>`;
  const plaque = `<path d="M246 8H388L373 43H231Z" fill="${ink}" stroke="${accent}" stroke-width="2"/>${title}`;
  switch (kind) {
    case 'orbit':
      return `<path d="M48 54Q165 -15 315 7T588 8L533 42Q414 57 306 44T48 54" fill="${ink}"/>
        <path d="M110 32Q180 -2 310 5T530 26M113 47Q248 26 401 47" fill="none" stroke="${accent}" stroke-width="3"/>
        <g transform="translate(213 22) rotate(-23)">
          <circle r="17" fill="${accent}"/><path d="M-14 3Q-3 15 13 3Q5 21 -10 13Z" fill="${ink}"/>
          <ellipse rx="32" ry="7" stroke="${ink}" stroke-width="6" fill="none"/>
          <ellipse rx="32" ry="7" stroke="#fff" stroke-width="2.5" fill="none"/>
        </g><path d="M410 5l4 14 13 3-13 3-4 13-4-13-13-3 13-3Z M443 12l2 5 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="${accent}"/>${title}`;
    case 'wings':
      return `<path d="M35 0L295 17 572 0 386 51H221Z" fill="${ink}"/>
        <path d="M111 9L310 25 511 9 310 35Z M161 24L310 38 462 24 310 49Z" fill="${accent}"/>${plaque}`;
    case 'checker':
      return `${panel}<path d="M96 16H522M108 28H505M96 40H519" stroke="${accent}" stroke-dasharray="12 12" stroke-width="12"/>
        <path d="M129 53H446" stroke="${ink}" stroke-width="5"/>${plaque}`;
    case 'flame':
      return `<path d="M546 0Q453 65 398 17Q355 -9 304 21C231 45 235 -23 101 12Q161 9 169 34Q208 66 284 47C366 24 346 80 546 29Z" fill="${ink}"/>
        <path d="M515 18Q432 55 401 28T291 35C222 65 222 0 140 16Q198 15 221 40T316 38Q359 15 397 40T515 18" fill="${accent}"/>${plaque}`;
    case 'bolt':
      return `<path d="M34 59L267 3H454L401 23 583 -4 327 59H143L224 29Z" fill="${ink}"/>
        <path d="M89 47L302 -1 223 35 524 8 321 59 397 24Z" fill="${accent}"/>${plaque}`;
    case 'skis':
    case 'peaks':
      return `<path d="M37 50L184 6 205 18 250 -6 367 34 416 0 550 52Z" fill="${ink}"/>
        <path d="M149 24L184 6 205 18 186 14 176 21 175 15Z M195 27L250 -6 301 12 253 6 235 16 237 8Z M367 34L416 0 472 23 421 13 411 22 407 14Z" fill="#fff"/>
        <path d="M120 45H489" stroke="${accent}" stroke-width="5"/>${plaque}`;
    case 'skyline':
      return `<path d="M69 51V30H137V11H167V30H185V4H202V-4H207V4H216V18H253V8H365V21H400V-5H406V3H424V29H438V9H463V24H540V51Z" fill="${ink}"/>
        <path d="M142 19H165M142 26H165M191 13H214M191 21H214M192 29H215M405 14H424M405 22H424M444 17H463M443 24H463" stroke="${accent}" stroke-width="4" stroke-dasharray="4 4"/>
        <path d="M108 45H509" stroke="${accent}" stroke-width="3"/>${title}`;
    case 'sunset':
      return `${panel}<circle cx="210" cy="21" r="26" fill="${accent}"/>
        <path d="M180 20H240M180 26H240M180 32H240M180 38H240" stroke="${ink}" stroke-width="3"/>
        <path d="M62 50L153 31 204 45 258 26 345 45 434 18 537 51Z" fill="${ink}"/>
        <path d="M101 52H498M373 34L461 13 522 25" stroke="${accent}" stroke-width="4" fill="none"/>${title}`;
    case 'equalizer': {
      const bars = [14,27,19,37,48,21,30,17,40,25,11].map((h,i) =>
        `<rect x="${111+i*12}" y="${47-h}" width="8" height="${h}"/>`).join('');
      return `${panel}<g fill="${accent}">${bars}<g transform="translate(620 0) scale(-1 1)">${bars}</g></g>${title}`;
    }
    case 'pixel':
      return `${panel}<g fill="${accent}"><path d="M119 4h16v16h-16zM146 20h15v15h-15zM167 2h10v10h-10zM400 15h18v18h-18zM430 2h12v12h-12zM454 21h11v11h-11z"/>
        <path d="M190 13h8V5h8v8h8V5h8v8h8v8h8v15h-8v-7h-8v8h-24v-8h-8v7h-8V21h8z"/>
        <path d="M198 20h8v7h-8zM214 20h8v7h-8z" fill="${ink}"/></g>${title}`;
    case 'surf':
    case 'river':
      return `<path d="M68 45Q180 -8 308 9T555 5L485 47H67Z" fill="${ink}"/>
        <path d="M80 49Q156 38 185 15Q209 -5 234 9Q201 8 213 28Q219 36 250 38Q210 50 190 31Q163 51 80 49M352 47Q446 11 509 29Q422 30 398 48Z" fill="${accent}"/>${title}`;
    case 'hazard':
    case 'ladder':
      return `${panel}<path d="M84 26H557" stroke="${accent}" stroke-width="28" stroke-dasharray="15 14" transform="skewX(-26)"/>${plaque}`;
    case 'soda':
      return `${panel}<g transform="translate(206 23)"><circle r="22" fill="${accent}" stroke="#fff" stroke-width="3"/>
        <path d="M0 -21V21M-21 0H21M-15 -15L15 15M-15 15L15 -15" stroke="#fff" stroke-width="3"/></g>
        <g fill="none" stroke="${accent}" stroke-width="3"><circle cx="405" cy="30" r="10"/><circle cx="425" cy="12" r="7"/><circle cx="446" cy="28" r="5"/></g>${title}`;
    default:
      return '';
  }
}

export function kit(key,roof,y) {
  const [ink,accent,label,kind]=editions[key];
  const official=kind==='flag'||kind==='gos';
  const racing=kind==='race'||kind==='wave';
  const executive=official||['secure','black','beacon'].includes(kind)&&key!=='gai';
  const flag=official?`<path d="M530 ${y}l1 -71" stroke="#d7e1eb" stroke-width="4"/>
    <g transform="translate(472 ${y-69})"><path d="M0 0H56V36H0Z" fill="#fff"/><path d="M0 12H56V25H0Z" fill="#1644a2"/><path d="M0 24H56V36H0Z" fill="#e62731"/></g>`:'';
  const top=`<g transform="translate(265 ${roof})">${equipment(kind,accent)}</g>${flag}`;
  const title=`<text x="310" y="33" font-family="Race, sans-serif" font-size="${label.length>10?17:21}" text-anchor="middle" fill="${accent}" stroke="${ink}" stroke-width="1" paint-order="stroke">${label}</text>`;
  let side=themedSide(kind,ink,accent,title);
  if(side) return {top,side:`<g transform="translate(0 ${y})">${side}</g>`};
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
