'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const about = document.body.classList.contains('about');
const icons = {
  tg:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M21.98 3.34c.53.47.25 1.84.05 2.98L19.6 20c-.15.85-.92 1.35-1.76.85l-6.57-4.46c-.91-.61-.82-1.2-.17-1.83l6.1-5.92c.77-.78.43-1.07-.43-.5L8.3 13.77c-.57.37-1.13.4-1.92.16L1.8 12.47c-1.22-.38-1.06-1.24.05-1.68L19.7 3.23c.95-.4 1.86-.46 2.28.11Z"/>',
  phone:'<path d="M6.7 3H4a2 2 0 0 0-2 2c.7 8.5 8.5 16.3 17 17a2 2 0 0 0 2-2v-3a1.8 1.8 0 0 0-1.5-1.8l-3.1-.7a2 2 0 0 0-1.9.55l-1.4 1.4a15 15 0 0 1-5.6-5.6l1.4-1.4a2 2 0 0 0 .55-1.9L8.6 4.5A2 2 0 0 0 6.7 3Z"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  up:'<path d="M5 19 19 5M5 5h14v14"/>',
  right:'<path d="M3 12h18m-8-8 8 8-8 8"/>',
  left:'<path d="M21 12H3m8-8-8 8 8 8"/>',
  down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
  camera:'<path d="M3 7h4l2-3h6l2 3h4q1 0 1 2v10q0 1-2 1H4q-2 0-2-2V9q0-2 1-2Z"/><circle cx="12" cy="13" r="4"/>',
  corporate:'<path d="M4 3l7 3-2 5c-1.6 4-8 .8-6.6-2.8ZM5 13l-2 6m-2-1 5 2m14-17-7 3 2 5c1.6 4 8 .8 6.6-2.8ZM19 13l2 6m2-1-5 2M4 8h6m4 0h6M12 1v1"/>',
  wedding:'<path d="M12 21 3 12C-2 6 6 0 12 7c6-7 14-1 9 5ZM6 10q0-2 2-2"/>',
  private:'<path d="M3 21 7 7l10 10ZM6 12l6 6m-7-2 3 3m4-11c3-2 0-6 3-6m1 10c3-4 5 1 6-2M6 2l1 1m11 2 2-1m1 12 1 1"/>',
  brand:'<path d="M3 9h6l10-5v16L9 15H3ZM9 9v6m-4 0 2 6h4l-2-6m13-5v4"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  recipe:'<path d="M5 3h15v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7 3v18m4-13h5m-5 4h5m-5 4h3"/>',
  stamp:'<path d="M3 9h18l-9 9Zm9 9v4m-4 0h8M13 9a5 5 0 1 1 5 5M5 3v3M3.5 4.5h3"/>',
  cup:'<path d="M3 9h14v4a7 7 0 0 1-14 0ZM17 10h2a3 3 0 0 1 0 6h-3M2 21h18M8 6c2-2-2-2 0-4m5 4c2-2-2-2 0-4"/>',
  tools:'<path d="M2 7h12l-2 14H4ZM2 7l2-3h8l2 3M6 4V2h4v2m6 5h6l-3 6 3 6h-6l3-6ZM6 10l.5 6"/>',
  close:'<path d="m5 5 14 14m0-14L5 19"/>'
};
function icon(key) {
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
}
const scenarios = {
  corporate: {plan:'Уточним время заезда, соберём стойку и подготовим первую подачу до прихода гостей. Число барменов и точек выдачи подберём под программу вечера.', name:'Корпоратив', title:'Встреча гостей без пафоса', copy:'Заранее подготовим первую подачу. Если команда приходит одновременно, гостей уже будут ждать напитки. Количество барменов и стоек подберём под программу вечера.', need:'Время заезда на площадку, число гостей и начало программы.', photo:'Стойка в зале', detail:'Первая подача', menu:'Для встречи коллег — классические коктейли и лимонады. К десерту можно открыть кофе-точку.'},
  wedding: {plan:'Для встречи гостей подберём пару напитков, например малину с базиликом и грушу с шалфеем. На дегустации согласуем вкусы, а с декоратором обсудим цвет бокалов и оформление меню.', name:'Свадьба', title:'Меню для пары', copy:'Подберём два коктейля по вкусам пары. Согласуем бокалы и оформление с декоратором.',need:'Время церемонии и ужина, любимые вкусы и цвета.',photo:'Бар у места церемонии',detail:'Бокалы и сервировка',menu:'Два авторских коктейля в честь пары и безалкогольные версии для гостей. Вкусы выберем на дегустации.'},
  private: {plan:'Если на террасе есть удобный стол, организуем рабочую зону на нём. Расставим посуду и ингредиенты так, чтобы у гостей оставался свободный проход.', name:'Частный вечер', title:'Бар дома или в саду',copy:'Посмотрим, где удобнее поставить бар дома, в саду или в зале. Заранее обсудим место для льда и мойки посуды.',need:'Размеры рабочей зоны, доступ в помещение и время окончания.',photo:'Стойка на террасе',detail:'Коктейли на подносе',menu:'Можно устроить домашний бар из любимых коктейлей друзей и приготовить графины свежего лимонада к ужину.'},
  brand: {plan:'Подберём ингредиенты в цветах бренда, нанесём логотип на съедобный декор и подготовим образец подачи. Согласуем макет до печати всей партии.', name:'Презентация', title:'Бар для презентации', copy:'Оформим бар в цветах бренда. Макеты стойки и меню согласуем с вами до печати. Для пиковых часов рассчитаем число точек выдачи.',need:'Фирменные цвета, время общего перерыва и срок согласования макетов.',photo:'Оформление стойки',detail:'Напитки в цветах бренда',menu:'К открытию — кофе и смузи, для общего перерыва — заранее подготовленные коктейли в цветах бренда.'}
};
const keys = Object.keys(scenarios);
let currentEvent = 'corporate';
// Preserve links shared before the pricing and FAQ sections moved.
if(document.body.classList.contains('home')){
  function followOldAnchor(){
    if(['#price','#faq'].includes(location.hash))location.replace('money.html'+location.hash);
  }
  followOldAnchor();
  window.addEventListener('hashchange',followOldAnchor);
}
const toggle = $('.mobile');
function nav(open){
  toggle.setAttribute('aria-expanded', open);
  toggle.innerHTML=icon(open?'close':'menu');
  $('#nav').classList.toggle('open',open);
}
toggle.onclick=()=>nav(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(toggle) && $('#nav').classList.contains('open')) nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('#nav').classList.contains('open')){nav(false);toggle.focus()}});
document.body.insertAdjacentHTML('beforeend', `<div class="sticky" role="group" aria-label="Быстрые действия" hidden>
  <a class="btn to-nav" href="#navigation"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16M5 15l7-7 7 7m-7-7v13"/></svg><span>К навигации</span></a>
  <a class="btn dock-tg" href="https://t.me/mixxxiko" target="_blank" rel="noopener noreferrer" aria-label="ТГ — написать в Telegram @mixxxiko">${icon('tg')}ТГ</a>
  <a class="btn dock-phone" href="tel:+79777711888" aria-label="Позвонить по номеру 8 977 771-18-88">${icon('phone')}</a>
</div>`);
$$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
document.body.insertAdjacentHTML('afterbegin',`<div class="space" aria-hidden="true">${'<i></i>'.repeat(14)}${'<b></b>'.repeat(7)}</div>`);
const dock=$('.sticky'), header=$('header');
$('.to-nav').onclick=e=>{
  e.preventDefault();
  e.stopPropagation();
  header.scrollIntoView({block:'start'});
  const compact=matchMedia('(max-width:980px)').matches;
  nav(compact);
  $('#nav a').focus({preventScroll:true});
};
function sticky(){
  dock.hidden=header.getBoundingClientRect().bottom>0;
}
['scroll','resize','pageshow'].forEach(event=>window.addEventListener(event,sticky,{passive:true}));
sticky();

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const internalPage=document.body.matches('.money,.about');
function appear(el,dx=0,dy=18,delay=0){
  if(reduced.matches || !el.animate) return;
  el.animate([{opacity:0,translate:`${dx}px ${dy}px`},{opacity:1,translate:'0 0'}],
    {duration:420,easing:'cubic-bezier(.22,.75,.22,1)',delay,fill:'backwards'});
}
const galleries={
  cards:[
    {src:'assets/cocktail-comic-01.webp',label:'Фар Длинношей · цветок во льду'},
    {src:'assets/cocktail-comic-02.webp',label:'Дивад Старошкольный · вишня'},
    {src:'assets/cocktail-comic-03.webp',label:'Салокин Знанноведич · бамбук'},
    {src:'assets/cocktail-comic-04.webp',label:'Ашим Сладкоус · искры'},
    {src:'assets/cocktail-comic-05.webp',label:'Ашим Сладкоус · Поти'},
    {src:'assets/cocktail-comic-06.webp',label:'Салокин Знанноведич · тики'},
    {src:'assets/cocktail-comic-07.webp',label:'Дивад Старошкольный · цветы'},
    {src:'assets/cocktail-comic-08.webp',label:'Фар Длинношей · свадебная подача'}
  ],
  events:['Выездной бар на мероприятии','Работа команды во время подачи','Сервировка для гостей'],
  team:['Команда за стойкой','Подготовка ингредиентов','Бармен в работе'],
  details:['Наша посуда','Барный инвентарь','Стойка на площадке']
};
function placeholder(label){
  return `<div class="photo" data-subject="${label}"><img class="sketch" src="assets/drawing.svg" alt="Пока рисуем" loading="lazy"></div>`;
}
function gallery(el, list){
  let index=0, start;
  el.innerHTML=`<figure><div class="frame"></div>
    <figcaption><div class="caption" aria-live="polite"></div><div class="arrows">
      <button class="round prev" aria-label="Предыдущее фото">${icon('left')}</button>
      <button class="round next" aria-label="Следующее фото">${icon('right')}</button>
    </div></figcaption></figure>`;
  const frame=el.querySelector('.frame');
  function show(delta){
    index=(index+delta+list.length)%list.length;
    const item=list[index], real=typeof item==='object'&&Boolean(item.src);
    frame.classList.toggle('real-gallery-frame',real);
    frame.innerHTML=real?`<a href="${item.src}" class="gallery-full" target="_blank" rel="noopener noreferrer" aria-label="Открыть фотографию: ${item.label}"><img src="${item.src}" alt="${item.label}" loading="lazy" decoding="async"></a>`:placeholder(item);
    if(delta) appear(frame.firstElementChild,0,0);
    el.querySelector('.caption').innerHTML=`<small>${String(index+1).padStart(2,'0')} / ${String(list.length).padStart(2,'0')}</small><b>${real?item.label:item}</b>`;
  }
  el.querySelector('.prev').onclick=()=>show(-1);
  el.querySelector('.next').onclick=()=>show(1);
  frame.ontouchstart=e=>{start=e.touches[0].clientX};
  frame.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50)show(dx<0?1:-1)};
  show(0);
}
$$('[data-gallery]').forEach(el=>gallery(el,galleries[el.dataset.gallery]));
if($('.events')){
$('.events').innerHTML=keys.map(k=>`<button data-event="${k}">${icon(k)}${scenarios[k].name}</button>`).join('');
function renderEvent(key,animate=false){
  currentEvent=key;
  const s=scenarios[key];
  $$('[data-event]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.event===key));
  $('#scenario').innerHTML=`<small>Концепция · ${s.name}</small><h3>${s.title}</h3>
    <p>${about?s.plan:s.copy}</p><p><b>Что уточним</b><br>${s.need}</p>
    ${about?`<a class="btn" href="#contacts">Обсудить мероприятие ${icon('up')}</a>`:
    `<div class="actions"><a href="#menu" class="btn">К меню ${icon('down')}</a><a class="textlink" href="money.html#${key==='corporate'?'simple':'formats'}">Подробнее ${icon('up')}</a></div>`}`;
  gallery($('#example'),[s.photo,s.detail]);
  if(!about) $('#suggestion').textContent=s.menu;
  if(animate){
    appear($('#scenario'));
    appear($('#example'),0,8,50);
  }
  sticky();
}
$$('[data-event]').forEach(b=>b.onclick=()=>{
  if(currentEvent===b.dataset.event) return;
  renderEvent(b.dataset.event,true);
  try { history.replaceState(null,'','#'+b.dataset.event); } catch {}
});
function direct(){
  const key=location.hash.slice(1);
  if(keys.includes(key)){
    renderEvent(key);
    $('.events').closest('section').scrollIntoView({behavior:'instant'});
  }
}
renderEvent(currentEvent);
direct();
window.addEventListener('hashchange',direct);
}

if('IntersectionObserver' in window){
  const revealStarted=performance.now();
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting) continue;
      const el=entry.target;
      reveal.unobserve(el);
      // На внутренних страницах уже видимый контент показываем сразу.
      if(internalPage&&(matchMedia('(max-width:980px)').matches||performance.now()-revealStarted<350))continue;
      if(el.getBoundingClientRect().top<0 || el.contains(document.activeElement)) continue;
      if(el.matches('.events,.portfolio,.brands,.founders,#drinks')){
        [...el.children].forEach((item,i)=>appear(item,0,20,i*65));
      }else appear(el);
    }
  },{rootMargin:'0px 0px -3% 0px'});
  $$('.section h2,.events,.portfolio,.brands,.founders,#drinks,.event-info,.estimate,.questions .gallery,.faq-list,.contacts .actions').forEach(el=>reveal.observe(el));
}
$$('details').forEach(el=>el.ontoggle=()=>{
  if(el.open) appear(el.querySelector('p'),0,-8);
  sticky();
});

