# Gera assets/js/taylor-banco.js: exercícios de Taylor/Mac-Laurin com a resolução completa, verificados com sympy.
# Uso: python3 tools/taylor-banco.py
import sympy as sp, json, os, re
x = sp.symbols('x'); E = sp.E; R = sp.Rational; pi = sp.pi

def L(e):
    return sp.latex(e, ln_notation=True).replace('\\operatorname{atan}', '\\arctan')

EXP = '\\((e^{kx})\'=k\\,e^{kx}\\)'
TRIG = '\\((\\sin(kx))\'=k\\cos(kx)\\), \\((\\cos(kx))\'=-k\\sin(kx)\\)'
POT = '\\((x^r)\'=r\\,x^{r-1}\\)'
PROD = 'regra do produto: \\((u\\,v)\'=u\'v+u\\,v\'\\)'
# (f, f em TeX, a, n, x0, valor a aproximar, regra(s) úteis, x0 em TeX (opcional))
items = [
 (sp.exp(x), 'e^{x}', 0, 3, R(1, 5), 'e^{0{,}2}', '\\((e^x)\'=e^x\\)'),
 (sp.exp(2*x), 'e^{2x}', 0, 3, R(1, 10), 'e^{0{,}2}', EXP),
 (sp.exp(3*x), 'e^{3x}', 0, 3, R(1, 10), 'e^{0{,}3}', EXP),
 (sp.exp(-x), 'e^{-x}', 0, 3, R(1, 10), 'e^{-0{,}1}', EXP + ' (aqui \\(k=-1\\))'),
 (sp.sin(x), '\\sin x', 0, 3, R(1, 10), '\\sin(0{,}1)', '\\((\\sin x)\'=\\cos x\\), \\((\\cos x)\'=-\\sin x\\)'),
 (sp.sin(3*x), '\\sin(3x)', 0, 3, R(1, 10), '\\sin(0{,}3)', TRIG),
 (sp.cos(x), '\\cos x', 0, 4, R(1, 5), '\\cos(0{,}2)', '\\((\\sin x)\'=\\cos x\\), \\((\\cos x)\'=-\\sin x\\)'),
 (sp.cos(2*x), '\\cos(2x)', 0, 2, R(1, 10), '\\cos(0{,}2)', TRIG),
 (sp.log(1+x), '\\ln(1+x)', 0, 3, R(1, 10), '\\ln(1{,}1)', '\\((\\ln(1+x))\'=\\frac{1}{1+x}=(1+x)^{-1}\\) e \\(((1+x)^r)\'=r(1+x)^{r-1}\\)', None, ['\\ln(1+x)', '\\frac{1}{1+x}', '-\\frac{1}{(1+x)^{2}}', '\\frac{2}{(1+x)^{3}}']),
 (1/(1-x), '\\dfrac{1}{1-x}', 0, 3, R(1, 10), '\\dfrac{1}{0{,}9}', '\\(\\frac{1}{1-x}=(1-x)^{-1}\\) e \\(((1-x)^r)\'=-r(1-x)^{r-1}\\) (regra da cadeia)', None, ['\\frac{1}{1-x}', '\\frac{1}{(1-x)^{2}}', '\\frac{2}{(1-x)^{3}}', '\\frac{6}{(1-x)^{4}}']),
 (sp.exp(2*x)+1, 'e^{2x}+1', 0, 3, R(1, 10), 'e^{0{,}2}+1', EXP + ' e a derivada de uma constante é \\(0\\)'),
 (x*sp.exp(x), 'x\\,e^{x}', 0, 3, R(1, 10), '0{,}1\\,e^{0{,}1}', PROD),
 ((1+x)**5, '(1+x)^5', 0, 2, R(1, 10), '1{,}1^{5}', '\\(((1+x)^r)\'=r(1+x)^{r-1}\\)', None, ['(1+x)^{5}', '5(1+x)^{4}', '20(1+x)^{3}']),
 (sp.atan(x), '\\arctan x', 0, 3, R(1, 10), '\\arctan(0{,}1)', '\\((\\arctan x)\'=\\frac{1}{1+x^2}=(1+x^2)^{-1}\\); depois \\((u^r)\'=r\\,u^{r-1}u\'\\) e a regra do produto', None, ['\\arctan x', '\\frac{1}{1+x^{2}}', '-\\frac{2x}{(1+x^{2})^{2}}', '\\frac{6x^{2}-2}{(1+x^{2})^{3}}']),
 # em torno de a ≠ 0
 (sp.log(x), '\\ln x', 1, 3, R(11, 10), '\\ln(1{,}1)', '\\((\\ln x)\'=\\frac1x=x^{-1}\\) e ' + POT),
 (x*sp.log(x), 'x\\ln x', 1, 3, R(11, 10), '1{,}1\\ln(1{,}1)', PROD + ', \\((\\ln x)\'=\\frac1x\\)'),
 (x**2*sp.log(x), 'x^2\\ln x', 1, 3, R(11, 10), '1{,}1^2\\ln(1{,}1)', PROD + ', \\((\\ln x)\'=\\frac1x\\)'),
 (sp.sqrt(x), '\\sqrt{x}', 4, 2, R(41, 10), '\\sqrt{4{,}1}', '\\(\\sqrt x=x^{1/2}\\) e ' + POT),
 (sp.sqrt(x), '\\sqrt{x}', 9, 2, R(46, 5), '\\sqrt{9{,}2}', '\\(\\sqrt x=x^{1/2}\\) e ' + POT),
 (sp.sqrt(x), '\\sqrt{x}', 1, 2, R(6, 5), '\\sqrt{1{,}2}', '\\(\\sqrt x=x^{1/2}\\) e ' + POT),
 (1/x, '\\dfrac{1}{x}', 1, 3, R(11, 10), '\\dfrac{1}{1{,}1}', '\\(\\frac1x=x^{-1}\\) e ' + POT),
 (1/(x+2), '\\dfrac{1}{x+2}', -1, 3, R(-9, 10), '\\dfrac{1}{1{,}1}', '\\(\\frac{1}{x+2}=(x+2)^{-1}\\) e \\(((x+2)^r)\'=r(x+2)^{r-1}\\)'),
 (x**20, 'x^{20}', 1, 3, R(11, 10), '1{,}1^{20}', POT),
 (sp.exp(x), 'e^{x}', 1, 2, R(11, 10), 'e^{1{,}1}', '\\((e^x)\'=e^x\\)'),
 (sp.exp(-x), 'e^{-x}', 1, 3, R(11, 10), 'e^{-1{,}1}', EXP + ' (aqui \\(k=-1\\))'),
 (x**3-2*x, 'x^3-2x', 2, 2, R(21, 10), '2{,}1^3-2\\cdot 2{,}1', POT),
 (sp.sin(x), '\\sin x', pi, 3, pi+R(1, 10), '\\sin(\\pi+0{,}1)', '\\((\\sin x)\'=\\cos x\\), \\((\\cos x)\'=-\\sin x\\), \\(\\sin\\pi=0\\), \\(\\cos\\pi=-1\\)', '\\pi+0{,}1'),
 (sp.cos(x), '\\cos x', pi, 2, pi+R(1, 5), '\\cos(\\pi+0{,}2)', '\\((\\sin x)\'=\\cos x\\), \\((\\cos x)\'=-\\sin x\\), \\(\\sin\\pi=0\\), \\(\\cos\\pi=-1\\)', '\\pi+0{,}2'),
]

