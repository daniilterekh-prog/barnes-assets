// One drawing can represent several apartments. Keep every price paired with its own lot.
(() => {
  const catalog = window.OPUS_CATALOG || window.V64_CATALOG;
  const prefix = window.OPUS_CATALOG ? 'opus' : 'v64';
  const project = prefix === 'opus' ? 'OPUS' : 'Вавилова 64';
  const element = suffix => document.getElementById(prefix + '-' + suffix);
  const text = (tag, value, className = '') => {
    const node = document.createElement(tag);
    node.textContent = value;
    if (className) node.className = className;
    return node;
  };
  const dateLabel = value => new Intl.DateTimeFormat('ru-RU', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value + 'T12:00:00Z'));
  const offerDate = catalog.offersChecked ? dateLabel(catalog.offersChecked) : '';
  const metadata = document.querySelector('#residences .' + prefix + '-catalog-meta p:last-child');
  if (metadata) metadata.textContent = 'Планировки на ' + dateLabel(catalog.checked);
  const note = document.querySelector('#residences .' + prefix + '-catalog-note');
  if (note && offerDate) note.textContent = 'Цены на ' + offerDate;
  const format = new Intl.NumberFormat('ru-RU');
  const rubles = price => format.format(price) + ' ₽';
  const title = lot => lot.rooms === 0 ? 'Студия' : lot.rooms + (lot.rooms === 1 ? ' комната' : lot.rooms > 4 ? ' комнат' : ' комнаты');
  const label = lot => title(lot) + ' · ' + format.format(lot.square) + ' м²';
  const lots = new Map(catalog.lots.map(lot => [lot.id, lot]));
  const section = lot => prefix === 'v64' ? ({1:'А',2:'Б'}[lot.section] || lot.section) : lot.section;
  const price = lot => lot.offer?.price ? rubles(lot.offer.price) : 'По запросу';
  const details = lot => [
    ['Площадь', format.format(lot.square) + ' м²'], ['Этаж', String(lot.floor)],
    ['Секция', String(section(lot))], ['Квартира', '№ ' + lot.number]
  ];
  const features = lot => [...new Set([...(lot.features || []), ...(lot.offer?.extra || [])])];
  let limit = 3;
  let selectedLots = [];
  let zoom = 100;
  const dialog = element('plan-dialog');
  const image = element('plan-image');
  const selector = document.createElement('select');
  const picker = text('label', 'Квартира', 'lot-picker');
  picker.append(selector);
  const detailPanel = text('div', '', 'lot-detail-panel');
  element('plan-title').parentElement.after(detailPanel);
  function facts(rows) {
    const list = text('dl', '', 'lot-facts');
    for (const [name, value] of rows) {
      const row = document.createElement('div');
      row.append(text('dt', name), text('dd', value));
      list.append(row);
    }
    return list;
  }
  function setZoom(value) {
    zoom = Math.min(400, Math.max(100, value));
    image.style.width = zoom + '%';
    element('zoom-value').textContent = zoom + '%';
    element('zoom-in').disabled = zoom === 400;
    element('zoom-out').disabled = zoom === 100;
  }
  function showLot(lot) {
    element('plan-title').textContent = label(lot);
    image.src = lot.plan;
    image.alt = 'План квартиры № ' + lot.number + ' в ' + project;
    element('plan-inquiry').dataset.contactLabel = project + ' · квартира № ' + lot.number + ', ' + format.format(lot.square) + ' м²';
    const rows = [...details(lot), ['Стоимость', price(lot)]];
    if (lot.offer?.perMeter) rows.push(['Цена за м²', rubles(lot.offer.perMeter)]);
    if (lot.offer?.promo) rows.push(['По акции', rubles(lot.offer.promo)]);
    if (lot.offer?.finish) rows.push(['Отделка', lot.offer.finish]);
    if (lot.bedrooms) rows.push(['Спальни', String(lot.bedrooms)]);
    detailPanel.replaceChildren();
    if (selectedLots.length > 1) detailPanel.append(picker);
    detailPanel.append(facts(rows));
    if (features(lot).length) detailPanel.append(text('p', features(lot).join(' · '), 'lot-features'));
    if (lot.offer) detailPanel.append(text('small', 'Цена на ' + offerDate, 'lot-date'));
  }
  selector.addEventListener('change', () => showLot(lots.get(Number(selector.value))));
  function openPlan(group) {
    selectedLots = group;
    selector.replaceChildren(...group.map(lot => new Option('№ ' + lot.number + ' · этаж ' + lot.floor + ' · ' + price(lot), lot.id)));
    showLot(group[0]);
    setZoom(100);
    dialog.showModal();
  }
  function card(group) {
    const lot = group[0];
    const article = text('article', '', 'residence-card');
    const preview = text('button', '', prefix + '-plan-thumb');
    preview.type = 'button';
    preview.setAttribute('aria-label', 'Увеличить план квартиры № ' + lot.number);
    const picture = new Image();
    picture.src = lot.plan;
    picture.alt = 'Планировка квартиры № ' + lot.number;
    picture.loading = 'lazy';
    preview.append(picture);
    const amount = text('p', price(lot), 'lot-price');
    amount.prepend(text('span', 'Стоимость', 'lot-caption'));
    const more = text('button', 'Открыть планировку', 'action');
    more.type = 'button';
    preview.onclick = more.onclick = () => openPlan(group);
    article.append(text('h3', label(lot)), preview, amount, facts(details(lot).slice(1)));
    if (features(lot).length) article.append(text('p', features(lot).slice(0,2).join(' · '), 'lot-features'));
    article.append(more);
    return article;
  }
  function render() {
    const rooms = element('rooms').value;
    const feature = element('feature').value;
    const groups = catalog.plans.map(plan => plan.lotIds.map(id => lots.get(id))
      .filter(lot => (rooms === 'all' || lot.rooms === Number(rooms)) && (feature === 'all' || features(lot).includes(feature)))
      .sort((left, right) => (left.offer?.price ?? Infinity) - (right.offer?.price ?? Infinity) || left.floor - right.floor))
      .filter(group => group.length);
    element('plans').replaceChildren(...groups.slice(0,limit).map(card));
    element('count').textContent = groups.length ? 'Планировок по вашим критериям: ' + groups.length : 'Подходящих планировок нет. Попробуйте изменить фильтры.';
    element('more').hidden = groups.length <= limit;
    element('more').textContent = 'Показать ещё (' + Math.max(0, groups.length - limit) + ')';
  }
  for (const name of ['rooms','feature']) element(name).addEventListener('change', () => { limit = 3; render(); });
  element('more').onclick = () => { limit += 6; render(); };
  element('plan-close').onclick = () => dialog.close();
  element('zoom-in').onclick = () => setZoom(zoom + 50);
  element('zoom-out').onclick = () => setZoom(zoom - 50);
  element('plan-inquiry').addEventListener('click', () => dialog.close(), {capture:true});
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  render();
})();

