document.addEventListener('DOMContentLoaded', () => {
  // Cookie banner: Accept / Reject, remembered in this browser ('sn-consent').
  // Optional tracking only starts after Accept. Shared with the /go/ quote pages.
  const clearTrackingCookies = () => {
    const names = document.cookie.split(';').map((part) => part.split('=')[0].trim()).filter(Boolean);
    const fixed = ['_ga', '_ga_K9GE74MBMB', '__obref', '_gcl_au', '_fbp', '_clck', '_clsk', '_uetsid', '_uetvid'];
    const kill = new Set(fixed);
    names.forEach((name) => {
      if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '__obref' || fixed.indexOf(name) !== -1) kill.add(name);
    });
    const host = location.hostname.replace(/^www\./, '');
    const domains = ['', location.hostname, '.' + host, '.sncleaningservices.co.uk'];
    kill.forEach((name) => {
      domains.forEach((domain) => {
        const dom = domain ? '; domain=' + domain : '';
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0; path=/' + dom;
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0; path=/; Secure' + dom;
      });
    });
  };
  let choice = null;
  try { choice = localStorage.getItem('sn-consent'); } catch (_) {}
  if (choice === 'rejected') clearTrackingCookies();
  const note = document.getElementById('cookie-note');
  if (note && window.self === window.top) {
    const pick = (value) => {
      const prev = choice;
      note.hidden = true;
      document.documentElement.classList.remove('sn-cookie-open');
      try { localStorage.setItem('sn-consent', value); } catch (_) {}
      choice = value;
      if (value === 'accepted') {
        if (window.snLoadTracker) window.snLoadTracker();
        if (window.snLoadAnalytics) window.snLoadAnalytics();
        if (window.snLoadFeedspace) window.snLoadFeedspace();
        if (window.snLoadChat) window.snLoadChat();
      } else if (value === 'rejected' && prev === 'accepted') {
        clearTrackingCookies();
        location.reload();
      }
    };
    if (choice !== 'accepted' && choice !== 'rejected') note.hidden = false;
    const accept = document.getElementById('cookie-accept');
    const reject = document.getElementById('cookie-reject');
    if (accept) accept.addEventListener('click', () => pick('accepted'));
    if (reject) reject.addEventListener('click', () => pick('rejected'));
    document.querySelectorAll('#cookie-settings, #cookie-settings-legal').forEach((settings) => {
      settings.addEventListener('click', () => {
        note.hidden = false;
        document.documentElement.classList.add('sn-cookie-open');
        const first = note.querySelector('button');
        if (first) first.focus();
      });
    });
  }

  // Website chat: Sarah (public/js/sarah.js, bot task 82, Silvia 15 Dec 2026). Our own chat
  // window talking to the same Insighto assistant. Nothing loads at page start: sarah.js is
  // fetched only when a visitor opens the chat, and only after optional cookies are accepted
  // (it connects to Insighto). A visitor who had Sarah open on the last page gets her back
  // once this page is idle. Never on the /book page, inside the hidden form frames or while
  // Chrome prepares a page in advance.
  const chatAllowed = () => window.self === window.top && document.body.dataset.chat !== 'off' && !/^\/book(\/|$)/.test(location.pathname);
  const consented = () => { try { return localStorage.getItem('sn-consent') === 'accepted'; } catch (_) { return false; } };
  let sarahLoading = null;
  window.snOpenChat = () => {
    window.__snChatWanted = false;
    if (!chatAllowed() || !consented()) return;
    if (window.snSarah) { window.snSarah.open(); return; }
    if (!sarahLoading) {
      sarahLoading = new Promise((resolve, reject) => {
        const own = document.querySelector('script[src*="/js/main.js"]');
        const v = own ? (own.getAttribute('src').split('?')[1] || '') : '';
        const s = document.createElement('script');
        s.src = '/js/sarah.js' + (v ? '?' + v : '');
        s.async = true;
        s.onload = resolve;
        s.onerror = () => { sarahLoading = null; reject(); };
        document.body.appendChild(s);
      });
    }
    sarahLoading.then(() => { if (window.snSarah) window.snSarah.open(); }, () => {
      const wa = document.querySelector('.snc-wa');
      if (wa) window.open(wa.href, '_blank', 'noopener');
    });
  };
  // Called straight after Accept on the cookie banner.
  window.snLoadChat = () => { if (window.__snChatWanted) window.snOpenChat(); };
  (() => {
    let reopen = false;
    try { reopen = sessionStorage.getItem('sn-sarah-open') === '1'; } catch (_) {}
    if (!reopen || !chatAllowed() || !consented()) return;
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(window.snOpenChat, { timeout: 3000 }) : setTimeout(window.snOpenChat, 1500));
    const afterLoad = () => (document.readyState === 'complete' ? idle() : window.addEventListener('load', idle, { once: true }));
    if (document.prerendering) document.addEventListener('prerenderingchange', afterLoad, { once: true });
    else afterLoad();
  })();

  // Floating chat button (views/partials/chat-button.ejs, Silvia 15 Dec 2026). Hover opens it
  // with a mouse, a tap or click toggles it. "Chat with our AI assistant" opens Sarah (above).
  // Before cookies are accepted the chat cannot load, so the cookie banner is shown and Sarah
  // opens straight after Accept.
  const snc = document.getElementById('snc');
  if (snc) {
    const fab = document.getElementById('snc-fab');
    const ai = document.getElementById('snc-ai');
    let hoverAt = 0;
    let leaveTimer;
    const isOpen = () => snc.classList.contains('open');
    const setOpen = (open) => {
      snc.classList.toggle('open', open);
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    snc.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(leaveTimer);
      if (!isOpen()) { hoverAt = Date.now(); setOpen(true); }
    });
    snc.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      leaveTimer = setTimeout(() => setOpen(false), 300);
    });
    fab.addEventListener('click', () => {
      if (isOpen() && Date.now() - hoverAt < 600) return;
      setOpen(!isOpen());
    });
    document.addEventListener('click', (e) => { if (isOpen() && !snc.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { setOpen(false); fab.focus(); } });

    if (!chatAllowed() && ai) ai.hidden = true;
    if (ai) {
      ai.addEventListener('click', (e) => {
        e.preventDefault();
        setOpen(false);
        if (consented()) { window.snOpenChat(); return; }
        window.__snChatWanted = true;
        const cookieNote = document.getElementById('cookie-note');
        if (cookieNote) {
          cookieNote.hidden = false;
          document.documentElement.classList.add('sn-cookie-open');
          const accept = document.getElementById('cookie-accept');
          if (accept) accept.focus();
        }
      });
    }
  }

  // Feedspace Wall of Love on /reviews/ (views/reviews.ejs). The Feedspace script is
  // third party, so it loads only after optional cookies are accepted (now, or when the
  // visitor accepts on this page), never while Chrome prepares the page in advance, and
  // only once the section comes near the viewport. Without consent nothing is requested
  // from feedspace.io and the plain links in the section stay visible.
  // Bot task 36: when Accept is clicked on this page, the page has usually finished
  // loading already, so a handler the embed script registers for DOMContentLoaded or
  // load would never run and the wall stayed empty until the next visit. Those handlers
  // are caught while the script runs and called straight away. The plain links stay
  // visible until the wall has really rendered, and come back if it never does.
  const wall = document.querySelector('[data-feedspace-wall]');
  if (wall && window.self === window.top) {
    const embed = wall.querySelector('.feedspace-embed');
    const fallback = wall.querySelector('[data-feedspace-fallback]');
    let armed = false;
    let loaded = false;
    const rendered = () => !!embed && (embed.children.length > 0 || embed.textContent.trim() !== '');
    const showWall = () => {
      if (fallback) fallback.hidden = true;
    };
    const watchRender = () => {
      if (!embed) return;
      if (rendered()) { showWall(); return; }
      const mo = new MutationObserver(() => {
        if (!rendered()) return;
        mo.disconnect();
        showWall();
      });
      mo.observe(embed, { childList: true, subtree: true, characterData: true });
      // Never rendered (blocked or failed): the plain links simply stay on the page.
      setTimeout(() => { mo.disconnect(); }, 20000);
    };
    const load = () => {
      if (loaded) return;
      loaded = true;
      watchRender();
      const late = document.readyState !== 'loading';
      const pageLoaded = document.readyState === 'complete';
      const caught = [];
      const winAdd = window.addEventListener;
      const docAdd = document.addEventListener;
      const restore = () => {
        if (window.addEventListener !== winAdd) window.addEventListener = winAdd;
        if (document.addEventListener !== docAdd) document.addEventListener = docAdd;
      };
      if (late) {
        const wrap = (target, add, missed) => function (type, fn, opts) {
          if (this === target && missed(type) && fn) caught.push({ target, fn, type });
          return add.call(this, type, fn, opts);
        };
        const missedDoc = (type) => type === 'DOMContentLoaded' || (type === 'readystatechange' && pageLoaded);
        const missedWin = (type) => type === 'DOMContentLoaded' || (type === 'load' && pageLoaded);
        window.addEventListener = wrap(window, winAdd, missedWin);
        document.addEventListener = wrap(document, docAdd, missedDoc);
      }
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://js.feedspace.io/v1/embed/embed.min.js';
      s.onload = () => {
        restore();
        const seen = new Set();
        caught.forEach(({ target, fn, type }) => {
          if (seen.has(fn)) return;
          seen.add(fn);
          try {
            const ev = new Event(type);
            if (typeof fn === 'function') fn.call(target, ev);
            else if (fn && typeof fn.handleEvent === 'function') fn.handleEvent(ev);
          } catch (err) { /* the plain links stay visible */ }
        });
      };
      s.onerror = () => {
        restore();
        if (fallback) fallback.hidden = false;
      };
      document.body.appendChild(s);
    };
    const whenNear = () => {
      if (armed) return;
      armed = true;
      if (!('IntersectionObserver' in window)) { load(); return; }
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        load();
      }, { rootMargin: '600px 0px' });
      io.observe(wall);
    };
    window.snLoadFeedspace = () => {
      let ok = false;
      try { ok = localStorage.getItem('sn-consent') === 'accepted'; } catch (_) {}
      if (!ok) return;
      if (document.prerendering) document.addEventListener('prerenderingchange', whenNear, { once: true });
      else whenNear();
    };
    window.snLoadFeedspace();
  }

  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');

  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('nav-open', open);
      toggle.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    };
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('nav-open')));
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth > 1040) return;
        if (link.parentElement.classList.contains('nav-dropdown')) return;
        setOpen(false);
      });
    });
  }

  // Where this visitor came from (ad click ids, utm tags, referrer), kept for this
  // browser session only, so a quote box lead on the website shows its source in the
  // leads dashboard. First touch of the session wins.
  window.snAttr = (() => {
    const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid'];
    let a = null;
    try { a = JSON.parse(sessionStorage.getItem('sn-attr') || 'null'); } catch (_) {}
    const q = new URLSearchParams(location.search);
    const fresh = {};
    KEYS.forEach((k) => { if (q.get(k)) fresh[k] = q.get(k).slice(0, 200); });
    if (!a || Object.keys(fresh).length) {
      if (!a || !Object.keys(a).some((k) => KEYS.includes(k))) {
        a = Object.assign({}, fresh, {
          came_from: (document.referrer || '').slice(0, 300),
          landing: location.pathname
        });
        try { sessionStorage.setItem('sn-attr', JSON.stringify(a)); } catch (_) {}
      }
    }
    return () => Object.assign({}, a || {}, { page: location.pathname });
  })();

  // The same source goes on to the booking form, so a visitor who skips the quote
  // box and clicks a "Get a Free Quote" button still arrives with it (the booking
  // form only sees our own site as the referrer). Tags and click ids pass through
  // as they came; with none, the source is worked out from the referrer
  // (google organic, a referring site, or direct). Existing params are never overwritten.
  const ATTR_PASS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'ttclid', 'msclkid'];
  window.snBookAttr = () => {
    const a = window.snAttr();
    const out = {};
    ATTR_PASS.forEach((k) => { if (a[k]) out[k] = a[k]; });
    if (!Object.keys(out).length) {
      let host = '';
      try { host = new URL(a.came_from).hostname.replace(/^www\./, '').toLowerCase(); } catch (_) {}
      const engine = (host.match(/(^|\.)(google|bing|duckduckgo|yahoo|ecosia|yandex|baidu)\./) || [])[2];
      if (!host || /(^|\.)sncleaningservices\.co\.uk$/.test(host)) { out.utm_source = 'direct'; out.utm_medium = 'none'; }
      else if (engine) { out.utm_source = engine; out.utm_medium = 'organic'; }
      else { out.utm_source = host.slice(0, 100); out.utm_medium = 'referral'; }
    }
    // The first page of the visit and the page the button was on, so the booking
    // form does not report itself as where the visit started.
    out.landing_url = location.origin + (a.landing || location.pathname);
    out.page_url = location.origin + location.pathname;
    return out;
  };
  const ATTR_ORIGIN = 'https://app.sncleaningservices.co.uk';
  window.snDecorate = (href) => {
    try {
      const u = new URL(href, location.href);
      if (u.origin !== ATTR_ORIGIN || u.searchParams.has('preload')) return href;
      const add = window.snBookAttr();
      Object.keys(add).forEach((k) => { if (add[k] && !u.searchParams.has(k)) u.searchParams.set(k, add[k]); });
      return u.toString();
    } catch (_) { return href; }
  };
  // Links: tagged now (so a booking form prepared in advance has the same address)
  // and again on click (links a calculator changes later).
  const tagLink = (el) => { const h = el.getAttribute('href'); const t = window.snDecorate(h); if (t !== h) el.setAttribute('href', t); };
  document.querySelectorAll('a[href^="' + ATTR_ORIGIN + '"]').forEach(tagLink);
  document.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('a[href^="' + ATTR_ORIGIN + '"]');
    if (el) tagLink(el);
  }, true);
  // Plain GET forms that post to the booking form (checklist pages): add the source as hidden fields.
  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (f.matches('form[data-quote-form], form[data-book-form]') || !(f.getAttribute('action') || '').startsWith(ATTR_ORIGIN)) return;
    const add = window.snBookAttr();
    Object.keys(add).forEach((k) => {
      if (!add[k] || f.elements[k]) return;
      const i = document.createElement('input');
      i.type = 'hidden'; i.name = k; i.value = add[k];
      f.appendChild(i);
    });
  }, true);

  // Booking forms live on our subdomain (Dilvon custom domain). Dilvon's form
  // names match our service slugs except carpet and deep. Same rule in server.js.
  const BOOK_BASE = 'https://app.sncleaningservices.co.uk/book/sn-cleaning-services/';
  const BOOK_LANDING = BOOK_BASE + 'main-landing';
  const DILVON_SLUG = { 'carpet-cleaning-services': 'carpet-cleaning', 'deep-house-cleaning': 'deep-cleaning' };
  window.snBookUrl = (slug) => (slug ? BOOK_BASE + (DILVON_SLUG[slug] || slug) : BOOK_LANDING);

  // Quote boxes (service pages, sticky bar): go straight to the booking form
  // with postcode/email filled in. The homepage form is handled in home.js.
  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (e.defaultPrevented || !f.matches('form[data-quote-form], form[data-book-form]')) return;
    e.preventDefault();
    if (!f.reportValidity()) return;
    if (f.elements['bot-field'] && f.elements['bot-field'].value) return;
    const get = (n) => (f.elements[n] ? f.elements[n].value.trim() : '');
    const postcode = (get('postcode') || get('prefill_postcode')).toUpperCase().replace(/\s+/g, ' ');
    const email = get('email') || get('prefill_email');
    const service = get('service');
    if (f.matches('[data-quote-form]')) {
      try {
        const body = new URLSearchParams(Object.assign({ 'form-name': 'quote', service: service || 'Not chosen', postcode, email }, window.snAttr ? window.snAttr() : {}));
        fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString(), keepalive: true }).catch(() => {});
        let consent = '';
        try { consent = localStorage.getItem('sn-consent') || ''; } catch (_) {}
        fetch('/api/funnel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
          body: JSON.stringify({ action: 'website-quote', service, postcode, email, consent, touch: window.snAttr ? window.snAttr() : {} }) }).catch(() => {});
      } catch (_) {}
    }
    const params = new URLSearchParams();
    if (postcode) params.set('prefill_postcode', postcode);
    if (email) params.set('prefill_email', email);
    const q = params.toString();
    window.location.href = window.snDecorate(window.snBookUrl(f.matches('[data-quote-form]') ? service : '') + (q ? '?' + q : ''));
  });

  // Forms load in advance.
  //  - Chrome/Edge/Android: the speculation rules in the page head prepare a
  //    booking form when the visitor hovers or presses its button.
  //  - Other browsers (iPhone Safari): once the page has loaded, one booking
  //    form is opened in a hidden frame with ?preload=1 (Dilvon skips tracking
  //    for that), so the form's files are already cached when they click.
  //    The contact page (our own page with the form inside) is warmed the same way.
  // Skipped on data-saver and very slow connections.
  const BOOK_ORIGIN = 'https://app.sncleaningservices.co.uk';
  const hasSpeculation = !!(window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules'));
  const warmed = new Set();
  const queue = [];
  let busy = false;
  const next = () => {
    if (busy || !queue.length) return;
    busy = true;
    const key = queue.shift();
    const f = document.createElement('iframe');
    f.src = key;
    f.setAttribute('aria-hidden', 'true');
    f.tabIndex = -1;
    f.title = '';
    f.style.cssText = 'position:absolute;left:-9999px;top:0;width:400px;height:600px;border:0;opacity:0;pointer-events:none;';
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem('warm:' + key, '1'); } catch (_) {}
      // Give the form inside a few seconds to fetch its files, then move on.
      setTimeout(() => { f.remove(); busy = false; next(); }, 5000);
    };
    f.addEventListener('load', finish);
    setTimeout(finish, 10000); // never get stuck on one page
    document.body.appendChild(f);
  };
  let bookingWarmed = false;
  const warmForm = (href) => {
    try {
      const url = new URL(href, location.href);
      let key;
      if (url.origin === BOOK_ORIGIN) {
        // All booking forms share the same app files, so one is enough.
        if (hasSpeculation || bookingWarmed) return;
        bookingWarmed = true;
        key = url.origin + url.pathname + '?preload=1';
      } else return; // The contact page is no longer warmed in a hidden frame: it loaded the full contact form and its tracking on every page (Total Blocking Time), 16 Nov 2026.
      if (warmed.has(key)) return;
      warmed.add(key);
      try { if (sessionStorage.getItem('warm:' + key)) return; } catch (_) {}
      queue.push(key);
      next();
    } catch (_) { /* never block the page */ }
  };
  const conn = navigator.connection || {};
  const slow = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '');
  if (!slow && window.self === window.top) {
    const warmAll = () => {
      const hrefs = [];
      document.querySelectorAll('a[href^="' + BOOK_ORIGIN + '"], form[action^="' + BOOK_ORIGIN + '"]').forEach((el) => hrefs.push(el.getAttribute('href') || el.getAttribute('action')));
      hrefs.filter(Boolean).slice(0, 12).forEach(warmForm);
    };
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 300));
    const start = () => idle(warmAll, { timeout: 2000 });
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
  }

  // Card click feedback: a soft ripple from the tap point (CSS does the press).
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.addEventListener('pointerdown', (e) => {
      const card = e.target.closest('a.h-svc, a.service-card');
      if (!card || e.button > 0) return;
      const r = card.getBoundingClientRect();
      const dot = document.createElement('span');
      dot.className = 'tap-ripple';
      dot.style.left = (e.clientX - r.left) + 'px';
      dot.style.top = (e.clientY - r.top) + 'px';
      card.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove());
    });
  }

  // Services dropdown: tap-to-open on mobile/tablet (hover doesn't work on touch).
  // 1040px matches the .main-nav collapse breakpoint in style.css — must stay in sync.
  document.querySelectorAll('.nav-dropdown > a').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 1040) {
        e.preventDefault();
        const open = link.parentElement.classList.toggle('open');
        link.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    });
  });

  // Room photo carousel — tabs, arrows, dots and swipe all share one scroll position.
  // It sits below the first screen, so it is set up when the browser is idle (page speed).
  const track = document.getElementById('checklist-track');
  const whenIdle = window.requestIdleCallback || ((cb) => setTimeout(cb, 200));
  if (track) whenIdle(() => {
    const slides = [...track.querySelectorAll('.checklist-slide')];
    const tabs = [...document.querySelectorAll('.checklist-tab')];
    const pagers = [...document.querySelectorAll('.checklist-pager')];
    const prevBtn = document.querySelector('.checklist-nav-btn[data-dir="-1"]');
    const nextBtn = document.querySelector('.checklist-nav-btn[data-dir="1"]');
    let activeIndex = 0;

    const goTo = (index) => {
      const next = Math.max(0, Math.min(slides.length - 1, index));
      const origin = slides[0].offsetLeft;
      track.scrollTo({ left: slides[next].offsetLeft - origin, behavior: 'auto' });
      setActive(next);
    };

    const setActive = (index) => {
      activeIndex = index;
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.classList.toggle('active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        if (on && tab.parentElement) {
          const scroller = tab.parentElement;
          const left = tab.offsetLeft - (scroller.clientWidth - tab.offsetWidth) / 2;
          scroller.scrollTo({ left: Math.max(0, left), behavior: 'auto' });
        }
      });
      pagers.forEach((pager, i) => {
        const on = i === index;
        pager.classList.toggle('active', on);
        if (on) pager.setAttribute('aria-current', 'true');
        else pager.removeAttribute('aria-current');
      });
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === slides.length - 1;
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => goTo(Number(tab.dataset.index)));
    });
    pagers.forEach((pager) => {
      pager.addEventListener('click', () => goTo(Number(pager.dataset.index)));
    });
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(activeIndex + 1));
    if (prevBtn) prevBtn.disabled = true;

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(activeIndex + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(activeIndex - 1); }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(Number(visible.target.dataset.index));
      },
      { root: track, threshold: [0.45, 0.7, 0.9] }
    );
    slides.forEach((slide) => observer.observe(slide));

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => goTo(activeIndex), 80);
    });
  }, { timeout: 2000 });

  // Prefill contact form from sticky/hero quote links (?postcode= or legacy ?zip=)
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get('service');
  const serviceSelect = document.getElementById('service');
  if (serviceParam && serviceSelect) {
    [...serviceSelect.options].forEach((opt) => {
      if (opt.value === serviceParam) opt.selected = true;
    });
  }
  const postcodeParam = params.get('postcode') || params.get('zip');
  // Phone quote bar on area pages (views/area-v2.ejs, bot task 203). Hidden while the hero
  // form's own Get a Free Quote button is on screen, so two are never seen together, and
  // lifted above the cookie notice while that is open.
  const mq = document.querySelector('[data-mquote]');
  if (mq) {
    const heroBtn = document.querySelector('#quote button[type="submit"]');
    if (heroBtn && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((en) => mq.classList.toggle('is-off', en.isIntersecting));
      }, { threshold: 0 }).observe(heroBtn);
    }
    const cn = document.getElementById('cookie-note');
    const lift = () => {
      const h = cn && !cn.hidden ? cn.offsetHeight : 0;
      document.documentElement.style.setProperty('--mq-lift', h + 'px');
    };
    lift();
    if (cn && 'ResizeObserver' in window) new ResizeObserver(lift).observe(cn);
    if (cn && 'MutationObserver' in window) new MutationObserver(lift).observe(cn, { attributes: true, attributeFilter: ['hidden'] });
  }

  const postcodeInput = document.getElementById('postcode');
  if (postcodeParam && postcodeInput) {
    postcodeInput.value = postcodeParam;
  }
});
