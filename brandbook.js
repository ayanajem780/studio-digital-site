/* Brand books — carrousels de pages (VTC, Amori…) : flèches, clavier, glisser, compteur */
(function () {
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  document.querySelectorAll('.bb').forEach(function (bb) {
    var track = bb.querySelector('.bb-track');
    var slides = track ? track.querySelectorAll('.bb-slide') : [];
    if (!slides.length) return;
    var prev = bb.querySelector('.bb-prev');
    var next = bb.querySelector('.bb-next');
    var count = bb.querySelector('.bb-count');
    var total = slides.length;
    function step() { return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : slides[0].offsetWidth; }
    function current() { return Math.round(track.scrollLeft / step()); }
    function go(i) {
      i = Math.max(0, Math.min(total - 1, i));
      track.scrollTo({ left: i * step(), behavior: 'smooth' });
    }
    function update() {
      var i = current();
      if (count) count.textContent = pad(i + 1) + ' / ' + pad(total);
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === total - 1;
    }
    if (prev) prev.addEventListener('click', function () { go(current() - 1); });
    if (next) next.addEventListener('click', function () { go(current() + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    });
    var t;
    track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
})();

/* Vidéos de démonstration : lecture seulement quand elles sont visibles */
(function () {
  var vids = document.querySelectorAll('video[data-autoplay-visible]');
  if (!vids.length) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window)) { vids.forEach(function (v) { v.preload = 'auto'; if (!reduce) v.play().catch(function () {}); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; if (!reduce) v.play().catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.25 });
  vids.forEach(function (v) { io.observe(v); });
})();

/* Bouton son sur les vidéos */
(function () {
  document.querySelectorAll('[data-sound-for]').forEach(function (btn) {
    var v = document.getElementById(btn.getAttribute('data-sound-for'));
    if (!v) return;
    btn.addEventListener('click', function () {
      v.muted = !v.muted;
      if (!v.muted) { v.currentTime = 0; v.play().catch(function () {}); }
      btn.setAttribute('aria-pressed', String(!v.muted));
      btn.setAttribute('aria-label', v.muted ? 'Activer le son' : 'Couper le son');
      btn.innerHTML = v.muted ? 'Son&nbsp;off' : 'Son&nbsp;on';
    });
  });
})();

/* Carte vidéo de la page Work : le grand bouton lance la lecture */
(function () {
  document.querySelectorAll('.work-video button').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.parentNode.querySelector('video');
      v.controls = true; b.remove(); v.focus();
      v.play().catch(function () {});
    });
  });
  document.querySelectorAll('.work-filter button').forEach(function (f) {
    f.addEventListener('click', function () {
      document.querySelectorAll('.work-video video').forEach(function (v) { v.pause(); });
    });
  });
})();
