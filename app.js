'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const about = document.body.classList.contains('about');
const home = about ? 'index.html' : '';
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
  close:'<path d="m5 5 14 14m0-14L5 19"/>'
};
function icon(key) {
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
}
const scenarios = {
  corporate: {name:'Корпоратив', title:'Встреча гостей', copy:'Если гости приходят одновременно, заранее подготовим первую подачу. Число барменов и стоек подберём под программу вечера.', need:'Время заезда, общий перерыв и требования к документам.', photo:'Стойка в зале', detail:'Подача в перерыве', menu:[0,1,2]},
  wedding: {name:'Свадьба', title:'Меню для пары', copy:'Подберём два напитка по вкусам пары и безалкогольную версию. Согласуем бокалы и оформление с декоратором.',need:'Время церемонии и ужина, любимые вкусы и цвета.',photo:'Бар у места церемонии',detail:'Бокалы и сервировка',menu:[2,0,3]},
  private: {name:'Частный вечер', title:'Компактная стойка',copy:'Посмотрим, где удобнее поставить бар дома, в саду или в зале. Заранее обсудим место для льда и мойки посуды.',need:'Размеры рабочей зоны, доступ в помещение и время окончания.',photo:'Стойка на террасе',detail:'Коктейли на подносе',menu:[3,2,1]},
  brand: {name:'Презентация', title:'Бар для презентации', copy:'Предложим подачу в цветах бренда. Макеты стойки и меню согласуем до печати. Для пиковых часов рассчитаем число точек выдачи.',need:'Фирменные цвета, поток гостей и срок согласования макетов.',photo:'Оформление стойки',detail:'Напитки в цветах бренда',menu:[1,3,0]}
};
const menu = [
  ['Груша и шалфей','Груша, лимон, шалфей, содовая',true,'Груша в высоком бокале'],
  ['Грейпфрут и розмарин','Грейпфрут, лайм, розмарин, джин',false,'Бокал с веточкой розмарина'],
  ['Малина и базилик','Малина, базилик, лимон, содовая',true,'Подача с малиной и базиликом'],
  ['Маракуйя и лайм','Маракуйя, лайм, ваниль, ром',false,'Коктейль в креманке']
];
const keys = Object.keys(scenarios);
let currentEvent = 'corporate';
const logo = `<a class="logo" href="index.html" aria-label="Шипучий бар, главная"><img src="assets/glass.svg" alt=""><span>Шипучий<br>бар</span></a>`;
$('header').innerHTML = `<div class="wrap bar">${logo}
  <nav id="nav"><a href="${home}#events">События</a><a href="${home}#menu">Меню</a><a href="${home}#price">Смета</a><a href="${home}#faq">Вопросы</a><a href="about.html" ${about?'aria-current="page"':''}>О нас и работы</a></nav>
  <div class="quick"><a class="outline call" href="tel:+79939191383" aria-label="Позвонить по номеру 8 993 919-13-83"><i data-icon="phone"></i>8 993 919-13-83</a><a class="round tg-icon" href="https://t.me/mixxxiko" target="_blank" rel="noopener noreferrer" aria-label="Написать в Telegram @mixxxiko"><i data-icon="tg"></i></a></div>
  <button class="round mobile" aria-controls="nav" aria-expanded="false" aria-label="Меню сайта">${icon('menu')}</button></div>`;
