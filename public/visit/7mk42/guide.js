(() => {
  'use strict';
  const one = (sel, root = document) => root.querySelector(sel);
  const all = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const cards = all('.card');
  const figures = all('.hero figure');
  const zoom = one('#zoom');
  const initialZoomLabel = zoom.getAttribute('aria-label');
  zoom.addEventListener('close', () => {
    zoom.classList.remove('big', 'mapview');
    zoom.setAttribute('aria-label', initialZoomLabel);
  });
  const tray = one('.tray');
  const comparison = one('#compare');
  const choices = new Set();
  const selectionLimit = 6;
  const selected = btn => btn.getAttribute('aria-pressed') === 'true';
  const gallery = () => one('dialog.detail[open]');
  const slides = () => all('.thumbs button', gallery());
  const current = () => slides().findIndex(selected);

  const language = document.documentElement.lang.split('-')[0];
  const propertyCodes = new Map(cards.map(card => [card.dataset.key, card.dataset.code]));

  // Budget estimates use the displayed asking price, not the tax or commission base.
  const costs = one('#cost-dialog');
  function formatYen(yen) {
    if (language === 'es') return yen.toLocaleString('es-ES') + ' JPY';
    const hundredMillions = Math.floor(yen / 100000000);
    const tenThousands = (yen % 100000000) / 10000;
    const high = hundredMillions ? hundredMillions + (language === 'ja' ? '億' : '亿') : '';
    const low = tenThousands ? tenThousands.toLocaleString('ja-JP', { maximumFractionDigits: 4 }) + '万' : '';
    return high + low + (language === 'ja' ? '円' : '日元');
  }

  // Reuse the localized rows in the example, property details and comparison table.
  for (const price of all('.detail .value[data-yen]')) {
    const yen = Number(price.dataset.yen);
    if (!Number.isSafeInteger(yen) || yen <= 0) continue;
    const estimate = Math.round(yen * 8 / 100);
    const panel = document.createElement('div');
    panel.className = 'property-budget';
    const lines = one('#costs .budget-lines').cloneNode(true);
    const [expenses, total] = all('dd', lines);
    expenses.textContent = formatYen(estimate);
    total.textContent = formatYen(yen + estimate);
    panel.append(lines);
    if (price.dataset.priceNote) {
      const note = document.createElement('p');
      note.className = 'price-note';
      note.textContent = price.dataset.priceNote;
      panel.append(note);
    }
    panel.append(one('#cost-link').content.cloneNode(true));
    price.after(panel);
  }

  function showCosts(copy) {
    // Keep the original dialog open so returning preserves the scroll position and photo.
    one('#cost-name', costs).textContent = one('h2', copy).textContent;
    const base = one('#costs .base-price').cloneNode(true);
    one('strong', base).textContent = one('.value', copy).textContent;
    const summary = one('.budget-example', costs);
    summary.replaceChildren(base, one('.budget-lines', copy).cloneNode(true));
    const note = one('.price-note', copy);
    if (note) summary.append(note.cloneNode(true));
    if (!one('.cost-notes', costs)) {
      one('.cost-content', costs).append(one('#costs .cost-notes').cloneNode(true));
    }
    costs.showModal();
    costs.scrollTop = 0;
  }

  // Count successful opens via same-origin static requests. Returning to an
  // already open dialog, zooming and changing photos do not call this.
  function countOpen(key, kind) {
    const code = propertyCodes.get(key);
    if (location.protocol === 'file:' || !/^(ja|zh|es)$/.test(language) || !/^[A-L]$/.test(code)) return;
    if (!window.fetch) return;
    void fetch(`./views/${language}/${kind}/${code}.txt`, {
      mode: 'same-origin', credentials: 'omit', referrerPolicy: 'no-referrer',
      cache: 'no-store', keepalive: true,
    }).catch(() => {}); // Never block a viewing or retry a failed count.
  }

  function filter(tab) {
    for (const button of all('.tabs button')) button.setAttribute('aria-pressed', button === tab);
    const group = tab.dataset.filter;
    for (const card of cards) card.hidden = group !== 'all' && card.dataset.group !== group;
  }
  filter(one('.tabs button'));

  function hero(step) {
    const index = (figures.findIndex(f => !f.hidden) + step + figures.length) % figures.length;
    const img = one('img', figures[index]);
    if (!img.hasAttribute('src')) img.src = img.dataset.hero;
    figures.forEach((f, i) => { f.hidden = i !== index; });
    one('.steps').textContent = '0' + (index + 1) + ' / 0' + figures.length;
  }

  function slide(index) {
    const root = gallery();
    const list = slides();
    const i = (index + list.length) % list.length;
    const item = list[i];
    const title = one('h2', root).textContent;
    const caption = item.getAttribute('aria-label').replace(/ [0-9]+$/, '') + '　' + (i + 1) + ' / ' + list.length;
    list.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    const img = one('.large', root);
    img.src = item.dataset.src;
    img.alt = title + ' · ' + caption;
    one('.caption', root).textContent = caption;
    const rail = item.parentElement;
    rail.scrollLeft = item.offsetLeft - list[0].offsetLeft - (rail.clientWidth - item.offsetWidth) / 2;
    if (zoom.open) {
      zoom.classList.remove('big');
      one('img', zoom).src = img.src;
      one('img', zoom).alt = img.alt;
      one('span', zoom).textContent = caption;
      one('div', zoom).scrollTo(0, 0);
    }
  }

  function show(id, src) {
    const modal = document.getElementById(id);
    if (modal.open) return;
    modal.showModal();
    countOpen(id, 'detail');
    modal.scrollTop = 0;
    for (const img of all('img[data-thumb]', modal)) {
      if (img.closest('button').parentElement.children.length < 8 || Array.from(img.closest('button').parentElement.children).indexOf(img.closest('button')) < 5) img.loading = 'eager';
      img.src = img.dataset.thumb;
      delete img.dataset.thumb;
    }
    slide(Math.max(0, slides().findIndex(b => b.dataset.src === src)));
  }

  function refresh() {
    const n = choices.size;
    tray.hidden = !n;
    one('span', tray).textContent = n + ' / ' + selectionLimit;
    const compare = one('[data-action="compare"]');
    compare.disabled = n < 2;
    compare.textContent = n < 2 ? compare.dataset.single : compare.dataset.multiple;
    for (const card of cards) {
      const yes = choices.has(card.dataset.key);
      const button = one('[data-action="select"]', card);
      button.setAttribute('aria-pressed', yes);
      button.replaceChildren(one(yes ? '#added' : '#add').content.cloneNode(true));
    }
  }

  const pageTop = one('.page-top');
  new IntersectionObserver(([entry]) => {
    pageTop.hidden = entry.isIntersecting || entry.boundingClientRect.top > 0;
  }).observe(one('.hero'));

  function goToTop() {
    for (const dialog of all('dialog[open]').reverse()) dialog.close();
    if (location.hash) history.replaceState(history.state, '', '#top');
    one('#top').focus({preventScroll:true});
    window.scrollTo({left:0, top:0, behavior:'instant'});
  }

  function compare() {
    const specs = Array.from(choices, id => {
      const copy = one('.copy', document.getElementById(id));
      const data = new Map(all('dl>div', copy).map(div => [div.dataset.label, one('dd', div).textContent]));
      return { id, name: one('h2', copy).textContent, price: one('.value', copy).textContent, data };
    });
    const table = document.createElement('table');
    const head = table.createTHead().insertRow();
    head.append(document.createElement('th'));
    for (const item of specs) {
      const th = document.createElement('th');
      const link = document.createElement('button');
      link.textContent = item.name;
      link.dataset.action = 'open';
      link.dataset.key = item.id;
      th.append(link, document.createElement('br'), item.price);
      head.append(th);
    }
    const body = table.createTBody();
    const labels = new Set(specs.flatMap(s => Array.from(s.data.keys())));
    for (const label of labels) {
      const row = body.insertRow();
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = label;
      row.append(th);
      for (const spec of specs) row.insertCell().textContent = spec.data.get(label) || '—';
    }
    one('.table').replaceChildren(table);
    comparison.showModal();
    one('.table').scrollLeft = 0;
    comparison.scrollTop = 0;
  }

  document.addEventListener('click', event => {
    const target = event.target;
    if (target === one('img', zoom)) {
      const x = event.offsetX / target.offsetWidth;
      const y = event.offsetY / target.offsetHeight;
      zoom.classList.toggle('big');
      const scroller = target.parentElement;
      scroller.scrollTo(x * target.offsetWidth - scroller.clientWidth / 2, y * target.offsetHeight - scroller.clientHeight / 2);
      return;
    }
    if (target.tagName === 'DIALOG') {
      const rect = target.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) target.close();
      return;
    }
    const btn = target.closest('button[data-action]');
    if (!btn) return;
    const key = btn.closest('[data-key]')?.dataset.key;
    const action = btn.dataset.action;
    switch (action) {
      case 'to-class':
      case 'to-health': {
        const box = btn.closest('dialog');
        const heading = one(action === 'to-class' ? '.to-class' : '.life h3', box);
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:'start'});
        break;
      }
      case 'page-top': goToTop(); break;
      case 'costs': showCosts(btn.closest('.copy')); break;
      case 'to-detail': {
        const detail = document.getElementById(key);
        if (detail.open) btn.closest('dialog').close();
        else show(key);
        break;
      }
      case 'area': {
        const box = document.getElementById('area-' + key);
        if (box.open) {
          btn.closest('dialog').close();
          break;
        }
        const link = one('.to-detail', box);
        link.textContent = btn.closest('.detail') ? link.dataset.back : link.dataset.view;
        const img = one('[data-map]', box);
        if (!img.hasAttribute('src')) img.src = img.dataset.map;
        box.showModal();
        countOpen(key, 'area');
        box.scrollTop = 0;
        break;
      }
      case 'map': {
        const original = one('img', btn);
        const img = one('img', zoom);
        img.src = original.src;
        img.alt = original.alt;
        one('span', zoom).textContent = original.alt;
        zoom.classList.remove('big');
        zoom.classList.add('mapview');
        zoom.setAttribute('aria-label', original.alt);
        zoom.showModal();
        one('div', zoom).scrollTo(0, 0);
        break;
      }
      case 'tab': filter(btn); break;
      case 'open': show(key, btn.closest('figure')?.querySelector('img').getAttribute('src')); break;
      case 'close': btn.closest('dialog').close(); break;
      case 'slide': slide(slides().indexOf(btn)); break;
      case 'prev':
      case 'next': {
        const step = action === 'next' ? 1 : -1;
        if (btn.closest('.hero')) hero(step);
        else slide(current() + step);
        break;
      }
      case 'plan':
        slide(slides().findIndex(el => el.dataset.kind === 'plan'));
        zoom.showModal();
        slide(current());
        break;
      case 'zoom': zoom.showModal(); slide(current()); break;
      case 'select':
        if (choices.has(key)) choices.delete(key);
        else if (choices.size >= selectionLimit) {
          one('span', tray).textContent = one('#limit').content.textContent;
          return;
        } else choices.add(key);
        refresh();
        break;
      case 'clear': choices.clear(); refresh(); break;
      case 'compare': compare(); break;
    }
  });
  document.addEventListener('keydown', event => {
    if (costs?.open || event.target.closest('.neighborhood') || zoom.classList.contains('mapview') || !gallery() || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    slide(current() + (event.key === 'ArrowRight' ? 1 : -1));
  });
  for (const el of all('.large, #zoom img, .hero')) {
    let touch = null;
    el.addEventListener('touchstart', e => {
      touch = e.touches.length === 1 ? e.touches[0] : null;
    }, {passive:true});
    el.addEventListener('touchend', e => {
      if (zoom.classList.contains('mapview') || !touch || (zoom.open && zoom.classList.contains('big'))) return;
      const dx = e.changedTouches[0].clientX - touch.clientX;
      const dy = e.changedTouches[0].clientY - touch.clientY;
      touch = null;
      if (Math.abs(dx) < 48 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      const step = dx < 0 ? 1 : -1;
      if (el.matches('.hero')) hero(step);
      else slide(current() + step);
    }, {passive:true});
  }
})();
