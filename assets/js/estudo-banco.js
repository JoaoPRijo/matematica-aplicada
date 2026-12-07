/* Banco gerado com sympy (estudo completo de funções). Não editar à mão: python3 tools/estudo-banco.py */
window.ESTUDO_BANCO = [
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x^{2} - 3=0\\ \\vee\\ e^{x}=0\\)",
"\\(x^{2} - 3=0\\Leftrightarrow x=- \\sqrt{3} \\vee x=\\sqrt{3}\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=2 x\\cdot e^{x}+\\left(x^{2} - 3\\right)\\cdot e^{x}=\\left(x - 1\\right)\\left(x + 3\\right)e^{x}\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(x - 1=0\\ \\vee\\ x + 3=0\\ \\vee\\ e^{x}=0\\)",
"\\(x - 1=0\\Leftrightarrow x=1\\)",
"\\(x + 3=0\\Leftrightarrow x=-3\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-3\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x - 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x + 3\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(\\frac{6}{e^{3}}\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td>\\(- 2 e\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=2 \\left(x + 1\\right)\\cdot e^{x}+\\left(x^{2} + 2 x - 3\\right)\\cdot e^{x}=\\left(x^{2} + 4 x - 1\\right)e^{x}\\)"
}
],
"inflL": [
"Lei do anulamento do produto: \\(x^{2} + 4 x - 1=0\\ \\vee\\ e^{x}=0\\)",
"\\(x^{2} + 4 x - 1=0\\Leftrightarrow x=- \\sqrt{5} - 2 \\vee x=-2 + \\sqrt{5}\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(- \\sqrt{5} - 2\\)</td><td></td><td>\\(-2 + \\sqrt{5}\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x^{2} + 4 x - 1\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∪</span></td><td><br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td><br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,-3]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=0\\), \\(f(-3)=\\frac{6}{e^{3}}\\), logo \\(f\\) toma os valores de \\(]0,\\frac{6}{e^{3}}]\\).",
"Em \\([-3,1]\\), \\(f\\) é decrescente: \\(f(-3)=\\frac{6}{e^{3}}\\), \\(f(1)=- 2 e\\), logo \\(f\\) toma os valores de \\([- 2 e,\\frac{6}{e^{3}}]\\).",
"Em \\([1,+\\infty[\\), \\(f\\) é crescente: \\(f(1)=- 2 e\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([- 2 e,+\\infty[\\)."
],
"fpT": "\\left(x - 1\\right)\\left(x + 3\\right)e^{x}",
"fppT": "\\left(x^{2} + 4 x - 1\\right)e^{x}"
},
"f": "\\left(x^{2} - 3\\right) e^{x}",
"D": "\\R",
"zeros": "\\(x=- \\sqrt{3},\\ x=\\sqrt{3}\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Em \\(-\\infty\\) obtém-se \\(\\infty\\times0\\): escreve \\(f(x)=\\dfrac{x^2+\\cdots}{e^{-x}}\\) e aplica a regra de Cauchy duas vezes.",
"fp": "\\left(x - 1\\right) \\left(x + 3\\right) e^{x}",
"mono": "Crescente em \\(]-\\infty,-3]\\) e em \\([1,+\\infty[\\); decrescente em \\([-3,1]\\). Máximo relativo em \\(x=-3\\), \\(f(-3)=\\frac{6}{e^{3}}\\); mínimo relativo em \\(x=1\\), \\(f(1)=- 2 e\\).",
"monoErr": "Crescente em \\([-3,1]\\); decrescente em \\(]-\\infty,-3]\\) e em \\([1,+\\infty[\\). Mínimo relativo em \\(x=-3\\), \\(f(-3)=\\frac{6}{e^{3}}\\); máximo relativo em \\(x=1\\), \\(f(1)=- 2 e\\).",
"fpp": "\\left(x^{2} + 4 x - 1\\right) e^{x}",
"conc": "Concavidade voltada para cima em \\(]-\\infty,- \\sqrt{5} - 2]\\) e em \\([-2 + \\sqrt{5},+\\infty[\\); voltada para baixo em \\([- \\sqrt{5} - 2,-2 + \\sqrt{5}]\\). Pontos de inflexão: \\(x=- \\sqrt{5} - 2\\), \\(x=-2 + \\sqrt{5}\\).",
"concErr": "Concavidade voltada para cima em \\([- \\sqrt{5} - 2,-2 + \\sqrt{5}]\\); voltada para baixo em \\(]-\\infty,- \\sqrt{5} - 2]\\) e em \\([-2 + \\sqrt{5},+\\infty[\\). Pontos de inflexão: \\(x=- \\sqrt{5} - 2\\), \\(x=-2 + \\sqrt{5}\\).",
"cd": "[- 2 e,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "(x**2 - 3)*exp(x)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
]
],
"pts": [
[
-3.0,
0.29872241020718365
],
[
1.0,
-5.43656365691809
],
[
-4.23606797749979,
0.21615924427433036
],
[
0.2360679774997897,
-3.728214880699441
]
],
"Dops": [
"\\R",
"[0,+\\infty[",
"\\R\\setminus\\{-2,2\\}",
"\\R\\setminus\\{0\\}"
],
"fpOps": [
"\\left(x - 1\\right) \\left(x + 3\\right) e^{x}",
"- \\left(x - 1\\right) \\left(x + 3\\right) e^{x}",
"2 \\left(x^{2} + 3 x - 2\\right) e^{x}",
"\\left(x^{2} + 4 x - 1\\right) e^{x}"
],
"fppOps": [
"\\left(x^{2} + 4 x - 1\\right) e^{x}",
"- \\left(x^{2} + 4 x - 1\\right) e^{x}",
"\\left(x - 1\\right) \\left(x + 3\\right) e^{x}",
"\\left(x^{2} + 6 x + 3\\right) e^{x}"
],
"cdOps": [
"[- 2 e,+\\infty[",
"[0,+\\infty[",
"\\R",
"]- 2 e,+\\infty["
],
"zOps": [
"\\(x=- \\sqrt{3},\\ x=\\sqrt{3}\\)",
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-7.23606797749979,
4.732050807568877,
-8.017442387124463,
2.879601140413557
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x^{2} - 3 x + 1=0\\ \\vee\\ e^{x}=0\\)",
"\\(x^{2} - 3 x + 1=0\\Leftrightarrow x=\\frac{3}{2} - \\frac{\\sqrt{5}}{2} \\vee x=\\frac{\\sqrt{5}}{2} + \\frac{3}{2}\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=\\left(2 x - 3\\right)\\cdot e^{x}+\\left(x^{2} - 3 x + 1\\right)\\cdot e^{x}=\\left(x + 1\\right)\\left(x - 2\\right)e^{x}\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(x + 1=0\\ \\vee\\ x - 2=0\\ \\vee\\ e^{x}=0\\)",
"\\(x + 1=0\\Leftrightarrow x=-1\\)",
"\\(x - 2=0\\Leftrightarrow x=2\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-1\\)</td><td></td><td>\\(2\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x + 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x - 2\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(\\frac{5}{e}\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td>\\(- e^{2}\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=\\left(2 x - 1\\right)\\cdot e^{x}+\\left(x^{2} - x - 2\\right)\\cdot e^{x}=\\left(x^{2} + x - 3\\right)e^{x}\\)"
}
],
"inflL": [
"Lei do anulamento do produto: \\(x^{2} + x - 3=0\\ \\vee\\ e^{x}=0\\)",
"\\(x^{2} + x - 3=0\\Leftrightarrow x=- \\frac{\\sqrt{13}}{2} - \\frac{1}{2} \\vee x=- \\frac{1}{2} + \\frac{\\sqrt{13}}{2}\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(- \\frac{\\sqrt{13}}{2} - \\frac{1}{2}\\)</td><td></td><td>\\(- \\frac{1}{2} + \\frac{\\sqrt{13}}{2}\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x^{2} + x - 3\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∪</span></td><td><br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td><br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,-1]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=0\\), \\(f(-1)=\\frac{5}{e}\\), logo \\(f\\) toma os valores de \\(]0,\\frac{5}{e}]\\).",
"Em \\([-1,2]\\), \\(f\\) é decrescente: \\(f(-1)=\\frac{5}{e}\\), \\(f(2)=- e^{2}\\), logo \\(f\\) toma os valores de \\([- e^{2},\\frac{5}{e}]\\).",
"Em \\([2,+\\infty[\\), \\(f\\) é crescente: \\(f(2)=- e^{2}\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([- e^{2},+\\infty[\\)."
],
"fpT": "\\left(x + 1\\right)\\left(x - 2\\right)e^{x}",
"fppT": "\\left(x^{2} + x - 3\\right)e^{x}"
},
"f": "\\left(x^{2} - 3 x + 1\\right) e^{x}",
"D": "\\R",
"zeros": "\\(x=\\frac{3}{2} - \\frac{\\sqrt{5}}{2},\\ x=\\frac{\\sqrt{5}}{2} + \\frac{3}{2}\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Em \\(-\\infty\\) obtém-se \\(\\infty\\times0\\): escreve \\(f(x)=\\dfrac{x^2+\\cdots}{e^{-x}}\\) e aplica a regra de Cauchy duas vezes.",
"fp": "\\left(x - 2\\right) \\left(x + 1\\right) e^{x}",
"mono": "Crescente em \\(]-\\infty,-1]\\) e em \\([2,+\\infty[\\); decrescente em \\([-1,2]\\). Máximo relativo em \\(x=-1\\), \\(f(-1)=\\frac{5}{e}\\); mínimo relativo em \\(x=2\\), \\(f(2)=- e^{2}\\).",
"monoErr": "Crescente em \\([-1,2]\\); decrescente em \\(]-\\infty,-1]\\) e em \\([2,+\\infty[\\). Mínimo relativo em \\(x=-1\\), \\(f(-1)=\\frac{5}{e}\\); máximo relativo em \\(x=2\\), \\(f(2)=- e^{2}\\).",
"fpp": "\\left(x^{2} + x - 3\\right) e^{x}",
"conc": "Concavidade voltada para cima em \\(]-\\infty,- \\frac{\\sqrt{13}}{2} - \\frac{1}{2}]\\) e em \\([- \\frac{1}{2} + \\frac{\\sqrt{13}}{2},+\\infty[\\); voltada para baixo em \\([- \\frac{\\sqrt{13}}{2} - \\frac{1}{2},- \\frac{1}{2} + \\frac{\\sqrt{13}}{2}]\\). Pontos de inflexão: \\(x=- \\frac{\\sqrt{13}}{2} - \\frac{1}{2}\\), \\(x=- \\frac{1}{2} + \\frac{\\sqrt{13}}{2}\\).",
"concErr": "Concavidade voltada para cima em \\([- \\frac{\\sqrt{13}}{2} - \\frac{1}{2},- \\frac{1}{2} + \\frac{\\sqrt{13}}{2}]\\); voltada para baixo em \\(]-\\infty,- \\frac{\\sqrt{13}}{2} - \\frac{1}{2}]\\) e em \\([- \\frac{1}{2} + \\frac{\\sqrt{13}}{2},+\\infty[\\). Pontos de inflexão: \\(x=- \\frac{\\sqrt{13}}{2} - \\frac{1}{2}\\), \\(x=- \\frac{1}{2} + \\frac{\\sqrt{13}}{2}\\).",
"cd": "[- e^{2},+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "(x**2 - 3*x + 1)*exp(x)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
]
],
"pts": [
[
-1.0,
1.8393972058572117
],
[
2.0,
-7.38905609893065
],
[
-2.302775637731995,
1.3208585484668875
],
[
1.3027756377319946,
-4.456246329764079
]
],
"Dops": [
"\\R",
"[-2,2]",
"]-2,2[",
"\\R\\setminus\\{1\\}"
],
"fpOps": [
"\\left(x - 2\\right) \\left(x + 1\\right) e^{x}",
"- \\left(x - 2\\right) \\left(x + 1\\right) e^{x}",
"\\left(2 x^{2} - 5\\right) e^{x}",
"\\left(x^{2} + x - 3\\right) e^{x}"
],
"fppOps": [
"\\left(x^{2} + x - 3\\right) e^{x}",
"- \\left(x^{2} + x - 3\\right) e^{x}",
"\\left(x - 2\\right) \\left(x + 1\\right) e^{x}",
"\\left(x^{2} + 3 x - 2\\right) e^{x}"
],
"cdOps": [
"[- e^{2},+\\infty[",
"[0,+\\infty[",
"\\R",
"]- e^{2},+\\infty["
],
"zOps": [
"\\(x=\\frac{3}{2} - \\frac{\\sqrt{5}}{2},\\ x=\\frac{\\sqrt{5}}{2} + \\frac{3}{2}\\)",
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-5.302775637731995,
5.618033988749895,
-11.541860086085189,
5.99220119301175
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ e^{- x}=0\\)",
"\\(e^{- x}=0\\) é impossível (\\(e^{- x}>0\\))."
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=1\\cdot e^{- x}+x\\cdot \\left(- e^{- x}\\right)=\\left(1 - x\\right)e^{- x}\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(1 - x=0\\ \\vee\\ e^{- x}=0\\)",
"\\(1 - x=0\\Leftrightarrow x=1\\)",
"\\(e^{- x}=0\\) é impossível (\\(e^{- x}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(1 - x\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(e^{- x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(e^{-1}\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=\\left(-1\\right)\\cdot e^{- x}+\\left(1 - x\\right)\\cdot \\left(- e^{- x}\\right)=\\left(x - 2\\right)e^{- x}\\)"
}
],
"inflL": [
"Lei do anulamento do produto: \\(x - 2=0\\ \\vee\\ e^{- x}=0\\)",
"\\(x - 2=0\\Leftrightarrow x=2\\)",
"\\(e^{- x}=0\\) é impossível (\\(e^{- x}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(2\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x - 2\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{- x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>\\(\\frac{2}{e^{2}}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,1]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=-\\infty\\), \\(f(1)=e^{-1}\\), logo \\(f\\) toma os valores de \\(]-\\infty,e^{-1}]\\).",
"Em \\([1,+\\infty[\\), \\(f\\) é decrescente: \\(f(1)=e^{-1}\\), \\(\\lim_{x\\to+\\infty}f(x)=0\\), logo \\(f\\) toma os valores de \\(]0,e^{-1}]\\)."
],
"fpT": "\\left(1 - x\\right)e^{- x}",
"fppT": "\\left(x - 2\\right)e^{- x}"
},
"f": "x e^{- x}",
"D": "\\R",
"zeros": "\\(x=0\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to+\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)",
"\\(x\\to-\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota"
],
"rc": "Em \\(+\\infty\\): \\(\\dfrac{ax+b}{e^{x}}\\) dá \\(\\frac\\infty\\infty\\); pela regra de Cauchy \\(\\lim\\limits_{x\\to+\\infty}\\dfrac{a}{e^x}=0\\).",
"fp": "- \\left(x - 1\\right) e^{- x}",
"mono": "Crescente em \\(]-\\infty,1]\\); decrescente em \\([1,+\\infty[\\). Máximo relativo em \\(x=1\\), \\(f(1)=e^{-1}\\).",
"monoErr": "Crescente em \\([1,+\\infty[\\); decrescente em \\(]-\\infty,1]\\). Mínimo relativo em \\(x=1\\), \\(f(1)=e^{-1}\\).",
"fpp": "\\left(x - 2\\right) e^{- x}",
"conc": "Concavidade voltada para cima em \\([2,+\\infty[\\); voltada para baixo em \\(]-\\infty,2]\\). Ponto de inflexão: \\(x=2\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,2]\\); voltada para baixo em \\([2,+\\infty[\\). Ponto de inflexão: \\(x=2\\).",
"cd": "]-\\infty,e^{-1}]",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x*exp(-x)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
]
],
"pts": [
[
1.0,
0.36787944117144233
],
[
2.0,
0.2706705664732254
]
],
"Dops": [
"\\R",
"\\R\\setminus\\{-1\\}",
"]-2,2[",
"\\R\\setminus\\{-2,2\\}"
],
"fpOps": [
"- \\left(x - 1\\right) e^{- x}",
"\\left(x - 1\\right) e^{- x}",
"- e^{- x}",
"\\left(x - 2\\right) e^{- x}"
],
"fppOps": [
"\\left(x - 2\\right) e^{- x}",
"- \\left(x - 2\\right) e^{- x}",
"- \\left(x - 1\\right) e^{- x}",
"- \\left(x - 3\\right) e^{- x}"
],
"cdOps": [
"]-\\infty,e^{-1}]",
"[0,+\\infty[",
"\\R",
"]-\\infty,e^{-1}["
],
"zOps": [
"\\(x=0\\)",
"Não tem zeros",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to+\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3.0,
5.0,
-1.0,
1.3678794411714423
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x - 1=0\\ \\vee\\ e^{- x}=0\\)",
"\\(x - 1=0\\Leftrightarrow x=1\\)",
"\\(e^{- x}=0\\) é impossível (\\(e^{- x}>0\\))."
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=1\\cdot e^{- x}+\\left(x - 1\\right)\\cdot \\left(- e^{- x}\\right)=\\left(2 - x\\right)e^{- x}\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(2 - x=0\\ \\vee\\ e^{- x}=0\\)",
"\\(2 - x=0\\Leftrightarrow x=2\\)",
"\\(e^{- x}=0\\) é impossível (\\(e^{- x}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(2\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(2 - x\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(e^{- x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(e^{-2}\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=\\left(-1\\right)\\cdot e^{- x}+\\left(2 - x\\right)\\cdot \\left(- e^{- x}\\right)=\\left(x - 3\\right)e^{- x}\\)"
}
],
"inflL": [
"Lei do anulamento do produto: \\(x - 3=0\\ \\vee\\ e^{- x}=0\\)",
"\\(x - 3=0\\Leftrightarrow x=3\\)",
"\\(e^{- x}=0\\) é impossível (\\(e^{- x}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(3\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x - 3\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{- x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>\\(\\frac{2}{e^{3}}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,2]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=-\\infty\\), \\(f(2)=e^{-2}\\), logo \\(f\\) toma os valores de \\(]-\\infty,e^{-2}]\\).",
"Em \\([2,+\\infty[\\), \\(f\\) é decrescente: \\(f(2)=e^{-2}\\), \\(\\lim_{x\\to+\\infty}f(x)=0\\), logo \\(f\\) toma os valores de \\(]0,e^{-2}]\\)."
],
"fpT": "\\left(2 - x\\right)e^{- x}",
"fppT": "\\left(x - 3\\right)e^{- x}"
},
"f": "\\left(x - 1\\right) e^{- x}",
"D": "\\R",
"zeros": "\\(x=1\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to+\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)",
"\\(x\\to-\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota"
],
"rc": "Em \\(+\\infty\\): \\(\\dfrac{ax+b}{e^{x}}\\) dá \\(\\frac\\infty\\infty\\); pela regra de Cauchy \\(\\lim\\limits_{x\\to+\\infty}\\dfrac{a}{e^x}=0\\).",
"fp": "- \\left(x - 2\\right) e^{- x}",
"mono": "Crescente em \\(]-\\infty,2]\\); decrescente em \\([2,+\\infty[\\). Máximo relativo em \\(x=2\\), \\(f(2)=e^{-2}\\).",
"monoErr": "Crescente em \\([2,+\\infty[\\); decrescente em \\(]-\\infty,2]\\). Mínimo relativo em \\(x=2\\), \\(f(2)=e^{-2}\\).",
"fpp": "\\left(x - 3\\right) e^{- x}",
"conc": "Concavidade voltada para cima em \\([3,+\\infty[\\); voltada para baixo em \\(]-\\infty,3]\\). Ponto de inflexão: \\(x=3\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,3]\\); voltada para baixo em \\([3,+\\infty[\\). Ponto de inflexão: \\(x=3\\).",
"cd": "]-\\infty,e^{-2}]",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "(x - 1)*exp(-x)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
]
],
"pts": [
[
2.0,
0.1353352832366127
],
[
3.0,
0.09957413673572789
]
],
"Dops": [
"\\R",
"[-2,2]",
"\\R\\setminus\\{0\\}",
"\\R\\setminus\\{-1\\}"
],
"fpOps": [
"- \\left(x - 2\\right) e^{- x}",
"\\left(x - 2\\right) e^{- x}",
"- e^{- x}",
"\\left(x - 3\\right) e^{- x}"
],
"fppOps": [
"\\left(x - 3\\right) e^{- x}",
"- \\left(x - 3\\right) e^{- x}",
"- \\left(x - 2\\right) e^{- x}",
"- \\left(x - 4\\right) e^{- x}"
],
"cdOps": [
"]-\\infty,e^{-2}]",
"[0,+\\infty[",
"\\R",
"]-\\infty,e^{-2}["
],
"zOps": [
"\\(x=1\\)",
"Não tem zeros",
"\\(x=0\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to+\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3,
6.0,
-1.0,
1.1353352832366128
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x^{2}=0\\ \\vee\\ e^{- x}=0\\)",
"\\(x^{2}=0\\Leftrightarrow x=0\\)",
"\\(e^{- x}=0\\) é impossível (\\(e^{- x}>0\\))."
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=2 x\\cdot e^{- x}+x^{2}\\cdot \\left(- e^{- x}\\right)=x\\left(2 - x\\right)e^{- x}\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ 2 - x=0\\ \\vee\\ e^{- x}=0\\)",
"\\(2 - x=0\\Leftrightarrow x=2\\)",
"\\(e^{- x}=0\\) é impossível (\\(e^{- x}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(2\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(2 - x\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(e^{- x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td>\\(0\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td>\\(\\frac{4}{e^{2}}\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=\\left(- 2 \\left(x - 1\\right)\\right)\\cdot e^{- x}+\\left(- x^{2} + 2 x\\right)\\cdot \\left(- e^{- x}\\right)=\\left(x^{2} - 4 x + 2\\right)e^{- x}\\)"
}
],
"inflL": [
"Lei do anulamento do produto: \\(x^{2} - 4 x + 2=0\\ \\vee\\ e^{- x}=0\\)",
"\\(x^{2} - 4 x + 2=0\\Leftrightarrow x=2 - \\sqrt{2} \\vee x=\\sqrt{2} + 2\\)",
"\\(e^{- x}=0\\) é impossível (\\(e^{- x}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(2 - \\sqrt{2}\\)</td><td></td><td>\\(\\sqrt{2} + 2\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x^{2} - 4 x + 2\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{- x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∪</span></td><td>\\(f\\left(2 - \\sqrt{2}\\right)\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td>\\(f\\left(\\sqrt{2} + 2\\right)\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=+\\infty\\), \\(f(0)=0\\), logo \\(f\\) toma os valores de \\([0,+\\infty[\\).",
"Em \\([0,2]\\), \\(f\\) é crescente: \\(f(0)=0\\), \\(f(2)=\\frac{4}{e^{2}}\\), logo \\(f\\) toma os valores de \\([0,\\frac{4}{e^{2}}]\\).",
"Em \\([2,+\\infty[\\), \\(f\\) é decrescente: \\(f(2)=\\frac{4}{e^{2}}\\), \\(\\lim_{x\\to+\\infty}f(x)=0\\), logo \\(f\\) toma os valores de \\(]0,\\frac{4}{e^{2}}]\\)."
],
"fpT": "x\\left(2 - x\\right)e^{- x}",
"fppT": "\\left(x^{2} - 4 x + 2\\right)e^{- x}"
},
"f": "x^{2} e^{- x}",
"D": "\\R",
"zeros": "\\(x=0\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to+\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)",
"\\(x\\to-\\infty\\): \\(\\lim\\frac{f(x)}{x}=-\\infty\\): não há assíntota"
],
"rc": "Em \\(+\\infty\\): \\(\\dfrac{x^2}{e^x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2x}{e^x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2}{e^x}=0\\).",
"fp": "- x \\left(x - 2\\right) e^{- x}",
"mono": "Crescente em \\([0,2]\\); decrescente em \\(]-\\infty,0]\\) e em \\([2,+\\infty[\\). Mínimo relativo em \\(x=0\\), \\(f(0)=0\\); máximo relativo em \\(x=2\\), \\(f(2)=\\frac{4}{e^{2}}\\).",
"monoErr": "Crescente em \\(]-\\infty,0]\\) e em \\([2,+\\infty[\\); decrescente em \\([0,2]\\). Máximo relativo em \\(x=0\\), \\(f(0)=0\\); mínimo relativo em \\(x=2\\), \\(f(2)=\\frac{4}{e^{2}}\\).",
"fpp": "\\left(x^{2} - 4 x + 2\\right) e^{- x}",
"conc": "Concavidade voltada para cima em \\(]-\\infty,2 - \\sqrt{2}]\\) e em \\([\\sqrt{2} + 2,+\\infty[\\); voltada para baixo em \\([2 - \\sqrt{2},\\sqrt{2} + 2]\\). Pontos de inflexão: \\(x=2 - \\sqrt{2}\\), \\(x=\\sqrt{2} + 2\\).",
"concErr": "Concavidade voltada para cima em \\([2 - \\sqrt{2},\\sqrt{2} + 2]\\); voltada para baixo em \\(]-\\infty,2 - \\sqrt{2}]\\) e em \\([\\sqrt{2} + 2,+\\infty[\\). Pontos de inflexão: \\(x=2 - \\sqrt{2}\\), \\(x=\\sqrt{2} + 2\\).",
"cd": "[0,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x**2*exp(-x)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
]
],
"pts": [
[
0.0,
0.0
],
[
2.0,
0.5413411329464508
],
[
0.585786437626905,
0.19101822605697694
],
[
3.414213562373095,
0.38353699051253864
]
],
"Dops": [
"\\R",
"]-2,2[",
"\\R\\setminus\\{1\\}",
"\\R\\setminus\\{0\\}"
],
"fpOps": [
"- x \\left(x - 2\\right) e^{- x}",
"x \\left(x - 2\\right) e^{- x}",
"- 2 \\left(x - 1\\right) e^{- x}",
"\\left(x^{2} - 4 x + 2\\right) e^{- x}"
],
"fppOps": [
"\\left(x^{2} - 4 x + 2\\right) e^{- x}",
"- \\left(x^{2} - 4 x + 2\\right) e^{- x}",
"- x \\left(x - 2\\right) e^{- x}",
"- \\left(x^{2} - 6 x + 6\\right) e^{- x}"
],
"cdOps": [
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"\\(x=0\\)",
"Não tem zeros",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to+\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3.0,
6.414213562373095,
-1.0,
1.5413411329464508
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ e^{x}=0\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=1\\cdot e^{x}+x\\cdot e^{x}=\\left(x + 1\\right)e^{x}\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(x + 1=0\\ \\vee\\ e^{x}=0\\)",
"\\(x + 1=0\\Leftrightarrow x=-1\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x + 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td>\\(- \\frac{1}{e}\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=1\\cdot e^{x}+\\left(x + 1\\right)\\cdot e^{x}=\\left(x + 2\\right)e^{x}\\)"
}
],
"inflL": [
"Lei do anulamento do produto: \\(x + 2=0\\ \\vee\\ e^{x}=0\\)",
"\\(x + 2=0\\Leftrightarrow x=-2\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-2\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x + 2\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>\\(- \\frac{2}{e^{2}}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,-1]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=0\\), \\(f(-1)=- \\frac{1}{e}\\), logo \\(f\\) toma os valores de \\([- \\frac{1}{e},0[\\).",
"Em \\([-1,+\\infty[\\), \\(f\\) é crescente: \\(f(-1)=- \\frac{1}{e}\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([- \\frac{1}{e},+\\infty[\\)."
],
"fpT": "\\left(x + 1\\right)e^{x}",
"fppT": "\\left(x + 2\\right)e^{x}"
},
"f": "x e^{x}",
"D": "\\R",
"zeros": "\\(x=0\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Em \\(-\\infty\\): \\(xe^x=\\dfrac{x}{e^{-x}}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to-\\infty}\\dfrac{1}{-e^{-x}}=0\\).",
"fp": "\\left(x + 1\\right) e^{x}",
"mono": "Crescente em \\([-1,+\\infty[\\); decrescente em \\(]-\\infty,-1]\\). Mínimo relativo em \\(x=-1\\), \\(f(-1)=- \\frac{1}{e}\\).",
"monoErr": "Crescente em \\(]-\\infty,-1]\\); decrescente em \\([-1,+\\infty[\\). Máximo relativo em \\(x=-1\\), \\(f(-1)=- \\frac{1}{e}\\).",
"fpp": "\\left(x + 2\\right) e^{x}",
"conc": "Concavidade voltada para cima em \\([-2,+\\infty[\\); voltada para baixo em \\(]-\\infty,-2]\\). Ponto de inflexão: \\(x=-2\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,-2]\\); voltada para baixo em \\([-2,+\\infty[\\). Ponto de inflexão: \\(x=-2\\).",
"cd": "[- \\frac{1}{e},+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x*exp(x)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
]
],
"pts": [
[
-1.0,
-0.36787944117144233
],
[
-2.0,
-0.2706705664732254
]
],
"Dops": [
"\\R",
"]-2,2[",
"\\R\\setminus\\{0\\}",
"[-2,2]"
],
"fpOps": [
"\\left(x + 1\\right) e^{x}",
"- \\left(x + 1\\right) e^{x}",
"\\left(2 x + 3\\right) e^{x}",
"\\left(x + 2\\right) e^{x}"
],
"fppOps": [
"\\left(x + 2\\right) e^{x}",
"- \\left(x + 2\\right) e^{x}",
"\\left(x + 1\\right) e^{x}",
"\\left(x + 3\\right) e^{x}"
],
"cdOps": [
"[- \\frac{1}{e},+\\infty[",
"[0,+\\infty[",
"\\R",
"]- \\frac{1}{e},+\\infty["
],
"zOps": [
"\\(x=0\\)",
"Não tem zeros",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-5.0,
3.0,
-1.3678794411714423,
1.0
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ e^{- x^{2}}=0\\)",
"\\(e^{- x^{2}}=0\\) é impossível (\\(e^{- x^{2}}>0\\))."
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=1\\cdot e^{- x^{2}}+x\\cdot \\left(- 2 x e^{- x^{2}}\\right)=\\left(1 - 2 x^{2}\\right)e^{- x^{2}}\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(1 - 2 x^{2}=0\\ \\vee\\ e^{- x^{2}}=0\\)",
"\\(1 - 2 x^{2}=0\\Leftrightarrow x=- \\frac{\\sqrt{2}}{2} \\vee x=\\frac{\\sqrt{2}}{2}\\)",
"\\(e^{- x^{2}}=0\\) é impossível (\\(e^{- x^{2}}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(- \\frac{\\sqrt{2}}{2}\\)</td><td></td><td>\\(\\frac{\\sqrt{2}}{2}\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(1 - 2 x^{2}\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(e^{- x^{2}}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td><br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td><br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=\\left(- 4 x\\right)\\cdot e^{- x^{2}}+\\left(1 - 2 x^{2}\\right)\\cdot \\left(- 2 x e^{- x^{2}}\\right)=2x\\left(2 x^{2} - 3\\right)e^{- x^{2}}\\)"
}
],
"inflL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ 2 x^{2} - 3=0\\ \\vee\\ e^{- x^{2}}=0\\)",
"\\(2 x^{2} - 3=0\\Leftrightarrow x=- \\frac{\\sqrt{6}}{2} \\vee x=\\frac{\\sqrt{6}}{2}\\)",
"\\(e^{- x^{2}}=0\\) é impossível (\\(e^{- x^{2}}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(- \\frac{\\sqrt{6}}{2}\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(\\frac{\\sqrt{6}}{2}\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(2 x^{2} - 3\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{- x^{2}}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td><br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td>\\(0\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td><br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,- \\frac{\\sqrt{2}}{2}]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=0\\), \\(f(- \\frac{\\sqrt{2}}{2})=- \\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}\\), logo \\(f\\) toma os valores de \\([- \\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}},0[\\).",
"Em \\([- \\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2}]\\), \\(f\\) é crescente: \\(f(- \\frac{\\sqrt{2}}{2})=- \\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}\\), \\(f(\\frac{\\sqrt{2}}{2})=\\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}\\), logo \\(f\\) toma os valores de \\([- \\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}},\\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}]\\).",
"Em \\([\\frac{\\sqrt{2}}{2},+\\infty[\\), \\(f\\) é decrescente: \\(f(\\frac{\\sqrt{2}}{2})=\\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}\\), \\(\\lim_{x\\to+\\infty}f(x)=0\\), logo \\(f\\) toma os valores de \\(]0,\\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}]\\)."
],
"fpT": "\\left(1 - 2 x^{2}\\right)e^{- x^{2}}",
"fppT": "2x\\left(2 x^{2} - 3\\right)e^{- x^{2}}"
},
"f": "x e^{- x^{2}}",
"D": "\\R",
"zeros": "\\(x=0\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Em \\(\\pm\\infty\\): \\(\\dfrac{x}{e^{x^2}}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{1}{2x\\,e^{x^2}}=0\\).",
"fp": "- \\left(2 x^{2} - 1\\right) e^{- x^{2}}",
"mono": "Crescente em \\([- \\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2}]\\); decrescente em \\(]-\\infty,- \\frac{\\sqrt{2}}{2}]\\) e em \\([\\frac{\\sqrt{2}}{2},+\\infty[\\). Mínimo relativo em \\(x=- \\frac{\\sqrt{2}}{2}\\), \\(f(- \\frac{\\sqrt{2}}{2})=- \\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}\\); máximo relativo em \\(x=\\frac{\\sqrt{2}}{2}\\), \\(f(\\frac{\\sqrt{2}}{2})=\\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}\\).",
"monoErr": "Crescente em \\(]-\\infty,- \\frac{\\sqrt{2}}{2}]\\) e em \\([\\frac{\\sqrt{2}}{2},+\\infty[\\); decrescente em \\([- \\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2}]\\). Máximo relativo em \\(x=- \\frac{\\sqrt{2}}{2}\\), \\(f(- \\frac{\\sqrt{2}}{2})=- \\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}\\); mínimo relativo em \\(x=\\frac{\\sqrt{2}}{2}\\), \\(f(\\frac{\\sqrt{2}}{2})=\\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}\\).",
"fpp": "2 x \\left(2 x^{2} - 3\\right) e^{- x^{2}}",
"conc": "Concavidade voltada para cima em \\([- \\frac{\\sqrt{6}}{2},0]\\) e em \\([\\frac{\\sqrt{6}}{2},+\\infty[\\); voltada para baixo em \\(]-\\infty,- \\frac{\\sqrt{6}}{2}]\\) e em \\([0,\\frac{\\sqrt{6}}{2}]\\). Pontos de inflexão: \\(x=- \\frac{\\sqrt{6}}{2}\\), \\(x=0\\), \\(x=\\frac{\\sqrt{6}}{2}\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,- \\frac{\\sqrt{6}}{2}]\\) e em \\([0,\\frac{\\sqrt{6}}{2}]\\); voltada para baixo em \\([- \\frac{\\sqrt{6}}{2},0]\\) e em \\([\\frac{\\sqrt{6}}{2},+\\infty[\\). Pontos de inflexão: \\(x=- \\frac{\\sqrt{6}}{2}\\), \\(x=0\\), \\(x=\\frac{\\sqrt{6}}{2}\\).",
"cd": "[- \\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}},\\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}]",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x*exp(-x**2)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
],
[
0.0,
0.0
]
],
"pts": [
[
-0.7071067811865476,
-0.4288819424803534
],
[
0.7071067811865476,
0.4288819424803534
],
[
-1.224744871391589,
-0.27327751929457333
],
[
0.0,
0.0
],
[
1.224744871391589,
0.27327751929457333
]
],
"Dops": [
"\\R",
"\\R\\setminus\\{-1\\}",
"\\R\\setminus\\{1\\}",
"[-2,2]"
],
"fpOps": [
"- \\left(2 x^{2} - 1\\right) e^{- x^{2}}",
"\\left(2 x^{2} - 1\\right) e^{- x^{2}}",
"\\left(4 x^{3} - 2 x^{2} - 6 x + 1\\right) e^{- x^{2}}",
"2 x \\left(2 x^{2} - 3\\right) e^{- x^{2}}"
],
"fppOps": [
"2 x \\left(2 x^{2} - 3\\right) e^{- x^{2}}",
"- 2 x \\left(2 x^{2} - 3\\right) e^{- x^{2}}",
"- \\left(2 x^{2} - 1\\right) e^{- x^{2}}",
"- 2 \\left(4 x^{4} - 12 x^{2} + 3\\right) e^{- x^{2}}"
],
"cdOps": [
"[- \\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}},\\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}]",
"[0,+\\infty[",
"\\R",
"]- \\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}},\\frac{\\sqrt{2}}{2 e^{\\frac{1}{2}}}["
],
"zOps": [
"\\(x=0\\)",
"Não tem zeros",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-4.224744871391589,
4.224744871391589,
-1.4288819424803534,
1.4288819424803534
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"\\(e^{- x^{2}}=0\\) é impossível (\\(e^{- x^{2}}>0\\))."
],
"fpL": [
{
"k": "Derivar termo a termo (e regra da cadeia)",
"html": "\\(f'(x)=-2xe^{- x^{2}}\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ e^{- x^{2}}=0\\)",
"\\(e^{- x^{2}}=0\\) é impossível (\\(e^{- x^{2}}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(-2\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{- x^{2}}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(1\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=\\left(-2\\right)\\cdot e^{- x^{2}}+\\left(- 2 x\\right)\\cdot \\left(- 2 x e^{- x^{2}}\\right)=2\\left(2 x^{2} - 1\\right)e^{- x^{2}}\\)"
}
],
"inflL": [
"Lei do anulamento do produto: \\(2 x^{2} - 1=0\\ \\vee\\ e^{- x^{2}}=0\\)",
"\\(2 x^{2} - 1=0\\Leftrightarrow x=- \\frac{\\sqrt{2}}{2} \\vee x=\\frac{\\sqrt{2}}{2}\\)",
"\\(e^{- x^{2}}=0\\) é impossível (\\(e^{- x^{2}}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(- \\frac{\\sqrt{2}}{2}\\)</td><td></td><td>\\(\\frac{\\sqrt{2}}{2}\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(2 x^{2} - 1\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{- x^{2}}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∪</span></td><td>\\(e^{- \\frac{1}{2}}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td>\\(e^{- \\frac{1}{2}}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=0\\), \\(f(0)=1\\), logo \\(f\\) toma os valores de \\(]0,1]\\).",
"Em \\([0,+\\infty[\\), \\(f\\) é decrescente: \\(f(0)=1\\), \\(\\lim_{x\\to+\\infty}f(x)=0\\), logo \\(f\\) toma os valores de \\(]0,1]\\)."
],
"fpT": "-2xe^{- x^{2}}",
"fppT": "2\\left(2 x^{2} - 1\\right)e^{- x^{2}}"
},
"f": "e^{- x^{2}}",
"D": "\\R",
"zeros": "Não tem zeros",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Quando \\(x\\to\\pm\\infty\\), \\(-x^2\\to-\\infty\\) e \\(e^{-x^2}\\to0\\).",
"fp": "- 2 x e^{- x^{2}}",
"mono": "Crescente em \\(]-\\infty,0]\\); decrescente em \\([0,+\\infty[\\). Máximo relativo em \\(x=0\\), \\(f(0)=1\\).",
"monoErr": "Crescente em \\([0,+\\infty[\\); decrescente em \\(]-\\infty,0]\\). Mínimo relativo em \\(x=0\\), \\(f(0)=1\\).",
"fpp": "2 \\left(2 x^{2} - 1\\right) e^{- x^{2}}",
"conc": "Concavidade voltada para cima em \\(]-\\infty,- \\frac{\\sqrt{2}}{2}]\\) e em \\([\\frac{\\sqrt{2}}{2},+\\infty[\\); voltada para baixo em \\([- \\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2}]\\). Pontos de inflexão: \\(x=- \\frac{\\sqrt{2}}{2}\\), \\(x=\\frac{\\sqrt{2}}{2}\\).",
"concErr": "Concavidade voltada para cima em \\([- \\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2}]\\); voltada para baixo em \\(]-\\infty,- \\frac{\\sqrt{2}}{2}]\\) e em \\([\\frac{\\sqrt{2}}{2},+\\infty[\\). Pontos de inflexão: \\(x=- \\frac{\\sqrt{2}}{2}\\), \\(x=\\frac{\\sqrt{2}}{2}\\).",
"cd": "]0,1]",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "exp(-x**2)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
],
[
0.0,
0.0
]
],
"pts": [
[
0.0,
1.0
],
[
-0.7071067811865476,
0.6065306597126334
],
[
0.7071067811865476,
0.6065306597126334
]
],
"Dops": [
"\\R",
"]-2,2[",
"\\R\\setminus\\{0\\}",
"[0,+\\infty["
],
"fpOps": [
"- 2 x e^{- x^{2}}",
"2 x e^{- x^{2}}",
"2 \\left(x - 1\\right) \\left(2 x + 1\\right) e^{- x^{2}}",
"2 \\left(2 x^{2} - 1\\right) e^{- x^{2}}"
],
"fppOps": [
"2 \\left(2 x^{2} - 1\\right) e^{- x^{2}}",
"- 2 \\left(2 x^{2} - 1\\right) e^{- x^{2}}",
"- 2 x e^{- x^{2}}",
"- 4 x \\left(2 x^{2} - 3\\right) e^{- x^{2}}"
],
"cdOps": [
"]0,1]",
"[0,+\\infty[",
"[0,1[",
"\\R"
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-3.7071067811865475,
3.7071067811865475,
-1.0,
2.0
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(e^{x} + 1\\neq0\\) (verdade para todo o \\(x\\))"
}
],
"zL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f(x)=0\\Leftrightarrow e^{x}=0\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"fpL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f'(x)=\\dfrac{e^{x}\\cdot \\left(e^{x} + 1\\right)-e^{x}\\cdot e^{x}}{\\left(e^{x} + 1\\right)^{2}}=\\dfrac{e^{x}}{\\left(e^{x} + 1\\right)^{2}}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow e^{x}=0\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(e^{x} + 1\\right)^{2}\\)</th><td></td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{e^{x}\\cdot \\left(e^{x} + 1\\right)^{2}-e^{x}\\cdot 2 \\left(e^{x} + 1\\right) e^{x}}{\\left(e^{x} + 1\\right)^{4}}=\\frac{e^{x}\\left(1-e^{x}\\right)}{\\left(e^{x}+1\\right)^{3}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow \\left(1 - e^{x}\\right) e^{x}=0\\)",
"Lei do anulamento do produto: \\(1 - e^{x}=0\\ \\vee\\ e^{x}=0\\)",
"\\(1 - e^{x}=0\\Leftrightarrow x=0\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(1-e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(\\left(e^{x}+1\\right)^{3}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∪</span></td><td>\\(\\frac{1}{2}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td></td></tr></table>",
"cdL": [
"Em \\(\\R\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=0\\), \\(\\lim_{x\\to+\\infty}f(x)=1\\), logo \\(f\\) toma os valores de \\(]0,1[\\)."
],
"fpT": "\\dfrac{e^{x}}{\\left(e^{x} + 1\\right)^{2}}",
"fppT": "\\frac{e^{x}\\left(1-e^{x}\\right)}{\\left(e^{x}+1\\right)^{3}}"
},
"f": "\\frac{e^{x}}{e^{x} + 1}",
"D": "\\R",
"zeros": "Não tem zeros",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\); Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=1\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Em \\(+\\infty\\): \\(\\dfrac{e^x}{1+e^x}\\) dá \\(\\frac\\infty\\infty\\); \\(\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{e^x}=1\\). Em \\(-\\infty\\) o limite é \\(0\\).",
"fp": "\\frac{e^{x}}{\\left(e^{x} + 1\\right)^{2}}",
"mono": "Crescente em \\(\\r\\). Não tem extremos.",
"monoErr": "Decrescente em \\(\\r\\). Não tem extremos.",
"fpp": "- \\frac{\\left(e^{x} - 1\\right) e^{x}}{\\left(e^{x} + 1\\right)^{3}}",
"conc": "Concavidade voltada para cima em \\(]-\\infty,0]\\); voltada para baixo em \\([0,+\\infty[\\). Ponto de inflexão: \\(x=0\\).",
"concErr": "Concavidade voltada para cima em \\([0,+\\infty[\\); voltada para baixo em \\(]-\\infty,0]\\). Ponto de inflexão: \\(x=0\\).",
"cd": "]0,1[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "exp(x)/(exp(x) + 1)",
"av_x": [],
"anv_mb": [
[
0.0,
1.0
],
[
0.0,
0.0
]
],
"pts": [
[
0.0,
0.5
]
],
"Dops": [
"\\R",
"[-2,2]",
"\\R\\setminus\\{1\\}",
"\\R\\setminus\\{-1\\}"
],
"fpOps": [
"\\frac{e^{x}}{\\left(e^{x} + 1\\right)^{2}}",
"- \\frac{1}{4 \\cosh^{2}{\\left(\\frac{x}{2} \\right)}}",
"\\frac{2 e^{x}}{\\left(e^{x} + 1\\right)^{3}}",
"- \\frac{\\left(e^{x} - 1\\right) e^{x}}{\\left(e^{x} + 1\\right)^{3}}"
],
"fppOps": [
"- \\frac{\\left(e^{x} - 1\\right) e^{x}}{\\left(e^{x} + 1\\right)^{3}}",
"\\frac{\\left(e^{x} - 1\\right) e^{x}}{\\left(e^{x} + 1\\right)^{3}}",
"\\frac{e^{x}}{\\left(e^{x} + 1\\right)^{2}}",
"\\frac{\\left(e^{2 x} - 4 e^{x} + 1\\right) e^{x}}{\\left(e^{x} + 1\\right)^{4}}"
],
"cdOps": [
"]0,1[",
"[0,+\\infty[",
"[0,1]",
"\\R"
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\); Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3.0,
3.0,
-1.0,
2.0
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x\\neq0\\) \\(\\Leftrightarrow x\\neq0\\)"
}
],
"zL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f(x)=0\\Leftrightarrow e^{x}=0\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"fpL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f'(x)=\\dfrac{e^{x}\\cdot x-e^{x}\\cdot 1}{x^{2}}=\\dfrac{\\left(x - 1\\right)e^{x}}{x^{2}}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow \\left(x - 1\\right) e^{x}=0\\)",
"Lei do anulamento do produto: \\(x - 1=0\\ \\vee\\ e^{x}=0\\)",
"\\(x - 1=0\\Leftrightarrow x=1\\)",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x - 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(x^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td>n.d.</td><td><span class=\"seta\">↘</span></td><td>\\(e\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{x e^{x}\\cdot x^{2}-\\left(x - 1\\right) e^{x}\\cdot 2 x}{x^{4}}=\\dfrac{\\left(x^{2} - 2 x + 2\\right)e^{x}}{x^{3}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow \\left(x^{2} - 2 x + 2\\right) e^{x}=0\\)",
"Lei do anulamento do produto: \\(x^{2} - 2 x + 2=0\\ \\vee\\ e^{x}=0\\)",
"\\(x^{2} - 2 x + 2=0\\) é impossível.",
"\\(e^{x}=0\\) é impossível (\\(e^{x}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x^{2} - 2 x + 2\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{x}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(x^{3}\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>n.d.</td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0[\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=0\\), \\(\\lim_{x\\to0^-}f(x)=-\\infty\\), logo \\(f\\) toma os valores de \\(]-\\infty,0[\\).",
"Em \\(]0,1]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to0^+}f(x)=+\\infty\\), \\(f(1)=e\\), logo \\(f\\) toma os valores de \\([e,+\\infty[\\).",
"Em \\([1,+\\infty[\\), \\(f\\) é crescente: \\(f(1)=e\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([e,+\\infty[\\)."
],
"fpT": "\\dfrac{\\left(x - 1\\right)e^{x}}{x^{2}}",
"fppT": "\\dfrac{\\left(x^{2} - 2 x + 2\\right)e^{x}}{x^{3}}"
},
"f": "\\frac{e^{x}}{x}",
"D": "\\R\\setminus\\{0\\}",
"zeros": "Não tem zeros",
"av": "Assíntota vertical \\(x=0\\)",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to 0^-}f(x)=-\\infty\\)",
"\\(\\displaystyle\\lim_{x\\to 0^+}f(x)=\\infty\\)"
],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Em \\(+\\infty\\): \\(m=\\lim\\limits_{x\\to+\\infty}\\dfrac{e^x}{x^2}\\) dá \\(\\frac\\infty\\infty\\); duas aplicações da regra de Cauchy mostram que \\(m=+\\infty\\).",
"fp": "\\frac{\\left(x - 1\\right) e^{x}}{x^{2}}",
"mono": "Crescente em \\([1,+\\infty[\\); decrescente em \\(]-\\infty,0[\\) e em \\(]0,1]\\). Mínimo relativo em \\(x=1\\), \\(f(1)=e\\).",
"monoErr": "Crescente em \\(]-\\infty,0[\\) e em \\(]0,1]\\); decrescente em \\([1,+\\infty[\\). Máximo relativo em \\(x=1\\), \\(f(1)=e\\).",
"fpp": "\\frac{\\left(x^{2} - 2 x + 2\\right) e^{x}}{x^{3}}",
"conc": "Concavidade voltada para cima em \\(]0,+\\infty[\\); voltada para baixo em \\(]-\\infty,0[\\). Não tem pontos de inflexão.",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,0[\\); voltada para baixo em \\(]0,+\\infty[\\). Não tem pontos de inflexão.",
"cd": "]-\\infty,0[\\cup[e,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "exp(x)/x",
"av_x": [
0.0
],
"anv_mb": [
[
0.0,
0.0
]
],
"pts": [
[
1.0,
2.718281828459045
]
],
"Dops": [
"\\R\\setminus\\{0\\}",
"\\R",
"[-2,2]",
"]0,+\\infty["
],
"fpOps": [
"\\frac{\\left(x - 1\\right) e^{x}}{x^{2}}",
"- \\frac{\\left(x - 1\\right) e^{x}}{x^{2}}",
"\\frac{\\left(2 x^{2} - 3 x + 2\\right) e^{x}}{x^{3}}",
"\\frac{\\left(x^{2} - 2 x + 2\\right) e^{x}}{x^{3}}"
],
"fppOps": [
"\\frac{\\left(x^{2} - 2 x + 2\\right) e^{x}}{x^{3}}",
"- \\frac{\\left(x^{2} - 2 x + 2\\right) e^{x}}{x^{3}}",
"\\frac{\\left(x - 1\\right) e^{x}}{x^{2}}",
"\\frac{\\left(x^{3} - 3 x^{2} + 6 x - 6\\right) e^{x}}{x^{4}}"
],
"cdOps": [
"]-\\infty,0[\\cup[e,+\\infty[",
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Assíntota vertical \\(x=0\\)",
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to-\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3.0,
4.0,
-6.16635562843986,
19.799297447269964
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x\\neq0\\) \\(\\Leftrightarrow x\\neq0\\)"
}
],
"zL": [
"\\(e^{\\frac{x+1}{x}}>0\\) para todo o \\(x\\in D_f\\): \\(f\\) não tem zeros."
],
"fpL": [
"\\(f'(x)=\\left(\\dfrac{x+1}{x}\\right)'e^{\\frac{x+1}{x}}=\\dfrac{1\\cdot x-(x+1)\\cdot1}{x^{2}}\\,e^{\\frac{x+1}{x}}=-\\dfrac{e^{\\frac{x+1}{x}}}{x^{2}}\\)"
],
"critL": [
"\\(f'(x)=0\\) é impossível, porque \\(e^{\\frac{x+1}{x}}>0\\)."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(-1\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(e^{\\frac{x+1}{x}}\\)</th><td></td><td>\\(+\\)</td><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(x^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>n.d.</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td>n.d.</td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
"\\(f''(x)=\\dfrac{2x\\,e^{\\frac{x+1}{x}}+\\frac{1}{x^{2}}e^{\\frac{x+1}{x}}\\cdot x^{2}}{x^{4}}=\\dfrac{(2x+1)\\,e^{\\frac{x+1}{x}}}{x^{4}}\\)"
],
"inflL": [
"\\(f''(x)=0\\Leftrightarrow 2x+1=0\\Leftrightarrow x=-\\frac12\\) (porque \\(e^{\\frac{x+1}{x}}>0\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(- \\frac{1}{2}\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(2x+1\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(e^{\\frac{x+1}{x}}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(x^{4}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>\\(e^{-1}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td>n.d.</td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0[\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=e\\), \\(\\lim_{x\\to0^-}f(x)=0\\), logo \\(f\\) toma os valores de \\(]0,e[\\).",
"Em \\(]0,+\\infty[\\), \\(f\\) é decrescente: \\(\\lim_{x\\to0^+}f(x)=+\\infty\\), \\(\\lim_{x\\to+\\infty}f(x)=e\\), logo \\(f\\) toma os valores de \\(]e,+\\infty[\\)."
],
"fpT": "-\\dfrac{e^{\\frac{x+1}{x}}}{x^{2}}",
"fppT": "\\dfrac{(2x+1)\\,e^{\\frac{x+1}{x}}}{x^{4}}"
},
"f": "e^{\\frac{x + 1}{x}}",
"D": "\\R\\setminus\\{0\\}",
"zeros": "Não tem zeros",
"av": "Assíntota vertical \\(x=0\\)",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to 0^-}f(x)=0\\)",
"\\(\\displaystyle\\lim_{x\\to 0^+}f(x)=\\infty\\)"
],
"anv": "Assíntota horizontal \\(y=e\\) quando \\(x\\to\\pm\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=e\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=e\\)"
],
"rc": "Em \\(0^-\\): \\(\\frac{x+1}{x}\\to-\\infty\\), logo \\(f\\to0\\); em \\(0^+\\): \\(f\\to+\\infty\\).",
"fp": "- \\frac{e e^{\\frac{1}{x}}}{x^{2}}",
"mono": "Decrescente em \\(]-\\infty,0[\\) e em \\(]0,+\\infty[\\). Não tem extremos.",
"monoErr": "Crescente em \\(]-\\infty,0[\\) e em \\(]0,+\\infty[\\). Não tem extremos.",
"fpp": "\\frac{e \\left(2 x + 1\\right) e^{\\frac{1}{x}}}{x^{4}}",
"conc": "Concavidade voltada para cima em \\([- \\frac{1}{2},0[\\) e em \\(]0,+\\infty[\\); voltada para baixo em \\(]-\\infty,- \\frac{1}{2}]\\). Ponto de inflexão: \\(x=- \\frac{1}{2}\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,- \\frac{1}{2}]\\); voltada para baixo em \\([- \\frac{1}{2},0[\\) e em \\(]0,+\\infty[\\). Ponto de inflexão: \\(x=- \\frac{1}{2}\\).",
"cd": "]0,e[\\cup]e,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "exp((x + 1)/x)",
"av_x": [
0.0
],
"anv_mb": [
[
0.0,
2.718281828459045
],
[
0.0,
2.718281828459045
]
],
"pts": [
[
-0.5,
0.36787944117144233
]
],
"Dops": [
"\\R\\setminus\\{0\\}",
"\\R\\setminus\\{-2,2\\}",
"\\R\\setminus\\{-1\\}",
"\\R"
],
"fpOps": [
"- \\frac{e e^{\\frac{1}{x}}}{x^{2}}",
"\\frac{e e^{\\frac{1}{x}}}{x^{2}}",
"- \\frac{e \\left(x^{2} - 2 x - 1\\right) e^{\\frac{1}{x}}}{x^{4}}",
"\\frac{e \\left(2 x + 1\\right) e^{\\frac{1}{x}}}{x^{4}}"
],
"fppOps": [
"\\frac{e \\left(2 x + 1\\right) e^{\\frac{1}{x}}}{x^{4}}",
"- \\frac{e \\left(2 x + 1\\right) e^{\\frac{1}{x}}}{x^{4}}",
"- \\frac{e e^{\\frac{1}{x}}}{x^{2}}",
"- \\frac{e \\left(6 x^{2} + 6 x + 1\\right) e^{\\frac{1}{x}}}{x^{6}}"
],
"cdOps": [
"]0,e[\\cup]e,+\\infty[",
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Assíntota vertical \\(x=0\\)",
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=e\\) quando \\(x\\to\\pm\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3.5,
3.0,
-1.70715055260743,
5.500818447290607
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x\\neq0\\) \\(\\Leftrightarrow x\\neq0\\)"
},
"\\(x>0\\) \\(\\Leftrightarrow x\\in ]0,+\\infty[\\)"
],
"zL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f(x)=0\\Leftrightarrow \\ln{\\left(x \\right)}=0\\)",
"\\(\\ln{\\left(x \\right)}=0\\Leftrightarrow x=1\\)"
],
"fpL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f'(x)=\\dfrac{\\frac{1}{x}\\cdot x-\\ln{\\left(x \\right)}\\cdot 1}{x^{2}}=\\dfrac{1-\\ln x}{x^{2}}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow 1 - \\ln{\\left(x \\right)}=0\\)",
"\\(1 - \\ln{\\left(x \\right)}=0\\Leftrightarrow x=e\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(e\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(1-\\ln x\\)</th><td>n.d.</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(x^{2}\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td>n.d.</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">↗</span></td><td>\\(e^{-1}\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{\\left(- \\frac{1}{x}\\right)\\cdot x^{2}-\\left(1 - \\ln{\\left(x \\right)}\\right)\\cdot 2 x}{x^{4}}=\\dfrac{2 \\ln{\\left(x \\right)} - 3}{x^{3}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 2 \\ln{\\left(x \\right)} - 3=0\\)",
"\\(2 \\ln{\\left(x \\right)} - 3=0\\Leftrightarrow x=e^{\\frac{3}{2}}\\)"
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(e^{\\frac{3}{2}}\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(2 \\ln{\\left(x \\right)} - 3\\right)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(x^{3}\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">∩</span></td><td><br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]0,e]\\), \\(f\\) é crescente: \\(\\lim_{x\\to0^+}f(x)=-\\infty\\), \\(f(e)=e^{-1}\\), logo \\(f\\) toma os valores de \\(]-\\infty,e^{-1}]\\).",
"Em \\([e,+\\infty[\\), \\(f\\) é decrescente: \\(f(e)=e^{-1}\\), \\(\\lim_{x\\to+\\infty}f(x)=0\\), logo \\(f\\) toma os valores de \\(]0,e^{-1}]\\)."
],
"fpT": "\\dfrac{1-\\ln x}{x^{2}}",
"fppT": "\\dfrac{2 \\ln{\\left(x \\right)} - 3}{x^{3}}"
},
"f": "\\frac{\\ln{\\left(x \\right)}}{x}",
"D": "]0,+\\infty[",
"zeros": "\\(x=1\\)",
"av": "Assíntota vertical \\(x=0\\)",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to 0^+}f(x)=-\\infty\\)"
],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to+\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Em \\(+\\infty\\): \\(\\dfrac{\\ln x}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{1/x}{1}=0\\).",
"fp": "- \\frac{\\ln{\\left(x \\right)} - 1}{x^{2}}",
"mono": "Crescente em \\(]0,e]\\); decrescente em \\([e,+\\infty[\\). Máximo relativo em \\(x=e\\), \\(f(e)=e^{-1}\\).",
"monoErr": "Crescente em \\([e,+\\infty[\\); decrescente em \\(]0,e]\\). Mínimo relativo em \\(x=e\\), \\(f(e)=e^{-1}\\).",
"fpp": "\\frac{2 \\ln{\\left(x \\right)} - 3}{x^{3}}",
"conc": "Concavidade voltada para cima em \\([e^{\\frac{3}{2}},+\\infty[\\); voltada para baixo em \\(]0,e^{\\frac{3}{2}}]\\). Ponto de inflexão: \\(x=e^{\\frac{3}{2}}\\).",
"concErr": "Concavidade voltada para cima em \\(]0,e^{\\frac{3}{2}}]\\); voltada para baixo em \\([e^{\\frac{3}{2}},+\\infty[\\). Ponto de inflexão: \\(x=e^{\\frac{3}{2}}\\).",
"cd": "]-\\infty,e^{-1}]",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "ln(x)/x",
"av_x": [
0.0
],
"anv_mb": [
[
0.0,
0.0
]
],
"pts": [
[
2.718281828459045,
0.36787944117144233
],
[
4.4816890703380645,
0.33469524022264474
]
],
"Dops": [
"]0,+\\infty[",
"\\R\\setminus\\{-2,2\\}",
"]-2,2[",
"\\R\\setminus\\{0\\}"
],
"fpOps": [
"- \\frac{\\ln{\\left(x \\right)} - 1}{x^{2}}",
"\\frac{\\ln{\\left(x \\right)} - 1}{x^{2}}",
"- \\frac{x \\ln{\\left(x \\right)} - x - 2 \\ln{\\left(x \\right)} + 3}{x^{3}}",
"\\frac{2 \\ln{\\left(x \\right)} - 3}{x^{3}}"
],
"fppOps": [
"\\frac{2 \\ln{\\left(x \\right)} - 3}{x^{3}}",
"- \\frac{2 \\ln{\\left(x \\right)} - 3}{x^{3}}",
"- \\frac{\\ln{\\left(x \\right)} - 1}{x^{2}}",
"- \\frac{6 \\ln{\\left(x \\right)} - 11}{x^{4}}"
],
"cdOps": [
"]-\\infty,e^{-1}]",
"[0,+\\infty[",
"\\R",
"]-\\infty,e^{-1}["
],
"zOps": [
"\\(x=1\\)",
"Não tem zeros",
"\\(x=0\\)",
"\\(x=-1\\)"
],
"avOps": [
"Assíntota vertical \\(x=0\\)",
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to+\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-0.5,
7.4816890703380645,
-1.0,
1.3678794411714423
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x>0\\) \\(\\Leftrightarrow x\\in ]0,+\\infty[\\)"
}
],
"zL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ \\ln{\\left(x \\right)}=0\\)",
"\\(x=0\\), mas \\(0\\notin D_f\\).",
"\\(\\ln{\\left(x \\right)}=0\\Leftrightarrow x=1\\)"
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=1\\cdot \\ln{\\left(x \\right)}+x\\cdot \\frac{1}{x}=\\ln{\\left(x \\right)} + 1\\)"
}
],
"critL": [
"\\(\\ln{\\left(x \\right)} + 1=0\\Leftrightarrow x=e^{-1}\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(e^{-1}\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(\\ln{\\left(x \\right)} + 1\\right)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">↘</span></td><td>\\(- \\frac{1}{e}\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Derivar termo a termo (e regra da cadeia)",
"html": "\\(f''(x)=\\dfrac{1}{x}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 1=0\\)",
"\\(f''(x)=0\\) é impossível."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]0,e^{-1}]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to0^+}f(x)=0\\), \\(f(e^{-1})=- \\frac{1}{e}\\), logo \\(f\\) toma os valores de \\([- \\frac{1}{e},0[\\).",
"Em \\([e^{-1},+\\infty[\\), \\(f\\) é crescente: \\(f(e^{-1})=- \\frac{1}{e}\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([- \\frac{1}{e},+\\infty[\\)."
],
"fpT": "\\ln{\\left(x \\right)} + 1",
"fppT": "\\dfrac{1}{x}"
},
"f": "x \\ln{\\left(x \\right)}",
"D": "]0,+\\infty[",
"zeros": "\\(x=1\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to 0^+}f(x)=0\\)"
],
"anv": "Não tem assíntotas não verticais",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota"
],
"rc": "Em \\(0^+\\): \\(x\\ln x=\\dfrac{\\ln x}{1/x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to0^+}\\dfrac{1/x}{-1/x^2}=\\lim\\limits_{x\\to0^+}(-x)=0\\): não há assíntota vertical.",
"fp": "\\ln{\\left(x \\right)} + 1",
"mono": "Crescente em \\([e^{-1},+\\infty[\\); decrescente em \\(]0,e^{-1}]\\). Mínimo relativo em \\(x=e^{-1}\\), \\(f(e^{-1})=- \\frac{1}{e}\\).",
"monoErr": "Crescente em \\(]0,e^{-1}]\\); decrescente em \\([e^{-1},+\\infty[\\). Máximo relativo em \\(x=e^{-1}\\), \\(f(e^{-1})=- \\frac{1}{e}\\).",
"fpp": "\\frac{1}{x}",
"conc": "Concavidade voltada para cima em \\(]0,+\\infty[\\). Não tem pontos de inflexão.",
"concErr": "Voltada para baixo em \\(]0,+\\infty[\\). Não tem pontos de inflexão.",
"cd": "[- \\frac{1}{e},+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x*ln(x)",
"av_x": [],
"anv_mb": [],
"pts": [
[
0.36787944117144233,
-0.36787944117144233
]
],
"Dops": [
"]0,+\\infty[",
"\\R\\setminus\\{0\\}",
"\\R\\setminus\\{-2,2\\}",
"[-2,2]"
],
"fpOps": [
"\\ln{\\left(x \\right)} + 1",
"- \\ln{\\left(x \\right)} - 1",
"\\frac{x \\ln{\\left(x \\right)} + x + 1}{x}",
"\\frac{1}{x}"
],
"fppOps": [
"\\frac{1}{x}",
"- \\frac{1}{x}",
"\\ln{\\left(x \\right)} + 1",
"- \\frac{1}{x^{2}}"
],
"cdOps": [
"[- \\frac{1}{e},+\\infty[",
"[0,+\\infty[",
"\\R",
"]- \\frac{1}{e},+\\infty["
],
"zOps": [
"\\(x=1\\)",
"Não tem zeros",
"\\(x=0\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-0.5,
4.0,
-3.0287550397143943,
8.206053043022514
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x>0\\) \\(\\Leftrightarrow x\\in ]0,+\\infty[\\)"
}
],
"zL": [
"A equação \\(x-\\ln x=0\\) não se resolve algebricamente.",
"No passo 5 vemos que \\(f\\) tem mínimo absoluto \\(f(1)=1\\); logo \\(f(x)\\ge1>0\\) e \\(f\\) não tem zeros."
],
"fpL": [
{
"k": "Derivar termo a termo (e regra da cadeia)",
"html": "\\(f'(x)=1 - \\frac{1}{x}=\\dfrac{x - 1}{x}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow x - 1=0\\)",
"\\(x - 1=0\\Leftrightarrow x=1\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x - 1\\right)\\)</th><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(x\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">↘</span></td><td>\\(1\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{1\\cdot x-\\left(x - 1\\right)\\cdot 1}{x^{2}}=\\dfrac{1}{x^{2}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 1=0\\)",
"\\(f''(x)=0\\) é impossível."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x^{2}\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]0,1]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to0^+}f(x)=+\\infty\\), \\(f(1)=1\\), logo \\(f\\) toma os valores de \\([1,+\\infty[\\).",
"Em \\([1,+\\infty[\\), \\(f\\) é crescente: \\(f(1)=1\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([1,+\\infty[\\)."
],
"fpT": "\\dfrac{x - 1}{x}",
"fppT": "\\dfrac{1}{x^{2}}"
},
"f": "x - \\ln{\\left(x \\right)}",
"D": "]0,+\\infty[",
"zeros": "Não tem zeros",
"av": "Assíntota vertical \\(x=0\\)",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to 0^+}f(x)=\\infty\\)"
],
"anv": "Não tem assíntotas não verticais",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=1\\)"
],
"rc": "Em \\(+\\infty\\): \\(m=\\lim\\limits_{x\\to+\\infty}\\Big(1-\\dfrac{\\ln x}{x}\\Big)=1\\) (regra de Cauchy em \\(\\frac{\\ln x}{x}\\)), mas \\(b=\\lim\\limits_{x\\to+\\infty}(-\\ln x)=-\\infty\\): não há assíntota.",
"fp": "\\frac{x - 1}{x}",
"mono": "Crescente em \\([1,+\\infty[\\); decrescente em \\(]0,1]\\). Mínimo relativo em \\(x=1\\), \\(f(1)=1\\).",
"monoErr": "Crescente em \\(]0,1]\\); decrescente em \\([1,+\\infty[\\). Máximo relativo em \\(x=1\\), \\(f(1)=1\\).",
"fpp": "\\frac{1}{x^{2}}",
"conc": "Concavidade voltada para cima em \\(]0,+\\infty[\\). Não tem pontos de inflexão.",
"concErr": "Voltada para baixo em \\(]0,+\\infty[\\). Não tem pontos de inflexão.",
"cd": "[1,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x - ln(x)",
"av_x": [
0.0
],
"anv_mb": [],
"pts": [
[
1.0,
1.0
]
],
"Dops": [
"]0,+\\infty[",
"\\R",
"[0,+\\infty[",
"[-2,2]"
],
"fpOps": [
"\\frac{x - 1}{x}",
"- \\frac{x - 1}{x}",
"\\frac{x^{2} - x + 1}{x^{2}}",
"\\frac{1}{x^{2}}"
],
"fppOps": [
"\\frac{1}{x^{2}}",
"- \\frac{1}{x^{2}}",
"\\frac{x - 1}{x}",
"- \\frac{2}{x^{3}}"
],
"cdOps": [
"[1,+\\infty[",
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Assíntota vertical \\(x=0\\)",
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-0.5,
4.0,
-1.1761675374960492,
3.789873176376158
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x>0\\) \\(\\Leftrightarrow x\\in ]0,+\\infty[\\)"
}
],
"zL": [
"\\(\\ln{\\left(x \\right)}^{2}=0\\Leftrightarrow x=1\\)"
],
"fpL": [
{
"k": "Derivar termo a termo (e regra da cadeia)",
"html": "\\(f'(x)=\\dfrac{2\\ln{\\left(x \\right)}}{x}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow \\ln{\\left(x \\right)}=0\\)",
"\\(\\ln{\\left(x \\right)}=0\\Leftrightarrow x=1\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\ln{\\left(x \\right)}\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(x\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">↘</span></td><td>\\(0\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{\\frac{2}{x}\\cdot x-2 \\ln{\\left(x \\right)}\\cdot 1}{x^{2}}=\\dfrac{2\\left(1 - \\ln{\\left(x \\right)}\\right)}{x^{2}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 1 - \\ln{\\left(x \\right)}=0\\)",
"\\(1 - \\ln{\\left(x \\right)}=0\\Leftrightarrow x=e\\)"
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(e\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(1 - \\ln{\\left(x \\right)}\\right)\\)</th><td>n.d.</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(x^{2}\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td>n.d.</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">∪</span></td><td>\\(1\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]0,1]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to0^+}f(x)=+\\infty\\), \\(f(1)=0\\), logo \\(f\\) toma os valores de \\([0,+\\infty[\\).",
"Em \\([1,+\\infty[\\), \\(f\\) é crescente: \\(f(1)=0\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([0,+\\infty[\\)."
],
"fpT": "\\dfrac{2\\ln{\\left(x \\right)}}{x}",
"fppT": "\\dfrac{2\\left(1 - \\ln{\\left(x \\right)}\\right)}{x^{2}}"
},
"f": "\\ln{\\left(x \\right)}^{2}",
"D": "]0,+\\infty[",
"zeros": "\\(x=1\\)",
"av": "Assíntota vertical \\(x=0\\)",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to 0^+}f(x)=\\infty\\)"
],
"anv": "Não tem assíntotas não verticais",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=0\\)"
],
"rc": "Em \\(+\\infty\\): \\(m=\\lim\\limits_{x\\to+\\infty}\\dfrac{(\\ln x)^2}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2\\ln x}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{2}{x}=0\\), mas \\(b=+\\infty\\).",
"fp": "\\frac{2 \\ln{\\left(x \\right)}}{x}",
"mono": "Crescente em \\([1,+\\infty[\\); decrescente em \\(]0,1]\\). Mínimo relativo em \\(x=1\\), \\(f(1)=0\\).",
"monoErr": "Crescente em \\(]0,1]\\); decrescente em \\([1,+\\infty[\\). Máximo relativo em \\(x=1\\), \\(f(1)=0\\).",
"fpp": "- \\frac{2 \\left(\\ln{\\left(x \\right)} - 1\\right)}{x^{2}}",
"conc": "Concavidade voltada para cima em \\(]0,e]\\); voltada para baixo em \\([e,+\\infty[\\). Ponto de inflexão: \\(x=e\\).",
"concErr": "Concavidade voltada para cima em \\([e,+\\infty[\\); voltada para baixo em \\(]0,e]\\). Ponto de inflexão: \\(x=e\\).",
"cd": "[0,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "ln(x)**2",
"av_x": [
0.0
],
"anv_mb": [],
"pts": [
[
1.0,
0.0
],
[
2.718281828459045,
1.0
]
],
"Dops": [
"]0,+\\infty[",
"\\R\\setminus\\{-1\\}",
"]-2,2[",
"\\R\\setminus\\{0\\}"
],
"fpOps": [
"\\frac{2 \\ln{\\left(x \\right)}}{x}",
"- \\frac{2 \\ln{\\left(x \\right)}}{x}",
"\\frac{2 \\left(x \\ln{\\left(x \\right)} - \\ln{\\left(x \\right)} + 1\\right)}{x^{2}}",
"- \\frac{2 \\left(\\ln{\\left(x \\right)} - 1\\right)}{x^{2}}"
],
"fppOps": [
"- \\frac{2 \\left(\\ln{\\left(x \\right)} - 1\\right)}{x^{2}}",
"\\frac{2 \\left(\\ln{\\left(x \\right)} - 1\\right)}{x^{2}}",
"\\frac{2 \\ln{\\left(x \\right)}}{x}",
"\\frac{2 \\left(2 \\ln{\\left(x \\right)} - 3\\right)}{x^{3}}"
],
"cdOps": [
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"\\(x=1\\)",
"Não tem zeros",
"\\(x=0\\)",
"\\(x=-1\\)"
],
"avOps": [
"Assíntota vertical \\(x=0\\)",
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-0.5,
5.718281828459045,
-1.3681707397219078,
4.408550161326147
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x^{2} + 1>0\\) (verdade para todo o \\(x\\))"
}
],
"zL": [
"\\(\\ln{\\left(x^{2} + 1 \\right)}=0\\Leftrightarrow x=0\\)"
],
"fpL": [
{
"k": "Derivar termo a termo (e regra da cadeia)",
"html": "\\(f'(x)=\\dfrac{2x}{x^{2} + 1}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow x=0\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x^{2} + 1\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td>\\(0\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{2\\cdot \\left(x^{2} + 1\\right)-2 x\\cdot 2 x}{\\left(x^{2} + 1\\right)^{2}}=\\dfrac{2\\left(x + 1\\right)\\left(1 - x\\right)}{\\left(x^{2} + 1\\right)^{2}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow \\left(1 - x\\right) \\left(x + 1\\right)=0\\)",
"Lei do anulamento do produto: \\(x + 1=0\\ \\vee\\ 1 - x=0\\)",
"\\(x + 1=0\\Leftrightarrow x=-1\\)",
"\\(1 - x=0\\Leftrightarrow x=1\\)"
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-1\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x + 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(1 - x\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(\\left(x^{2} + 1\\right)^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>\\(\\ln{\\left(2 \\right)}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td>\\(\\ln{\\left(2 \\right)}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=+\\infty\\), \\(f(0)=0\\), logo \\(f\\) toma os valores de \\([0,+\\infty[\\).",
"Em \\([0,+\\infty[\\), \\(f\\) é crescente: \\(f(0)=0\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([0,+\\infty[\\)."
],
"fpT": "\\dfrac{2x}{x^{2} + 1}",
"fppT": "\\dfrac{2\\left(x + 1\\right)\\left(1 - x\\right)}{\\left(x^{2} + 1\\right)^{2}}"
},
"f": "\\ln{\\left(x^{2} + 1 \\right)}",
"D": "\\R",
"zeros": "\\(x=0\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Não tem assíntotas não verticais",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=0\\)",
"\\(x\\to-\\infty\\): \\(\\lim\\frac{f(x)}{x}=0\\)"
],
"rc": "Em \\(\\pm\\infty\\): \\(m=\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{\\ln(x^2+1)}{x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{2x}{x^2+1}=0\\), mas \\(b=+\\infty\\): não há assíntotas.",
"fp": "\\frac{2 x}{x^{2} + 1}",
"mono": "Crescente em \\([0,+\\infty[\\); decrescente em \\(]-\\infty,0]\\). Mínimo relativo em \\(x=0\\), \\(f(0)=0\\).",
"monoErr": "Crescente em \\(]-\\infty,0]\\); decrescente em \\([0,+\\infty[\\). Máximo relativo em \\(x=0\\), \\(f(0)=0\\).",
"fpp": "- \\frac{2 \\left(x - 1\\right) \\left(x + 1\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"conc": "Concavidade voltada para cima em \\([-1,1]\\); voltada para baixo em \\(]-\\infty,-1]\\) e em \\([1,+\\infty[\\). Pontos de inflexão: \\(x=-1\\), \\(x=1\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,-1]\\) e em \\([1,+\\infty[\\); voltada para baixo em \\([-1,1]\\). Pontos de inflexão: \\(x=-1\\), \\(x=1\\).",
"cd": "[0,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "ln(x**2 + 1)",
"av_x": [],
"anv_mb": [],
"pts": [
[
0.0,
0.0
],
[
-1.0,
0.6931471805599453
],
[
1.0,
0.6931471805599453
]
],
"Dops": [
"\\R",
"[-2,2]",
"\\R\\setminus\\{0\\}",
"]-\\infty,0[\\cup]0,+\\infty["
],
"fpOps": [
"\\frac{2 x}{x^{2} + 1}",
"- \\frac{2 x}{x^{2} + 1}",
"\\frac{2 \\left(x^{3} - x^{2} + x + 1\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"- \\frac{2 \\left(x - 1\\right) \\left(x + 1\\right)}{\\left(x^{2} + 1\\right)^{2}}"
],
"fppOps": [
"- \\frac{2 \\left(x - 1\\right) \\left(x + 1\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"\\frac{2 \\left(x - 1\\right) \\left(x + 1\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"\\frac{2 x}{x^{2} + 1}",
"\\frac{4 x \\left(x^{2} - 3\\right)}{\\left(x^{2} + 1\\right)^{3}}"
],
"cdOps": [
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"\\(x=0\\)",
"Não tem zeros",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-4.0,
4.0,
-1.2749460048252974,
4.108159348881514
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(\\ln{\\left(x \\right)}\\neq0\\) \\(\\Leftrightarrow x\\neq1\\)"
},
"\\(x>0\\) \\(\\Leftrightarrow x\\in ]0,+\\infty[\\)"
],
"zL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f(x)=0\\Leftrightarrow x=0\\)",
"\\(x=0\\), mas \\(0\\notin D_f\\)."
],
"fpL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f'(x)=\\dfrac{1\\cdot \\ln{\\left(x \\right)}-x\\cdot \\frac{1}{x}}{\\ln{\\left(x \\right)}^{2}}=\\dfrac{\\ln{\\left(x \\right)} - 1}{\\ln{\\left(x \\right)}^{2}}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow \\ln{\\left(x \\right)} - 1=0\\)",
"\\(\\ln{\\left(x \\right)} - 1=0\\Leftrightarrow x=e\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(e\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(\\ln{\\left(x \\right)} - 1\\right)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\ln{\\left(x \\right)}^{2}\\)</th><td>n.d.</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">↘</span></td><td>n.d.</td><td><span class=\"seta\">↘</span></td><td>\\(e\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{\\frac{1}{x}\\cdot \\ln{\\left(x \\right)}^{2}-\\left(\\ln{\\left(x \\right)} - 1\\right)\\cdot \\frac{2 \\ln{\\left(x \\right)}}{x}}{\\ln{\\left(x \\right)}^{4}}=\\dfrac{2-\\ln x}{x\\ln^{3}x}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 2 - \\ln{\\left(x \\right)}=0\\)",
"\\(2 - \\ln{\\left(x \\right)}=0\\Leftrightarrow x=e^{2}\\)"
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(0\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(e^{2}\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(2-\\ln x\\)</th><td>n.d.</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(x\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\ln^{3}x\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>n.d.</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td>n.d.</td><td><span class=\"seta\">∩</span></td><td>n.d.</td><td><span class=\"seta\">∪</span></td><td>\\(\\frac{e^{2}}{2}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]0,1[\\), \\(f\\) é decrescente: \\(\\lim_{x\\to0^+}f(x)=0\\), \\(\\lim_{x\\to1^-}f(x)=-\\infty\\), logo \\(f\\) toma os valores de \\(]-\\infty,0[\\).",
"Em \\(]1,e]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to1^+}f(x)=+\\infty\\), \\(f(e)=e\\), logo \\(f\\) toma os valores de \\([e,+\\infty[\\).",
"Em \\([e,+\\infty[\\), \\(f\\) é crescente: \\(f(e)=e\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([e,+\\infty[\\)."
],
"fpT": "\\dfrac{\\ln{\\left(x \\right)} - 1}{\\ln{\\left(x \\right)}^{2}}",
"fppT": "\\dfrac{2-\\ln x}{x\\ln^{3}x}"
},
"f": "\\frac{x}{\\ln{\\left(x \\right)}}",
"D": "]0,1[\\cup]1,+\\infty[",
"zeros": "Não tem zeros",
"av": "Assíntota vertical \\(x=1\\)",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to 0^+}f(x)=0\\)",
"\\(\\displaystyle\\lim_{x\\to 1^-}f(x)=-\\infty\\)",
"\\(\\displaystyle\\lim_{x\\to 1^+}f(x)=\\infty\\)"
],
"anv": "Não tem assíntotas não verticais",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=0\\)"
],
"rc": "Em \\(+\\infty\\): \\(\\dfrac{x}{\\ln x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{1}{1/x}=+\\infty\\); em \\(0^+\\) o limite é \\(0\\).",
"fp": "\\frac{\\ln{\\left(x \\right)} - 1}{\\ln{\\left(x \\right)}^{2}}",
"mono": "Crescente em \\([e,+\\infty[\\); decrescente em \\(]0,1[\\) e em \\(]1,e]\\). Mínimo relativo em \\(x=e\\), \\(f(e)=e\\).",
"monoErr": "Crescente em \\(]0,1[\\) e em \\(]1,e]\\); decrescente em \\([e,+\\infty[\\). Máximo relativo em \\(x=e\\), \\(f(e)=e\\).",
"fpp": "- \\frac{\\ln{\\left(x \\right)} - 2}{x \\ln{\\left(x \\right)}^{3}}",
"conc": "Concavidade voltada para cima em \\(]1,e^{2}]\\); voltada para baixo em \\(]0,1[\\) e em \\([e^{2},+\\infty[\\). Ponto de inflexão: \\(x=e^{2}\\).",
"concErr": "Concavidade voltada para cima em \\(]0,1[\\) e em \\([e^{2},+\\infty[\\); voltada para baixo em \\(]1,e^{2}]\\). Ponto de inflexão: \\(x=e^{2}\\).",
"cd": "]-\\infty,0[\\cup[e,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x/ln(x)",
"av_x": [
1.0
],
"anv_mb": [],
"pts": [
[
2.718281828459045,
2.718281828459045
],
[
7.38905609893065,
3.694528049465325
]
],
"Dops": [
"]0,1[\\cup]1,+\\infty[",
"]-\\infty,0[\\cup]0,+\\infty[",
"[0,+\\infty[",
"]0,+\\infty["
],
"fpOps": [
"\\frac{\\ln{\\left(x \\right)} - 1}{\\ln{\\left(x \\right)}^{2}}",
"- \\frac{\\ln{\\left(x \\right)} - 1}{\\ln{\\left(x \\right)}^{2}}",
"\\frac{x \\ln{\\left(x \\right)}^{2} - x \\ln{\\left(x \\right)} - \\ln{\\left(x \\right)} + 2}{x \\ln{\\left(x \\right)}^{3}}",
"- \\frac{\\ln{\\left(x \\right)} - 2}{x \\ln{\\left(x \\right)}^{3}}"
],
"fppOps": [
"- \\frac{\\ln{\\left(x \\right)} - 2}{x \\ln{\\left(x \\right)}^{3}}",
"\\frac{\\ln{\\left(x \\right)} - 2}{x \\ln{\\left(x \\right)}^{3}}",
"\\frac{\\ln{\\left(x \\right)} - 1}{\\ln{\\left(x \\right)}^{2}}",
"\\frac{\\ln{\\left(x \\right)}^{2} - 6}{x^{2} \\ln{\\left(x \\right)}^{4}}"
],
"cdOps": [
"]-\\infty,0[\\cup[e,+\\infty[",
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Assíntota vertical \\(x=1\\)",
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-0.5,
10.38905609893065,
-1.9972527372883502,
6.435592153484683
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"\\(f(0)=0-\\arctan 0=0\\), logo \\(x=0\\) é um zero.",
"Como \\(f\\) é estritamente crescente (ver o passo 5), não há outros zeros."
],
"fpL": [
{
"k": "Derivar termo a termo (e regra da cadeia)",
"html": "\\(f'(x)=1 - \\frac{1}{x^{2} + 1}=\\dfrac{x^{2}}{x^{2} + 1}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow x^{2}=0\\)",
"\\(x^{2}=0\\Leftrightarrow x=0\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x^{2} + 1\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(0\\)</td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{2 x\\cdot \\left(x^{2} + 1\\right)-x^{2}\\cdot 2 x}{\\left(x^{2} + 1\\right)^{2}}=\\dfrac{2x}{\\left(x^{2} + 1\\right)^{2}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow x=0\\)"
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x^{2} + 1\\right)^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>\\(0\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=-\\infty\\), \\(f(0)=0\\), logo \\(f\\) toma os valores de \\(]-\\infty,0]\\).",
"Em \\([0,+\\infty[\\), \\(f\\) é crescente: \\(f(0)=0\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([0,+\\infty[\\)."
],
"fpT": "\\dfrac{x^{2}}{x^{2} + 1}",
"fppT": "\\dfrac{2x}{\\left(x^{2} + 1\\right)^{2}}"
},
"f": "x - \\arctan{\\left(x \\right)}",
"D": "\\R",
"zeros": "Não tem zeros",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota oblíqua \\(y=x - \\frac{\\pi}{2}\\) quando \\(x\\to+\\infty\\); Assíntota oblíqua \\(y=x + \\frac{\\pi}{2}\\) quando \\(x\\to-\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=1\\), \\(b=\\lim(f(x)-mx)=- \\frac{\\pi}{2}\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=1\\), \\(b=\\lim(f(x)-mx)=\\frac{\\pi}{2}\\)"
],
"rc": "Como \\(\\arctan x\\to\\pm\\frac\\pi2\\) quando \\(x\\to\\pm\\infty\\), obtém-se \\(b=\\lim(f(x)-x)=\\lim(-\\arctan x)=\\mp\\frac\\pi2\\).",
"fp": "\\frac{x^{2}}{x^{2} + 1}",
"mono": "Crescente em \\(]-\\infty,0]\\) e em \\([0,+\\infty[\\). Não tem extremos.",
"monoErr": "Decrescente em \\(]-\\infty,0]\\) e em \\([0,+\\infty[\\). Não tem extremos.",
"fpp": "\\frac{2 x}{\\left(x^{2} + 1\\right)^{2}}",
"conc": "Concavidade voltada para cima em \\([0,+\\infty[\\); voltada para baixo em \\(]-\\infty,0]\\). Ponto de inflexão: \\(x=0\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,0]\\); voltada para baixo em \\([0,+\\infty[\\). Ponto de inflexão: \\(x=0\\).",
"cd": "\\R",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x - arctan(x)",
"av_x": [],
"anv_mb": [
[
1.0,
-1.5707963267948966
],
[
1.0,
1.5707963267948966
]
],
"pts": [
[
0.0,
0.0
],
[
0.0,
0.0
]
],
"Dops": [
"\\R",
"]-\\infty,0[\\cup]0,+\\infty[",
"\\R\\setminus\\{-1\\}",
"\\R\\setminus\\{-2,2\\}"
],
"fpOps": [
"\\frac{x^{2}}{x^{2} + 1}",
"- \\frac{x^{2}}{x^{2} + 1}",
"\\frac{x \\left(x + 1\\right) \\left(x^{2} - x + 2\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"\\frac{2 x}{\\left(x^{2} + 1\\right)^{2}}"
],
"fppOps": [
"\\frac{2 x}{\\left(x^{2} + 1\\right)^{2}}",
"- \\frac{2 x}{\\left(x^{2} + 1\\right)^{2}}",
"\\frac{x^{2}}{x^{2} + 1}",
"- \\frac{2 \\left(3 x^{2} - 1\\right)}{\\left(x^{2} + 1\\right)^{3}}"
],
"cdOps": [
"\\R",
"[0,+\\infty[",
"]0,+\\infty["
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota oblíqua \\(y=x - \\frac{\\pi}{2}\\) quando \\(x\\to+\\infty\\); Assíntota oblíqua \\(y=x + \\frac{\\pi}{2}\\) quando \\(x\\to-\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3.0,
3.0,
-3.326813032443317,
3.326813032443317
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ \\arctan{\\left(x \\right)}=0\\)",
"\\(\\arctan{\\left(x \\right)}=0\\Leftrightarrow x=0\\)"
],
"fpL": [
"\\(f'(x)=1\\cdot\\arctan x+x\\cdot\\dfrac{1}{1+x^{2}}=\\arctan x+\\dfrac{x}{1+x^{2}}\\)"
],
"critL": [
"As duas parcelas de \\(f'(x)\\) têm o sinal de \\(x\\): são negativas para \\(x<0\\) e positivas para \\(x>0\\).",
"Logo \\(f'(x)=0\\Leftrightarrow x=0\\)."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td>\\(0\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
"\\(f''(x)=\\dfrac{1}{1+x^{2}}+\\dfrac{1\\cdot(1+x^{2})-x\\cdot2x}{(1+x^{2})^{2}}=\\dfrac{(1+x^{2})+(1-x^{2})}{(1+x^{2})^{2}}=\\dfrac{2}{(1+x^{2})^{2}}\\)"
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 2=0\\)",
"\\(f''(x)=0\\) é impossível."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x^{2} + 1\\right)^{2}\\)</th><td></td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=+\\infty\\), \\(f(0)=0\\), logo \\(f\\) toma os valores de \\([0,+\\infty[\\).",
"Em \\([0,+\\infty[\\), \\(f\\) é crescente: \\(f(0)=0\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([0,+\\infty[\\)."
],
"fpT": "\\arctan x+\\dfrac{x}{1+x^{2}}",
"fppT": "\\dfrac{2}{\\left(x^{2} + 1\\right)^{2}}"
},
"f": "x \\arctan{\\left(x \\right)}",
"D": "\\R",
"zeros": "\\(x=0\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota oblíqua \\(y=\\frac{\\pi x}{2} - 1\\) quando \\(x\\to+\\infty\\); Assíntota oblíqua \\(y=- \\frac{\\pi x}{2} - 1\\) quando \\(x\\to-\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=\\frac{\\pi}{2}\\), \\(b=\\lim(f(x)-mx)=-1\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=- \\frac{\\pi}{2}\\), \\(b=\\lim(f(x)-mx)=-1\\)"
],
"rc": "Em \\(+\\infty\\): \\(m=\\frac\\pi2\\) e \\(b=\\lim\\limits_{x\\to+\\infty}x\\big(\\arctan x-\\frac\\pi2\\big)=\\lim\\limits_{x\\to+\\infty}\\dfrac{\\arctan x-\\frac\\pi2}{1/x}\\overset{\\text{RC}}{=}\\lim\\limits_{x\\to+\\infty}\\dfrac{\\frac{1}{1+x^2}}{-\\frac{1}{x^2}}=-1\\).",
"fp": "\\frac{x^{2} \\arctan{\\left(x \\right)} + x + \\arctan{\\left(x \\right)}}{x^{2} + 1}",
"mono": "Crescente em \\([0,+\\infty[\\); decrescente em \\(]-\\infty,0]\\). Mínimo relativo em \\(x=0\\), \\(f(0)=0\\).",
"monoErr": "Crescente em \\(]-\\infty,0]\\); decrescente em \\([0,+\\infty[\\). Máximo relativo em \\(x=0\\), \\(f(0)=0\\).",
"fpp": "\\frac{2}{\\left(x^{2} + 1\\right)^{2}}",
"conc": "Concavidade voltada para cima em \\(\\R\\). Não tem pontos de inflexão.",
"concErr": "Voltada para baixo em \\(\\R\\). Não tem pontos de inflexão.",
"cd": "[0,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x*arctan(x)",
"av_x": [],
"anv_mb": [
[
1.5707963267948966,
-1.0
],
[
-1.5707963267948966,
-1.0
]
],
"pts": [
[
0.0,
0.0
]
],
"Dops": [
"\\R",
"]0,+\\infty[",
"\\R\\setminus\\{0\\}",
"\\R\\setminus\\{1\\}"
],
"fpOps": [
"\\frac{x^{2} \\arctan{\\left(x \\right)} + x + \\arctan{\\left(x \\right)}}{x^{2} + 1}",
"- \\frac{x^{2} \\arctan{\\left(x \\right)} + x + \\arctan{\\left(x \\right)}}{x^{2} + 1}",
"\\frac{x^{4} \\arctan{\\left(x \\right)} + x^{3} + 2 x^{2} \\arctan{\\left(x \\right)} + x + \\arctan{\\left(x \\right)} + 2}{\\left(x^{2} + 1\\right)^{2}}",
"\\frac{2}{\\left(x^{2} + 1\\right)^{2}}"
],
"fppOps": [
"\\frac{2}{\\left(x^{2} + 1\\right)^{2}}",
"- \\frac{2}{\\left(x^{2} + 1\\right)^{2}}",
"\\frac{x^{2} \\arctan{\\left(x \\right)} + x + \\arctan{\\left(x \\right)}}{x^{2} + 1}",
"- \\frac{8 x}{\\left(x^{2} + 1\\right)^{3}}"
],
"cdOps": [
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"\\(x=0\\)",
"Não tem zeros",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota oblíqua \\(y=\\frac{\\pi x}{2} - 1\\) quando \\(x\\to+\\infty\\); Assíntota oblíqua \\(y=- \\frac{\\pi x}{2} - 1\\) quando \\(x\\to-\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3.0,
3.0,
-3.1362117927376434,
5.883349109932407
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x\\neq0\\) \\(\\Leftrightarrow x\\neq0\\)"
}
],
"zL": [
"\\(\\arctan\\left(\\frac1x\\right)=0\\Leftrightarrow\\frac1x=0\\), que é impossível: \\(f\\) não tem zeros."
],
"fpL": [
"\\(f'(x)=\\dfrac{\\left(\\frac1x\\right)'}{1+\\left(\\frac1x\\right)^{2}}=\\dfrac{-\\frac{1}{x^{2}}}{1+\\frac{1}{x^{2}}}=-\\dfrac{1}{x^{2}+1}\\)"
],
"critL": [
"\\(f'(x)<0\\) para todo o \\(x\\in D_f\\): \\(f'(x)=0\\) é impossível."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(-1\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(x^{2}+1\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>n.d.</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td>n.d.</td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
"\\(f''(x)=\\left(-(x^{2}+1)^{-1}\\right)'=(x^{2}+1)^{-2}\\cdot 2x=\\dfrac{2x}{\\left(x^{2}+1\\right)^{2}}\\)"
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow x=0\\)",
"\\(x=0\\), mas \\(0\\notin D_f\\)."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x^{2} + 1\\right)^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>n.d.</td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0[\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=0\\), \\(\\lim_{x\\to0^-}f(x)=- \\frac{\\pi}{2}\\), logo \\(f\\) toma os valores de \\(]- \\frac{\\pi}{2},0[\\).",
"Em \\(]0,+\\infty[\\), \\(f\\) é decrescente: \\(\\lim_{x\\to0^+}f(x)=\\frac{\\pi}{2}\\), \\(\\lim_{x\\to+\\infty}f(x)=0\\), logo \\(f\\) toma os valores de \\(]0,\\frac{\\pi}{2}[\\)."
],
"fpT": "-\\dfrac{1}{x^{2}+1}",
"fppT": "\\dfrac{2x}{\\left(x^{2} + 1\\right)^{2}}"
},
"f": "\\arctan{\\left(\\frac{1}{x} \\right)}",
"D": "\\R\\setminus\\{0\\}",
"zeros": "Não tem zeros",
"av": "Não tem assíntotas verticais",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to 0^-}f(x)=- \\frac{\\pi}{2}\\)",
"\\(\\displaystyle\\lim_{x\\to 0^+}f(x)=\\frac{\\pi}{2}\\)"
],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Em \\(0^\\pm\\): \\(\\frac1x\\to\\pm\\infty\\), logo \\(f\\to\\pm\\frac\\pi2\\) (valores finitos: não há assíntota vertical).",
"fp": "- \\frac{1}{x^{2} + 1}",
"mono": "Decrescente em \\(]-\\infty,0[\\) e em \\(]0,+\\infty[\\). Não tem extremos.",
"monoErr": "Crescente em \\(]-\\infty,0[\\) e em \\(]0,+\\infty[\\). Não tem extremos.",
"fpp": "\\frac{2 x}{\\left(x^{2} + 1\\right)^{2}}",
"conc": "Concavidade voltada para cima em \\(]0,+\\infty[\\); voltada para baixo em \\(]-\\infty,0[\\). Não tem pontos de inflexão.",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,0[\\); voltada para baixo em \\(]0,+\\infty[\\). Não tem pontos de inflexão.",
"cd": "]- \\frac{\\pi}{2},0[\\cup]0,\\frac{\\pi}{2}[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "arctan(1/x)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
],
[
0.0,
0.0
]
],
"pts": [],
"Dops": [
"\\R\\setminus\\{0\\}",
"\\R\\setminus\\{-2,2\\}",
"[0,+\\infty[",
"]-2,2["
],
"fpOps": [
"- \\frac{1}{x^{2} + 1}",
"\\frac{1}{x^{2} + 1}",
"- \\frac{\\left(x - 1\\right)^{2}}{\\left(x^{2} + 1\\right)^{2}}",
"\\frac{2 x}{\\left(x^{2} + 1\\right)^{2}}"
],
"fppOps": [
"\\frac{2 x}{\\left(x^{2} + 1\\right)^{2}}",
"- \\frac{2 x}{\\left(x^{2} + 1\\right)^{2}}",
"- \\frac{1}{x^{2} + 1}",
"- \\frac{2 \\left(3 x^{2} - 1\\right)}{\\left(x^{2} + 1\\right)^{3}}"
],
"cdOps": [
"]- \\frac{\\pi}{2},0[\\cup]0,\\frac{\\pi}{2}[",
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-3,
3,
-1.3217505543966421,
1.3217505543966421
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ x^{2} - 3=0\\)",
"\\(x^{2} - 3=0\\Leftrightarrow x=- \\sqrt{3} \\vee x=\\sqrt{3}\\)"
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=1\\cdot \\left(x^{2} - 3\\right)+x\\cdot 2 x=3\\left(x + 1\\right)\\left(x - 1\\right)\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(x + 1=0\\ \\vee\\ x - 1=0\\)",
"\\(x + 1=0\\Leftrightarrow x=-1\\)",
"\\(x - 1=0\\Leftrightarrow x=1\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-1\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x + 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x - 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(2\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td>\\(-2\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=3\\left(1\\cdot \\left(x - 1\\right)+\\left(x + 1\\right)\\cdot 1\\right)=6x\\)"
}
],
"inflL": [],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>\\(0\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,-1]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=-\\infty\\), \\(f(-1)=2\\), logo \\(f\\) toma os valores de \\(]-\\infty,2]\\).",
"Em \\([-1,1]\\), \\(f\\) é decrescente: \\(f(-1)=2\\), \\(f(1)=-2\\), logo \\(f\\) toma os valores de \\([-2,2]\\).",
"Em \\([1,+\\infty[\\), \\(f\\) é crescente: \\(f(1)=-2\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([-2,+\\infty[\\)."
],
"fpT": "3\\left(x + 1\\right)\\left(x - 1\\right)",
"fppT": "6x"
},
"f": "x^{3} - 3 x",
"D": "\\R",
"zeros": "\\(x=- \\sqrt{3},\\ x=0,\\ x=\\sqrt{3}\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Não tem assíntotas não verticais",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota",
"\\(x\\to-\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota"
],
"rc": "Um polinómio de grau \\(\\ge2\\) não tem assíntotas: \\(\\lim\\limits_{x\\to\\pm\\infty}\\frac{f(x)}{x}=+\\infty\\).",
"fp": "3 \\left(x - 1\\right) \\left(x + 1\\right)",
"mono": "Crescente em \\(]-\\infty,-1]\\) e em \\([1,+\\infty[\\); decrescente em \\([-1,1]\\). Máximo relativo em \\(x=-1\\), \\(f(-1)=2\\); mínimo relativo em \\(x=1\\), \\(f(1)=-2\\).",
"monoErr": "Crescente em \\([-1,1]\\); decrescente em \\(]-\\infty,-1]\\) e em \\([1,+\\infty[\\). Mínimo relativo em \\(x=-1\\), \\(f(-1)=2\\); máximo relativo em \\(x=1\\), \\(f(1)=-2\\).",
"fpp": "6 x",
"conc": "Concavidade voltada para cima em \\([0,+\\infty[\\); voltada para baixo em \\(]-\\infty,0]\\). Ponto de inflexão: \\(x=0\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,0]\\); voltada para baixo em \\([0,+\\infty[\\). Ponto de inflexão: \\(x=0\\).",
"cd": "\\R",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x**3 - 3*x",
"av_x": [],
"anv_mb": [],
"pts": [
[
-1.0,
2.0
],
[
1.0,
-2.0
],
[
0.0,
0.0
]
],
"Dops": [
"\\R",
"]-2,2[",
"]0,+\\infty[",
"]-\\infty,0[\\cup]0,+\\infty["
],
"fpOps": [
"3 \\left(x - 1\\right) \\left(x + 1\\right)",
"- 3 \\left(x - 1\\right) \\left(x + 1\\right)",
"3 \\left(x^{2} + 2 x - 1\\right)",
"6 x"
],
"fppOps": [
"6 x",
"- 6 x",
"3 \\left(x - 1\\right) \\left(x + 1\\right)",
"6"
],
"cdOps": [
"\\R",
"[0,+\\infty[",
"]0,+\\infty["
],
"zOps": [
"\\(x=- \\sqrt{3},\\ x=0,\\ x=\\sqrt{3}\\)",
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-4.732050807568877,
4.732050807568877,
-3.8,
3.8
]
},
{
"res": {
"domL": [
"Não há denominadores, logaritmos nem raízes de índice par: \\(f\\) está definida para todo o \\(x\\) real."
],
"zL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ x^{2} + 3 x - 9=0\\)",
"\\(x^{2} + 3 x - 9=0\\Leftrightarrow x=- \\frac{3 \\sqrt{5}}{2} - \\frac{3}{2} \\vee x=- \\frac{3}{2} + \\frac{3 \\sqrt{5}}{2}\\)"
],
"fpL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f'(x)=1\\cdot \\left(x^{2} + 3 x - 9\\right)+x\\cdot \\left(2 x + 3\\right)=3\\left(x - 1\\right)\\left(x + 3\\right)\\)"
}
],
"critL": [
"Lei do anulamento do produto: \\(x - 1=0\\ \\vee\\ x + 3=0\\)",
"\\(x - 1=0\\Leftrightarrow x=1\\)",
"\\(x + 3=0\\Leftrightarrow x=-3\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-3\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x - 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x + 3\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(27\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td>\\(-5\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do produto: \\((uv)'=u'v+uv'\\)",
"html": "\\(f''(x)=3\\left(1\\cdot \\left(x + 3\\right)+\\left(x - 1\\right)\\cdot 1\\right)=6\\left(x + 1\\right)\\)"
}
],
"inflL": [
"\\(x + 1=0\\Leftrightarrow x=-1\\)"
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x + 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>\\(11\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,-3]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=-\\infty\\), \\(f(-3)=27\\), logo \\(f\\) toma os valores de \\(]-\\infty,27]\\).",
"Em \\([-3,1]\\), \\(f\\) é decrescente: \\(f(-3)=27\\), \\(f(1)=-5\\), logo \\(f\\) toma os valores de \\([-5,27]\\).",
"Em \\([1,+\\infty[\\), \\(f\\) é crescente: \\(f(1)=-5\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([-5,+\\infty[\\)."
],
"fpT": "3\\left(x - 1\\right)\\left(x + 3\\right)",
"fppT": "6\\left(x + 1\\right)"
},
"f": "x^{3} + 3 x^{2} - 9 x",
"D": "\\R",
"zeros": "\\(x=- \\frac{3 \\sqrt{5}}{2} - \\frac{3}{2},\\ x=0,\\ x=- \\frac{3}{2} + \\frac{3 \\sqrt{5}}{2}\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Não tem assíntotas não verticais",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota",
"\\(x\\to-\\infty\\): \\(\\lim\\frac{f(x)}{x}=\\infty\\): não há assíntota"
],
"rc": "Exame 2024/25. Um polinómio de grau \\(\\ge2\\) não tem assíntotas.",
"fp": "3 \\left(x - 1\\right) \\left(x + 3\\right)",
"mono": "Crescente em \\(]-\\infty,-3]\\) e em \\([1,+\\infty[\\); decrescente em \\([-3,1]\\). Máximo relativo em \\(x=-3\\), \\(f(-3)=27\\); mínimo relativo em \\(x=1\\), \\(f(1)=-5\\).",
"monoErr": "Crescente em \\([-3,1]\\); decrescente em \\(]-\\infty,-3]\\) e em \\([1,+\\infty[\\). Mínimo relativo em \\(x=-3\\), \\(f(-3)=27\\); máximo relativo em \\(x=1\\), \\(f(1)=-5\\).",
"fpp": "6 \\left(x + 1\\right)",
"conc": "Concavidade voltada para cima em \\([-1,+\\infty[\\); voltada para baixo em \\(]-\\infty,-1]\\). Ponto de inflexão: \\(x=-1\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,-1]\\); voltada para baixo em \\([-1,+\\infty[\\). Ponto de inflexão: \\(x=-1\\).",
"cd": "\\R",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x**3 + 3*x**2 - 9*x",
"av_x": [],
"anv_mb": [],
"pts": [
[
-3.0,
27.0
],
[
1.0,
-5.0
],
[
-1.0,
11.0
]
],
"Dops": [
"\\R",
"]-\\infty,0[\\cup]0,+\\infty[",
"[0,+\\infty[",
"\\R\\setminus\\{-1\\}"
],
"fpOps": [
"3 \\left(x - 1\\right) \\left(x + 3\\right)",
"- 3 \\left(x - 1\\right) \\left(x + 3\\right)",
"3 \\left(x^{2} + 4 x - 1\\right)",
"6 \\left(x + 1\\right)"
],
"fppOps": [
"6 \\left(x + 1\\right)",
"- 6 \\left(x + 1\\right)",
"3 \\left(x - 1\\right) \\left(x + 3\\right)",
"6"
],
"cdOps": [
"\\R",
"[0,+\\infty[",
"]0,+\\infty["
],
"zOps": [
"\\(x=- \\frac{3 \\sqrt{5}}{2} - \\frac{3}{2},\\ x=0,\\ x=- \\frac{3}{2} + \\frac{3 \\sqrt{5}}{2}\\)",
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-7.854101966249685,
4.854101966249685,
-19.4,
41.4
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x - 1\\neq0\\) \\(\\Leftrightarrow x\\neq1\\)"
}
],
"zL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f(x)=0\\Leftrightarrow x^{2}=0\\)",
"\\(x^{2}=0\\Leftrightarrow x=0\\)"
],
"fpL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f'(x)=\\dfrac{2 x\\cdot \\left(x - 1\\right)-x^{2}\\cdot 1}{\\left(x - 1\\right)^{2}}=\\dfrac{x\\left(x - 2\\right)}{\\left(x - 1\\right)^{2}}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow x \\left(x - 2\\right)=0\\)",
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ x - 2=0\\)",
"\\(x - 2=0\\Leftrightarrow x=2\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(2\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x - 2\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x - 1\\right)^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(0\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td>n.d.</td><td><span class=\"seta\">↘</span></td><td>\\(4\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{2 \\left(x - 1\\right)\\cdot \\left(x - 1\\right)^{2}-\\left(x^{2} - 2 x\\right)\\cdot 2 \\left(x - 1\\right)}{\\left(x - 1\\right)^{4}}=\\dfrac{2}{\\left(x - 1\\right)^{3}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 2=0\\)",
"\\(f''(x)=0\\) é impossível."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x - 1\\right)^{3}\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>n.d.</td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=-\\infty\\), \\(f(0)=0\\), logo \\(f\\) toma os valores de \\(]-\\infty,0]\\).",
"Em \\([0,1[\\), \\(f\\) é decrescente: \\(f(0)=0\\), \\(\\lim_{x\\to1^-}f(x)=-\\infty\\), logo \\(f\\) toma os valores de \\(]-\\infty,0]\\).",
"Em \\(]1,2]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to1^+}f(x)=+\\infty\\), \\(f(2)=4\\), logo \\(f\\) toma os valores de \\([4,+\\infty[\\).",
"Em \\([2,+\\infty[\\), \\(f\\) é crescente: \\(f(2)=4\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([4,+\\infty[\\)."
],
"fpT": "\\dfrac{x\\left(x - 2\\right)}{\\left(x - 1\\right)^{2}}",
"fppT": "\\dfrac{2}{\\left(x - 1\\right)^{3}}"
},
"f": "\\frac{x^{2}}{x - 1}",
"D": "\\R\\setminus\\{1\\}",
"zeros": "\\(x=0\\)",
"av": "Assíntota vertical \\(x=1\\)",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to 1^-}f(x)=-\\infty\\)",
"\\(\\displaystyle\\lim_{x\\to 1^+}f(x)=\\infty\\)"
],
"anv": "Assíntota oblíqua \\(y=x + 1\\) quando \\(x\\to\\pm\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=1\\), \\(b=\\lim(f(x)-mx)=1\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=1\\), \\(b=\\lim(f(x)-mx)=1\\)"
],
"rc": "Divide os polinómios ou calcula \\(m\\) e \\(b\\) pela definição.",
"fp": "\\frac{x \\left(x - 2\\right)}{\\left(x - 1\\right)^{2}}",
"mono": "Crescente em \\(]-\\infty,0]\\) e em \\([2,+\\infty[\\); decrescente em \\([0,1[\\) e em \\(]1,2]\\). Máximo relativo em \\(x=0\\), \\(f(0)=0\\); mínimo relativo em \\(x=2\\), \\(f(2)=4\\).",
"monoErr": "Crescente em \\([0,1[\\) e em \\(]1,2]\\); decrescente em \\(]-\\infty,0]\\) e em \\([2,+\\infty[\\). Mínimo relativo em \\(x=0\\), \\(f(0)=0\\); máximo relativo em \\(x=2\\), \\(f(2)=4\\).",
"fpp": "\\frac{2}{\\left(x - 1\\right)^{3}}",
"conc": "Concavidade voltada para cima em \\(]1,+\\infty[\\); voltada para baixo em \\(]-\\infty,1[\\). Não tem pontos de inflexão.",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,1[\\); voltada para baixo em \\(]1,+\\infty[\\). Não tem pontos de inflexão.",
"cd": "]-\\infty,0]\\cup[4,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x**2/(x - 1)",
"av_x": [
1.0
],
"anv_mb": [
[
1.0,
1.0
],
[
1.0,
1.0
]
],
"pts": [
[
0.0,
0.0
],
[
2.0,
4.0
]
],
"Dops": [
"\\R\\setminus\\{1\\}",
"]-\\infty,0[\\cup]0,+\\infty[",
"\\R\\setminus\\{0\\}",
"\\R\\setminus\\{-1\\}"
],
"fpOps": [
"\\frac{x \\left(x - 2\\right)}{\\left(x - 1\\right)^{2}}",
"- \\frac{x \\left(x - 2\\right)}{\\left(x - 1\\right)^{2}}",
"\\frac{x^{3} - 3 x^{2} + 2 x + 2}{\\left(x - 1\\right)^{3}}",
"\\frac{2}{\\left(x - 1\\right)^{3}}"
],
"fppOps": [
"\\frac{2}{\\left(x - 1\\right)^{3}}",
"- \\frac{2}{\\left(x - 1\\right)^{3}}",
"\\frac{x \\left(x - 2\\right)}{\\left(x - 1\\right)^{2}}",
"- \\frac{6}{\\left(x - 1\\right)^{4}}"
],
"cdOps": [
"]-\\infty,0]\\cup[4,+\\infty[",
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"\\(x=0\\)",
"Não tem zeros",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Assíntota vertical \\(x=1\\)",
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota oblíqua \\(y=x + 1\\) quando \\(x\\to\\pm\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3.0,
5.0,
-6.075,
10.075
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x + 1\\neq0\\) \\(\\Leftrightarrow x\\neq-1\\)"
}
],
"zL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f(x)=0\\Leftrightarrow x^{2} + 3=0\\)",
"\\(x^{2} + 3=0\\) é impossível."
],
"fpL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f'(x)=\\dfrac{2 x\\cdot \\left(x + 1\\right)-\\left(x^{2} + 3\\right)\\cdot 1}{\\left(x + 1\\right)^{2}}=\\dfrac{\\left(x - 1\\right)\\left(x + 3\\right)}{\\left(x + 1\\right)^{2}}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow \\left(x - 1\\right) \\left(x + 3\\right)=0\\)",
"Lei do anulamento do produto: \\(x - 1=0\\ \\vee\\ x + 3=0\\)",
"\\(x - 1=0\\Leftrightarrow x=1\\)",
"\\(x + 3=0\\Leftrightarrow x=-3\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-3\\)</td><td></td><td>\\(-1\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x - 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x + 3\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x + 1\\right)^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>\\(-6\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td>n.d.</td><td><span class=\"seta\">↘</span></td><td>\\(2\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{2 \\left(x + 1\\right)\\cdot \\left(x + 1\\right)^{2}-\\left(x^{2} + 2 x - 3\\right)\\cdot 2 \\left(x + 1\\right)}{\\left(x + 1\\right)^{4}}=\\dfrac{8}{\\left(x + 1\\right)^{3}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 8=0\\)",
"\\(f''(x)=0\\) é impossível."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x + 1\\right)^{3}\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>n.d.</td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,-3]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=-\\infty\\), \\(f(-3)=-6\\), logo \\(f\\) toma os valores de \\(]-\\infty,-6]\\).",
"Em \\([-3,-1[\\), \\(f\\) é decrescente: \\(f(-3)=-6\\), \\(\\lim_{x\\to-1^-}f(x)=-\\infty\\), logo \\(f\\) toma os valores de \\(]-\\infty,-6]\\).",
"Em \\(]-1,1]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-1^+}f(x)=+\\infty\\), \\(f(1)=2\\), logo \\(f\\) toma os valores de \\([2,+\\infty[\\).",
"Em \\([1,+\\infty[\\), \\(f\\) é crescente: \\(f(1)=2\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([2,+\\infty[\\)."
],
"fpT": "\\dfrac{\\left(x - 1\\right)\\left(x + 3\\right)}{\\left(x + 1\\right)^{2}}",
"fppT": "\\dfrac{8}{\\left(x + 1\\right)^{3}}"
},
"f": "\\frac{x^{2} + 3}{x + 1}",
"D": "\\R\\setminus\\{-1\\}",
"zeros": "Não tem zeros",
"av": "Assíntota vertical \\(x=-1\\)",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to -1^-}f(x)=-\\infty\\)",
"\\(\\displaystyle\\lim_{x\\to -1^+}f(x)=\\infty\\)"
],
"anv": "Assíntota oblíqua \\(y=x - 1\\) quando \\(x\\to\\pm\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=1\\), \\(b=\\lim(f(x)-mx)=-1\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=1\\), \\(b=\\lim(f(x)-mx)=-1\\)"
],
"rc": "Divide os polinómios ou calcula \\(m\\) e \\(b\\) pela definição.",
"fp": "\\frac{\\left(x - 1\\right) \\left(x + 3\\right)}{\\left(x + 1\\right)^{2}}",
"mono": "Crescente em \\(]-\\infty,-3]\\) e em \\([1,+\\infty[\\); decrescente em \\([-3,-1[\\) e em \\(]-1,1]\\). Máximo relativo em \\(x=-3\\), \\(f(-3)=-6\\); mínimo relativo em \\(x=1\\), \\(f(1)=2\\).",
"monoErr": "Crescente em \\([-3,-1[\\) e em \\(]-1,1]\\); decrescente em \\(]-\\infty,-3]\\) e em \\([1,+\\infty[\\). Mínimo relativo em \\(x=-3\\), \\(f(-3)=-6\\); máximo relativo em \\(x=1\\), \\(f(1)=2\\).",
"fpp": "\\frac{8}{\\left(x + 1\\right)^{3}}",
"conc": "Concavidade voltada para cima em \\(]-1,+\\infty[\\); voltada para baixo em \\(]-\\infty,-1[\\). Não tem pontos de inflexão.",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,-1[\\); voltada para baixo em \\(]-1,+\\infty[\\). Não tem pontos de inflexão.",
"cd": "]-\\infty,-6]\\cup[2,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "(x**2 + 3)/(x + 1)",
"av_x": [
-1.0
],
"anv_mb": [
[
1.0,
-1.0
],
[
1.0,
-1.0
]
],
"pts": [
[
-3.0,
-6.0
],
[
1.0,
2.0
]
],
"Dops": [
"\\R\\setminus\\{-1\\}",
"]-2,2[",
"]-\\infty,0[\\cup]0,+\\infty[",
"\\R\\setminus\\{0\\}"
],
"fpOps": [
"\\frac{\\left(x - 1\\right) \\left(x + 3\\right)}{\\left(x + 1\\right)^{2}}",
"- \\frac{\\left(x - 1\\right) \\left(x + 3\\right)}{\\left(x + 1\\right)^{2}}",
"\\frac{x^{3} + 3 x^{2} - x + 5}{\\left(x + 1\\right)^{3}}",
"\\frac{8}{\\left(x + 1\\right)^{3}}"
],
"fppOps": [
"\\frac{8}{\\left(x + 1\\right)^{3}}",
"- \\frac{8}{\\left(x + 1\\right)^{3}}",
"\\frac{\\left(x - 1\\right) \\left(x + 3\\right)}{\\left(x + 1\\right)^{2}}",
"- \\frac{24}{\\left(x + 1\\right)^{4}}"
],
"cdOps": [
"]-\\infty,-6]\\cup[2,+\\infty[",
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Assíntota vertical \\(x=-1\\)",
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)"
],
"anvOps": [
"Assíntota oblíqua \\(y=x - 1\\) quando \\(x\\to\\pm\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-6.0,
4.0,
-13.020000000000001,
9.020000000000001
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x^{2} + 1\\neq0\\) (verdade para todo o \\(x\\))"
}
],
"zL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f(x)=0\\Leftrightarrow x=0\\)"
],
"fpL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f'(x)=\\dfrac{1\\cdot \\left(x^{2} + 1\\right)-x\\cdot 2 x}{\\left(x^{2} + 1\\right)^{2}}=\\dfrac{\\left(x + 1\\right)\\left(1 - x\\right)}{\\left(x^{2} + 1\\right)^{2}}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow \\left(1 - x\\right) \\left(x + 1\\right)=0\\)",
"Lei do anulamento do produto: \\(x + 1=0\\ \\vee\\ 1 - x=0\\)",
"\\(x + 1=0\\Leftrightarrow x=-1\\)",
"\\(1 - x=0\\Leftrightarrow x=1\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-1\\)</td><td></td><td>\\(1\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x + 1\\right)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(1 - x\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(\\left(x^{2} + 1\\right)^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td>\\(- \\frac{1}{2}\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td>\\(\\frac{1}{2}\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{\\left(- 2 x\\right)\\cdot \\left(x^{2} + 1\\right)^{2}-\\left(1 - x^{2}\\right)\\cdot 4 x \\left(x^{2} + 1\\right)}{\\left(x^{2} + 1\\right)^{4}}=\\dfrac{2x\\left(x^{2} - 3\\right)}{\\left(x^{2} + 1\\right)^{3}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow x \\left(x^{2} - 3\\right)=0\\)",
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ x^{2} - 3=0\\)",
"\\(x^{2} - 3=0\\Leftrightarrow x=- \\sqrt{3} \\vee x=\\sqrt{3}\\)"
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(- \\sqrt{3}\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(\\sqrt{3}\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x^{2} - 3\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x^{2} + 1\\right)^{3}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∩</span></td><td>\\(- \\frac{\\sqrt{3}}{4}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td>\\(0\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td>\\(\\frac{\\sqrt{3}}{4}\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,-1]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=0\\), \\(f(-1)=- \\frac{1}{2}\\), logo \\(f\\) toma os valores de \\([- \\frac{1}{2},0[\\).",
"Em \\([-1,1]\\), \\(f\\) é crescente: \\(f(-1)=- \\frac{1}{2}\\), \\(f(1)=\\frac{1}{2}\\), logo \\(f\\) toma os valores de \\([- \\frac{1}{2},\\frac{1}{2}]\\).",
"Em \\([1,+\\infty[\\), \\(f\\) é decrescente: \\(f(1)=\\frac{1}{2}\\), \\(\\lim_{x\\to+\\infty}f(x)=0\\), logo \\(f\\) toma os valores de \\(]0,\\frac{1}{2}]\\)."
],
"fpT": "\\dfrac{\\left(x + 1\\right)\\left(1 - x\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"fppT": "\\dfrac{2x\\left(x^{2} - 3\\right)}{\\left(x^{2} + 1\\right)^{3}}"
},
"f": "\\frac{x}{x^{2} + 1}",
"D": "\\R",
"zeros": "\\(x=0\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Grau do numerador menor do que o do denominador: \\(y=0\\).",
"fp": "- \\frac{\\left(x - 1\\right) \\left(x + 1\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"mono": "Crescente em \\([-1,1]\\); decrescente em \\(]-\\infty,-1]\\) e em \\([1,+\\infty[\\). Mínimo relativo em \\(x=-1\\), \\(f(-1)=- \\frac{1}{2}\\); máximo relativo em \\(x=1\\), \\(f(1)=\\frac{1}{2}\\).",
"monoErr": "Crescente em \\(]-\\infty,-1]\\) e em \\([1,+\\infty[\\); decrescente em \\([-1,1]\\). Máximo relativo em \\(x=-1\\), \\(f(-1)=- \\frac{1}{2}\\); mínimo relativo em \\(x=1\\), \\(f(1)=\\frac{1}{2}\\).",
"fpp": "\\frac{2 x \\left(x^{2} - 3\\right)}{\\left(x^{2} + 1\\right)^{3}}",
"conc": "Concavidade voltada para cima em \\([- \\sqrt{3},0]\\) e em \\([\\sqrt{3},+\\infty[\\); voltada para baixo em \\(]-\\infty,- \\sqrt{3}]\\) e em \\([0,\\sqrt{3}]\\). Pontos de inflexão: \\(x=- \\sqrt{3}\\), \\(x=0\\), \\(x=\\sqrt{3}\\).",
"concErr": "Concavidade voltada para cima em \\(]-\\infty,- \\sqrt{3}]\\) e em \\([0,\\sqrt{3}]\\); voltada para baixo em \\([- \\sqrt{3},0]\\) e em \\([\\sqrt{3},+\\infty[\\). Pontos de inflexão: \\(x=- \\sqrt{3}\\), \\(x=0\\), \\(x=\\sqrt{3}\\).",
"cd": "[- \\frac{1}{2},\\frac{1}{2}]",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x/(x**2 + 1)",
"av_x": [],
"anv_mb": [
[
0.0,
0.0
],
[
0.0,
0.0
]
],
"pts": [
[
-1.0,
-0.5
],
[
1.0,
0.5
],
[
-1.7320508075688772,
-0.4330127018922193
],
[
0.0,
0.0
],
[
1.7320508075688772,
0.4330127018922193
]
],
"Dops": [
"\\R",
"\\R\\setminus\\{1\\}",
"\\R\\setminus\\{-2,2\\}",
"\\R\\setminus\\{-1\\}"
],
"fpOps": [
"- \\frac{\\left(x - 1\\right) \\left(x + 1\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"\\frac{\\left(x - 1\\right) \\left(x + 1\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"- \\frac{x^{4} - 2 x^{3} + 6 x - 1}{\\left(x^{2} + 1\\right)^{3}}",
"\\frac{2 x \\left(x^{2} - 3\\right)}{\\left(x^{2} + 1\\right)^{3}}"
],
"fppOps": [
"\\frac{2 x \\left(x^{2} - 3\\right)}{\\left(x^{2} + 1\\right)^{3}}",
"- \\frac{2 x \\left(x^{2} - 3\\right)}{\\left(x^{2} + 1\\right)^{3}}",
"- \\frac{\\left(x - 1\\right) \\left(x + 1\\right)}{\\left(x^{2} + 1\\right)^{2}}",
"- \\frac{6 \\left(x^{2} - 2 x - 1\\right) \\left(x^{2} + 2 x - 1\\right)}{\\left(x^{2} + 1\\right)^{4}}"
],
"cdOps": [
"[- \\frac{1}{2},\\frac{1}{2}]",
"[0,+\\infty[",
"\\R",
"]- \\frac{1}{2},\\frac{1}{2}["
],
"zOps": [
"\\(x=0\\)",
"Não tem zeros",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-4.732050807568877,
4.732050807568877,
-1.5,
1.5
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x^{2} - 4\\neq0\\) \\(\\Leftrightarrow x\\neq-2\\wedge x\\neq2\\)"
}
],
"zL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f(x)=0\\Leftrightarrow x^{2}=0\\)",
"\\(x^{2}=0\\Leftrightarrow x=0\\)"
],
"fpL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f'(x)=\\dfrac{2 x\\cdot \\left(x^{2} - 4\\right)-x^{2}\\cdot 2 x}{\\left(x^{2} - 4\\right)^{2}}=\\dfrac{-8x}{\\left(x^{2}-4\\right)^{2}}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow x=0\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-2\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(2\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(-8\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x^{2}-4\\right)^{2}\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(+\\)</td><td>n.d.</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>n.d.</td><td>\\(-\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↗</span></td><td>n.d.</td><td><span class=\"seta\">↗</span></td><td>\\(0\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td>n.d.</td><td><span class=\"seta\">↘</span></td><td></td></tr></table>",
"fppL": [
"\\(f''(x)=\\dfrac{-8\\left(x^{2}-4\\right)^{2}-(-8x)\\cdot2\\left(x^{2}-4\\right)\\cdot2x}{\\left(x^{2}-4\\right)^{4}}=\\dfrac{-8\\left(x^{2}-4\\right)+32x^{2}}{\\left(x^{2}-4\\right)^{3}}=\\dfrac{8\\left(3x^{2}+4\\right)}{\\left(x^{2}-4\\right)^{3}}\\)"
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 3 x^{2} + 4=0\\)",
"\\(3 x^{2} + 4=0\\) é impossível."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(-2\\)</td><td></td><td>\\(2\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(8\\left(3x^{2}+4\\right)\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\left(x^{2}-4\\right)^{3}\\)</th><td></td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(+\\)</td><td>n.d.</td><td>\\(-\\)</td><td>n.d.</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∪</span></td><td>n.d.</td><td><span class=\"seta\">∩</span></td><td>n.d.</td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,-2[\\), \\(f\\) é crescente: \\(\\lim_{x\\to-\\infty}f(x)=1\\), \\(\\lim_{x\\to-2^-}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\(]1,+\\infty[\\).",
"Em \\(]-2,0]\\), \\(f\\) é crescente: \\(\\lim_{x\\to-2^+}f(x)=-\\infty\\), \\(f(0)=0\\), logo \\(f\\) toma os valores de \\(]-\\infty,0]\\).",
"Em \\([0,2[\\), \\(f\\) é decrescente: \\(f(0)=0\\), \\(\\lim_{x\\to2^-}f(x)=-\\infty\\), logo \\(f\\) toma os valores de \\(]-\\infty,0]\\).",
"Em \\(]2,+\\infty[\\), \\(f\\) é decrescente: \\(\\lim_{x\\to2^+}f(x)=+\\infty\\), \\(\\lim_{x\\to+\\infty}f(x)=1\\), logo \\(f\\) toma os valores de \\(]1,+\\infty[\\)."
],
"fpT": "\\dfrac{-8x}{\\left(x^{2}-4\\right)^{2}}",
"fppT": "\\dfrac{8\\left(3x^{2}+4\\right)}{\\left(x^{2}-4\\right)^{3}}"
},
"f": "\\frac{x^{2}}{x^{2} - 4}",
"D": "\\R\\setminus\\{-2,2\\}",
"zeros": "\\(x=0\\)",
"av": "Assíntotas verticais \\(x=-2\\) e \\(x=2\\)",
"avTxt": [
"\\(\\displaystyle\\lim_{x\\to -2^-}f(x)=\\infty\\)",
"\\(\\displaystyle\\lim_{x\\to -2^+}f(x)=-\\infty\\)",
"\\(\\displaystyle\\lim_{x\\to 2^-}f(x)=-\\infty\\)",
"\\(\\displaystyle\\lim_{x\\to 2^+}f(x)=\\infty\\)"
],
"anv": "Assíntota horizontal \\(y=1\\) quando \\(x\\to\\pm\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=1\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=0\\), \\(b=\\lim(f(x)-mx)=1\\)"
],
"rc": "Dois pontos fora do domínio: estuda os limites laterais em \\(x=-2\\) e em \\(x=2\\).",
"fp": "- \\frac{8 x}{\\left(x - 2\\right)^{2} \\left(x + 2\\right)^{2}}",
"mono": "Crescente em \\(]-\\infty,-2[\\) e em \\(]-2,0]\\); decrescente em \\([0,2[\\) e em \\(]2,+\\infty[\\). Máximo relativo em \\(x=0\\), \\(f(0)=0\\).",
"monoErr": "Crescente em \\([0,2[\\) e em \\(]2,+\\infty[\\); decrescente em \\(]-\\infty,-2[\\) e em \\(]-2,0]\\). Mínimo relativo em \\(x=0\\), \\(f(0)=0\\).",
"fpp": "\\frac{8 \\left(3 x^{2} + 4\\right)}{\\left(x - 2\\right)^{3} \\left(x + 2\\right)^{3}}",
"conc": "Concavidade voltada para cima em \\(]-\\infty,-2[\\) e em \\(]2,+\\infty[\\); voltada para baixo em \\(]-2,2[\\). Não tem pontos de inflexão.",
"concErr": "Concavidade voltada para cima em \\(]-2,2[\\); voltada para baixo em \\(]-\\infty,-2[\\) e em \\(]2,+\\infty[\\). Não tem pontos de inflexão.",
"cd": "]-\\infty,0]\\cup]1,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x**2/(x**2 - 4)",
"av_x": [
-2.0,
2.0
],
"anv_mb": [
[
0.0,
1.0
],
[
0.0,
1.0
]
],
"pts": [
[
0.0,
0.0
]
],
"Dops": [
"\\R\\setminus\\{-2,2\\}",
"[0,+\\infty[",
"\\R",
"\\R\\setminus\\{0\\}"
],
"fpOps": [
"- \\frac{8 x}{\\left(x - 2\\right)^{2} \\left(x + 2\\right)^{2}}",
"\\frac{8 x}{\\left(x - 2\\right)^{2} \\left(x + 2\\right)^{2}}",
"- \\frac{8 \\left(x^{3} - 3 x^{2} - 4 x - 4\\right)}{\\left(x - 2\\right)^{3} \\left(x + 2\\right)^{3}}",
"\\frac{8 \\left(3 x^{2} + 4\\right)}{\\left(x - 2\\right)^{3} \\left(x + 2\\right)^{3}}"
],
"fppOps": [
"\\frac{8 \\left(3 x^{2} + 4\\right)}{\\left(x - 2\\right)^{3} \\left(x + 2\\right)^{3}}",
"- \\frac{8 \\left(3 x^{2} + 4\\right)}{\\left(x - 2\\right)^{3} \\left(x + 2\\right)^{3}}",
"- \\frac{8 x}{\\left(x - 2\\right)^{2} \\left(x + 2\\right)^{2}}",
"- \\frac{96 x \\left(x^{2} + 4\\right)}{\\left(x - 2\\right)^{4} \\left(x + 2\\right)^{4}}"
],
"cdOps": [
"]-\\infty,0]\\cup]1,+\\infty[",
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"\\(x=0\\)",
"Não tem zeros",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Assíntotas verticais \\(x=-2\\) e \\(x=2\\)",
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)"
],
"anvOps": [
"Assíntota horizontal \\(y=1\\) quando \\(x\\to\\pm\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-5.0,
5.0,
-1.0,
2.1904761904761907
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(x^{2} + 1\\ge0\\) (verdade para todo o \\(x\\))"
}
],
"zL": [
"\\(\\sqrt{x^{2} + 1}=0\\) é impossível."
],
"fpL": [
{
"k": "Derivar termo a termo (e regra da cadeia)",
"html": "\\(f'(x)=\\dfrac{x}{\\sqrt{x^{2} + 1}}\\)"
}
],
"critL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f'(x)=0\\Leftrightarrow x=0\\)"
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(x\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(\\sqrt{x^{2} + 1}\\)</th><td></td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f'(x)\\)</th><td></td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">↘</span></td><td>\\(1\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td></td></tr></table>",
"fppL": [
{
"k": "Regra do quociente: \\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)",
"html": "\\(f''(x)=\\dfrac{1\\cdot \\sqrt{x^{2} + 1}-x\\cdot \\frac{x}{\\sqrt{x^{2} + 1}}}{\\left(\\sqrt{x^{2} + 1}\\right)^{2}}=\\dfrac{1}{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}\\)"
}
],
"inflL": [
"Um quociente é zero quando o numerador é zero (e o denominador não): \\(f''(x)=0\\Leftrightarrow 1=0\\)",
"\\(f''(x)=0\\) é impossível."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-\\infty\\)</td><td></td><td>\\(+\\infty\\)</td></tr><tr><th>\\(\\left(x^{2} + 1\\right)^{\\frac{3}{2}}\\)</th><td></td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f''(x)\\)</th><td></td><td>\\(+\\)</td><td></td></tr><tr><th>\\(f(x)\\)</th><td></td><td><span class=\"seta\">∪</span></td><td></td></tr></table>",
"cdL": [
"Em \\(]-\\infty,0]\\), \\(f\\) é decrescente: \\(\\lim_{x\\to-\\infty}f(x)=+\\infty\\), \\(f(0)=1\\), logo \\(f\\) toma os valores de \\([1,+\\infty[\\).",
"Em \\([0,+\\infty[\\), \\(f\\) é crescente: \\(f(0)=1\\), \\(\\lim_{x\\to+\\infty}f(x)=+\\infty\\), logo \\(f\\) toma os valores de \\([1,+\\infty[\\)."
],
"fpT": "\\dfrac{x}{\\sqrt{x^{2} + 1}}",
"fppT": "\\dfrac{1}{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}"
},
"f": "\\sqrt{x^{2} + 1}",
"D": "\\R",
"zeros": "Não tem zeros",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Assíntota oblíqua \\(y=x\\) quando \\(x\\to+\\infty\\); Assíntota oblíqua \\(y=- x\\) quando \\(x\\to-\\infty\\)",
"anvTxt": [
"\\(x\\to+\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=1\\), \\(b=\\lim(f(x)-mx)=0\\)",
"\\(x\\to-\\infty\\): \\(m=\\lim\\frac{f(x)}{x}=-1\\), \\(b=\\lim(f(x)-mx)=0\\)"
],
"rc": "Em \\(+\\infty\\): \\(b=\\lim\\limits_{x\\to+\\infty}\\big(\\sqrt{x^2+1}-x\\big)=\\lim\\limits_{x\\to+\\infty}\\dfrac{1}{\\sqrt{x^2+1}+x}=0\\) (multiplicar pelo conjugado).",
"fp": "\\frac{x}{\\sqrt{x^{2} + 1}}",
"mono": "Crescente em \\([0,+\\infty[\\); decrescente em \\(]-\\infty,0]\\). Mínimo relativo em \\(x=0\\), \\(f(0)=1\\).",
"monoErr": "Crescente em \\(]-\\infty,0]\\); decrescente em \\([0,+\\infty[\\). Máximo relativo em \\(x=0\\), \\(f(0)=1\\).",
"fpp": "\\frac{1}{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}",
"conc": "Concavidade voltada para cima em \\(\\R\\). Não tem pontos de inflexão.",
"concErr": "Voltada para baixo em \\(\\R\\). Não tem pontos de inflexão.",
"cd": "[1,+\\infty[",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "sqrt(x**2 + 1)",
"av_x": [],
"anv_mb": [
[
1.0,
0.0
],
[
-1.0,
0.0
]
],
"pts": [
[
0.0,
1.0
]
],
"Dops": [
"\\R",
"\\R\\setminus\\{1\\}",
"[-2,2]",
"[0,+\\infty["
],
"fpOps": [
"\\frac{x}{\\sqrt{x^{2} + 1}}",
"- \\frac{x}{\\sqrt{x^{2} + 1}}",
"\\frac{x^{3} + x + 1}{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}",
"\\frac{1}{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}"
],
"fppOps": [
"\\frac{1}{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}",
"- \\frac{1}{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}",
"\\frac{x}{\\sqrt{x^{2} + 1}}",
"- \\frac{3 x}{\\left(x^{2} + 1\\right)^{\\frac{5}{2}}}"
],
"cdOps": [
"[1,+\\infty[",
"[0,+\\infty[",
"\\R",
"]0,+\\infty["
],
"zOps": [
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)",
"\\(x=-1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to+\\infty\\); Assíntota oblíqua \\(y=- x\\) quando \\(x\\to-\\infty\\)",
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)"
],
"janela": [
-3.0,
3.0,
-1.4230249470757708,
4.5853026072441505
]
},
{
"res": {
"domL": [
{
"k": "Condições",
"html": "\\(4 - x^{2}\\ge0\\) \\(\\Leftrightarrow x\\in [-2,2]\\)"
}
],
"zL": [
"Lei do anulamento do produto: \\(x=0\\ \\vee\\ \\sqrt{4-x^{2}}=0\\)",
"\\(\\sqrt{4-x^{2}}=0\\Leftrightarrow 4-x^{2}=0\\Leftrightarrow x=-2\\vee x=2\\)"
],
"fpL": [
"\\(f'(x)=1\\cdot\\sqrt{4-x^{2}}+x\\cdot\\dfrac{-2x}{2\\sqrt{4-x^{2}}}=\\dfrac{(4-x^{2})-x^{2}}{\\sqrt{4-x^{2}}}=\\dfrac{4-2x^{2}}{\\sqrt{4-x^{2}}}\\)"
],
"critL": [
"\\(f'(x)=0\\Leftrightarrow 4-2x^{2}=0\\Leftrightarrow x=\\pm\\sqrt2\\) (em \\(x=\\pm2\\) a derivada não existe)."
],
"qfp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-2\\)</td><td></td><td>\\(- \\sqrt{2}\\)</td><td></td><td>\\(\\sqrt{2}\\)</td><td></td><td>\\(2\\)</td></tr><tr><th>\\(4-2x^{2}\\)</th><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>\\(-\\)</td></tr><tr><th>\\(\\sqrt{4-x^{2}}\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td></tr><tr><th>\\(f'(x)\\)</th><td>n.d.</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>n.d.</td></tr><tr><th>\\(f(x)\\)</th><td>\\(0\\)</td><td><span class=\"seta\">↘</span></td><td>\\(-2\\)<br><span class=\"small\">mín.</span></td><td><span class=\"seta\">↗</span></td><td>\\(2\\)<br><span class=\"small\">máx.</span></td><td><span class=\"seta\">↘</span></td><td>\\(0\\)</td></tr></table>",
"fppL": [
"\\(f''(x)=\\dfrac{-4x\\sqrt{4-x^{2}}-(4-2x^{2})\\cdot\\frac{-x}{\\sqrt{4-x^{2}}}}{4-x^{2}}=\\dfrac{2x\\left(x^{2}-6\\right)}{\\left(4-x^{2}\\right)\\sqrt{4-x^{2}}}\\)"
],
"inflL": [
"\\(f''(x)=0\\Leftrightarrow x=0\\) (de \\(x^{2}-6=0\\) viria \\(x=\\pm\\sqrt6\\notin D_f\\))."
],
"qfpp": "<table class=\"tab quadro\"><tr><th>\\(x\\)</th><td>\\(-2\\)</td><td></td><td>\\(0\\)</td><td></td><td>\\(2\\)</td></tr><tr><th>\\(2x\\)</th><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td></tr><tr><th>\\(x^{2}-6\\)</th><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td><td>\\(-\\)</td></tr><tr><th>\\(\\left(4-x^{2}\\right)\\sqrt{4-x^{2}}\\)</th><td>\\(0\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(+\\)</td><td>\\(0\\)</td></tr><tr><th>\\(f''(x)\\)</th><td>n.d.</td><td>\\(+\\)</td><td>\\(0\\)</td><td>\\(-\\)</td><td>n.d.</td></tr><tr><th>\\(f(x)\\)</th><td>\\(0\\)</td><td><span class=\"seta\">∪</span></td><td>\\(0\\)<br><span class=\"small\">P.I.</span></td><td><span class=\"seta\">∩</span></td><td>\\(0\\)</td></tr></table>",
"cdL": [
"Em \\([-2,- \\sqrt{2}]\\), \\(f\\) é decrescente: \\(f(-2)=0\\), \\(f(- \\sqrt{2})=-2\\), logo \\(f\\) toma os valores de \\([-2,0]\\).",
"Em \\([- \\sqrt{2},\\sqrt{2}]\\), \\(f\\) é crescente: \\(f(- \\sqrt{2})=-2\\), \\(f(\\sqrt{2})=2\\), logo \\(f\\) toma os valores de \\([-2,2]\\).",
"Em \\([\\sqrt{2},2]\\), \\(f\\) é decrescente: \\(f(\\sqrt{2})=2\\), \\(f(2)=0\\), logo \\(f\\) toma os valores de \\([0,2]\\)."
],
"fpT": "\\dfrac{4-2x^{2}}{\\sqrt{4-x^{2}}}",
"fppT": "\\dfrac{2x\\left(x^{2}-6\\right)}{\\left(4-x^{2}\\right)\\sqrt{4-x^{2}}}"
},
"f": "x \\sqrt{4 - x^{2}}",
"D": "[-2,2]",
"zeros": "\\(x=-2,\\ x=0,\\ x=2\\)",
"av": "Não tem assíntotas verticais",
"avTxt": [],
"anv": "Não tem assíntotas não verticais",
"anvTxt": [],
"rc": "O domínio é limitado: não há assíntotas.",
"fp": "- \\frac{2 \\left(x^{2} - 2\\right)}{\\sqrt{- \\left(x - 2\\right) \\left(x + 2\\right)}}",
"mono": "Crescente em \\([- \\sqrt{2},\\sqrt{2}]\\); decrescente em \\([-2,- \\sqrt{2}]\\) e em \\([\\sqrt{2},2]\\). Mínimo relativo em \\(x=- \\sqrt{2}\\), \\(f(- \\sqrt{2})=-2\\); máximo relativo em \\(x=\\sqrt{2}\\), \\(f(\\sqrt{2})=2\\).",
"monoErr": "Crescente em \\([-2,- \\sqrt{2}]\\) e em \\([\\sqrt{2},2]\\); decrescente em \\([- \\sqrt{2},\\sqrt{2}]\\). Máximo relativo em \\(x=- \\sqrt{2}\\), \\(f(- \\sqrt{2})=-2\\); mínimo relativo em \\(x=\\sqrt{2}\\), \\(f(\\sqrt{2})=2\\).",
"fpp": "\\frac{2 x \\left(x^{2} - 6\\right)}{\\left(- \\left(x - 2\\right) \\left(x + 2\\right)\\right)^{\\frac{3}{2}}}",
"conc": "Concavidade voltada para cima em \\([-2,0]\\); voltada para baixo em \\([0,2]\\). Ponto de inflexão: \\(x=0\\).",
"concErr": "Concavidade voltada para cima em \\([0,2]\\); voltada para baixo em \\([-2,0]\\). Ponto de inflexão: \\(x=0\\).",
"cd": "[-2,2]",
"cont": "\\(f\\) é contínua em todo o domínio: produto/quociente/composta de funções contínuas.",
"expr": "x*sqrt(4 - x**2)",
"av_x": [],
"anv_mb": [],
"pts": [
[
-1.4142135623730951,
-2.0
],
[
1.4142135623730951,
2.0
],
[
0.0,
0.0
]
],
"Dops": [
"[-2,2]",
"\\R\\setminus\\{-2,2\\}",
"[0,+\\infty[",
"\\R"
],
"fpOps": [
"- \\frac{2 \\left(x^{2} - 2\\right)}{\\sqrt{- \\left(x - 2\\right) \\left(x + 2\\right)}}",
"\\frac{2 \\left(x^{2} - 2\\right)}{\\sqrt{- \\left(x - 2\\right) \\left(x + 2\\right)}}",
"\\frac{2 \\left(x^{4} + x^{3} - 6 x^{2} - 6 x + 8\\right)}{\\left(- \\left(x - 2\\right) \\left(x + 2\\right)\\right)^{\\frac{3}{2}}}",
"\\frac{2 x \\left(x^{2} - 6\\right)}{\\left(- \\left(x - 2\\right) \\left(x + 2\\right)\\right)^{\\frac{3}{2}}}"
],
"fppOps": [
"\\frac{2 x \\left(x^{2} - 6\\right)}{\\left(- \\left(x - 2\\right) \\left(x + 2\\right)\\right)^{\\frac{3}{2}}}",
"- \\frac{2 x \\left(x^{2} - 6\\right)}{\\left(- \\left(x - 2\\right) \\left(x + 2\\right)\\right)^{\\frac{3}{2}}}",
"- \\frac{2 \\left(x^{2} - 2\\right)}{\\sqrt{- \\left(x - 2\\right) \\left(x + 2\\right)}}",
"- \\frac{48}{\\left(- \\left(x - 2\\right) \\left(x + 2\\right)\\right)^{\\frac{5}{2}}}"
],
"cdOps": [
"[-2,2]",
"[0,+\\infty[",
"\\R",
"]-2,2["
],
"zOps": [
"\\(x=-2,\\ x=0,\\ x=2\\)",
"Não tem zeros",
"\\(x=0\\)",
"\\(x=1\\)"
],
"avOps": [
"Não tem assíntotas verticais",
"Assíntota vertical \\(x=0\\)",
"Assíntota vertical \\(x=1\\)",
"Assíntota vertical \\(x=-1\\)"
],
"anvOps": [
"Não tem assíntotas não verticais",
"Assíntota horizontal \\(y=0\\) quando \\(x\\to\\pm\\infty\\)",
"Assíntota horizontal \\(y=1\\) quando \\(x\\to+\\infty\\)",
"Assíntota oblíqua \\(y=x\\) quando \\(x\\to\\pm\\infty\\)"
],
"janela": [
-5.0,
5.0,
-3.8,
3.8
]
}
];
