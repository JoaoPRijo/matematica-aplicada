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
def fam(expr, D, fronteira, rc, nota='', crit=None, infl=None, **extra):
    FAM.append(dict(f=expr, D=D, fr=fronteira, rc=rc, nota=nota, crit=crit, infl=infl, **extra))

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
fam(sp.exp(x) / (1 + sp.exp(x)), sp.S.Reals, [], 'Em \\(+\\infty\\): \\(\\dfrac{e^x}{1+e^x}\\) dá \\(\\frac\\infty\\infty\\); \\(\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{e^x}=1\\). Em \\(-\\infty\\) o limite é \\(0\\).', fppTex='\\frac{e^{x}\\left(1-e^{x}\\right)}{\\left(e^{x}+1\\right)^{3}}', fppRows=[('e^{x}', sp.exp(x)), ('1-e^{x}', 1 - sp.exp(x)), ('\\left(e^{x}+1\\right)^{3}', (sp.exp(x) + 1)**3)])
fam(sp.exp(x) / x, sp.S.Reals - sp.FiniteSet(0), [0], 'Em \\(+\\infty\\): \\(m=\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{x^2}\\) dá \\(\\frac\\infty\\infty\\); duas aplicações da regra de Cauchy mostram que \\(m=+\\infty\\).')
fam(sp.exp((x + 1) / x), sp.S.Reals - sp.FiniteSet(0), [0], 'Em \\(0^-\\): \\(\\frac{x+1}{x}\\to-\\infty\\), logo \\(f\\to0\\); em \\(0^+\\): \\(f\\to+\\infty\\).', fpTex='-\\dfrac{e^{\\frac{x+1}{x}}}{x^{2}}', fpRows=[('-1', -sp.Integer(1)), ('e^{\\frac{x+1}{x}}', sp.exp((x + 1) / x)), ('x^{2}', x**2)], fpL=["\\(f'(x)=\\left(\\dfrac{x+1}{x}\\right)'e^{\\frac{x+1}{x}}=\\dfrac{1\\cdot x-(x+1)\\cdot1}{x^{2}}\\,e^{\\frac{x+1}{x}}=-\\dfrac{e^{\\frac{x+1}{x}}}{x^{2}}\\)"], critL=["\\(f'(x)=0\\) é impossível, porque \\(e^{\\frac{x+1}{x}}>0\\)."], fppTex='\\dfrac{(2x+1)\\,e^{\\frac{x+1}{x}}}{x^{4}}', fppRows=[('2x+1', 2 * x + 1), ('e^{\\frac{x+1}{x}}', sp.exp((x + 1) / x)), ('x^{4}', x**4)], fppL=["\\(f''(x)=\\dfrac{2x\\,e^{\\frac{x+1}{x}}+\\frac{1}{x^{2}}e^{\\frac{x+1}{x}}\\cdot x^{2}}{x^{4}}=\\dfrac{(2x+1)\\,e^{\\frac{x+1}{x}}}{x^{4}}\\)"], inflL=["\\(f''(x)=0\\Leftrightarrow 2x+1=0\\Leftrightarrow x=-\\frac12\\) (porque \\(e^{\\frac{x+1}{x}}>0\\))."], zL=['\\(e^{\\frac{x+1}{x}}>0\\) para todo o \\(x\\in D_f\\): \\(f\\) não tem zeros.'])
# --- logaritmos
fam(sp.log(x) / x, sp.Interval.open(0, oo), [0], 'Em \\(+\\infty\\): \\(\\dfrac{\\ln x}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{1/x}{1}=0\\).', fpTex='\\dfrac{1-\\ln x}{x^{2}}', fpRows=[('1-\\ln x', 1 - sp.log(x)), ('x^{2}', x**2)])
fam(x * sp.log(x), sp.Interval.open(0, oo), [0], 'Em \\(0^+\\): \\(x\\ln x=\\dfrac{\\ln x}{1/x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to0^+}\\dfrac{1/x}{-1/x^2}=\\lim\\limits_{x\\to0^+}(-x)=0\\): não há assíntota vertical.')
fam(x - sp.log(x), sp.Interval.open(0, oo), [0], 'Em \\(+\\infty\\): \\(m=\\lim\\limits_{x\\to+\\infty}\\Big(1-\\dfrac{\\ln x}{x}\\Big)=1\\) (regra de Cauchy em \\(\\frac{\\ln x}{x}\\)), mas \\(b=\\lim\\limits_{x\\to+\\infty}(-\\ln x)=-\\infty\\): não há assíntota.', zL=['A equação \\(x-\\ln x=0\\) não se resolve algebricamente.', 'No passo 5 vemos que \\(f\\) tem mínimo absoluto \\(f(1)=1\\); logo \\(f(x)\\ge1>0\\) e \\(f\\) não tem zeros.'])
fam(sp.log(x)**2, sp.Interval.open(0, oo), [0], 'Em \\(+\\infty\\): \\(m=\\lim\\limits_{x\\to+\\infty}\\dfrac{(\\ln x)^2}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2\\ln x}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2}{x}=0\\), mas \\(b=+\\infty\\).')
fam(sp.log(x**2 + 1), sp.S.Reals, [], 'Em \\(\\pm\\infty\\): \\(m=\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{\\ln(x^2+1)}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{2x}{x^2+1}=0\\), mas \\(b=+\\infty\\): não há assíntotas.')
fam(x / sp.log(x), sp.Interval.open(0, 1) | sp.Interval.open(1, oo), [0, 1], 'Em \\(+\\infty\\): \\(\\dfrac{x}{\\ln x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{1}{1/x}=+\\infty\\); em \\(0^+\\) o limite é \\(0\\).', fppTex='\\dfrac{2-\\ln x}{x\\ln^{3}x}', fppRows=[('2-\\ln x', 2 - sp.log(x)), ('x', x), ('\\ln^{3}x', sp.log(x)**3)])
# --- arco-tangente
fam(x - sp.atan(x), sp.S.Reals, [], 'Como \\(\\arctan x\\to\\pm\\frac\\pi2\\) quando \\(x\\to\\pm\\infty\\), obtém-se \\(b=\\lim(f(x)-x)=\\lim(-\\arctan x)=\\mp\\frac\\pi2\\).',
    zL=['\\(f(0)=0-\\arctan 0=0\\), logo \\(x=0\\) é um zero.', 'Como \\(f\\) é estritamente crescente (ver o passo 5), não há outros zeros.'])
