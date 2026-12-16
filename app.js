(() => {
  'use strict';
  const WA = '628567325691';
  const $ = s => document.querySelector(s);
  const items = [...document.querySelectorAll('[data-en]')].map(el => [el, el.textContent]);
  const desc = $('meta[name=description]'), descId = desc.content;
  let lang = 'id';
  try { lang = localStorage.getItem('orvex-lang') || 'id'; } catch (e) {}

  function apply() {
    const en = lang === 'en';
    document.documentElement.lang = lang;
    items.forEach(([el, id]) => { el.textContent = en ? el.dataset.en : id; });
    desc.content = en ? 'ORVEX is an independent technology company building digital solutions and technology products.' : descId;
    $('#lang').textContent = en ? 'ID' : 'EN';
  }
  $('#lang').addEventListener('click', () => {
    lang = lang === 'id' ? 'en' : 'id';
    try { localStorage.setItem('orvex-lang', lang); } catch (e) {}
    apply();
  });

  const menu = $('#mnav'), burger = $('#burger');
  const toggle = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

  $('#wa-form').addEventListener('submit', e => {
    e.preventDefault();
    const lines = [...new FormData(e.target)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    const intro = lang === 'id' ? 'Halo ORVEX, saya ingin berkonsultasi.' : 'Hello ORVEX, I would like a consultation.';
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent([intro, '', ...lines].join('\n'))}`, '_blank', 'noopener');
  });
  apply();
})();
