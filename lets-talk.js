/* « Let's talk » — un pendule portant l'icône Azora se balance ;
   son fil sert de ligne de passage entre deux textes. */
(function () {
  var stage = document.querySelector('[data-lt]');
  if (!stage) return;
  var a = stage.querySelector('.lt__words--a');
  var b = stage.querySelector('.lt__words--b');
  var rod = stage.querySelector('.lt__rod');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var AMP = 30 * Math.PI / 180, PERIOD = 3400, visible = true, t0 = performance.now();

  function draw(theta) {
    var W = stage.clientWidth, H = stage.clientHeight;
    var px = W / 2, py = -H * 0.42, L = H * 1.02;
    var tan = Math.tan(theta);
    var xTop = px + (0 - py) * tan, xBot = px + (H - py) * tan;
    /* texte A à gauche du fil, texte B à droite */
    a.style.clipPath = 'polygon(0 0,' + xTop.toFixed(1) + 'px 0,' + xBot.toFixed(1) + 'px 100%,0 100%)';
    b.style.clipPath = 'polygon(' + xTop.toFixed(1) + 'px 0,100% 0,100% 100%,' + xBot.toFixed(1) + 'px 100%)';
    rod.style.left = px + 'px';
    rod.style.top = py + 'px';
    rod.style.height = L + 'px';
    rod.style.transform = 'rotate(' + (-theta * 180 / Math.PI).toFixed(2) + 'deg)';
  }

  function frame(now) {
    if (visible) draw(AMP * Math.sin((now - t0) / PERIOD * Math.PI * 2 + Math.PI / 2));
    requestAnimationFrame(frame);
  }

  if (reduce) { draw(AMP); window.addEventListener('resize', function () { draw(AMP); }); return; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0 }).observe(stage);
  }
  requestAnimationFrame(frame);
})();
