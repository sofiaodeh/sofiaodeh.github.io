/* Jaleo wall on the Palmas page. Hidden until a Worker address is set in wall-config.js. */
(function () {
  var URL_ = window.JALEO_WALL_URL, sec = document.getElementById('wall');
  if (!URL_ || !sec) return;
  sec.hidden = false;
  var grid = document.getElementById('wallGrid'), total = document.getElementById('wallTotal');
  function ago(t) {
    var s = Math.max(1, Math.round((Date.now() - t) / 1000));
    if (s < 60) return 'just now';
    var m = Math.round(s / 60); if (m < 60) return m + ' min ago';
    var h = Math.round(m / 60); if (h < 48) return h + ' h ago';
    return Math.round(h / 24) + ' days ago';
  }
  function render(d) {
    total.textContent = d.total === 1 ? '1 streak so far.' : d.total + ' streaks so far.';
    grid.textContent = '';
    if (!d.cards.length) {
      var p = document.createElement('p'); p.className = 'small';
      p.textContent = 'The wall is waiting for its first olé.'; grid.appendChild(p); return;
    }
    d.cards.slice(0, 36).forEach(function (c, i) {
      var li = document.createElement('li');
      var card = document.createElement('span'); card.className = 'jcard';
      card.style.setProperty('--tilt', ((i * 37) % 9 - 4) + 'deg');
      card.textContent = c.shout;
      var meta = document.createElement('span'); meta.className = 'jmeta';
      meta.textContent = c.palo + ' · ' + c.bpm + ' bpm · racha ' + c.streak + ' · ' + ago(c.t);
      li.appendChild(card); li.appendChild(meta); grid.appendChild(li);
    });
  }
  function load() {
    fetch(URL_.replace(/\/$/, '') + '/wall').then(function (r) { return r.json(); })
      .then(render).catch(function () { sec.hidden = true; });
  }
  load();
  setInterval(load, 30000);
})();