// Общие векторные детали фона и иллюстрации. Никаких внешних запросов.
const art = $('.mix-art');
const space = $('.space');
const citrus = `<g stroke="#091f2c" stroke-width="4" stroke-linejoin="round">
 <circle r="50" fill="currentColor"/><circle r="42" stroke-width="2" fill="#fff1d4"/>
 <g fill="currentColor" stroke-width="1.8">${Array.from({length:8},(_,i)=>`<path transform="rotate(${i*45})" d="M-2-7-13-33Q0-40 13-33L2-7Q0-4-2-7Z"/>`).join('')}</g>
 <path d="M-28-28Q-18-40-4-40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
 </g>`;
const ice = `<g stroke="#091f2c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
 <path fill="#73e0c1" d="M-39-29Q-43-25-40-18L-29 31Q-28 37-21 39L20 46Q26 47 30 42L47 20Q49 17 47 10L37-32Q36-38 28-39L-10-45Q-16-46-20-43Z"/>
 <path fill="#379c8e" stroke-width="3" d="M14-18L36-35 47 14 26 42Z"/>
 <path fill="#e3f7ef" stroke-width="3" d="M-39-26L-14-44 33-37 14-18Z"/>
 <path fill="none" stroke="white" stroke-width="7" d="M-21 14-27-13-13-10M-18 25l1 1"/>
 <path stroke-width="2.5" d="M19 30 6 28M21 23 10 21"/>
 </g>`;