fam(x * sp.atan(x), sp.S.Reals, [], crit=[sp.Integer(0)], infl=[], rc='Em \\(+\\infty\\): \\(m=\\frac\\pi2\\) e \\(b=\\lim\\limits_{x\\to+\\infty}x\\big(\\arctan x-\\frac\\pi2\\big)=\\lim\\limits_{x\\to+\\infty}\\dfrac{\\arctan x-\\frac\\pi2}{1/x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{\\frac{1}{1+x^2}}{-\\frac{1}{x^2}}=-1\\).', fpTex='\\arctan x+\\dfrac{x}{1+x^{2}}', fpRows=[], fpL=["\\(f'(x)=1\\cdot\\arctan x+x\\cdot\\dfrac{1}{1+x^{2}}=\\arctan x+\\dfrac{x}{1+x^{2}}\\)"], critL=["As duas parcelas de \\(f'(x)\\) têm o sinal de \\(x\\): são negativas para \\(x<0\\) e positivas para \\(x>0\\).", "Logo \\(f'(x)=0\\Leftrightarrow x=0\\)."], fppL=["\\(f''(x)=\\dfrac{1}{1+x^{2}}+\\dfrac{1\\cdot(1+x^{2})-x\\cdot2x}{(1+x^{2})^{2}}=\\dfrac{(1+x^{2})+(1-x^{2})}{(1+x^{2})^{2}}=\\dfrac{2}{(1+x^{2})^{2}}\\)"])
fam(sp.atan(1 / x), sp.S.Reals - sp.FiniteSet(0), [0], 'Em \\(0^\\pm\\): \\(\\frac1x\\to\\pm\\infty\\), logo \\(f\\to\\pm\\frac\\pi2\\) (valores finitos: não há assíntota vertical).', zL=['\\(\\arctan\\left(\\frac1x\\right)=0\\Leftrightarrow\\frac1x=0\\), que é impossível: \\(f\\) não tem zeros.'], fpTex='-\\dfrac{1}{x^{2}+1}', fpRows=[('-1', -sp.Integer(1)), ('x^{2}+1', x**2 + 1)], fpL=["\\(f'(x)=\\dfrac{\\left(\\frac1x\\right)'}{1+\\left(\\frac1x\\right)^{2}}=\\dfrac{-\\frac{1}{x^{2}}}{1+\\frac{1}{x^{2}}}=-\\dfrac{1}{x^{2}+1}\\)"], critL=["\\(f'(x)<0\\) para todo o \\(x\\in D_f\\): \\(f'(x)=0\\) é impossível."], fppL=["\\(f''(x)=\\left(-(x^{2}+1)^{-1}\\right)'=(x^{2}+1)^{-2}\\cdot 2x=\\dfrac{2x}{\\left(x^{2}+1\\right)^{2}}\\)"])
# --- polinómios, racionais e raízes
fam(x**3 - 3 * x, sp.S.Reals, [], 'Um polinómio de grau \\(\\ge2\\) não tem assíntotas: \\(\\lim\\limits_{x\\to\\pm\\infty}\\frac{f(x)}{x}=+\\infty\\).')
fam(x**3 + 3 * x**2 - 9 * x, sp.S.Reals, [], 'Exame 2024/25. Um polinómio de grau \\(\\ge2\\) não tem assíntotas.')
fam(x**2 / (x - 1), sp.S.Reals - sp.FiniteSet(1), [1], 'Divide os polinómios ou calcula \\(m\\) e \\(b\\) pela definição.')
fam((x**2 + 3) / (x + 1), sp.S.Reals - sp.FiniteSet(-1), [-1], 'Divide os polinómios ou calcula \\(m\\) e \\(b\\) pela definição.')
fam(x / (x**2 + 1), sp.S.Reals, [], 'Grau do numerador menor do que o do denominador: \\(y=0\\).')
fam(x**2 / (x**2 - 4), sp.S.Reals - sp.FiniteSet(-2, 2), [-2, 2], 'Dois pontos fora do domínio: estuda os limites laterais em \\(x=-2\\) e em \\(x=2\\).', fpTex='\\dfrac{-8x}{\\left(x^{2}-4\\right)^{2}}', fpRows=[('-8', -sp.Integer(8)), ('x', x), ('\\left(x^{2}-4\\right)^{2}', (x**2 - 4)**2)], fppTex='\\dfrac{8\\left(3x^{2}+4\\right)}{\\left(x^{2}-4\\right)^{3}}', fppRows=[('8\\left(3x^{2}+4\\right)', 8 * (3 * x**2 + 4)), ('\\left(x^{2}-4\\right)^{3}', (x**2 - 4)**3)], fppL=["\\(f''(x)=\\dfrac{-8\\left(x^{2}-4\\right)^{2}-(-8x)\\cdot2\\left(x^{2}-4\\right)\\cdot2x}{\\left(x^{2}-4\\right)^{4}}=\\dfrac{-8\\left(x^{2}-4\\right)+32x^{2}}{\\left(x^{2}-4\\right)^{3}}=\\dfrac{8\\left(3x^{2}+4\\right)}{\\left(x^{2}-4\\right)^{3}}\\)"])
fam(sp.sqrt(x**2 + 1), sp.S.Reals, [], 'Em \\(+\\infty\\): \\(b=\\lim\\limits_{x\\to+\\infty}\\big(\\sqrt{x^2+1}-x\\big)=\\lim\\limits_{x\\to+\\infty}\\dfrac{1}{\\sqrt{x^2+1}+x}=0\\) (multiplicar pelo conjugado).')
fam(x * sp.sqrt(4 - x**2), sp.Interval(-2, 2), [], 'O domínio é limitado: não há assíntotas.', fpTex='\\dfrac{4-2x^{2}}{\\sqrt{4-x^{2}}}', fpRows=[('4-2x^{2}', 4 - 2 * x**2), ('\\sqrt{4-x^{2}}', sp.sqrt(4 - x**2))], fpL=["\\(f'(x)=1\\cdot\\sqrt{4-x^{2}}+x\\cdot\\dfrac{-2x}{2\\sqrt{4-x^{2}}}=\\dfrac{(4-x^{2})-x^{2}}{\\sqrt{4-x^{2}}}=\\dfrac{4-2x^{2}}{\\sqrt{4-x^{2}}}\\)"], critL=["\\(f'(x)=0\\Leftrightarrow 4-2x^{2}=0\\Leftrightarrow x=\\pm\\sqrt2\\) (em \\(x=\\pm2\\) a derivada não existe)."], fppTex='\\dfrac{2x\\left(x^{2}-6\\right)}{\\left(4-x^{2}\\right)\\sqrt{4-x^{2}}}', fppRows=[('2x', 2 * x), ('x^{2}-6', x**2 - 6), ('\\left(4-x^{2}\\right)\\sqrt{4-x^{2}}', (4 - x**2)**sp.Rational(3, 2))], fppL=["\\(f''(x)=\\dfrac{-4x\\sqrt{4-x^{2}}-(4-2x^{2})\\cdot\\frac{-x}{\\sqrt{4-x^{2}}}}{4-x^{2}}=\\dfrac{2x\\left(x^{2}-6\\right)}{\\left(4-x^{2}\\right)\\sqrt{4-x^{2}}}\\)"], inflL=["\\(f''(x)=0\\Leftrightarrow x=0\\) (de \\(x^{2}-6=0\\) viria \\(x=\\pm\\sqrt6\\notin D_f\\))."], zL=['Lei do anulamento do produto: \\(x=0\\ \\vee\\ \\sqrt{4-x^{2}}=0\\)', '\\(\\sqrt{4-x^{2}}=0\\Leftrightarrow 4-x^{2}=0\\Leftrightarrow x=-2\\vee x=2\\)'])

