/* Factuurling — progressive enhancement for the mobile menu. No network requests.
   Loaded in <head> so html.js is set before first paint; without JavaScript the
   mark-up stays fully usable (menu links and the invoice preview are visible). */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  function init() {
    var btn = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-menu');
    if (!btn || !nav) return;

    function close(returnFocus) {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Menu';
      if (returnFocus) btn.focus();
    }

    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Menu sluiten' : 'Menu';
      if (open) {
        var first = nav.querySelector('a');
        if (first) first.focus();
      }
    });

    nav.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close(true);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) close(false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