(()=>{
 const find=s=>document.querySelector(s);
 const sheet=document.createElement('dialog');
 sheet.id='opus-connect';
 sheet.setAttribute('aria-labelledby','opus-link-title');
 sheet.innerHTML='<button type="button" aria-label="Закрыть" class="opus-x">×</button><h2 id="opus-link-title">Связаться с экспертом</h2><div class="opus-methods"></div><button type="button" class="action" data-contact data-contact-label="Получить подборку">Оставить контакт</button>';
 document.body.append(sheet);
 for(const a of document.querySelectorAll('#header .header-contacts a'))sheet.querySelector('.opus-methods').append(a.cloneNode(true));
 sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('button,a'))sheet.close()});
 const cta=document.createElement('button');cta.id='opus-mobile';cta.hidden=true;cta.className='action';cta.textContent='Связаться с экспертом';cta.setAttribute('aria-haspopup','dialog');document.body.append(cta);
 cta.onclick=()=>sheet.showModal();
 const hero = find('#hero');
 const contact = find('#contact');
 function syncContactButton() {
   cta.hidden = !hero || hero.getBoundingClientRect().bottom > 0 ||
     (contact && contact.getBoundingClientRect().top <= innerHeight);
 }
 addEventListener('scroll', syncContactButton, {passive: true});
 addEventListener('resize', syncContactButton);
 addEventListener('pageshow', syncContactButton);
 if (hero) new ResizeObserver(syncContactButton).observe(hero);
 syncContactButton();
 find('#bm-dialog').addEventListener('close',()=>find('#bm-dialog .form-result').replaceChildren());
})();
