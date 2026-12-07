/* Exercício aleatório: estudo completo de uma função, com a resolução completa passo a passo.
 *   <div class="estudo-guiado"></div>
 * Usa window.ESTUDO_BANCO (estudo-banco.js, gerado com sympy por tools/estudo-banco.py) e window.Resolucao.
 * Passos: domínio, continuidade, zeros, assíntotas, 1.ª derivada e monotonia (quadro de sinal),
 * 2.ª derivada e concavidades (quadro de sinal), esboço e contradomínio.
 */
(function () {
  const M = (t) => `\\(${t}\\)`;

  function EstudoGuiado(el) {
    const sorteia = window.Resolucao.sorteio(window.ESTUDO_BANCO || []);
    window.Resolucao(el, {
      novo: 'Nova função',
      gerar() {
        const it = sorteia(), r = it.res;
        const fases = [];
        fases.push({ titulo: 'Domínio', linhas: [...r.domL, { html: M(`D_f=${it.D}`), fin: true }], resumo: M(`D_f=${it.D}`) });
        fases.push({ titulo: 'Continuidade', linhas: [{ html: it.cont, fin: true }], resumo: '\\(f\\) é contínua em \\(D_f\\)' });
        fases.push({ titulo: 'Zeros', linhas: [...r.zL, { html: 'Zeros: ' + it.zeros, fin: true }], resumo: 'Zeros: ' + it.zeros });
        /* assíntotas */
        const la = [];
        if (it.avTxt.length) { it.avTxt.forEach((t, i) => la.push(i ? t : { k: 'Assíntotas verticais: limites laterais', html: t })); }
        else la.push({ k: 'Assíntotas verticais', html: it.D === '\\R' ? 'Como \\(D_f=\\R\\) e \\(f\\) é contínua, não há pontos onde \\(f\\) possa tender para \\(\\pm\\infty\\).' : '\\(f\\) é contínua no intervalo fechado \\(D_f\\): não há pontos onde possa tender para \\(\\pm\\infty\\).' });
        la.push({ html: it.av, fin: true });
        it.anvTxt.forEach((t, i) => la.push(i ? t : { k: 'Assíntotas não verticais: \\(y=mx+b\\)', html: t }));
        if (!it.anvTxt.length) la.push({ k: 'Assíntotas não verticais', html: 'O domínio é limitado: não faz sentido calcular limites em \\(\\pm\\infty\\).' });
        if (it.rc) la.push({ k: 'Cálculo dos limites', html: `<span class="small">${it.rc}</span>` });
        la.push({ html: it.anv, fin: true });
        fases.push({ titulo: 'Assíntotas', linhas: la, resumo: it.av + '; ' + it.anv.charAt(0).toLowerCase() + it.anv.slice(1) });
        /* monotonia */
        fases.push({ titulo: 'f′ e monotonia', linhas: [...r.fpL, ...r.critL.map((t, i) => i ? t : { k: "Zeros de \\(f'\\)", html: t }),
          { k: "Quadro de sinal de \\(f'\\)", html: r.qfp }, { html: it.mono, fin: true }], resumo: it.mono });
        /* concavidades */
        fases.push({ titulo: 'f″ e concavidades', linhas: [...r.fppL, ...r.inflL.map((t, i) => i ? t : { k: "Zeros de \\(f''\\)", html: t }),
          { k: "Quadro de sinal de \\(f''\\)", html: r.qfpp }, { html: it.conc, fin: true }], resumo: it.conc });
        /* esboço */
        const ass = it.av_x.map(x => ({ x, rotulo: `x = ${String(+x.toFixed(3)).replace('.', ',')}` })).concat(it.anv_mb.map(([m, b]) => ({ m, b, rotulo: '' })));
        fases.push({ titulo: 'Esboço', linhas: [
          { k: 'Esboço', html: 'Junta toda a informação (zeros, assíntotas, quadros de sinal) e esboça o gráfico no caderno. Depois compara:' },
          { grafico: { modo: 'simples', janela: it.janela, altura: 300, funcoes: [{ expr: it.expr, cor: 'azul' }], assintotas: ass, pontos: it.pts.map(([x, y]) => ({ x, y, cor: 'laranja' })), info: 'A laranja: extremos e pontos de inflexão. A vermelho: assíntotas.' } }
        ] });
        /* contradomínio */
        fases.push({ titulo: 'Contradomínio', linhas: [...r.cdL.map((t, i) => i ? t : { k: 'Pelo quadro da monotonia e pelos limites', html: t }), { html: M(`CD_f=${it.cd}`), fin: true }], resumo: M(`CD_f=${it.cd}`) });
        return { enunciado: `<p>Faz o estudo completo da função</p><p class="center" style="font-size:1.2em">${M('f(x)=' + it.f)}</p><p class="small muted">Tenta cada passo no caderno e vai comparando com a resolução.</p>`, fases };
      }
    });
  }
  function init() { document.querySelectorAll('.estudo-guiado').forEach(el => { if (!el._e) { el._e = 1; EstudoGuiado(el); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
