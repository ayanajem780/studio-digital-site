/* CRM — vortex 3D : les écrans des CRM tournent autour d'une lueur centrale.
   Glisser pour faire tourner, clic sur un écran : vue détaillée
   (image encadrée, texte, chiffres, précédent / suivant). */
(function () {
  var root = document.querySelector('[data-crm-vortex]');
  if (!root) return;

  var CRMS = {
    azora: {
      name: 'CRM Azora', color: '#4B5BFF', url: 'https://ayanajem780.github.io/crm-kreova/',
      stats: [['7', 'modules reliés entre eux'], ['Temps réel', "données partagées par toute l'équipe"]],
      tags: ['Agence', 'Ventes', 'Accès par e-mail autorisé']
    },
    moovup: {
      name: 'CRM Moov Up', color: '#EA6D2A', url: 'https://ayanajem780.github.io/moovup-site/crm/',
      stats: [['8', 'univers suivis'], ['1 clic', 'pour prévenir un espace sur WhatsApp']],
      tags: ['Complexe sportif', 'Équipe marketing', 'Tournages']
    }
  };

  var SCREENS = [
    ['azora', 'dashboard', 'Tableau de bord', "Toute l'activité en un coup d'œil",
      "Chiffre d'affaires du mois, pipeline actif, taux de conversion et agenda du jour : l'équipe sait où elle en est dès l'ouverture."],
    ['moovup', 'tournages', 'Tournages', 'Du plan à filmer au matériel',
      "Plans à cocher, matériel attribué à chacun, espaces à prévenir sur WhatsApp en un clic, et une alerte si deux tournages se chevauchent."],
    ['azora', 'deals', 'Pipeline des deals', "Du lead au contrat signé",
      "Les opportunités avancent d'étape en étape, avec montant en MAD, probabilité et service concerné."],
    ['moovup', 'taches', 'Tâches', 'Huit univers, une seule équipe',
      "Tâches individuelles ou collectives, classées par statut et par univers : Sports, Lady, Kids, Power Gym, Anaïs Clinic…"],
    ['azora', 'taches', 'Tâches', 'Rien ne passe entre les mailles',
      "Tâches en retard, du jour et à venir, avec sous-tâches à cocher, priorité et responsable."],
    ['moovup', 'tableau', 'Tableau de bord', "Le pouls de l'équipe marketing",
      "Santé de l'équipe, tâches terminées, tournages et messages, comparés à la période précédente."],
    ['azora', 'contacts', 'Contacts', 'Chaque prospect, sa température',
      "Fiches clients avec statut chaud, tiède ou froid, ville, source et dernière relance, filtrables en un clic."],
    ['moovup', 'mes-taches', 'Mes tâches', 'La journée de chacun',
      "Chaque membre retrouve ses tâches ouvertes, celles en retard et ses prochains tournages, sans le bruit du reste."],
    ['azora', 'planning', 'Emploi du temps', 'La semaine de chaque membre',
      "Créneaux par personne, points d'équipe et rendez-vous clients, visibles par toute l'équipe."],
    ['azora', 'rdv', 'RDV clients', 'Des rendez-vous qui se tiennent',
      "Rendez-vous à venir, effectués ou manqués, reliés au contact et au membre qui le mène."],
    ['azora', 'analytics', 'Analytics', 'Ce qui rapporte vraiment',
      "CA gagné par service et par mois, deals par service : de quoi décider où mettre l'énergie."]
  ].map(function (s) {
    return { crm: s[0], view: s[1], title: s[2], sub: s[3], desc: s[4],
      img: 'assets/images/crm/' + s[0] + '-' + s[1] + '.jpg' };
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var list = root.querySelector('.crm-cards');
  var front = root.querySelector('.crm-front');
  var detail = root.querySelector('.crm-detail');
  var N = SCREENS.length, STEP = Math.PI * 2 / N;

  /* ---- cartes ---- */
  var cards = SCREENS.map(function (s, i) {
    var c = CRMS[s.crm];
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'crm-card';
    b.setAttribute('role', 'listitem');
    b.style.setProperty('--c', c.color);
    b.setAttribute('aria-label', c.name + ' : ' + s.title + '. Ouvrir la vue détaillée');
    b.innerHTML = '<img src="' + s.img + '" alt="" width="1200" height="750" loading="lazy" decoding="async" draggable="false">' +
      '<span class="crm-card__chip"><i></i>' + c.name.replace('CRM ', '') + '</span>';
    b.addEventListener('click', function () { if (!moved) open(i); });
    list.appendChild(b);
    return b;
  });

  /* ---- rotation : auto + glisser avec inertie ---- */
  var rot = 0, vel = reduce ? 0 : -0.0016, auto = reduce ? 0 : -0.0016;
  var drag = null, moved = false, paused = false, visible = true, frontIdx = -1;

  function layout() {
    var w = root.clientWidth, h = root.clientHeight;
    var mobile = w < 700;
    var R = mobile ? w * 0.36 : Math.min(w * 0.3, 470);
    var Ry = mobile ? h * 0.3 : h * 0.34;
    var base = mobile ? 0.55 : 1;
    var best = -Infinity, bi = 0;
    for (var i = 0; i < N; i++) {
      var a = i * STEP + rot;
      var z = Math.cos(a);                 /* 1 = devant, -1 = derrière */
      /* anneau incliné vu de biais : devant en bas à gauche, derrière en haut à droite */
      var x = Math.sin(a) * R - z * R * 0.5;
      var y = Math.sin(a) * Ry * 0.62 + z * Ry * 0.7;
      var s = (0.42 + 0.58 * (z + 1) / 2) * base;
      var tilt = Math.sin(a) * -22;
      var card = cards[i];
      card.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) ' +
        'scale(' + s.toFixed(3) + ') rotateY(' + tilt.toFixed(1) + 'deg) rotateZ(' + (Math.sin(a) * 6).toFixed(1) + 'deg)';
      card.style.zIndex = String(Math.round((z + 1) * 50));
      card.style.opacity = (0.35 + 0.65 * (z + 1) / 2).toFixed(2);
      card.style.filter = z < -0.2 ? 'blur(' + ((-z - 0.2) * 2.5).toFixed(1) + 'px) saturate(.7)' : 'none';
      card.tabIndex = z > 0.2 ? 0 : -1;
      if (z > best) { best = z; bi = i; }
    }
    if (bi !== frontIdx) setFront(bi);
  }

  function setFront(i) {
    frontIdx = i;
    cards.forEach(function (c, j) { c.classList.toggle('is-front', j === i); });
    var s = SCREENS[i], c = CRMS[s.crm];
    front.classList.remove('is-in');
    void front.offsetWidth;
    front.style.setProperty('--c', c.color);
    front.querySelector('.crm-front__crm span').textContent = c.name;
    front.querySelector('.crm-front__title').textContent = s.title;
    front.classList.add('is-in');
  }

  function tick() {
    if (visible && !paused) {
      if (!drag) { vel += (auto - vel) * 0.03; rot += vel; }
      layout();
    }
    requestAnimationFrame(tick);
  }

  root.addEventListener('pointerdown', function (e) {
    if (detail.contains(e.target) || root.classList.contains('is-detail')) return;
    drag = { x: e.clientX, last: e.clientX, t: performance.now() };
    moved = false;
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.last;
    if (Math.abs(e.clientX - drag.x) > 6) { moved = true; root.classList.add('is-dragging'); }
    rot += dx * 0.006; vel = dx * 0.006; drag.last = e.clientX;
  });
  window.addEventListener('pointerup', function () {
    if (!drag) return;
    drag = null; root.classList.remove('is-dragging');
    setTimeout(function () { moved = false; }, 0);
  });
  root.addEventListener('mouseenter', function () { auto = reduce ? 0 : -0.0006; });
  root.addEventListener('mouseleave', function () { auto = reduce ? 0 : -0.0016; });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0 }).observe(root);
  }

  /* ---- vue détaillée ---- */
  var cur = 0;
  function fill(i) {
    cur = (i + N) % N;
    var s = SCREENS[cur], c = CRMS[s.crm];
    var same = SCREENS.filter(function (x) { return x.crm === s.crm; });
    detail.style.setProperty('--c', c.color);
    var img = detail.querySelector('img');
    img.src = s.img;
    img.alt = c.name + ', écran ' + s.title + ' (données d\'exemple)';
    detail.querySelector('.crm-detail__chip span').textContent = c.name;
    detail.querySelector('.crm-detail__kicker').textContent = c.name + ' · écran ' + (same.indexOf(s) + 1) + '/' + same.length;
    detail.querySelector('.crm-detail__title').textContent = s.title;
    detail.querySelector('.crm-detail__sub').textContent = s.sub;
    detail.querySelector('.crm-detail__desc').textContent = s.desc;
    detail.querySelector('.crm-detail__stats').innerHTML = c.stats.map(function (st) {
      return '<div><b>' + st[0] + '</b><span>' + st[1] + '</span></div>';
    }).join('');
    detail.querySelector('.crm-detail__tags').innerHTML = c.tags.map(function (t) { return '<i>' + t + '</i>'; }).join('');
    detail.querySelector('.crm-detail__open').href = c.url + '#' + s.view;
    detail.classList.remove('is-swap'); void detail.offsetWidth; detail.classList.add('is-swap');
  }
  function open(i) {
    fill(i);
    paused = true;
    detail.hidden = false;
    root.classList.add('is-detail');
    detail.querySelector('.crm-detail__close').focus({ preventScroll: true });
  }
  function close() {
    root.classList.remove('is-detail');
    detail.hidden = true;
    paused = false;
    var target = cur;
    rot = -target * STEP;          /* l'écran fermé revient devant */
    vel = 0;
    layout();
    cards[target].focus({ preventScroll: true });
  }
  detail.querySelector('.crm-detail__close').addEventListener('click', close);
  detail.querySelector('.crm-detail__prev').addEventListener('click', function () { fill(cur - 1); });
  detail.querySelector('.crm-detail__next').addEventListener('click', function () { fill(cur + 1); });
  document.addEventListener('keydown', function (e) {
    if (detail.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') fill(cur - 1);
    else if (e.key === 'ArrowRight') fill(cur + 1);
  });

  layout();
  requestAnimationFrame(tick);
  window.addEventListener('resize', layout);
})();
