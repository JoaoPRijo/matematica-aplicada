/* Exercício guiado: outras indeterminações (0×∞, ∞−∞, 1^∞, 0^0, ∞^0)  <div class="indet-guiado"></div>
 * Usa window.INDET_BANCO (indet-banco.js, gerado com sympy por tools/indet-banco.py).
 * Fases: 1) tipo de indeterminação, 2) transformar num quociente, 3) novo tipo (0/0 ou ∞/∞),
 * 4) regra de Cauchy (derivar e calcular, pode repetir), 5) valor do limite original.
 */
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tex = (el) => { if (window.renderMathInElement) return renderMathInElement(el, window.KATEX_OPTS || {}); };
  const M = (t) => `\\(\\displaystyle ${t}\\)`;
  const VALS = ['0', '1', '-1', '\\frac12', '2', '+\\infty'];

  function escolha(box, pergunta, opcoes, certo, aoAcertar, opts = {}) {
    const ops = shuffle([...new Set(opcoes)]), iCerto = ops.indexOf(certo);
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

  const COMO = {
    '0\\times\\infty': 'Escreve o produto como um quociente: \\(f\\,g=\\dfrac{f}{1/g}\\) ou \\(\\dfrac{g}{1/f}\\). Escolhe a forma que torna as derivadas mais simples (normalmente deixa-se o logaritmo no numerador).',
    '\\infty\\times0': 'Escreve o produto como um quociente: \\(f\\,g=\\dfrac{g}{1/f}\\) (aqui, divide por \\(\\frac1x\\)).',
    '\\infty-\\infty': 'Reduz as duas frações ao mesmo denominador.',
    '1^\\infty': 'Usa \\(f^g=e^{g\\ln f}\\): o limite passa para o expoente, \\(\\lim f^g=e^{\\lim g\\ln f}\\), e \\(g\\ln f\\) escreve-se como quociente.',
    '0^0': 'Usa \\(f^g=e^{g\\ln f}\\) e escreve \\(g\\ln f\\) como quociente.',
    '\\infty^0': 'Usa \\(f^g=e^{g\\ln f}\\) e escreve \\(g\\ln f\\) como quociente.'
  };

  function IndetGuiado(el) {
    el.classList.add('diag-ex');
    el.innerHTML = `<div class="dx-esq"><div class="dx-tam"><button class="btn primario" data-nova>Novo limite ↻</button></div><div class="dx-mat"></div><div class="dx-resumo"></div></div>
      <div class="dx-dir"><div class="dx-fases"></div><div class="dx-passo"></div></div>`;
    const $ = (s) => el.querySelector(s), box = $('.dx-passo'), B = window.INDET_BANCO || [];
    let it, k, ult = -1; const resumo = [];
    const FASES = ['Tipo', 'Transformar', 'Novo tipo', 'Regra de Cauchy', 'Resultado'];
    const barra = (f) => { $('.dx-fases').innerHTML = FASES.map((t, i) => `<span class="dx-f ${i < f ? 'feito' : i === f ? 'atual' : ''}">${i + 1}. ${t}</span>`).join(''); };
    const regista = (r) => { resumo.push(r); $('.dx-resumo').innerHTML = resumo.map(x => `<div>${x}</div>`).join(''); tex($('.dx-resumo')); };

    function novo() {
      let i; do { i = rnd(0, B.length - 1); } while (i === ult && B.length > 1); ult = i; it = B[i]; k = 0; resumo.length = 0;
      $('.dx-mat').innerHTML = `<p>Calcula:</p><p class="center" style="font-size:1.2em">${M(it.lim)}</p>`;
      $('.dx-resumo').innerHTML = ''; tex($('.dx-mat')); fase1();
    }
    function fase1() {
      barra(0);
      const certo = M(it.tipo), ops = [certo, ...shuffle(it.tipos).slice(0, 3).map(M)];
      escolha(box, '<b>1.</b> Que tipo de indeterminação aparece?', ops, certo, (b) => { regista('Indeterminação ' + M(it.tipo)); seguinte(b, 'Transformar', fase2); }, {
        colunas: 2, ajudas: [{ rotulo: 'Como começar?', html: 'Calcula separadamente o limite de cada parte da expressão (cada fator, cada parcela, ou a base e o expoente).' }] });
    }
    function fase2() {
      barra(1);
      const certo = M(it.trans);
      escolha(box, '<b>2.</b> Como transformamos o limite para poder usar a regra de Cauchy?', [certo, ...it.transErr.map(M)], certo, (b) => {
        regista(M('=' + it.trans)); seguinte(b, 'Novo tipo', fase3);
      }, { ajudas: [{ rotulo: 'Como transformar?', html: COMO[it.tipo] || '' }], dicaErro: 'Verifica se a nova expressão é igual à original (e se fica um quociente).' });
    }
    function fase3() {
      barra(2);
      const certo = M(it.novo);
      escolha(box, `<b>3.</b> Que indeterminação dá agora o quociente${it.expo ? ' (no expoente)' : ''}?`, [M('\\frac00'), M('\\frac\\infty\\infty'), M('0\\times\\infty'), 'Não é indeterminação'], certo, (b) => {
        regista('Quociente: ' + M(it.novo)); seguinte(b, 'Aplicar a regra de Cauchy', faseRC);
      }, { colunas: 2 });
    }
    function faseRC() {
      barra(3);
      const P = it.passos[k], certo = M(`\\dfrac{${P.d[0]}}{${P.d[1]}}`);
      const ops = [certo, ...P.errados.map(e => M(`\\dfrac{${e[0]}}{${e[1]}}`)), "A derivada do quociente: \\(\\left(\\dfrac fg\\right)'\\)"];
      escolha(box, `<b>4.</b> Aplica a regra de Cauchy${k ? ' outra vez' : ''}: qual é \\(\\dfrac{f'(x)}{g'(x)}\\)?`, ops, certo, (b) => {
        regista(M(`\\overset{\\text{RC}}{=}${it.sub}\\dfrac{${P.d[0]}}{${P.d[1]}}` + (P.simp ? `=${it.sub}${P.simp}` : '')));
        seguinte(b, 'Calcular', faseValorRC);
      }, { explica: P.simp ? `Simplificando: ${M('\\dfrac{' + P.d[0] + '}{' + P.d[1] + '}=' + P.simp)}.` : '', dicaErro: 'Deriva o numerador e o denominador separadamente.',
        ajudas: [{ rotulo: 'Tabela de derivadas', html: "\\((\\ln x)'=\\frac1x\\), \\(\\left(\\frac1x\\right)'=-\\frac1{x^2}\\), \\((e^{u})'=u'e^u\\), \\((\\sin u)'=u'\\cos u\\), \\((\\arctan x)'=\\frac{1}{1+x^2}\\), \\((fg)'=f'g+fg'\\)." }] });
    }
    function faseValorRC() {
      const P = it.passos[k], ind = P.res === 'ind';
      const certo = ind ? 'Continua indeterminado: aplicar de novo' : M(P.res);
      const ops = [certo, ...shuffle(VALS.filter(v => v !== P.res)).slice(0, 3).map(M)];
      if (!ind) ops.push('Continua indeterminado: aplicar de novo');
      escolha(box, `<b>4.</b> Qual é agora o limite${it.expo ? ' do expoente' : ''}?`, ops.slice(0, 4), certo, (b) => {
        if (ind) { regista('ainda indeterminado'); k++; seguinte(b, 'Aplicar de novo', faseRC); }
        else { regista(M('=' + P.res)); seguinte(b, it.expo ? 'Resultado final' : 'Concluir', faseFinal); }
      }, { colunas: 2, ajudas: [{ rotulo: 'Dica', html: 'Substitui (ou pensa no que acontece quando \\(x\\) tende para o valor indicado). Uma razão de polinómios no infinito decide-se pelos termos de maior grau.' }] });
    }
    function faseFinal() {
      barra(4);
      if (!it.expo) {
        box.innerHTML = `<div class="dx-q"><b>5.</b> Resultado</div><div class="dx-fb"><b class="green">Concluído!</b> ${M(it.lim + '=' + it.valor)}</div><div class="dx-seg"></div>`;
        tex(box); barra(5); seguinte(box, 'Novo limite', novo); return;
      }
      const certo = M(it.valor);
      escolha(box, `<b>5.</b> O expoente tende para \\(${it.L}\\). Qual é o valor do limite original?`, [certo, ...it.valorOps.filter(v => v !== it.valor).slice(0, 3).map(M)], certo, (b) => {
        regista(M('=e^{' + it.L + '}=' + it.valor)); barra(5); seguinte(b, 'Novo limite', novo);
      }, { colunas: 2, explica: M(it.lim + '=e^{' + it.L + '}=' + it.valor), dicaErro: 'Não te esqueças de que o limite estava no expoente de \\(e\\).' });
    }
    $('[data-nova]').addEventListener('click', novo);
    novo();
  }
  function init() { document.querySelectorAll('.indet-guiado').forEach(el => { if (!el._i) el._i = new IndetGuiado(el); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
