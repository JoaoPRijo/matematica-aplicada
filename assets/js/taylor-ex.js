/* Exercício aleatório: polinómio de Mac-Laurin / Taylor com a resolução completa, passo a passo.
 *   <div class="taylor-guiado" data-tipo="maclaurin|taylor|todos" data-aprox="1"></div>
 * data-tipo filtra o banco (a = 0, a ≠ 0, ou todos); data-aprox acrescenta a alínea da aproximação.
 * Usa window.TAYLOR_BANCO (taylor-banco.js, gerado com sympy por tools/taylor-banco.py) e window.Resolucao.
 */
(function () {
  const ordem = (k) => (k === 0 ? 'f' : k <= 3 ? 'f' + "'".repeat(k) : `f^{(${k})}`);
  const fa = (k, a) => `${ordem(k)}(\\ca{${a}})`;
  const fx = (k) => `${ordem(k)}(x)`;
  /* fórmula genérica com os valores de a e n já escolhidos, termo a termo */
  function formula(it) {
    const a = it.a, A = `\\ca{${a}}`, xa = a === '0' ? 'x' : `(x-${a.startsWith('-') ? `(${A})` : A})`;
    const t = [];
    for (let k = 0; k <= it.n; k++) {
      const p = k === 0 ? '' : k === 1 ? xa : a === '0' ? `x^{${k}}` : `${xa}^{${k}}`;
      t.push(k === 0 ? fa(0, a) : k === 1 ? `${fa(1, a)}\\,${p}` : `\\frac{${fa(k, a)}}{${k}!}${p}`);
    }
    return `P_{\\cn{${it.n}}}(x)=` + t.join('+');
  }

  function TaylorGuiado(el) {
    const tipo = el.dataset.tipo || 'todos', comAprox = el.dataset.aprox === '1';
    const B = (window.TAYLOR_BANCO || []).filter(it => tipo === 'todos' || (tipo === 'maclaurin' ? it.a === '0' : it.a !== '0'));
    const sorteia = window.Resolucao.sorteio(B);
    window.Resolucao(el, {
      novo: 'Novo exercício',
      gerar() {
        const it = sorteia(), a = it.a, n = it.n, mac = a === '0';
        const nome = mac ? 'polinómio de Mac-Laurin' : 'polinómio de Taylor';
        const enunciado = `<p>Seja \\(f(x)=${it.f}\\).</p><p>${comAprox ? '(a) ' : ''}Determina o ${nome} de grau \\(\\cn{n}=\\cn{${n}}\\) de \\(f\\)${mac ? '' : ` em torno de \\(\\ca{a}=\\ca{${a}}\\)`}.</p>`
          + (comAprox ? `<p>(b) Usa-o para calcular um valor aproximado de \\(${it.alvo}\\).</p>` : '')
          + '<p class="small muted">Tenta resolver no caderno e vai comparando com a resolução.</p>';
        const fases = [];
        /* Passo 1: derivadas */
        const l1 = [{ k: 'Regras úteis', html: `<span class="small">${it.regra}</span>` }, `\\(f(x)=${it.f0}\\)`];
        it.dl.forEach(d => l1.push(`\\(${fx(d.o)}=${d.meio ? d.meio + '=' : ''}${d.d}\\)`));
        fases.push({ titulo: 'Derivadas', linhas: l1, resumo: `Derivadas até à ordem \\(\\cn{${n}}\\) ✓` });
        /* Passo 2: valores em a */
        const l2 = [{ k: `Substituir \\(x\\) por \\(\\ca{${a}}\\)`, html: `\\(${fa(0, a)}=${it.vals[0].sub ? it.vals[0].sub + '=' : ''}${it.vals[0].v}\\)` }];
        it.vals.slice(1).forEach(v => l2.push(`\\(${fa(v.o, a)}=${v.sub ? v.sub + '=' : ''}${v.v}\\)`));
        fases.push({ titulo: `Valores em a = ${a.replace('\\pi', 'π')}`, linhas: l2, resumo: '\\(' + it.vals.map(v => `${fa(v.o, a)}=${v.v}`).join(',\\ ') + '\\)' });
        /* Passo 3: substituir na fórmula */
        fases.push({ titulo: 'Substituir na fórmula', linhas: [
          { k: 'Fórmula', html: `\\(\\displaystyle ${formula(it)}\\)` },
          { k: 'Substituir os valores', html: `\\(\\displaystyle P_{\\cn{${n}}}(x)=${it.Psub}\\)` },
          { k: 'Simplificar', html: `\\(\\displaystyle P_{\\cn{${n}}}(x)=${it.P}\\)`, fin: true }
        ], resumo: `\\(P_{\\cn{${n}}}(x)=${it.P}\\)` });
        /* Aproximação */
        if (comAprox) {
          const la = [{ k: 'Escrever o valor como \\(f(x_0)\\)', html: `\\(${it.alvo}=f(${it.x0})\\), e \\(x_0=${it.x0}\\) está perto de \\(\\ca{a}=\\ca{${a}}\\).` }];
          if (!mac) la.push(`\\(x_0-\\ca{a}=${it.x0}-${a.startsWith('-') ? `(${a})` : a}=${it.h}\\)`);
          la.push({ k: `Calcular \\(P_{\\cn{${n}}}(${it.x0})\\)`, html: `\\(\\displaystyle ${it.alvo}\\approx P_{\\cn{${n}}}(${it.x0})=${it.Pnum}\\)` });
          la.push({ html: `\\(${it.alvo}\\approx ${it.aprox}${it.exato ? '' : '\\ldots'}\\)`, fin: true });
          la.push(`<span class="small muted">Com a calculadora: \\(${it.alvo}=${it.real}\\ldots\\)</span>`);
          fases.push({ titulo: 'Aproximação', linhas: la, resumo: `\\(${it.alvo}\\approx ${it.aprox}\\)` });
        }
        return { enunciado, fases };
      }
    });
  }
  function init() { document.querySelectorAll('.taylor-guiado').forEach(el => { if (!el._t) { el._t = 1; TaylorGuiado(el); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
