# Gera assets/js/estudo-banco.js: banco de funções com o estudo completo verificado com sympy.
# Uso: python3 tools/estudo-banco.py
import sympy as sp, json, os, random
from sympy.calculus.util import function_range, continuous_domain
random.seed(7)
x = sp.symbols('x', real=True)
oo = sp.oo
def L(e):
    return sp.latex(e, ln_notation=True).replace('\\operatorname{atan}', '\\arctan')

def itex(I):
    """Intervalo/união em TeX à portuguesa (]a,b[)."""
    if I == sp.S.Reals: return '\\R'
    if isinstance(I, sp.Union): return '\\cup'.join(itex(a) for a in I.args)
    if isinstance(I, sp.FiniteSet): return '\\{' + ','.join(L(a) for a in I) + '\\}'
    if isinstance(I, sp.Complement) or I == sp.S.EmptySet: return L(I)
    a, b = I.start, I.end
    lo = ('[' if not I.left_open and a != -oo else ']') + ('-\\infty' if a == -oo else L(a))
    hi = ('+\\infty' if b == oo else L(b)) + (']' if not I.right_open and b != oo else '[')
    return lo + ',' + hi

def dtex(D):
    if D is sp.S.Reals: return '\\R'
    c = sp.S.Reals - D
    if isinstance(c, sp.FiniteSet): return '\\R\\setminus' + itex(c)
    return itex(D)

def pieces(D, pts):
    """Divide o domínio em subintervalos abertos pelos pontos pts."""
    ivs = list(D.args) if isinstance(D, sp.Union) else [D]
    out = []
    for I in ivs:
        cuts = sorted([p for p in pts if I.start < p < I.end])
        ends = [I.start] + cuts + [I.end]
        for a, b in zip(ends, ends[1:]): out.append((a, b))
    return out

def mid(a, b):
    if a == -oo and b == oo: return 0
    if a == -oo: return b - 1
    if b == oo: return a + 1
    return (a + b) / 2

def signs(g, D, pts):
    return [(a, b, 1 if sp.N(g.subs(x, mid(a, b))) > 0 else -1) for a, b in pieces(D, pts)]

def rtex(pts):
    return ', '.join(f'x={L(p)}' for p in pts) if pts else ''

def fecha(a, b, D):
    """Intervalo fechado nos extremos que pertencem ao domínio."""
    if a == -oo and b == oo: return '\\R'
    A = '-\\infty' if a == -oo else L(a); B = '+\\infty' if b == oo else L(b)
    lo = '[' if a != -oo and D.contains(a) else ']'; hi = ']' if b != oo and D.contains(b) else '['
    return f'{lo}{A},{B}{hi}'

def mono_txt(f, fp, D, crit, inverte=False):
    sg = signs(fp, D, crit)
    if inverte: sg = [(a, b, -s) for a, b, s in sg]
    cres = [fecha(a, b, D) for a, b, s in sg if s > 0]; dec = [fecha(a, b, D) for a, b, s in sg if s < 0]
    t = []
    if cres: t.append('crescente em \\(' + '\\) e em \\('.join(cres) + '\\)')
    if dec: t.append('decrescente em \\(' + '\\) e em \\('.join(dec) + '\\)')
    ext = []
    for p in crit:
        esq = [s for a, b, s in sg if b == p]; dir_ = [s for a, b, s in sg if a == p]
        if esq and dir_ and esq[0] != dir_[0]:
            ext.append(('máximo' if esq[0] > 0 else 'mínimo') + f' relativo em \\(x={L(p)}\\), \\(f({L(p)})={L(sp.simplify(f.subs(x, p)))}\\)')
    s = '; '.join(t).capitalize() if t else ''
    s = s[0].upper() + s[1:]
    return s + ('. ' + '; '.join(ext).capitalize() + '.' if ext else '. Não tem extremos.')

def conc_txt(f, fpp, D, infl, inverte=False):
    sg = signs(fpp, D, infl)
    if inverte: sg = [(a, b, -s) for a, b, s in sg]
    up = [fecha(a, b, D) for a, b, s in sg if s > 0]; dn = [fecha(a, b, D) for a, b, s in sg if s < 0]
    t = []
    if up: t.append('concavidade voltada para cima em \\(' + '\\) e em \\('.join(up) + '\\)')
    if dn: t.append('voltada para baixo em \\(' + '\\) e em \\('.join(dn) + '\\)')
    pi = []
    for p in infl:
        esq = [s for a, b, s in sg if b == p]; dir_ = [s for a, b, s in sg if a == p]
        if esq and dir_ and esq[0] != dir_[0]: pi.append(f'\\(x={L(p)}\\)')
    s = '; '.join(t); s = s[0].upper() + s[1:]
    return s + ('. Ponto' + ('s' if len(pi) > 1 else '') + ' de inflexão: ' + ', '.join(pi) + '.' if pi else '. Não tem pontos de inflexão.')

