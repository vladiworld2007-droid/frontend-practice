'use strict';
(() => {
  const products = window.TECH_PRODUCTS || [];
  const find = id => products.find(p => p.id === id);
  const prefix = location.pathname.includes('/pages/') ? '../' : '';
  const money = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem('tl-' + key)) ?? fallback; } catch { return fallback; } };
  const save = (key, value) => { try { localStorage.setItem('tl-' + key, JSON.stringify(value)); } catch {} };
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let cart = read('cart', {});
  let history = read('viewed', []);
  let reviews = read('reviews', {});
  let promo = read('promo', '');
  const codes = {TECHNO10: 10, SALE15: 15};
  const discount = () => Object.hasOwn(codes, promo) ? codes[promo] : 0;
  const entries = () => Object.entries(cart).filter(([id, qty]) => find(id) && Number.isInteger(qty) && qty > 0);
  const total = () => entries().reduce((sum, [id, qty]) => sum + find(id).price * qty, 0);
  const final = () => total() - Math.round(total() * discount() / 100);
  const tools = document.querySelector('.header-feature-tools');
  if (tools) tools.insertAdjacentHTML('beforeend', `<a class="shop-header-link" href="${prefix}cart.html">Корзина <span id="shop-count">0</span></a>`);
  const count = () => { const el = document.querySelector('#shop-count'); if (el) el.textContent = entries().reduce((sum, [, qty]) => sum + qty, 0); };
  const dialog = document.createElement('dialog');
  dialog.className = 'feature-dialog shop-dialog';
  dialog.setAttribute('aria-labelledby', 'shop-title');
  dialog.innerHTML = '<div class="feature-dialog__head"><h2 id="shop-title"></h2><button type="button" class="feature-dialog__close" aria-label="Закрыть">×</button></div><div class="shop-dialog-body"></div>';
  document.body.append(dialog);
  const body = dialog.querySelector('.shop-dialog-body');
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  const status = document.createElement('p');
  status.className = 'shop-notice';
  status.setAttribute('role', 'status');
  document.body.append(status);
  let timer;
  function notify(text) { status.textContent = text; status.classList.add('visible'); clearTimeout(timer); timer = setTimeout(() => status.classList.remove('visible'), 2500); }
  function add(id) { if (!find(id)) return; cart[id] = Math.min(99, (cart[id] || 0) + 1); save('cart', cart); count(); notify('Товар добавлен в корзину'); }
  function rating(id) { const list = reviews[id] || []; return list.length ? `${(list.reduce((s, x) => s + x.rating, 0) / list.length).toFixed(1)} / 5 · ${list.length} отзыв(ов)` : 'Пока нет отзывов'; }
  function remember(id) { history = [id, ...history.filter(x => x !== id)].slice(0, 6); save('viewed', history); renderHistory(); }
  function showProduct(id) {
    const p = find(id); if (!p) return;
    remember(id);
    dialog.querySelector('#shop-title').textContent = p.title;
    body.innerHTML = `<div class="feature-product"><img src="${prefix + p.image}" alt="${escape(p.title)}"><div><p>${escape(p.description)}</p><b>${money(p.price)}</b></div></div><button class="button button--primary" data-shop-add="${id}">В корзину</button><h3>Отзывы покупателей</h3><p>${rating(id)}</p><div>${(reviews[id] || []).map(x => `<article class="shop-review"><strong>${escape(x.name)} · ${'★'.repeat(x.rating)}${'☆'.repeat(5-x.rating)}</strong><p>${escape(x.text)}</p></article>`).join('')}</div><form class="feature-form" id="shop-review-form"><label>Имя<input name="author" required maxlength="60"></label><label>Оценка<select name="rating">${[5,4,3,2,1].map(n => `<option value="${n}">${n} из 5</option>`).join('')}</select></label><label>Отзыв<textarea name="text" required maxlength="1000" rows="3"></textarea></label><button class="button button--primary">Оставить отзыв</button></form><p class="feature-muted">Отзывы сохраняются в этом браузере.</p>`;
    body.querySelector('form').onsubmit = e => {
      e.preventDefault(); const f = new FormData(e.target);
      const name = f.get('author').trim(), text = f.get('text').trim();
      if (!name || !text) return;
      reviews[id] = [...(reviews[id] || []), {name, text, rating: Number(f.get('rating'))}];
      save('reviews', reviews); updateRatings(); showProduct(id);
    };
    if (!dialog.open) dialog.showModal();
  }
  function updateRatings() { document.querySelectorAll('[data-shop-rating]').forEach(el => el.textContent = rating(el.dataset.shopRating)); }
  document.querySelectorAll('.product-card').forEach(card => {
    const p = products.find(x => x.title === card.querySelector('.product-card__title')?.textContent.trim()); if (!p) return;
    const actions = document.createElement('div'); actions.className = 'product-extra-actions';
    actions.innerHTML = `<button type="button" data-shop-add="${p.id}">В корзину</button><button type="button" data-shop-view="${p.id}">Подробнее и отзывы</button><small class="shop-rating" data-shop-rating="${p.id}"></small>`;
    card.querySelector('.product-card__body')?.append(actions);
    card.querySelectorAll('a[href*="product.html"]').forEach(a => { a.dataset.shopView = p.id; });
  });
  const detail = document.querySelector('.product-detail__actions');
  if (detail) { detail.insertAdjacentHTML('beforeend', '<button class="button button--primary" data-shop-add="item-1">В корзину</button><button class="button button--outline" data-shop-view="item-1">Отзывы покупателей</button>'); }
  const main = document.querySelector('main');
  let recent;
  if (main && !document.querySelector('#shop-cart')) {
    recent = document.createElement('section'); recent.className = 'section container shop-recent'; main.append(recent);
  }
  function renderHistory() {
    if (!recent) return;
    const viewed = history.map(find).filter(Boolean);
    recent.hidden = !viewed.length;
    recent.innerHTML = `<div class="section-heading"><h2 class="section-heading__title">Недавно просмотренные</h2><button class="button button--outline" data-shop-clear>Очистить историю</button></div><div class="shop-recent-grid">${viewed.map(p => `<button class="shop-recent-item" data-shop-view="${p.id}"><img src="${prefix+p.image}" alt=""><strong>${escape(p.title)}</strong><span>${money(p.price)}</span></button>`).join('')}</div>`;
  }
  const cartPage = document.querySelector('#shop-cart');
  function renderCart(message = '') {
    if (!cartPage) return;
    cartPage.innerHTML = entries().length ? `<div class="shop-cart-layout"><div>${entries().map(([id, qty]) => { const p = find(id); return `<article class="shop-cart-row"><img src="${p.image}" alt=""><div><h2>${escape(p.title)}</h2><p>${money(p.price)} за шт.</p><div class="shop-quantity"><button data-shop-change="${id}" data-delta="-1" aria-label="Уменьшить количество ${escape(p.title)}" ${qty===1?'disabled':''}>−</button><span>${qty}</span><button data-shop-change="${id}" data-delta="1" aria-label="Увеличить количество ${escape(p.title)}" ${qty===99?'disabled':''}>+</button></div><button class="feature-remove" data-shop-remove="${id}">Удалить</button></div><strong>${money(p.price*qty)}</strong></article>`; }).join('')}</div><aside class="shop-summary"><h2>Ваш заказ</h2><p>Товары: ${money(total())}</p><p>Скидка (${discount()}%): ${money(total()-final())}</p><form class="feature-form" id="shop-promo"><label>Промокод<input name="code" maxlength="30" value="${escape(promo)}" placeholder="Введите промокод"></label><button class="button button--outline">Применить</button></form><p role="status">${escape(message)}</p><button class="feature-remove" data-shop-reset-promo>Сбросить промокод</button><h2>Итого: ${money(final())}</h2><a class="button button--primary" href="order.html?cart=1">Оформить заявку</a></aside></div>` : '<div class="shop-summary"><h2>Корзина пока пуста</h2><a class="button button--primary" href="catalog.html">Перейти в каталог</a></div>';
    cartPage.querySelector('form')?.addEventListener('submit', e => { e.preventDefault(); const code = new FormData(e.target).get('code').trim().toUpperCase(); if (!Object.hasOwn(codes, code)) { renderCart('Промокод не найден.'); return; } promo = code; save('promo', promo); renderCart('Промокод применён.'); });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-shop-add],[data-shop-view],[data-shop-clear],[data-shop-change],[data-shop-remove],[data-shop-reset-promo]'); if (!b) return;
    e.preventDefault();
    if (b.dataset.shopAdd) add(b.dataset.shopAdd);
    if (b.dataset.shopView) showProduct(b.dataset.shopView);
    if (b.hasAttribute('data-shop-clear')) { history = []; save('viewed', history); renderHistory(); }
    if (b.dataset.shopChange) { const id = b.dataset.shopChange; cart[id] = Math.max(1, Math.min(99, cart[id] + Number(b.dataset.delta))); save('cart', cart); count(); renderCart(); }
    if (b.dataset.shopRemove) { delete cart[b.dataset.shopRemove]; save('cart', cart); count(); renderCart(); }
    if (b.hasAttribute('data-shop-reset-promo')) { promo = ''; save('promo', promo); renderCart('Промокод сброшен.'); }
  });
  if (new URLSearchParams(location.search).get('cart') === '1' && entries().length) {
    const select = document.querySelector('#order-product'), comment = document.querySelector('#order-comment');
    if (select && comment) {
      const option = new Option('Товары из корзины', 'cart', true, true); select.add(option);
      comment.value = entries().map(([id, qty]) => `${find(id).title} × ${qty}`).join('\n') + `\nИтого: ${money(final())}` + (discount() ? ` (промокод ${promo})` : '');
    }
  }
  if (detail) remember('item-1');
  count(); updateRatings(); renderHistory(); renderCart();
})();
