/* ACCUEIL AZORA : fils animés, simulateur, onglets IA, filtres, vidéos, formulaire WhatsApp */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nf = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

  /* ---------- 1. Fils : bleu, lilas, puis citron à l'arrivée ---------- */
  const COUL = [[0, "#4B5BFF"], [.55, "#8C98FF"], [.8, "#C3C8FF"], [1, "#C8F45A"]];
  const VAGUES = { // noeuds (position 0 à 1), amplitude de chaque fuseau, nombre de fils
    vague: { n: [.14, .38, .62, .86], a: [.9, .55, 1, .5, .72], f: 34, points: true },
    services: { n: [.2, .5, .8], a: [.9, .5, 1, .55], f: 26 },
    bande: { n: [.02, .4, .98], a: [0, .45, 1, 0], f: 16 }
  };
  const etatEnt = { h: [1, .6, .3, .14] };

  function preparer(cv) {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    const c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
    return { c, w: r.width, h: r.height };
  }
  function degrade(c, w) {
    const g = c.createLinearGradient(0, 0, w, 0);
    COUL.forEach(([p, k]) => g.addColorStop(p, k)); return g;
  }
  function noeud(c, x, y, fin) {
    c.globalAlpha = 1;
    c.beginPath(); c.arc(x, y, 10, 0, 7); c.fillStyle = "#060A26"; c.fill();
    c.lineWidth = 2; c.strokeStyle = fin ? "#C8F45A" : "#A7AEFF"; c.stroke();
    c.beginPath(); c.arc(x, y, 4.5, 0, 7); c.fillStyle = fin ? "#C8F45A" : "#F5F4F1"; c.fill();
  }
  function vague(o, s, t, sou) {
    const { c, w, h } = s, cy = h / 2, max = h * .44, B = [-(o.n[0] || .1), ...o.n, 2 - o.n[o.n.length - 1]];
    c.clearRect(0, 0, w, h); c.strokeStyle = degrade(c, w); c.lineWidth = 1;
    const pas = Math.max(5, w / 200);
    for (let i = 0; i < o.f; i++) {
      const u = i / (o.f - 1) * 2 - 1;
      c.globalAlpha = .3 + .5 * Math.abs(u); c.beginPath();
      for (let x = 0; x <= w + pas; x += pas) {
        const p = x / w; let k = 0; while (k < B.length - 2 && p > B[k + 1]) k++;
        const q = (p - B[k]) / (B[k + 1] - B[k]), env = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, q))), 1.25);
        const tord = Math.cos(t * .5 + k * 1.7 + q * 2.2) * .32 + .68;
        let y = env * o.a[k] * max * (u * tord + .16 * Math.sin(u * 3 + t * .8 + k * 2));
        if (sou) y *= 1 + .28 * Math.exp(-Math.pow((x - sou) / 130, 2));
        x ? c.lineTo(x, cy + y) : c.moveTo(x, cy + y);
      }
      c.stroke();
    }
    if (o.points) o.n.forEach((p, i) => noeud(c, p * w, cy, i === o.n.length - 1));
  }
  function entonnoir(s, t) {
    const { c, w, h } = s, cy = h / 2, P = [.125, .375, .625, .875], H = etatEnt.h, F = 30;
    c.clearRect(0, 0, w, h); c.strokeStyle = degrade(c, w); c.lineWidth = 1;
    const larg = p => {
      if (p <= P[0]) return H[0]; if (p >= P[3]) return H[3];
      let k = 0; while (p > P[k + 1]) k++;
      const q = (p - P[k]) / .25, e = q * q * (3 - 2 * q); return H[k] + (H[k + 1] - H[k]) * e;
    };
    for (let i = 0; i < F; i++) {
      const u = i / (F - 1) * 2 - 1; c.globalAlpha = .35 + .45 * Math.abs(u); c.beginPath();
      for (let x = 0; x <= w + 6; x += 6) {
        const l = larg(x / w) * h * .42, y = cy + l * (u * .82 + .18 * Math.sin(u * 4 + x / w * 13 - t * 1.1));
        x ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    }
    P.forEach((p, i) => noeud(c, p * w, cy, i === 3));
  }
  function anneau(s, t) {
    const { c, w, h } = s, R = Math.min(w, h) / 2;
    c.clearRect(0, 0, w, h); c.strokeStyle = degrade(c, w); c.lineWidth = 1;
    for (let i = 0; i < 30; i++) {
      const u = i / 29; c.globalAlpha = .35 + .4 * Math.abs(u * 2 - 1); c.beginPath();
      for (let k = 0; k <= 150; k++) {
        const a = k / 150 * Math.PI * 2;
        const r = R * (.66 + .09 * Math.sin(a * 3 + t * .35) + (u - .5) * (.3 + .13 * Math.sin(a * 2 - t * .5)) + .022 * Math.sin(a * 5 + u * 6 + t * .6));
        const x = w / 2 + Math.cos(a) * r, y = h / 2 + Math.sin(a) * r;
        k ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    }
  }
  const toiles = $$("canvas[data-fils]").map(cv => ({ cv, k: cv.dataset.fils, s: null, vu: false, sou: 0 }));
  function dessiner(o, t) {
    if (!o.s || !o.s.w) return;
    if (o.k === "entonnoir") entonnoir(o.s, t); else if (o.k === "anneau") anneau(o.s, t); else vague(VAGUES[o.k], o.s, t, o.sou);
  }
  const ro = new ResizeObserver(es => es.forEach(e => { const o = toiles.find(x => x.cv === e.target); o.s = preparer(o.cv); dessiner(o, 2); }));
  const io = new IntersectionObserver(es => { es.forEach(e => { toiles.find(x => x.cv === e.target).vu = e.isIntersecting; }); lancer(); });
  let tourne = 0;
  function lancer() { if (!tourne && !calme && !document.hidden && toiles.some(o => o.vu)) tourne = requestAnimationFrame(boucle); }
  function boucle(ms) { tourne = 0; toiles.forEach(o => o.vu && dessiner(o, ms / 1000)); lancer(); }
  toiles.forEach(o => { ro.observe(o.cv); io.observe(o.cv); });
  document.addEventListener("visibilitychange", lancer);
  const hero = toiles.find(o => o.k === "vague");
  if (hero) {
    hero.cv.addEventListener("pointermove", e => { hero.sou = e.offsetX || 1; });
    hero.cv.addEventListener("pointerleave", () => { hero.sou = 0; });
  }

  /* Onglets accessibles (clic et flèches) */
  function onglets(boite, noms, choisir) {
    boite.innerHTML = noms.map(n => `<button type="button" role="tab">${n}</button>`).join("");
    const b = $$("button", boite);
    const aller = (i, focus) => { b.forEach((x, k) => { x.setAttribute("aria-selected", k === i); x.tabIndex = k === i ? 0 : -1; }); if (focus) b[i].focus(); choisir(i); };
    b.forEach((x, i) => {
      x.addEventListener("click", () => aller(i));
      x.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) aller((i + d + b.length) % b.length, true); });
    });
    aller(0);
  }

  /* ---------- 2. Simulateur : modifiez les hypothèses ici ---------- */
  const SECTEURS = [
    { nom: "Restaurant ou café", etapes: ["Visites", "Menus consultés", "Réservations", "Tables venues"], clic: 2.5, taux: [.35, .12, .75], l: "Addition moyenne par table", p: [80, 800, 10, 250] },
    { nom: "Boutique en ligne", etapes: ["Visites", "Produits vus", "Paniers", "Commandes"], clic: 2, taux: [.45, .10, .40], l: "Panier moyen", p: [100, 1500, 50, 300] },
    { nom: "Services", etapes: ["Visites", "Pages lues", "Demandes", "Clients"], clic: 4, taux: [.30, .12, .25], l: "Prix moyen d’une prestation", p: [300, 10000, 100, 1500] }
  ];
  const bud = $("#simBudget"), pan = $("#simPanier"); let sec = SECTEURS[0];
  const dh = v => nf.format(v) + " DH", pc = v => nf.format(v * 100) + " %";
  function calculer() {
    const B = +bud.value, v = [B / sec.clic]; sec.taux.forEach((t, i) => v.push(v[i] * t));
    const q = v.map(Math.round), ca = q[3] * pan.value;
    $("#simSteps").innerHTML = sec.etapes.map((e, i) => `<li><span>${e}</span><b>${nf.format(q[i])}</b></li>`).join("");
    $("#simBudgetO").textContent = dh(B); $("#simPanierO").textContent = dh(pan.value);
    $("#simCout").textContent = q[3] ? dh(B / q[3]) : "Aucun client"; $("#simCA").textContent = dh(ca);
    $("#simRet").textContent = (ca / B).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " DH";
    const e = .55 + .45 * Math.sqrt(B / 20000);
    etatEnt.h = v.map(x => Math.max(.07, Math.pow(x / v[0], .42) * e));
    if (calme) toiles.filter(o => o.k === "entonnoir").forEach(o => dessiner(o, 2));
  }
  if (bud) {
    onglets($("#simTabs"), SECTEURS.map(s => s.nom), i => {
      sec = SECTEURS[i]; [pan.min, pan.max, pan.step, pan.value] = sec.p; $("#simPanierL").textContent = sec.l;
      const [a, b, c] = sec.taux;
      $("#simNote").textContent = `Exemple de calcul, pas une promesse de résultat. Hypothèses : ${sec.clic.toLocaleString("fr-FR")} DH par visite, puis ${pc(a)}, ${pc(b)} et ${pc(c)} de passage d’une étape à l’autre. Les frais d’agence ne sont pas inclus.`;
      calculer();
    });
    bud.addEventListener("input", calculer); pan.addEventListener("input", calculer);
  }

  /* ---------- 3. Onglets IA ---------- */
  const IA = [
    ["Agent WhatsApp", "Vos clients ont une réponse, même la nuit", "L’agent connaît vos horaires, vos prix et votre menu. Il répond, prend la réservation et vous passe la main si besoin.", ["Questions fréquentes", "Réservations et rendez-vous", "Relance des demandes sans suite"], "24 h/24", "des réponses sur WhatsApp"],
    ["Contenu", "Plus de visuels, la même identité", "Nous préparons des déclinaisons à partir de vos vraies photos et de votre charte. Une personne valide chaque publication.", ["Déclinaisons par format", "Textes adaptés à chaque réseau", "Publication programmée"], "1 charte", "respectée sur tous vos visuels"],
    ["CRM et suivi", "Vos chiffres se mettent à jour seuls", "Ventes, demandes et campagnes arrivent dans un tableau de bord que votre équipe comprend.", ["Tableau de bord clair", "Suivi des prospects", "Rapport envoyé automatiquement"], "1 écran", "pour suivre toute l’activité"]
  ];
  if ($("#iaTabs")) onglets($("#iaTabs"), IA.map(x => x[0]), i => {
    const [, t, d, l, g, p] = IA[i];
    $("#iaPanel h3").textContent = t; $("#iaPanel p").textContent = d;
    $("#iaPanel ul").innerHTML = l.map(x => `<li>${x}</li>`).join("");
    $("#iaBig").textContent = g; $("#iaSmall").textContent = p;
  });

  /* ---------- 4. Filtres des projets ---------- */
  $$(".z-chips button").forEach(b => b.addEventListener("click", () => {
    $$(".z-chips button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $(".z-cases").classList.toggle("f", !!b.dataset.f);
    $$(".z-case").forEach(c => { c.hidden = !!b.dataset.f && !c.dataset.c.split(" ").includes(b.dataset.f); });
  }));

  /* ---------- 5. Vidéos : une seule à la fois ---------- */
  $$(".z-film").forEach(f => $("button", f).addEventListener("click", e => {
    $$(".z-film video").forEach(v => v.pause());
    const v = $("video", f); v.controls = true; e.currentTarget.remove(); v.focus();
    v.play().catch(() => {});
  }));

  /* Film à la une : il apparaît quand on arrive dessus */
  const une = $(".z-film--une");
  if (une && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    une.classList.add("attend");
    new IntersectionObserver((en, io) => { if (en.some(x => x.isIntersecting)) { une.classList.remove("attend"); io.disconnect(); } }, { threshold: .15 }).observe(une);
  }

  /* « Devis gratuit » du menu : vers le formulaire de cette page */
  document.addEventListener("DOMContentLoaded", () => $$(".mega-cta").forEach(a => { a.href = "#contact"; }));

  /* ---------- 6. Formulaire vers WhatsApp ---------- */
  $$("[data-offre]").forEach(a => a.addEventListener("click", () => { $("#fBes").value = "Offre " + a.dataset.offre; }));
  const form = $("#azForm");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const f = form.elements;
    const txt = `Bonjour Azora, je m’appelle ${f.nom.value}.\nMon activité : ${f.activite.value}\nMon besoin : ${f.besoin.value}` + (f.message.value ? `\n\n${f.message.value}` : "");
    const a = document.createElement("a");
    a.href = "https://wa.me/212660147345?text=" + encodeURIComponent(txt); a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Ouvrir WhatsApp"; a.style.cssText = "color:#2F3CD6;font-weight:700;text-decoration:underline";
    const s = $("#azStatus"); s.textContent = "Appuyez sur Envoyer dans WhatsApp pour nous transmettre le message. Rien ne s’est ouvert ? "; s.append(a);
    a.click();
  });
})();
