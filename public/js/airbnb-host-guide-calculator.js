/* Airbnb host guide: "What is poor cleaning costing you?" calculator.
   Silvia's approved model (2 Dec 2026). estimate() and chartSvg() run on the
   server for the first paint (works without JS) and in the browser on input.
   No libraries, no trackers, no storage. The level drops are illustrative
   estimates chosen by Silvia, not research. Do not add a cleaning price here. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root && root.document) {
    root.document.addEventListener('DOMContentLoaded', function () {
      api.mount(root.document);
    });
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  // Bookings lower by month 12, per level.
  var DROPS = { low: 0.10, medium: 0.20, high: 0.40 };
  var LIMITS = {
    nightly: [0, 5000],
    turnovers: [0, 100],
    stay: [1, 31],
    badReviews: [0, 100],
    refund: [0, 5000]
  };

  function num(value, key) {
    var n = parseFloat(String(value === undefined || value === null ? '' : value).replace(/[£,\s]/g, ''));
    var lim = LIMITS[key];
    if (!isFinite(n)) n = lim[0];
    return Math.min(lim[1], Math.max(lim[0], n));
  }

  function group(t) { return t.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function money(n) { return '£' + group(String(Math.round(Math.abs(Number(n) || 0)))); }
  function pct(n) { return String(Math.round(n * 1000) / 10) + '%'; }

  // Bad review rate: under 15% low, 15% to under 35% medium, 35% or more high.
  function suggest(rate) {
    if (rate < 0.15) return 'low';
    if (rate < 0.35) return 'medium';
    return 'high';
  }

  function estimate(input) {
    var s = input || {};
    var nightly = num(s.nightly, 'nightly');
    var turnovers = num(s.turnovers, 'turnovers');
    var stay = num(s.stay, 'stay');
    var badReviews = num(s.badReviews, 'badReviews');
    var refund = num(s.refund, 'refund');
    var rate = turnovers > 0 ? Math.min(1, badReviews / turnovers) : (badReviews > 0 ? 1 : 0);
    var suggested = suggest(rate);
    var level = DROPS[s.level] !== undefined ? s.level : suggested;
    var drop = DROPS[level];

    var now = turnovers * stay * nightly;
    var months = [];
    var lost = 0;
    for (var n = 1; n <= 12; n++) {
      var income = now * (1 - drop * n / 12);
      months.push(income);
      lost += now - income;
    }
    var refunds = badReviews * refund * 12;
    var total = lost + refunds;

    return {
      level: level,
      suggested: suggested,
      now: now,
      rate: rate,
      months: months,
      month12: months[11],
      lost: lost,
      refunds: refunds,
      total: total,
      nowLabel: money(now),
      rateLabel: pct(rate),
      month12Label: money(months[11]),
      lostLabel: money(lost),
      refundsLabel: money(refunds),
      totalLabel: money(total),
      worked: money(now) + ' a month now (' + group(String(turnovers)) + ' turnovers × ' + stay + ' nights × ' + money(nightly) + '). ' +
        'Bookings fall gradually to ' + Math.round(drop * 100) + '% lower by month 12, so month 12 is ' + money(months[11]) + ' and the gap over the year is ' + money(lost) + '. ' +
        'Refunds: ' + group(String(badReviews)) + ' a month × ' + money(refund) + ' × 12 = ' + money(refunds) + '.'
    };
  }

  // Inline SVG: 12 monthly income bars, the lost part above each bar in a
  // lighter tint, and a dashed line at income now. Zero baseline, one axis.
  function chartSvg(r) {
    var W = 360, H = 210, L = 8, R = 8, T = 26, B = 22;
    var plotW = W - L - R, plotH = H - T - B;
    var max = r.now > 0 ? r.now : 1;
    var slot = plotW / 12, gap = 4, bw = slot - gap;
    var base = T + plotH;
    var nowY = T;
    var out = '<svg class="ahg-chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-labelledby="ahg-chart-title ahg-chart-desc" preserveAspectRatio="xMidYMid meet">';
    out += '<title id="ahg-chart-title">Monthly booking income over the next 12 months</title>';
    out += '<desc id="ahg-chart-desc">Income now is ' + r.nowLabel + ' a month. It falls gradually to ' + r.month12Label + ' in month 12. The table below lists every month.</desc>';
    out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + base + '" y2="' + base + '" class="ahg-chart-axis"/>';
    for (var i = 0; i < 12; i++) {
      var v = r.months[i];
      var h = Math.max(0, plotH * v / max);
      var x = L + i * slot + gap / 2;
      var y = base - h;
      var label = 'Month ' + (i + 1) + ': ' + money(v) + ', ' + money(r.now - v) + ' below now';
      out += '<g class="ahg-chart-bar"><title>' + label + '</title>';
      if (y - nowY > 1) out += '<rect class="ahg-chart-lost" x="' + x.toFixed(1) + '" y="' + nowY + '" width="' + bw.toFixed(1) + '" height="' + (y - nowY - 2).toFixed(1) + '" rx="3"/>';
      if (h > 0) out += '<path class="ahg-chart-income" d="M' + x.toFixed(1) + ',' + base + 'V' + (y + 4).toFixed(1) + 'q0,-4 4,-4h' + (bw - 8).toFixed(1) + 'q4,0 4,4V' + base + 'Z"/>';
      out += '<text class="ahg-chart-month" x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle">' + (i + 1) + '</text></g>';
    }
    out += '<line class="ahg-chart-now" x1="' + L + '" x2="' + (W - R) + '" y1="' + nowY + '" y2="' + nowY + '"/>';
    out += '<text class="ahg-chart-note" x="' + L + '" y="' + (nowY - 8) + '">Income now ' + r.nowLabel + '</text>';
    out += '<text class="ahg-chart-note" x="' + (W - R) + '" y="' + (nowY - 8) + '" text-anchor="end">Month 12 ' + r.month12Label + '</text>';
    out += '</svg>';
    return out;
  }

  function tableRows(r) {
    var out = '';
    for (var i = 0; i < 12; i++) out += '<tr><th scope="row">Month ' + (i + 1) + '</th><td>' + money(r.months[i]) + '</td></tr>';
    return out;
  }

  function text(doc, id, value) {
    var node = doc.getElementById(id);
    if (node) node.textContent = value;
  }

  function mount(doc) {
    var form = doc.getElementById('ahg-calc-form');
    if (!form || form.getAttribute('data-bound') === '1') return;
    form.setAttribute('data-bound', '1');
    var manual = false;
    var radios = form.querySelectorAll('input[name="level"]');

    function checkedLevel() {
      for (var i = 0; i < radios.length; i++) if (radios[i].checked) return radios[i].value;
      return '';
    }

    function update(event) {
      if (event && event.target && event.target.name === 'level') manual = true;
      var state = {
        nightly: form.elements.nightly.value,
        turnovers: form.elements.turnovers.value,
        stay: form.elements.stay.value,
        badReviews: form.elements.badReviews.value,
        refund: form.elements.refund.value,
        level: manual ? checkedLevel() : ''
      };
      var r = estimate(state);
      if (!manual) {
        for (var i = 0; i < radios.length; i++) radios[i].checked = radios[i].value === r.suggested;
      }
      for (var j = 0; j < radios.length; j++) {
        var tag = doc.getElementById('ahg-suggest-' + radios[j].value);
        if (tag) tag.hidden = radios[j].value !== r.suggested;
      }
      text(doc, 'ahg-total', r.totalLabel);
      text(doc, 'ahg-summary-total', r.totalLabel);
      text(doc, 'ahg-now', r.nowLabel);
      text(doc, 'ahg-rate', r.rateLabel);
      text(doc, 'ahg-month12', r.month12Label);
      text(doc, 'ahg-lost', r.lostLabel);
      text(doc, 'ahg-refunds', r.refundsLabel);
      text(doc, 'ahg-worked', r.worked);
      var chart = doc.getElementById('ahg-chart');
      if (chart) chart.innerHTML = chartSvg(r);
      var rows = doc.getElementById('ahg-chart-rows');
      if (rows) rows.innerHTML = tableRows(r);
    }

    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', function (event) { event.preventDefault(); update(); });
    update();
  }

  return { estimate: estimate, chartSvg: chartSvg, tableRows: tableRows, suggest: suggest, DROPS: DROPS, mount: mount };
});
