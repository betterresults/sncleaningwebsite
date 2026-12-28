/* Tenancy deposit deduction risk scanner.
   estimate() is shared: the server calls it for the first paint, this script
   calls it again on every change. Every price comes from the catalogue the page
   embeds (data/deposit-deduction-risk-scanner.js). Do not hard code a price here.
   Visible strings follow the site rule: no hyphens joining words, no dashes. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root && root.document) {
    root.document.addEventListener('DOMContentLoaded', function () { api.mount(root.document); });
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  function money(n) {
    var p = Math.round(Number(n) * 100);
    if (!isFinite(p)) return '';
    var whole = Math.floor(Math.abs(p) / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    var pence = Math.abs(p) % 100;
    return '£' + whole + (pence ? '.' + (pence < 10 ? '0' : '') + pence : '');
  }

  function find(list, pred) {
    for (var i = 0; i < (list || []).length; i++) if (pred(list[i])) return list[i];
    return null;
  }

  function allAreas(cat) {
    var out = [];
    cat.rooms.forEach(function (room) { room.areas.forEach(function (a) { out.push(a); }); });
    return out;
  }

  function estimate(state, cat) {
    var isHouse = state.property === 'house';
    var beds = state.bedrooms === 'studio' ? 0 : parseInt(state.bedrooms, 10) || 0;
    if (isHouse && beds === 0) beds = 1;
    var furn = Math.min(Math.max(parseInt(state.furnishing, 10) || 0, 0), cat.furnishing.length - 1);
    var row = find(isHouse ? cat.houses : cat.flats, function (r) { return r.beds === beds; }) || (isHouse ? cat.houses[0] : cat.flats[0]);
    var homeLabel = row.label + ', ' + cat.furnishing[furn].toLowerCase();
    var lines = [{ label: row.label + ', ' + cat.furnishing[furn].toLowerCase(), amount: row.prices[furn] }];

    var oven = find(cat.ovens, function (o) { return o.key === state.oven; }) || cat.ovens[0];
    if (oven.price > 0) lines.push({ label: oven.label, amount: oven.price });

    var baths = Math.min(Math.max(parseInt(state.baths, 10) || 0, 0), 3);
    if (baths > 0) lines.push({ label: baths + ' extra bathroom' + (baths > 1 ? 's' : ''), amount: baths * cat.extraBathroom[furn] });

    var ticked = {};
    (state.areas || []).forEach(function (k) { ticked[k] = true; });
    var areas = allAreas(cat);
    var flagged = areas.filter(function (a) { return ticked[a.key]; });

    flagged.forEach(function (a) {
      if (!a.steam) return;
      (cat.steam[a.steam] || []).forEach(function (item) {
        var qty = Math.min(Math.max(parseInt((state.steam || {})[item.key], 10) || 0, 0), 12);
        if (qty > 0) lines.push({ label: item.label + (qty > 1 ? ' x ' + qty : ''), amount: qty * item.price });
      });
    });

    var total = 0;
    lines.forEach(function (l) { total += Math.round(l.amount * 100); });
    total = total / 100;

    var count = flagged.length;
    var combo = ticked.oven && (ticked.carpet || ticked.limescale);
    var level = count >= 6 || combo ? 'high' : count >= 3 ? 'medium' : 'low';
    var high = flagged.filter(function (a) { return a.high; }).map(function (a) { return a.label; });

    var deposit = Number(state.deposit);
    if (!isFinite(deposit) || deposit <= 0) deposit = cat.defaultDeposit;
    deposit = Math.round(deposit * 100) / 100;

    var mates = Math.min(Math.max(parseInt(state.housemates, 10) || 1, 1), 6);
    var each = Math.round(total * 100 / mates) / 100;
    var split = mates > 1 ? 'Split between ' + mates + ' housemates: ' + money(each) + ' each' : '';

    var flaggedText = flagged.length ? flagged.map(function (a) { return a.label; }).join(', ') : 'None flagged';
    var share = [
      'End of tenancy deposit risk check (SN Cleaning Services)',
      'Home: ' + homeLabel,
      'Deposit at stake: ' + money(deposit),
      'Risk level: ' + cat.risk[level].label,
      'Flagged areas: ' + flaggedText,
      'Exact end of tenancy quote: ' + money(total) + ' (includes 7 day re clean guarantee)'
    ];
    if (split) share.push(split);
    share.push('Check tool: ' + cat.shareUrl, 'Book online: ' + cat.bookUrl);

    var steamMissing = ticked.carpet && !lines.some(function (l) { return /carpet/i.test(l.label); });

    return {
      level: level,
      levelLabel: cat.risk[level].label,
      levelText: cat.risk[level].text,
      count: count,
      countLabel: count === 1 ? '1 area flagged' : count + ' areas flagged',
      highList: high.join(', '),
      depositLabel: money(deposit),
      lines: lines.map(function (l) { return { label: l.label, amount: money(l.amount) }; }),
      total: total,
      totalLabel: money(total),
      split: split,
      carpetCaveat: steamMissing,
      shareText: share.join('\n'),
      whatsapp: 'https://wa.me/?text=' + encodeURIComponent(share.join('\n')),
      isHouse: isHouse,
      oven: oven.key
    };
  }

  /* Browser */
  function readState(form) {
    var get = function (name) { var el = form.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ''; };
    var steam = {};
    Array.prototype.forEach.call(form.querySelectorAll('input[data-steam]'), function (el) { steam[el.getAttribute('data-steam')] = el.value; });
    return {
      property: get('property'),
      bedrooms: get('bedrooms'),
      furnishing: get('furnishing'),
      baths: get('baths'),
      oven: get('oven'),
      deposit: (form.querySelector('#drs-deposit') || {}).value,
      housemates: (form.querySelector('#drs-mates') || {}).value,
      areas: Array.prototype.map.call(form.querySelectorAll('input[name="area"]:checked'), function (el) { return el.value; }),
      steam: steam
    };
  }

  function text(doc, id, value) { var el = doc.getElementById(id); if (el) el.textContent = value; }
  function show(doc, id, on) { var el = doc.getElementById(id); if (el) el.hidden = !on; }

  function paint(doc, r) {
    var card = doc.getElementById('drs-results');
    if (card) card.setAttribute('data-level', r.level);
    text(doc, 'drs-level', r.levelLabel);
    text(doc, 'drs-level-text', r.levelText);
    text(doc, 'drs-count', r.countLabel);
    text(doc, 'drs-high', r.highList);
    show(doc, 'drs-high-wrap', !!r.highList);
    text(doc, 'drs-deposit-out', r.depositLabel);
    text(doc, 'drs-total', r.totalLabel);
    text(doc, 'drs-summary-total', r.totalLabel);
    text(doc, 'drs-summary-level', r.levelLabel);
    text(doc, 'drs-split', r.split);
    show(doc, 'drs-split', !!r.split);
    show(doc, 'drs-carpet-caveat', r.carpetCaveat);
    var list = doc.getElementById('drs-lines');
    if (list) {
      list.textContent = '';
      r.lines.forEach(function (l) {
        var li = doc.createElement('li');
        var a = doc.createElement('span'); a.textContent = l.label;
        var b = doc.createElement('span'); b.textContent = l.amount;
        li.appendChild(a); li.appendChild(b); list.appendChild(li);
      });
    }
    var wa = doc.getElementById('drs-whatsapp');
    if (wa) wa.setAttribute('href', r.whatsapp);
    var copy = doc.getElementById('drs-copy');
    if (copy) copy.setAttribute('data-text', r.shareText);
  }

  function normalise(form, changed) {
    var house = form.querySelector('input[name="property"][value="house"]');
    var isHouse = house && house.checked;
    form.setAttribute('data-property', isHouse ? 'house' : 'flat');
    var studio = form.querySelector('input[name="bedrooms"][value="studio"]');
    if (studio) {
      studio.disabled = !!isHouse;
      if (isHouse && studio.checked) { studio.checked = false; var one = form.querySelector('input[name="bedrooms"][value="1"]'); if (one) one.checked = true; }
    }
    if (changed && changed.name === 'area' && changed.value === 'oven' && changed.checked) {
      var none = form.querySelector('input[name="oven"][value="none"]');
      var single = form.querySelector('input[name="oven"][value="single"]');
      if (none && none.checked && single) single.checked = true;
    }
    Array.prototype.forEach.call(form.querySelectorAll('[data-steam-for]'), function (panel) {
      var box = form.querySelector('input[name="area"][value="' + panel.getAttribute('data-steam-for') + '"]');
      panel.hidden = !(box && box.checked);
    });
  }

  function step(button) {
    var input = button.parentNode && button.parentNode.querySelector('input[type="number"]');
    if (!input) return;
    var n = (parseInt(input.value, 10) || 0) + (parseInt(button.getAttribute('data-step'), 10) || 0);
    input.value = String(Math.min(Math.max(n, 0), 12));
  }

  function copyText(doc, value) {
    if (root().navigator && root().navigator.clipboard && root().isSecureContext) {
      return root().navigator.clipboard.writeText(value);
    }
    return new Promise(function (resolve, reject) {
      var area = doc.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      doc.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = doc.execCommand('copy'); } catch (e) { ok = false; }
      doc.body.removeChild(area);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }

  function root() { return typeof window !== 'undefined' ? window : {}; }

  function mount(doc) {
    var form = doc.getElementById('drs-form');
    var node = doc.getElementById('drs-catalogue');
    if (!form || !node || form.getAttribute('data-bound') === '1') return;
    var cat;
    try { cat = JSON.parse(node.textContent || ''); } catch (e) { return; }
    form.setAttribute('data-bound', '1');
    function update(changed) { normalise(form, changed); paint(doc, estimate(readState(form), cat)); }
    form.addEventListener('change', function (e) { update(e.target); });
    form.addEventListener('input', function (e) { if (e.target.type === 'number') update(e.target); });
    form.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-step]') : null;
      if (b && form.contains(b)) { step(b); update(b); }
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); update(); });

    var copy = doc.getElementById('drs-copy');
    if (copy) {
      var label = copy.textContent;
      var timer = null;
      copy.addEventListener('click', function () {
        copyText(doc, copy.getAttribute('data-text') || '').then(function () {
          copy.textContent = 'Copied for housemates';
        }, function () {
          copy.textContent = 'Copy did not work, use WhatsApp';
        }).then(function () {
          clearTimeout(timer);
          timer = setTimeout(function () { copy.textContent = label; }, 2200);
        });
      });
    }
    update();
    liftChat(doc);
  }

  /* Phones (bot task 207, Dana): the floating Chat button must never sit on the
     price bar, the scanner options or the result buttons (WhatsApp share, copy).
     While the button's resting spot is over the scanner (form and result), it
     fades out of the way; the call button in the header stays. Above the
     scanner, while it would meet the price bar, it moves up just past the bar's
     top edge. An open chat menu is never hidden. */
  function liftChat(doc) {
    var win = doc.defaultView;
    var bar = doc.querySelector('.drs-summary');
    var chat = doc.getElementById('snc');
    var fab = doc.getElementById('snc-fab');
    var zones = [doc.getElementById('drs-form'), doc.getElementById('drs-results')].filter(Boolean);
    if (!win || !bar || !chat || !win.matchMedia) return;
    var phone = win.matchMedia('(max-width: 959px)');
    var lift = 0;
    var aside = false;
    var queued = false;
    function meets(a, top, bottom, gap) {
      return a.top < bottom + gap && a.bottom > top - gap && a.right > 0 && a.width > 0;
    }
    function measure() {
      queued = false;
      var next = 0;
      var hide = false;
      if (phone.matches) {
        var c = chat.getBoundingClientRect();
        var restTop = c.top + lift;
        var restBottom = c.bottom + lift;
        var open = fab && fab.getAttribute('aria-expanded') === 'true';
        hide = !open && zones.some(function (z) { return meets(z.getBoundingClientRect(), restTop, restBottom, 8); });
        if (!hide && bar.offsetParent) {
          var b = bar.getBoundingClientRect();
          if (b.top < restBottom + 12 && b.bottom > restTop - 12 && b.right > c.left) {
            next = Math.ceil(restBottom - b.top + 12);
          }
        }
      }
      if (next !== lift) {
        lift = next;
        chat.style.translate = lift ? '0 ' + (-lift) + 'px' : '';
      }
      if (hide !== aside) {
        aside = hide;
        chat.classList.toggle('snc--aside', hide);
        if (hide) chat.setAttribute('inert', ''); else chat.removeAttribute('inert');
      }
    }
    function queue() {
      if (queued) return;
      queued = true;
      win.requestAnimationFrame(measure);
    }
    win.addEventListener('scroll', queue, { passive: true });
    win.addEventListener('resize', queue);
    win.addEventListener('load', queue);
    doc.addEventListener('click', queue);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(queue);
    if (win.ResizeObserver) {
      var ro = new win.ResizeObserver(queue);
      ro.observe(doc.body);
      ro.observe(bar);
    }
    if (phone.addEventListener) phone.addEventListener('change', queue);
    measure();
  }

  return { estimate: estimate, mount: mount, money: money };
});
