/* PHOTOGRAPHIE — les albums de Zakaria Habbad, photographe d'Azora.
   Couvertures dans le site ; photos chargées depuis zakariahabbad.ma.
   Filtres par catégorie, visionneuse d'album, agrandissement plein écran. */
(function () {
  var root = document.querySelector('[data-photo]');
  if (!root) return;
  var HOST = 'https://www.zakariahabbad.ma/images/';
  var CATS = [{"k":"maghreb","l":"Maghreb","d":"Voyages, patrimoine et villes du Maroc","a":[{"s":"mellah","t":"Mellah","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24"]},{"s":"wagag","t":"Wagag","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15"]},{"s":"saadien-sugar-factory","t":"Saadien Sugar Factory","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27"]},{"s":"cheikhat","t":"Cheikhat","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16"]},{"s":"sahara","t":"Sahara","c":"01","f":["01","02","03","04","05","06","07","08","09","10","100","101","102","103","104","105","106","107","108","109","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56","57","58","59","60","61","62","63","64","65","66","67","68","69","70","71","72","73","74","75","76","77","78","79","80","81","82","83","84","85","86","87","88","89","90","91","92","93","94","95","96","97","98","99"]},{"s":"semara","t":"Semara","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25"]},{"s":"ben-youssef-spirit","t":"Ben Youssef Spirit","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22"]},{"s":"marrakesh-2024","t":"Marrakesh 2024","c":"01","f":["01","02","03","04"]},{"s":"menara","t":"Menara","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17"]},{"s":"rabat-chellah","t":"Rabat","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56"]},{"s":"izem","t":"Izem","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40"]},{"s":"fes-2025","t":"Fes 2025","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44"]},{"s":"andalusia","t":"Andalusia","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37"]},{"s":"boudhour","t":"Boudhour","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50"]},{"s":"mogador-walk","t":"Mogador Walk","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15"]}]},{"k":"portraits","l":"People","d":"Portraits en extérieur et en studio","a":[{"s":"imuknari","t":"Imuknari","c":"17","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29"]},{"s":"afaf","t":"Afaf","c":"11","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15"]},{"s":"monica","t":"Monica in Tamraght","c":"02","f":["01","02","03","04","05","06","07","08","09"]},{"s":"oumaima","t":"Oumaima Yoga","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11"]},{"s":"keili","t":"Keili Mei","c":"10","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15"]},{"s":"sara","t":"Sara Morbi in Tamraght","c":"21","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26"]},{"s":"tunaruz","t":"Tunaruz in Aghroud","c":"23","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30"]},{"s":"zineb","t":"Zineb in Imuknari","c":"10","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16"]},{"s":"tarik","t":"Tarik in Taghazout","c":"15","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17"]},{"s":"by-the-shore","t":"By the Shore","c":"17","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19"]},{"s":"sand-dance","t":"The Sand Dance","c":"02","f":["01","02","03","04","05","06","07","08","09","10","11","12","13"]},{"s":"al-nakhuah","t":"Al Nakhuah","c":"10","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23"]},{"s":"rawane","t":"Rawane","c":"11","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28"]},{"s":"butterfly","t":"The Butterfly","c":"05","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26"]},{"s":"summer-dress","t":"Summer Dress","c":"08","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18"]},{"s":"magical-garden","t":"Magical Garden","c":"33","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43"]},{"s":"dune","t":"Dune","c":"26","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36"]},{"s":"tafukt","t":"Tafukt","c":"15","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37"]},{"s":"el-amire","t":"El Amire","c":"07","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15"]},{"s":"anzar","t":"Anzar","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34"]},{"s":"wild-shore","t":"The Girl of the Wild Shore","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43"]}]},{"k":"airbnb","l":"The Art of Living","d":"Maisons d'hôtes, villas et lieux de séjour","a":[{"s":"connect","t":"Connect","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30"]},{"s":"dalila","t":"The Residence","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30"]},{"s":"tigmaia","t":"Tigmaia","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28"]},{"s":"villa","t":"Villa","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20"]},{"s":"windy-bay","t":"Windy Bay","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28"]},{"s":"taddart-motion","t":"Taddart Motion","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34"]},{"s":"tigmmi","t":"Tigmmi","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46"]}]},{"k":"produits","l":"Produits","d":"Photo produit et mise en scène de marque","a":[{"s":"artisania","t":"Artisania","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56","57","58","59","60","61","62","63","64","65","66","67","68","69","70"]},{"s":"selenite-1","t":"Selenite Deco I","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13"]},{"s":"insolance","t":"Insolance","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48"]},{"s":"selenite-2","t":"Selenite Deco II","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12"]},{"s":"ifoulki","t":"Ifoulki","c":"01","f":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56"]}]}];
  var grid = root.querySelector('.pa-grid'), tabs = root.querySelector('.pa-tabs'), more = root.querySelector('.pa-more');
  var STEP = 12, shown = STEP, filter = 'all';
  var all = [];
  /* « Tout » : on alterne les catégories (Maghreb, People, Art of Living, Produits…) */
  var maxLen = Math.max.apply(null, CATS.map(function (c) { return c.a.length; }));
  for (var r = 0; r < maxLen; r++) CATS.forEach(function (c) { if (c.a[r]) all.push({ cat: c, al: c.a[r] }); });

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function mini(c, a, f) { return HOST + c.k + '/' + a.s + '/' + f + '-mini.jpg'; }
  function full(c, a, f) { return HOST + c.k + '/' + a.s + '/' + f + '.jpg'; }

  /* onglets */
  tabs.innerHTML = '<button type="button" class="pa-tab is-active" data-f="all">Tout <i>' + all.length + '</i></button>' +
    CATS.map(function (c) { return '<button type="button" class="pa-tab" data-f="' + c.k + '">' + esc(c.l) + ' <i>' + c.a.length + '</i></button>'; }).join('');
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('.pa-tab'); if (!b) return;
    tabs.querySelectorAll('.pa-tab').forEach(function (x) { x.classList.toggle('is-active', x === b); });
    filter = b.getAttribute('data-f'); shown = STEP; render();
  });

  function list() { return filter === 'all' ? all : all.filter(function (x) { return x.cat.k === filter; }); }
  function render() {
    var L = list();
    grid.innerHTML = L.slice(0, shown).map(function (x, i) {
      var idx = all.indexOf(x);
      return '<button type="button" class="pa-card" data-i="' + idx + '" style="--d:' + (i % STEP) * 40 + 'ms">' +
        '<span class="pa-card__img"><img src="assets/photo-covers/' + x.cat.k + '-' + x.al.s + '.jpg" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="pa-card__meta"><span class="pa-card__cat">' + esc(x.cat.l) + '</span><b>' + esc(x.al.t) + '</b><span class="pa-card__n">' + x.al.f.length + ' photos</span></span>' +
        '<span class="pa-card__open" aria-hidden="true">Voir l\'album →</span></button>';
    }).join('');
    more.hidden = L.length <= shown;
    more.textContent = 'Afficher plus d\'albums (' + (L.length - shown) + ')';
  }
  more.addEventListener('click', function () { shown += STEP; render(); });
  grid.addEventListener('click', function (e) { var b = e.target.closest('.pa-card'); if (b) openAlbum(+b.getAttribute('data-i')); });

  /* visionneuse d'album */
  var ov = document.createElement('div');
  ov.className = 'pa-ov'; ov.hidden = true;
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'paTitle');
  ov.innerHTML = '<div class="pa-ov__bar"><div><p class="pa-ov__cat"></p><h3 class="pa-ov__title" id="paTitle"></h3></div>' +
    '<div class="pa-ov__actions"><span class="pa-ov__count"></span><button type="button" class="pa-ov__close" aria-label="Fermer l\'album">×</button></div></div>' +
    '<div class="pa-ov__grid"></div>' +
    '<p class="pa-ov__credit">Photos : Zakaria Habbad, photographe d\'Azora Studio · <a href="https://www.zakariahabbad.ma" target="_blank" rel="noopener">zakariahabbad.ma</a></p>' +
    '<div class="pa-lb" hidden><button type="button" class="pa-lb__close" aria-label="Fermer la photo">×</button>' +
    '<button type="button" class="pa-lb__nav pa-lb__prev" aria-label="Photo précédente">‹</button><img class="pa-lb__img" alt="">' +
    '<button type="button" class="pa-lb__nav pa-lb__next" aria-label="Photo suivante">›</button><span class="pa-lb__n"></span></div>';
  document.body.appendChild(ov);
  var ovGrid = ov.querySelector('.pa-ov__grid'), lb = ov.querySelector('.pa-lb'), lbImg = ov.querySelector('.pa-lb__img');
  var cur = null, pic = 0, lastFocus = null;

  function openAlbum(i) {
    cur = all[i]; lastFocus = document.activeElement;
    ov.querySelector('.pa-ov__cat').textContent = cur.cat.l + ' · ' + cur.cat.d;
    ov.querySelector('.pa-ov__title').textContent = cur.al.t;
    ov.querySelector('.pa-ov__count').textContent = cur.al.f.length + ' photos';
    ovGrid.innerHTML = cur.al.f.map(function (f, j) {
      return '<button type="button" class="pa-ph" data-j="' + j + '"><img src="' + mini(cur.cat, cur.al, f) + '" alt="' + esc(cur.al.t) + ', photo ' + (j + 1) + '" loading="lazy" decoding="async"></button>';
    }).join('');
    ov.hidden = false; ov.scrollTop = 0;
    document.documentElement.classList.add('pa-lock');
    ov.querySelector('.pa-ov__close').focus();
  }
  function closeAlbum() {
    ov.hidden = true; lb.hidden = true; ovGrid.innerHTML = '';
    document.documentElement.classList.remove('pa-lock');
    if (lastFocus) lastFocus.focus();
  }
  function showPic(j) {
    var n = cur.al.f.length; pic = (j + n) % n;
    lbImg.src = mini(cur.cat, cur.al, cur.al.f[pic]);
    var hi = new Image(); var want = pic;
    hi.onload = function () { if (pic === want) lbImg.src = hi.src; };
    hi.src = full(cur.cat, cur.al, cur.al.f[pic]);
    lbImg.alt = cur.al.t + ', photo ' + (pic + 1);
    ov.querySelector('.pa-lb__n').textContent = (pic + 1) + ' / ' + n;
    lb.hidden = false;
  }
  ovGrid.addEventListener('click', function (e) { var b = e.target.closest('.pa-ph'); if (b) showPic(+b.getAttribute('data-j')); });
  ov.querySelector('.pa-ov__close').addEventListener('click', closeAlbum);
  ov.querySelector('.pa-lb__close').addEventListener('click', function () { lb.hidden = true; });
  ov.querySelector('.pa-lb__prev').addEventListener('click', function () { showPic(pic - 1); });
  ov.querySelector('.pa-lb__next').addEventListener('click', function () { showPic(pic + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.hidden = true; });
  document.addEventListener('keydown', function (e) {
    if (ov.hidden) return;
    if (e.key === 'Escape') { if (!lb.hidden) lb.hidden = true; else closeAlbum(); }
    else if (!lb.hidden && e.key === 'ArrowLeft') showPic(pic - 1);
    else if (!lb.hidden && e.key === 'ArrowRight') showPic(pic + 1);
  });

  render();
})();
