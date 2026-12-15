/*
 * Holdout demand counter: anonymous, cookieless event counts.
 *
 * Each event adds 1 to a public counter at abacus.jasoncameron.dev (free, no account).
 * Nothing else is sent: no cookies, no IDs, no customer data, no page content.
 * Counting is off when COUNTER_NAMESPACE is '', on any host other than SITE_HOST (so local
 * previews don't count), and for visitors who send Do Not Track or Global Privacy Control.
 *
 * Events:
 *   landing-view, demo-view             page loads
 *   cta-estimate, cta-demo,             clicks on links marked data-count="<event>"
 *   demo-cta-estimate
 *   demo-own-csv, demo-export-plan,     actions inside the demo, which dispatches a
 *   demo-new-synthetic                  `drf:event` window event (see agency-reactivation build.mjs)
 * Read the counts with: node scripts/counts.mjs
 */
(function () {
  'use strict';
  var COUNTER_NAMESPACE = 'holdouthq-site';
  var SITE_HOST = 'holdouthq.github.io';
  var BASE = 'https://abacus.jasoncameron.dev/hit/';

  var off = !COUNTER_NAMESPACE || location.hostname !== SITE_HOST ||
    navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  var sent = {};

  function count(event, oncePerPage) {
    if (off || !/^[a-z0-9-]{3,40}$/.test(event)) return;
    if (oncePerPage && sent[event]) return;
    sent[event] = true;
    try {
      fetch(BASE + COUNTER_NAMESPACE + '/' + event, { mode: 'cors', keepalive: true, credentials: 'omit' })
        .catch(function () {});
    } catch (e) { /* counting must never break the page */ }
  }

  window.holdoutCount = count;
  var isDemo = /\/demo\/?/.test(location.pathname);
  count(isDemo ? 'demo-view' : 'landing-view', true);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-count]');
    if (a) count(a.getAttribute('data-count'));
  });
  window.addEventListener('drf:event', function (e) {
    var name = e.detail && e.detail.name;
    if (name) count('demo-' + name, name !== 'export-plan' && name !== 'new-synthetic');
  });
})();