def fmt(v, casas=6):
    v = float(v); s = f"{v:.{casas}f}".rstrip('0').rstrip('.')
    return s.replace('.', '{,}')

def var(a, k):
    """(x-a)^k em TeX."""
    if k == 0: return ''
    b = 'x' if a == 0 else (f'(x-{L(a)})' if not (a < 0) else f'(x+{L(-a)})')
    return b if k == 1 else b + f'^{{{k}}}'

def coef(c):
    c = sp.nsimplify(c) if not c.has(E) else sp.simplify(c)
    return c

def ptex(cs, a, h=None):
    """Polinómio com coeficientes cs; se h (TeX) for dado, substitui (x-a) por (h)."""
    s = ''
    for k, c in enumerate(cs):
        c = coef(sp.sympify(c))
        if c == 0: continue
        neg = c.could_extract_minus_sign(); ab = -c if neg else c
        v = var(a, k) if h is None else ('' if k == 0 else f'({h})' + (f'^{{{k}}}' if k > 1 else ''))
        if ab == 1 and k > 0: co = ''
        else:
            co = L(ab)
            if k > 0 and ab.is_Add: co = '\\left(' + co + '\\right)'
            if h is not None and k > 0: co += '\\cdot'
        s += ('-' if neg else ('+' if s else '')) + co + v
    return s or '0'

def subst(d, a):
    """f^{(k)}(a) escrito com a substituição à vista: ex. 2e^{2\\cdot 0}."""
    Q = sp.Symbol('Q')
    s = L(d.subs(x, Q))
    s = re.sub(r'(?<=[0-9}])\s*Q', r' \\cdot Q', s)
    s = re.sub(r'Q\s+(?=[a-zA-Z]|\\(?!right))', r'Q \\cdot ', s)
    val = L(a)
    if a < 0: val = '(' + val + ')'
    return s.replace('Q', '\\ca{' + val + '}')

