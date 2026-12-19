'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const about = document.body.classList.contains('about');
const home = about ? 'index.html' : '';
const icons = {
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
const optionNames = ['Безалкогольное меню','Оформление стойки','Печать меню','Дополнительная стойка'];
const keys = Object.keys(scenarios);
const defaults = () => ({type:'corporate', drinks:[], options:[], project:''});
let state = defaults();
try {
  const saved = JSON.parse(sessionStorage.getItem('bar-selection'));
  if(saved) {
    for(const key of ['type','project']) if(saved[key]==='' || keys.includes(saved[key])) state[key] = saved[key];
    state.drinks = menu.map((_,i)=>i).filter(i=>saved.drinks.includes(i));
    state.options = optionNames.filter(name=>saved.options.includes(name));
  }
} catch {}
function save() {
  // Only public catalog identifiers are carried across pages.
  try {sessionStorage.setItem('bar-selection', JSON.stringify(state));} catch {}
}
const logo = `<a class="logo" href="index.html" aria-label="Шипучий бар, главная"><img src="assets/glass.svg" alt=""><span>Шипучий<br>бар</span></a>`;
$('header').innerHTML = `<div class="wrap bar">${logo}
  <nav id="nav"><a href="${home}#events">События</a><a href="${home}#menu">Меню</a><a href="${home}#price">Смета</a><a href="${home}#faq">Вопросы</a><a href="about.html" ${about?'aria-current="page"':''}>О нас и работы</a></nav>
  <a class="outline" href="${home}#brief">Получить расчёт ${icon('up')}</a>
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
const docs = '<button type="button" class="textlink" data-doc="policy">Политика обработки персональных данных</button><button type="button" class="textlink" data-doc="consent">Согласие на обработку данных</button>';
$('footer').innerHTML = `${logo}<div class="docs"></div><a class="textlink" href="#top">Наверх ↑</a>`;
$$('.docs').forEach(el=>el.innerHTML=docs);
document.body.insertAdjacentHTML('beforeend', `<dialog aria-labelledby="doc-title"><button class="round" aria-label="Закрыть">${icon('close')}</button><small>Проект документа</small><h3 id="doc-title"></h3><p></p><p>До запуска необходимо указать оператора, контакты для обращений, сроки обработки и порядок удаления данных.</p></dialog>
  <a class="btn sticky" hidden href="${home}#brief">Получить расчёт ${icon('up')}</a>`);
const dialog=$('dialog');
dialog.querySelector('button').onclick=()=>dialog.close();
$$('[data-doc]').forEach(button=>button.onclick=()=>{
  const consent = button.dataset.doc==='consent';
  $('#doc-title').textContent=consent?'Согласие на обработку персональных данных':'Политика обработки персональных данных';
  $('dialog p').textContent=consent?'Здесь будет отдельное согласие на обработку данных мероприятия и выбранного контакта для подготовки расчёта. В прототипе отметка служит для проверки формы. Согласие не регистрируется.':'Прототип проверяет поля в открытой странице. Контакт и текст заявки не отправляются на сервер и не записываются в хранилище сайта. Во вкладке сохраняется только выбор из каталога. Аналитика и рекламные сервисы не подключены.';
  dialog.showModal();
});
$$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
document.body.insertAdjacentHTML('afterbegin',`<div class="space" aria-hidden="true">${'<i></i>'.repeat(14)}${'<b></b>'.repeat(7)}</div>`);
function sticky(){
  $('.sticky').hidden=$('.hero').getBoundingClientRect().bottom>0 || (!about && $('#brief').getBoundingClientRect().top<innerHeight) || !!document.activeElement.closest('form') || $('footer').getBoundingClientRect().top<innerHeight;
}
['scroll','resize','focusin','focusout'].forEach(event=>window.addEventListener(event,sticky,{passive:true}));
sticky();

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
const current=()=>state.type||'corporate';
function choose(type){
  state.type=type;
  if(state.project!==type) state.project='';
  save();
  renderEvent();
}
function renderEvent(){
  const key=current(), s=scenarios[key];
  $$('[data-event]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.event===key));
  $('#scenario').innerHTML=`<small>Концепция · ${s.name}</small><h3>${s.title}</h3>
    <p>${s.copy}</p><p><b>Что уточним</b><br>${s.need}</p>
    ${about?`<a class="btn" id="similar" href="index.html#brief">Хочу похожий бар ${icon('up')}</a>`:
    `<div class="actions"><a href="#menu" class="btn">К меню ${icon('down')}</a><a class="textlink" href="about.html#${key}">Наши работы ${icon('up')}</a></div>`}`;
  gallery($('#example'),[s.photo,s.detail]);
  if(about) $('#similar').onclick=()=>{state.project=state.type=key;save()};
  else {
    $('#type').value=state.type;
    renderMenu();
    if(!$('#second').hidden) summary();
  }
}
$$('[data-event]').forEach(b=>b.onclick=()=>{
  choose(b.dataset.event);
  try { history.replaceState(null,'','#'+b.dataset.event); } catch {}
});
function direct(){
  const key=location.hash.slice(1);
  if(keys.includes(key)){
    choose(key);
    $('.events').closest('section').scrollIntoView({behavior:'instant'});
  }
}
function drinksLabel(){return state.drinks.map(id=>menu[id][0]).join(', ')}
function renderMenu(){
  const ids=scenarios[current()].menu.filter(id=>!$('#zero').checked||menu[id][2]);
  $('#drinks').innerHTML=ids.map(id=>{
    const [name,desc,zero,label]=menu[id], chosen=state.drinks.includes(id);
    return `<article>${placeholder(label)}<small>${zero?'Без алкоголя':'С алкоголем'}</small><h3>${name}</h3><p>${desc}</p>
      <button class="outline" data-drink="${id}" aria-pressed="${chosen}">${chosen?'Убрать из заявки −':'Добавить в заявку +'}</button></article>`;
  }).join('');
  $$('[data-drink]').forEach(b=>b.onclick=()=>{
    const id=Number(b.dataset.drink);
    state.drinks=state.drinks.includes(id)?state.drinks.filter(n=>n!==id):[...state.drinks,id];
    if(!menu[id][2] && state.options.includes(optionNames[0])){
      state.options=state.options.filter(x=>x!==optionNames[0]);
      $('#option-note').textContent='';
    }
    save();renderMenu();
    $(`[data-drink="${id}"]`).focus({preventScroll:true});
  });
  const selected=$('#selected');
  selected.textContent=state.drinks.length?'В заявке — '+drinksLabel():'';
  if(state.drinks.length){
    const remove=document.createElement('button');
    remove.type='button';
    remove.className='textlink';
    remove.textContent='Убрать все напитки';
    remove.onclick=()=>{state.drinks=[];save();renderMenu()};
    selected.append(remove);
  }
  $('#picks').textContent=[state.project?'Концепция «'+scenarios[state.project].title+'»':'',drinksLabel()].filter(Boolean).join(' · ');
  $$('[data-option]').forEach(input=>input.checked=state.options.includes(input.value));
  if(!$('#second').hidden) summary();
}
function moscowDate(){
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
}
function summary(){
  const parts=[$('#type').selectedOptions[0].text,$('#region').value,$('#region').selectedIndex?$('#city').value.trim():'',
    $('#later').checked?'Дата уточняется':$('#date').value.split('-').reverse().join('.'),
    'Гостей — '+$('#guests').value,$('#picks').textContent,...state.options,$('#notes').value.trim()];
  $('#review').textContent=parts.filter(Boolean).join('\n');
}
function setupForm(){
  const form=$('form'), date=$('#date'), later=$('#later'), region=$('#region'), city=$('#city'), contact=$('#contact');
  $('#type').insertAdjacentHTML('beforeend',keys.map(k=>`<option value="${k}">${scenarios[k].name}</option>`).join(''));
  $('#type').onchange=e=>{
    choose(e.target.value);
    if(keys.includes(location.hash.slice(1))) history.replaceState(null,'','#brief');
  };
  $('#zero').onchange=renderMenu;
  $('#zero').checked=state.options.includes(optionNames[0]);
  $('#options').innerHTML=optionNames.map(name=>`<label class="check"><input type="checkbox" data-option value="${name}">${name}</label>`).join('')+'<div role="status" id="option-note"></div>';
  if(state.options.length) $('#extras').open=true;
  $('#options').onchange=()=>{
    state.options=$$('[data-option]:checked').map(i=>i.value);
    const count=state.drinks.length;
    $('#zero').checked=state.options.includes(optionNames[0]);
    if($('#zero').checked) state.drinks=state.drinks.filter(id=>menu[id][2]);
    $('#option-note').textContent=count===state.drinks.length?'':'Алкогольные позиции убраны из заявки.';
    save();renderMenu();
  };
  region.onchange=()=>{city.parentNode.hidden=!region.selectedIndex};
  date.min=moscowDate();
  later.onchange=()=>{date.disabled=later.checked};
  function channel(){
    const n=$('#channel').selectedIndex;
    contact.value='';
    contact.type=['tel','text','email'][n];
    contact.placeholder=['+7 000 000-00-00','@example','test@example.org'][n];
    $('#contact-name').textContent=['Телефон','Имя пользователя','Электронная почта'][n];
  }
  $('#channel').onchange=channel;
  function clear(){
    $('#error').textContent='';
    form.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
  }
  form.oninput=clear;
  function error(field,message){
    field.setAttribute('aria-invalid','true');
    field.setAttribute('aria-describedby','error');
    $('#error').textContent=message;
    field.focus();
  }
  function step(id){
    clear();
    for(const k of ['first','second','done']) $('#'+k).hidden=k!==id;
    $('#'+id+' h3').focus({preventScroll:true});
    form.scrollIntoView({block:'start'});
  }
  $('#back').onclick=()=>step('first');
  $('#reset').onclick=()=>{
    form.reset();region.onchange();later.onchange();channel();
    $('#zero').checked=false;$('#extras').open=false;
    state=defaults();$('#option-note').textContent='';save();renderEvent();step('first');
  };
  form.onsubmit=e=>{
    e.preventDefault();clear();
    if(!$('#first').hidden){
      if(region.selectedIndex&&!city.value.trim()) return error(city,'Укажите населённый пункт.');
      if(!later.checked&&(!date.value||date.value<moscowDate()||!date.validity.valid)) return error(date,'Выберите сегодняшнюю или будущую дату либо отметьте «Дата уточняется».');
      if(!/^[1-9]\d*$/.test($('#guests').value.trim())) return error($('#guests'),'Укажите число гостей, например 80.');
      summary();step('second');return;
    }
    const value=contact.value.trim(), n=$('#channel').selectedIndex;
    const valid=[/^\+?[\d\s()-]+$/.test(value)&&/^\d{10,15}$/.test(value.replace(/\D/g,'')),/^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(value),/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)&&contact.validity.valid];
    if(!valid[n]) return error(contact,['Введите телефон с 10–15 цифрами.','Укажите имя пользователя, например @example.','Проверьте адрес электронной почты.'][n]);
    if(!$('#agree').checked) return error($('#agree'),'Для проверки отметьте согласие на обработку данных.');
    form.reset();$('#review').textContent='';step('done');
  };
}
if(!about)setupForm();
renderEvent();
direct();
window.addEventListener('hashchange',direct);
window.addEventListener('pageshow', event=>{
  if(event.persisted && !about) {
    try {
      const latest=JSON.parse(sessionStorage.getItem('bar-selection'));
      if(latest && (keys.includes(latest.type)||latest.type==='')){
        state.type=latest.type;
        state.project=keys.includes(latest.project)?latest.project:'';
        state.drinks=menu.map((_,i)=>i).filter(i=>latest.drinks.includes(i));
        state.options=optionNames.filter(name=>latest.options.includes(name));
        renderEvent();
      }
    } catch {}
  }
});