# ---------- resolução passo a passo (linhas em TeX) ----------
def P_(e):
    return '\\left(' + L(e) + '\\right)' if (e.is_Add or e.could_extract_minus_sign()) else L(e)

def escolhe_neg(fn):
    """Índice do fator (soma) a trocar de sinal: de preferência um com termo constante negativo (x-1 -> 1-x)."""
    adds = [i for i, a in enumerate(fn) if a.is_Add]
    for i in adds:
        if sp.expand(fn[i]).as_coeff_Add()[0] < 0: return i
    return adds[0] if adds else None

def solucoes_txt(sol):
    return ' \\vee '.join(f'x={L(v)}' for v in sol)

def dominio_linhas(f, D):
    cond = []
    def visita(e):
        if isinstance(e, sp.Pow):
            b, ex = e.as_base_exp()
            if ex.is_negative: cond.append(('ne', b))
            if ex.is_Rational and not ex.is_Integer and ex.q % 2 == 0: cond.append(('ge', b))
        if isinstance(e, sp.log): cond.append(('gt', e.args[0]))
        for a in e.args: visita(a)
    visita(f)
    vistos, lin = set(), []
    for t, b in cond:
        if (t, b) in vistos: continue
        vistos.add((t, b))
        if t == 'ne':
            sol = reais(b, sp.S.Reals)
            lin.append(f'\\({L(b)}\\neq0\\)' + (f' \\(\\Leftrightarrow ' + '\\wedge '.join(f'x\\neq{L(v)}' for v in sol) + '\\)' if sol else ' (verdade para todo o \\(x\\))'))
        else:
            rel = '>' if t == 'gt' else '\\ge'
            S_ = sp.solveset(b > 0 if t == 'gt' else b >= 0, x, sp.S.Reals)
            lin.append(f'\\({L(b)}{rel}0\\)' + (' (verdade para todo o \\(x\\))' if S_ == sp.S.Reals else f' \\(\\Leftrightarrow x\\in {itex(S_)}\\)'))
    if not lin:
        lin = ['Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real.']
    else:
        lin = [{'k': 'Condições', 'html': lin[0]}] + lin[1:]
    return lin

