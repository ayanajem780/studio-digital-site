/* =================================================================
   AZORA — SPIRALE 3D EN VERRE (WebGL2, sans bibliothèque)
   Une spirale est dessinée dans chaque bloc [data-spiral="hero|cards|contact|page"].
   Elle tourne lentement et défile avec la page.
   ================================================================= */
(function () {
  var stations = [].slice.call(document.querySelectorAll('[data-spiral]'));
  if (!stations.length) return;

  var canvas = document.createElement('canvas');
  canvas.className = 'spiral-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  var gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) return;                       /* sans WebGL : le fond bleu nuit suffit */
  document.body.insertBefore(canvas, document.body.firstChild);
  document.documentElement.classList.add('has-spiral');

  /* Réglages : x,y = centre (fraction du bloc), roll = pente, yaw = angle de vue,
     size = demi-hauteur d'une lame, gap = écart, twist = torsion, n = nombre de lames */
  var POSE = {
    hero:    { x: .54, y: .44, roll: -.50, yaw: .62, size: .40, gap: .120, twist: .105, n: 84, phase: 0 },
    cards:   { x: .40, y: .92, roll: -.20, yaw: .50, size: .80, gap: .235, twist: .135, n: 40, phase: 2.1 },
    contact: { x: .62, y: .08, roll: -.26, yaw: .56, size: .74, gap: .240, twist: .120, n: 40, phase: 4.0 },
    page:    { x: .86, y: .50, roll: -.95, yaw: .62, size: .36, gap: .115, twist: .115, n: 60, phase: 1.2 }
  };
  var POSE_M = {                          /* téléphone */
    hero:    { x: .55, y: .36, roll: -.72, yaw: .62, size: .27, gap: .085, twist: .115, n: 74, phase: 0 },
    cards:   { x: .50, y: .93, roll: -.30, yaw: .52, size: .42, gap: .130, twist: .135, n: 40, phase: 2.1 },
    contact: { x: .55, y: .09, roll: -.34, yaw: .56, size: .40, gap: .130, twist: .120, n: 40, phase: 4.0 },
    page:    { x: .98, y: .24, roll: -1.05, yaw: .62, size: .17, gap: .060, twist: .115, n: 60, phase: 1.2 }
  };

  var VS = '#version 300 es\n' +
    'layout(location=0) in vec3 p; layout(location=1) in vec3 n;' +
    'uniform vec4 uA;' +               /* gap, twist, temps, n */
    'uniform vec3 uB;' +               /* size, yaw, roll */
    'uniform vec4 uC;' +               /* décalage x,y en clip, aspect, phase */
    'out vec3 vN; out vec3 vP; out vec3 vL; flat out float vI;' +
    'mat2 r(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}' +
    'void main(){' +
    ' float i=float(gl_InstanceID)-uA.w*.5; float a=i*uA.y+uA.z+uC.w;' +
    ' vec3 q=p*uB.x; vec3 m=n;' +
    ' q.yz=r(a)*q.yz; m.yz=r(a)*m.yz;' +
    ' q.x+=i*uA.x;' +
    ' q.xz=r(-uB.y)*q.xz; m.xz=r(-uB.y)*m.xz;' +
    ' q.xy=r(uB.z)*q.xy; m.xy=r(uB.z)*m.xy;' +
    ' vN=m; vP=q; vL=p; vI=float(gl_InstanceID);' +
    ' float d=7.0; float w=d-q.z; float f=d;' +
    ' gl_Position=vec4(q.x*f/uC.z+uC.x*w, q.y*f+uC.y*w, (-q.z*.12)*w, w);' +
    '}';

  var FS = '#version 300 es\nprecision highp float;' +
    'in vec3 vN; in vec3 vP; in vec3 vL; flat in float vI; out vec4 o;' +
    'uniform vec4 uA; uniform float uLime;' +
    'const vec3 NIGHT=vec3(.035,.055,.26), DEEP=vec3(.075,.115,.62), BLUE=vec3(.294,.357,1.), SKY=vec3(.56,.64,1.), MIST=vec3(.86,.89,1.), LIME=vec3(.784,.957,.353);' +
    'vec3 ramp(float x){x=fract(x)*5.;' +
    ' vec3 c=mix(DEEP,BLUE,smoothstep(0.,1.,x)); c=mix(c,SKY,smoothstep(1.,2.,x));' +
    ' c=mix(c,MIST,smoothstep(2.,2.8,x)); c=mix(c,BLUE,smoothstep(3.,4.,x)); return mix(c,DEEP,smoothstep(4.,5.,x));}' +
    'void main(){' +
    ' vec3 n=normalize(vN); vec3 v=normalize(vec3(0.,0.,7.)-vP); vec3 rf=reflect(-v,n);' +
    ' float fr=pow(1.-abs(dot(n,v)),2.5);' +
    ' float face=smoothstep(.95,1.,abs(vL.x)/.05);' +
    /* faces : verre dépoli, dégradé qui glisse le long de la spirale */
    ' float t=vI*.043+vL.y*.10+vL.z*.07+rf.y*.18+uA.z*.12;' +
    ' vec3 f=ramp(t); float e=max(abs(vL.y)/1.,abs(vL.z)/.62);' +
    ' f*=mix(.50,1.02,smoothstep(.15,1.,e)); f=mix(f,MIST,fr*.35);' +
    /* tranches : reflets fins et brillants */
    ' float k=rf.x*1.6+rf.y*2.3+vI*.05;' +
    ' vec3 g=mix(BLUE,SKY,.5+.5*sin(k*3.1)); g=mix(g,DEEP,smoothstep(.55,.95,sin(k*4.7+1.)));' +
    ' g+=vec3(.95,.97,1.)*pow(max(0.,sin(k*2.6+.6)),10.)*.9;' +
    /* reflets adoucis quand la tranche est trop fine à l'écran */
    ' g=mix(g,BLUE*1.12,smoothstep(.25,1.1,fwidth(rf.x)+fwidth(rf.y))); g=mix(g,SKY,fr*.35);' +
    ' vec3 c=mix(g,f,face);' +
    /* une seule lame citron, comme le point du logo */
    ' if(abs(vI-uLime)<.5) c=mix(LIME*.74,mix(LIME,vec3(1.),.35),clamp(dot(c,vec3(.33))*1.15,0.,1.));' +
    /* la profondeur se fond dans le bleu nuit */
    ' c=mix(c,NIGHT,smoothstep(.2,-3.4,vP.z)*.75);' +
    ' o=vec4(c,1.);' +
    '}';

  function sh(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  var prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  var U = {}; ['uA', 'uB', 'uC', 'uLime'].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });

  /* Géométrie : plaque arrondie, tranche en demi-cercle (épaisseur selon x) */
  var B = 1, C = .62, R = .16, E = .05, K = 7, M = 8;
  var ring = [];
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(function (s, q) {
    for (var j = 0; j <= K; j++) {
      var a = q * Math.PI / 2 + j / K * Math.PI / 2;
      ring.push([s[0] * (B - R) + Math.cos(a) * (R - E), s[1] * (C - R) + Math.sin(a) * (R - E), Math.cos(a), Math.sin(a)]);
    }
  });
  var L = ring.length, vtx = [], idx = [], i, j;
  for (i = 0; i < L; i++) for (j = 0; j <= M; j++) {
    var ph = -Math.PI / 2 + j / M * Math.PI, c = Math.cos(ph), s = Math.sin(ph), r = ring[i];
    vtx.push(s * E, r[0] + r[2] * c * E, r[1] + r[3] * c * E, s, r[2] * c, r[3] * c);
  }
  for (i = 0; i < L; i++) for (j = 0; j < M; j++) {
    var a0 = i * (M + 1) + j, b0 = ((i + 1) % L) * (M + 1) + j;
    idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1);
  }
  [-1, 1].forEach(function (d) {
    var base = vtx.length / 6;
    vtx.push(d * E, 0, 0, d, 0, 0);
    ring.forEach(function (r) { vtx.push(d * E, r[0], r[1], d, 0, 0); });
    for (var q = 0; q < L; q++) idx.push(base, base + 1 + q, base + 1 + (q + 1) % L);
  });
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vtx), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  gl.useProgram(prog);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  var W = 0, H = 0, quality = 1.75, last = 0, slow = 0;
  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, quality);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var t0 = performance.now(), raf = 0, clean = false;
  function frame(now) {
    raf = 0;
    /* appareil lent : image un peu moins fine, mais fluide */
    if (now - last < 200) slow = now - last > 30 ? slow + 1 : Math.max(0, slow - 1);
    last = now;
    if (slow > 40 && quality > .8) { quality = Math.max(.8, Math.min(quality, window.devicePixelRatio || 1) * .75); slow = 0; size(); }
    var t = still ? 0 : (now - t0) / 1000 * .22 + window.scrollY / Math.max(H, 1) * .55;
    var set = W < 760 ? POSE_M : POSE, any = false;
    stations.forEach(function (el) {
      var b = el.getBoundingClientRect();
      if (b.bottom < -H * .1 || b.top > H * 1.1) return;
      if (!any) { gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); any = true; }
      else gl.clear(gl.DEPTH_BUFFER_BIT);
      var P = set[el.dataset.spiral] || set.page;
      /* rien ne dépasse du bloc */
      var k = canvas.height / H, top = Math.max(0, b.top), bot = Math.min(H, b.bottom);
      if (bot <= top) return;
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(0, Math.floor((H - bot) * k), canvas.width, Math.ceil((bot - top) * k));
      var cy = b.top + b.height * P.y;
      gl.uniform4f(U.uA, P.gap, P.twist, t, P.n);
      gl.uniform3f(U.uB, P.size, P.yaw, P.roll);
      gl.uniform4f(U.uC, P.x * 2 - 1, 1 - cy / H * 2, W / H, P.phase);
      gl.uniform1f(U.uLime, Math.round(P.n * .56));
      gl.drawElementsInstanced(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0, P.n);
      gl.disable(gl.SCISSOR_TEST);
    });
    if (!any && !clean) gl.clear(gl.COLOR_BUFFER_BIT);
    clean = !any;
    if (any && !still && !document.hidden) ask();
  }
  function ask() { if (!raf) raf = requestAnimationFrame(frame); }
  size(); ask();
  window.addEventListener('resize', function () { size(); ask(); });
  window.addEventListener('scroll', ask, { passive: true });
  document.addEventListener('visibilitychange', ask);
  canvas.addEventListener('webglcontextlost', function () { canvas.remove(); });
})();

