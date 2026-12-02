/* Airbnb bad review cost calculator.
   Pure maths in estimate(). The server calls it for the first paint, and this
   script calls it again on each input. No libraries, no trackers, no storage.
   Every number comes from the host's own inputs. Do not add a cleaning price,
   a statistic or an industry figure to this file. */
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

  var LIMITS = {
    nightly: [0, 5000],
    nights: [0, 31],
    stay: [1, 31],
    complaintPct: [0, 100],
    lostPct: [0, 100],
    refund: [0, 5000]
  };

  function num(value, key, fallback) {
    var n = parseFloat(String(value === undefined || value === null ? '' : value).replace(/[£,\s%]/g, ''));
    if (!isFinite(n)) n = fallback;
    var lim = LIMITS[key];
    if (n < lim[0]) n = lim[0];
    if (n > lim[1]) n = lim[1];
    return n;
  }

  function group(intText) {
    return intText.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function money(n) {
    var whole = Math.round(Number(n) || 0);
    return '£' + group(String(Math.abs(whole)));
  }

  function count(n) {
    var r = Math.round(n * 10) / 10;
    return r % 1 === 0 ? group(String(r)) : String(r);
  }

  function plural(n, one, many) {
    return (Math.round(n * 10) / 10 === 1 ? one : many);
  }

  function estimate(input, defaults) {
    var d = defaults || {};
    var s = input || {};
    var nightly = num(s.nightly, 'nightly', d.nightly || 0);
    var nights = num(s.nights, 'nights', d.nights || 0);
    var stay = num(s.stay, 'stay', d.stay || 1);
    var complaintPct = num(s.complaintPct, 'complaintPct', d.complaintPct || 0);
    var lostPct = num(s.lostPct, 'lostPct', d.lostPct || 0);
    var refund = num(s.refund, 'refund', d.refund || 0);

    var nightsYear = nights * 12;
    var income = nightly * nightsYear;
    var turnovers = nightsYear / stay;
    var complaints = turnovers * complaintPct / 100;
    var lostBookings = income * lostPct / 100;
    var refunds = complaints * refund;
    var total = lostBookings + refunds;

    return {
      state: { nightly: nightly, nights: nights, stay: stay, complaintPct: complaintPct, lostPct: lostPct, refund: refund },
      income: income,
      turnovers: turnovers,
      complaints: complaints,
      lostBookings: lostBookings,
      refunds: refunds,
      total: total,
      incomeLabel: money(income),
      turnoversLabel: count(turnovers),
      complaintsLabel: count(complaints),
      lostBookingsLabel: money(lostBookings),
      refundsLabel: money(refunds),
      totalLabel: money(total),
      worked: money(nightly) + ' a night × ' + count(nights) + ' nights a month × 12 = ' + money(income) + ' a year. ' +
        count(nightsYear) + ' nights ÷ ' + count(stay) + ' ' + plural(stay, 'night', 'nights') + ' a stay = about ' + count(turnovers) + ' turnovers. ' +
        count(complaintPct) + '% of those = about ' + count(complaints) + ' ' + plural(complaints, 'complaint', 'complaints') + ' × ' + money(refund) + ' = ' + money(refunds) + ' in refunds. ' +
        count(lostPct) + '% of ' + money(income) + ' = ' + money(lostBookings) + ' in lost bookings.'
    };
  }

  function text(doc, id, value) {
    var node = doc.getElementById(id);
    if (node) node.textContent = value;
  }

  function readState(form) {
    var out = {};
    ['nightly', 'nights', 'stay', 'complaintPct', 'lostPct', 'refund'].forEach(function (name) {
      var field = form.elements[name];
      out[name] = field ? field.value : '';
    });
    return out;
  }

  function paint(doc, r) {
    text(doc, 'abr-total', r.totalLabel);
    text(doc, 'abr-summary-total', r.totalLabel);
    text(doc, 'abr-income', r.incomeLabel);
    text(doc, 'abr-turnovers', r.turnoversLabel);
    text(doc, 'abr-lost', r.lostBookingsLabel);
    text(doc, 'abr-refunds', r.refundsLabel);
    text(doc, 'abr-worked', r.worked);
  }

  function mount(doc) {
    var form = doc.getElementById('abr-form');
    if (!form || form.getAttribute('data-bound') === '1') return;
    form.setAttribute('data-bound', '1');
    // An empty or invalid field counts as 0 (a stay counts as 1 night) while the host types.
    function update() {
      paint(doc, estimate(readState(form), {}));
    }
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      update();
    });
    update();
  }

  return { estimate: estimate, mount: mount };
});