def fatores(e):
    """Fatores não constantes de e (numerador e denominador) e a constante."""
    num, den = sp.fraction(sp.factor(e), exact=True)
    def fs(q):
        c, r = sp.factor(q).as_coeff_Mul()
        return c, [a for a in sp.Mul.make_args(r) if a.has(x)]
    cn, fn = fs(num); cd, fd = fs(den)
    c = cn / cd
    if c < 0:
        i = escolhe_neg(fn)
        if i is not None: fn = fn[:i] + [sp.expand(-fn[i])] + fn[i + 1:]; c = -c
    return c, fn, fd

def zeros_linhas(e, D, nome='f(x)'):
    """Linhas para resolver e(x)=0 em D (e pode ser um quociente)."""
    c, fn, fd = fatores(e)
    lin = []
    if fd: lin.append(f'Um quociente é zero quando o numerador é zero (e o denominador não): \\({nome}=0\\Leftrightarrow {L(sp.Mul(*fn)) if fn else L(c)}=0\\)')
    if not fn:
        lin.append(f'\\({nome}=0\\) é impossível.'); return lin, []
    if len(fn) > 1: lin.append(f'Lei do anulamento do produto: \\(' + '\\ \\vee\\ '.join(f'{L(a)}=0' for a in fn) + '\\)')
    todos = []
    for a in fn:
        base, ex = a.as_base_exp() if isinstance(a, sp.Pow) and a.exp.is_positive else (a, 1)
        alvo = base if ex != 1 else a
        if alvo.func == sp.exp or (alvo.is_Pow and alvo.base == sp.E):
            lin.append(f'\\({L(a)}=0\\) é impossível (\\({L(a)}>0\\)).'); continue
        sR = reais(alvo, sp.S.Reals); sD = [v for v in sR if D.contains(v)]
        if alvo == x:
            if not D.contains(0): lin.append((f'\\({L(a)}=0\\Leftrightarrow x=0\\)' if a != x else '\\(x=0\\)') + ', mas \\(0\\notin D_f\\).')
            elif a != x: lin.append(f'\\({L(a)}=0\\Leftrightarrow x=0\\)')
            if D.contains(0): todos.append(sp.Integer(0))
            continue
        fora = [v for v in sR if not D.contains(v)]
        if not sR:
            lin.append(f'\\({L(a)}=0\\) é impossível.'); continue
        t = f'\\({L(a)}=0\\Leftrightarrow {solucoes_txt(sR)}\\)'
        if fora: t += ' (' + ', '.join(f'\\({L(v)}\\notin D_f\\)' for v in fora) + ')'
        lin.append(t); todos += sD
    todos = sorted(set(todos), key=lambda v: float(v))
    return lin, todos

