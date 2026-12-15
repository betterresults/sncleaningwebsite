/* Sarah, the SN Cleaning Services website chat (bot task 82, Silvia 15 Dec 2026).
   Our own chat window, in the site's look, talking to the same Insighto assistant
   (widget 01a2792d...) over the chat socket its own widget uses. Nothing from
   insighto.ai is loaded: no widget script, no iframe, no branding.
   main.js loads this file only when a visitor opens the chat and has accepted cookies.
   The bot's knowledge, instructions and prices live in Insighto and are not touched here. */
(function () {
  'use strict';
  if (window.snSarah) return;

  var WIDGET = '01a2792d-32d8-7844-9bab-c4fae6e4f51b';
  var SOCKET = 'wss://ragify-be.azurewebsites.net/chat/';
  var STORE = 'sn-sarah-v1';
  // The welcome message. Change these words only (Silvia's final wording, bot task 87).
  var WELCOME = 'Hi there \uD83D\uDC4B How can I help you today?';
  var QUICK = [
    { label: 'Get a price', ask: 'How much would my clean cost?' },
    { label: 'Book a clean', ask: 'How do I book a clean?' },
    { label: 'Areas we cover', ask: 'Which areas do you cover?' },
    { label: 'Check availability', ask: 'Can you check availability for a clean?' }
  ];
  var waLink = (document.querySelector('.snc-wa') || {}).href || 'https://wa.me/';
  // Someone asking for a real person is handed to the team on WhatsApp, without asking the bot.
  var HUMAN = /\b(real|actual|live)\s+(person|human|people|agent)\b|\bhuman\b|\b(speak|talk|chat)\s+(to|with)\s+(a\s+|an\s+|the\s+|your\s+|some\s+)?(real\s+|actual\s+|live\s+)?(person|human|someone|somebody|anyone|people|team|staff|agent|manager|office|adviser|advisor|representative)\b|\b(call|ring|phone)\s+me\b|\b(can|could)\s+(you|someone|somebody)\s+(call|ring|phone)\b|\bcustomer\s+service\b|\boperator\b/i;
  var HANDOVER = 'Of course. Message our team on WhatsApp and a real person will help you: [Chat with our team on WhatsApp](' + waLink + ')';

  var css = [
    '.sarah{--s-teal:#1f6b66;--s-teal-2:#2c7d79;--s-deep:#1d3f3b;--s-ink:#2c3a36;--s-muted:#56645f;--s-bot:#eef2f1;--s-line:#e3e9e7;--s-bg:#fff;--s-gold:#f4a300;--s-online:#3ccf7a;',
    'position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:1000;width:392px;height:min(560px,calc(100dvh - 280px));min-height:min(440px,calc(100dvh - 40px));display:flex;flex-direction:column;background:var(--s-bg);border-radius:20px;overflow:hidden;',
    'box-shadow:0 24px 60px -16px rgba(20,48,44,.45),0 0 0 1px rgba(20,48,44,.08);font-family:Inter,system-ui,sans-serif;color:var(--s-ink);',
    'opacity:0;transform:translateY(16px) scale(.97);transform-origin:bottom right;visibility:hidden;transition:opacity .22s ease,transform .32s cubic-bezier(.2,.8,.2,1),visibility 0s .32s}',
    '.sarah.is-open{opacity:1;transform:none;visibility:visible;transition:opacity .22s ease,transform .32s cubic-bezier(.2,.8,.2,1),visibility 0s}',
    '.sarah *{box-sizing:border-box}',
    '.sarah-head{position:relative;z-index:1;flex:none;display:flex;align-items:center;gap:12px;padding:14px 10px 14px 16px;background:var(--s-teal);color:#fff;box-shadow:0 8px 14px -10px rgba(20,48,44,.5)}',
    '.sarah-av{position:relative;flex:none;width:44px;height:44px}',
    '.sarah-av svg{display:block;width:100%;height:100%}',
    '.sarah-av::after{content:"";position:absolute;right:0;bottom:1px;width:12px;height:12px;border-radius:50%;background:var(--s-online);box-shadow:0 0 0 2.5px var(--s-teal)}',
    '.sarah-who{flex:1;min-width:0;line-height:1.25}',
    '.sarah-name{margin:0;font:600 17px/1.2 Poppins,system-ui,sans-serif;color:#fff}',
    '.sarah-sub{margin:2px 0 0;font-size:13px;color:rgba(255,255,255,.82)}',
    '.sarah-x{flex:none;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:12px;background:transparent;color:#fff;cursor:pointer;transition:background-color .2s}',
    '.sarah-x:hover{background:rgba(255,255,255,.14)}',
    '.sarah-x:focus-visible{outline:2px solid #fff;outline-offset:-4px}',
    '.sarah-x svg{width:22px;height:22px}',
    '.sarah-log{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 14px 8px;display:flex;flex-direction:column;gap:10px;scroll-padding-top:14px}',
    '.sarah-log.is-up{-webkit-mask-image:linear-gradient(to bottom,transparent 0,rgba(0,0,0,.25) 12px,#000 40px);mask-image:linear-gradient(to bottom,transparent 0,rgba(0,0,0,.25) 12px,#000 40px)}',
    '.sarah-row{display:flex;align-items:flex-end;gap:8px;max-width:100%}',
    '.sarah-row.me{justify-content:flex-end}',
    '.sarah-mini{flex:none;width:28px;height:28px}',
    '.sarah-mini svg{display:block;width:100%;height:100%}',
    '.sarah-row.bot+.sarah-row.bot .sarah-mini{visibility:hidden}',
    '.sarah-msg{max-width:82%;padding:10px 14px;border-radius:18px;font-size:15.5px;line-height:1.5;overflow-wrap:anywhere;min-width:0}',
    '.bot .sarah-msg{background:var(--s-bot);color:var(--s-ink);border-bottom-left-radius:6px}',
    '.me .sarah-msg{background:var(--s-teal);color:#fff;border-bottom-right-radius:6px;white-space:pre-wrap}',
    '.sarah-msg p,.sarah-msg li{margin:0;color:inherit;font-size:inherit;line-height:inherit}.sarah-msg p+p,.sarah-msg p+ul,.sarah-msg ul+p,.sarah-msg p+ol,.sarah-msg ol+p{margin-top:8px}',
    '.sarah-msg ul,.sarah-msg ol{margin:0;padding-left:20px}.sarah-msg ul{list-style:disc}.sarah-msg ol{list-style:decimal}.sarah-msg li{display:list-item}.sarah-msg li+li{margin-top:3px}',
    '.sarah-msg strong{font-weight:600;color:inherit}',
    '.bot .sarah-msg a{color:var(--s-teal);font-weight:600;text-decoration:underline;text-underline-offset:2px}',
    '.bot .sarah-msg a:hover{color:var(--s-deep)}',
    '.sarah-quick{display:flex;flex-wrap:wrap;gap:8px;padding:2px 0 4px 36px}',
    '.sarah-chip{display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:0 15px;border:1.5px solid var(--s-teal-2);border-radius:999px;background:#fff;color:var(--s-teal);font:600 14px/1 Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer;transition:background-color .2s,color .2s,transform .2s}',
    '.sarah-chip:hover{background:var(--s-teal);color:#fff}',
    '.sarah-chip:active{transform:scale(.97)}',
    '.sarah-chip:focus-visible{outline:2px solid var(--s-deep);outline-offset:2px}',
        '.sarah-typing{display:inline-flex;gap:5px;padding:14px 16px}',
    '.sarah-typing i{width:7px;height:7px;border-radius:50%;background:#8a9893;animation:sarah-dot 1.2s ease-in-out infinite}',
    '.sarah-typing i:nth-child(2){animation-delay:.15s}.sarah-typing i:nth-child(3){animation-delay:.3s}',
    '@keyframes sarah-dot{0%,60%,100%{opacity:.35;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}',
    '.sarah-form{flex:none;display:flex;align-items:flex-end;gap:8px;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--s-line);background:#fff}',
    '.sarah-in{flex:1;min-width:0;max-height:120px;min-height:46px;padding:12px 16px;border:1.5px solid var(--s-line);border-radius:23px;background:#f8faf9;color:var(--s-ink);font:16px/1.35 Inter,system-ui,sans-serif;resize:none;outline:0;transition:border-color .2s,background-color .2s}',
    '.sarah-in::placeholder{color:#7b8884}',
    '.sarah-in:focus{border-color:var(--s-teal-2);background:#fff}',
    '.sarah-send{flex:none;display:grid;place-items:center;width:46px;height:46px;border:0;border-radius:50%;background:var(--s-teal);color:#fff;cursor:pointer;transition:background-color .2s,transform .2s,opacity .2s}',
    '.sarah-send:hover{background:var(--s-deep)}',
    '.sarah-send:active{transform:scale(.94)}',
    '.sarah-send:disabled{opacity:.4;cursor:default;transform:none;background:var(--s-teal)}',
    '.sarah-send:focus-visible{outline:2px solid var(--s-deep);outline-offset:2px}',
    '.sarah-send svg{width:20px;height:20px}',
    '.sarah-form.can-talk.is-empty .sarah-send{display:none}.sarah-mic{display:none}.sarah-form.can-talk.is-empty .sarah-mic,.sarah-form.is-rec .sarah-mic{display:grid}.sarah-form.is-rec .sarah-send{display:none}',
    '.sarah-mic{flex:none;place-items:center;position:relative;width:46px;height:46px;border:0;border-radius:50%;background:var(--s-teal);color:#fff;cursor:pointer;transition:background-color .2s,transform .2s}',
    '.sarah-mic:hover{background:var(--s-deep)}.sarah-mic:active{transform:scale(.94)}.sarah-mic:focus-visible{outline:2px solid var(--s-deep);outline-offset:2px}',
    '.sarah-mic svg{width:21px;height:21px}.sarah-mic .i-stop{display:none}',
    '.is-rec .sarah-mic{background:#c8372d}.is-rec .sarah-mic .i-mic{display:none}.is-rec .sarah-mic .i-stop{display:block}',
    '.is-rec .sarah-mic::before{content:"";position:absolute;inset:-5px;border-radius:50%;border:2px solid #c8372d;opacity:.5;animation:sarah-ring 1.4s ease-out infinite}',
    '@keyframes sarah-ring{0%{transform:scale(.85);opacity:.6}100%{transform:scale(1.18);opacity:0}}',
    '.is-rec .sarah-in{border-color:#c8372d;background:#fff}',
    '.sarah-col{display:flex;align-items:flex-end;gap:2px;max-width:calc(82% + 34px);min-width:0}.sarah-col .sarah-msg{max-width:none;flex:0 1 auto}',
    '.sarah-say{flex:none;display:inline-grid;place-items:center;width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:var(--s-muted);cursor:pointer;transition:background-color .2s,color .2s}',
    '.sarah-say:hover{background:var(--s-bot);color:var(--s-teal)}.sarah-say:focus-visible{outline:2px solid var(--s-deep);outline-offset:1px}',
    '.sarah-say svg{width:18px;height:18px}.sarah-say .i-stop{display:none}.sarah-say.is-on{color:var(--s-teal)}.sarah-say.is-on .i-play{display:none}.sarah-say.is-on .i-stop{display:block}',
    'html.sarah-on .snc{visibility:hidden}',
    '@media (min-width:601px){html.sarah-on body{padding-bottom:min(580px,calc(100dvh - 260px))}}',
    '@media (max-width:600px){.sarah{inset:0 0 auto 0;right:0;bottom:auto;width:100%;height:var(--sarah-vh,100dvh);border-radius:0;transform:translateY(24px)}',
    '.sarah.is-open{transform:none}.sarah-head{padding-top:calc(12px + env(safe-area-inset-top,0px))}.sarah-msg{max-width:86%}.sarah-col{max-width:calc(86% + 34px)}html.sarah-on,html.sarah-on body{overflow:hidden}}',
    '@media (prefers-reduced-motion:reduce){.sarah,.sarah.is-open{transition:none;transform:none}.sarah-typing i,.is-rec .sarah-mic::before{animation:none;opacity:.6}}',
    '@media print{.sarah{display:none!important}}'
  ].join('');

  var AVATAR = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#e9f5f4"/><circle cx="22" cy="22" r="20.5" fill="none" stroke="#f4a300" stroke-width="1.5"/>' +
    '<path d="M22 9.5c-6.2 0-10.4 4.6-10.4 10.6 0 3.1.9 5.4 2.1 7.4-1 .9-1.6 2.1-1.6 3.4h19.8c0-1.3-.6-2.5-1.6-3.4 1.2-2 2.1-4.3 2.1-7.4 0-6-4.2-10.6-10.4-10.6z" fill="#1d3f3b"/>' +
    '<ellipse cx="22" cy="21" rx="6.8" ry="7.6" fill="#f2d3bd"/><path d="M15.2 19.6c1.6-3.8 4.4-5.6 8.3-5.3 1.9.2 3.6 1.4 5 3.6-.5-4.3-3.3-6.6-6.5-6.6-3.9 0-6.9 3.3-6.8 8.3z" fill="#1d3f3b"/>' +
    '<circle cx="19.4" cy="21.6" r=".95" fill="#1d3f3b"/><circle cx="24.6" cy="21.6" r=".95" fill="#1d3f3b"/><path d="M19.6 25c1.4 1.2 3.4 1.2 4.8 0" fill="none" stroke="#1d3f3b" stroke-width="1.1" stroke-linecap="round"/>' +
    '<path d="M10.5 40.5c1.2-5.6 5.8-9 11.5-9s10.3 3.4 11.5 9A20.9 20.9 0 0 1 22 44a20.9 20.9 0 0 1-11.5-3.5z" fill="#2c7d79"/><path d="M19 31.6l3 3.2 3-3.2" fill="none" stroke="#e9f5f4" stroke-width="1.3" stroke-linejoin="round"/></svg>';
  var MIC = '<svg class="i-mic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg><svg class="i-stop" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>';
  var SPEAK = '<svg class="i-play" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg><svg class="i-stop" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>';

  // ---------- state ----------
  var state = { vid: '', msgs: [] };
  try { var saved = JSON.parse(localStorage.getItem(STORE) || 'null'); if (saved && saved.vid) state = saved; } catch (_) {}
  if (!state.vid) {
    var abc = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    var rnd = new Uint8Array(21);
    (window.crypto || window.msCrypto).getRandomValues(rnd);
    for (var i = 0; i < rnd.length; i++) state.vid += abc[rnd[i] % abc.length];
  }
  var save = function () {
    state.msgs = state.msgs.slice(-40);
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (_) {}
  };

  // ---------- text cleaning and safe rendering ----------
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  // Source references (internal files such as site-facts.pdf) never reach the visitor.
  var clean = function (t) {
    return String(t || '')
      .replace(/【[^】]*】/g, '')
      .replace(/\[([^\]]*)\]\(([^)\s]*)\)/g, function (m, label, url) { return /\.(pdf|docx?|txt|csv|xlsx?)\b/i.test(label + ' ' + url) ? '' : m; })
      .replace(/^\s*(sources?|references?)\s*:.*$/gim, '')
      .replace(/\(?\s*(source|from)\s*:?\s*\S+\.(pdf|docx?|txt|csv|xlsx?)\s*\)?/gi, '')
      .replace(/\S+\.(pdf|docx?|csv|xlsx?)\b\)?/gi, '')
      .replace(/\(\s*\)/g, '')
      .replace(/[ \t]+([.,;:!?])/g, '$1')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  };
  var linkLabel = function (url) {
    try {
      var u = new URL(url);
      if (/(^|\.)app\.sncleaningservices\.co\.uk$/.test(u.hostname) && /\/book\//.test(u.pathname)) return 'Open the booking form';
      if (/wa\.me|whatsapp/.test(u.hostname)) return 'WhatsApp';
      if (/sncleaningservices\.co\.uk$/.test(u.hostname)) return u.pathname.length > 1 ? 'sncleaningservices.co.uk' + u.pathname.replace(/\/$/, '') : 'sncleaningservices.co.uk';
      return u.hostname.replace(/^www\./, '');
    } catch (_) { return url; }
  };
  var anchor = function (url, label) {
    var same = /^https?:\/\/(www\.)?sncleaningservices\.co\.uk(\/|$)/.test(url);
    return '<a href="' + esc(url) + '"' + (same ? '' : ' target="_blank" rel="noopener"') + '>' + esc(label) + '</a>';
  };
  var inline = function (raw) {
    var out = '';
    var re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"])|\*\*([^*]+)\*\*/g;
    var last = 0, m;
    while ((m = re.exec(raw))) {
      out += esc(raw.slice(last, m.index));
      if (m[1]) out += anchor(m[2], m[1]);
      else if (m[3]) out += anchor(m[3], linkLabel(m[3]));
      else out += '<strong>' + esc(m[4]) + '</strong>';
      last = re.lastIndex;
    }
    return out + esc(raw.slice(last));
  };
  var render = function (text) {
    var html = '';
    var list = null;
    var para = [];
    var flushPara = function () { if (para.length) { html += '<p>' + para.map(inline).join('<br>') + '</p>'; para = []; } };
    var flushList = function () { if (list) { html += '<' + list.tag + '>' + list.items.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</' + list.tag + '>'; list = null; } };
    text.split('\n').forEach(function (line) {
      var l = line.trim();
      var b = l.match(/^[-*•]\s+(.*)$/);
      var n = l.match(/^\d+[.)]\s+(.*)$/);
      if (b || n) {
        flushPara();
        var tag = b ? 'ul' : 'ol';
        if (!list || list.tag !== tag) { flushList(); list = { tag: tag, items: [] }; }
        list.items.push((b || n)[1]);
      } else if (!l) { flushPara(); flushList(); }
      else { flushList(); para.push(l.replace(/^#+\s*/, '')); }
    });
    flushPara(); flushList();
    return html;
  };

  // ---------- markup ----------
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var box = document.createElement('section');
  box.className = 'sarah';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Chat with Sarah AI from SN Cleaning Services');
  box.innerHTML =
    '<header class="sarah-head"><span class="sarah-av">' + AVATAR + '</span>' +
    '<div class="sarah-who"><p class="sarah-name">Sarah AI</p><p class="sarah-sub">SN Cleaning Services</p></div>' +
    '<button type="button" class="sarah-x" aria-label="Close chat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
    '<div class="sarah-log" role="log" aria-live="polite" aria-relevant="additions"></div>' +
    '<form class="sarah-form" autocomplete="off"><label class="sr-only" for="sarah-in" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Message Sarah AI</label>' +
    '<textarea id="sarah-in" class="sarah-in" rows="1" placeholder="Type your message" enterkeyhint="send"></textarea>' +
    '<button type="submit" class="sarah-send" aria-label="Send" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/></svg></button>' +
    '<button type="button" class="sarah-mic" aria-label="Send a voice message" aria-pressed="false">' + MIC + '</button></form>';
  document.body.appendChild(box);

  var log = box.querySelector('.sarah-log');
  var form = box.querySelector('.sarah-form');
  var input = box.querySelector('.sarah-in');
  var send = box.querySelector('.sarah-send');
  var closeBtn = box.querySelector('.sarah-x');
  var micBtn = box.querySelector('.sarah-mic');
  var typingRow = null;
  var waitTimer = null;
  var returnFocus = null;

  // ---------- voice (bot task 85) ----------
  // The browser's own speech services: speech to text for voice messages, text to speech for
  // replies. Nothing extra is downloaded. The mic only shows where the browser supports it
  // (Chrome, Edge, Safari); the Listen button wherever speech output exists.
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  var synth = window.speechSynthesis;
  var voice = {
    out: !!(synth && window.SpeechSynthesisUtterance),
    auto: false,
    btn: null,
    pick: function () {
      var list = synth.getVoices() || [];
      var gb = list.filter(function (v) { return /^en[-_]GB/i.test(v.lang); });
      var pool = gb.length ? gb : list.filter(function (v) { return /^en/i.test(v.lang); });
      var fem = pool.filter(function (v) { return /female|libby|sonia|hazel|serena|kate|stephanie|martha|amy|emma|susan|fiona/i.test(v.name); });
      return fem[0] || pool.filter(function (v) { return /google|natural|neural|enhanced|premium/i.test(v.name); })[0] || pool[0] || null;
    },
    stop: function () {
      if (!voice.out) return;
      try { synth.cancel(); } catch (_) {}
      if (voice.btn) { voice.btn.classList.remove('is-on'); voice.btn.setAttribute('aria-label', 'Listen to this reply'); voice.btn = null; }
    },
    toggle: function (text, btn) {
      if (!voice.out) return;
      var again = voice.btn === btn;
      voice.stop();
      if (again) return;
      var t = String(text || '').replace(/https?:\/\/\S+/g, '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, '').replace(/£\s?(\d+)/g, '$1 pounds').trim();
      if (!t) return;
      var u = new SpeechSynthesisUtterance(t);
      var v = voice.pick();
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
      u.rate = 1.02;
      var done = function () { if (voice.btn === btn) { btn.classList.remove('is-on'); btn.setAttribute('aria-label', 'Listen to this reply'); voice.btn = null; } };
      u.onend = done;
      u.onerror = done;
      voice.btn = btn;
      btn.classList.add('is-on');
      btn.setAttribute('aria-label', 'Stop reading');
      synth.speak(u);
    }
  };
  if (voice.out) { try { synth.getVoices(); } catch (_) {} } // starts the voice list loading

  // Newest message in view: a short one sits at the bottom; a long reply opens at its first line,
  // never cut under the header. The target is kept while the window settles (opening, phone bars).
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var target = null;
  var go = function (top, smooth) {
    top = Math.max(0, Math.min(top, log.scrollHeight - log.clientHeight));
    if (smooth && !still.matches && log.scrollTo) log.scrollTo({ top: top, behavior: 'smooth' }); else log.scrollTop = top;
  };
  var place = function (smooth) {
    if (target === false) return; // the visitor scrolled: leave the list where they put it
    var row = target && target.parentNode === log ? target : null;
    var end = log.scrollHeight - log.clientHeight;
    if (!row) return go(end, smooth);
    var top = row.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop - 14;
    go(Math.min(top, end), smooth);
  };
  var scrollDown = function (smooth) { target = null; place(smooth); };
  var showRow = function (row, smooth) { target = row; place(smooth); };
  var settle = function () {
    place(false);
    requestAnimationFrame(function () { place(false); requestAnimationFrame(function () { place(false); }); });
    setTimeout(function () { place(false); }, 360);
  };
  // Older messages above fade out under the header instead of looking cut off.
  log.addEventListener('scroll', function () { log.classList.toggle('is-up', log.scrollTop > 4); }, { passive: true });
  ['wheel', 'touchmove'].forEach(function (ev) { log.addEventListener(ev, function () { target = false; }, { passive: true }); });
  var addRow = function (by, html) {
    var row = document.createElement('div');
    row.className = 'sarah-row ' + by;
    if (by === 'bot' && voice.out) {
      row.innerHTML = '<span class="sarah-mini">' + AVATAR + '</span><div class="sarah-col"><div class="sarah-msg">' + html + '</div>' +
        '<button type="button" class="sarah-say" aria-label="Listen to this reply" title="Listen">' + SPEAK + '</button></div>';
      var sayBtn = row.querySelector('.sarah-say');
      var msgEl = row.querySelector('.sarah-msg');
      sayBtn.addEventListener('click', function () { voice.toggle(msgEl.textContent, sayBtn); });
    } else {
      row.innerHTML = (by === 'bot' ? '<span class="sarah-mini">' + AVATAR + '</span>' : '') + '<div class="sarah-msg">' + html + '</div>';
    }
    if (typingRow && typingRow.parentNode) log.insertBefore(row, typingRow); else log.appendChild(row);
    if (by === 'bot') showRow(row, true); else scrollDown(true);
    return row;
  };
  var addBot = function (text, keep) {
    var t = clean(text);
    if (!t) return;
    var row = addRow('bot', render(t));
    if (keep !== false && voice.auto) { voice.auto = false; var b = row.querySelector('.sarah-say'); if (b) voice.toggle(row.querySelector('.sarah-msg').textContent, b); }
    if (keep !== false) { state.msgs.push({ by: 'bot', t: t }); save(); }
  };
  var addMe = function (text) {
    addRow('me', esc(text));
    state.msgs.push({ by: 'me', t: text });
    save();
  };
  var quick = function () {
    var wrap = document.createElement('div');
    wrap.className = 'sarah-quick';
    QUICK.forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sarah-chip';
      b.textContent = q.label;
      b.addEventListener('click', function () { ask(q.ask); });
      wrap.appendChild(b);
    });
    log.appendChild(wrap);
  };
  var typing = function (on) {
    if (on && !typingRow) {
      typingRow = document.createElement('div');
      typingRow.className = 'sarah-row bot';
      typingRow.innerHTML = '<span class="sarah-mini">' + AVATAR + '</span><div class="sarah-msg sarah-typing" aria-label="Sarah AI is typing"><i></i><i></i><i></i></div>';
      log.appendChild(typingRow);
      scrollDown(true);
    } else if (!on && typingRow) {
      typingRow.remove();
      typingRow = null;
    }
  };
  var sorry = function () {
    typing(false);
    addRow('bot', '<p>Sorry, I can\'t answer right now. Please try again in a moment, or ' + anchor(waLink, 'message our team on WhatsApp') + '.</p>');
  };

  // Welcome, then the conversation so far (it carries on between pages).
  addBot(WELCOME, false);
  quick();
  state.msgs.forEach(function (m) { if (m.by === 'me') addRow('me', esc(m.t)); else addRow('bot', render(m.t)); });

  // ---------- socket ----------
  var ws = null;
  var queue = [];
  var connect = function () {
    if (ws && (ws.readyState === 0 || ws.readyState === 1)) return;
    try { ws = new WebSocket(SOCKET + WIDGET + '?ins_vid=' + encodeURIComponent(state.vid)); } catch (_) { ws = null; sorry(); return; }
    ws.addEventListener('open', function () { while (queue.length && ws.readyState === 1) ws.send(queue.shift()); });
    ws.addEventListener('message', function (ev) {
      var data;
      try { data = JSON.parse(ev.data); } catch (_) { return; }
      if (!data || !('message' in data)) return; // still thinking
      if (data.msg_type === 'consent' || data.msg_type === 'voice') return;
      clearTimeout(waitTimer);
      typing(false);
      addBot(data.message);
    });
    ws.addEventListener('error', function () { if (typingRow) { clearTimeout(waitTimer); sorry(); } });
    ws.addEventListener('close', function () { ws = null; });
  };
  var ask = function (text) {
    text = String(text || '').trim();
    if (!text) return;
    addMe(text);
    if (HUMAN.test(text)) {
      addBot(HANDOVER);
      try { if (window.gtag) window.gtag('event', 'sarah_handover'); } catch (_) {}
      return;
    }
    typing(true);
    var payload = JSON.stringify({ message: text });
    connect();
    if (ws && ws.readyState === 1) ws.send(payload); else queue.push(payload);
    clearTimeout(waitTimer);
    waitTimer = setTimeout(sorry, 45000);
    try { if (window.gtag) window.gtag('event', 'sarah_message'); } catch (_) {}
  };

  // ---------- input ----------
  var grow = function () {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight + 3, 120) + 'px';
    send.disabled = !input.value.trim();
    form.classList.toggle('is-empty', !input.value.trim());
  };
  input.addEventListener('input', grow);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true })); }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = input.value;
    if (!t.trim()) return;
    input.value = '';
    grow();
    ask(t);
  });

  // Voice messages: tap the mic, speak, and the words are sent when you stop talking.
  var rec = null;
  var heard = '';
  var stopRec = function () { if (rec) { try { rec.stop(); } catch (_) {} } };
  if (Rec) {
    form.classList.add('can-talk');
    micBtn.addEventListener('click', function () {
      if (rec) { stopRec(); return; }
      voice.stop();
      heard = '';
      rec = new Rec();
      rec.lang = 'en-GB';
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      var before = input.placeholder;
      rec.onstart = function () {
        form.classList.add('is-rec');
        micBtn.setAttribute('aria-pressed', 'true');
        micBtn.setAttribute('aria-label', 'Stop and send');
        input.placeholder = 'Listening…';
      };
      rec.onresult = function (e) {
        var fin = '', mid = '';
        for (var k = 0; k < e.results.length; k++) { if (e.results[k].isFinal) fin += e.results[k][0].transcript; else mid += e.results[k][0].transcript; }
        heard = (fin || mid).trim();
        input.value = heard;
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight + 3, 120) + 'px';
      };
      rec.onerror = function (e) {
        if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) {
          heard = '';
          addRow('bot', '<p>To send a voice message, allow the microphone for this site in your browser, or type your question below.</p>');
        }
      };
      rec.onend = function () {
        rec = null;
        form.classList.remove('is-rec');
        micBtn.setAttribute('aria-pressed', 'false');
        micBtn.setAttribute('aria-label', 'Send a voice message');
        input.placeholder = before;
        var t = heard;
        heard = '';
        input.value = '';
        grow();
        if (t) { voice.auto = voice.out; ask(t); }
      };
      try { rec.start(); } catch (_) { rec = null; }
    });
  }
  grow();

  // ---------- open and close ----------
  var mobile = window.matchMedia('(max-width: 600px)');
  // On phones the sheet follows the visible area, so the keyboard never covers the input.
  var fit = function () {
    if (!mobile.matches || !window.visualViewport) { box.style.removeProperty('--sarah-vh'); box.style.top = ''; return; }
    var vv = window.visualViewport;
    box.style.setProperty('--sarah-vh', Math.round(vv.height) + 'px');
    box.style.top = Math.round(vv.offsetTop) + 'px';
    place(false);
  };
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', function () { if (box.classList.contains('is-open')) fit(); });
    window.visualViewport.addEventListener('scroll', function () { if (box.classList.contains('is-open')) fit(); });
  }

  var open = function () {
    returnFocus = document.activeElement;
    document.documentElement.classList.add('sarah-on');
    box.classList.add('is-open');
    box.setAttribute('aria-modal', mobile.matches ? 'true' : 'false');
    fit();
    var rows = log.querySelectorAll('.sarah-row');
    if (state.msgs.length && rows.length) showRow(rows[rows.length - 1], false); else scrollDown(false);
    settle();
    try { sessionStorage.setItem('sn-sarah-open', '1'); } catch (_) {}
    connect();
    if (!mobile.matches) setTimeout(function () { input.focus({ preventScroll: true }); }, 60);
    else closeBtn.focus({ preventScroll: true, focusVisible: false });
  };
  var close = function () {
    stopRec();
    voice.stop();
    box.classList.remove('is-open');
    document.documentElement.classList.remove('sarah-on');
    try { sessionStorage.removeItem('sn-sarah-open'); } catch (_) {}
    var back = returnFocus && document.contains(returnFocus) && returnFocus.offsetParent ? returnFocus : document.getElementById('snc-fab');
    if (back) back.focus({ preventScroll: true });
  };
  closeBtn.addEventListener('click', close);
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } });

  window.snSarah = { open: open, close: close };
})();
