/* Círculo trigonométrico interativo ligado aos gráficos do seno e do cosseno.
 * Uso: <div class="circulo-trig" data-config='{"mostrar":["sin","cos"]}'></div>
 * Arrasta o ponto P no círculo (cola-se aos ângulos notáveis) ou carrega em ▶.
 */
(function () {
  const CV = (n, d) => { try { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; } catch (e) { return d; } };
  const FONTE = '"IBM Plex Sans", system-ui, sans-serif';
  const MAPA = { azul: '--blue', verde: '--green', vermelho: '--red', roxo: '--purple', cinza: '--axis', laranja: '--accent' };
  const C = new Proxy({}, { get: (_, k) => (k in MAPA ? CV(MAPA[k], '#1F4E8C') : undefined) });
  const NOT = []; for (let k = 0; k <= 24; k++) NOT.push(k * Math.PI / 12);
  const NOTAVEIS = [0, 1, 2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24].map(k => k * Math.PI / 12); // múltiplos de π/6 e π/4
  function piTxt(x) {
    for (const q of [1, 2, 3, 4, 6]) { const p = Math.round(x / Math.PI * q); if (Math.abs(p * Math.PI / q - x) < 1e-6) { if (p === 0) return '0'; return (p === 1 ? '' : p) + 'π' + (q === 1 ? '' : '/' + q); } }
    return (Math.round(x * 100) / 100).toString().replace('.', ',');
  }
  const EXATO = { // valores exatos de sin para múltiplos de π/12 usados (π/6, π/4, π/3...)
    0: '0', 1: '', 2: '1/2', 3: '√2/2', 4: '√3/2', 6: '1'
  };
  function exatoSin(k) { // k = ângulo / (π/12), devolve texto exato de sin
    const m = ((k % 24) + 24) % 24, sgn = m > 12 ? -1 : 1, r = m > 12 ? m - 12 : m, q = r > 6 ? 12 - r : r;
    const t = EXATO[q]; if (t === undefined || t === '') return null;
    return (sgn < 0 && t !== '0' ? '−' : '') + t;
  }
  const n2 = (x) => (Math.abs(x) < 5e-10 ? '0' : (Math.round(x * 1000) / 1000).toString()).replace('-', '−').replace('.', ',');

  class Circulo {
    constructor(el) {
      this.el = el; const cfg = JSON.parse(el.dataset.config || '{}');
      this.ver = new Set(cfg.mostrar || ['sin']); this.th = cfg.angulo ?? Math.PI / 6;
      this.W = 860; this.H = 340; this.R = 120; this.cx = 160; this.cy = 170;
      this.gx0 = 340; this.gx1 = 840; // eixo do gráfico: θ ∈ [0, 2π]
      el.classList.add('widget'); el.setAttribute('data-prevent-swipe', '');
      const cv = this.cv = document.createElement('canvas'); const dpr = Math.max(2, window.devicePixelRatio || 1);
      cv.width = this.W * dpr; cv.height = this.H * dpr; this.c = cv.getContext('2d'); this.c.setTransform(dpr, 0, 0, dpr, 0, 0);
      el.appendChild(cv);
      const ctrl = document.createElement('div'); ctrl.className = 'ctrl'; el.appendChild(ctrl);
      const mk = (txt, fn, on, cls = '') => { const b = document.createElement('button'); b.className = 'btn ' + cls + (on ? ' on' : ''); b.textContent = txt; b.addEventListener('click', () => fn(b)); ctrl.appendChild(b); return b; };
      mk('▶ Dar uma volta', () => this.volta(), false, 'primario');
      for (const [k, t] of [['sin', 'Seno'], ['cos', 'Cosseno'], ['tan', 'Tangente']]) mk(t, (b) => { this.ver.has(k) ? this.ver.delete(k) : this.ver.add(k); b.classList.toggle('on'); this.draw(); }, this.ver.has(k));
      this.info = document.createElement('div'); this.info.className = 'info'; el.appendChild(this.info);
      const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * this.W, (e.clientY - r.top) / r.height * this.H]; };
      let ativo = false;
      const mover = (e) => {
        const [X, Y] = pos(e); let th;
        if (X < this.gx0 - 20) th = Math.atan2(this.cy - Y, X - this.cx);
        else th = (X - this.gx0) / (this.gx1 - this.gx0) * 2 * Math.PI;
        th = ((th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        for (const a of NOTAVEIS) if (Math.abs(a - th) < 0.045) th = a;
        this.th = th; this.draw();
      };
      cv.addEventListener('pointerdown', (e) => { ativo = true; cv.setPointerCapture(e.pointerId); mover(e); e.preventDefault(); e.stopPropagation(); });
      cv.addEventListener('pointermove', (e) => { if (ativo) mover(e); });
      cv.addEventListener('pointerup', () => ativo = false); cv.addEventListener('pointercancel', () => ativo = false);
      this.draw();
    }
    volta() {
      if (this.raf) cancelAnimationFrame(this.raf);
      const t0 = performance.now(), dur = 6000;
      const st = (now) => { const u = Math.min(1, (now - t0) / dur); this.th = u * 2 * Math.PI * 0.9999; this.draw(); if (u < 1) this.raf = requestAnimationFrame(st); };
      this.raf = requestAnimationFrame(st);
    }
    gp(t, y) { return [this.gx0 + t / (2 * Math.PI) * (this.gx1 - this.gx0), this.cy - y * this.R]; }
    linha(x1, y1, x2, y2, cor, lw = 2, dash = null) { const c = this.c; c.save(); c.strokeStyle = cor; c.lineWidth = lw; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore(); }
    txt(t, x, y, cor, font = '600 15px "IBM Plex Sans", system-ui, sans-serif') { const c = this.c; c.save(); c.fillStyle = cor; c.font = font; c.fillText(t, x, y); c.restore(); }
    draw() {
      const c = this.c, { W, H, R, cx, cy } = this, th = this.th;
      c.fillStyle = CV('--surface', '#fff'); c.fillRect(0, 0, W, H);
      // eixos do círculo
      this.linha(cx - R - 20, cy, cx + R + 20, cy, C.cinza, 1.2); this.linha(cx, cy - R - 20, cx, cy + R + 20, C.cinza, 1.2);
      c.save(); c.strokeStyle = CV('--ink', '#333'); c.lineWidth = 1.6; c.beginPath(); c.arc(cx, cy, R, 0, 2 * Math.PI); c.stroke(); c.restore();
      // marcas dos ângulos notáveis
      NOTAVEIS.forEach(a => { const x = cx + R * Math.cos(a), y = cy - R * Math.sin(a); c.fillStyle = CV('--axis', '#c9d2df'); c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill(); });
      const px = cx + R * Math.cos(th), py = cy - R * Math.sin(th);
      // arco do ângulo
      c.save(); c.strokeStyle = C.azul; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, 26, 0, -th, true); c.stroke(); c.restore();
      this.linha(cx, cy, px, py, C.azul, 2.2);
      if (this.ver.has('cos')) { this.linha(cx, cy, px, cy, C.verde, 5); this.linha(px, py, px, cy, C.verde, 1, [3, 3]); }
      if (this.ver.has('sin')) { this.linha(px, cy, px, py, C.vermelho, 5); }
      if (this.ver.has('tan') && Math.abs(Math.cos(th)) > 0.02) {
        const t = Math.tan(th), ty = cy - R * t;
        this.linha(cx + R, cy - R * 2.2, cx + R, cy + R * 2.2, CV('--axis', '#bbb'), 1);
        if (Math.abs(t) < 2.3) { this.linha(cx + R, cy, cx + R, ty, C.roxo, 5); this.linha(cx, cy, cx + R, ty, C.roxo, 1, [4, 4]); }
      }
      c.fillStyle = C.azul; c.beginPath(); c.arc(px, py, 7, 0, 2 * Math.PI); c.fill();
      this.txt('P', px + 9, py - 8, C.azul, 'italic 700 17px "Times New Roman", serif');
      this.txt('1', cx + R + 4, cy + 16, CV('--muted', '#6b7480'), '13px ' + FONTE); this.txt('−1', cx - R - 22, cy + 16, CV('--muted', '#6b7480'), '13px ' + FONTE);
      // gráfico
      const [g0x, g0y] = this.gp(0, 0);
      this.linha(this.gx0 - 4, cy, this.gx1 + 6, cy, C.cinza, 1.2); this.linha(this.gx0, cy - R - 10, this.gx0, cy + R + 10, C.cinza, 1.2);
      for (let k = 1; k <= 4; k++) { const [X] = this.gp(k * Math.PI / 2, 0); this.linha(X, cy - 4, X, cy + 4, C.cinza, 1); this.txt(piTxt(k * Math.PI / 2), X - 10, cy + 20, CV('--muted', '#6b7480'), '13px ' + FONTE); }
      this.txt('1', this.gx0 - 14, cy - R + 4, CV('--muted', '#6b7480'), '13px ' + FONTE); this.txt('−1', this.gx0 - 20, cy + R + 4, CV('--muted', '#6b7480'), '13px ' + FONTE);
      this.linha(this.gx0 - 4, cy - R, this.gx1, cy - R, CV('--grid', '#eceff3'), 1); this.linha(this.gx0 - 4, cy + R, this.gx1, cy + R, CV('--grid', '#eceff3'), 1);
      const plot = (f, cor, ate, lw, dash) => { c.save(); c.strokeStyle = cor; c.lineWidth = lw; if (dash) c.setLineDash(dash); c.beginPath(); for (let i = 0; i <= 400; i++) { const t = ate * i / 400; const y = f(t); if (Math.abs(y) > 2.6) { c.stroke(); c.beginPath(); continue; } const [X, Y] = this.gp(t, y); i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); c.restore(); };
      const fs = { sin: [Math.sin, C.vermelho], cos: [Math.cos, C.verde], tan: [Math.tan, C.roxo] };
      for (const k of ['sin', 'cos', 'tan']) if (this.ver.has(k)) { plot(fs[k][0], fs[k][1] + '33', 2 * Math.PI, 2); plot(fs[k][0], fs[k][1], th, 3.2); }
      for (const k of ['sin', 'cos']) if (this.ver.has(k)) {
        const y = fs[k][0](th), [X, Y] = this.gp(th, y);
        const ox = k === 'sin' ? px : px, oy = k === 'sin' ? py : cy - R * Math.cos(th);
        if (k === 'sin') this.linha(px, py, X, Y, C.vermelho, 1, [4, 4]);
        c.fillStyle = fs[k][1]; c.beginPath(); c.arc(X, Y, 5.5, 0, 7); c.fill();
      }
      // informação
      const k = Math.round(th / (Math.PI / 12)), notavel = Math.abs(k * Math.PI / 12 - th) < 1e-9;
      const sx = notavel ? exatoSin(k) : null, cxx = notavel ? exatoSin(k + 6) : null;
      const grau = Math.round(th * 180 / Math.PI);
      let s = `θ = <b>${piTxt(th)}</b> rad (${grau}°)`;
      if (this.ver.has('sin')) s += ` &nbsp; <span class="red">sin θ = ${sx ?? n2(Math.sin(th))}</span>`;
      if (this.ver.has('cos')) s += ` &nbsp; <span class="green">cos θ = ${cxx ?? n2(Math.cos(th))}</span>`;
      if (this.ver.has('tan')) s += ` &nbsp; <span class="purple">tan θ = ${Math.abs(Math.cos(th)) < 1e-9 ? 'não definida' : n2(Math.tan(th))}</span>`;
      this.info.innerHTML = s + ' &nbsp; <span class="muted">(arrasta P)</span>';
    }
  }
  function init() { document.querySelectorAll('.circulo-trig').forEach(el => { if (!el._c) el._c = new Circulo(el); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