def derivada_linhas(f, fp_tex, nome="f'"):
    """f'(x) com a regra (quociente ou produto) e o resultado simplificado."""
    num, den = sp.fraction(sp.factor(f), exact=True)
    d = sp.diff(f, x)
    meio = None
    B_ = lambda e: L(e) if (e.is_Symbol or e.is_Function) else '\\left(' + L(e) + '\\right)'
    if den.has(x) and not f.func == sp.exp:
        n0, d0 = sp.fraction(f, exact=True)
        if d0.has(x) and not (n0.could_extract_minus_sign()): num, den = n0, d0
        u = sp.expand(num) if (num.is_polynomial(x) or num.could_extract_minus_sign()) else num
        v = den; du, dv = sp.factor(sp.diff(u, x)), sp.factor(sp.diff(v, x))
        v2 = (B_(v.base) + f'^{{{L(2 * v.exp)}}}') if (v.is_Pow and v.exp.is_Integer) else B_(v) + '^{2}'
        meio = f'\\dfrac{{{P_(du)}\\cdot {P_(v)}-{P_(u)}\\cdot {P_(dv)}}}{{{v2}}}'
        regra = 'Regra do quociente: \\(\\left(\\frac uv\\right)\'=\\frac{u\'v-uv\'}{v^2}\\)'
    else:
        c, r = sp.factor(f).as_coeff_Mul(); fs = [a for a in sp.Mul.make_args(r) if a.has(x)]
        ex_ = [a for a in fs if a.func == sp.exp]; ot = [a for a in fs if a.func != sp.exp]
        if len(ex_) == 1 and ot and sp.Mul(*ot).is_polynomial(x):
            fs = [sp.expand(c * sp.Mul(*ot)), ex_[0]]; c = sp.Integer(1); r = sp.Mul(*fs, evaluate=False)
        if len(fs) == 2:
            u, v = fs; du, dv = sp.factor(sp.diff(u, x)), sp.factor(sp.diff(v, x))
            meio = f'{P_(du)}\\cdot {P_(v)}+{P_(u)}\\cdot {P_(dv)}'
            if c != 1: meio = ('-' if c == -1 else L(c)) + '\\left(' + meio + '\\right)'
            regra = 'Regra do produto: \\((uv)\'=u\'v+uv\'\\)'
        else:
            nz = lambda t: t.replace(' ', '').replace('\\dfrac', '\\frac')
            meio = L(d) if nz(L(d)) != nz(fp_tex) else None
            regra = 'Derivar termo a termo (e regra da cadeia)'
    lin = [{'k': regra, 'html': f'\\({nome}(x)=' + (meio + '=' if meio else '') + fp_tex + '\\)'}]
    return lin