function floating(kind, item){
 return `<svg class="drift ${kind}" viewBox="-58 -58 116 116">${item}</svg>`;
}
space.insertAdjacentHTML('beforeend',floating('lime',citrus)+floating('cube',ice)+floating('orange',citrus)+floating('chip',ice));
if(art){
  art.innerHTML=`<svg viewBox="0 0 460 485" fill="none" stroke="#091f2c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <pattern id="tone" patternUnits="userSpaceOnUse" width="10" height="10"><circle cx="4" cy="4" r="2" fill="#091f2c" stroke="none"/></pattern>
      <clipPath id="tumbler"><path d="M155 225H335L314 425Q310 441 288 441H202Q182 441 176 425Z"/></clipPath>
    </defs>
    <g class="burst">
      <path d="M38 157 137 192 172 93 227 174 308 76 307 163 422 136 372 225 456 254 378 288 433 378 336 363 350 451 255 403 182 474 149 395 46 436 85 345 6 334 67 276 10 233 82 230Z" fill="#ffc35a"/>
      <path d="M76 178 201 277 355 135 313 273 438 254 307 332 325 429 228 362 80 410 173 314 22 331 157 269Z" fill="url(#tone)" stroke="none"/>
    </g>
    <ellipse cx="244" cy="452" rx="120" ry="15" fill="#091f2c" stroke="none"/>
    <path d="M144 215H346L324 428Q322 453 292 453H198Q168 453 166 428Z" fill="#fff1d4" stroke-width="8"/>
    <g clip-path="url(#tumbler)">
      <path fill="#b6f0df" d="M144 219H350V445H144Z" stroke="none"/>
      <g class="juice">
        <path d="M140 255Q185 235 239 253T350 250V451H140Z" fill="#ff6953"/>
        <path d="M146 288Q236 363 341 279V450H146Z" fill="#d94e39" stroke="none"/>
        <path d="M149 345 331 294 328 450H150Z" fill="url(#tone)" opacity=".55" stroke="none"/>
      </g>
    </g>
    <g class="rock"><g transform="rotate(24) scale(.93)">${ice}</g></g>
    <g class="rock"><g transform="rotate(-23) scale(.93)">${ice}</g></g>
    <g class="rock"><g transform="rotate(-5) scale(.7)">${ice}</g></g>
    <g clip-path="url(#tumbler)">
      <g class="fizz" stroke-width="3" fill="#ffab95">
        <circle cx="205" cy="310" r="6"/><circle cx="290" cy="382" r="9"/><circle cx="270" cy="363" r="4"/><circle cx="269" cy="401" r="5"/>
      </g>
    </g>
    <path d="M145 215H344" stroke-width="12"/>
    <path d="M166 243 179 355M183 375l1 9" stroke="#fff" stroke-width="10"/>
    <path d="M207 440h78" stroke-width="3"/>
    <path class="stream" d="M207 130Q245 125 246 165L248 445" stroke="#091f2c" stroke-width="17"/>
    <path class="stream" d="M207 130Q245 125 246 165L248 445" stroke="#ff6953" stroke-width="9"/>
    <g class="shaker"><g transform="translate(209 130) rotate(-66)">
      <path d="M-48-175H48L59-50H-59Z" fill="#73e0c1" stroke-width="7"/>
      <path d="M18-171H46L57-52H27Z" fill="#379c8e" stroke="none"/>
      <path d="M-50-109 51-154 54-122-52-77Z" fill="url(#tone)" stroke="none"/>
      <path d="M-26-156-29-81" stroke="#fff" stroke-width="12"/>
      <path d="M-57-52Q-58-24-20-19H20Q57-24 57-52Z" fill="#b6f0df"/>
      <rect x="-63" y="-62" width="126" height="15" rx="6" fill="#fff1d4"/>
      <rect x="-24" y="-22" width="48" height="23" rx="5" fill="#73e0c1"/>
      <path d="M-42-178H42M-2-15H15" stroke-width="4"/>
    </g></g>
    <g transform="translate(320 204) scale(1.16)" color="#ffc35a"><g class="garnish">${citrus}</g></g>
    <g stroke-width="4" fill="#fff1d4">
      <path d="M344 61l7 25 22 7-22 8-7 27-9-27-21-8 21-7Z"/>
      <path d="M101 283l6 19 18 7-18 6-6 19-6-19-18-6 18-7Z"/>
    </g>
    <path d="m43 58-26-12m18 31-20-2m108-46-5-21M382 195l30-6m-33 25 17 8" stroke="#fff1d4" stroke-width="7"/>
  </svg>`;
  const rocks=[...art.querySelectorAll('.rock')], juice=art.querySelector('.juice');
  const streams=[...art.querySelectorAll('.stream')], garnish=art.querySelector('.garnish');
  const unit=x=>Math.max(0,Math.min(1,x));
  const shaker=art.querySelector('.shaker'), fizz=art.querySelector('.fizz');
  const smooth=x=>x*x*(3-2*x);
  const landing=[[214,355],[274,296],[207,262]];
  let lastProgress;
  function paint(p){
    if(p===lastProgress)return;
    lastProgress=p;
    // Лёд, наклон шейкера, налив и украшение. Каждый этап занимает часть общей сцены.
    rocks.forEach((rock,i)=>{
      const [x,y]=landing[i];
      const fall=unit((p-i*.094)/.143);
      const bounce=Math.sin(Math.PI*unit((p-i*.094-.143)/.033));
      const drift=1-smooth(unit((fall-.26)/.74));
      rock.setAttribute('opacity',unit(fall*5));
      rock.setAttribute('transform',`translate(${x+(318-x)*drift} ${48+(y-48)*fall*fall-8*bounce}) rotate(${(i%2?-1:1)*58*(1-fall)})`);
    });
    const tilt=smooth(unit((p-.235)/.10))-smooth(unit((p-.805)/.13));
    shaker.setAttribute('transform',`rotate(${-12*(1-tilt)} 209 130)`);
    const pour=unit((p-.395)/.39);
    juice.setAttribute('transform',`translate(0 ${213*(1-pour)})`);
    fizz.setAttribute('opacity',unit(pour*3));
    fizz.setAttribute('transform',`translate(0 ${30*(1-pour)})`);
    const start=unit((p-.33)/.065), end=unit((p-.785)/.055);
    const length=Math.min(335,361-213*pour);
    const visible=length*(start-end);
    for(const line of streams){
      line.setAttribute('stroke-dasharray',`${Math.max(0,visible)} 500`);
      line.setAttribute('stroke-dashoffset',-length*end);
      line.setAttribute('opacity',visible>0?1:0);
    }
    const finish=smooth(unit((p-.82)/.17));
    garnish.setAttribute('transform',`translate(${60*(1-finish)} ${-110*(1-finish)}) rotate(${110*finish}) scale(${finish})`);
  }

  const section=$('#services'), list=$('.service-list');
  const glass=art.querySelector('svg');
  function updateScene(){
    if(reduced.matches){paint(1);return}
    // До позиции ссылки «Услуги» оставляем в кадре пустой бокал.
    const inset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
    const origin=section.getBoundingClientRect().top;
    const track=art.getBoundingClientRect();
    const height=glass.getBoundingClientRect().height;
    const pin=parseFloat(getComputedStyle(glass).top)||0;
    const travelled=inset-origin-2;
    const distance=Math.max(1,travelled+track.bottom-height-pin-48);
    const progress=unit(travelled/distance);
    if(progress===lastProgress)return;
    // Список рядом с бокалом смещается медленнее страницы.
    const listHeight=list.getBoundingClientRect().height;
    const from=Math.min(pin,innerHeight*.19);
    const to=Math.min(32,innerHeight-listHeight-90);
    list.style.setProperty('--reading-top',`${from+(to-from)*progress}px`);
    paint(progress);
  }
  let pending=false;
  function refresh(){
    if(pending)return;
    pending=true;
    requestAnimationFrame(()=>{
      pending=false;
      if(art.isConnected)updateScene();
    });
  }
  function reflow(){lastProgress=undefined;refresh()}
  reduced.addEventListener?.('change',reflow);
  window.addEventListener('resize',reflow);
  window.addEventListener('scroll',refresh,{passive:true});
  window.addEventListener('pageshow',refresh);
  document.fonts?.ready.then(reflow);
  updateScene();
}

