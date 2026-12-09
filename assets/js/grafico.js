/* Grafico — gráficos interativos de funções reais de variável real (canvas).
 *
 * Uso: <div class="grafico" data-config='{"modo":"explorador", ...}'></div>
 * Modos:
 *   explorador  famílias de funções com y = a·f(b(x−c)) + d e teste da reta horizontal
 *   inversa     restrição do domínio e reflexão na reta y = x (f → f⁻¹)
 *   secante     reta secante que se transforma em reta tangente (h → 0)
 *   cauchy      zoom num ponto onde f(a)=g(a)=0: f/g ≈ f'(a)/g'(a)
 *   limite      ponto que se aproxima de a, com "buraco" no gráfico
 *   derivadas   f com f', f'' e a monotonia/concavidade assinaladas
 *   taylor      função e o seu polinómio de Taylor de grau n em torno de a
 *   simples     uma ou mais funções, com assíntotas opcionais
 * As expressões são JavaScript com sin, cos, tan, arcsin, arccos, arctan, exp, ln, sqrt, abs, pi, e.
 */
(function () {
  const CV = (n, d) => { try { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; } catch (e) { return d; } };
  const FONTE = '"IBM Plex Sans", system-ui, sans-serif';
  const MAPA = { azul: '--blue', verde: '--green', laranja: '--accent', roxo: '--purple', teal: '--teal', cinza: '--muted', vermelho: '--red', ouro: '--gold' };
  const COR = new Proxy({}, { get: (_, k) => (k in MAPA ? CV(MAPA[k], '#1F4E8C') : undefined) });
  const cor = (c) => COR[c] || c || COR.azul;
  const ease = (x) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

  function compila(expr) {
    // eslint-disable-next-line no-new-func
    return new Function('x', `const {sin,cos,tan,asin,acos,atan,exp,log,sqrt,abs,PI,E,pow,cbrt,sign}=Math;
      const ln=log, arcsin=asin, arccos=acos, arctan=atan, pi=PI, e=E;
      return (${expr});`);
  }
  const num = (x, d = 3) => {
    if (!isFinite(x)) return x > 0 ? '+∞' : x < 0 ? '−∞' : '—';
    const r = Math.round(x * 10 ** d) / 10 ** d;
    return String(Object.is(r, -0) ? 0 : r).replace('-', '−').replace('.', ',');
  };
  // ângulo como múltiplo de π (frações simples), senão decimal
  function piTxt(x) {
    for (const q of [1, 2, 3, 4, 6]) {
      const p = Math.round(x / Math.PI * q);
      if (Math.abs(p * Math.PI / q - x) < 1e-6) {
        if (p === 0) return '0';
        const s = p < 0 ? '−' : '', a = Math.abs(p);
        return s + (a === 1 ? '' : a) + 'π' + (q === 1 ? '' : '/' + q);
      }
    }
    return num(x);
  }

  const FAMILIAS = {
    'Afim: x': 'x', 'Quadrática: x²': 'x*x', 'Cúbica: x³': 'x*x*x', 'Raiz: √x': 'sqrt(x)', 'Módulo: |x|': 'abs(x)',
    'Inverso: 1/x': '1/x', 'Exponencial: eˣ': 'exp(x)', 'Logaritmo: ln x': 'ln(x)', 'Seno: sin x': 'sin(x)',
    'Cosseno: cos x': 'cos(x)', 'Tangente: tan x': 'tan(x)', 'Arco-seno: arcsin x': 'arcsin(x)', 'Arco-tangente: arctan x': 'arctan(x)'
  };
  const INVERSAS = {
    'Seno → arco-seno': { f: 'sin(x)', d: [-Math.PI / 2, Math.PI / 2], nome: 'sin', inv: 'arcsin', janela: [-3.4, 3.4, -2.2, 2.2] },
    'Cosseno → arco-cosseno': { f: 'cos(x)', d: [0, Math.PI], nome: 'cos', inv: 'arccos', janela: [-2, 4.2, -1.8, 3.6] },
    'Tangente → arco-tangente': { f: 'tan(x)', d: [-Math.PI / 2 + 0.02, Math.PI / 2 - 0.02], nome: 'tan', inv: 'arctan', janela: [-4.5, 4.5, -3, 3] },
    'Exponencial → logaritmo': { f: 'exp(x)', d: [-4, 2], nome: 'exp', inv: 'ln', janela: [-4, 6, -4, 6] }
  };

  class Grafico {
    constructor(el) {
      this.el = el;
      const c = this.cfg = JSON.parse(el.dataset.config || '{}');
      this.W = c.largura || 620; this.H = c.altura || 400;
      this.jan = (c.janela || [-5, 5, -4, 4]).slice();
      this.jan0 = this.jan.slice();
      this.t = c.t ?? 1;
      this.build();
      const ini = { explorador: () => this.iniExplorador(), inversa: () => this.iniInversa(), secante: () => this.iniSecante(),
        cauchy: () => this.iniCauchy(), taylor: () => this.iniTaylor(), limite: () => this.iniLimite(), derivadas: () => this.iniDerivadas(), simples: () => this.iniSimples() };
      (ini[c.modo] || ini.simples)();
      this.draw();
    }

    /* ---------- infraestrutura ---------- */
    build() {
      const el = this.el;
      el.classList.add('widget'); el.setAttribute('data-prevent-swipe', '');
      const cv = this.cv = document.createElement('canvas');
      const dpr = Math.max(2, window.devicePixelRatio || 1);
      cv.width = this.W * dpr; cv.height = this.H * dpr;
      this.ctx = cv.getContext('2d'); this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      el.appendChild(cv);
      this.ctrl = document.createElement('div'); this.ctrl.className = 'ctrl'; el.appendChild(this.ctrl);
      this.info = document.createElement('div'); this.info.className = 'info'; el.appendChild(this.info);
      // arrastar
      const pos = (e) => { const r = cv.getBoundingClientRect(); return this.de((e.clientX - r.left) / r.width * this.W, (e.clientY - r.top) / r.height * this.H); };
      let ativo = false;
      cv.addEventListener('pointerdown', (e) => { if (!this.arrastar) return; ativo = true; cv.setPointerCapture(e.pointerId); this.arrastar(pos(e)); e.preventDefault(); e.stopPropagation(); });
      cv.addEventListener('pointermove', (e) => { if (ativo && this.arrastar) { this.arrastar(pos(e)); e.preventDefault(); } });
      const fim = () => { ativo = false; }; cv.addEventListener('pointerup', fim); cv.addEventListener('pointercancel', fim);
    }
    px(x, y) { const [a, b, c, d] = this.jan; return [(x - a) / (b - a) * this.W, this.H - (y - c) / (d - c) * this.H]; }
    de(X, Y) { const [a, b, c, d] = this.jan; return [a + X / this.W * (b - a), c + (this.H - Y) / this.H * (d - c)]; }

    slider(rotulo, min, max, passo, valor, fn, larg = 110) {
      const lab = document.createElement('label');
      lab.innerHTML = `<span>${rotulo}</span>`;
      const s = document.createElement('input'); s.type = 'range'; s.min = min; s.max = max; s.step = passo; s.value = valor;
      s.style.width = larg + 'px';
      const v = document.createElement('span'); v.className = 'sv'; v.textContent = num(+valor, 2);
      s.addEventListener('input', () => { v.textContent = num(+s.value, 2); fn(+s.value); this.draw(); });
      lab.append(s, v); this.ctrl.appendChild(lab); s._v = v; return s;
    }
    botao(txt, fn, cls = '') { const b = document.createElement('button'); b.className = 'btn ' + cls; b.textContent = txt; b.addEventListener('click', () => { fn(b); this.draw(); }); this.ctrl.appendChild(b); return b; }
    seletor(opcoes, fn) {
      const s = document.createElement('select'); s.className = 'btn';
      s.innerHTML = opcoes.map(o => `<option>${o}</option>`).join('');
      s.addEventListener('change', () => { fn(s.value); this.draw(); }); this.ctrl.appendChild(s); return s;
    }
    animar(dur, passo, fim) {
      if (this.raf) cancelAnimationFrame(this.raf);
      const t0 = performance.now();
      const st = (now) => { const x = Math.min(1, (now - t0) / dur); passo(ease(x)); this.draw(); if (x < 1) this.raf = requestAnimationFrame(st); else { this.raf = null; if (fim) fim(); } };
      this.raf = requestAnimationFrame(st);
    }

    /* ---------- desenho ---------- */
    eixos() {
      const c = this.ctx, [a, b, cc, d] = this.jan, W = this.W, H = this.H;
      c.fillStyle = CV('--surface', '#fff'); c.fillRect(0, 0, W, H);
      const pi = this.cfg.eixoX === 'pi';
      const passoX = pi ? Math.PI / 2 : this.passo(b - a), passoY = this.passo(d - cc);
      c.lineWidth = 1; c.strokeStyle = CV('--grid', '#eceff3');
      for (let x = Math.ceil(a / passoX) * passoX; x <= b; x += passoX) { const [X] = this.px(x, 0); c.beginPath(); c.moveTo(X, 0); c.lineTo(X, H); c.stroke(); }
      for (let y = Math.ceil(cc / passoY) * passoY; y <= d; y += passoY) { const [, Y] = this.px(0, y); c.beginPath(); c.moveTo(0, Y); c.lineTo(W, Y); c.stroke(); }
      c.strokeStyle = CV('--axis', '#9aa3ad'); c.lineWidth = 1.3;
      const [X0, Y0] = this.px(0, 0);
      c.beginPath(); c.moveTo(0, Y0); c.lineTo(W, Y0); c.moveTo(X0, 0); c.lineTo(X0, H); c.stroke();
      c.fillStyle = CV('--muted', '#6b7480'); c.font = '13px ' + FONTE;
      const yl = Math.min(Math.max(Y0 + 15, 14), H - 4), xl = Math.min(Math.max(X0 + 4, 2), W - 30);
      for (let x = Math.ceil(a / passoX) * passoX; x <= b; x += passoX) {
        if (Math.abs(x) < 1e-9) continue; const [X] = this.px(x, 0);
        const t = pi ? piTxt(x) : num(x, 2); c.fillText(t, X - c.measureText(t).width / 2, yl);
      }
      for (let y = Math.ceil(cc / passoY) * passoY; y <= d; y += passoY) {
        if (Math.abs(y) < 1e-9) continue; const [, Y] = this.px(0, y); c.fillText(num(y, 2), xl, Y + 4);
      }
    }
    passo(L) { const r = L / 10, p = 10 ** Math.floor(Math.log10(r)), m = r / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }

    curva(f, opts = {}) {
      const c = this.ctx, [a, b] = this.jan;
      const x0 = Math.max(a, opts.de ?? -Infinity), x1 = Math.min(b, opts.ate ?? Infinity);
      if (x1 <= x0) return;
      const N = opts.n || 900, H = this.H;
      c.save(); c.strokeStyle = cor(opts.cor); c.lineWidth = opts.lw || 2.6; c.lineJoin = 'round';
      if (opts.dash) c.setLineDash(opts.dash);
      if (opts.alpha != null) c.globalAlpha = opts.alpha;
      c.beginPath(); let aberto = false, Yant = null;
      for (let i = 0; i <= N; i++) {
        const x = x0 + (x1 - x0) * i / N; let y; try { y = f(x); } catch (e) { y = NaN; }
        if (!isFinite(y)) { aberto = false; Yant = null; continue; }
        const [X, Y] = this.px(x, y);
        if (Yant !== null && Math.abs(Y - Yant) > H * 1.5) aberto = false; // salto (assíntota)
        const Yc = Math.max(-H, Math.min(2 * H, Y));
        if (!aberto) { c.moveTo(X, Yc); aberto = true; } else c.lineTo(X, Yc);
        Yant = Y;
      }
      c.stroke(); c.restore();
    }
    // curva paramétrica (x(s), y(s)) para s em [s0, s1]
    param(fx, fy, s0, s1, opts = {}) {
      const c = this.ctx, N = opts.n || 600;
      c.save(); c.strokeStyle = cor(opts.cor); c.lineWidth = opts.lw || 2.6; if (opts.dash) c.setLineDash(opts.dash);
      c.beginPath();
      for (let i = 0; i <= N; i++) { const s = s0 + (s1 - s0) * i / N; const [X, Y] = this.px(fx(s), fy(s)); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }
      c.stroke(); c.restore();
    }
    reta(x1, y1, x2, y2, opts = {}) {
      const c = this.ctx, [A, B] = this.px(x1, y1), [C, D] = this.px(x2, y2);
      c.save(); c.strokeStyle = cor(opts.cor || 'cinza'); c.lineWidth = opts.lw || 1.5; if (opts.dash) c.setLineDash(opts.dash);
      c.beginPath(); c.moveTo(A, B); c.lineTo(C, D); c.stroke(); c.restore();
    }
    retaInf(m, b, opts) { const [a, bb] = this.jan; this.reta(a, m * a + b, bb, m * bb + b, opts); }
    vertical(x, opts) { const [, , c, d] = this.jan; this.reta(x, c, x, d, opts); }
    ponto(x, y, opts = {}) {
      const c = this.ctx, [X, Y] = this.px(x, y);
      c.save(); c.beginPath(); c.arc(X, Y, opts.r || 5, 0, 2 * Math.PI);
      if (opts.aberto) { c.fillStyle = CV('--surface', '#fff'); c.fill(); c.lineWidth = 2; c.strokeStyle = cor(opts.cor); c.stroke(); }
      else { c.fillStyle = cor(opts.cor); c.fill(); }
      c.restore();
    }
    texto(t, x, y, opts = {}) {
      const c = this.ctx, [X, Y] = this.px(x, y);
      c.save(); c.fillStyle = cor(opts.cor); c.font = opts.font || 'italic 600 17px "STIX Two Text", "Times New Roman", serif';
      const w = c.measureText(t).width;
      let Xd = X + (opts.dx ?? 6), Yd = Y + (opts.dy ?? -6);
      Xd = Math.min(Math.max(Xd, 2), this.W - w - 2); Yd = Math.min(Math.max(Yd, 16), this.H - 4);
      if (opts.fundo) { c.fillStyle = CV('--surface', '#fff'); c.globalAlpha = .85; c.fillRect(Xd - 2, Yd - 15, w + 4, 19); c.globalAlpha = 1; c.fillStyle = cor(opts.cor); }
      c.fillText(t, Xd, Yd); c.restore();
    }
    sombra(f, de, ate, corF) { // região entre o gráfico e o eixo
      const c = this.ctx, N = 200; c.save(); c.fillStyle = corF; c.beginPath();
      const [X0, Y0] = this.px(de, 0); c.moveTo(X0, Y0);
      for (let i = 0; i <= N; i++) { const x = de + (ate - de) * i / N; const [X, Y] = this.px(x, f(x)); c.lineTo(X, Y); }
      const [X1, Y1] = this.px(ate, 0); c.lineTo(X1, Y1); c.closePath(); c.fill(); c.restore();
    }

    draw() { this.eixos(); if (this.desenha) this.desenha(); }

    /* ---------- modo: explorador ---------- */
    iniExplorador() {
      const c = this.cfg;
      this.fam = c.familia || 'Quadrática: x²';
      this.p = { a: 1, b: 1, c: 0, d: 0 };
      this.fBase = compila(FAMILIAS[this.fam]);
      this.kHoriz = c.retaHorizontal ?? null;
      const sel = this.seletor(Object.keys(FAMILIAS), (v) => { this.fam = v; this.fBase = compila(FAMILIAS[v]); });
      sel.value = this.fam;
      const sl = {};
      sl.a = this.slider('a', -3, 3, 0.1, 1, (v) => this.p.a = v, 80);
      sl.b = this.slider('b', -3, 3, 0.1, 1, (v) => this.p.b = v, 80);
      sl.c = this.slider('c', -4, 4, 0.1, 0, (v) => this.p.c = v, 80);
      sl.d = this.slider('d', -4, 4, 0.1, 0, (v) => this.p.d = v, 80);
      this.botao('Repor', () => { this.p = { a: 1, b: 1, c: 0, d: 0 }; for (const k in sl) { sl[k].value = this.p[k]; sl[k]._v.textContent = num(this.p[k], 2); } });
      const bh = this.botao('Reta horizontal', (b) => { this.kHoriz = this.kHoriz === null ? 1 : null; b.classList.toggle('on', this.kHoriz !== null); });
      if (this.kHoriz !== null) bh.classList.add('on');
      this.arrastar = ([, y]) => { if (this.kHoriz !== null) this.kHoriz = y; this.draw(); };
      this.desenha = () => {
        const { a, b, c: cc, d } = this.p, f0 = this.fBase;
        const f = (x) => a * f0(b * (x - cc)) + d;
        this.curva(f0, { cor: 'cinza', alpha: 0.35, lw: 2 });
        this.curva(f, { cor: 'azul', lw: 3 });
        let txt = `y = ${num(a, 2)}·f(${num(b, 2)}(x − ${num(cc, 2)})) + ${num(d, 2)}`.replace(/− −/g, '+ ').replace(/\+ −/g, '− ');
        if (this.kHoriz !== null) {
          const k = this.kHoriz; this.retaInf(0, k, { cor: 'laranja', lw: 2, dash: [7, 5] });
          // contar interseções
          const [xa, xb] = this.jan, N = 3000; let n = 0, ant = null, xs = [];
          for (let i = 0; i <= N; i++) {
            const x = xa + (xb - xa) * i / N, y = f(x) - k;
            if (!isFinite(y)) { ant = null; continue; }
            if (ant !== null && Math.sign(y) !== Math.sign(ant) && Math.abs(y - ant) < (this.jan[3] - this.jan[2])) { n++; xs.push(x); }
            if (y === 0) { n++; xs.push(x); }
            ant = y;
          }
          xs.forEach(x => this.ponto(x, k, { cor: 'laranja' }));
          txt += ` &nbsp;|&nbsp; a reta y = ${num(k, 2)} interseta o gráfico em <b>${n}</b> ponto${n === 1 ? '' : 's'}` + (n > 1 ? ' → <b class="red">não é injetiva</b>' : '');
        }
        this.info.innerHTML = `<b>${this.fam.split(':')[0]}</b> &nbsp; ${txt}`;
      };
    }

    /* ---------- modo: inversa ---------- */
    iniInversa() {
      const c = this.cfg;
      this.inv = INVERSAS[c.preset || 'Seno → arco-seno'];
      this.t = 0;
      const sel = this.seletor(Object.keys(INVERSAS), (v) => { this.inv = INVERSAS[v]; this.jan = this.inv.janela.slice(); this.t = 0; s.value = 0; });
      sel.value = c.preset || 'Seno → arco-seno';
      this.jan = this.inv.janela.slice();
      const s = this.slider('f → f⁻¹', 0, 1, 0.01, 0, (v) => this.t = v, 140);
      this.botao('▶ Refletir em y = x', () => { const t0 = this.t >= 0.99 ? 0 : this.t; this.animar(2200 * (1 - t0), (u) => { this.t = t0 + (1 - t0) * u; s.value = this.t; s._v.textContent = num(this.t, 2); }); }, 'primario');
      this.desenha = () => {
        const I = this.inv, f = compila(I.f), [d0, d1] = I.d, t = this.t;
        this.retaInf(1, 0, { cor: 'cinza', dash: [6, 5] });
        this.texto('y = x', this.jan[1] - 0.9, this.jan[1] - 0.9, { cor: 'cinza', font: '14px "IBM Plex Sans", system-ui, sans-serif' });
        if (t < 0.02) this.curva(f, { cor: 'cinza', alpha: 0.4, lw: 2 });          // função completa
        // restrição do domínio a sombreado
        const [X0] = this.px(d0, 0), [X1] = this.px(d1, 0);
        this.ctx.save(); this.ctx.fillStyle = `rgba(0,62,116,${0.07 * (1 - t)})`; this.ctx.fillRect(X0, 0, X1 - X0, this.H); this.ctx.restore();
        // pontos (x, f(x)) → (f(x), x)
        const lerp = (s) => { const y = f(s); return [(1 - t) * s + t * y, (1 - t) * y + t * s]; };
        this.param((s) => lerp(s)[0], (s) => lerp(s)[1], d0, d1, { cor: t > 0.98 ? 'verde' : 'azul', lw: 3.2 });
        const fmt = (x) => I.nome === 'exp' ? num(x, 2) : piTxt(x);
        if (t < 0.02) {
          this.texto(`${I.nome} restrito a [${fmt(d0)}, ${fmt(d1)}]`, d1, f(d1), { cor: 'azul', font: '600 15px "IBM Plex Sans", system-ui, sans-serif', fundo: true });
          this.info.innerHTML = `A função completa não é injetiva${I.nome === 'exp' ? ' (aqui é: eˣ já é injetiva)' : ''}. Restringimos o domínio a <b>[${fmt(d0)}, ${fmt(d1)}]</b>, onde é injetiva, e invertemos.`;
        } else if (t > 0.98) {
          const [a, b] = [f(d0), f(d1)];
          this.texto(I.inv, (f(d1) + f(d0)) / 2 + 0.4, d1 * 0.6, { cor: 'verde', font: '600 17px "IBM Plex Sans", system-ui, sans-serif', fundo: true });
          this.info.innerHTML = `<b class="green">${I.inv}</b>: domínio = contradomínio de ${I.nome} restrito, contradomínio = [${fmt(d0)}, ${fmt(d1)}]. O gráfico é o simétrico em relação à reta y = x.`;
        } else this.info.innerHTML = 'Cada ponto (x, y) do gráfico passa para (y, x): simetria em relação à reta y = x.';
      };
    }

    /* ---------- modo: secante → tangente ---------- */
    iniSecante() {
      const c = this.cfg;
      this.f = compila(c.f || 'x*x'); this.a = c.a ?? 1; this.h = c.h ?? 2;
      const s = this.slider('h', 0.01, 3, 0.01, this.h, (v) => this.h = v, 160);
      this.botao('▶ h → 0', () => { const h0 = this.h; this.animar(2600, (u) => { this.h = h0 + (0.001 - h0) * u; s.value = this.h; s._v.textContent = num(this.h, 3); }); }, 'primario');
      this.arrastar = ([x]) => { this.a = Math.round(x * 10) / 10; this.draw(); };
      this.desenha = () => {
        const f = this.f, a = this.a, h = this.h, fa = f(a), fb = f(a + h);
        const m = (fb - fa) / h, dm = (f(a + 1e-5) - f(a - 1e-5)) / 2e-5;
        this.curva(f, { cor: 'azul', lw: 3 });
        this.retaInf(m, fa - m * a, { cor: h < 0.02 ? 'verde' : 'laranja', lw: 2.2 });
        if (h >= 0.02) { this.reta(a, fa, a + h, fa, { cor: 'cinza', dash: [4, 4] }); this.reta(a + h, fa, a + h, fb, { cor: 'cinza', dash: [4, 4] }); this.ponto(a + h, fb, { cor: 'laranja' }); this.texto('a+h', a + h, this.jan[2], { cor: 'laranja', font: '14px "IBM Plex Sans", system-ui, sans-serif', dy: -4 }); }
        this.ponto(a, fa, { cor: 'azul' }); this.texto('a', a, this.jan[2], { cor: 'azul', font: '14px "IBM Plex Sans", system-ui, sans-serif', dy: -4 });
        this.info.innerHTML = h < 0.02
          ? `<b class="green">Reta tangente</b> em a = ${num(a, 2)}: declive f′(a) = ${num(dm, 3)}`
          : `Declive da secante: <b>[f(a+h) − f(a)]/h</b> = [${num(fb, 3)} − ${num(fa, 3)}]/${num(h, 2)} = <b class="orange">${num(m, 3)}</b> &nbsp; (arrasta para mudar a)`;
      };
    }

    /* ---------- modo: regra de Cauchy (zoom) ---------- */
    iniCauchy() {
      const c = this.cfg;
      this.f = compila(c.f); this.g = compila(c.g); this.a = c.a ?? 0;
      this.z = 1; const base = this.jan0.slice();
      const aplica = () => { const [x0, x1, y0, y1] = base, a = this.a, z = this.z; this.jan = [a + (x0 - a) * z, a + (x1 - a) * z, y0 * z, y1 * z]; };
      const s = this.slider('zoom', 0, 1, 0.01, 0, (v) => { this.z = Math.pow(0.02, v); aplica(); }, 160);
      this.botao('▶ Aproximar de a', () => { this.animar(3000, (u) => { this.z = Math.pow(0.02, u); s.value = u; s._v.textContent = num(u, 2); aplica(); }); }, 'primario');
      this.botao('Repor', () => { this.z = 1; s.value = 0; s._v.textContent = '0'; aplica(); });
      this.desenha = () => {
        const f = this.f, g = this.g, a = this.a, D = 1e-6;
        const df = (f(a + D) - f(a - D)) / (2 * D), dg = (g(a + D) - g(a - D)) / (2 * D);
        this.curva(f, { cor: 'azul', lw: 3 }); this.curva(g, { cor: 'laranja', lw: 3 });
        this.retaInf(df, -df * a, { cor: 'azul', dash: [6, 5], lw: 1.4 }); this.retaInf(dg, -dg * a, { cor: 'laranja', dash: [6, 5], lw: 1.4 });
        this.ponto(a, 0, { cor: 'cinza', r: 4 });
        const x = a + (this.jan[1] - a) * 0.5, r = f(x) / g(x);
        this.texto(c.rf || 'f', x, f(x), { cor: 'azul' }); this.texto(c.rg || 'g', x, g(x), { cor: 'laranja', dy: 16 });
        this.info.innerHTML = `Em x = ${num(x, 4)}: &nbsp; f(x)/g(x) = <b>${num(r, 4)}</b> &nbsp;&nbsp;|&nbsp;&nbsp; f′(a)/g′(a) = <b class="green">${num(df / dg, 4)}</b>. &nbsp;Ao aproximar de a, cada curva fica praticamente igual à sua reta tangente (a tracejado).`;
      };
    }

    /* ---------- modo: polinómio de Taylor ---------- */
    iniTaylor() {
      const c = this.cfg;
      const fact = (k) => { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; };
      // cada função: expressão, k-ésima derivada em a, domínio admissível para a, a fixo (opcional), TeX
      const F = {
        'eˣ': { f: (x) => Math.exp(x), d: (k, a) => Math.exp(a), tex: 'e^x', jan: [-4, 4, -2, 8] },
        'sin x': { f: Math.sin, d: (k, a) => Math.sin(a + k * Math.PI / 2), tex: '\\sin x', jan: [-7, 7, -3, 3] },
        'cos x': { f: Math.cos, d: (k, a) => Math.cos(a + k * Math.PI / 2), tex: '\\cos x', jan: [-7, 7, -3, 3] },
        'ln x': { f: (x) => Math.log(x), d: (k, a) => k === 0 ? Math.log(a) : (k % 2 ? 1 : -1) * fact(k - 1) / a ** k, tex: '\\ln x', jan: [-1, 5, -3, 3], amin: 0.2, a0: 1 },
        '√x': { f: (x) => Math.sqrt(x), d: (k, a) => { let p = 1; for (let j = 0; j < k; j++) p *= (0.5 - j); return p * a ** (0.5 - k); }, tex: '\\sqrt x', jan: [-1, 9, -1.5, 4], amin: 0.3, a0: 1 },
        '1/(1−x)': { f: (x) => 1 / (1 - x), d: (k, a) => fact(k) / (1 - a) ** (k + 1), tex: '\\frac{1}{1-x}', jan: [-3, 3, -3, 6], amax: 0.7, a0: 0 },
        'arctan x': { f: Math.atan, d: (k) => k % 2 ? fact(k) * ((k - 1) / 2 % 2 ? -1 : 1) / k : 0, tex: '\\arctan x', jan: [-3, 3, -2.5, 2.5], fixo: 0 },
        'e^(−x²)': { f: (x) => Math.exp(-x * x), d: (k) => k % 2 ? 0 : fact(k) * ((k / 2) % 2 ? -1 : 1) / fact(k / 2), tex: 'e^{-x^2}', jan: [-3.5, 3.5, -1.5, 2], fixo: 0 }
      };
      this.T = F; this.fn = c.funcao || 'eˣ'; this.n = c.n ?? 1; this.xt = c.x ?? null;
      const ini = (nome) => { const o = F[nome]; this.jan = (c.janela || o.jan).slice(); this.a = o.fixo ?? (c.a ?? o.a0 ?? 0); };
      ini(this.fn);
      const sel = this.seletor(c.funcoes || Object.keys(F), (v) => { this.fn = v; c.janela = null; ini(v); sa.value = this.a; sa._v.textContent = num(this.a, 2); sa.disabled = F[v].fixo != null; });
      sel.value = this.fn;
      const sn = this.slider('grau n', 0, 15, 1, this.n, (v) => this.n = v, 120);
      const sa = this.slider('a', -3, 4, 0.1, this.a, (v) => { const o = F[this.fn]; this.a = Math.min(o.amax ?? 99, Math.max(o.amin ?? -99, v)); }, 100);
      sa.disabled = F[this.fn].fixo != null;
      if (c.fixoA) sa.parentElement.hidden = true;  // fixoA: centro fixo (ex. a = 0 nos slides de Mac-Laurin)
      this.botao('▶ Aumentar o grau', () => {
        clearTimeout(this.tim);
        let k = 0; const passo = () => { this.n = k; sn.value = k; sn._v.textContent = k; this.draw(); if (k++ < 12) this.tim = setTimeout(passo, 650); };
        passo();
      }, 'primario');
      if (!c.semComparar) this.arrastar = ([x]) => { this.xt = x; this.draw(); };  // semComparar: sem ponto de teste nem erro
      this.desenha = () => {
        const o = F[this.fn], a = this.a, n = this.n;
        const cs = []; for (let k = 0; k <= n; k++) cs.push(o.d(k, a) / fact(k));
        const P = (x) => { let s = 0, p = 1; for (let k = 0; k <= n; k++) { s += cs[k] * p; p *= (x - a); } return s; };
        this.curva(o.f, { cor: 'azul', lw: 3.2 });
        this.curva(P, { cor: 'laranja', lw: 2.6 });
        this.ponto(a, o.f(a), { cor: 'azul', r: 5 });
        this.texto('a', a, this.jan[2], { cor: 'azul', font: '15px ' + FONTE, dy: -4 });
        let txt = '';
        if (this.xt != null) {
          const x = this.xt, fx = o.f(x), px = P(x);
          this.vertical(x, { cor: 'cinza', dash: [3, 4], lw: 1 });
          if (isFinite(fx)) this.ponto(x, fx, { cor: 'azul', r: 4 });
          this.ponto(x, px, { cor: 'laranja', r: 4 });
          txt = ` &nbsp;|&nbsp; x = ${num(x, 3)}: f(x) = <b class="blue">${num(fx, 6)}</b>, P<sub>${n}</sub>(x) = <b class="orange">${num(px, 6)}</b>, erro = ${num(Math.abs(fx - px), 6)}`;
          if (c.mult) txt += ` &nbsp;|&nbsp; ${c.mult}·P<sub>${n}</sub>(x) = <b>${num(c.mult * px, 6)}</b>`;
        }
        // expressão do polinómio (TeX)
        const v = (k) => k === 0 ? '' : (a === 0 ? 'x' : `(x${a > 0 ? '-' : '+'}${num(Math.abs(a), 2).replace(',', '{,}')})`) + (k > 1 ? `^{${k}}` : '');
        let tx = '', termos = 0;
        cs.forEach((cc, k) => {
          if (Math.abs(cc) < 1e-12 || termos > 6) return;
          termos++;
          const neg = cc < 0, ab = Math.abs(cc);
          const co = (Math.abs(ab - 1) < 1e-12 && k > 0) ? '' : num(ab, 4).replace(',', '{,}');
          tx += (neg ? '-' : (tx ? '+' : '')) + co + v(k);
        });
        if (termos > 6 && cs.slice(0).filter(x => Math.abs(x) > 1e-12).length > 7) tx += '+\\cdots';
        const exprTeX = `\\(f(x)=${o.tex}\\) &nbsp; \\(P_{${n}}(x)=${tx || '0'}\\)`;
        if (!this.ex || !this.ex.isConnected) { this.info.innerHTML = '<div class="tx-expr"></div><div class="tx-val"></div>'; this.ex = this.info.querySelector('.tx-expr'); this.vl = this.info.querySelector('.tx-val'); }
        if (exprTeX !== this.exprAnt) {
          this.exprAnt = exprTeX; clearTimeout(this.texT);
          this.texT = setTimeout(() => { if (window.SLIDES) SLIDES.setTeX(this.ex, `<div class="tx-lin"><span class="tx-cor" style="background:var(--blue)"></span>${exprTeX.split(' &nbsp; ')[0]}</div><div class="tx-lin"><span class="tx-cor" style="background:var(--accent)"></span>${exprTeX.split(' &nbsp; ')[1]}</div>`); else this.ex.textContent = exprTeX; }, 160);
        }
        this.vl.innerHTML = c.semComparar ? '' : (txt ? txt.replace(/^ &nbsp;\|&nbsp; /, '') : '<span class="muted">Clica no gráfico para escolher um x e comparar f(x) com P<sub>n</sub>(x).</span>');
      };
    }

    /* ---------- modo: limite num ponto ---------- */
    iniLimite() {
      const c = this.cfg;
      this.f = compila(c.f); this.a = c.a; this.L = c.L; this.x = c.x0 ?? (this.a + 1.5);
      this.arrastar = ([x]) => { this.x = x; this.draw(); };
      this.botao('▶ x → a⁻', () => { const x0 = this.a - 1.5; this.animar(2500, (u) => { this.x = x0 + (this.a - 1e-4 - x0) * u; }); });
      this.botao('▶ x → a⁺', () => { const x0 = this.a + 1.5; this.animar(2500, (u) => { this.x = x0 + (this.a + 1e-4 - x0) * u; }); });
      this.desenha = () => {
        const f = this.f, a = this.a, x = this.x, y = f(x);
        this.curva(f, { cor: 'azul', lw: 3 });
        if (this.L != null) { this.ponto(a, this.L, { aberto: true, cor: 'azul', r: 6 }); this.reta(this.jan[0], this.L, a, this.L, { cor: 'verde', dash: [4, 4] }); }
        if (c.fa != null) this.ponto(a, c.fa, { cor: 'vermelho' });
        this.vertical(a, { cor: 'cinza', dash: [4, 4], lw: 1 });
        if (isFinite(y)) { this.reta(x, 0, x, y, { cor: 'laranja', dash: [3, 3] }); this.ponto(x, y, { cor: 'laranja' }); this.ponto(x, 0, { cor: 'laranja', r: 3.5 }); }
        this.info.innerHTML = `x = ${num(x, 4)} &nbsp; → &nbsp; f(x) = <b class="orange">${num(y, 4)}</b>` + (this.L != null ? ` &nbsp;|&nbsp; quando x → ${num(a, 2)}, f(x) → <b class="green">${num(this.L, 3)}</b>` : '') + ' &nbsp; (arrasta o ponto)';
      };
    }

    /* ---------- modo: derivadas, monotonia e concavidade ---------- */
    iniDerivadas() {
      const c = this.cfg;
      this.f = compila(c.f); this.df = compila(c.df); this.d2f = compila(c.d2f);
      this.ver = { d1: false, d2: false, mono: true, conc: false };
      const tog = (k, txt) => { const b = this.botao(txt, (bb) => { this.ver[k] = !this.ver[k]; bb.classList.toggle('on', this.ver[k]); }); if (this.ver[k]) b.classList.add('on'); };
      tog('mono', 'Monotonia'); tog('conc', 'Concavidades'); tog('d1', "f′"); tog('d2', "f″");
      this.desenha = () => {
        const { f, df, d2f } = this, [xa, xb] = this.jan, N = 1200;
        if (this.ver.d1) this.curva(df, { cor: 'laranja', lw: 1.8, dash: [6, 4] });
        if (this.ver.d2) this.curva(d2f, { cor: 'roxo', lw: 1.8, dash: [2, 4] });
        if (this.ver.mono || this.ver.conc) {
          const g = this.ver.mono ? df : d2f;
          let ini = xa, s0 = Math.sign(g(xa));
          const seg = (x0, x1, s) => this.curva(f, { de: x0, ate: x1, cor: this.ver.mono ? (s > 0 ? 'verde' : 'vermelho') : (s > 0 ? 'teal' : 'ouro'), lw: 3.4 });
          const marcas = [];
          for (let i = 1; i <= N; i++) { const x = xa + (xb - xa) * i / N, s = Math.sign(g(x)); if (s !== s0 && s !== 0) { seg(ini, x, s0); marcas.push(x); ini = x; s0 = s; } }
          seg(ini, xb, s0);
          marcas.forEach(x => this.ponto(x, f(x), { cor: this.ver.mono ? 'azul' : 'roxo', r: 5.5 }));
          this.info.innerHTML = this.ver.mono
            ? `<span class="green">■ f′ &gt; 0: crescente</span> &nbsp; <span class="red">■ f′ &lt; 0: decrescente</span> &nbsp; ● extremos: x ≈ ${marcas.map(x => num(x, 2)).join('; ') || '—'}`
            : `<span style="color:var(--teal)">■ f″ &gt; 0: concavidade para cima</span> &nbsp; <span style="color:var(--gold)">■ f″ &lt; 0: para baixo</span> &nbsp; ● inflexão: x ≈ ${marcas.map(x => num(x, 2)).join('; ') || '—'}`;
        } else { this.curva(f, { cor: 'azul', lw: 3 }); this.info.innerHTML = ''; }
      };
    }

    /* ---------- modo: simples (com assíntotas) ---------- */
    iniSimples() {
      const c = this.cfg, fs = (c.funcoes || [{ expr: c.f || 'x' }]).map(o => ({ ...o, fn: compila(o.expr) }));
      this.verAss = c.assintotasVisiveis ?? true;
      if (c.assintotas) { const b = this.botao('Assíntotas', (bb) => { this.verAss = !this.verAss; bb.classList.toggle('on', this.verAss); }); if (this.verAss) b.classList.add('on'); }
      this.desenha = () => {
        if (c.assintotas && this.verAss) c.assintotas.forEach(a => {
          if (a.x != null) { this.vertical(a.x, { cor: 'vermelho', dash: [7, 5], lw: 1.8 }); this.texto(a.rotulo || `x = ${num(a.x)}`, a.x, this.jan[3], { cor: 'vermelho', font: '600 14px "IBM Plex Sans", system-ui, sans-serif', dy: 18, fundo: true }); }
          else { this.retaInf(a.m || 0, a.b || 0, { cor: 'vermelho', dash: [7, 5], lw: 1.8 }); const xl = this.jan[0] + 0.3; this.texto(a.rotulo || '', xl, (a.m || 0) * xl + (a.b || 0), { cor: 'vermelho', font: '600 14px "IBM Plex Sans", system-ui, sans-serif', fundo: true }); }
        });
        fs.forEach(o => { this.curva(o.fn, { cor: o.cor, lw: o.lw || 3, dash: o.dash, de: o.de, ate: o.ate }); if (o.rotulo) this.texto(o.rotulo, o.rx, o.fn(o.rx), { cor: o.cor, fundo: true }); });
        (c.pontos || []).forEach(p => this.ponto(p.x, p.y, { cor: p.cor, aberto: p.aberto }));
        if (c.info) this.info.innerHTML = c.info;
      };
    }
  }

  window.Grafico = Grafico;
  window.piTxt = piTxt;
  function init() { document.querySelectorAll('.grafico').forEach(el => { if (!el._g) el._g = new Grafico(el); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
