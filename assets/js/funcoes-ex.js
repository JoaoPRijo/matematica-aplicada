/* Exercícios gerados para o tema das funções:
 *   .gerador-racional   racional ou irracional?
 *   .gerador-diagrama   diagrama de setas aleatório: é função? injetiva? sobrejetiva?
 *   .gerador-trig-inv   arcsin / arccos / arctan de valores notáveis (e armadilhas)
 *   .cauchy-guiado      cálculo de limites com a regra de Cauchy, por fases e com ajudas
 */
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[rnd(0, a.length - 1)];
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tex = (el) => { if (window.renderMathInElement) renderMathInElement(el, window.KATEX_OPTS || {}); };

  /* Escolha múltipla genérica dentro de um contentor */
  function escolha(box, pergunta, opcoes, iCerto, aoAcertar, opts = {}) {
    box.innerHTML = `<div class="dx-q">${pergunta}</div>
      <div class="dx-opts" style="grid-template-columns:repeat(${opts.colunas || 2},1fr)">${opcoes.map((o, i) => `<div class="opt" data-i="${i}">${o}</div>`).join('')}</div>
      <div class="dx-fb"></div>
      <div class="dx-ajudas">${(opts.ajudas || []).map((a, i) => `<button class="btn dx-aj" data-a="${i}">💡 ${a.rotulo}</button>`).join(' ')}</div>
      <div class="dx-ajuda-txt"></div><div class="dx-seg"></div>`;
    tex(box);
    let feito = false;
    box.querySelectorAll('.opt').forEach(o => o.addEventListener('click', () => {
      if (feito) return; const i = +o.dataset.i;
      if (i === iCerto) { o.classList.add('certo'); feito = true; const fb = box.querySelector('.dx-fb'); fb.innerHTML = '<b class="green">Certo!</b> ' + (opts.explica || ''); tex(fb); if (aoAcertar) aoAcertar(box); }
      else { o.classList.add('errado'); const fb = box.querySelector('.dx-fb'); fb.innerHTML = '<b class="red">Não.</b> ' + (opts.dicaErro || 'Tenta outra vez.'); tex(fb); }
    }));
    box.querySelectorAll('.dx-aj').forEach(b => b.addEventListener('click', () => { const t = box.querySelector('.dx-ajuda-txt'); t.innerHTML = opts.ajudas[+b.dataset.a].html; tex(t); }));
  }
  function seguinte(box, txt, fn) { const s = box.querySelector('.dx-seg'); s.innerHTML = `<button class="btn primario">${txt} →</button>`; s.querySelector('button').addEventListener('click', fn); }

  /* ---------- racional ou irracional ---------- */
  const NUMEROS = [
    ['0{,}25', 1, 'É uma dízima finita: \\(0{,}25=\\frac14\\).'],
    ['0{,}333\\ldots', 1, 'É uma dízima infinita periódica: \\(0{,}333\\ldots=\\frac13\\).'],
    ['\\sqrt2', 0, '\\(\\sqrt2=1{,}414213\\ldots\\) é uma dízima infinita não periódica.'],
    ['\\pi', 0, '\\(\\pi=3{,}141592\\ldots\\) é uma dízima infinita não periódica.'],
    ['3{,}14', 1, 'É uma dízima finita (\\(=\\frac{314}{100}\\)); não confundir com \\(\\pi\\)!'],
    ['\\sqrt9', 1, '\\(\\sqrt9=3\\), que é inteiro.'],
    ['\\frac{22}{7}', 1, 'É um quociente de inteiros.'],
    ['e', 0, '\\(e=2{,}718281\\ldots\\) é irracional.'],
    ['1{,}010010001\\ldots', 0, 'Os blocos de zeros vão aumentando: a dízima não é periódica.'],
    ['-7', 1, 'Todo o inteiro é racional: \\(-7=\\frac{-7}{1}\\).'],
    ['0{,}121212\\ldots', 1, 'Dízima infinita periódica (período 12): \\(=\\frac{12}{99}\\).'],
    ['\\sqrt5', 0, '\\(\\sqrt5=2{,}236067\\ldots\\) é irracional.'],
    ['\\frac{\\sqrt{12}}{\\sqrt3}', 1, '\\(\\frac{\\sqrt{12}}{\\sqrt3}=\\sqrt4=2\\).'],
    ['7{,}153291291\\ldots', 1, 'Dízima infinita periódica (período 291).'],
    ['\\sqrt3', 0, '\\(\\sqrt3=1{,}732050\\ldots\\) é irracional.']
  ];
  function geradorRacional(el) {
    let ult = -1;
    const area = document.createElement('div'); area.className = 'center'; area.style.fontSize = '1.6em';
    const bts = document.createElement('div'); bts.className = 'center'; bts.style.marginTop = '12px';
    bts.innerHTML = '<button class="btn" data-r="1">Racional (ℚ)</button> <button class="btn" data-r="0">Irracional (ℝ∖ℚ)</button> <button class="btn primario" data-n>Outro número ↻</button>';
    const fb = document.createElement('div'); fb.className = 'center small'; fb.style.marginTop = '10px'; fb.style.minHeight = '1.6em';
    el.append(area, bts, fb);
    let atual;
    const nova = () => { let i; do { i = rnd(0, NUMEROS.length - 1); } while (i === ult); ult = i; atual = NUMEROS[i]; area.innerHTML = `\\(${atual[0]}\\)`; fb.innerHTML = ''; tex(area); };
    bts.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-n')) return nova();
      const ok = +b.dataset.r === atual[1];
      fb.innerHTML = (ok ? '<b class="green">Certo!</b> ' : '<b class="red">Não.</b> ') + atual[2]; tex(fb);
    });
    nova();
  }

  /* ---------- diagrama de setas ---------- */
  function geradorDiagrama(el) {
    const wrap = document.createElement('div'); wrap.className = 'cols'; wrap.style.alignItems = 'center';
    const fig = document.createElement('div'), box = document.createElement('div'); box.className = 'dx-passo';
    wrap.append(fig, box);
    const topo = document.createElement('div'); topo.className = 'center'; topo.innerHTML = '<button class="btn primario">Novo diagrama ↻</button>';
    el.append(wrap, topo);
    topo.querySelector('button').addEventListener('click', novo);

    function novo() {
      const nA = rnd(3, 4), nB = rnd(3, 4);
      const A = [...Array(nA).keys()].map(i => String(i + 1)), B = ['a', 'b', 'c', 'd'].slice(0, nB);
      let setas = []; let tipo = Math.random();
      if (tipo < 0.25) { // não é função
        const sem = Math.random() < 0.5;
        A.forEach((_, i) => setas.push([i, rnd(0, nB - 1)]));
        const k = rnd(0, nA - 1);
        if (sem) setas = setas.filter(s => s[0] !== k);
        else { let j; do { j = rnd(0, nB - 1); } while (j === setas.find(s => s[0] === k)[1]); setas.push([k, j]); }
      } else if (tipo < 0.5 && nA === nB) { // bijetiva
        const p = shuffle([...Array(nB).keys()]); A.forEach((_, i) => setas.push([i, p[i]]));
      } else A.forEach((_, i) => setas.push([i, rnd(0, nB - 1)]));
      // propriedades
      const saidas = A.map((_, i) => setas.filter(s => s[0] === i).length);
      const eFuncao = saidas.every(n => n === 1);
      const imgs = setas.map(s => s[1]);
      const injetiva = eFuncao && new Set(imgs).size === imgs.length;
      const sobrejetiva = eFuncao && B.every((_, j) => imgs.includes(j));
      // desenho SVG
      const yA = (i) => 60 + i * (180 / Math.max(nA - 1, 1)) * (nA === 3 ? 0.9 : 0.8) + (nA === 3 ? 20 : 10);
      const yB = (j) => 60 + j * (180 / Math.max(nB - 1, 1)) * (nB === 3 ? 0.9 : 0.8) + (nB === 3 ? 20 : 10);
      let svg = `<svg viewBox="0 0 440 290" style="width:100%"><defs><marker id="ds" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--blue)"/></marker></defs>
        <ellipse cx="95" cy="150" rx="60" ry="115" style="fill:var(--soft);stroke:var(--ink)" stroke-width="2"/><ellipse cx="345" cy="150" rx="60" ry="115" style="fill:var(--soft);stroke:var(--ink)" stroke-width="2"/>
        <text x="85" y="26" font-size="22" font-style="italic">A</text><text x="335" y="26" font-size="22" font-style="italic">B</text>`;
      A.forEach((t, i) => { svg += `<circle cx="95" cy="${yA(i)}" r="4" style="fill:var(--ink)"/><text style="fill:var(--ink)" x="68" y="${yA(i) + 6}" font-size="18">${t}</text>`; });
      B.forEach((t, j) => { svg += `<circle cx="345" cy="${yB(j)}" r="4" style="fill:var(--ink)"/><text style="fill:var(--ink)" x="362" y="${yB(j) + 6}" font-size="18" font-style="italic">${t}</text>`; });
      setas.forEach(([i, j]) => { const y1 = yA(i), y2 = yB(j), my = (y1 + y2) / 2 - 18; svg += `<path d="M101,${y1} Q220,${my} 338,${y2}" fill="none" style="stroke:var(--blue)" stroke-width="2" marker-end="url(#ds)"/>`; });
      fig.innerHTML = svg + '</svg>';
      const porque = !eFuncao ? (saidas.some(n => n === 0) ? `o elemento ${A[saidas.indexOf(0)]} não tem imagem.` : `o elemento ${A[saidas.findIndex(n => n > 1)]} tem duas imagens.`) : '';
      escolha(box, '<b>1.</b> Este diagrama representa uma função de \\(A\\) em \\(B\\)?', ['Sim', 'Não'], eFuncao ? 0 : 1, (b) => {
        if (!eFuncao) return;
        seguinte(b, 'Seguinte', () => {
          const repetida = injetiva ? '' : B[imgs.find((x, k) => imgs.indexOf(x) !== k)];
          escolha(box, '<b>2.</b> A função é <b>injetiva</b>?', ['Sim', 'Não'], injetiva ? 0 : 1, (b2) => {
            seguinte(b2, 'Seguinte', () => {
              const falta = sobrejetiva ? '' : B.find((_, j) => !imgs.includes(j));
              escolha(box, '<b>3.</b> A função é <b>sobrejetiva</b>?', ['Sim', 'Não'], sobrejetiva ? 0 : 1, () => {
                const fb = box.querySelector('.dx-fb');
                fb.innerHTML += injetiva && sobrejetiva ? ' É injetiva e sobrejetiva, logo é <b>bijetiva</b> (e tem inversa).' : ' Não é bijetiva.';
              }, { explica: sobrejetiva ? 'Todos os elementos de \\(B\\) são imagem de algum elemento de \\(A\\).' : `O elemento \\(${falta}\\) não é imagem de nenhum elemento de \\(A\\).`, ajudas: [{ rotulo: 'Definição', html: 'Sobrejetiva: o contradomínio é todo o conjunto de chegada \\(B\\), isto é, cada \\(y\\in B\\) recebe <b>pelo menos uma</b> seta.' }] });
            });
          }, { explica: injetiva ? 'Elementos diferentes de \\(A\\) têm imagens diferentes.' : `O elemento \\(${repetida}\\) é imagem de dois elementos de \\(A\\).`, ajudas: [{ rotulo: 'Definição', html: 'Injetiva: cada \\(y\\in B\\) recebe <b>no máximo uma</b> seta.' }] });
        });
      }, { explica: eFuncao ? 'Cada elemento de \\(A\\) tem uma e uma só imagem.' : 'Não é função: ' + porque, ajudas: [{ rotulo: 'Definição', html: 'Uma função faz corresponder a <b>cada</b> elemento de \\(A\\) <b>um e um só</b> elemento de \\(B\\): de cada ponto de \\(A\\) sai exatamente uma seta.' }] });
    }
    novo();
  }

  /* ---------- trigonométricas inversas ---------- */
  const VAL = { // [valor, TeX]
    sc: [[-1, '-1'], [-Math.sqrt(3) / 2, '-\\frac{\\sqrt3}{2}'], [-Math.SQRT2 / 2, '-\\frac{\\sqrt2}{2}'], [-0.5, '-\\frac12'], [0, '0'], [0.5, '\\frac12'], [Math.SQRT2 / 2, '\\frac{\\sqrt2}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt3}{2}'], [1, '1']],
    t: [[-Math.sqrt(3), '-\\sqrt3'], [-1, '-1'], [-Math.sqrt(3) / 3, '-\\frac{\\sqrt3}{3}'], [0, '0'], [Math.sqrt(3) / 3, '\\frac{\\sqrt3}{3}'], [1, '1'], [Math.sqrt(3), '\\sqrt3']]
  };
  function angTex(x) {
    const k = Math.round(x / (Math.PI / 12)); if (Math.abs(k * Math.PI / 12 - x) > 1e-9) return x.toFixed(3);
    if (k === 0) return '0';
    const g = (a, b) => b ? g(b, a % b) : a, d = g(Math.abs(k), 12), p = k / d, q = 12 / d;
    const s = p < 0 ? '-' : '', a = Math.abs(p);
    return q === 1 ? `${s}${a === 1 ? '' : a}\\pi` : `${s}\\dfrac{${a === 1 ? '' : a}\\pi}{${q}}`;
  }
  const norm = (x) => Math.round(x / (Math.PI / 12)) * (Math.PI / 12);
  function geradorTrigInv(el) {
    const box = document.createElement('div'); box.className = 'dx-passo'; box.style.fontSize = '1.1em';
    const topo = document.createElement('div'); topo.className = 'center'; topo.style.marginTop = '8px'; topo.innerHTML = '<button class="btn primario">Nova pergunta ↻</button>';
    el.append(box, topo); topo.querySelector('button').addEventListener('click', nova);
    const INFO = {
      arcsin: { f: Math.asin, int: '\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]', d: 'seno', g: Math.sin },
      arccos: { f: Math.acos, int: '[0,\\pi]', d: 'cosseno', g: Math.cos },
      arctan: { f: Math.atan, int: '\\left]-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right[', d: 'tangente', g: Math.tan }
    };
    function nova() {
      const op = pick(['arcsin', 'arccos', 'arctan']), I = INFO[op];
      let pergunta, certo, cands, explica;
      if (Math.random() < 0.3 && op !== 'arctan') { // armadilha arcsin(sin θ)
        const th = pick(op === 'arcsin' ? [5 * Math.PI / 6, 2 * Math.PI / 3, 7 * Math.PI / 6, 5 * Math.PI / 2, 3 * Math.PI / 4, -2 * Math.PI / 3] : [-Math.PI / 3, 4 * Math.PI / 3, 5 * Math.PI / 3, 5 * Math.PI / 2, -3 * Math.PI / 4]);
        certo = norm(I.f(I.g(th)));
        const fn = op === 'arcsin' ? '\\sin' : '\\cos';
        pergunta = `Calcula \\(\\displaystyle\\${op}\\Big(${fn}\\Big(${angTex(th)}\\Big)\\Big)\\).`;
        cands = [certo, norm(th), -certo, norm(Math.PI - certo)];
        explica = `Como \\(${angTex(th)}\\notin ${I.int}\\), a resposta <b>não</b> é \\(${angTex(th)}\\): \\(${fn}\\big(${angTex(th)}\\big)=${fn}\\big(${angTex(certo)}\\big)\\) e \\(${angTex(certo)}\\in ${I.int}\\).`;
      } else {
        const [v, vt] = pick(op === 'arctan' ? VAL.t : VAL.sc);
        certo = norm(I.f(v));
        pergunta = `Calcula \\(\\displaystyle\\${op}\\left(${vt}\\right)\\).`;
        cands = op === 'arccos' ? [certo, -certo, norm(Math.PI - certo), norm(Math.PI / 2 - certo)] : op === 'arcsin' ? [certo, norm(Math.PI - certo), -certo, norm(Math.PI / 2 - certo)] : [certo, norm(certo + Math.PI), -certo, norm(Math.PI / 2 - certo)];
        explica = `\\(\\${op}\\left(${vt}\\right)\\) é o ângulo de \\(${I.int}\\) cujo ${I.d} é \\(${vt}\\): \\(${angTex(certo)}\\).`;
      }
      const vistos = new Set(), ops = [];
      for (const c of [...cands, ...shuffle([0, Math.PI / 6, Math.PI / 4, Math.PI / 3, Math.PI / 2, 2 * Math.PI / 3, Math.PI, -Math.PI / 6, -Math.PI / 3, -Math.PI / 2, 5 * Math.PI / 6])]) {
        const t = angTex(norm(c)); if (!vistos.has(t) && ops.length < 4) { vistos.add(t); ops.push(t); }
      }
      const certoT = angTex(certo); shuffle(ops);
      escolha(box, pergunta, ops.map(o => `\\(${o}\\)`), ops.indexOf(certoT), null, {
        colunas: 4, explica,
        ajudas: [{ rotulo: 'Lembrete', html: `\\(\\${op}\\) toma valores em \\(${I.int}\\): de todos os ângulos com o ${I.d} pedido, é o único que está neste intervalo.` },
          { rotulo: 'Círculo trigonométrico', html: 'Valores notáveis: \\(\\sin\\frac\\pi6=\\frac12,\\ \\sin\\frac\\pi4=\\frac{\\sqrt2}2,\\ \\sin\\frac\\pi3=\\frac{\\sqrt3}2\\); \\(\\cos\\frac\\pi6=\\frac{\\sqrt3}2,\\ \\cos\\frac\\pi4=\\frac{\\sqrt2}2,\\ \\cos\\frac\\pi3=\\frac12\\); \\(\\tan\\frac\\pi6=\\frac{\\sqrt3}3,\\ \\tan\\frac\\pi4=1,\\ \\tan\\frac\\pi3=\\sqrt3\\).' }]
      });
    }
    nova();
  }

  /* ---------- regra de Cauchy guiada ---------- */
  // Cada passo: derivadas corretas (f', g'), duas opções erradas e o resultado após substituir.
  const LIMITES = [
    { lim: '\\lim_{x\\to 1}\\frac{x^2-1}{x^2+x-2}', sub: 'Substituindo \\(x=1\\): numerador \\(1-1=0\\), denominador \\(1+1-2=0\\).', tipo: '0/0',
      passos: [{ d: ['2x', '2x+1'], errados: [['2x', '2x-2'], ['x^2', 'x^2+x']], res: '\\frac23', resOpts: ['\\frac23', '0', '1', '\\text{continua indeterminado}'], resTxt: '\\(\\frac{2\\cdot1}{2\\cdot1+1}=\\frac23\\)' }] },
    { lim: '\\lim_{x\\to 0}\\frac{\\sin(3x)}{x}', sub: 'Em \\(x=0\\): \\(\\sin 0=0\\) e o denominador é \\(0\\).', tipo: '0/0',
      passos: [{ d: ['3\\cos(3x)', '1'], errados: [['\\cos(3x)', '1'], ['-3\\cos(3x)', '1']], res: '3', resOpts: ['3', '1', '0', '\\frac13'], resTxt: '\\(\\frac{3\\cos 0}{1}=3\\)' }] },
    { lim: '\\lim_{x\\to 0}\\frac{e^x-1}{\\sin x}', sub: 'Em \\(x=0\\): \\(e^0-1=0\\) e \\(\\sin 0=0\\).', tipo: '0/0',
      passos: [{ d: ['e^x', '\\cos x'], errados: [['e^x-1', '\\cos x'], ['xe^{x-1}', '-\\cos x']], res: '1', resOpts: ['1', '0', '-1', '+\\infty'], resTxt: '\\(\\frac{e^0}{\\cos 0}=1\\)' }] },
    { lim: '\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2}', sub: 'Em \\(x=0\\): \\(1-\\cos 0=0\\) e \\(0^2=0\\).', tipo: '0/0',
      passos: [{ d: ['\\sin x', '2x'], errados: [['-\\sin x', '2x'], ['1+\\sin x', '2x']], res: 'ind', resOpts: ['\\text{continua indeterminado } \\left(\\tfrac00\\right)', '0', '1', '\\frac12'], resTxt: '\\(\\frac{\\sin 0}{0}=\\frac00\\): aplicamos a regra de Cauchy outra vez' },
        { d: ['\\cos x', '2'], errados: [['-\\cos x', '2'], ['\\cos x', '2x']], res: '\\frac12', resOpts: ['\\frac12', '2', '1', '0'], resTxt: '\\(\\frac{\\cos 0}{2}=\\frac12\\)' }] },
    { lim: '\\lim_{x\\to +\\infty}\\frac{\\ln x}{x}', sub: 'Quando \\(x\\to+\\infty\\): \\(\\ln x\\to+\\infty\\) e \\(x\\to+\\infty\\).', tipo: '∞/∞',
      passos: [{ d: ['\\frac1x', '1'], errados: [['\\ln x', '1'], ['\\frac1x', 'x']], res: '0', resOpts: ['0', '1', '+\\infty', '\\text{continua indeterminado}'], resTxt: '\\(\\frac{1/x}{1}=\\frac1x\\to 0\\)' }] },
    { lim: '\\lim_{x\\to +\\infty}\\frac{x^2}{e^x}', sub: 'Quando \\(x\\to+\\infty\\): \\(x^2\\to+\\infty\\) e \\(e^x\\to+\\infty\\).', tipo: '∞/∞',
      passos: [{ d: ['2x', 'e^x'], errados: [['2x', 'xe^{x-1}'], ['x^2', 'e^x']], res: 'ind', resOpts: ['\\text{continua indeterminado } \\left(\\tfrac\\infty\\infty\\right)', '0', '+\\infty', '2'], resTxt: '\\(\\frac{2x}{e^x}\\): ainda \\(\\frac\\infty\\infty\\), aplicamos outra vez' },
        { d: ['2', 'e^x'], errados: [['2x', 'e^x'], ['0', 'e^x']], res: '0', resOpts: ['0', '2', '+\\infty', '1'], resTxt: '\\(\\frac{2}{e^x}\\to\\frac{2}{+\\infty}=0\\)' }] },
    { lim: '\\lim_{x\\to 0}\\frac{\\arctan x}{x}', sub: 'Em \\(x=0\\): \\(\\arctan 0=0\\) e o denominador é \\(0\\).', tipo: '0/0',
      passos: [{ d: ['\\frac{1}{1+x^2}', '1'], errados: [['\\frac{1}{\\sqrt{1-x^2}}', '1'], ['\\frac{1}{\\cos^2 x}', '1']], res: '1', resOpts: ['1', '0', '\\frac{\\pi}{4}', '+\\infty'], resTxt: '\\(\\frac{1/(1+0)}{1}=1\\)' }] },
    { lim: '\\lim_{x\\to 0}\\frac{\\arcsin(2x)}{x}', sub: 'Em \\(x=0\\): \\(\\arcsin 0=0\\) e o denominador é \\(0\\).', tipo: '0/0',
      passos: [{ d: ['\\frac{2}{\\sqrt{1-4x^2}}', '1'], errados: [['\\frac{1}{\\sqrt{1-4x^2}}', '1'], ['\\frac{2}{1+4x^2}', '1']], res: '2', resOpts: ['2', '1', '\\frac12', '0'], resTxt: '\\(\\frac{2/\\sqrt{1}}{1}=2\\)' }] },
    { lim: '\\lim_{x\\to \\frac{\\pi}{2}}\\frac{1-\\sin x}{\\cos x}', sub: 'Em \\(x=\\frac\\pi2\\): \\(1-\\sin\\frac\\pi2=0\\) e \\(\\cos\\frac\\pi2=0\\).', tipo: '0/0',
      passos: [{ d: ['-\\cos x', '-\\sin x'], errados: [['\\cos x', '\\sin x'], ['-\\cos x', '\\sin x']], res: '0', resOpts: ['0', '1', '-1', '+\\infty'], resTxt: '\\(\\frac{-\\cos\\frac\\pi2}{-\\sin\\frac\\pi2}=\\frac{0}{-1}=0\\)' }] },
    { lim: '\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}', sub: 'Em \\(x=0\\): \\(e^0-1-0=0\\) e \\(0^2=0\\).', tipo: '0/0',
      passos: [{ d: ['e^x-1', '2x'], errados: [['e^x-x', '2x'], ['e^x', '2x']], res: 'ind', resOpts: ['\\text{continua indeterminado } \\left(\\tfrac00\\right)', '0', '\\frac12', '1'], resTxt: '\\(\\frac{e^0-1}{0}=\\frac00\\): aplicamos outra vez' },
        { d: ['e^x', '2'], errados: [['e^x-1', '2'], ['xe^{x-1}', '2']], res: '\\frac12', resOpts: ['\\frac12', '1', '2', '0'], resTxt: '\\(\\frac{e^0}{2}=\\frac12\\)' }] },
    { lim: '\\lim_{x\\to 1}\\frac{\\ln x}{x-1}', sub: 'Em \\(x=1\\): \\(\\ln 1=0\\) e \\(1-1=0\\).', tipo: '0/0',
      passos: [{ d: ['\\frac1x', '1'], errados: [['\\ln x', '1'], ['\\frac1x', 'x']], res: '1', resOpts: ['1', '0', 'e', '+\\infty'], resTxt: '\\(\\frac{1/1}{1}=1\\)' }] },
    { lim: '\\lim_{x\\to 0}\\frac{x-\\sin x}{x^3}', sub: 'Em \\(x=0\\): \\(0-\\sin0=0\\) e \\(0^3=0\\).', tipo: '0/0',
      passos: [{ d: ['1-\\cos x', '3x^2'], errados: [['1+\\cos x', '3x^2'], ['x-\\cos x', '3x^2']], res: 'ind', resOpts: ['\\text{continua indeterminado } \\left(\\tfrac00\\right)', '0', '\\frac13', '+\\infty'], resTxt: '\\(\\frac{1-\\cos0}{0}=\\frac00\\)' },
        { d: ['\\sin x', '6x'], errados: [['-\\sin x', '6x'], ['\\cos x', '6x']], res: 'ind', resOpts: ['\\text{continua indeterminado } \\left(\\tfrac00\\right)', '0', '\\frac16', '1'], resTxt: '\\(\\frac{\\sin 0}{0}=\\frac00\\)' },
        { d: ['\\cos x', '6'], errados: [['-\\cos x', '6'], ['\\cos x', '6x']], res: '\\frac16', resOpts: ['\\frac16', '\\frac13', '1', '6'], resTxt: '\\(\\frac{\\cos 0}{6}=\\frac16\\)' }] }
  ];
  /* devolve "\\lim_{x\\to a}" a partir do limite completo (com chavetas aninhadas, ex. \\frac{\\pi}{2}) */
  function limSub(t) {
    const i = t.indexOf('\\lim_{'); if (i < 0) return '\\lim';
    let k = i + 6, n = 1; while (k < t.length && n > 0) { if (t[k] === '{') n++; else if (t[k] === '}') n--; k++; }
    return t.slice(i, k);
  }
  function cauchyGuiado(el) {
    el.classList.add('diag-ex');
    el.innerHTML = `<div class="dx-esq"><div class="dx-tam"><button class="btn primario" data-nova>Novo limite ↻</button></div><div class="dx-mat"></div><div class="dx-resumo"></div></div>
      <div class="dx-dir"><div class="dx-fases"></div><div class="dx-passo"></div></div>`;
    const $ = (s) => el.querySelector(s), box = $('.dx-passo');
    let L, k, ult = -1; const resumo = [];
    const FASES = ['Indeterminação', 'Derivar', 'Calcular'];
    const barra = (f) => { $('.dx-fases').innerHTML = FASES.map((t, i) => `<span class="dx-f ${i < f ? 'feito' : i === f ? 'atual' : ''}">${i + 1}. ${t}</span>`).join(''); };
    const atualiza = () => { $('.dx-resumo').innerHTML = resumo.map(r => `<div>${r}</div>`).join(''); tex($('.dx-resumo')); };
    const TABELA = '<p class="small">\\((x^n)\'=nx^{n-1}\\), \\((e^x)\'=e^x\\), \\((\\ln x)\'=\\frac1x\\), \\((\\sin x)\'=\\cos x\\), \\((\\cos x)\'=-\\sin x\\), \\((\\arcsin x)\'=\\frac{1}{\\sqrt{1-x^2}}\\), \\((\\arctan x)\'=\\frac{1}{1+x^2}\\), regra da cadeia: \\((f(g(x)))\'=f\'(g(x))\\,g\'(x)\\).</p>';
    function novo() {
      let i; do { i = rnd(0, LIMITES.length - 1); } while (i === ult); ult = i; L = LIMITES[i]; k = 0; resumo.length = 0;
      $('.dx-mat').innerHTML = `<p>Calcula, usando a regra de Cauchy:</p><p class="center" style="font-size:1.25em">\\(\\displaystyle ${L.lim}\\)</p>`; tex($('.dx-mat')); atualiza();
      barra(0);
      const ops = shuffle(['\\(\\frac00\\)', '\\(\\frac\\infty\\infty\\)', '\\(0\\times\\infty\\)', 'Não é indeterminação']);
      const certo = L.tipo === '0/0' ? '\\(\\frac00\\)' : '\\(\\frac\\infty\\infty\\)';
      escolha(box, '<b>1.</b> Que tipo de indeterminação obtemos ao substituir?', ops, ops.indexOf(certo), (b) => {
        resumo.push(`Indeterminação ${certo}`); atualiza(); seguinte(b, 'Aplicar a regra de Cauchy', passoDerivar);
      }, { explica: L.sub, ajudas: [{ rotulo: 'Como começar?', html: 'Substitui \\(x\\) pelo valor para onde tende (ou pensa no que acontece quando \\(x\\to\\pm\\infty\\)) no numerador e no denominador, separadamente.' }] });
    }
    function passoDerivar() {
      const P = L.passos[k]; barra(1);
      const certo = `\\(\\dfrac{${P.d[0]}}{${P.d[1]}}\\)`;
      const ops = shuffle([certo, ...P.errados.map(e => `\\(\\dfrac{${e[0]}}{${e[1]}}\\)`), 'A derivada do quociente: \\(\\left(\\dfrac fg\\right)\'=\\dfrac{f\'g-fg\'}{g^2}\\)']);
      escolha(box, `<b>2.</b> Derivamos o numerador e o denominador${k ? ' (outra vez)' : ''}. Qual é o novo quociente \\(\\dfrac{f'(x)}{g'(x)}\\)?`, ops, ops.indexOf(certo), (b) => {
        resumo.push(`\\(\\displaystyle\\overset{\\text{RC}}{=}${limSub(L.lim)}\\dfrac{${P.d[0]}}{${P.d[1]}}\\)`); atualiza(); seguinte(b, 'Substituir', passoCalcular);
      }, { colunas: 2, dicaErro: 'Atenção: derivamos o numerador e o denominador <b>separadamente</b>.', ajudas: [{ rotulo: 'Atenção', html: 'Na regra de Cauchy <b>não</b> se usa a derivada do quociente: calcula-se \\(f\'\\) e \\(g\'\\) separadamente e faz-se \\(\\dfrac{f\'}{g\'}\\).' }, { rotulo: 'Tabela de derivadas', html: TABELA }] });
    }
    function passoCalcular() {
      const P = L.passos[k]; barra(2);
      const certoTxt = P.res === 'ind' ? P.resOpts[0] : P.res;
      const ops = shuffle(P.resOpts.map(o => `\\(${o}\\)`));
      escolha(box, '<b>3.</b> Qual é agora o valor do limite?', ops, ops.indexOf(`\\(${certoTxt}\\)`), (b) => {
        if (P.res === 'ind') { resumo.push('ainda indeterminado: aplicar de novo'); atualiza(); k++; seguinte(b, 'Aplicar de novo a regra de Cauchy', passoDerivar); }
        else { resumo.push(`\\(=${P.res}\\)`); atualiza(); barra(3); box.querySelector('.dx-fb').innerHTML += ` &nbsp; Portanto \\(${L.lim}=${P.res}\\).`; tex(box.querySelector('.dx-fb')); seguinte(b, 'Novo limite', novo); }
      }, { colunas: 2, explica: P.resTxt, ajudas: [{ rotulo: 'Como fazer?', html: 'Substitui no novo quociente. Se voltares a obter \\(\\frac00\\) ou \\(\\frac\\infty\\infty\\), aplica a regra de Cauchy outra vez.' }] });
    }
    $('[data-nova]').addEventListener('click', novo);
    novo();
  }

  function init() {
    document.querySelectorAll('.gerador-racional').forEach(el => { if (!el._g) { el._g = 1; geradorRacional(el); } });
    document.querySelectorAll('.gerador-diagrama').forEach(el => { if (!el._g) { el._g = 1; geradorDiagrama(el); } });
    document.querySelectorAll('.gerador-trig-inv').forEach(el => { if (!el._g) { el._g = 1; geradorTrigInv(el); } });
    document.querySelectorAll('.cauchy-guiado').forEach(el => { if (!el._g) { el._g = 1; cauchyGuiado(el); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
