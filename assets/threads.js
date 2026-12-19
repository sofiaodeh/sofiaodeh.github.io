/* A soft field of threads behind the Palmas page.
   Scrolling sets it vibrating; a tap or click sends a ripple, like a palma.
   With reduced motion it is drawn once, still. */
(function () {
  var cv = document.createElement('canvas');
  cv.className = 'threads';
  cv.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(cv, document.body.firstChild);
  var ctx = cv.getContext('2d');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W, H, DPR, gap = 10, step = 14;
  var energy = 0.15, lastY = window.scrollY, ripples = [], running = false;

  function size() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    draw(performance.now());
  }

  function draw(now) {
    var t = now / 1000;
    ctx.clearRect(0, 0, W, H);
    var scrollPhase = window.scrollY * 0.004;
    for (var y = gap * 0.5, i = 0; y < H + gap; y += gap, i++) {
      var heat = 0;
      ctx.beginPath();
      for (var x = -step; x <= W + step; x += step) {
        var d = 0;
        d += Math.sin(x * 0.012 + t * 0.9 + i * 0.35 + scrollPhase) * (0.6 + energy * 5);
        d += Math.sin(x * 0.031 - t * 1.4 + i * 0.12) * energy * 2.2;
        for (var k = 0; k < ripples.length; k++) {
          var r = ripples[k], age = (now - r.t0) / 1000, dx = x - r.x, dy = y - r.y;
          var dist = Math.sqrt(dx * dx + dy * dy), front = age * 420;
          var band = Math.exp(-Math.pow((dist - front) / 46, 2));
          var amp = 9 * band * Math.exp(-age * 1.6);
          d += Math.sin(dist * 0.09 - age * 14) * amp;
          heat = Math.max(heat, band * Math.exp(-age * 1.6));
        }
        if (x === -step) ctx.moveTo(x, y + d); else ctx.lineTo(x, y + d);
      }
      ctx.strokeStyle = heat > 0.08
        ? 'rgba(184, 52, 30,' + (0.10 + 0.35 * heat).toFixed(3) + ')'
        : 'rgba(29, 32, 36, 0.075)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function loop(now) {
    energy *= 0.965;
    ripples = ripples.filter(function (r) { return now - r.t0 < 2600; });
    draw(now);
    if (energy > 0.16 || ripples.length) requestAnimationFrame(loop);
    else { energy = 0.15; running = false; idle(); }
  }
  function wake() { if (reduce || running) return; running = true; requestAnimationFrame(loop); }

  // slow breathing when nothing happens, at a low frame rate
  var idleTimer = null;
  function idle() {
    if (reduce) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function tick() {
      if (running) return;
      draw(performance.now());
      idleTimer = setTimeout(tick, 66);
    }, 66);
  }

  window.addEventListener('scroll', function () {
    var y = window.scrollY, v = Math.abs(y - lastY); lastY = y;
    energy = Math.min(1.6, energy + v * 0.004);
    wake();
  }, { passive: true });

  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest('a, button, video, input, select, label')) return;
    ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now() });
    if (ripples.length > 6) ripples.shift();
    wake();
  });

  window.addEventListener('resize', size);
  size();
  idle();
})();
