/* Sharmila Makeup Artist — site behaviour.
   Mobile menu, scroll progress, portfolio filters, lightbox, enquiry form. */
(function () {
  'use strict';

  var cfg = window.SITE_CONFIG || {};
  var waRaw = (cfg.WHATSAPP_NUMBER || '').trim();
  var waDigits = waRaw.replace(/[^0-9]/g, '');
  var waLink = waDigits ? 'https://wa.me/' + waDigits : '#';
  var telLink = waDigits ? 'tel:+' + waDigits : '#';

  /* --- config applied to links and displayed numbers --- */
  function applyConfig() {
    each('[data-wa-link]', function (el) { el.setAttribute('href', waLink); });
    each('[data-tel-link]', function (el) { el.setAttribute('href', telLink); });
    each('[data-wa-display]', function (el) { el.textContent = waDigits ? waRaw : '[ADD WHATSAPP NUMBER]'; });
    if (cfg.INSTAGRAM_URL) each('[data-instagram]', function (el) { el.setAttribute('href', cfg.INSTAGRAM_URL); });
  }

  function each(sel, fn) {
    var nodes = document.querySelectorAll(sel);
    for (var i = 0; i < nodes.length; i++) fn(nodes[i]);
  }

  /* --- mobile drawer --- */
  function initMenu() {
    var drawer = document.querySelector('[data-drawer]');
    var openBtn = document.querySelector('[data-menu-open]');
    if (!drawer || !openBtn) return;
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      drawer.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      var first = drawer.querySelector('[data-menu-close]');
      if (first) first.focus();
      document.addEventListener('keydown', onKey);
    }
    function close() {
      drawer.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      document.removeEventListener('keydown', onKey);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    openBtn.addEventListener('click', open);
    each('[data-menu-close]', function (el) { el.addEventListener('click', close); });
    drawer.addEventListener('click', function (e) { if (e.target === drawer) close(); });
  }

  /* --- reading / scroll progress --- */
  function initProgress() {
    var fill = document.querySelector('[data-progress-fill]');
    if (!fill) return;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      fill.style.width = pct + '%';
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* --- portfolio filters --- */
  function initFilters() {
    var buttons = document.querySelectorAll('[data-filter]');
    if (!buttons.length) return;
    var items = document.querySelectorAll('[data-cat]');
    var label = document.querySelector('[data-active-filter]');

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var cat = this.getAttribute('data-filter');
        for (var j = 0; j < buttons.length; j++) {
          buttons[j].setAttribute('aria-pressed', buttons[j] === this ? 'true' : 'false');
        }
        for (var k = 0; k < items.length; k++) {
          var show = cat === 'All' || items[k].getAttribute('data-cat') === cat;
          items[k].style.display = show ? '' : 'none';
        }
        if (label) label.textContent = cat;
      });
    }
  }

  /* --- lightbox (click, Esc, arrow keys) --- */
  function initLightbox() {
    var box = document.querySelector('[data-lightbox]');
    if (!box) return;
    var img = box.querySelector('img');
    var triggers = document.querySelectorAll('[data-lightbox-open]');
    var index = -1;
    var lastFocus = null;

    function visible() {
      var out = [];
      for (var i = 0; i < triggers.length; i++) {
        if (triggers[i].offsetParent !== null) out.push(triggers[i]);
      }
      return out;
    }
    function show(trigger) {
      var full = trigger.getAttribute('data-full') || trigger.querySelector('img').getAttribute('src');
      var alt = trigger.querySelector('img').getAttribute('alt') || '';
      img.setAttribute('src', full);
      img.setAttribute('alt', alt);
      box.hidden = false;
      var closeBtn = box.querySelector('[data-lightbox-close]');
      if (closeBtn) closeBtn.focus();
    }
    function open(trigger) {
      lastFocus = document.activeElement;
      var list = visible();
      index = list.indexOf(trigger);
      show(trigger);
      document.addEventListener('keydown', onKey);
    }
    function close() {
      box.hidden = true;
      document.removeEventListener('keydown', onKey);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function step(dir) {
      var list = visible();
      if (!list.length) return;
      index = (index + dir + list.length) % list.length;
      show(list[index]);
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    }

    for (var i = 0; i < triggers.length; i++) {
      (function (t) {
        t.addEventListener('click', function () { open(t); });
      })(triggers[i]);
    }
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target === img || e.target.hasAttribute('data-lightbox-close')) close();
    });
  }

  /* --- enquiry form --- */
  function initForm() {
    var form = document.querySelector('[data-enquiry-form]');
    if (!form) return;
    var status = form.querySelector('[data-form-status]');

    function say(msg) {
      if (!status) return;
      status.textContent = msg;
      status.hidden = false;
    }

    form.addEventListener('submit', function (e) {
      var data = new FormData(form);

      if (cfg.FORM_ENDPOINT) {
        e.preventDefault();
        say('Sending your enquiry…');
        fetch(cfg.FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (res) {
            if (res.ok) { form.reset(); say('Thank you — your enquiry has been sent. Sharmila will reply within a day.'); }
            else { say('Something went wrong sending the form. Please message Sharmila on WhatsApp instead.'); }
          })
          .catch(function () { say('Something went wrong sending the form. Please message Sharmila on WhatsApp instead.'); });
        return;
      }

      e.preventDefault();
      var lines = [
        'New enquiry from the website:',
        'Name: ' + (data.get('name') || ''),
        'Phone: ' + (data.get('phone') || ''),
        'Event type: ' + (data.get('eventType') || ''),
        'Event date: ' + (data.get('date') || ''),
        'Venue: ' + (data.get('venue') || ''),
        'Message: ' + (data.get('message') || '')
      ];
      if (waDigits) {
        say('Thank you — opening WhatsApp with your enquiry. If it didn’t open automatically, message Sharmila directly on WhatsApp.');
        window.open(waLink + '?text=' + encodeURIComponent(lines.join('\n')), '_blank');
      } else {
        say('Thank you — your enquiry has been noted. Add a WhatsApp number or a form endpoint in js/config.js to receive enquiries.');
      }
    });
  }

  function init() {
    applyConfig();
    initMenu();
    initProgress();
    initFilters();
    initLightbox();
    initForm();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