const toggle = $('.mobile');
function nav(open){
  toggle.setAttribute('aria-expanded', open);
  toggle.innerHTML=icon(open?'close':'menu');
  $('#nav').classList.toggle('open',open);
}
toggle.onclick=()=>nav(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(toggle) && $('#nav').classList.contains('open')) nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('#nav').classList.contains('open')){nav(false);toggle.focus()}});
$('footer').innerHTML = `${logo}<a class="textlink" href="#contacts">Контакты</a><a class="textlink" href="#top">Наверх ↑</a>`;
document.body.insertAdjacentHTML('beforeend', `<div class="sticky" hidden>
  <a class="btn" href="https://t.me/mixxxiko" target="_blank" rel="noopener noreferrer">${icon('tg')}Telegram</a>
  <a class="btn" href="tel:+79939191383">${icon('phone')}Позвонить</a>
</div>`);
$$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
document.body.insertAdjacentHTML('afterbegin',`<div class="space" aria-hidden="true">${'<i></i>'.repeat(14)}${'<b></b>'.repeat(7)}</div>`);
const dock=$('.sticky'), hero=$('.hero'), contacts=$('#contacts');
function sticky(){
  dock.hidden=hero.getBoundingClientRect().bottom>0 || contacts.getBoundingClientRect().top<innerHeight;
}
['scroll','resize','pageshow'].forEach(event=>window.addEventListener(event,sticky,{passive:true}));
sticky();

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function appear(el,dx=0,dy=18,delay=0){
  if(reduced.matches || !el.animate) return;
  el.animate([{opacity:0,translate:`${dx}px ${dy}px`},{opacity:1,translate:'0 0'}],
    {duration:420,easing:'cubic-bezier(.22,.75,.22,1)',delay,fill:'backwards'});
}
const galleries={
  cover:['Стойка и команда','Коктейли крупным планом','Гости у бара'],
  team:['Команда за стойкой','Подготовка ингредиентов','Бармен в работе'],
  details:['Наша посуда','Барный инвентарь','Стойка на площадке']
};
function placeholder(label){
  return `<div class="photo">${icon('camera')}<span>Место для фото</span><strong>${label}</strong></div>`;
}
function gallery(el, list, cover=false){
  let index=0, start;
  el.innerHTML=`<figure><div class="frame"></div>
    <figcaption><div class="caption" aria-live="polite"></div><div class="arrows">
      <button class="round prev" aria-label="Предыдущее фото">${icon('left')}</button>
      <button class="round next" aria-label="Следующее фото">${icon('right')}</button>
    </div></figcaption></figure>`;
  const frame=el.querySelector('.frame');
  function show(delta){
    index=(index+delta+list.length)%list.length;
    const art=cover && index===0;
    frame.innerHTML=art?'<img src="assets/pop.webp" fetchpriority="high" width="1140" height="912" alt="Комиксная иллюстрация с двумя коктейлями">':placeholder(list[index]);
    if(delta) appear(frame.firstElementChild,delta*32,0);
    el.querySelector('.caption').innerHTML=`<small>0${index+1} / 0${list.length}</small><b>${art?'Место для фото · '+list[index]:list[index]}</b>`;
  }
  el.querySelector('.prev').onclick=()=>show(-1);
  el.querySelector('.next').onclick=()=>show(1);
  frame.ontouchstart=e=>{start=e.touches[0].clientX};
  frame.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50)show(dx<0?1:-1)};
  show(0);
}
$$('[data-gallery]').forEach(el=>gallery(el,galleries[el.dataset.gallery],el.dataset.gallery==='cover'));
$('.events').innerHTML=keys.map(k=>`<button data-event="${k}">${icon(k)}${scenarios[k].name}</button>`).join('');
function renderEvent(key,animate=false){
  currentEvent=key;
  const s=scenarios[key];
  $$('[data-event]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.event===key));
  $('#scenario').innerHTML=`<small>Концепция · ${s.name}</small><h3>${s.title}</h3>
    <p>${s.copy}</p><p><b>Что уточним</b><br>${s.need}</p>
    ${about?`<a class="btn" href="#contacts">Обсудить мероприятие ${icon('up')}</a>`:
    `<div class="actions"><a href="#menu" class="btn">К меню ${icon('down')}</a><a class="textlink" href="about.html#${key}">Наши работы ${icon('up')}</a></div>`}`;
  gallery($('#example'),[s.photo,s.detail]);
  if(!about) renderMenu();
  if(animate){
    appear($('#scenario'));
    appear($('#example'),18,0,50);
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
function renderMenu(){
  const ids=scenarios[currentEvent].menu.filter(id=>!$('#zero').checked||menu[id][2]);
  $('#drinks').innerHTML=ids.map(id=>{
    const [name,desc,zero,label]=menu[id];
    return `<article>${placeholder(label)}<small>${zero?'Без алкоголя':'С алкоголем'}</small><h3>${name}</h3><p>${desc}</p></article>`;
  }).join('');
}
if(!about) $('#zero').onchange=()=>{
  renderMenu();
  $$('#drinks article').forEach((el,i)=>appear(el,0,14,i*65));
  sticky();
};
renderEvent(currentEvent);
direct();
window.addEventListener('hashchange',direct);

if('IntersectionObserver' in window){
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting) continue;
      const el=entry.target;
      reveal.unobserve(el);
      if(el.getBoundingClientRect().top<0 || el.contains(document.activeElement)) continue;
      if(el.matches('.events,.experience,.brands,.founders,#drinks')){
        [...el.children].forEach((item,i)=>appear(item,0,20,i*65));
      }else appear(el);
    }
  },{rootMargin:'0px 0px -3% 0px'});
  $$('.section h2,.events,.experience,.brands,.founders,#drinks,.event-info,.estimate,.questions .gallery,.faq-list,.contacts .actions').forEach(el=>reveal.observe(el));
}
$$('details').forEach(el=>el.ontoggle=()=>{
  if(el.open) appear(el.querySelector('p'),0,-8);
  sticky();
});
