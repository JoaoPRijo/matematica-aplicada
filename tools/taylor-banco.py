# Gera assets/js/taylor-banco.js (exercícios de Taylor verificados com sympy). Uso: python3 tools/taylor-banco.py
import sympy as sp, json, random
x=sp.symbols('x'); E=sp.E
R=sp.Rational
items=[
 (sp.exp(x),'e^{x}',0,3,R(1,5),'e^{0{,}2}'),
 (sp.exp(2*x),'e^{2x}',0,3,R(1,10),'e^{0{,}2}'),
 (sp.exp(3*x),'e^{3x}',0,3,R(1,10),'e^{0{,}3}'),
 (sp.exp(-x),'e^{-x}',0,3,R(1,10),'e^{-0{,}1}'),
 (sp.sin(x),'\\sin x',0,3,R(1,10),'\\sin(0{,}1)'),
 (sp.sin(3*x),'\\sin(3x)',0,3,R(1,10),'\\sin(0{,}3)'),
 (sp.cos(x),'\\cos x',0,4,R(1,5),'\\cos(0{,}2)'),
 (sp.cos(2*x),'\\cos(2x)',0,2,R(1,10),'\\cos(0{,}2)'),
 (sp.log(x),'\\ln x',1,3,R(11,10),'\\ln(1{,}1)'),
 (sp.log(1+x),'\\ln(1+x)',0,3,R(1,10),'\\ln(1{,}1)'),
 (x*sp.log(x),'x\\ln x',1,3,R(11,10),'1{,}1\\ln(1{,}1)'),
 (sp.sqrt(x),'\\sqrt{x}',4,2,R(41,10),'\\sqrt{4{,}1}'),
 (sp.sqrt(x),'\\sqrt{x}',9,2,R(46,5),'\\sqrt{9{,}2}'),
 (1/x,'\\dfrac{1}{x}',1,3,R(11,10),'\\dfrac{1}{1{,}1}'),
 (1/(1-x),'\\dfrac{1}{1-x}',0,3,R(1,10),'\\dfrac{1}{0{,}9}'),
 (sp.exp(2*x)+1,'e^{2x}+1',0,3,R(1,10),'e^{0{,}2}+1'),
 (x*sp.exp(x),'x\\,e^{x}',0,3,R(1,10),'0{,}1\\,e^{0{,}1}'),
 (x**20,'x^{20}',1,3,R(11,10),'1{,}1^{20}'),
 ((1+x)**5,'(1+x)^5',0,2,R(1,10),'1{,}1^{5}'),
 (sp.atan(x),'\\arctan x',0,3,R(1,10),'\\arctan(0{,}1)'),
 (sp.exp(x),'e^{x}',1,2,R(11,10),'e^{1{,}1}'),
 (x**3-2*x,'x^3-2x',2,2,R(21,10),'2{,}1^3-2\\cdot 2{,}1'),
]
def var(a,k):
    if k==0: return ''
    b = 'x' if a==0 else (f'(x-{sp.latex(a)})' if a>0 else f'(x+{sp.latex(-a)})')
    return b if k==1 else (b+f'^{{{k}}}' if a==0 else b+f'^{{{k}}}')
def ptex(cs,a,mais=False):
    s=''
    for k,c in enumerate(cs):
        c=sp.sympify(c); c=sp.nsimplify(c) if not c.has(E) else sp.simplify(c)
        if c==0: continue
        neg = (c.could_extract_minus_sign())
        ab = -c if neg else c
        v=var(a,k)
        if ab==1 and k>0: co=''
        else:
            co=sp.latex(ab)
            if k>0 and ab.is_Add: co='\\left('+co+'\\right)'
        sinal = '-' if neg else ('+' if s else '')
        s+=sinal+co+v
    return s or '0'
def fmt(v):
    v=float(v); s=f"{v:.6f}".rstrip('0').rstrip('.')
    return s.replace('.','{,}')
