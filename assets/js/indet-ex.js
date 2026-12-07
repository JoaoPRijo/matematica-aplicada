/* Exercício aleatório: outras indeterminações (0×∞, ∞−∞, 1^∞, 0^0, ∞^0), com a resolução completa passo a passo.
 *   <div class="indet-guiado"></div>
 * Usa window.INDET_BANCO (indet-banco.js, gerado com sympy por tools/indet-banco.py) e window.Resolucao.
 * Fases: 1) tipo de indeterminação, 2) transformar num quociente, 3) regra de Cauchy, 4) resultado.
 */
(function () {
  const M = (t) => `\\(\\displaystyle ${t}\\)`;
  const COMO = {
    '0\\times\\infty': 'Escrevemos o produto como um quociente: \\(f\\,g=\\dfrac{f}{1/g}\\) ou \\(\\dfrac{g}{1/f}\\) (normalmente deixa-se o logaritmo no numerador).',
    '\\infty\\times0': 'Escrevemos o produto como um quociente: \\(f\\,g=\\dfrac{g}{1/f}\\).',
    '\\infty-\\infty': 'Reduzimos as duas frações ao mesmo denominador.',
    '1^\\infty': 'Usamos \\(f^g=e^{g\\ln f}\\): o limite passa para o expoente e \\(g\\ln f\\) escreve-se como um quociente.',
    '0^0': 'Usamos \\(f^g=e^{g\\ln f}\\) e escrevemos \\(g\\ln f\\) como um quociente.',
    '\\infty^0': 'Usamos \\(f^g=e^{g\\ln f}\\) e escrevemos \\(g\\ln f\\) como um quociente.'
  };

  function IndetGuiado(el) {
    const sorteia = window.Resolucao.sorteio(window.INDET_BANCO || []);
    window.Resolucao(el, {
      novo: 'Novo limite',
      gerar() {
        const it = sorteia(), s = it.sub;
        const fases = [];
        /* 1. tipo */
        const l1 = it.partes.map((p, i) => ({ k: i ? '' : 'Limite de cada parte', html: M(`${s}${p.tex}=${p.lim}`) }));
        if (it.partes.some(p => p.lim === '\\infty')) l1.push('<span class="small muted">Aqui \\(\\infty\\) quer dizer \\(+\\infty\\) de um lado e \\(-\\infty\\) do outro; dos dois lados obtém-se a mesma indeterminação.</span>');
        l1.push({ html: `Indeterminação do tipo \\(${it.tipo}\\).`, fin: true });
        fases.push({ titulo: 'Tipo', linhas: l1, resumo: `Indeterminação \\(${it.tipo}\\)` });
        /* 2. transformar */
        const l2 = [{ k: 'Como transformar', html: COMO[it.tipo] || '' }];
        if (it.expo) {
          l2.push(M(`${it.lim}=${s}e^{${it.glnf}}=e^{${s}${it.glnf}}`));
          l2.push({ html: M(`=${it.trans}`), fin: true });
        } else {
          l2.push({ html: M(`${it.lim}=${it.trans}`), fin: true });
        }
        fases.push({ titulo: 'Transformar', linhas: l2, resumo: M('=' + it.trans) });
        /* 3. regra de Cauchy */
        const l3 = [{ k: it.expo ? 'Limite do expoente' : 'Novo tipo', html: `O quociente dá \\(${it.novo}\\): podemos aplicar a regra de Cauchy.` }];
        it.passos.forEach((P, i) => {
          l3.push({ k: i ? 'Aplicar outra vez' : 'Derivar o numerador e o denominador', html: M(`\\overset{\\text{RC}}{=}${s}\\dfrac{${P.d[0]}}{${P.d[1]}}` + (P.simp ? `=${s}${P.simp}` : '')) });
          l3.push(P.res === 'ind' ? 'Continua indeterminado: aplicamos de novo a regra de Cauchy.' : { html: M(`=${P.res}`), fin: !it.expo });
        });
        if (it.expo) l3.push({ html: `O expoente tende para \\(${it.L}\\).`, fin: true });
        fases.push({ titulo: 'Regra de Cauchy', linhas: l3, resumo: it.expo ? `Expoente \\(\\to ${it.L}\\)` : M('=' + it.L) });
        /* 4. resultado */
        fases.push({ titulo: 'Resultado', linhas: [{ html: M(it.expo ? `${it.lim}=e^{${it.L}}=${it.valor}` : `${it.lim}=${it.valor}`), fin: true }], resumo: M(`${it.lim}=${it.valor}`) });
        return { enunciado: `<p>Calcula:</p><p class="center" style="font-size:1.2em">${M(it.lim)}</p><p class="small muted">Tenta resolver no caderno e vai comparando com a resolução.</p>`, fases };
      }
    });
  }
  function init() { document.querySelectorAll('.indet-guiado').forEach(el => { if (!el._i) { el._i = 1; IndetGuiado(el); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
