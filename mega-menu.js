/* MÉGA-MENU AZORA — tous les services visibles dès le haut de page.
   Ordinateur (≥ 1200 px) : barre de catégories + grand panneau au survol / clic.
   Mobile : les mêmes catégories en accordéon dans le menu ☰.
   Les données sont ici, une seule fois, pour toutes les pages. */
(function () {
  var header = document.getElementById('siteHeader');
  if (!header) return;
  var inner = header.querySelector('.header-inner');
  var WA = 'https://wa.me/212660147345?text=' + encodeURIComponent("Bonjour Azora, je souhaite en savoir plus sur vos services.");

  /* Icônes (traits 24 px) */
  var I = {
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>',
    ads: '<path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
    coin: '<circle cx="12" cy="12" r="8"/><path d="M14.5 9.5c-.4-.9-1.4-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.1 0-2.1-.6-2.5-1.5M12 6.5v1.5M12 16v1.5"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.2-4.2"/>',
    funnel: '<path d="M4 5h16l-6 7v6l-4 2v-8z"/>',
    social: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="16.8" cy="7.2" r=".7"/>',
    pen: '<path d="M4 20l4-1 10-10-3-3L5 16z"/><path d="m13 7 3 3"/>',
    text: '<path d="M5 6h14M5 10h14M5 14h9M5 18h6"/>',
    star: '<path d="m12 4 2.4 5 5.6.6-4.2 3.8 1.2 5.6L12 16.2 7 19l1.2-5.6L4 9.6 9.6 9z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    globe: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16"/>',
    cart: '<path d="M4 5h2l2 10h10l2-7H7"/><circle cx="10" cy="19" r="1.2"/><circle cx="17" cy="19" r="1.2"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
    layers: '<path d="m12 4 8 4-8 4-8-4z"/><path d="m4 12 8 4 8-4M4 16l8 4 8-4"/>',
    rocket: '<path d="M14 4c3 0 6 3 6 6-2 4-6 7-9 8l-5-5c1-3 4-7 8-9z"/><circle cx="14.5" cy="9.5" r="1.5"/><path d="M6 13l-2 1 2 4 4 2 1-2"/>',
    wrench: '<path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L11 19a2 2 0 0 1-3-3l8.6-8.4a4 4 0 0 0-2.1-2.1z"/>',
    chat: '<path d="M5 18l1-3.5A7 7 0 1 1 9.5 18z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    fork: '<path d="M7 3v8a2 2 0 0 0 4 0V3M9 13v8M16 3c-2 2-2 6 0 8v10"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    broadcast: '<circle cx="12" cy="12" r="2"/><path d="M8 8a5.5 5.5 0 0 0 0 8M16 8a5.5 5.5 0 0 1 0 8M5 5a9.5 9.5 0 0 0 0 14M19 5a9.5 9.5 0 0 1 0 14"/>',
    users: '<circle cx="9" cy="9" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="8" r="2.5"/><path d="M15.5 14a5 5 0 0 1 5.5 5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    bed: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',
    home: '<path d="m4 11 8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
    bank: '<path d="m3 9 9-5 9 5M5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/>',
    gym: '<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>',
    cogs: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    brand: '<circle cx="7" cy="7" r="2.3"/><circle cx="17" cy="7" r="2.3"/><circle cx="7" cy="17" r="2.3"/><circle cx="17" cy="17" r="2.3"/><circle cx="12" cy="12" r="2.3"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    camera: '<path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    office: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
    grad: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
    folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
    crm: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 9v11"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (I[k] || I.spark) + '</svg>'; }

  /* Catégories > colonnes > services : [titre, description, lien, icône] */
  var MENU = [
    { id: 'marketing', label: 'Marketing 360°', tag: 'Marketing digital', title: 'Marketing digital 360°',
      desc: "Stratégie, contenus, publicité et mesure : un seul plan d'action, du positionnement jusqu'aux ventes.",
      cta: ['Découvrir les expertises', 'services.html'],
      cols: [
        ['Stratégie & acquisition', [
          ['Stratégie marketing', 'Positionnement, cibles et plan d\'action', 'service-marketing-strategy.html', 'target'],
          ['Publicité en ligne', 'Campagnes Meta, Google et TikTok', 'service-advertising-paid-media.html', 'ads'],
          ['Achat média', 'Budgets placés là où ils rapportent', 'service-media-buying.html', 'coin'],
          ['SEO & visibilité', 'Être trouvé sur Google et Maps', 'service-seo-web-visibility.html', 'search'],
          ['Génération de leads', 'Prospects qualifiés et suivi des ventes', 'service-lead-generation-sales.html', 'funnel']
        ]],
        ['Contenus & réseaux', [
          ['Gestion des réseaux sociaux', 'Calendrier, publication et communauté', 'service-social-media-management.html', 'social'],
          ['Création de contenu', 'Reels, carrousels et visuels de marque', 'service-content-creation.html', 'pen'],
          ['Copywriting', 'Des textes qui donnent envie d\'acheter', 'service-copywriting.html', 'text'],
          ['Marketing d\'influence', 'Créateurs choisis et campagnes suivies', 'service-influencer-marketing.html', 'star'],
          ['Analytics & performance', 'Tableaux de bord et décisions chiffrées', 'service-analytics-performance.html', 'chart']
        ]]
      ] },
    { id: 'web', label: 'Web & Mobile', tag: 'Développement', title: 'Web & Mobile',
      desc: 'Des sites et des applications rapides, pensés pour transformer chaque visite en demande.',
      cta: ['Démarrer un projet', 'service-web-design-development.html'],
      cols: [
        ['Sites web', [
          ['Site vitrine', 'Une présence claire qui inspire confiance', 'service-web-design-development.html', 'globe'],
          ['E-commerce', 'Catalogue, paiement et livraison', 'service-web-design-development.html', 'cart'],
          ['Landing pages', 'Une page, une offre, des contacts', 'service-web-design-development.html', 'rocket'],
          ['Refonte de site', 'Moderniser sans perdre votre référencement', 'service-web-design-development.html', 'layers']
        ]],
        ['Applications & produits', [
          ['Applications mobiles', 'iOS et Android, simples à utiliser', 'contact.html', 'phone'],
          ['Plateformes SaaS', 'Votre idée transformée en produit', 'contact.html', 'cogs'],
          ['CRM sur mesure', 'Vos clients, tâches et équipes au même endroit', '/#crm', 'crm'],
          ['Maintenance & hébergement', 'Mises à jour, sauvegardes et sécurité', 'contact.html', 'wrench']
        ]]
      ] },
    { id: 'ia', label: 'Solutions IA', tag: 'Service IA', title: 'Solutions IA',
      desc: 'Agents IA et automatisations pour répondre, relancer et produire plus vite, sans alourdir votre équipe.',
      cta: ['Découvrir', 'contact.html'],
      cols: [
        ['Agents IA', [
          ['Agent WhatsApp', 'Répond à vos clients 24 h/24, 7 j/7', 'contact.html', 'chat'],
          ['Studio de contenu IA', 'Visuels et textes créés en série', 'contact.html', 'spark'],
          ['Assistant de réservation', 'Prise de rendez-vous automatique', 'contact.html', 'calendar'],
          ['Assistant restaurant', 'Menus, réservations et questions fréquentes', 'contact.html', 'fork'],
          ['Réceptionniste virtuelle', 'Accueil et orientation sur WhatsApp', 'contact.html', 'bell'],
          ['Diffusion de contenu', 'Publication automatique sur vos réseaux', 'contact.html', 'broadcast']
        ]],
        ['Automatisations', [
          ['CRM', 'Leads et clients suivis sans effort', '/#crm', 'users'],
          ['Email', 'Campagnes et relances automatiques', 'contact.html', 'mail'],
          ['Prospection', 'Des leads qualifiés chaque semaine', 'contact.html', 'funnel'],
          ['Reporting', 'Tableaux de bord mis à jour seuls', 'contact.html', 'chart']
        ]],
        ['Par secteur', [
          ['Santé', 'Parcours patient fluide, agenda optimisé', 'contact.html', 'heart'],
          ['Restauration', 'De la réservation à la commande', 'contact.html', 'fork'],
          ['Hôtellerie', 'Conciergerie multilingue et réservations directes', 'contact.html', 'bed'],
          ['Immobilier', 'Leads qualifiés et acquéreurs informés', 'contact.html', 'home'],
          ['Sport & bien-être', 'Planning, adhérents et tournages', 'contact.html', 'gym'],
          ['Finance', 'Veille et tâches répétitives automatisées', 'contact.html', 'bank']
        ]]
      ] },
    { id: 'erp', label: 'ERP & CRM', tag: 'Gestion', title: 'ERP & CRM',
      desc: 'Un outil de gestion construit autour de votre façon de travailler : clients, ventes, stock et équipe au même endroit.',
      cta: ['Demander une démo', 'contact.html'],
      cols: [
        ['CRM : vos clients', [
          ['Contacts & clients', 'Chaque client et son historique', 'contact.html', 'users'],
          ['Suivi des ventes', 'Chaque demande, du premier contact à la signature', 'contact.html', 'funnel'],
          ['Rendez-vous & planning', 'L\'agenda partagé de votre équipe', 'contact.html', 'calendar'],
          ['Tâches & relances', 'Qui fait quoi, et pour quand', 'contact.html', 'bell'],
          ['Tableau de bord', 'Vos chiffres clés sur un seul écran', 'contact.html', 'chart']
        ]],
        ['ERP : votre gestion', [
          ['Devis & factures', 'Créés, envoyés et suivis au même endroit', 'contact.html', 'text'],
          ['Stock & produits', 'Quantités, entrées et sorties', 'contact.html', 'layers'],
          ['Achats & fournisseurs', 'Commandes et dépenses suivies', 'contact.html', 'cart'],
          ['Équipe & accès', 'Un accès adapté à chaque rôle', 'contact.html', 'office'],
          ['Connexion à vos outils', 'Site, WhatsApp et email reliés', 'contact.html', 'cogs']
        ]]
      ] },
    { id: 'brand', label: 'Brand Experience', tag: 'Création', title: 'Brand Experience',
      desc: 'Une identité forte et des contenus de marque cohérents, du logo jusqu\'au dernier film publicitaire.',
      cta: ['Voir nos réalisations', 'work.html'],
      cols: [
        ['Identité', [
          ['Branding & identité visuelle', 'Logo, couleurs, typographies et brand book', 'service-branding-identity.html', 'brand'],
          ['Direction créative', 'Une ligne artistique pour tous vos supports', 'service-creative-direction.html', 'eye'],
          ['Communication corporate', 'Image de marque et relations institutionnelles', 'service-corporate-communication.html', 'office']
        ]],
        ['Production', [
          ['Photographie', 'Produits, équipes et lieux mis en valeur', 'service-photography.html', 'camera'],
          ['Vidéo & montage', 'Films publicitaires, reels et interviews', 'service-videography-video-editing.html', 'video'],
          ['Contenus de marque', 'Séries, formats courts et campagnes', 'service-content-creation.html', 'pen']
        ]]
      ] },
    { id: 'work', label: 'Réalisations', tag: 'Portfolio', title: 'Nos réalisations',
      desc: 'Identités, sites, réseaux sociaux et CRM : ce que nous avons construit pour nos clients.',
      cta: ['Voir le portfolio', 'work.html'],
      cols: [
        ['Explorer', [
          ['Portfolio', 'Branding, sites web et réseaux sociaux', 'work.html', 'folder'],
          ['Photographie', '48 albums de notre photographe', 'work.html#photographie', 'camera'],
          ['CRM sur mesure', 'Les outils Azora et Moov Up', '/#crm', 'crm'],
          ['Journal', 'Nos idées sur le marketing et l\'IA', 'article-agences-ia.html', 'book'],
          ['Notre méthode', 'Les étapes de chaque projet', 'process.html', 'layers']
        ]]
      ] }
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- barre + panneaux (ordinateur) ---------- */
  var bar = document.createElement('nav');
  bar.className = 'mega-bar';
  bar.setAttribute('aria-label', 'Services Azora');
  var panelsWrap = document.createElement('div');
  panelsWrap.className = 'mega-panels';

  MENU.forEach(function (cat, ci) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mega-bar__btn';
    btn.id = 'mega-btn-' + cat.id;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'mega-' + cat.id);
    btn.innerHTML = esc(cat.label) + '<svg class="mega-bar__caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg>';
    bar.appendChild(btn);

    var p = document.createElement('div');
    p.className = 'mega-panel';
    p.id = 'mega-' + cat.id;
    p.setAttribute('role', 'region');
    p.setAttribute('aria-labelledby', btn.id);
    p.hidden = true;
    var cols = cat.cols.map(function (col) {
      return '<div class="mega-col"><p class="mega-col__title">' + esc(col[0]) + '</p><ul>' +
        col[1].map(function (it) {
          return '<li><a class="mega-item" href="' + it[2] + '"><span class="mega-item__ico">' + icon(it[3]) + '</span>' +
            '<span class="mega-item__txt"><b>' + esc(it[0]) + '</b><span>' + esc(it[1]) + '</span></span></a></li>';
        }).join('') + '</ul></div>';
    }).join('');
    p.innerHTML =
      '<div class="mega-panel__inner container" style="--cols:' + cat.cols.length + '">' +
        '<aside class="mega-promo">' +
          '<div class="mega-promo__art" aria-hidden="true"><img src="assets/images/azora-icon-white.svg" alt="" width="72" height="72"></div>' +
          '<span class="mega-promo__tag">' + esc(cat.tag) + '</span>' +
          '<p class="mega-promo__title">' + esc(cat.title) + '</p>' +
          '<p class="mega-promo__desc">' + esc(cat.desc) + '</p>' +
          '<a class="mega-promo__btn" href="' + cat.cta[1] + '">' + esc(cat.cta[0]) + ' <span aria-hidden="true">→</span></a>' +
          '<a class="mega-promo__btn mega-promo__btn--ghost" href="' + WA + '" target="_blank" rel="noopener">Parler à un expert</a>' +
        '</aside>' +
        '<div class="mega-cols">' + cols + '</div>' +
      '</div>' +
      '<div class="mega-panel__foot container"><span><i></i>Un seul interlocuteur pour tous ces services · Agadir, Maroc</span>' +
        '<a href="contact.html">Demander un devis gratuit <span aria-hidden="true">→</span></a></div>';
    panelsWrap.appendChild(p);
  });

  var cta = document.createElement('a');
  cta.className = 'mega-cta';
  cta.href = 'contact.html';
  cta.textContent = 'Devis gratuit';

  var toggle = inner.querySelector('.nav-toggle');
  inner.insertBefore(bar, toggle);
  inner.insertBefore(cta, toggle);
  header.appendChild(panelsWrap);
  header.classList.add('has-mega');

  var openId = null, closeT = null, hoverAt = 0;
  function open(id) {
    clearTimeout(closeT);
    if (openId === id) return;
    MENU.forEach(function (c) {
      var on = c.id === id;
      document.getElementById('mega-' + c.id).hidden = !on;
      document.getElementById('mega-btn-' + c.id).setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    openId = id;
    header.classList.toggle('mega-open', !!id);
  }
  function closeSoon() { clearTimeout(closeT); closeT = setTimeout(function () { open(null); }, 180); }
  var hover = window.matchMedia('(hover: hover)').matches;

  MENU.forEach(function (c) {
    var b = document.getElementById('mega-btn-' + c.id);
    b.addEventListener('click', function () {
      /* un clic juste après l'ouverture au survol ne doit pas refermer le panneau */
      if (openId === c.id && Date.now() - hoverAt > 600) open(null); else open(c.id);
    });
    if (hover) b.addEventListener('mouseenter', function () { if (openId !== c.id) hoverAt = Date.now(); open(c.id); });
  });
  if (hover) {
    bar.addEventListener('mouseleave', closeSoon);
    panelsWrap.addEventListener('mouseenter', function () { clearTimeout(closeT); });
    panelsWrap.addEventListener('mouseleave', closeSoon);
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openId) { var b = document.getElementById('mega-btn-' + openId); open(null); b.focus(); }
  });
  document.addEventListener('click', function (e) { if (openId && !header.contains(e.target)) open(null); });
  window.addEventListener('scroll', function () { if (openId && !hover) open(null); }, { passive: true });

  /* ---------- accordéon dans le menu ☰ (mobile et tablette) ---------- */
  var mainNav = document.getElementById('mainNav');
  if (mainNav) {
    var acc = document.createElement('div');
    acc.className = 'mega-acc';
    acc.innerHTML = '<p class="mega-acc__title">Nos services</p>' + MENU.map(function (c) {
      var items = [];
      c.cols.forEach(function (col) { col[1].forEach(function (it) { items.push(it); }); });
      return '<details class="mega-acc__cat"><summary>' + esc(c.label) + '</summary><ul>' +
        items.map(function (it) { return '<li><a href="' + it[2] + '">' + esc(it[0]) + '</a></li>'; }).join('') +
        '</ul></details>';
    }).join('');
    var firstBtn = mainNav.querySelector('.btn');
    mainNav.insertBefore(acc, firstBtn || null);
    acc.addEventListener('toggle', function (e) {
      if (!e.target.open) return;
      acc.querySelectorAll('details').forEach(function (d) { if (d !== e.target) d.open = false; });
    }, true);
  }
})();
