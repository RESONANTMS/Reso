/* Resonant Finance Operations: navigation, time-zone strip, enquiry form */
(function () {
  'use strict';
  /* Web app address of the Resonant Lead Tracker sheet (see site-src/lead-sheet.gs). Empty = email only. */
  var SHEET_URL = 'https://script.google.com/macros/s/AKfycbyK1kaXv_GuoiAQdQOWSLEeJnyaJGiZZjLSxrL0J6T1luPBUmB8ce5RfVjvVwHUZEuFqQ/exec';
  var burger = document.getElementById('burger'), mob = document.getElementById('mob');
  function setMenu(open) {
    mob.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger && mob) {
    burger.addEventListener('click', function () { setMenu(!mob.classList.contains('open')); });
    mob.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mob.classList.contains('open')) { setMenu(false); burger.focus(); }
    });
    matchMedia('(min-width:1101px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  /* The strip runs 06:00 to 06:00 Gurugram time. Offsets come from the browser, so daylight saving is handled. */
  var strip = document.querySelector('.clock');
  function minutesIn(zone, d) {
    var p = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d);
    var get = function (t) { return +p.find(function (x) { return x.type === t; }).value; };
    return get('hour') * 60 + get('minute');
  }
  function mod(n) { return ((n % 1440) + 1440) % 1440; }
  function draw() {
    var d = new Date(), ist = minutesIn('Asia/Kolkata', d);
    strip.querySelectorAll('.tz').forEach(function (row) {
      var m = minutesIn(row.dataset.tz, d);
      var start = mod(9 * 60 + (ist - m) - 360);
      row.querySelector('.bar').style.left = start / 14.4 + '%';
      row.querySelector('.now').style.left = mod(ist - 360) / 14.4 + '%';
      row.querySelector('.now').hidden = false;
      row.querySelector('time').textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0') + ' now';
    });
  }
  if (strip) { draw(); setInterval(draw, 30000); }

  /* Lead source: kept for this browser tab only, and sent only if the visitor submits the form. */
  var visit = {};
  try {
    visit = JSON.parse(sessionStorage.getItem('visit') || 'null') || {};
    if (!visit.landing) {
      var q = new URLSearchParams(location.search), from = document.referrer ? new URL(document.referrer).hostname : '';
      visit = {
        landing: location.pathname,
        source: q.get('utm_source') || (from && from !== location.hostname ? from : 'Direct or unknown'),
        campaign: [q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean).join(' / ') || '-'
      };
    }
    if (!/^\/contact/.test(location.pathname)) visit.last = location.pathname;
    sessionStorage.setItem('visit', JSON.stringify(visit));
  } catch (e) { /* storage blocked: the form still works */ }

  var form = document.getElementById('enquiry');
  if (form) form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type=submit]'), msg = document.getElementById('form-msg'), f = new FormData(form);
    if (f.get('botcheck')) return;
    btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = '';
    var now = new Date(), lead = 'LEAD-' + new Date(now.getTime() + 330 * 60000).toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
    var data = {
      access_key: '1c1a2ace-1031-47d6-98ed-38a0fe9991ad',
      subject: lead + ' | New enquiry: ' + f.get('Company') + ' (' + f.get('Country') + ')',
      from_name: 'Resonant Finance Operations Website',
      replyto: f.get('Email')
    };
    f.forEach(function (v, k) { if (k !== 'botcheck') data[k] = f.getAll(k).join(', ') || '-'; });
    data['Lead reference'] = lead;
    data.Submitted = now.toLocaleString('en-GB', { timeZone: 'Asia/Kolkata' }) + ' India time';
    data['Came from'] = visit.source || 'Direct or unknown';
    data.Campaign = visit.campaign || '-';
    data['First page'] = visit.landing || '-';
    data['Page before form'] = visit.last || '-';
    /* Each lead goes to email and to the lead sheet. One failing does not lose the enquiry. */
    async function toEmail() {
      var r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      var j = await r.json();
      if (!j.success) throw new Error(j.message);
    }
    async function toSheet() {
      if (!SHEET_URL) throw new Error('Lead sheet not connected');
      var copy = Object.assign({}, data); delete copy.access_key;
      /* text/plain avoids a CORS preflight, which Apps Script cannot answer */
      var r = await fetch(SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(copy), signal: AbortSignal.timeout(20000) });
      var j = await r.json();
      if (!j.ok) throw new Error(j.error);
    }
    try {
      await Promise.any([toEmail(), toSheet()]);
      form.hidden = true;
      var ok = document.getElementById('form-ok'); ok.hidden = false; ok.focus();
    } catch (err) {
      btn.disabled = false; btn.textContent = 'Send enquiry';
      msg.textContent = 'Your enquiry was not sent. Please try again, or email hello@resonantmediasolutions.com.';
    }
  });
})();
