// Booking pages: pass postcode/email from this page's URL on to the embedded
// Dilvon form, tell it who is hosting it, and handle its resize/redirect
// messages. Messages are only accepted from the form's own origin, and a
// redirect is only followed to this site or back to the form.
(function () {
  var frame = document.getElementById('booking-frame');
  if (!frame) return;
  var FORM_ORIGIN = frame.getAttribute('data-form-origin');
  var here = new URLSearchParams(window.location.search);

  var PASS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid'];
  function attr() {
    var a = null;
    try { a = JSON.parse(sessionStorage.getItem('sn-attr') || 'null'); } catch (e) {}
    if (!a) {
      a = { came_from: document.referrer || '' };
      PASS.forEach(function (k) { if (here.get(k)) a[k] = here.get(k).slice(0, 200); });
    }
    var out = [];
    PASS.forEach(function (k) { if (a[k]) out.push([k, a[k]]); });
    if (!out.length) {
      var host = '';
      try { host = new URL(a.came_from).hostname.replace(/^www\./, '').toLowerCase(); } catch (e) {}
      var engine = (host.match(/(^|\.)(google|bing|duckduckgo|yahoo|ecosia|yandex|baidu)\./) || [])[2];
      if (!host || /(^|\.)sncleaningservices\.co\.uk$/.test(host)) out = [['utm_source', 'direct'], ['utm_medium', 'none']];
      else if (engine) out = [['utm_source', engine], ['utm_medium', 'organic']];
      else out = [['utm_source', host.slice(0, 100)], ['utm_medium', 'referral']];
    }
    // First page of the visit, and the page they came to /book from (this page when they landed here).
    var origin = window.location.origin, from = '';
    try { var r = new URL(document.referrer); if (r.origin === origin) from = r.pathname; } catch (e) {}
    out.push(['landing_url', origin + (a.landing || from || window.location.pathname)]);
    out.push(['page_url', origin + (from || window.location.pathname)]);
    return out;
  }

  var base = frame.getAttribute('data-src') || frame.getAttribute('src');
  try {
    var src = new URL(base);
    // Dilvon pre-fills only from the prefill_* names (prefill_email, prefill_postcode).
    ['postcode', 'email'].forEach(function (key) {
      var v = (here.get(key) || '').trim();
      if (!v) return;
      if (key === 'postcode') v = v.toUpperCase();
      src.searchParams.set('prefill_' + key, v);
    });
    src.searchParams.set('embed_origin', window.location.origin);
    // Where the visitor came from, so the form inside knows the source (it only
    // sees this page as its referrer). Same rule as window.snBookAttr in main.js.
    attr().forEach(function (kv) { if (!src.searchParams.has(kv[0])) src.searchParams.set(kv[0], kv[1]); });
    frame.setAttribute('src', src.toString());
  } catch (e) { frame.setAttribute('src', base); }

  // "Quoting for RM3 0SH" under the heading when a postcode came with them.
  var pc = (here.get('postcode') || '').trim().toUpperCase();
  var note = document.querySelector('[data-book-for]');
  if (pc && note) {
    note.textContent = 'Quoting for ';
    var b = document.createElement('strong');
    b.textContent = pc;
    note.appendChild(b);
    note.hidden = false;
  }

  window.addEventListener('message', function (e) {
    // dilvon.com forms are served from app.dilvon.com, so accept both.
    var ok = FORM_ORIGIN && (e.origin === FORM_ORIGIN || e.origin === 'https://app.dilvon.com' || e.origin === 'https://dilvon.com');
    if (!ok || !e.data) return;
    if (e.data.type === 'lovable-form-resize' && typeof e.data.height === 'number') {
      // Grow or shrink to exactly the form's height, so the page has no inner scroll.
      frame.style.minHeight = '0';
      frame.style.height = e.data.height + 'px';
      return;
    }
    if (e.data.type === 'lovable-form-redirect' && typeof e.data.url === 'string') {
      try {
        var target = new URL(e.data.url, window.location.href);
        if (target.origin !== window.location.origin && target.origin !== FORM_ORIGIN && target.origin !== e.origin) return;
        // Keep the customer's postcode and email when the landing form sends
        // them on to a service form in the booking app (as prefill_* parameters).
        var carry = {};
        ['postcode', 'email'].forEach(function (k) { var v = (here.get(k) || '').trim(); if (v) carry[k] = v; });
        Object.keys(carry).forEach(function (k) {
          if (target.origin === window.location.origin) target.searchParams.set(k, carry[k]);
          else if (!target.searchParams.get('prefill_' + k)) target.searchParams.set('prefill_' + k, k === 'postcode' ? carry[k].toUpperCase() : carry[k]);
        });
        if (target.origin !== window.location.origin) attr().forEach(function (kv) { if (!target.searchParams.has(kv[0])) target.searchParams.set(kv[0], kv[1]); });
        window.location.href = target.toString();
      } catch (err) { /* ignore a malformed redirect */ }
    }
  });
})();
