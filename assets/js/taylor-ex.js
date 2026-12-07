/* Exercício guiado: polinómio de Taylor  <div class="taylor-guiado"></div>
 * Usa o banco window.TAYLOR_BANCO (taylor-banco.js, gerado com sympy).
 * Fases: 1) derivadas em a, 2) polinómio P_n, 3) aproximação. Cada fase tem ajudas.
 */
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tex = (el) => { if (window.renderMathInElement) renderMathInElement(el, window.KATEX_OPTS || {}); };
  const ordem = (k) => k === 0 ? 'f(a)' : k <= 3 ? `f${"'".repeat(k)}(a)` : `f^{(${k})}(a)`;
  const ordemA = (k, a) => (k === 0 ? 'f' : k <= 3 ? 'f' + "'".repeat(k) : `f^{(${k})}`) + `(\\ca{${a}})`;
  const ordemx = (k) => k === 0 ? 'f(x)' : k <= 3 ? `f${"'".repeat(k)}(x)` : `f^{(${k})}(x)`;

  function escolha(box, pergunta, opcoes, iCerto, aoAcertar, opts = {}) {
    box.innerHTML = `<div class="dx-q">${pergunta}</div>
      <div class="dx-opts" style="grid-template-columns:repeat(${opts.colunas || 1},1fr)">${opcoes.map((o, i) => `<div class="opt" data-i="${i}">${o}</div>`).join('')}</div>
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
  function seguinte(box, txt, fn) { const s = box.querySelector('.dx-seg'); s.innerHTML = `<button class="btn primario">${txt} →</button>`; s.querySelector('button').addEventListener('click', fn); }

  function TaylorGuiado(el) {
    el.classList.add('diag-ex');
    el.innerHTML = `<div class="dx-esq"><div class="dx-tam"><button class="btn primario" data-nova>Novo exercício ↻</button></div><div class="dx-mat"></div><div class="dx-resumo"></div></div>
      <div class="dx-dir"><div class="dx-fases"></div><div class="dx-passo"></div></div>`;
    const $ = (s) => el.querySelector(s), box = $('.dx-passo'), B = window.TAYLOR_BANCO || [];
    let it, ult = -1; const resumo = [];
    const FASES = ['Passo 1: derivadas', 'Passo 2: valores em a', 'Passo 3: polinómio', 'Aproximação'];
    const barra = (f) => { $('.dx-fases').innerHTML = FASES.map((t, i) => `<span class="dx-f ${i < f ? 'feito' : i === f ? 'atual' : ''}">${i + 1}. ${t}</span>`).join(''); };
    const atualiza = () => { $('.dx-resumo').innerHTML = resumo.map(r => `<div>${r}</div>`).join(''); tex($('.dx-resumo')); };
    const tipo = (it) => it.a === '0' ? 'polinómio de Mac-Laurin' : 'polinómio de Taylor';
    const FORMULA = `\\(P_{\\cn{n}}(x)=f(\\ca{a})+f'(\\ca{a})(x-\\ca{a})+\\dfrac{f''(\\ca{a})}{2!}(x-\\ca{a})^2+\\cdots+\\dfrac{f^{(\\cn{n})}(\\ca{a})}{\\cn{n}!}(x-\\ca{a})^{\\cn{n}}\\)`;

    function novo() {
      let i; do { i = rnd(0, B.length - 1); } while (i === ult && B.length > 1); ult = i; it = B[i]; resumo.length = 0;
      $('.dx-mat').innerHTML = `<p>Seja \\(f(x)=${it.f}\\).</p><p>(a) Determina o ${tipo(it)} de grau \\(\\cn{n}=\\cn{${it.n}}\\) de \\(f\\) em torno de \\(\\ca{a}=\\ca{${it.a}}\\).</p><p>(b) Usa-o para aproximar \\(${it.alvo}\\).</p>`;
      tex($('.dx-mat')); atualiza(); fase0();
    }
    function fase0() {
      barra(0);
      const listaD = (ds) => '\\(' + ds.map((d, k) => `${ordemx(k)}=${d}`).slice(1).join(',\\ ') + '\\)';
      const certo = JSON.stringify(it.ders), ops = shuffle(it.dersOps.slice());
      escolha(box, `<b>Passo 1.</b> Calcula as primeiras \\(\\cn{${it.n}}\\) derivadas de \\(f(x)=${it.f}\\):`, ops.map(listaD), ops.findIndex(o => JSON.stringify(o) === certo), (b) => {
        resumo.push(listaD(it.ders)); atualiza(); seguinte(b, 'Passo 2: valores em a', fase1);
      }, { ajudas: [
        { rotulo: 'Como fazer?', html: `Deriva \\(f\\) e depois volta a derivar o resultado, até chegares à derivada de ordem \\(\\cn{${it.n}}\\).` },
        { rotulo: 'Tabela de derivadas', html: '\\((e^{kx})\'=ke^{kx}\\), \\((\\sin(kx))\'=k\\cos(kx)\\), \\((\\cos(kx))\'=-k\\sin(kx)\\), \\((\\ln x)\'=\\frac1x\\), \\((x^r)\'=rx^{r-1}\\), \\((\\arctan x)\'=\\frac{1}{1+x^2}\\), \\((fg)\'=f\'g+fg\'\\).' }
      ] });
    }
    function fase1() {
      barra(1);
      const lista = (vs) => '\\(' + vs.map((v, k) => `${ordemA(k, it.a)}=${v}`).join(',\\ ') + '\\)';
      const certo = JSON.stringify(it.vals);
      const ops = shuffle(it.valsOps.slice());
      const derivs = it.ders.map((d, k) => `\\(${ordemx(k)}=${d}\\)`).join('<br>');
      escolha(box, `<b>Passo 2.</b> Calcula o valor de \\(f\\) e das derivadas no ponto \\(\\ca{a}=\\ca{${it.a}}\\):`, ops.map(lista), ops.findIndex(o => JSON.stringify(o) === certo), (b) => {
        resumo.push(lista(it.vals)); atualiza(); seguinte(b, 'Passo 3: polinómio', fase2);
      }, { ajudas: [
        { rotulo: 'Como fazer?', html: `Substitui \\(x\\) por \\(\\ca{${it.a}}\\) em \\(f\\) e em cada uma das derivadas do passo 1.` },
        { rotulo: 'Ver as derivadas', html: derivs },
        { rotulo: 'Tabela de derivadas', html: '\\((e^{kx})\'=ke^{kx}\\), \\((\\sin(kx))\'=k\\cos(kx)\\), \\((\\cos(kx))\'=-k\\sin(kx)\\), \\((\\ln x)\'=\\frac1x\\), \\((x^r)\'=rx^{r-1}\\), \\((\\arctan x)\'=\\frac{1}{1+x^2}\\), \\((fg)\'=f\'g+fg\'\\).' }
      ] });
    }
    function fase2() {
      barra(2);
      const ops = shuffle(it.Pops.slice());
      escolha(box, `<b>Passo 3.</b> Substitui na fórmula. Qual é \\(P_{\\cn{${it.n}}}(x)\\)?`, ops.map(o => `\\(P_{${it.n}}(x)=${o}\\)`), ops.indexOf(it.P), (b) => {
        resumo.push(`\\(P_{${it.n}}(x)=${it.P}\\)`); atualiza(); seguinte(b, 'Aproximar', fase3);
      }, { dicaErro: 'Verifica os fatoriais e o sinal de \\((x-a)\\).', ajudas: [
        { rotulo: 'Fórmula', html: FORMULA },
        { rotulo: 'Fatoriais', html: '\\(0!=1,\\ 1!=1,\\ 2!=2,\\ 3!=6,\\ 4!=24,\\ 5!=120\\). Cada derivada \\(f^{(k)}(a)\\) é dividida por \\(k!\\), não por \\(k\\).' },
        { rotulo: 'Atenção a \\((x-a)\\)', html: it.a === '0' ? 'Como \\(a=0\\), as potências são simplesmente \\(x, x^2, x^3,\\dots\\)' : `As potências são de \\((x-a)=(x-${it.a})\\), não de \\((x+${it.a})\\).` }
      ] });
    }
    function fase3() {
      barra(3);
      const ops = shuffle(it.aproxOps.slice());
      escolha(box, `<b>Aproximação.</b> Usando \\(P_{${it.n}}\\), qual é a aproximação de \\(${it.alvo}\\)?`, ops.map(o => `\\(${o}\\)`), ops.indexOf(it.aprox), (b) => {
        resumo.push(`\\(${it.alvo}\\approx P_{${it.n}}(${it.x0})=${it.aprox}\\)`); atualiza(); barra(4);
        const fb = b.querySelector('.dx-fb');
        fb.innerHTML += ` &nbsp; Valor exato (calculadora): \\(${it.real}\\ldots\\), erro \\(\\approx ${it.erro}\\).`; tex(fb);
        seguinte(b, 'Novo exercício', novo);
      }, { colunas: 2, explica: `\\(${it.alvo}=f(${it.x0})\\approx P_{${it.n}}(${it.x0})\\).`, ajudas: [
        { rotulo: 'Como fazer?', html: `Repara que \\(${it.alvo}=f(${it.x0})\\). Substitui \\(x=${it.x0}\\) em \\(P_{${it.n}}(x)\\)${it.a === '0' ? '' : ` (aqui \\(x-a=${it.x0}-${it.a}\\))`}.` }
      ] });
    }
    $('[data-nova]').addEventListener('click', novo);
    novo();
  }
  function init() { document.querySelectorAll('.taylor-guiado').forEach(el => { if (!el._t) el._t = new TaylorGuiado(el); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
