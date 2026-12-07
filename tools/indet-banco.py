# Gera assets/js/indet-banco.js: limites com indeterminações 0×∞, ∞−∞, 1^∞, 0^0 e ∞^0,
# transformados num quociente e resolvidos com a regra de Cauchy. Tudo verificado com sympy.
# Uso: python3 tools/indet-banco.py
import sympy as sp, json, os
x = sp.symbols('x', positive=False)
oo = sp.oo
def L(e): return sp.latex(e, ln_notation=True).replace('\\operatorname{atan}', '\\arctan')

def sub(a, lado):
    t = {oo: '+\\infty', -oo: '-\\infty'}.get(a, L(a))
    return f'\\lim_{{x\\to {t}{lado}}}'

# (expressão original, ponto, lado, tipo, (numerador, denominador) do quociente, expoente?, TeX original, transformações erradas)
# Para os tipos exponenciais, o quociente é o do expoente g·ln f e o limite final é e^L.
I = []
def item(orig, a, lado, tipo, num, den, expo, tex, errados, ponto_teste):
    I.append(dict(orig=orig, a=a, lado=lado, tipo=tipo, num=num, den=den, expo=expo, tex=tex, errados=errados, pt=ponto_teste))

S = sp.sqrt
item(x*sp.log(x), 0, '^+', '0\\times\\infty', sp.log(x), 1/x, False, 'x\\ln x', [(x, sp.log(x)), (1/x, sp.log(x))], 0.01)
item(x**2*sp.log(x), 0, '^+', '0\\times\\infty', sp.log(x), 1/x**2, False, 'x^2\\ln x', [(x**2, sp.log(x)), (sp.log(x), x**2)], 0.01)
item(x*sp.exp(-x), oo, '', '0\\times\\infty', x, sp.exp(x), False, 'x\\,e^{-x}', [(sp.exp(-x), x), (x, sp.exp(-x))], 30)
item(x*sp.exp(x), -oo, '', '0\\times\\infty', x, sp.exp(-x), False, 'x\\,e^{x}', [(sp.exp(x), x), (x, sp.exp(x))], -30)
item(x*sp.sin(1/x), oo, '', '\\infty\\times0', sp.sin(1/x), 1/x, False, 'x\\sin\\left(\\frac1x\\right)', [(x, sp.sin(1/x)), (sp.sin(1/x), x)], 50)
item(x*(sp.atan(x) - sp.pi/2), oo, '', '\\infty\\times0', sp.atan(x) - sp.pi/2, 1/x, False, 'x\\left(\\arctan x-\\frac\\pi2\\right)', [(x, sp.atan(x) - sp.pi/2), (sp.atan(x) - sp.pi/2, x)], 50)
item(1/x - 1/(sp.exp(x) - 1), 0, '', '\\infty-\\infty', sp.exp(x) - 1 - x, x*(sp.exp(x) - 1), False, '\\left(\\frac1x-\\frac{1}{e^x-1}\\right)', [(1 - x, x*(sp.exp(x) - 1)), (sp.exp(x) - 1 - x, x + sp.exp(x) - 1)], 0.01)
item(1/sp.sin(x) - 1/x, 0, '', '\\infty-\\infty', x - sp.sin(x), x*sp.sin(x), False, '\\left(\\frac{1}{\\sin x}-\\frac1x\\right)', [(sp.sin(x) - x, x*sp.sin(x)), (x - sp.sin(x), x + sp.sin(x))], 0.01)
item(1/sp.log(x) - 1/(x - 1), 1, '', '\\infty-\\infty', x - 1 - sp.log(x), (x - 1)*sp.log(x), False, '\\left(\\frac{1}{\\ln x}-\\frac{1}{x-1}\\right)', [(sp.log(x) - x + 1, (x - 1)*sp.log(x)), (x - 1 - sp.log(x), x - 1 + sp.log(x))], 1.01)
item((1 + x)**(1/x), 0, '', '1^\\infty', sp.log(1 + x), x, True, '(1+x)^{\\frac1x}', [(x, sp.log(1 + x)), (1 + x, x)], 0.01)
item((1 + 2/x)**x, oo, '', '1^\\infty', sp.log(1 + 2/x), 1/x, True, '\\left(1+\\frac2x\\right)^{x}', [(1 + 2/x, 1/x), (x, sp.log(1 + 2/x))], 50)
item(x**(1/(1 - x)), 1, '', '1^\\infty', sp.log(x), 1 - x, True, 'x^{\\frac{1}{1-x}}', [(x, 1 - x), (1 - x, sp.log(x))], 1.01)
item(x**x, 0, '^+', '0^0', sp.log(x), 1/x, True, 'x^{x}', [(x, sp.log(x)), (sp.log(x), x)], 0.01)
item(x**(1/x), oo, '', '\\infty^0', sp.log(x), x, True, 'x^{\\frac1x}', [(x, sp.log(x)), (1/x, sp.log(x))], 50)
item((1 + x)**(1/x), oo, '', '\\infty^0', sp.log(1 + x), x, True, '(1+x)^{\\frac1x}', [(x, sp.log(1 + x)), (1 + x, x)], 50)

TIPOS = ['0\\times\\infty', '\\infty-\\infty', '1^\\infty', '0^0', '\\infty^0']
VALS = ['0', '1', '-1', '\\frac12', '2', '+\\infty', 'e', 'e^{2}', 'e^{-1}', '\\frac1e']
def lim(e, a, lado):
    d = '+' if lado == '^+' else ('-' if lado == '^-' else '+-')
    return sp.limit(e, x, a) if d == '+-' and a not in (oo, -oo) else sp.limit(e, x, a, dir=d if d != '+-' else '+')

