/* Exercício guiado: estudo completo de uma função  <div class="estudo-guiado"></div>
 * Usa window.ESTUDO_BANCO (estudo-banco.js, gerado com sympy por tools/estudo-banco.py).
 * Passos: domínio, continuidade, zeros, assíntotas (verticais e não verticais, com a regra de Cauchy),
 * 1.ª derivada e monotonia, 2.ª derivada e concavidades, esboço e contradomínio.
 */
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tex = (el) => { if (window.renderMathInElement) return renderMathInElement(el, window.KATEX_OPTS || {}); };
  const M = (t) => `\\(${t}\\)`;

  function escolha(box, pergunta, opcoes, certo, aoAcertar, opts = {}) {
    const ops = shuffle(opcoes), iCerto = ops.indexOf(certo);
    box.innerHTML = `<div class="dx-q">${pergunta}</div>
      <div class="dx-opts" style="grid-template-columns:repeat(${opts.colunas || 1},1fr)">${ops.map((o, i) => `<div class="opt" data-i="${i}">${o}</div>`).join('')}</div>
      <div class="dx-fb"></div>
      <div class="dx-ajudas">${(opts.ajudas || []).map((a, i) => `<button class="btn dx-aj" data-a="${i}">💡 ${a.rotulo}</button>`).join(' ')}</div>
      <div class="dx-ajuda-txt"></div><div class="dx-seg"></div>`;
    tex(box);
    let feito = false;
    box.querySelectorAll('.opt').forEach(o => o.addEventListener('click', () => {
      if (feito) return; const i = +o.dataset.i, fb = box.querySelector('.dx-fb');
      if (i === iCerto) { o.classList.add('certo'); feito = true; fb.innerHTML = '<b class="green">Certo!</b> ' + (opts.explica || ''); tex(fb); aoAcertar(box); }
      else { o.classList.add('errado'); fb.innerHTML = '<b class="red">Não.</b> ' + (opts.dicaErro || 'Tenta outra vez ou usa uma ajuda.'); tex(fb); }
    }));
    box.querySelectorAll('.dx-aj').forEach(b => b.addEventListener('click', () => { const t = box.querySelector('.dx-ajuda-txt'); t.innerHTML = opts.ajudas[+b.dataset.a].html; tex(t); }));
  }
  function seguinte(box, txt, fn) { const s = box.querySelector('.dx-seg'); s.innerHTML = `<button class="btn primario">${txt} →</button>`; s.querySelector('button').addEventListener('click', () => { s.innerHTML = ''; fn(); }); }
  const semExtremos = (t) => t.split('. ')[0] + '. Não tem extremos.';
  const semInflexao = (t) => t.split('. ')[0] + '. Não tem pontos de inflexão.';
  const lista = (xs) => xs.length ? '<ul style="margin:.3em 0">' + xs.map(t => `<li>${t}</li>`).join('') + '</ul>' : '';

  function EstudoGuiado(el) {
    el.classList.add('diag-ex');
    el.innerHTML = `<div class="dx-esq"><div class="dx-tam"><button class="btn primario" data-nova>Nova função ↻</button></div><div class="dx-mat"></div><div class="dx-resumo"></div></div>
      <div class="dx-dir"><div class="dx-fases"></div><div class="dx-passo"></div></div>`;
    const $ = (s) => el.querySelector(s), B = window.ESTUDO_BANCO || [];
    let it, ult = -1, maxFase = 0, paineis = []; const resumo = [];
    const passos = $('.dx-passo');
    function mostra(f) {
      paineis.forEach((p, i) => { if (p) p.hidden = i !== f; });
      $('.dx-fases').querySelectorAll('.dx-f').forEach((c, i) => c.classList.toggle('vista', i === f));
      if (paineis[f]) { const g = paineis[f].querySelector('.grafico'); if (g && g._g) g._g.draw(); }
    }
    /* cada fase tem o seu painel; as subperguntas da mesma fase acumulam-se no mesmo painel */
    function painel(f) {
      if (!paineis[f]) { const p = document.createElement('div'); p.className = 'dx-painel'; passos.appendChild(p); paineis[f] = p; }
      maxFase = Math.max(maxFase, f); barra(f); mostra(f);
      const sub = document.createElement('div'); sub.className = 'dx-sub'; paineis[f].appendChild(sub);
      return sub;
    }
    const FASES = ['Domínio', 'Continuidade', 'Zeros', 'Assíntotas', "f′ e monotonia", "f″ e concavidades", 'Esboço', 'Contradomínio'];
    const barra = (f) => {
      $('.dx-fases').innerHTML = FASES.map((t, i) => `<span class="dx-f ${i < f ? 'feito' : i === f ? 'atual' : ''}${paineis[i] ? ' nav' : ''}" ${paineis[i] ? `data-f="${i}" role="button" tabindex="0" title="Ver este passo"` : ''}>${i + 1}. ${t}</span>`).join('');
    };
    const regista = (r) => { resumo.push(r); $('.dx-resumo').innerHTML = resumo.map(x => `<div>${x}</div>`).join(''); tex($('.dx-resumo')); };

    function nova() {
      let i; do { i = rnd(0, B.length - 1); } while (i === ult && B.length > 1); ult = i; it = B[i]; resumo.length = 0; paineis = []; maxFase = 0; passos.innerHTML = '';
      $('.dx-mat').innerHTML = `<p>Faz o estudo completo da função</p><p class="center" style="font-size:1.2em">${M('f(x)=' + it.f)}</p>`;
      $('.dx-resumo').innerHTML = ''; tex($('.dx-mat')); passoDominio();
    }
    function passoDominio() {
      const box = painel(0);
      escolha(box, '<b>1.</b> Qual é o domínio de \\(f\\)?', it.Dops.map(M), M(it.D), (b) => { regista(`\\(D_f=${it.D}\\)`); seguinte(b, 'Continuidade', passoCont); }, {
        colunas: 2, ajudas: [{ rotulo: 'O que procurar?', html: 'Denominadores não nulos, argumentos do logaritmo positivos e radicandos (de índice par) não negativos. A exponencial e o arco-tangente estão definidos em \\(\\R\\).' }] });
    }
    function passoCont() {
      const box = painel(1);
      escolha(box, '<b>2.</b> \\(f\\) é contínua em todo o seu domínio?', ['Sim', 'Não'], 'Sim', (b) => { regista('\\(f\\) é contínua em \\(D_f\\)'); seguinte(b, 'Zeros', passoZeros); }, {
        colunas: 2, explica: it.cont, ajudas: [{ rotulo: 'Lembrete', html: 'Polinómios, exponenciais, logaritmos e funções trigonométricas (e as inversas) são contínuas no domínio; somas, produtos, quocientes e compostas de funções contínuas também.' }] });
    }
    function passoZeros() {
      const box = painel(2);
      escolha(box, '<b>3.</b> Quais são os zeros de \\(f\\)?', it.zOps, it.zeros, (b) => { regista('Zeros: ' + it.zeros); seguinte(b, 'Assíntotas verticais', passoAV); }, {
        colunas: 2, ajudas: [{ rotulo: 'Como fazer?', html: 'Resolve \\(f(x)=0\\) no domínio. Lembra-te: \\(e^x>0\\) para todo o \\(x\\), e um produto é zero se algum fator for zero.' }] });
    }
    function passoAV() {
      const box = painel(3);
      escolha(box, '<b>4.</b> Assíntotas <b>verticais</b>?', it.avOps, it.av, (b) => { regista(it.av); seguinte(b, 'Assíntotas não verticais', passoANV); }, {
        explica: lista(it.avTxt), ajudas: [
          { rotulo: 'Onde procurar?', html: 'Só nos pontos onde \\(f\\) não está definida (ou nos extremos abertos do domínio). Calcula os limites laterais: há assíntota se algum for \\(\\pm\\infty\\).' },
          { rotulo: 'Regra de Cauchy', html: it.rc || 'Se aparecer \\(\\frac00\\) ou \\(\\frac\\infty\\infty\\), usa a regra de Cauchy.' }] });
    }
    function passoANV() {
      const box = painel(3);
      escolha(box, '<b>4.</b> Assíntotas <b>não verticais</b> (horizontais ou oblíquas)?', it.anvOps, it.anv, (b) => { regista(it.anv); seguinte(b, '1.ª derivada', passoFp); }, {
        explica: lista(it.anvTxt), ajudas: [
          { rotulo: 'Fórmulas', html: '\\(y=mx+b\\) com \\(m=\\displaystyle\\lim_{x\\to\\pm\\infty}\\frac{f(x)}{x}\\) e \\(b=\\displaystyle\\lim_{x\\to\\pm\\infty}(f(x)-mx)\\). Estuda \\(+\\infty\\) e \\(-\\infty\\) separadamente (se o domínio o permitir).' },
          { rotulo: 'Regra de Cauchy', html: it.rc || 'Se aparecer \\(\\frac00\\) ou \\(\\frac\\infty\\infty\\), usa a regra de Cauchy.' }] });
    }
    function passoFp() {
      const box = painel(4);
      escolha(box, "<b>5.</b> Qual é \\(f'(x)\\)?", it.fpOps.map(o => M("f'(x)=" + o)), M("f'(x)=" + it.fp), (b) => { regista(M("f'(x)=" + it.fp)); seguinte(b, 'Monotonia e extremos', passoMono); }, {
        ajudas: [{ rotulo: 'Regras', html: "\\((fg)'=f'g+fg'\\), \\(\\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2}\\), \\((e^{u})'=u'e^u\\), \\((\\ln u)'=\\frac{u'}{u}\\), \\((\\arctan u)'=\\frac{u'}{1+u^2}\\)." }] });
    }
    function passoMono() {
      const box = painel(4);
      const ops = [...new Set([it.mono, it.monoErr, semExtremos(it.mono)])];
      escolha(box, '<b>5.</b> Monotonia e extremos de \\(f\\):', ops, it.mono, (b) => { regista(it.mono); seguinte(b, '2.ª derivada', passoFpp); }, {
        ajudas: [{ rotulo: 'Como fazer?', html: "Resolve \\(f'(x)=0\\) e faz um quadro de sinal de \\(f'\\) (incluindo os pontos fora do domínio): \\(f'>0\\) crescente, \\(f'<0\\) decrescente. Há extremo onde \\(f'\\) muda de sinal." }] });
    }
    function passoFpp() {
      const box = painel(5);
      escolha(box, "<b>6.</b> Qual é \\(f''(x)\\)?", it.fppOps.map(o => M("f''(x)=" + o)), M("f''(x)=" + it.fpp), (b) => { regista(M("f''(x)=" + it.fpp)); seguinte(b, 'Concavidades', passoConc); }, {
        ajudas: [{ rotulo: 'Dica', html: "Deriva \\(f'(x)\\) (não \\(f\\)!). Se \\(f'\\) é um produto ou um quociente, usa a regra correspondente." }] });
    }
    function passoConc() {
      const box = painel(5);
      const ops = [...new Set([it.conc, it.concErr, semInflexao(it.conc)])];
      escolha(box, '<b>6.</b> Concavidades e pontos de inflexão:', ops, it.conc, (b) => { regista(it.conc); seguinte(b, 'Esboço do gráfico', passoEsboco); }, {
        ajudas: [{ rotulo: 'Como fazer?', html: "Quadro de sinal de \\(f''\\): \\(f''>0\\) concavidade voltada para cima, \\(f''<0\\) para baixo. Há inflexão onde \\(f''\\) muda de sinal (num ponto do domínio)." }] });
    }
    function passoEsboco() {
      const box = painel(6);
      box.innerHTML = `<div class="dx-q"><b>7.</b> Com toda a informação do resumo, esboça o gráfico no caderno. Depois compara.</div>
        <div class="dx-seg" style="text-align:left"><button class="btn primario" data-ver>Ver o esboço</button></div><div class="dx-graf"></div><div class="dx-seg dx-seg2"></div>`;
      box.querySelector('[data-ver]').addEventListener('click', (e) => {
        e.target.remove();
        const g = document.createElement('div'); g.className = 'grafico';
        const ass = it.av_x.map(x => ({ x, rotulo: `x = ${String(+x.toFixed(3)).replace('.', ',')}` })).concat(it.anv_mb.map(([m, b]) => ({ m, b, rotulo: '' })));
        g.dataset.config = JSON.stringify({ modo: 'simples', janela: it.janela, altura: 330, funcoes: [{ expr: it.expr, cor: 'azul' }], assintotas: ass, pontos: it.pts.map(([x, y]) => ({ x, y, cor: 'laranja' })), info: 'A laranja: extremos e pontos de inflexão. A vermelho: assíntotas.' });
        box.querySelector('.dx-graf').appendChild(g); new window.Grafico(g);
        const s = box.querySelector('.dx-seg2'); s.innerHTML = '<button class="btn primario">Contradomínio →</button>'; s.querySelector('button').addEventListener('click', () => { s.innerHTML = ''; passoCD(); });
      });
    }
    function passoCD() {
      const box = painel(7);
      escolha(box, '<b>8.</b> Qual é o contradomínio de \\(f\\)?', it.cdOps.map(M), M(it.cd), (b) => {
        regista(`\\(CD_f=${it.cd}\\)`); barra(8); mostra(7);
        b.querySelector('.dx-fb').innerHTML += ' Estudo completo! 🎉'; seguinte(b, 'Nova função', nova);
      }, { colunas: 2, ajudas: [{ rotulo: 'Como fazer?', html: 'Usa o esboço: junta os valores dos extremos e os limites nos extremos do domínio (assíntotas). Atenção aos intervalos abertos e fechados: um valor só pertence ao contradomínio se for atingido.' }] });
    }
    $('.dx-fases').addEventListener('click', (e) => { const c = e.target.closest('[data-f]'); if (c) mostra(+c.dataset.f); });
    $('.dx-fases').addEventListener('keydown', (e) => { const c = e.target.closest('[data-f]'); if (c && e.key === 'Enter') { mostra(+c.dataset.f); e.preventDefault(); } });
    $('[data-nova]').addEventListener('click', nova);
    nova();
  }
  function init() { document.querySelectorAll('.estudo-guiado').forEach(el => { if (!el._e) el._e = new EstudoGuiado(el); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
