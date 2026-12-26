import {enabled, enableAudio, play, toggleSound} from './sound.js';
import {car as drawCar, paints, paintNames} from './art.js';

const $ = id => document.getElementById(id);
const money = x => x.toLocaleString('ru-RU');
const icons={
  garage:'M2 21V8L12 3l10 5v13M6 21V10h12v11M6 14h12M6 18h12',
  parts:'M4 3l17 17-2 2L2 5V2zm9 6 3-3c-1-3 2-5 5-4l-3 3 2 2 3-3c1 3-1 6-5 6l-2 2m-6 3-6 7-2-2 6-7',
  shop:'M3 11l2-6h14l2 6M2 12l2-2h16l2 2v6H2zM2 18v2h3v-2m14 0v2h3v-2M5 14h2m10 0h2',
  stats:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2c0 5 1 7 5 7m11-7h4c0 5-1 7-5 7M12 15v5m-5 1h10',
  style:'M3 3h14v6H3zM18 6h3v6h-9v3m-2 0h4v7h-4z',
  next:'M9 5l7 7-7 7',close:'M5 5l14 14M5 19 19 5',down:'M5 9l7 7 7-7',
  power:'M6 7h3V5h6v2h2v3h3l2-2v10l-2-2h-3v3H9l-3-3H4V8h2M1 9v7m0-4h3m5-9h6',
  wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 6v12m-5-9 10 6M7 15l10-6',
  gauge:'M3 18a10 10 0 1 1 18 0H3zm9-4 5-6M5 13h1m1-5 1 1m4-4v1',
  fuel:'M3 21V3h11v18m-13 0h15M6 6h5v5H6zm8 7h2q2 0 2 2v2a2 2 0 0 0 4 0V8l-4-4m4 7h-3V7',
  bonus:'M3 12v9h18v-9M2 8h20v4H2zm10 0v13m0-13C3 9 3 3 7 3q3 0 5 5c9 1 9-5 5-5q-3 0-5 5',
  profile:'M5 19h15l1-5H11l1-5h10C17-4 0 2 3 14zm9-9h6l1 3H13zM7 12v1',
  rating:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  bolt:'M13 2 4 14h7l-1 8 10-13h-8z',
  intake:'M3 6h14v4H3zm3 6v5q0 3 4 3h10v-4h-9v-4M2 4v8m17-8v8',
  cooling:'M3 5h18v15H3zm3 4h12M6 12h12M6 15h12M8 3h8',
  spring:'M12 2v3M5 6l14-2M5 10l14-2M5 14l14-2M5 18l14-2M12 18v4',
  clutch:'M12 22A10 10 0 1 0 12 2a10 10 0 1 0 0 20M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8M12 4v1m0 14v1M4 12h1m14 0h1',
  turbo:'M21 3H11a9 9 0 1 0 9 9L18 8h3zM15 12a4 4 0 1 0-4 4M21 2v7',
  sound:'M3 9H7L13 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
  mute:'M3 9H7L13 4V20L7 15H3ZM16 9L22 15M22 9L16 15',
  plus:'M4 12h16M12 4v16'
};
const icon = key => key==='races'?'<img src="icon.svg" class="icon" alt="">':`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const coin = n => `<span class="currency"><b class="coin"></b>${money(n)}</span>`;
const gold = n => `<span class="currency"><b class="gold"></b>${money(n)}</span>`;
const tabs={garage:'Гараж',races:'Гонки',parts:'Запчасти',style:'Стайлинг',shop:'Автосалон',stats:'Статистика'};
const modal=$('dialog');
let profile=Number(localStorage.getItem('garage.driver'))||0;
let shopFilter='all', page=0, search='';
const pageSize=9;
let s, tab='garage', filter='all', draft, busy=false, resultTimer, messageTimer, updatedAt;
const current=()=>s.cars[s.current];
const livery=id=>s.liveries[id-1];
const carName=(id,finish=s.cars[id].livery)=>finish
  ? s.cars[id].name+' • '+livery(finish).name
  : s.cars[id].name;
const car=(id,style,finish=s.cars[id].livery)=>drawCar({
  body:s.cars[id].body, edition:livery(finish)?.key
},style);
const btn=(action,text,kind='',disabled=false)=>`<button data-act="${action}" class="${kind}" ${disabled?'disabled':''}>${text}</button>`;
const bar=(n,max,color='')=>`<div class="bar ${color}"><div style="width:${Math.max(0,Math.min(100,n*100/max))}%"></div></div>`;
const labels=['Мощность','Макс. скорость','Сцепление'];
const units=['л.с.','км/ч','балл.'];

function notify(msg) {
  clearTimeout(messageTimer);
  $('toast').textContent=msg;
  $('toast').hidden=false;
  messageTimer=setTimeout(()=>$('toast').hidden=true,3300);
}

async function request(path) {
  const response=await fetch('api/'+path,{method:'POST',headers:{
    'X-Game':'1','X-Profile':String(profile),'X-Version':String(s?.version??0)
  }});
  if(!response.ok)throw new Error(await response.text());
  const state=await response.json();
  updatedAt=Date.now();
  return state;
}
async function run(path,success='') {
  if(busy)return;
  busy=true;
  const before=s;
  try {
    s=await request(path);
    modal.close();
    if(s.race) showRace(before);
    else {
      if(/^(buy|select|sell)\//.test(path)) {tab='garage';window.scrollTo(0,0)}
      if(path.startsWith('style/')||path==='state')draft=styleArray(current().style);
      render();
      if (/^(buy|style|upgrade|tank|refuel)(\/|$)/.test(path)) play('install');
      if(success)notify(success);
    }
  } catch(e) {
    modal.close();
    notify(e instanceof TypeError?'Нет связи с Java. Запусти игру заново.':e.message);
    if(path!=='state') {
      try {s=await request('state');draft=styleArray(current().style);render()}catch{}
    }else $('screen').innerHTML=btn('retry','Повторить подключение');
  } finally {busy=false;}
}

function info(title,html,locked=false) {
  modal.innerHTML=`<div class="strip"><h2 id="heading">${title}</h2>${locked?'':btn('close',icon('close'),'close')}</div><div class="inside">${html}</div>`;
  modal.oncancel=e=>{if(locked)e.preventDefault()};
  if(!modal.open)modal.showModal();
}
function confirm(title,description,action,text) {
  info(title,`<p>${description}</p><div class="buttons">${btn('close','Отмена')}${btn(action,text,'primary')}</div>`);
}
function renderSound() {
  const sound=$('sound');
  sound.innerHTML=icon(enabled?'sound':'mute');
  sound.title=enabled?'Выключить звук':'Включить звук';
  sound.setAttribute('aria-label',sound.title);
  sound.setAttribute('aria-pressed',String(enabled));
}
function account() {
  renderSound();
  const base=s.levels[s.level-1], target=s.levels[s.level];
  $('account').innerHTML=`
    ${btn('profiles',icon('profile')+`<span>${s.profiles[s.profile]} · Ур. ${s.level}${bar(target?s.xp-base:1,target?target-base:1,'xp')}</span>`+icon('down'),'driver')}
    <button class="funds" data-act="exchange" title="Обменять золото на монеты" aria-label="Обменять золото на монеты">
      ${coin(s.cash)}<span class="exchange-label">${gold(s.gold)}<span>Обмен</span></span>
    </button>
    ${btn('fuel',icon('fuel')+'<span><b id="fuel"></b><small id="clock"></small></span>'+icon('plus'),'fuel')}
    <button class="gift ${s.bonus?'ready':''}" title="Ежедневный подарок" aria-label="Ежедневный подарок" data-act="bonus">${icon('bonus')}</button>`;
  $('nav').innerHTML=Object.entries(tabs).map(([id,name])=>
    btn('tab:'+id,icon(id)+name,id===tab?'active':'')).join('');
  $('save').textContent='Локальный профиль · '+s.profiles[s.profile]+' · '+s.xp+(target?' / '+target:'')+' опыта';
  tick();
}
function tick() {
  if(!s||!$('fuel'))return;
  const wait=Math.max(0,s.wait-(Date.now()-updatedAt));
  const fuel=Math.max(0,s.capacity-Math.ceil(wait/s.refill));
  $('fuel').textContent=fuel+' / '+s.capacity;
  const sec=Math.ceil(((wait-1)%s.refill+1)/1000);
  $('clock').textContent=wait?'+1 через '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'):'Полный бак';
}
setInterval(tick,500);

function scene(style=current().style) {
  const m=current();
  const series=livery(m.livery);
  return `<div class="scene">
    <div class="model"><h2>${series?.name??m.name}</h2><span>${series?m.name+' · ':''}Уровень ${m.level}</span></div>
    <div id="showcar">${car(s.current,style)}</div>
    ${tab==='garage'?btn('owned',icon('shop')+'Мои авто · '+s.cars.filter(m=>m.owned).length+icon('down'),'mycars'):''}
    ${tab==='garage'?btn('liveries',icon('style')+'Оформления','edit finishes'):''}
    ${tab==='garage'?btn('tab:style','Стайлинг','edit'):''}
  </div>`;
}
function specs() {
  const st=current().stats;
  const tiers=s.parts.reduce((n,p)=>p.tier+n,0);
  return `<aside class="specs">
    <div class="score"><div>${icon('rating')}Рейтинг авто</div><b>${st[3]}</b></div>
    <div class="parameters">${labels.map((label,i)=>`<div class="meter">
      <div>${icon(['power','gauge','wheel'][i])}${label}<strong>${st[i]} <small>${units[i]}</small></strong></div>
      ${bar(st[i],[Math.max(150,st[0]+(s.maxTier*s.parts.length-tiers)*3),460,155][i],'seg')}
    </div>`).join('')}</div>
    <div class="installed">Улучшения <span>${tiers} / ${s.parts.length*s.maxTier}</span></div>
    ${btn('tab:parts',icon('parts')+'Улучшить авто','wide')}
  </aside>`;
}
function duelButton(r) {
  return r.left ? btn('race:'+r.id,'Вызвать '+icon('next'),'primary challenge') : btn('','Лимит на сегодня','challenge',true);
}
function opponent(r) {
  return `<article class="opponent">
    ${car(r.model,r.style,r.livery)}
    <div class="identity"><strong>${r.name}</strong> <small>Ур. ${r.level}</small>
      <small>${carName(r.model,r.livery)}</small></div>
    <div class="rating">${icon('rating')}${r.rating}</div>
    <div class="odds">Шанс <b>${r.chance}%</b><small>Заездов ${r.left} из 3</small></div>
    ${coin(r.prize)}${duelButton(r)}
  </article>`;
}
function picks() {
  const byChance=[...s.rivals].filter(r=>r.left).sort((a,b)=>b.chance-a.chance);
  const chosen=[];
  for(const target of [69,50,32]) {
    const best=byChance.filter(r=>!chosen.includes(r)).sort((a,b)=>Math.abs(a.chance-target)-Math.abs(b.chance-target))[0];
    if(best)chosen.push(best);
  }
  return chosen;
}
function garage() {
  return `<section class="frame feature">${scene()}${specs()}</section>
    <section class="opponents frame"><div class="section-title"><h2>${icon('races')}Соперники</h2>
      ${btn('tab:races','Все соперники '+icon('next'),'link')}</div>
    <div class="picks">${picks().map(opponent).join('')||'<p>Новые заезды будут доступны завтра.</p>'}</div></section>`;
}
function races() {
  let list=s.rivals.filter(r=>filter==='all'||(filter==='local'?r.local:!r.local));
  list.sort((a,b)=>Number(!a.left)-Number(!b.left)||Math.abs(50-a.chance)-Math.abs(50-b.chance));
  return `<div class="frame"><div class="strip"><h2>Выбор соперника</h2>
    <div class="filters">${[['all','Все'],['local','Профили'],['bots','Боты']].map(([v,n])=>btn('filter:'+v,n,v===filter?'selected':'')).join('')}</div>
    </div><div class="hint">Один заезд стоит 1 л бензина. С каждым соперником можно ездить три раза в день.</div>
    ${list.map(r=>`<div class="list-row">
      ${car(r.model,r.style,r.livery)}<div><strong>${r.name}</strong> · Ур. ${r.level}
        <small>${carName(r.model,r.livery)} · ${r.local?'Профиль':'Бот'}</small></div>
      <span class="rating">${icon('rating')}${r.rating}</span>
      <div>Шанс <b>${r.chance}%</b><small>Осталось ${r.left} из 3</small></div>
      ${coin(r.prize)}${duelButton(r)}
    </div>`).join('')}</div>`;
}
const partPrice=p=>p.gold?gold(p.cost):coin(p.cost);
function tierBar(level) {
  return `<div class="tier" role="meter" aria-label="Установлено ступеней" aria-valuemin="0" aria-valuemax="${s.maxTier}" aria-valuenow="${level}">
    ${Array.from({length:s.maxTier},(_,i)=>`<span class="bar">${i<level?'<div></div>':''}</span>`).join('')}
  </div>`;
}
function parts() {
  const icons=['power','wheel','clutch','intake','bolt','spring','cooling','turbo','bolt','gauge'];
  return `<div class="frame"><div class="strip"><h2>Запчасти</h2><b>${carName(s.current)} · ${current().stats[3]} бал.</b></div>
    <div class="hint">Первые три ступени оплачиваются монетами, четвёртая — золотом. Каждая ступень повышает рейтинг автомобиля.</div>
    <div class="part-grid">${s.parts.map((p,i)=>{
      const max=p.tier===s.maxTier, locked=p.required>s.level;
      const lack=p.cost-(p.gold?s.gold:s.cash);
      return `<div class="part card">${icon(icons[i])}<div><strong>${p.name}</strong>${tierBar(p.tier)}
      <small>${max?'Все ступени установлены':`Ступень ${p.tier+1} · +${p.gain} к рейтингу`}</small>
      ${!max&&!locked&&lack>0?'<small class="lack">Не хватает '+money(lack)+(p.gold?' зол.':' мон.')+'</small>':''}</div>
      ${btn('part:'+i,max?'Готово':locked?'Ур. '+p.required:partPrice(p),'',max||locked||lack>0)}</div>`;
    }).join('')}</div></div>`;
}
const styleArray=n=>String(n).padStart(s.styles.length,'0').split('').reverse().map(Number);
const styleCode=()=>Number(draft.slice().reverse().join(''));
const groups=['Цвет кузова','Диски','Винил','Спойлер','Посадка','Тонировка','Неон','Воздухозаборник'];
const options=[paintNames,['Завод','Спорт','Графит','Бронза'],['Нет','Полосы','Молния','Номер','Шашки','Волна'],['Нет','Низкий','Высокий'],['Завод','−30 мм','−60 мм'],['Нет','Лёгкая','Тёмная'],['Нет','Лёд','Ультра','Лайм','Алый'],['Нет','Спорт','Турбо']];
function total() {
  const installed=styleArray(current().style);
  return draft.reduce((n,v,i)=>n+(v===installed[i]?0:s.styles[i][v]),0);
}
function styleGroup(group,i) {
  const restricted=i===7&&!current().hoodScoop;
  const installed=styleArray(current().style)[i];
  const choices=group.map((name,v)=>{
    if(restricted&&v!==0&&v!==installed)return '';
    const price=installed===v?0:s.styles[i][v];
    return `<button data-act="option:${i}:${v}" class="${i===0?'swatch ':''}${draft[i]===v?'selected':''}"
        title="${name} · ${price} мон." aria-label="${groups[i]} · ${name}" aria-pressed="${draft[i]===v}" ${i===0?'style="background:'+paints[v]+'"':''}>${i===0?'':name}</button>`;
  }).join('');
  const note=restricted?`<small>${installed?'После снятия вернуть деталь нельзя.':'Для этой модели нет накладки на капот.'}</small>`:'';
  return `<div><label>${groups[i]}</label>${restricted&&!installed?'':`<div class="choices">${choices}</div>`}${note}</div>`;
}
function showLiveries(id=current().livery) {
  const model=current();
  const options=[{id:0,name:'Заводская',owned:true},
    ...s.liveries.filter(item=>item.body===model.body)];
  const chosen=options.find(item=>item.id===id);
  const installed=id===model.livery;
  const shortfall=chosen.owned?0:chosen.price-s.cash;
  const items=options.map(item=>{
    const status=item.id===model.livery?'Установлено':item.owned?'Доступно':coin(item.price);
    return `<button data-act="preview:${item.id}" aria-pressed="${item.id===id}">
      ${car(s.current,model.style,item.id)}
      <strong>${item.name}</strong><small>${status}</small>
    </button>`;
  }).join('');
  const action=chosen.owned?'equip-livery':'buy-livery';
  const label=installed?'Установлено':chosen.owned?'Установить бесплатно':'Купить и установить '+coin(chosen.price);
  info(carName(s.current,id),`
    <div class="display-car">${car(s.current,model.style,id)}</div>
    <div class="liveries">${items}</div>
    <div class="finish-price">
      <span>Баланс ${coin(s.cash)}</span>
      ${shortfall>0?'<span class="lack">Не хватает '+money(shortfall)+' монет</span>':''}
    </div>
    ${btn(action+':'+id,label,'primary wide',installed||shortfall>0)}`);
}

function styling() {
  return `<section class="frame customize">${scene(styleCode())}
    <div class="settings">
    ${btn('liveries','Оформления · '+(livery(current().livery)?.name??'Заводская'),'wide')}
    ${options.map(styleGroup).join('')}
    <div class="buttons">${btn('reset','Сбросить')}${btn('apply','Применить '+coin(total()),'primary',s.cash<total()||styleCode()===current().style)}</div>
    <small>${total()>s.cash?'Не хватает '+money(total()-s.cash)+' монет. ':''}Стайлинг не влияет на рейтинг.</small></div></section>`;
}
function catalog(ownedOnly) {
  const query=search.toLowerCase().trim().replace(/[- •]/g,'');
  return s.cars.map((m,i)=>({m,i})).filter(({m})=>{
    if(ownedOnly)return m.owned;
    if(shopFilter==='open'&&m.level>s.level)return false;
    if(shopFilter==='mine'&&!m.owned)return false;
    return m.name.toLowerCase().replace(/[- •]/g,'').includes(query);
  }).sort((a,b)=>a.m.price-b.m.price);
}
function shop(ownedOnly=false) {
  const cars=catalog(ownedOnly);
  if(!cars.length)return '<p class="hint">Машин по этому запросу нет. Измени название или фильтр.</p>';
  const entries=ownedOnly?cars:cars.slice(page*pageSize,(page+1)*pageSize);
  return entries.map(({m,i})=>{
    const locked=s.level<m.level;
    return `<article class="shop-car card">
      <div class="row"><strong>${carName(i)}</strong><span class="rating">${icon('rating')}${m.stats[3]}</span></div>
      ${ownedOnly?`<div class="mini">${car(i,m.style)}</div>`:
        `<button class="mini inspect" data-act="inspect:${i}" aria-label="Рассмотреть ${carName(i)}" title="Рассмотреть машину">${car(i,m.style)}${icon('plus')}</button>`}<small>Ур. ${m.level} · ${m.owned?"В гараже":locked?"Заблокировано":"Доступно"}</small>
      ${labels.map((label,j)=>`<p>${label} <b>${m.stats[j]} ${units[j]}</b></p>`).join('')}
      <div class="buttons">${m.owned?
        btn('select:'+i,i===s.current?'Выбрано':'Выбрать','',i===s.current)+btn('sell:'+i,'Продать','',s.cars.filter(c=>c.owned).length<2):
        btn('buy:'+i,(locked?'Ур. '+m.level+' · ':'Купить ')+coin(m.price),'primary',locked||m.price>s.cash)}</div>
    ${!m.owned&&!locked&&m.price>s.cash?'<small class="lack">Не хватает '+money(m.price-s.cash)+' монет</small>':''}
    </article>`;
  }).join('');
}
function inspect(id) {
  const cars=catalog(false);
  const index=cars.findIndex(entry=>entry.i===id);
  const m=s.cars[id];
  const previous=cars[(index+cars.length-1)%cars.length];
  const next=cars[(index+1)%cars.length];
  const locked=m.level>s.level;
  const action=m.owned
    ?btn('select:'+id,id===s.current?'Выбрано':'Выбрать','primary',id===s.current)
    :btn('buy:'+id,(locked?'Ур. '+m.level+' · ':'Купить ')+coin(m.price),'primary',locked||m.price>s.cash);
  info(carName(id),`<div class="display-car">${car(id,m.style)}</div>
    <div class="prize"><span>${m.stats[0]} л.с.</span><span>${m.stats[1]} км/ч</span>
      <span class="rating">${icon('rating')}${m.stats[3]}</span></div>
    <div class="browsing">
      ${btn('inspect:'+previous.i,'‹','',cars.length===1)}
      ${action}
      ${btn('inspect:'+next.i,'›','',cars.length===1)}
    </div>`);
}
function catalogPage() {
  const count=catalog(false).length;
  const pages=Math.max(1,Math.ceil(count/pageSize));
  page=Math.min(page,pages-1);
  const pager=pages===1?'':`<div class="pager">
    ${btn('page:'+(page-1),'‹ Назад','',page===0)}
    <span>${page*pageSize+1}–${Math.min(count,(page+1)*pageSize)} из ${count}</span>
    ${btn('page:'+(page+1),'Далее ›','',page===pages-1)}
  </div>`;
  return pager+'<div class="grid">'+shop()+'</div>'+pager;
}
function showroom() {
  const filters=[['all','Все'],['open','По уровню'],['mine','В гараже']];
  return `<div class="strip showroom"><h2>Автосалон · ${s.cars.length}</h2><div class="filters">
    ${filters.map(([key,title])=>btn('catalog:'+key,title,shopFilter===key?'selected':'')).join('')}
  </div><input id="search" type="search" placeholder="Поиск машины" aria-label="Поиск машины" maxlength="60"></div>
  <div id="catalog">${catalogPage()}</div>`;
}
$('screen').addEventListener('input',event=>{
  if(event.target.id!=='search')return;
  search=event.target.value;
  page=0;
  $('catalog').innerHTML=catalogPage();
});
function stats() {
  const wins=s.runs?Math.round(s.wins/s.runs*100):0;
  return `<section class="frame"><div class="strip"><h2>Статистика</h2><b>${s.profiles[s.profile]} · Ур. ${s.level}</b></div>
    <div class="summary">${[['Заезды',s.runs],['Победы',s.wins],['Поражения',s.runs-s.wins],['Доля побед',wins+'%']].map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</div>
    <div class="strip"><h2>Последние заезды</h2></div>
    ${s.log.map(r=>`<div class="row log"><b>${s.rivals.find(a=>a.id===r.id).name}</b>
      <span>${r.coins?'Победа':'Поражение'}</span>${coin(r.coins)}</div>`).join('')||'<p class="hint">Здесь появятся результаты твоих заездов.</p>'}</section>`;
}
function render() {
  account();
  const views={garage,races,parts,style:styling,shop:showroom,stats};
  $('screen').innerHTML=views[tab]();
  if(tab==='shop')$('search').value=search;
  document.title='Госгонки · '+tabs[tab];
}
function navigate(id) {
  tab=id;
  shopFilter='all';
  page=0;
  search='';
  filter='all';
  draft=styleArray(current().style);
  render();
  window.scrollTo(0,0);
}

function lineup(rival) {
  const driver=(name,model,style,power,rating,finish)=>`<div>
    <b>${name}</b>${car(model,style,finish)}
    <small>${carName(model,finish)}</small>
    <div class="duel-specs">${power} л.с. <span class="rating" aria-label="Рейтинг ${rating}">${icon('rating')}${rating}</span></div>
  </div>`;
  return `<div class="duel">
    ${driver(s.profiles[s.profile],s.current,current().style,current().stats[0],current().stats[3])}
    <em>VS</em>
    ${driver(rival.name,rival.model,rival.style,rival.power,rival.rating,rival.livery)}
  </div>`;
}
function previewRace(id) {
  const rival=s.rivals.find(a=>a.id===id);
  info('Перед стартом',lineup(rival)+`
    <div class="prize"><span>Шанс <b>${rival.chance}%</b></span>${coin(rival.prize)}<span>Бензин 1 л</span></div>
    <div class="buttons">${btn('close','Отмена')}${btn('start:'+id,'Гонка','primary')}</div>`);
}
function showRace(before) {
  const r=s.race, rival=s.rivals.find(a=>a.id===r.rival);
  const cars=lineup(rival);
  play('engine');
  info('Заезд',cars+'<div class="loading"></div><p class="center">Идёт заезд…</p>',true);
  clearTimeout(resultTimer);
  resultTimer=setTimeout(()=>{
    render();
    play(r.won?'victory':'loss');
    if(before.level<s.level)play('level',.68);
    const result=r.won?'Победа!':'Поражение';
    const winner=r.won?s.profiles[s.profile]:rival.name;
    const banner=`<div class="finish ${r.won?'win':'loss'}">
      ${icon('stats')}<div><strong>${result}</strong><small>Победитель · ${winner}</small></div>
    </div>`;
    info('Итоги заезда',banner+cars+
      `<div class="prize">${r.won?coin(r.coins):'Без приза'} <span>+${r.xp} опыта</span><span>−1 л</span></div>
      ${before.level<s.level?`<p class="center level-up">Новый уровень ${s.level} · Награда ${gold(r.gold)}</p>`:''}
      <p class="center">Шанс победы ${r.chance}% · Осталось заездов ${rival.left} из 3</p>
      <div class="buttons">${btn('close','Закрыть')}${rival.left?btn('race:'+rival.id,r.won?'Ещё раз':'Реванш','primary'):btn('tab:races','К соперникам','primary')}</div>`);
  },2000);
}
function refuel() {
  info('Заправка',`<p>В баке ${s.fuel} из ${s.capacity} л. Один литр восстанавливается за ${s.refill/1000} секунд, даже когда игра закрыта.</p>
    ${s.tankPrice?`<div class="tank"><div><strong>Увеличить бак до ${s.capacity+s.tankStep} л</strong><small>Для всех машин профиля</small></div>
       ${btn('tank',coin(s.tankPrice),'',s.cash<s.tankPrice)}</div>`:'<p>Установлен максимальный бак.</p>'}
    <div class="buttons">${btn('close','Закрыть')}${btn('refuel','Полный бак '+gold(1),'primary',!s.gold||s.fuel===s.capacity)}</div>`);
}
function exchange(count=1) {
  count=Math.max(0,Math.min(count,s.gold));
  info('Обмен золота',`
    <div class="exchange-rate">${gold(1)}<b>→</b>${coin(s.rate)}</div>
    <p class="center">Сколько золотых монет обменять?</p>
    <div class="stepper">
      ${btn('amount:'+(count-1),'−','',count<=1)}<strong>${money(count)}</strong>
      ${btn('amount:'+(count+1),'+','',count>=s.gold)}
      ${btn('amount:'+s.gold,'Все','',count===s.gold)}
    </div>
    <p class="balance">После обмена ${gold(s.gold-count)} ${coin(s.cash+count*s.rate)}</p>
    ${!count?'<p>Золото можно получить за новый уровень и каждый пятый подарок.</p>':''}
    <div class="buttons">${btn('close','Отмена')}${btn('convert:'+count,'Получить '+coin(count*s.rate),'primary',count===0)}</div>`);
}
function rules() {
  info('Правила игры',`
    <p>Выбери соперника и нажми «Вызвать». Сравни машины и подтверди старт кнопкой «Гонка». До старта можно отменить вызов без потери топлива и попытки. Сравнение рейтингов даёт шанс победы, но любой заезд может закончиться неожиданно.</p>
    <p>Победи более сильного по уровню гонщика, чтобы получить 750 монет. За равного дают 500, за более слабого — 300. Поражение не отнимает монеты.</p>
    <p>Каждый заезд расходует 1 л бензина и даёт опыт. Один и тот же гонщик принимает до трёх вызовов в день. Лимит обновляется в полночь.</p>
    <p>Устанавливай запчасти, открывай новые машины и используй золото для заправки и четвёртой ступени запчастей. В шапке можно обменять золото на монеты. Значок подарка открывает ежедневный бонус.</p>
    <p>В гараже открой «Оформления». Примерь вариант и нажми «Купить и установить». Выбирай купленные оформления или заводской вид бесплатно. Прокачка останется на машине.</p>
    <p>Профили переключаются в шапке. Можно соревноваться с машинами других локальных профилей или с ботами. Результат меняет только статистику того, кто бросил вызов.</p>`);
}

async function act(action) {
  const [cmd,arg,extra]=action.split(':'),i=Number(arg);
  if(cmd==='sound'){toggleSound();renderSound();return}
  if(cmd==='retry')return run('state');
  if(busy||!s)return;
  if(cmd==='close')return modal.close();
  if(cmd==='tab') {modal.close();navigate(arg);return}
  if(cmd==='inspect')return inspect(i);
  if(cmd==='catalog'){shopFilter=arg;page=0;render();return}
  if(cmd==='page'){
    page=i;
    $('catalog').innerHTML=catalogPage();
    window.scrollTo(0,0);
    return;
  }
  if(cmd==='filter') {filter=arg;render();return}
  if(cmd==='profiles')return info('Локальные профили','<p>Выбери гараж для игры на этом компьютере.</p><div class="buttons">'+
    s.profiles.map((n,j)=>btn('profile:'+j,n,'',s.profile===j)).join('')+'</div>');
  if(cmd==='profile') {
    profile=i;
    localStorage.setItem('garage.driver',String(i));
    tab='garage';filter='all';
    return run('state');
  }
  if(cmd==='exchange')return exchange();
  if(cmd==='amount')return exchange(i);
  if(cmd==='convert')return run('exchange/'+i,'Получено '+money(i*s.rate)+' монет');
  if(cmd==='liveries')return showLiveries();
  if(cmd==='preview')return showLiveries(i);
  if(cmd==='buy-livery'||cmd==='equip-livery'){
    const name=livery(i)?.name??'Заводская';
    return run(cmd+'/'+i,'Оформление · '+name);
  }
  if(cmd==='owned')return info('Мои авто','<div class="owned">'+shop(true)+'</div>'+btn('tab:shop','В автосалон','wide'));
  if(cmd==='select')return run('select/'+i);
  if(cmd==='buy')return confirm('Купить '+s.cars[i].name+'?', 'Автомобиль сразу станет активным.','purchase:'+i,'Купить '+coin(s.cars[i].price));
  if(cmd==='purchase')return run('buy/'+i,'Машина добавлена в гараж');
  if(cmd==='sell')return confirm('Продать '+carName(i)+'?', 'Вернётся половина цены покупки и затрат в монетах. Золото не возвращается. Машина потеряет тюнинг. Купленные оформления сохранятся.','sale:'+i,'Продать за '+coin(s.cars[i].resale));
  if(cmd==='sale')return run('sell/'+i,'Автомобиль продан');
  if(cmd==='part') {
    const p=s.parts[i];
    return confirm(p.name+' · Ступень '+(p.tier+1),'Рейтинг машины вырастет с '+current().stats[3]+' до '+(current().stats[3]+p.gain)+'.','upgrade:'+i,'Установить '+partPrice(p));
  }
  if(cmd==='upgrade')return run('upgrade/'+i,'Улучшение установлено');
  if(cmd==='option'||cmd==='reset') {
    if(cmd==='reset')draft=styleArray(current().style);
    else draft[i]=Number(extra);
    $('screen').innerHTML=styling();
    return;
  }
  if(cmd==='apply')return run('style/'+styleCode(),'Стайлинг применён');
  if(cmd==='bonus')return info('Ежедневный подарок',`
    <p>${s.bonus?'Тебя ждут 400 монет.':'Сегодняшний подарок уже получен.'} За каждый пятый подарок — ещё 3 золотых.</p>
    <p>Получено подарков — ${s.gifts}</p>
    ${btn('claim',s.bonus?'Забрать '+coin(400):'Приходи завтра','primary wide',!s.bonus)}`);
  if(cmd==='claim')return run('bonus',(s.gifts+1)%5===0?'Получено 400 монет и 3 золотых':'Получено 400 монет');
  const empty=s.wait-(Date.now()-updatedAt)>(s.capacity-1)*s.refill;
  if(cmd==='fuel'||(cmd==='race'&&empty)) {
    await run('state');
    return refuel();
  }
  if(cmd==='tank')return confirm('Увеличить бак?', 'Вместимость вырастет с '+s.capacity+' до '+(s.capacity+s.tankStep)+' л. Новые литры заполнятся со временем.','expand','Купить '+coin(s.tankPrice));
  if(cmd==='expand')return run('tank','Бак увеличен');
  if(cmd==='refuel')return run('refuel','Полный бак');
  if(cmd==='race')return previewRace(i);
  if(cmd==='start')return run('race/'+i);
  if(cmd==='help')return rules();
}
document.addEventListener('click',e=>{
  const button=e.target.closest('button[data-act]');
  if(button&&!button.disabled){
    if(button.dataset.act!=='sound')enableAudio();
    act(button.dataset.act);
  }
});
function refreshGarage() {
  if(s&&!busy&&!modal.open&&tab!=='style')run('state');
}
// Focusing an iframe on pointer-down can replace the button before its click.
if(window.self===window.top){
  window.addEventListener('focus',refreshGarage);
}else{
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible')refreshGarage();
  });
}
run('state');