def reais(eq, D):
    sol = sp.solveset(sp.simplify(eq), x, D)
    if isinstance(sol, sp.FiniteSet): return sorted(sol, key=lambda v: float(v))
    return []

def ass(f, D, fronteira):
    vert, vtxt = [], []
    for p in fronteira:
        lims = []
        for d in ('-', '+'):
            if D.contains(p - sp.Rational(1, 10**6) if d == '-' else p + sp.Rational(1, 10**6)):
                lims.append((d, sp.limit(f, x, p, d)))
        if any(v in (oo, -oo) for _, v in lims): vert.append(p)
        vtxt += [f'\\(\\displaystyle\\lim_{{x\\to {L(p)}^{d}}}f(x)={L(v)}\\)' for d, v in lims]
    nv, ntxt = [], []
    for s, nome in ((oo, '+\\infty'), (-oo, '-\\infty')):
        if not D.contains(10**6 if s == oo else -10**6): continue
        m = sp.limit(f / x, x, s)
        if m.is_finite:
            b = sp.limit(f - m * x, x, s)
            if b.is_finite:
                nv.append((m, b, nome)); ntxt.append(f'\\(x\\to{nome}\\): \\(m=\\lim\\frac{{f(x)}}{{x}}={L(m)}\\), \\(b=\\lim(f(x)-mx)={L(b)}\\)'); continue
        ntxt.append(f'\\(x\\to{nome}\\): \\(\\lim\\frac{{f(x)}}{{x}}={L(m)}\\)' + ('' if m.is_finite else ': não há assíntota'))
    return vert, vtxt, nv, ntxt

def nvtex(nv):
    if not nv: return 'Não tem assíntotas não verticais'
    # juntar quando a mesma reta serve nos dois lados
    grupos = {}
    for m, b, nome in nv: grupos.setdefault((m, b), []).append(nome)
    out = []
    for (m, b), lados in grupos.items():
        y = L(sp.expand(m * x + b))
        lado = 'quando \\(x\\to\\pm\\infty\\)' if len(lados) == 2 else f'quando \\(x\\to{lados[0]}\\)'
        out.append(('Assíntota horizontal' if m == 0 else 'Assíntota oblíqua') + f' \\(y={y}\\) {lado}')
    return '; '.join(out)

def imagem(f, D, crit):
    U = sp.S.EmptySet
    for a, b in pieces(D, crit):
        def val(p, lado):
            if p in (oo, -oo): return sp.limit(f, x, p), False
            if D.contains(p): return sp.nsimplify(sp.simplify(f.subs(x, p))), True
            return sp.limit(f, x, p, lado), False
        va, ca = val(a, '+'); vb, cb = val(b, '-')
        lo, hi, clo, chi = (va, vb, ca, cb) if sp.N(va) <= sp.N(vb) else (vb, va, cb, ca)
        U = U | sp.Interval(lo, hi, not clo or lo == -oo, not chi or hi == oo)
    return U

FAM = []
def fam(expr, D, fronteira, rc, nota='', crit=None, infl=None):
    FAM.append(dict(f=expr, D=D, fr=fronteira, rc=rc, nota=nota, crit=crit, infl=infl))

R = sp.Rational
# --- exponenciais vezes polinómios
for r1, r2 in [(-3, 1), (-1, 2)]:
    b = -(r1 + r2) - 2; c = r1 * r2 - b
    fam((x**2 + b * x + c) * sp.exp(x), sp.S.Reals, [], 'Em \\(-\\infty\\) obtém-se \\(\\infty\\times0\\): escreve \\(f(x)=\\dfrac{x^2+\\cdots}{e^{-x}}\\) e aplica a regra de Cauchy duas vezes.')