// Warm only the site's own navigation, after the current page has loaded.
// Native prefetch is a low-priority hint; navigation remains a regular link.
if(document.body.matches('.home,.money,.about')){
  const pendingPages=new Set();
  const connection=navigator.connection;
  function warmPage(link){
    if(connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType||''))return;
    const url=new URL(link.href,location.href);
    const here=new URL(location.href);
    if(url.origin!==location.origin || !/\/(?:index|money|about)\.html$/.test(url.pathname))return;
    if(url.pathname===here.pathname || (here.pathname.endsWith('/')&&url.pathname===here.pathname+'index.html'))return;
    url.hash='';url.search='';
    if(pendingPages.has(url.href))return;
    pendingPages.add(url.href);
    const hint=document.createElement('link');
    hint.rel='prefetch';hint.href=url.href;hint.as='document';
    hint.setAttribute('fetchpriority','low');
    document.head.append(hint);
  }
  const links=[...document.querySelectorAll('#nav a')];
  links.forEach(link=>{
    link.addEventListener('pointerenter',()=>warmPage(link),{passive:true});
    link.addEventListener('focus',()=>warmPage(link),{passive:true});
    link.addEventListener('touchstart',()=>warmPage(link),{passive:true});
  });
  function warmIdle(){
    const run=()=>links.forEach(warmPage);
    if('requestIdleCallback' in window)window.requestIdleCallback(run,{timeout:2500});
    else setTimeout(run,1200);
  }
  if(document.readyState==='complete')warmIdle();
  else window.addEventListener('load',warmIdle,{once:true});
}