def absorve_sinal(e):
    """Escreve -(x-1)·g como (1-x)·g, para um quadro de sinal mais limpo. Devolve (tex, linhas)."""
    c, fn, fd = fatores(e)
    rows = ([(L(c), c)] if c < 0 else []) + [(P_(a) if a.is_Add else L(a), a) for a in fn] + [(L(a) if not a.is_Add else P_(a), a) for a in fd]
    par = len(fn) > 1 or c != 1
    numt = (L(c) if c not in (1, -1) else ('-' if c == -1 else '')) + ''.join(P_(a) if (par and a.is_Add) else L(a) for a in fn) if fn else L(c)
    dent = ''.join(P_(a) if (len(fd) > 1 and a.is_Add) else L(a) for a in fd)
    tex = f'\\dfrac{{{numt}}}{{{dent}}}' if fd else numt
    return tex, rows

def sinal(v):
    try:
        z = complex(sp.N(v))
    except Exception:
        return None
    if abs(z.imag) > 1e-9 or z != z: return None
    if abs(z.real) < 1e-12: return 0
    return 1 if z.real > 0 else -1

def quadro(f, g, rows, D, pts, tipo):
    """Quadro de sinal (HTML) de g = f' (tipo 'mono') ou f'' (tipo 'conc')."""
    ivs = list(D.args) if isinstance(D, sp.Union) else [D]
    lo, hi = ivs[0].start, ivs[-1].end
    excl = []
    for I1, I2 in zip(ivs, ivs[1:]): excl.append(I1.end)
    P = sorted(set([p for p in pts] + excl + [v for v in (lo, hi) if v not in (oo, -oo)]), key=lambda v: float(v))
    P = [p for p in P if lo <= p <= hi]
    cols = []  # ('ponto', p) ou ('int', a, b)
    if lo == -oo: cols.append(('inf', '-\\infty'))
    seq = ([lo] if lo != -oo else [-oo]) + [p for p in P if p not in (lo, hi)] + ([hi] if hi != oo else [oo])
    for i, p in enumerate(seq):
        if p not in (oo, -oo): cols.append(('pt', p))
        if i < len(seq) - 1: cols.append(('int', p, seq[i + 1]))
    if hi == oo: cols.append(('inf', '+\\infty'))
    def cel(t): return f'<td>{t}</td>'
    M_ = lambda t: f'\\({t}\\)'
    h = '<table class="tab quadro"><tr><th>\\(x\\)</th>' + ''.join(cel(M_(c[1]) if c[0] == 'inf' else (M_(L(c[1])) if c[0] == 'pt' else '')) for c in cols) + '</tr>'
    def sgn_txt(sv): return '\\(+\\)' if sv == 1 else ('\\(-\\)' if sv == -1 else ('\\(0\\)' if sv == 0 else 'n.d.'))
    def no_int(a, b): return mid(a, b)
    nome = "f'" if tipo == 'mono' else "f''"
    for t, e in rows:
        h += f'<tr><th>\\({t}\\)</th>'
        for c in cols:
            if c[0] == 'inf': h += cel('')
            elif c[0] == 'pt': h += cel(sgn_txt(sinal(e.subs(x, c[1]))))
            else: h += cel(sgn_txt(sinal(e.subs(x, no_int(c[1], c[2])))))
        h += '</tr>'
    # linha de g
    h += f'<tr><th>\\({nome}(x)\\)</th>'
    sg_int = {}
    for c in cols:
        if c[0] == 'inf': h += cel('')
        elif c[0] == 'pt':
            p = c[1]
            h += cel(sgn_txt(sinal(g.subs(x, p))) if D.contains(p) else 'n.d.')
        else:
            sv = sinal(g.subs(x, no_int(c[1], c[2]))); sg_int[(c[1], c[2])] = sv; h += cel(sgn_txt(sv))
    h += '</tr><tr><th>\\(f(x)\\)</th>'
    for k, c in enumerate(cols):
        if c[0] == 'inf': h += cel('')
        elif c[0] == 'pt':
            p = c[1]
            if not D.contains(p): h += cel('n.d.'); continue
            esq = sg_int.get(cols[k - 1][1:]) if k > 0 and cols[k - 1][0] == 'int' else None
            dir_ = sg_int.get(cols[k + 1][1:]) if k + 1 < len(cols) and cols[k + 1][0] == 'int' else None
            vt = L(sp.simplify(f.subs(x, p)))
            v = M_(vt) if len(vt) <= 26 else M_(f'f\\left({L(p)}\\right)') if len(L(p)) <= 12 else ''
            lab = ''
            if esq and dir_ and esq != dir_:
                lab = ('máx.' if esq > 0 else 'mín.') if tipo == 'mono' else 'P.I.'
            h += cel(v + (f'<br><span class="small">{lab}</span>' if lab else ''))
        else:
            sv = sg_int[(c[1], c[2])]
            seta = ('↗' if sv == 1 else '↘') if tipo == 'mono' else ('∪' if sv == 1 else '∩')
            h += cel(f'<span class="seta">{seta}</span>')
    h += '</tr></table>'
    return h

