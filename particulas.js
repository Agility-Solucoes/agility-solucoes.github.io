/* Agility · partículas inteligentes em forma de galáxia
   - uma galáxia espiral girando devagar
   - uma rede de pontos que se conectam por proximidade (e reagem ao toque/mouse)
   - cada partícula alterna suavemente entre as cores da marca */
(function () {
  var canvas = document.getElementById('particulas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');

  // cores da Agility (roxo aparece mais; laranja é o destaque, pouco e preciso)
  var PALETA = [
    [77, 75, 178],   // roxo
    [112, 99, 240],  // roxo claro
    [255, 112, 41],  // laranja
    [77, 75, 178]    // roxo
  ];

  var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, DPR = 1;
  var estrelas = [], nos = [];
  var cx = 0, cy = 0, raioGal = 0;
  var ponteiro = { x: -9999, y: -9999, ativo: false };
  var LIGA = 120; // distância máxima para conectar dois nós

  function cor(fase, t) {
    // fase 0..1 + tempo -> mistura entre duas cores vizinhas da paleta
    var p = ((fase + t) % 1 + 1) % 1 * PALETA.length;
    var i = Math.floor(p), f = p - i;
    var a = PALETA[i], b = PALETA[(i + 1) % PALETA.length];
    f = f * f * (3 - 2 * f); // suaviza a transição
    return [
      Math.round(a[0] + (b[0] - a[0]) * f),
      Math.round(a[1] + (b[1] - a[1]) * f),
      Math.round(a[2] + (b[2] - a[2]) * f)
    ];
  }

  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')'; }

  function criar() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    var celular = W < 640;
    cx = W * 0.5;
    cy = H * 0.38;
    raioGal = Math.max(W, H) * (celular ? 0.8 : 0.65);

    // galáxia espiral (2 braços)
    var nEst = celular ? 90 : 160;
    estrelas = [];
    for (var i = 0; i < nEst; i++) {
      var braco = i % 2;
      var d = Math.pow(Math.random(), 0.85);       // bem espalhada, sem aglomerar no centro
      var r = 8 + d * raioGal;
      var giro = d * 4.2;                            // enrolamento da espiral
      var espalha = (Math.random() - 0.5) * (0.35 + d * 0.9);
      estrelas.push({
        r: r,
        ang: braco * Math.PI + giro + espalha,
        vel: 0.00012 + 0.0009 / Math.sqrt(r / 40 + 1), // centro gira mais rápido
        tam: Math.random() * 1.7 + 0.4,
        fase: Math.random(),
        brilho: Math.random() * Math.PI * 2,
        achata: 0.55 // galáxia levemente inclinada
      });
    }

    // rede de nós "inteligentes"
    var nNos = Math.round(Math.min(30, Math.max(12, (W * H) / 40000)));
    nos = [];
    for (var j = 0; j < nNos; j++) {
      nos.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        tam: Math.random() * 1.6 + 1,
        fase: Math.random()
      });
    }
  }

  var t0 = performance.now();

  function quadro(agora) {
    var t = (agora - t0) / 1000;
    var tc = t * 0.05; // velocidade da troca de cores
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';

    // núcleo da galáxia
    var nucleo = ctx.createRadialGradient(cx, cy, 0, cx, cy, raioGal * 0.28);
    var cn = cor(0.15, tc * 0.5);
    nucleo.addColorStop(0, rgba(cn, 0.12));
    nucleo.addColorStop(1, rgba(cn, 0));
    ctx.fillStyle = nucleo;
    ctx.fillRect(0, 0, W, H);

    // estrelas da espiral
    for (var i = 0; i < estrelas.length; i++) {
      var s = estrelas[i];
      if (!reduzir) s.ang += s.vel;
      var x = cx + Math.cos(s.ang) * s.r;
      var y = cy + Math.sin(s.ang) * s.r * s.achata;
      if (x < -5 || x > W + 5 || y < -5 || y > H + 5) continue;
      var a = 0.45 + 0.5 *(0.5 + 0.5 * Math.sin(t * 1.6 + s.brilho));
      a *= 1 - Math.min(1, s.r / raioGal) * 0.55;
      ctx.fillStyle = rgba(cor(s.fase, tc), a);
      ctx.beginPath();
      ctx.arc(x, y, s.tam, 0, 6.2832);
      ctx.fill();
    }

    // nós da rede: movimento
    for (var j = 0; j < nos.length; j++) {
      var n = nos[j];
      if (!reduzir) {
        if (ponteiro.ativo) {
          var dx = ponteiro.x - n.x, dy = ponteiro.y - n.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180 && dist > 1) { // atração leve para o dedo/mouse
            n.vx += (dx / dist) * 0.012;
            n.vy += (dy / dist) * 0.012;
          }
        }
        n.vx *= 0.995; n.vy *= 0.995;
        var v = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (v < 0.08) { n.vx += (Math.random() - 0.5) * 0.02; n.vy += (Math.random() - 0.5) * 0.02; }
        if (v > 0.9) { n.vx *= 0.9; n.vy *= 0.9; }
        n.x += n.vx; n.y += n.vy;
        if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
        if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
      }
      n.c = cor(n.fase, tc);
    }

    // conexões
    ctx.lineWidth = 0.8;
    for (var p = 0; p < nos.length; p++) {
      var A = nos[p];
      for (var q = p + 1; q < nos.length; q++) {
        var B = nos[q];
        var ddx = A.x - B.x, ddy = A.y - B.y;
        var d2 = ddx * ddx + ddy * ddy;
        if (d2 > LIGA * LIGA) continue;
        var al = (1 - Math.sqrt(d2) / LIGA) * 0.25;
        var g = ctx.createLinearGradient(A.x, A.y, B.x, B.y);
        g.addColorStop(0, rgba(A.c, al));
        g.addColorStop(1, rgba(B.c, al));
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.stroke();
      }
    }

    // nós com halo
    for (var k = 0; k < nos.length; k++) {
      var m = nos[k];
      ctx.fillStyle = rgba(m.c, 0.12);
      ctx.beginPath(); ctx.arc(m.x, m.y, m.tam * 4, 0, 6.2832); ctx.fill();
      ctx.fillStyle = rgba(m.c, 0.9);
      ctx.beginPath(); ctx.arc(m.x, m.y, m.tam, 0, 6.2832); ctx.fill();
    }

    ctx.globalCompositeOperation = 'source-over';
    if (!reduzir) requestAnimationFrame(quadro);
  }

  function mover(e) { ponteiro.x = e.clientX; ponteiro.y = e.clientY; ponteiro.ativo = true; }
  window.addEventListener('pointermove', mover, { passive: true });
  window.addEventListener('pointerdown', mover, { passive: true });
  window.addEventListener('pointerleave', function () { ponteiro.ativo = false; });
  document.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') ponteiro.ativo = false; });

  var espera;
  window.addEventListener('resize', function () {
    clearTimeout(espera);
    espera = setTimeout(function () {
      // no celular a barra do navegador muda a altura ao rolar: só recria se a largura mudar
      if (Math.abs(window.innerWidth - W) > 2 || Math.abs(window.innerHeight - H) > 120) {
        criar();
        if (reduzir) requestAnimationFrame(quadro);
      }
    }, 150);
  });

  criar();
  requestAnimationFrame(quadro);
})();