def derivada_meio(prev):
    """Passo intermédio quando a derivada anterior é um produto u·v (regra do produto)."""
    c, rest = prev.as_coeff_Mul()
    fs = [f for f in sp.Mul.make_args(rest) if f.has(x)]
    if len(fs) != 2 or len(sp.Mul.make_args(rest)) != 2: return None
    u, v = fs
    du, dv = sp.diff(u, x), sp.diff(v, x)
    p = lambda e: ('\\left(' + L(e) + '\\right)') if (e.is_Add or e.could_extract_minus_sign()) else L(e)
    t1 = p(v) if du == 1 else f'{p(du)}\\,{p(v)}'
    t2 = p(u) if dv == 1 else f'{p(u)}\\,{p(dv)}'
    t = f'{t1}+{t2}'
    if c != 1: t = (L(c) if c != -1 else '-') + '\\left(' + t + '\\right)'
    return t

def substTex(s, a):
    val = L(a)
    if a < 0: val = '(' + val + ')'
    s = re.sub(r'(?<=[0-9])x', r'\\cdot x', s)
    return re.sub(r'(?<![a-zA-Z\\])x(?![a-zA-Z])', lambda m: '\\ca{' + val + '}', s)

def E1(t):
    return t.replace('e^{-1}', '\\frac{1}{e}')

def ordem(k):
    return 'f' if k == 0 else ('f' + "'" * k if k <= 3 else f'f^{{({k})}}')

banco = []
for it in items:
    f, ft, a, n, x0, alvo, regra = it[:7]
    x0t = it[7] if len(it) > 7 and it[7] else fmt(x0)
    manual = it[8] if len(it) > 8 else None
    a = sp.sympify(a)
    ders = [f] + [sp.simplify(sp.diff(f, x, k)) for k in range(1, n + 1)]
    vals = [sp.simplify(d.subs(x, a)) for d in ders]
    cs = [vals[k] / sp.factorial(k) for k in range(n + 1)]
    P = sum(cs[k] * (x - a)**k for k in range(n + 1))
    # verificação independente: série de Taylor do sympy
    serie = sp.series(f, x, a, n + 1).removeO()
    assert sp.simplify(sp.expand(serie - P)) == 0, (ft, serie, P)
    dlin = []
    dtex = manual or [L(d) for d in ders]
    for k in range(1, n + 1):
        meio = None if manual else derivada_meio(ders[k - 1])
        r = dtex[k]
        dlin.append(dict(o=k, meio=meio, d=r) if meio and meio != r else dict(o=k, d=r))
    vlin = []
    for k in range(n + 1):
        sb, v = (substTex(dtex[k], a) if manual else subst(ders[k], a)), E1(L(vals[k]))
        vlin.append(dict(o=k, sub=sb if sb.replace('\\ca{', '').replace('}', '') != v else '', v=v))
    # linha com os valores substituídos na fórmula
    termos = []
    av = var(a, 1)
    for k in range(n + 1):
        v = vals[k]
        vt = L(v)
        if k == 0: termos.append(vt); continue
        pw = var(a, k)
        if k == 1:
            t = (('\\left(' + vt + '\\right)') if (v.could_extract_minus_sign() or v.is_Add) else vt) + '\\,' + pw
        else:
            simples = v.is_Integer or v == E or (v.is_Mul and all(q.is_Integer or q.is_Symbol or q == E or q.is_Pow and q.exp.is_Integer and q.exp > 0 for q in sp.Mul.make_args(v)))
            if v.is_Integer or (simples and not v.could_extract_minus_sign()):
                t = f'\\frac{{{vt}}}{{{k}!}}' + pw
            else:
                t = f'\\frac{{1}}{{{k}!}}\\left({vt}\\right)' + pw
        termos.append(t)
    Psub = E1('+'.join(termos).replace('+-', '-'))
    h = x0 - a
    ht = fmt(h)
    Pnum = ptex(cs, a, ht)
    aprox = P.subs(x, x0)
    real = f.subs(x, x0)
    av6 = aprox.evalf(30)
    exato = (sp.nsimplify(aprox) * 10**6).is_Integer if not aprox.has(E) else False
    banco.append(dict(f=ft, a=L(a), n=n, regra=regra, f0=dtex[0], dl=dlin, vals=vlin, Psub=Psub, P=E1(ptex(cs, a)),
                      x0=x0t, h=ht, alvo=alvo, Pnum=E1(Pnum), aprox=fmt(av6), exato=bool(exato),
                      real=fmt(real.evalf(30))))

js = "/* Banco gerado com sympy (polinómios de Taylor verificados, com a resolução). Não editar à mão: python3 tools/taylor-banco.py */\nwindow.TAYLOR_BANCO = " + json.dumps(banco, ensure_ascii=False, indent=1) + ";\n"
open(os.path.join(os.path.dirname(__file__), '..', 'assets', 'js', 'taylor-banco.js'), 'w').write(js)
for b in banco:
    print(b['f'], 'a=', b['a'], 'n=', b['n'])
    for d in b['dl']: print('   d', d)
    print('   vals', [(v['sub'], v['v']) for v in b['vals']])
    print('   Psub', b['Psub']); print('   P', b['P']); print('   P(x0)', b['Pnum'], '=', b['aprox'], 'real', b['real'])
