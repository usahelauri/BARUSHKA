(() => {
  'use strict';
  const id = 0;
  const key = 'shipuchka:analytics:v1:' + id;
  const lifetime = 180 * 86400000;
  const settings = document.querySelector('[data-settings]');
  const info = document.body.classList.contains('legal');
  let sessionChoice, loading = false, active = false, timer;
  const panel = document.createElement('aside');
  panel.className = 'cookie-panel';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby','cookie-heading');
  panel.innerHTML = `<strong id="cookie-heading">Разрешить аналитику?</strong>
    <p>Яндекс Метрика использует cookie, чтобы считать посещения и показывать, какие страницы интересны гостям. Без неё сайт тоже работает. Выбор можно изменить внизу страницы.</p>
    <p><a href="privacy.html#cookies" target="_blank" rel="noopener">О cookie</a> · <a href="privacy.html#consent" target="_blank" rel="noopener">Текст согласия</a></p>
    <p data-current></p>
    <div class="cookie-options"><button type="button" value="no">Отклонить</button><button type="button" value="yes">Принять</button></div>`;
  document.body.append(panel);
  const current = panel.querySelector('[data-current]');
  function read() {
    let v = sessionChoice;
    if (!v) try { v = JSON.parse(localStorage.getItem(key)); } catch {}
    if (v && ['yes','no'].includes(v.choice) && v.at <= Date.now() && v.at > Date.now()-lifetime) return v;
    return null;
  }
  function show() {
    const saved = read();
    current.textContent = !id ? 'Счётчик пока отключён. При подключении мы спросим вас снова.' :
      saved ? (saved.choice === 'yes' ? 'Вы разрешили аналитику.' : 'Вы отказались от аналитики.') : '';
    current.hidden = !current.textContent;
    panel.hidden = false;
  }
  function stop() {
    if (active) {
      try { window.ym(id, 'destruct'); } catch {}
      active = false;
    }
  }
  function start() {
    if (!id || info || active || loading || read()?.choice !== 'yes') return;
    if (window.ym) {
      window.ym(id,'init',{defer:true,clickmap:false,trackLinks:false,webvisor:false,accurateTrackBounce:false,trackHash:false});
      active = true;
      window.ym(id,'hit',location.origin + location.pathname,{title:document.title,referer:''});
      return;
    }
    const tag = document.createElement('script');
    loading = true;
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
    tag.onload = () => { loading = false; if (window.ym) start(); };
    tag.onerror = () => { loading = false; };
    document.head.append(tag);
  }
  function refresh() {
    clearTimeout(timer);
    const v = read();
    if (!v) { stop(); if (!info && id) show(); return; }
    panel.hidden = true;
    if (v.choice === 'yes') start(); else stop();
    timer = setTimeout(refresh,Math.min(86400000,v.at+lifetime-Date.now()+1));
  }
  settings.hidden = false;
  settings.onclick = () => { show(); panel.querySelector('button').focus({preventScroll:true}); };
  panel.addEventListener('click', event => {
    const choice = event.target.value;
    if (!['yes','no'].includes(choice)) return;
    const value = {choice, at:Date.now()};
    try { localStorage.setItem(key,JSON.stringify(value)); sessionChoice = null; }
    catch { sessionChoice = value; }
    const returnFocus = settings.getBoundingClientRect().top < innerHeight;
    refresh();
    if (returnFocus) settings.focus({preventScroll:true});
  });
  window.addEventListener('storage', e => {
    if (!e.key || e.key === key) { sessionChoice = null; refresh(); }
  });
  window.addEventListener('pageshow', refresh);
  refresh();
})();
