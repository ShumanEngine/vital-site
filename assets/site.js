/* Vital Systems – measurement + floating WhatsApp button.
   One file for all pages. Fill the two IDs below; an empty ID skips that tool. */
(function () {
  var GA4_ID = 'G-XFGVKB2WJE';    // e.g. G-XXXXXXXXXX
  var CLARITY_ID = 'zot0ydlsw3';  // e.g. abcd1234ef
  var WA = 'https://wa.me/972552528654';

  // Don't measure local previews.
  var live = /(^|\.)vitalsystems\.co\.il$/.test(location.hostname);

  // Google Analytics 4
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  if (live && GA4_ID) {
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(g);
    gtag('js', new Date());
    gtag('config', GA4_ID);
  }

  // Microsoft Clarity
  if (live && CLARITY_ID) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }

  // Conversion events: WhatsApp, calendar booking, phone.
  function kind(href) {
    if (/wa\.me|whatsapp/i.test(href)) return 'whatsapp_click';
    if (/calendar\.google\.com|calendar\.app\.google/i.test(href)) return 'calendar_click';
    if (/^tel:/i.test(href)) return 'phone_click';
    return null;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var ev = kind(a.getAttribute('href'));
    if (!ev) return;
    var where = a.getAttribute('data-where') || (a.closest('header,nav') ? 'header' : a.closest('footer') ? 'footer' : 'page');
    gtag('event', ev, { link_location: where, page_path: location.pathname, transport_type: 'beacon' });
    if (window.clarity) { clarity('event', ev); clarity('set', 'converted', ev); }
  }, true);

  // Floating WhatsApp button.
  function addFab() {
    if (document.querySelector('.wa-fab')) return;
    var s = document.createElement('style');
    s.textContent =
      '.wa-fab{position:fixed;bottom:18px;inset-inline-end:18px;z-index:50;width:58px;height:58px;border-radius:50%;' +
      'background:#25D366;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(16,36,58,.28);' +
      'transition:transform .15s ease}' +
      '.wa-fab:hover{transform:scale(1.06)}' +
      '.wa-fab:focus-visible{outline:3px solid #2DD4BF;outline-offset:3px}' +
      '.wa-fab svg{width:32px;height:32px;fill:#fff}' +
      '@media (prefers-reduced-motion:reduce){.wa-fab{transition:none}}' +
      '@media print{.wa-fab{display:none}}';
    document.head.appendChild(s);
    var a = document.createElement('a');
    a.className = 'wa-fab';
    a.href = WA;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('data-where', 'floating');
    a.setAttribute('aria-label', 'כתבו לנו בוואטסאפ');
    a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.4L3 29l7-1.8c1.8 1 3.9 1.5 6 1.5 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.2 1.1 1.1-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.1 9.9 10 5.2 16 5.2s10.9 4.7 10.9 10.6S22 26.4 16 26.4zm6-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.3c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addFab);
  else addFab();
})();