banco = []
for it in I:
    a, lado = it['a'], it['lado']; s_ = sub(a, lado)
    q = it['num'] / it['den']
    # verificação da transformação (num ponto próximo de a)
    v_orig = complex(it['orig'].subs(x, it['pt']).evalf())
    v_q = complex((sp.exp(q) if it['expo'] else q).subs(x, it['pt']).evalf())
    assert abs(v_orig - v_q) < 1e-9 * max(1, abs(v_orig)), ('transformação errada', it['tex'])
    def trans_tex(n, d):
        frac = f'\\dfrac{{{L(n)}}}{{{L(d)}}}'
        return f'e^{{{s_}{frac}}}' if it['expo'] else f'{s_}{frac}'
    certoT = trans_tex(it['num'], it['den'])
    erradosT = []
    for n, d in it['errados']:
        e2 = n / d; v2 = complex((sp.exp(e2) if it['expo'] else e2).subs(x, it['pt']).evalf())
        if abs(v2 - v_orig) > 1e-6: erradosT.append(trans_tex(n, d))
    sw = it['den'] / it['num']; vsw = complex((sp.exp(sw) if it['expo'] else sw).subs(x, it['pt']).evalf())
    if abs(vsw - v_orig) > 1e-6 and trans_tex(it['den'], it['num']) not in erradosT: erradosT.append(trans_tex(it['den'], it['num']))
    if it['expo']: erradosT.append(f'{s_}\\dfrac{{{L(it["num"])}}}{{{L(it["den"])}}}')  # esquecer o e^
    # novo tipo
    na, da = lim(it['num'], a, lado), lim(it['den'], a, lado)
    novo = '\\frac00' if na == 0 and da == 0 else '\\frac\\infty\\infty'
    assert (na == 0 and da == 0) or (abs(na) == oo and abs(da) == oo), (it['tex'], na, da)
    # passos da regra de Cauchy
    passos = []; n, d = it['num'], it['den']
    for k in range(4):
        n1, d1 = sp.simplify(sp.diff(n, x)), sp.simplify(sp.diff(d, x))
        r = sp.simplify(n1 / d1)
        rn, rd = sp.fraction(sp.together(r))
        fa, ga = lim(rn, a, lado), lim(rd, a, lado)
        ind = ((fa == 0 and ga == 0) or (abs(fa) == oo and abs(ga) == oo)) and not r.is_rational_function(x)
        val = None if ind else lim(r, a, lado)
        errs = []
        for nn, dd in ((n, d1), (n1, d), (-n1, d1)):
            if sp.simplify(nn / dd - n1 / d1) != 0: errs.append([L(nn), L(dd)])
        simp = L(r) if L(r) not in (f'\\frac{{{L(n1)}}}{{{L(d1)}}}', L(n1)) and sp.count_ops(r) <= sp.count_ops(n1) + sp.count_ops(d1) else ''
        passos.append(dict(d=[L(n1), L(d1)], simp=simp, errados=errs[:2], res='ind' if ind else L(val)))
        if not ind: break
        n, d = (rn, rd) if simp else (n1, d1)
    Lexp = passos[-1]['res']
    valor = lim(it['orig'], a, lado)
    assert sp.simplify(valor - (sp.exp(sp.sympify(lim(q, a, lado))) if it['expo'] else lim(q, a, lado))) == 0
    vt = L(valor)
    fops = [vt] + [v for v in VALS if v != vt and not (vt == 'e^{-1}' and v == '\\frac1e') and not (vt == '\\frac{1}{e}' and v in ('e^{-1}', '\\frac1e'))]
    # partes da expressão original e os seus limites (para identificar o tipo de indeterminação)
    o = it['orig']
    if it['expo']: b_, e_ = o.as_base_exp(); partes = [('base', b_), ('expoente', e_)]
    elif it['tipo'] == '\\infty-\\infty': partes = [('parcela', t) for t in sp.Add.make_args(o)]
    else:
        c_, r_ = o.as_coeff_Mul(); fs = list(sp.Mul.make_args(r_))
        if len(fs) > 2: fs = [fs[0], sp.Mul(*fs[1:])]
        if c_ != 1: fs[0] = c_ * fs[0]
        partes = [('fator', f_) for f_ in fs]
    def limtex(e):
        if a in (oo, -oo) or lado:
            v = lim(e, a, lado); return '+\\infty' if v == oo else L(v)
        vl, vr = sp.limit(e, x, a, '-'), sp.limit(e, x, a, '+')
        if vl == vr: return '+\\infty' if vr == oo else L(vr)
        if {vl, vr} == {oo, -oo}: return '\\infty'
        raise ValueError((e, vl, vr))
    partes = [(nm, -e if e.could_extract_minus_sign() else e) for nm, e in partes]
    pt = [dict(nome=nm, tex=L(e), lim=limtex(e)) for nm, e in partes]
    glnf = L(sp.Mul(partes[1][1], sp.log(partes[0][1]), evaluate=False)) if it['expo'] else ''
    banco.append(dict(partes=pt, glnf=glnf, lim=f'{s_}{it["tex"]}', tipo=it['tipo'], tipos=[t for t in TIPOS if t != it['tipo'].replace('\\infty\\times0', '0\\times\\infty')],
        trans=certoT, transErr=erradosT[:3], expo=it['expo'], novo=novo, passos=passos, sub=s_,
        L=Lexp, valor=vt, valorOps=fops[:4]))
    print(it['tex'], '→', vt, '| passos', len(passos))
open(os.path.join(os.path.dirname(__file__), '..', 'assets', 'js', 'indet-banco.js'), 'w').write(
    '/* Banco gerado com sympy (outras indeterminações). Não editar à mão: python3 tools/indet-banco.py */\nwindow.INDET_BANCO = ' + json.dumps(banco, ensure_ascii=False, indent=0) + ';\n')