banco=[]
for f,ft,a,n,x0,alvo in items:
    a=sp.sympify(a)
    ders=[sp.simplify(sp.diff(f,x,k)) for k in range(n+1)]
    vals=[sp.simplify(d.subs(x,a)) for d in ders]
    cs=[vals[k]/sp.factorial(k) for k in range(n+1)]
    P=sum(cs[k]*(x-a)**k for k in range(n+1))
    certo=ptex(cs,a)
    # distratores do polinómio
    d1=[vals[k] for k in range(n+1)]                       # sem fatoriais
    if a!=0: d2=('mais', cs)                                # (x+a)
    else: d2=('sinal',[(-1)**k*cs[k] for k in range(n+1)])  # sinais trocados nas potências ímpares
    d3=[vals[0]]+[vals[k]/k for k in range(1,n+1)]          # divide por k
    ops=[certo]; avals=[P.subs(x,x0)]
    def add(t,val):
        if t not in ops: ops.append(t); avals.append(val)
    add(ptex(d1,a), sum(d1[k]*(x0-a)**k for k in range(n+1)))
    if d2[0]=='mais':
        t=ptex(cs,-a); add(t, sum(cs[k]*(x0+a)**k for k in range(n+1)))
    else:
        add(ptex(d2[1],a), sum(d2[1][k]*(x0-a)**k for k in range(n+1)))
    add(ptex(d3,a), sum(d3[k]*(x0-a)**k for k in range(n+1)))
    k=n
    while len(ops)<4:
        cc=list(cs); cc[k]=cc[k]*2 if cc[k]!=0 else sp.Integer(1); add(ptex(cc,a), sum(cc[j]*(x0-a)**j for j in range(n+1))); k-=1
    ops=ops[:4]; avals=avals[:4]
    # valores das derivadas
    vt=[sp.latex(v) for v in vals]
    vops=[vt]
    alt=[sp.latex((-1)**k*vals[k]) for k in range(n+1)]
    for cand in (alt,[sp.latex(c) for c in cs],[sp.latex(v) for v in vals[:-1]]+[sp.latex(2*vals[-1] if vals[-1]!=0 else 1)], [sp.latex(-v) for v in vals]):
        if cand not in vops: vops.append(cand)
    vops=vops[:4]
    # opções para as derivadas (passo 1)
    dt=[sp.latex(d) for d in ders]
    dops=[dt]
    cands=[[sp.latex(sp.simplify((-1)**k*ders[k])) for k in range(n+1)],          # sinais trocados nas ordens ímpares
           [dt[0]]+[sp.latex(ders[1])]*n,                                          # repetir a 1.ª derivada
           dt[:-1]+[sp.latex(sp.simplify(-ders[-1]))],                              # erro de sinal na última
           [dt[0]]+[sp.latex(sp.simplify(ders[k]/k)) for k in range(1,n+1)]]       # dividir por k
    for cand in cands:
        if cand not in dops: dops.append(cand)
    dops=dops[:4]
    nums=[fmt(v) for v in avals]
    nops=[]
    for s_ in nums+[fmt(vals[0]), fmt(f.subs(x,x0)+R(1,10))]:
        if s_ not in nops: nops.append(s_)
    banco.append(dict(f=ft, a=sp.latex(a), n=n, x0=fmt(x0), alvo=alvo,
        ders=dt, dersOps=dops, vals=vt, valsOps=vops,
        P=certo, Pops=ops, aprox=nums[0], aproxOps=nops[:4], real=fmt(f.subs(x,x0).evalf(15)),
        erro=fmt(abs((f.subs(x,x0)-P.subs(x,x0)).evalf(15)))))
js="/* Banco gerado com sympy (polinómios de Taylor verificados). Não editar à mão. */\nwindow.TAYLOR_BANCO = "+json.dumps(banco,ensure_ascii=False,indent=1)+";\n"
open(__import__('os').path.join(__import__('os').path.dirname(__file__),'..','assets','js','taylor-banco.js'),'w').write(js)
for b in banco: print(b['f'],'a=',b['a'],'n=',b['n'],'|',b['P'],'|',b['Pops'][1:],'|',b['aprox'],b['aproxOps'],'real',b['real'])
