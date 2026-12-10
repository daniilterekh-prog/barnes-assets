(() => {
  'use strict';
  const lib = window.BARNES_MOSCOW, root = document.querySelector('#page');
  const base = 'assets/barnes-moscow/';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const photo = (file, alt, extra = '') => {const media=V64_PROJECT.assets[file];return `<img src="${media?.src||base+file}" alt="${esc(media?.alt||alt)}" decoding="async" loading="${file==='hero-building.webp'?'eager':'lazy'}" ${file==='hero-building.webp'?'fetchpriority="high"':''} ${extra}>`;};
  const logo = () => photo('logo.svg', 'BARN Estate', 'class="logo" width="327" height="91"');
  const headerLogo = () => `<svg class="logo header-brand" role="img" aria-label="BARN Estate" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 327 91.11" fill="none"> <g fill="currentColor"> <path d="M45.1,21.67c5,0,8.67,0.66,11.01,1.97c2.33,1.31,3.93,2.75,4.79,4.32c0.38,0.76,0.64,1.54,0.79,2.32 c0.14,0.79,0.21,1.46,0.21,2.04c0,3-1.3,5.36-3.89,7.08c-2.6,1.72-5.44,2.81-8.54,3.29c-0.29,0.05-0.56,0.08-0.82,0.11 c-0.26,0.03-0.54,0.06-0.82,0.11v0.36c4.81,0.76,8.36,1.88,10.65,3.36c2.29,1.48,3.83,3.03,4.65,4.65 c0.43,0.81,0.71,1.6,0.86,2.36c0.14,0.76,0.21,1.5,0.21,2.22c0,0.05,0,0.08,0,0.11c0,0.02,0,0.06,0,0.11 c-0.05,3.1-1.38,5.94-4,8.54c-2.62,2.6-7.34,3.89-14.15,3.89H23.44v-1.43h5.5V23.1h-5.5v-1.43H45.1z M42.17,42.4 c4.15,0,6.9-0.87,8.25-2.61c1.36-1.74,2.13-3.66,2.32-5.75c0.05-0.29,0.07-0.56,0.07-0.82s0-0.54,0-0.82 c0-3.67-0.78-6.08-2.32-7.22c-1.55-1.14-3.23-1.81-5.04-2c-0.43-0.05-0.85-0.07-1.25-0.07c-0.41,0-0.8,0-1.18,0h-6.07v19.3H42.17z M45.03,67.05c4.05,0,6.75-1.11,8.11-3.32c1.36-2.21,2.04-4.7,2.04-7.47c0-3.86-0.82-6.66-2.47-8.4 c-1.64-1.74-3.47-2.89-5.47-3.47c-0.81-0.24-1.61-0.39-2.39-0.46s-1.51-0.11-2.18-0.11h-5.72v23.23H45.03z"/> <path d="M92.34,52.62H78.33l-2.57,6.36c-0.1,0.19-0.19,0.41-0.29,0.64c-0.1,0.24-0.19,0.48-0.29,0.71 c-0.19,0.43-0.37,0.93-0.54,1.5c-0.17,0.57-0.25,1.19-0.25,1.86c0,0.95,0.26,1.73,0.79,2.32c0.52,0.6,1.79,0.94,3.79,1.04v1.43 H66.82v-1.43c1.29-0.1,2.39-0.55,3.32-1.36c0.93-0.81,1.63-1.69,2.11-2.64c0.09-0.14,0.18-0.29,0.25-0.43s0.13-0.29,0.18-0.43 l15.79-40.52h1.29l16.29,45.38h4.86v1.43H91.26v-1.43h6.36L92.34,52.62z M85.69,33.46l-7,17.72h13.15L85.69,33.46z"/> <path d="M131.79,67.05v1.43h-19.01v-1.43h5.5V23.03h-5.5v-1.36h19.37c0.95,0,1.95,0.01,3,0.04c1.05,0.02,2.12,0.08,3.22,0.18 c3.33,0.24,6.4,1.05,9.18,2.43c2.79,1.38,4.18,3.98,4.18,7.79c0,2.96-1.16,5.49-3.47,7.61c-2.31,2.12-6.04,3.4-11.18,3.82v0.29 c5.43,0.86,8.86,2.33,10.29,4.43c1.43,2.1,2.43,5.74,3,10.93c0.05,0.38,0.09,0.76,0.14,1.14c0.05,0.38,0.09,0.79,0.14,1.21 c0.05,0.24,0.08,0.49,0.11,0.75c0.02,0.26,0.04,0.51,0.04,0.75c0.14,0.91,0.37,1.74,0.68,2.5c0.31,0.76,0.82,1.14,1.54,1.14 c0.24,0,0.48-0.04,0.71-0.11c0.24-0.07,0.48-0.18,0.71-0.32c0.24-0.14,0.49-0.31,0.75-0.5c0.26-0.19,0.51-0.38,0.75-0.57 c0.19-0.14,0.37-0.3,0.54-0.46c0.17-0.17,0.3-0.32,0.39-0.46l1.07,1.14c-1.33,1.81-2.66,2.89-3.97,3.25 c-1.31,0.36-2.51,0.54-3.61,0.54c-2.86,0-4.87-0.69-6.04-2.07c-1.17-1.38-1.99-4.26-2.47-8.65c-0.71-6.86-1.73-10.91-3.04-12.15 c-1.31-1.24-3.56-1.86-6.75-1.86h-5.79v22.58H131.79z M131.29,43.04c2.91,0,5.54-0.64,7.9-1.93c2.36-1.29,3.54-4.31,3.54-9.08 c0-3.53-0.93-5.91-2.79-7.15s-4.6-1.86-8.22-1.86h-5.43v20.01H131.29z"/> <path d="M198.54,27.82c0-1.48-0.42-2.55-1.25-3.22c-0.83-0.67-1.75-1.12-2.75-1.36c-0.38-0.09-0.75-0.15-1.11-0.18 c-0.36-0.02-0.7-0.04-1.04-0.04v-1.36h13.79v1.36c-2.48,0.05-4.09,0.55-4.82,1.5c-0.74,0.95-1.16,2-1.25,3.14 c-0.05,0.29-0.07,0.57-0.07,0.86s0,0.57,0,0.86c0,0.05,0,0.1,0,0.14v39.74h-0.5l-30.37-40.45v31.8c0,0.33,0.05,0.76,0.14,1.29 c0.09,0.53,0.26,1.07,0.5,1.64c0.33,0.91,0.94,1.73,1.82,2.46c0.88,0.74,2.13,1.08,3.75,1.04v1.43h-13.87v-1.43 c0.09,0,0.18,0,0.25,0s0.13,0,0.18,0c0.09,0.05,0.18,0.07,0.25,0.07s0.13,0,0.18,0c1.38-0.05,2.61-0.51,3.68-1.39 s1.61-2.58,1.61-5.11v-33.8c0-0.95-0.31-1.69-0.93-2.22c-0.62-0.52-1.31-0.9-2.07-1.14c-0.43-0.14-0.86-0.25-1.29-0.32 c-0.43-0.07-0.79-0.11-1.07-0.11v-1.36h11.36l24.87,32.88V27.82z"/> <path d="M215.32,69.27V48.85h15.25v1.08h-13.04v8.34h11.37v1.08h-11.37v8.83h13.04v1.08H215.32z"/> <path d="M233.36,65.39h2.04c0,0.97,0.38,1.75,1.15,2.34c0.77,0.59,1.81,0.89,3.11,0.89c1.21,0,2.18-0.24,2.92-0.71 c0.74-0.47,1.11-1.11,1.11-1.91c0-0.33-0.08-0.64-0.24-0.93s-0.33-0.51-0.5-0.68c-0.17-0.17-0.49-0.35-0.93-0.55 c-0.45-0.19-0.78-0.33-1.01-0.39c-0.23-0.07-0.63-0.19-1.21-0.36c-0.17-0.06-0.3-0.09-0.38-0.11c-2.04-0.65-3.35-1.13-3.93-1.47 c-1.21-0.68-1.81-1.58-1.81-2.7c0-1.13,0.52-2.03,1.56-2.7s2.41-1,4.12-1c1.81,0,3.25,0.36,4.32,1.09 c1.07,0.73,1.61,1.7,1.61,2.92h-2.04c0-0.95-0.36-1.72-1.08-2.31c-0.72-0.59-1.69-0.89-2.9-0.89c-1.09,0-1.97,0.22-2.63,0.67 c-0.66,0.45-0.99,1.04-0.99,1.76c0,0.31,0.08,0.6,0.24,0.87s0.33,0.48,0.53,0.64c0.19,0.17,0.52,0.35,0.96,0.54 c0.45,0.2,0.81,0.34,1.09,0.42c0.28,0.09,0.73,0.23,1.37,0.42c0.29,0.1,0.51,0.17,0.67,0.21c1.81,0.57,3,1.05,3.59,1.41 c1.05,0.66,1.58,1.54,1.58,2.64c0,1.21-0.55,2.16-1.65,2.87c-1.1,0.71-2.58,1.06-4.42,1.06c-1.89,0-3.39-0.37-4.52-1.1 C233.92,67.6,233.36,66.62,233.36,65.39z"/> <path d="M247.71,56.17v-0.9h2.9v-2.42l1.43-1.17h0.71v3.59h4.93v0.9h-4.93v8.92c0,0.99,0.3,1.8,0.9,2.43 c0.6,0.63,1.35,0.94,2.24,0.94c0.39,0,0.75-0.06,1.08-0.18c0.33-0.12,0.55-0.24,0.67-0.35l0.2-0.19l0.5,0.61 c-0.06,0.07-0.16,0.17-0.31,0.3c-0.15,0.13-0.48,0.29-1,0.49c-0.52,0.2-1.11,0.3-1.75,0.3c-1.32,0-2.43-0.39-3.32-1.18 c-0.9-0.79-1.35-1.8-1.35-3.05v-9.04H247.71z"/> <path d="M260.79,65.42c0-1.28,0.6-2.32,1.79-3.1c1.19-0.79,2.75-1.18,4.66-1.18c1.65,0,3.14,0.24,4.45,0.73v-1.92 c0-1.21-0.41-2.18-1.23-2.92s-1.89-1.11-3.22-1.11c-1.19,0-2.14,0.3-2.84,0.9c-0.71,0.6-1.06,1.39-1.06,2.36h-2.04 c0-1.22,0.55-2.21,1.65-2.95s2.56-1.12,4.38-1.12c1.97,0,3.55,0.44,4.73,1.31c1.18,0.87,1.77,2.05,1.77,3.53v9.32h-0.91 c-0.22,0-0.4-0.08-0.53-0.26l-0.3-1.35c-1.15,1.19-2.92,1.78-5.3,1.78c-1.83,0-3.29-0.36-4.37-1.09S260.79,66.65,260.79,65.42z M262.93,65.45c0,0.95,0.39,1.72,1.17,2.3c0.78,0.58,1.81,0.88,3.09,0.88c1.36,0,2.45-0.34,3.27-1.02s1.23-1.57,1.23-2.68v-2.08 c-0.97-0.6-2.3-0.9-3.98-0.9c-1.45,0-2.6,0.32-3.48,0.95C263.37,63.53,262.93,64.38,262.93,65.45z"/> <path d="M276.96,56.17v-0.9h2.9v-2.42l1.43-1.17H282v3.59h4.93v0.9H282v8.92c0,0.99,0.3,1.8,0.9,2.43 c0.6,0.63,1.35,0.94,2.24,0.94c0.39,0,0.75-0.06,1.08-0.18c0.33-0.12,0.55-0.24,0.67-0.35l0.2-0.19l0.5,0.61 c-0.06,0.07-0.16,0.17-0.31,0.3c-0.15,0.13-0.48,0.29-1,0.49c-0.52,0.2-1.11,0.3-1.75,0.3c-1.32,0-2.43-0.39-3.32-1.18 c-0.9-0.79-1.35-1.8-1.35-3.05v-9.04H276.96z"/> <path d="M291.53,67.47c-1.31-1.31-1.97-3.04-1.97-5.2s0.64-3.89,1.92-5.2s2.98-1.97,5.1-1.97c2.12,0,3.81,0.66,5.08,1.98 c1.27,1.32,1.9,3.09,1.9,5.31v0.29H291.7c0.06,1.78,0.55,3.22,1.49,4.31c0.94,1.09,2.16,1.64,3.67,1.64c1.21,0,2.25-0.33,3.13-1 c0.88-0.67,1.32-1.47,1.32-2.41h2.06c0,1.19-0.64,2.19-1.92,3c-1.28,0.82-2.84,1.22-4.68,1.22 C294.59,69.44,292.84,68.78,291.53,67.47z M291.7,61.86h9.78c-0.06-1.79-0.54-3.23-1.43-4.32s-2.06-1.63-3.48-1.63 s-2.57,0.54-3.46,1.62C292.23,58.62,291.76,60.06,291.7,61.86z"/> </g> </svg>`;
  const headerContacts = () => `<nav class="header-contacts" aria-label="Способы связи"><a href="https://wa.me/79252621650?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%20%D0%9F%D1%80%D0%B8%D1%88%D0%BB%D0%B8%D1%82%D0%B5%2C%20%D0%BF%D0%BE%D0%B6%D0%B0%D0%BB%D1%83%D0%B9%D1%81%D1%82%D0%B0%2C%20%D0%BF%D0%BB%D0%B0%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%BA%D0%B8%20%D0%B8%20%D1%86%D0%B5%D0%BD%D1%8B%20%D0%BA%D0%B2%D0%B0%D1%80%D1%82%D0%B8%D1%80%20%D0%B2%20%D0%96%D0%9A%20%C2%AB%D0%92%D0%B0%D0%B2%D0%B8%D0%BB%D0%BE%D0%B2%D0%B0%2064%C2%BB." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${photo('contact-icons/whatsapp.svg','','width="24" height="24"')}</a><a href="https://t.me/BarnEstate_expert?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%20%D0%9F%D1%80%D0%B8%D1%88%D0%BB%D0%B8%D1%82%D0%B5%2C%20%D0%BF%D0%BE%D0%B6%D0%B0%D0%BB%D1%83%D0%B9%D1%81%D1%82%D0%B0%2C%20%D0%BF%D0%BB%D0%B0%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%BA%D0%B8%20%D0%B8%20%D1%86%D0%B5%D0%BD%D1%8B%20%D0%BA%D0%B2%D0%B0%D1%80%D1%82%D0%B8%D1%80%20%D0%B2%20%D0%96%D0%9A%20%C2%AB%D0%92%D0%B0%D0%B2%D0%B8%D0%BB%D0%BE%D0%B2%D0%B0%2064%C2%BB." target="_blank" rel="noopener noreferrer" aria-label="Telegram">${photo('contact-icons/telegram.svg','','width="24" height="24"')}</a><a href="https://max.ru/join/AWj8ibiCtAPOJOlulMGNkykKGz_prXVWg-IQK1KpUG8" target="_blank" rel="noopener noreferrer" aria-label="MAX">${photo('contact-icons/max.svg','','width="24" height="24"')}</a><a href="tel:+74951825079" aria-label="Позвонить в BARN Estate: +7 495 182-50-79"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a></nav>`;
  const arrow = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  const button = (text, cls = '', attrs = 'data-contact') => `<button type="button" class="action ${cls}" ${attrs}>${esc(text)}${arrow}</button>`;
  const intro = (c, h1 = false) => `<div class="intro"><p class="eyebrow">${esc(c.eyebrow)}</p><${h1 ? 'h1' : 'h2'}>${esc(c.heading).replace(/ —/g,'&nbsp;—')}</${h1 ? 'h1' : 'h2'}><p class="lead">${esc(c.body)}</p></div>`;
  function heroIntro(c) {
    const offer = V64_PROJECT.heroOffer;
    const lot = V64_CATALOG.lots.find(item => item.id === offer.lotId);
    let price = '';
    if (lot?.offer?.price) {
      const millions = (lot.offer.price / 1000000).toLocaleString('ru-RU', {maximumFractionDigits: 2});
      const area = lot.square.toLocaleString('ru-RU');
      price = `<p class="hero-price">Студия ${area} м² за ${millions} млн ₽</p>`;
    }
    const facts = offer.facts.map(fact => `<li>${esc(fact)}</li>`).join('');
    return `<div class="intro"><p class="eyebrow">${esc(c.eyebrow)}</p><h1>${esc(c.heading)}</h1>${price}<ul class="hero-facts">${facts}</ul></div>`;
  }
  const nav = () => '<nav aria-label="Разделы страницы"><a href="#dossier">О проекте</a><a href="#address">Расположение</a><a href="#residences">Резиденции</a></nav>';
  const topics = c => `<ol class="topics">${[1,2,3].map(n => `<li><span class="number">0${n}</span><h3>${esc(c['item'+n])}</h3></li>`).join('')}</ol>`;
  const architecture = ['residence-badaevsky.webp','residence-nicole.webp','residence-tishinsky.webp'];
  const diagram = n => `<svg class="floorplan" viewBox="0 0 260 190" role="img" aria-label="Условная схема формата ${n}, не реальная планировка"><path d="M32 24h194v142H32z" fill="#f5f4f2" stroke="#3d3b38" stroke-width="3"/><path d="M${n===1?136:118} 24v142M32 103h${n===1?104:194}M${n===3?176:118} 103v63" fill="none" stroke="#3d3b38" stroke-width="2"/><path d="M67 24h43m50 0h40M32 51v30m194-30v30M80 166h35m43 0h35" fill="none" stroke="#262626" stroke-width="4"/><path d="M43 36h43v28H43zM${n===1?152:136} 38h65v38h-65zM45 125h48v26H45z" fill="#e4e1dc"/><path d="M118 78v25m0 18v28" stroke="white" stroke-width="5"/></svg>`;
  const expertIdentity = (className = '') => `<figure class="contact-expert ${className}">${photo('ruslan-pruss-expert.webp','Руслан Прус · руководитель департамента городской недвижимости BARNES','width="900" height="1188"')}<figcaption><strong>Руслан Прус</strong><span>Руководитель департамента<br>городской недвижимости</span></figcaption></figure>`;
  const form = (c, prefix) => `<form class="contact-form" data-demo-form><div class="contact-form-heading"><p class="eyebrow">Личный запрос</p><h3>Запрос на консультацию</h3></div><label for="${prefix}-name">Ваше имя<input id="${prefix}-name" name="name" autocomplete="given-name" maxlength="100" placeholder="Как к вам обращаться" required></label><label for="${prefix}-phone">Номер телефона<input id="${prefix}-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="40" required placeholder="+7 (___) ___-__-__"></label><label class="consent"><input type="checkbox" required><span>${esc(c.consent)}. <a href="https://barn-estate.ru/legal_notices/yuridicheskie-uvedomleniya/" target="_blank" rel="noopener">Политика конфиденциальности</a></span></label><button class="action" type="submit">${esc(c.cta)}${arrow}</button><p class="form-note">Для отправки подтвердите сообщение в WhatsApp.</p><p class="form-result" role="status" aria-live="polite"></p></form>`;
  const ctaStrip = (c,label) => `<aside class="resort-cta-strip"><div><span>${esc(label)}</span><p>${esc(c.ctaBody)}</p></div>${button(c.cta)}</aside>`;
  const renderers = {
    header(c,v) { return `<header class="page-header v${v}"><div class="header-top">${headerLogo()}<span class="header-caption">${esc(c.eyebrow)}</span>${v==='03'?`<details class="header-menu"><summary>Меню <span aria-hidden="true">☰</span></summary>${nav()}</details>`:nav()}${headerContacts()}</div>${v==='02'?`<div class="header-bottom"><span>${esc(c.heading)}</span><p>${esc(c.body)}</p></div>`:''}</header>`; },
    hero(c,v) { const image=photo('hero-building.webp','Архитектурный кадр из библиотеки BARNES · визуальный образец'); const actions=`<div class="actions">${button(c.cta)}${button(c.secondary,'text','data-scroll="residences"')}</div>`;
      if(v==='01') return `<div class="hero-split"><div class="hero-copy">${heroIntro(c)}${actions}</div><div class="hero-picture">${image}</div></div>`;
      if(v==='02') return `<div class="hero-panorama">${image}<div class="hero-copy">${heroIntro(c)}${actions}</div></div>`;
      return `<div class="wrap hero-editorial"><div class="hero-heading">${heroIntro(c)}${actions}</div>${image}<p class="image-caption">Архитектура и город · визуальная коллекция BARNES</p></div>`;
    },
    dossier(c,v) { const facts=`<dl class="facts">${[1,2,3,4].map(n=>{const [label,...value]=c['fact'+n].split('·');return `<div><dt>${esc(label)}</dt><dd>${esc(value.join('·') || c['fact'+n])}</dd></div>`}).join('')}</dl>`;
      return `<div class="wrap dossier-layout">${v==='01'?photo('final-cta.webp','Фасад и входная группа · визуальный образец BARNES'):''}<div>${intro(c)}${facts}</div></div>`;
    },
    purchase(c) {
      return `<div class="wrap buying"><h2>${esc(c.heading)}</h2><div class="buying-grid">${V64_PROJECT.purchase.methods.map(method => `<article><h3>${esc(method.title)}</h3><p>${esc(method.text)}</p></article>`).join('')}</div><div class="buying-footer"><p>${esc(V64_PROJECT.purchase.note)}</p><button type="button" class="action" data-contact data-contact-label="Уточнить условия покупки">Уточнить условия покупки</button></div></div>`;
    },
    address(c,v) { return `<div class="wrap address-layout"><div>${intro(c)}<p class="address-line">${esc(c.address)}</p><a class="map-link" href="https://yandex.ru/maps/?ll=37.549872,55.684099&amp;pt=37.549872,55.684099,pm2dbl&amp;z=17" target="_blank" rel="noopener">Открыть в Яндекс Картах</a></div>${v!=='01'?'<div class="address-map"><iframe title="Яндекс Карты · Вавилова 64" src="https://yandex.ru/map-widget/v1/?ll=37.549872,55.684099&amp;pt=37.549872,55.684099,pm2dbl&amp;z=17&amp;l=map" loading="lazy" allowfullscreen></iframe></div>':''}</div>`; },
    expert(c,v) { const image=photo('ruslan-pruss-expert.webp','Руслан Прус · руководитель департамента городской недвижимости BARNES','width="900" height="1188"'); return `<div class="wrap expert-layout"><figure class="expert-portrait">${image}<figcaption><strong>Руслан Прус</strong><span>Руководитель департамента городской недвижимости</span></figcaption></figure><div class="expert-copy">${intro(c)}${topics(c)}</div>${ctaStrip(c,'Эксперт BARN Estate')}</div>`; },
    neighborhood(c) {
      const cards = V64_PROJECT.infrastructure.map(item => `<article class="infra-card">
        <p class="eyebrow">${esc(item.label)}</p><h3>${esc(item.title)}</h3>
        ${photo(item.image, item.title)}
        ${item.paragraphs.map(text => `<p>${esc(text)}</p>`).join('')}
      </article>`).join('');
      return `<div class="wrap infra-section"><p class="eyebrow">${esc(c.eyebrow)}</p><h2>${esc(c.heading)}</h2><div class="infra-grid">${cards}</div></div>`;
    },
    architecture(c,v) { const captions=[c.item1,c.item2,c.item3]; if(v==='01')return `<div class="wrap">${intro(c)}<div class="architecture-stage">${photo(architecture[0],captions[0]+' · визуальный образец BARNES','id="architecture-main"')}<div class="architecture-tabs" role="group" aria-label="Ракурсы архитектуры">${architecture.map((file,i)=>`<button type="button" data-architecture="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${esc(captions[i])}</button>`).join('')}</div></div></div>`;
      if(v==='02')return `<div class="wrap">${intro(c)}<div class="architecture-diptych">${architecture.slice(0,2).map((file,i)=>`<figure>${photo(file,captions[i]+' · визуальный образец BARNES')}<figcaption>${esc(captions[i])}</figcaption></figure>`).join('')}</div></div>`;
      return `<div class="wrap">${intro(c)}<div class="gallery" tabindex="0" aria-label="Галерея архитектуры">${architecture.map((file,i)=>`<figure>${photo(file,captions[i]+' · визуальный образец BARNES')}<figcaption>${esc(captions[i])}</figcaption></figure>`).join('')}</div><div class="gallery-controls"><button type="button" data-slide="-1" aria-label="Предыдущий кадр">←</button><button type="button" data-slide="1" aria-label="Следующий кадр">→</button></div></div>`;
    },
    residences(c,v) {return `<div class="wrap">${intro(c)}<div class="v64-catalog-meta"><p>Квартир: ${V64_CATALOG.lotCount} · Полных планов: ${V64_CATALOG.planCount}</p><p>Каталог от 27 октября 2026</p></div><div class="v64-filters"><label>Комнат<select id="v64-rooms"><option value="all">Любое количество</option>${[0,1,2,3,4].map(n=>`<option value="${n}">${n===0?'Студия':n}</option>`).join('')}</select></label><label>Особенности<select id="v64-feature"><option value="all">Любые</option>${[...new Set(V64_CATALOG.plans.flatMap(p=>p.features))].sort().map(f=>`<option value="${esc(f)}">${esc(f)}</option>`).join('')}</select></label></div><p class="v64-count" id="v64-count" role="status"></p><div class="residence-grid" id="v64-plans"></div><button type="button" id="v64-more" class="action text">Показать ещё</button><p class="v64-catalog-note">Цены на 10 декабря 2026.</p></div>`; },
    developer(c,v) {return `<div class="wrap developer-layout">${intro(c)}<div class="team-grid">${V64_PROJECT.team.map((t,n)=>`<article><span class="number">0${n+1}</span><p class="eyebrow">${esc(c['item'+(n+1)])}</p><h3>${esc(t.name)}</h3><p>${esc(t.body)}</p></article>`).join('')}</div></div>`; },
    agency(c,v) { return `<div class="wrap agency-layout">${v==='03'?photo('logo-round-color.png','Круглый цветной логотип BARN Estate','class="agency-brand-mark" width="600" height="600"'):''}<div>${intro(c)}${topics(c)}</div>${ctaStrip(c,'Подбор недвижимости')}</div>`; },
    faq(c,v) { return `<div class="wrap faq-layout">${intro(c)}<div class="questions">${[1,2,3].map(n=>`<details><summary><span>${esc(c['q'+n])}</span><span class="plus" aria-hidden="true">+</span></summary><p>${esc(c['a'+n])}</p></details>`).join('')}</div></div>`; },
    related(c) {
      return `<div class="wrap" id="moscow-catalog"><div class="city-catalog"><div class="city-catalog-title"><p class="eyebrow">${esc(c.eyebrow)}</p><h2><span class="catalog-heading-full">${esc(c.heading)}</span><span class="catalog-heading-short">Каталог квартир в Москве</span></h2></div><figure class="city-catalog-photo"><button type="button" data-contact data-catalog-request data-contact-label="Получить каталог недвижимости Москвы" aria-haspopup="dialog" aria-controls="bm-dialog" aria-label="Получить каталог недвижимости Москвы"><img src="assets/barnes-moscow/moscow-catalog-matte.webp" width="1080" height="720" loading="lazy" decoding="async" alt="Каталог BARN Estate «Москва»"></button></figure><div class="city-catalog-copy"><p>${esc(c.body)}</p><button class="city-link" type="button" data-contact data-catalog-request data-contact-label="Получить каталог недвижимости Москвы" aria-haspopup="dialog" aria-controls="bm-dialog">${esc(c.cta)}</button></div></div></div>`;
    },
    contact(c) {
      return `<div class="wrap consultation"><div class="consultation-copy"><p class="eyebrow">${esc(c.eyebrow)}</p><h2>${esc(c.heading)}</h2><p class="consultation-body">${esc(c.body)}</p><figure class="consultant"><img src="assets/barnes-moscow/ruslan-pruss-expert.webp" alt="" width="72" height="86" loading="lazy"><figcaption><strong>Руслан Прус</strong><span>Руководитель департамента городской недвижимости</span></figcaption></figure></div><div class="consultation-panel"><h3>${esc(c.panelHeading)}</h3>${form({...c,cta:'Подготовить сообщение'},'inline')}</div></div>`;
    },
    footer(c,v) { return `<footer class="wrap resort-footer" aria-label="Футер BARN Estate"><div class="resort-footer-top"><a class="resort-footer-brand" href="#page" aria-label="BARN Estate · наверх">${logo()}</a><div class="resort-footer-copy"><p class="eyebrow">${esc(c.eyebrow)}</p><p>${esc(c.body)}</p></div>${button(c.cta,'resort-footer-cta')}</div><div class="resort-footer-grid"><nav class="resort-footer-nav" aria-label="Навигация в футере"><h2>${esc(c.heading)}</h2><div>${[['dossier','О проекте'],['address','Расположение'],['architecture','Архитектура'],['residences','Резиденции'],['purchase','Способы покупки'],['expert','Эксперт'],['faq','Вопросы и ответы']].map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</div></nav><div class="resort-footer-contacts"><span class="resort-footer-label">Контакты</span><a class="resort-footer-phone" href="tel:+74951825079">+7 (495) 182-50-79</a><button type="button" class="resort-footer-link" data-contact>Оставить заявку</button></div><div class="resort-footer-location"><span class="resort-footer-label">Локация</span><p>Вавилова 64 · Москва</p></div></div><div class="resort-footer-bottom"><p>© 2026 BARN Estate. Информация не является публичной офертой.</p><a href="https://barn-estate.ru/legal_notices/yuridicheskie-uvedomleniya/" target="_blank" rel="noopener">Политика конфиденциальности</a></div></footer>`; }
  };
  let state=lib.validate(V64_PROJECT.state,true);
  let view='site';
  // Floating expert pattern from the live Vavilova reference; own demo form.
  const floatingKey='barnes.v64.expert-widget.dismissed.v1';
  let floatingDismissed=false;
  try{floatingDismissed=sessionStorage.getItem(floatingKey)==='1';}catch{}
  const floating=document.createElement('aside');
  floating.className='bm-floating-expert';floating.hidden=true;
  floating.setAttribute('aria-label','Консультация эксперта BARN Estate');
  floating.innerHTML=`<button class="bm-floating-card" type="button" data-contact data-contact-label="Задать вопрос эксперту" aria-haspopup="dialog" aria-controls="bm-dialog">${photo('ruslan-pruss-expert.webp','','class="bm-floating-avatar" width="900" height="1188"')}<span class="bm-floating-copy"><span class="bm-floating-label">Эксперт BARN Estate</span><strong>Задать вопрос эксперту</strong><span class="bm-floating-name">Руслан Прус</span></span></button><button class="bm-floating-dismiss" type="button" aria-label="Скрыть карточку эксперта">×</button>`;
  document.body.append(floating);
  const syncFloating=()=>{
    const hero=document.querySelector('#hero');
    const afterHero=hero && hero.getBoundingClientRect().bottom<=0;
    const contactVisible=['contact','footer'].some(id=>{const e=document.getElementById(id);if(!e)return false;const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0;});
    floating.hidden=view!=='site'||floatingDismissed||!afterHero||contactVisible;
  };
  floating.querySelector('.bm-floating-dismiss').addEventListener('click',()=>{
    floatingDismissed=true;try{sessionStorage.setItem(floatingKey,'1');}catch{}
    syncFloating();document.querySelector('#header a')?.focus({preventScroll:true});
    status('Карточка эксперта скрыта. Форма доступна по кнопкам на странице.');
  });
  window.addEventListener('scroll',syncFloating,{passive:true});
  window.addEventListener('resize',syncFloating);
  let headerObserver,headerResize;
  const syncHeader = () => {
    const header=document.querySelector('#header'),hero=document.querySelector('#hero');
    const overlay=view==='site'&&!!header&&!!hero;
    document.body.classList.toggle('bm-overlay-header',overlay);
    if(!header)return;
    const height=header.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--bm-header-height',height+'px');
    header.classList.toggle('is-filled',!overlay||hero.getBoundingClientRect().bottom<=height);
    header.classList.toggle('hero-light',overlay&&state.blocks.hero.variant!=='02');
  };
  window.addEventListener('scroll',syncHeader,{passive:true});
  window.addEventListener('resize',syncHeader);
  function render() {
    root.innerHTML=lib.blocks.filter(b=>view==='site'?state.blocks[b.id].enabled:b.id===view).map(b=>{
      const s=state.blocks[b.id];return `<section id="${b.id}" class="block block-${b.id} v${s.variant}" data-variant="${s.variant}" aria-label="${esc(b.id==='related' ? 'Каталог недвижимости Москвы' : b.name)}">${renderers[b.id](s.content,s.variant)}</section>`;
    }).join('') || '<div class="wrap empty"><h1>Сборка пока пуста</h1><p>Включите нужные блоки в редакторе.</p></div>';
    document.body.dataset.view=view;
    window.BARNES_MOSCOW_SCHEMA?.render(state,view);
    syncFloating();
    headerObserver?.disconnect();headerResize?.disconnect();
    syncHeader();
    const hero=document.querySelector('#hero'),header=document.querySelector('#header');
    if(hero){headerObserver=new IntersectionObserver(syncHeader);headerObserver.observe(hero);}
    if(header){headerResize=new ResizeObserver(syncHeader);headerResize.observe(header);}

    document.querySelector('#bm-dialog-form').innerHTML=expertIdentity('contact-expert-compact')+form(state.blocks.contact.content,'dialog');
    if(window.parent!==window)window.parent.postMessage({type:'barnes-moscow-rendered',view},location.origin);
  }
  function status(text) { const el=document.querySelector('#bm-status');el.textContent=text;el.classList.add('shown');clearTimeout(status.timer);status.timer=setTimeout(()=>el.classList.remove('shown'),4500); }
  const dialog=document.querySelector('#bm-dialog');
  const dialogDescription=dialog.querySelector(':scope > p');
  const defaultDescription=dialogDescription.textContent;
  document.addEventListener('click',e=>{
    const el=e.target.closest('button,a'); if(!el)return;
    if(el.matches('[data-contact]')){
      const catalogRequest=el.hasAttribute('data-catalog-request');
      const label=el.dataset.contactLabel||el.textContent.trim()||state.blocks.contact.content.cta;
      document.querySelector('#bm-dialog-title').textContent=label;
      dialogDescription.textContent=catalogRequest
        ? 'Оставьте контакт и отправьте запрос в WhatsApp, чтобы получить каталог квартир, апартаментов и пентхаусов Москвы.'
        : defaultDescription;
      dialog.dataset.requestMessage=catalogRequest
        ? 'Пришлите, пожалуйста, каталог премиальной недвижимости Москвы.'
        : label;
      dialog.querySelector('.form-result').replaceChildren();
      dialog.querySelector('button[type=submit]').firstChild.textContent='Подготовить сообщение';
      dialog.showModal();
      return;
    }
    if(el.matches('.close')){dialog.close();return;}
    if(el.matches('[data-related]')){window.location.href=V64_PROJECT.links.related[Number(el.dataset.related)];return;}
    if(el.matches('[data-slide]')){const gallery=el.closest('.wrap').querySelector('.gallery');gallery.scrollBy({left:Number(el.dataset.slide)*(gallery.clientWidth*.8+24),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
    if(el.matches('[data-architecture]')){const n=Number(el.dataset.architecture),img=document.querySelector('#architecture-main');img.src=base+architecture[n];img.alt=state.blocks.architecture.content['item'+(n+1)]+' · визуальный образец BARNES';el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));}
    if(el.matches('[data-residence]')){el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));document.querySelectorAll('[data-format]').forEach(card=>card.hidden=card.dataset.format!==el.dataset.residence);}
    const target=el.dataset.scroll || (el.tagName==='A'&&el.getAttribute('href')?.startsWith('#')?el.hash.slice(1):null);
    if(target){e.preventDefault();if(target==='top'){window.scrollTo({top:0,behavior:'smooth'});return;}const destination=document.getElementById(target);if(destination)destination.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});else status('Этот переход доступен в общей сборке с включённым блоком.');}
  });
  document.addEventListener('input',e=>{const f=e.target.closest('[data-demo-form]');if(f){f.querySelector('.form-result').replaceChildren();f.elements.phone.setCustomValidity('')}});
  document.addEventListener('submit',e=>{if(!e.target.matches('[data-demo-form]'))return;e.preventDefault();const f=e.target,phone=f.elements.phone;if(!/^[+0-9 ()-]+$/.test(phone.value)||!/^\d{7,15}$/.test(phone.value.replace(/\D/g,''))){phone.setCustomValidity('Проверьте номер телефона');phone.reportValidity();return}const data=new FormData(f),message='Здравствуйте! Меня интересует Вавилова 64. '+(f.closest('dialog')?dialog.dataset.requestMessage:'Пришлите подборку квартир.')+'\nИмя: '+data.get('name')+'\nТелефон: '+data.get('phone')+'\nСтраница: '+V64_PROJECT.state.schema.url;const result=f.querySelector('.form-result');result.replaceChildren();const info=document.createElement('span');info.textContent='Сообщение подготовлено. Отправьте его в WhatsApp, чтобы обратиться к эксперту. ';const a=document.createElement('a');a.href='https://wa.me/79252621650?text='+encodeURIComponent(message);a.target='_blank';a.rel='noopener noreferrer';a.className='action';a.textContent='Перейти в WhatsApp';result.append(info,a);a.focus();});
  window.BarnesMoscowPreview={ render, setState(raw,nextView='site'){state=lib.validate(raw);view=['site',...lib.blocks.map(b=>b.id)].includes(nextView)?nextView:'site';render();} };
  render();
})();