/* Accueil : titre écrit lettre par lettre, cartes qui sortent du centre */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-type]').forEach(function (el) {
    var label = el.innerText.replace(/\s+/g, ' ').trim(), letters = [];
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 1) return walk(n);
        if (n.nodeType !== 3) return;
        var f = document.createDocumentFragment();
        n.textContent.split('').forEach(function (c) {
          var s = document.createElement('span'); s.className = 'tw'; s.textContent = c; f.appendChild(s); letters.push(s);
        });
        n.replaceWith(f);
      });
    })(el);
    /* les lecteurs d'écran lisent la phrase entière */
    var box = document.createElement('span'); box.setAttribute('aria-hidden', 'true');
    while (el.firstChild) box.appendChild(el.firstChild);
    var sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = label;
    el.appendChild(sr); el.appendChild(box);
    var wait = el.dataset.type === '1' ? 350 : 900, step = el.dataset.type === '1' ? 42 : 16;
    letters.forEach(function (s, i) { setTimeout(function () { s.classList.add('on'); }, wait + i * step); });
  });
  var list = document.getElementById('spCards');
  if (list && 'IntersectionObserver' in window) {
    list.classList.add('is-shut');
    new IntersectionObserver(function (e, o) {
      if (e[0].isIntersecting) { list.classList.remove('is-shut'); o.disconnect(); }
    }, { threshold: .45 }).observe(list);
  }
})();
