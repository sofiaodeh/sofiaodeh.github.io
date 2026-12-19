/* Redline mode: reader picks at the start (index only), one-tap switch on every page.
   Without JavaScript the site shows the clean drawing (redlines hidden). */
(function () {
  var KEY = 'so-redlines';
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}

  function apply(mode) {
    root.setAttribute('data-redlines', mode);
    var buttons = document.querySelectorAll('[data-redline-switch]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', mode === 'on' ? 'true' : 'false');
      var label = buttons[i].querySelector('.switch-label');
      if (label) label.textContent = mode === 'on' ? 'Redlines on' : 'Redlines off';
    }
  }
  function save(mode) { try { localStorage.setItem(KEY, mode); } catch (e) {} }

  if (stored === 'on' || stored === 'off') {
    apply(stored);
  } else {
    apply('off');
    if (root.hasAttribute('data-gate')) root.classList.add('needs-mode');
  }

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-redlines') || 'off');

    var choices = document.querySelectorAll('[data-choose]');
    for (var i = 0; i < choices.length; i++) {
      choices[i].addEventListener('click', function () {
        var mode = this.getAttribute('data-choose');
        apply(mode); save(mode);
        root.classList.remove('needs-mode');
        var h = document.querySelector('main h1');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
      });
    }

    var switches = document.querySelectorAll('[data-redline-switch]');
    for (var j = 0; j < switches.length; j++) {
      switches[j].addEventListener('click', function () {
        var mode = root.getAttribute('data-redlines') === 'on' ? 'off' : 'on';
        apply(mode); save(mode);
      });
    }

    if (root.classList.contains('needs-mode') && choices[0]) choices[0].focus();
  });
})();