for a_, b_ in [(1, 0), (1, -1)]:
    fam((a_ * x + b_) * sp.exp(-x), sp.S.Reals, [], 'Em \\(+\\infty\\): \\(\\dfrac{ax+b}{e^{x}}\\) dá \\(\\frac\\infty\\infty\\); pela regra de Cauchy \\(\\lim\\limits_{x\\to+\\infty}\\dfrac{a}{e^x}=0\\).')
fam(x**2 * sp.exp(-x), sp.S.Reals, [], 'Em \\(+\\infty\\): \\(\\dfrac{x^2}{e^x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2x}{e^x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2}{e^x}=0\\).')
fam(x * sp.exp(x), sp.S.Reals, [], 'Em \\(-\\infty\\): \\(xe^x=\\dfrac{x}{e^{-x}}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to-\\infty}\\dfrac{1}{-e^{-x}}=0\\).')
# --- exponenciais com x² no expoente (exame 2025/26) e logística
fam(x * sp.exp(-x**2), sp.S.Reals, [], 'Em \\(\\pm\\infty\\): \\(\\dfrac{x}{e^{x^2}}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{1}{2x\\,e^{x^2}}=0\\).')
fam(sp.exp(-x**2), sp.S.Reals, [], 'Quando \\(x\\to\\pm\\infty\\), \\(-x^2\\to-\\infty\\) e \\(e^{-x^2}\\to0\\).')
fam(sp.exp(x) / (1 + sp.exp(x)), sp.S.Reals, [], 'Em \\(+\\infty\\): \\(\\dfrac{e^x}{1+e^x}\\) dá \\(\\frac\\infty\\infty\\); \\(\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{e^x}=1\\). Em \\(-\\infty\\) o limite é \\(0\\).')
fam(sp.exp(x) / x, sp.S.Reals - sp.FiniteSet(0), [0], 'Em \\(+\\infty\\): \\(m=\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{x^2}\\) dá \\(\\frac\\infty\\infty\\); duas aplicações da regra de Cauchy mostram que \\(m=+\\infty\\).')
fam(sp.exp((x + 1) / x), sp.S.Reals - sp.FiniteSet(0), [0], 'Em \\(0^-\\): \\(\\frac{x+1}{x}\\to-\\infty\\), logo \\(f\\to0\\); em \\(0^+\\): \\(f\\to+\\infty\\).')
# --- logaritmos
fam(sp.log(x) / x, sp.Interval.open(0, oo), [0], 'Em \\(+\\infty\\): \\(\\dfrac{\\ln x}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{1/x}{1}=0\\).')
fam(x * sp.log(x), sp.Interval.open(0, oo), [0], 'Em \\(0^+\\): \\(x\\ln x=\\dfrac{\\ln x}{1/x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to0^+}\\dfrac{1/x}{-1/x^2}=\\lim\\limits_{x\\to0^+}(-x)=0\\): não há assíntota vertical.')
fam(x - sp.log(x), sp.Interval.open(0, oo), [0], 'Em \\(+\\infty\\): \\(m=\\lim\\limits_{x\\to+\\infty}\\Big(1-\\dfrac{\\ln x}{x}\\Big)=1\\) (regra de Cauchy em \\(\\frac{\\ln x}{x}\\)), mas \\(b=\\lim\\limits_{x\\to+\\infty}(-\\ln x)=-\\infty\\): não há assíntota.')
fam(sp.log(x)**2, sp.Interval.open(0, oo), [0], 'Em \\(+\\infty\\): \\(m=\\lim\\limits_{x\\to+\\infty}\\dfrac{(\\ln x)^2}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2\\ln x}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2}{x}=0\\), mas \\(b=+\\infty\\).')
fam(sp.log(x**2 + 1), sp.S.Reals, [], 'Em \\(\\pm\\infty\\): \\(m=\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{\\ln(x^2+1)}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{2x}{x^2+1}=0\\), mas \\(b=+\\infty\\): não há assíntotas.')
fam(x / sp.log(x), sp.Interval.open(0, 1) | sp.Interval.open(1, oo), [0, 1], 'Em \\(+\\infty\\): \\(\\dfrac{x}{\\ln x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{1}{1/x}=+\\infty\\); em \\(0^+\\) o limite é \\(0\\).')
# --- arco-tangente
fam(x - 2 * sp.atan(x), sp.S.Reals, [], 'Como \\(\\arctan x\\to\\pm\\frac\\pi2\\), obtém-se \\(b=\\mp\\pi\\).')
fam(x * sp.atan(x), sp.S.Reals, [], crit=[sp.Integer(0)], infl=[], rc='Em \\(+\\infty\\): \\(m=\\frac\\pi2\\) e \\(b=\\lim\\limits_{x\\to+\\infty}x\\big(\\arctan x-\\frac\\pi2\\big)=\\lim\\limits_{x\\to+\\infty}\\dfrac{\\arctan x-\\frac\\pi2}{1/x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{\\frac{1}{1+x^2}}{-\\frac{1}{x^2}}=-1\\).')
fam(sp.atan(1 / x), sp.S.Reals - sp.FiniteSet(0), [0], 'Em \\(0^\\pm\\): \\(\\frac1x\\to\\pm\\infty\\), logo \\(f\\to\\pm\\frac\\pi2\\) (valores finitos: não há assíntota vertical).')
# --- polinómios, racionais e raízes
fam(x**3 - 3 * x, sp.S.Reals, [], 'Um polinómio de grau \\(\\ge2\\) não tem assíntotas: \\(\\lim\\limits_{x\\to\\pm\\infty}\\frac{f(x)}{x}=+\\infty\\).')
fam(x**3 + 3 * x**2 - 9 * x, sp.S.Reals, [], 'Exame 2024/25. Um polinómio de grau \\(\\ge2\\) não tem assíntotas.')
fam(x**2 / (x - 1), sp.S.Reals - sp.FiniteSet(1), [1], 'Divide os polinómios ou calcula \\(m\\) e \\(b\\) pela definição.')
fam((x**2 + 3) / (x + 1), sp.S.Reals - sp.FiniteSet(-1), [-1], 'Divide os polinómios ou calcula \\(m\\) e \\(b\\) pela definição.')
fam(x / (x**2 + 1), sp.S.Reals, [], 'Grau do numerador menor do que o do denominador: \\(y=0\\).')
fam(x**2 / (x**2 - 4), sp.S.Reals - sp.FiniteSet(-2, 2), [-2, 2], 'Dois pontos fora do domínio: estuda os limites laterais em \\(x=-2\\) e em \\(x=2\\).')
fam(sp.sqrt(x**2 + 1), sp.S.Reals, [], 'Em \\(+\\infty\\): \\(b=\\lim\\limits_{x\\to+\\infty}\\big(\\sqrt{x^2+1}-x\\big)=\\lim\\limits_{x\\to+\\infty}\\dfrac{1}{\\sqrt{x^2+1}+x}=0\\) (multiplicar pelo conjugado).')
fam(x * sp.sqrt(4 - x**2), sp.Interval(-2, 2), [], 'O domínio é limitado: não há assíntotas.')

