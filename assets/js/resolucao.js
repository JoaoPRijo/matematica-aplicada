/* Resolução passo a passo para os exercícios aleatórios mais extensos (sem escolha múltipla).
 *   Resolucao(el, { novo: 'Novo exercício', gerar: () => ({ enunciado, fases }) })
 *   fases: [{ titulo, linhas, resumo }]; cada linha é html, ou { k: rótulo, html, fin: true }, ou { grafico: config }.
 * O aluno tenta no caderno; cada clique em "Passo seguinte" mostra mais uma linha da resolução.
 * As fases já vistas podem ser revisitadas pela barra de fases.
 */
(function () {
  const tex = (el) => (window.renderMathInElement ? renderMathInElement(el) : null);

  function Resolucao(el, cfg) {
    el.classList.add('diag-ex', 'rs');
    el.innerHTML = `<div class="dx-esq"><div class="dx-tam"><button class="btn primario" data-nova>${cfg.novo || 'Novo exercício'} ↻</button></div><div class="dx-mat"></div><div class="dx-resumo"></div></div>
      <div class="dx-dir"><div class="dx-fases"></div><div class="dx-passo rs-corpo"></div>
      <div class="rs-ctrl"><button class="btn primario" data-seg></button><button class="btn" data-fase>Mostrar a fase toda</button></div></div>`;
    const $ = (s) => el.querySelector(s), corpo = $('.rs-corpo'), bSeg = $('[data-seg]'), bFase = $('[data-fase]');
    let ex, vista = 0, maxF = 0, paineis = [], k = [], resumos = [];

    const linhaHTML = (l) => {
      if (typeof l === 'string') l = { html: l };
      if (l.grafico) return `<div class="xstep rs-gl"><div class="grafico rs-g" data-config='${JSON.stringify(l.grafico).replace(/'/g, '&#39;')}'></div></div>`;
      return `<div class="xstep${l.fin ? ' fin' : ''}">${l.k ? `<span class="xs-k">${l.k}</span>` : ''}${l.html}</div>`;
    };
    function barra() {
      $('.dx-fases').innerHTML = ex.fases.map((f, i) => {
        const feito = k[i] >= f.linhas.length, nav = i <= maxF;
        return `<span class="dx-f ${feito ? 'feito' : i === maxF ? 'atual' : ''}${nav ? ' nav' : ''}${i === vista ? ' vista' : ''}" ${nav ? `data-f="${i}" role="button" tabindex="0" title="Ver este passo"` : ''}>${i + 1}. ${f.titulo}</span>`;
      }).join('');
    }
    function painel(f) {
      if (!paineis[f]) {
        const p = document.createElement('div'); p.className = 'rs-painel';
        p.innerHTML = `<div class="dx-q"><b>${f + 1}. ${ex.fases[f].titulo}</b></div><div class="xsteps">${ex.fases[f].linhas.map(linhaHTML).join('')}</div>`;
        corpo.appendChild(p); paineis[f] = p; tex(p);
      }
      return paineis[f];
    }
    function atualiza(scroll) {
      const p = painel(vista), xs = p.querySelectorAll(':scope > .xsteps > .xstep'), n = k[vista];
      xs.forEach((x, i) => { x.classList.toggle('on', i < n); x.classList.toggle('last', i === n - 1 && !x.classList.contains('fin')); });
      xs.forEach((x, i) => {
        if (i < n) { const g = x.querySelector('.rs-g'); if (g && !g._g && window.Grafico) { g._g = new window.Grafico(g); } }
      });
      paineis.forEach((q, i) => { if (q) q.hidden = i !== vista; });
      const fim = n >= xs.length, ultima = vista === ex.fases.length - 1;
      bFase.disabled = fim;
      bSeg.textContent = !fim ? 'Passo seguinte ▸' : ultima ? `${cfg.novo || 'Novo exercício'} ↻` : `Seguinte: ${ex.fases[vista + 1].titulo} →`;
      barra();
      if (scroll && n > 0) { const l = xs[n - 1]; try { l.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } }
    }
    function conclui(f) {
      if (resumos[f] || !ex.fases[f].resumo) return;
      resumos[f] = true;
      const d = document.createElement('div'); d.innerHTML = ex.fases[f].resumo; $('.dx-resumo').appendChild(d); tex(d);
    }
    function seguinte() {
      const n = ex.fases[vista].linhas.length;
      if (k[vista] < n) { k[vista]++; if (k[vista] >= n) conclui(vista); atualiza(true); return; }
      if (vista === ex.fases.length - 1) { nova(); return; }
      vista++; maxF = Math.max(maxF, vista); atualiza(false);
    }
    function faseToda() { k[vista] = ex.fases[vista].linhas.length; conclui(vista); atualiza(true); }
    function nova() {
      ex = cfg.gerar(); vista = 0; maxF = 0; paineis = []; resumos = []; k = ex.fases.map(() => 0); corpo.innerHTML = '';
      $('.dx-mat').innerHTML = ex.enunciado; $('.dx-resumo').innerHTML = ''; tex($('.dx-mat'));
      atualiza(false);
    }
    bSeg.addEventListener('click', seguinte);
    bFase.addEventListener('click', faseToda);
    $('[data-nova]').addEventListener('click', nova);
    const ir = (e) => { const c = e.target.closest('[data-f]'); if (c) { vista = +c.dataset.f; atualiza(false); } };
    $('.dx-fases').addEventListener('click', ir);
    $('.dx-fases').addEventListener('keydown', (e) => { if (e.key === 'Enter') { ir(e); e.preventDefault(); } });
    nova();
    return { nova };
  }
  /* escolhe um elemento aleatório de B, diferente do último */
  Resolucao.sorteio = (B) => { let ult = -1; return () => { let i; do { i = Math.floor(Math.random() * B.length); } while (i === ult && B.length > 1); ult = i; return B[i]; }; };
  window.Resolucao = Resolucao;
})();
