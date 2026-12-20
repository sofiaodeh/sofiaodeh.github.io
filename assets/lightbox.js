/* Click (or Enter) any figure image to see it larger. Esc, the close button or a click outside closes it. */
(function () {
  var imgs = document.querySelectorAll('main figure img');
  if (!imgs.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Enlarged image');
  box.innerHTML = '<button type="button" class="lb-close" aria-label="Close">×</button><img alt=""><p class="lb-cap"></p><a class="lb-full" target="_blank" rel="noopener">Open full size ↗</a>';
  document.body.appendChild(box);
  var big = box.querySelector('img'), cap = box.querySelector('.lb-cap'), full = box.querySelector('.lb-full'), closeBtn = box.querySelector('.lb-close'), last = null;
  function open(img) {
    last = img;
    big.src = img.getAttribute('data-full') || img.currentSrc || img.src;
    big.alt = img.alt; full.href = big.src;
    var fc = img.closest('figure') && img.closest('figure').querySelector('figcaption');
    cap.textContent = fc ? fc.textContent : '';
    box.hidden = false; document.documentElement.style.overflow = 'hidden'; closeBtn.focus();
  }
  function close() { box.hidden = true; big.removeAttribute('src'); document.documentElement.style.overflow = ''; if (last) last.focus(); }
  imgs.forEach(function (img) {
    img.classList.add('zoomable'); img.tabIndex = 0; img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Open larger: ' + (img.alt || 'image'));
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); } });
  });
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) { if (!box.hidden && (e.key === 'Escape' || e.key === 'Tab')) { if (e.key === 'Escape') close(); else { e.preventDefault(); closeBtn.focus(); } } });
})();