banco = []
for F in FAM:
    f, D = F['f'], F['D']
    fp = sp.factor(sp.simplify(sp.diff(f, x))); fpp = sp.factor(sp.simplify(sp.diff(f, x, 2)))
    zeros = reais(f, D)
    crit = F['crit'] if F['crit'] is not None else reais(sp.numer(sp.together(fp)), D)
    infl = F['infl'] if F['infl'] is not None else reais(sp.numer(sp.together(fpp)), D)
    vert, vtxt, nv, ntxt = ass(f, D, F['fr'])
    cd = imagem(f, D, crit)
    try:
        cd2 = function_range(f, x, D)
        if cd2 != cd: print('AVISO contradominio (confirmar):', f, cd, cd2)
    except Exception as e:
        print('(function_range falhou para', f, '- usado só o método próprio)')
    ok = all(len(s) < 900 for s in (L(fp), L(fpp)))
    if not ok: continue
    vt = (('Assíntotas verticais ' if len(vert) > 1 else 'Assíntota vertical ') + ' e '.join(f'\\(x={L(p)}\\)' for p in vert)) if vert else 'Não tem assíntotas verticais'
    item = dict(
        f=L(f), D=dtex(D),
        zeros=('\\(' + ',\\ '.join(f'x={L(z)}' for z in zeros) + '\\)') if zeros else 'Não tem zeros',
        av=vt, avTxt=vtxt, anv=nvtex(nv), anvTxt=ntxt, rc=F['rc'] or F['nota'],
        fp=L(fp), mono=mono_txt(f, fp, D, crit), monoErr=mono_txt(f, fp, D, crit, True),
        fpp=L(fpp), conc=conc_txt(f, fpp, D, infl), concErr=conc_txt(f, fpp, D, infl, True),
        cd=itex(cd), cont=('\\(f\\) é contínua em todo o domínio: ' + ('produto/quociente/composta de funções contínuas.' )),
        expr=sp.pycode(f).replace('math.', '').replace('log', 'ln').replace('atan', 'arctan'),
        av_x=[float(p) for p in vert], anv_mb=[[float(m), float(b)] for m, b, _ in nv],
        pts=[[float(p), float(f.subs(x, p))] for p in crit + infl],
    )
    # distratores
    pool_D = ['[-2,2]', ']-2,2[', '\\R\\setminus\\{-2,2\\}', '\\R', '\\R\\setminus\\{0\\}', ']0,+\\infty[', '[0,+\\infty[', '\\R\\setminus\\{1\\}', ']-\\infty,0[\\cup]0,+\\infty[', '\\R\\setminus\\{-1\\}']
    cand = [d for d in pool_D if d != item['D'] and not (item['D'] == '\\R\\setminus\\{0\\}' and d == ']-\\infty,0[\\cup]0,+\\infty[')]
    item['Dops'] = [item['D']] + random.sample(cand, 3)
    wrongfp = [L(sp.factor(sp.simplify(sp.diff(f, x) * -1))), L(sp.factor(sp.simplify(sp.diff(f, x) + sp.diff(f, x, 2)))), L(sp.factor(sp.simplify(sp.diff(f, x, 2))))]
    item['fpOps'] = list(dict.fromkeys([item['fp']] + wrongfp))[:4]
    wrongfpp = [L(sp.factor(sp.simplify(-sp.diff(f, x, 2)))), item['fp'], L(sp.factor(sp.simplify(sp.diff(f, x, 3))))]
    item['fppOps'] = list(dict.fromkeys([item['fpp']] + wrongfpp))[:4]
    cdw = set()
    for alt in [sp.S.Reals, sp.Interval(0, oo), sp.Interval.open(sp.N(0), oo)]:
        cdw.add(itex(alt))
    try:
        if isinstance(cd, sp.Interval):
            cdw.add(itex(sp.Interval(cd.start, cd.end, not cd.left_open, not cd.right_open)))
    except Exception: pass
    item['cdOps'] = list(dict.fromkeys([item['cd']] + sorted(cdw - {item['cd']})))[:4]
    zops = [item['zeros'], 'Não tem zeros', '\\(x=0\\)', '\\(x=1\\)', '\\(x=-1\\)']
    item['zOps'] = list(dict.fromkeys(zops))[:4]
    avops = [item['av'], 'Não tem assíntotas verticais', 'Assíntota vertical \\(x=0\\)', 'Assíntota vertical \\(x=1\\)', 'Assíntota vertical \\(x=-1\\)']
    item['avOps'] = list(dict.fromkeys(avops))[:4]
    anvops = [item['anv'], 'Não tem assíntotas não verticais', 'Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)', 'Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)', 'Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)']
    item['anvOps'] = list(dict.fromkeys(anvops))[:4]
    # janela do gráfico
    xs = [p for p, _ in item['pts']] + item['av_x'] + [float(z) for z in zeros]
    lo = min(xs + [0]) - 3; hi = max(xs + [0]) + 3
    if D.inf == 0: lo = -0.5
    import math
    ys = [v for _, v in item['pts']] + [0.0] + [b_ for _, b_ in item['anv_mb']]
    for xv in (lo, hi):
        try:
            v = float(f.subs(x, xv))
            if math.isfinite(v) and abs(v) < 4 * (max(map(abs, ys)) + 2): ys.append(v)
        except Exception: pass
    ymin, ymax = min(ys), max(ys); pad = max(1.0, 0.45 * (ymax - ymin))
    item['janela'] = [lo, hi, ymin - pad, ymax + pad]
    banco.append(item)

js = '/* Banco gerado com sympy (estudo completo de funções). Não editar à mão: python3 tools/estudo-banco.py */\nwindow.ESTUDO_BANCO = ' + json.dumps(banco, ensure_ascii=False, indent=0) + ';\n'
open(os.path.join(os.path.dirname(__file__), '..', 'assets', 'js', 'estudo-banco.js'), 'w').write(js)
for b in banco: print(b['f'], '|', b['D'], '|', b['zeros'], '|', b['av'], '|', b['anv'], '|', b['cd']); print('   ', b['mono']); print('   ', b['conc'])