def contradominio_linhas(f, D, crit):
    lin = []
    for a, b in pieces(D, crit):
        def val(p, lado):
            if p in (oo, -oo): return sp.limit(f, x, p), False, f'\\lim_{{x\\to{"+" if p == oo else "-"}\\infty}}f(x)'
            if D.contains(p): return sp.nsimplify(sp.simplify(f.subs(x, p))), True, f'f({L(p)})'
            return sp.limit(f, x, p, lado), False, f'\\lim_{{x\\to{L(p)}^{lado}}}f(x)'
        va, ca, ta = val(a, '+'); vb, cb, tb = val(b, '-')
        I = fecha(a, b, D)
        sobe = sp.N(vb) > sp.N(va)
        lo_, hi_, clo, chi = (va, vb, ca, cb) if sobe else (vb, va, cb, ca)
        J = itex(sp.Interval(lo_, hi_, not clo or lo_ == -oo, not chi or hi_ == oo))
        Lv = lambda v: '+\\infty' if v == oo else L(v)
        lin.append(f'Em \\({I}\\), \\(f\\) é {"crescente" if sobe else "decrescente"}: \\({ta}={Lv(va)}\\), \\({tb}={Lv(vb)}\\), logo \\(f\\) toma os valores de \\({J}\\).')
    return lin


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
    fpT, fpR = absorve_sinal(fp); fppT, fppR = absorve_sinal(fpp)
    fpT = F.get('fpTex', fpT); fppT = F.get('fppTex', fppT)
    fpR = F.get('fpRows', fpR); fppR = F.get('fppRows', fppR)
    zl, _ = zeros_linhas(f, D)
    cl, _ = zeros_linhas(fp, D, "f'(x)")
    il, _ = zeros_linhas(fpp, D, "f''(x)")
    res = dict(
        domL=dominio_linhas(f, D),
        zL=F.get('zL', zl),
        fpL=F.get('fpL', derivada_linhas(f, fpT)),
        critL=F.get('critL', cl),
        qfp=quadro(f, fp, fpR, D, crit, 'mono'),
        fppL=F.get('fppL', derivada_linhas(fp, fppT, "f''")),
        inflL=F.get('inflL', il),
        qfpp=quadro(f, fpp, fppR, D, infl, 'conc'),
        cdL=contradominio_linhas(f, D, crit),
        fpT=fpT, fppT=fppT)
    item = dict(
        res=res,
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
