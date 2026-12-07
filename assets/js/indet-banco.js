/* Banco gerado com sympy (outras indeterminações). Não editar à mão: python3 tools/indet-banco.py */
window.INDET_BANCO = [
{
"partes": [
{
"nome": "fator",
"tex": "x",
"lim": "0"
},
{
"nome": "fator",
"tex": "\\ln{\\left(x \\right)}",
"lim": "-\\infty"
}
],
"glnf": "",
"lim": "\\lim_{x\\to 0^+}x\\ln x",
"tipo": "0\\times\\infty",
"tipos": [
"\\infty-\\infty",
"1^\\infty",
"0^0",
"\\infty^0"
],
"trans": "\\lim_{x\\to 0^+}\\dfrac{\\ln{\\left(x \\right)}}{\\frac{1}{x}}",
"transErr": [
"\\lim_{x\\to 0^+}\\dfrac{x}{\\ln{\\left(x \\right)}}",
"\\lim_{x\\to 0^+}\\dfrac{\\frac{1}{x}}{\\ln{\\left(x \\right)}}"
],
"expo": false,
"novo": "\\frac\\infty\\infty",
"passos": [
{
"d": [
"\\frac{1}{x}",
"- \\frac{1}{x^{2}}"
],
"simp": "- x",
"errados": [
[
"\\ln{\\left(x \\right)}",
"- \\frac{1}{x^{2}}"
],
[
"\\frac{1}{x}",
"\\frac{1}{x}"
]
],
"res": "0"
}
],
"sub": "\\lim_{x\\to 0^+}",
"L": "0",
"valor": "0",
"valorOps": [
"0",
"1",
"-1",
"\\frac12"
]
},
{
"partes": [
{
"nome": "fator",
"tex": "x^{2}",
"lim": "0"
},
{
"nome": "fator",
"tex": "\\ln{\\left(x \\right)}",
"lim": "-\\infty"
}
],
"glnf": "",
"lim": "\\lim_{x\\to 0^+}x^2\\ln x",
"tipo": "0\\times\\infty",
"tipos": [
"\\infty-\\infty",
"1^\\infty",
"0^0",
"\\infty^0"
],
"trans": "\\lim_{x\\to 0^+}\\dfrac{\\ln{\\left(x \\right)}}{\\frac{1}{x^{2}}}",
"transErr": [
"\\lim_{x\\to 0^+}\\dfrac{x^{2}}{\\ln{\\left(x \\right)}}",
"\\lim_{x\\to 0^+}\\dfrac{\\ln{\\left(x \\right)}}{x^{2}}",
"\\lim_{x\\to 0^+}\\dfrac{\\frac{1}{x^{2}}}{\\ln{\\left(x \\right)}}"
],
"expo": false,
"novo": "\\frac\\infty\\infty",
"passos": [
{
"d": [
"\\frac{1}{x}",
"- \\frac{2}{x^{3}}"
],
"simp": "- \\frac{x^{2}}{2}",
"errados": [
[
"\\ln{\\left(x \\right)}",
"- \\frac{2}{x^{3}}"
],
[
"\\frac{1}{x}",
"\\frac{1}{x^{2}}"
]
],
"res": "0"
}
],
"sub": "\\lim_{x\\to 0^+}",
"L": "0",
"valor": "0",
"valorOps": [
"0",
"1",
"-1",
"\\frac12"
]
},
{
"partes": [
{
"nome": "fator",
"tex": "x",
"lim": "+\\infty"
},
{
"nome": "fator",
"tex": "e^{- x}",
"lim": "0"
}
],
"glnf": "",
"lim": "\\lim_{x\\to +\\infty}x\\,e^{-x}",
"tipo": "0\\times\\infty",
"tipos": [
"\\infty-\\infty",
"1^\\infty",
"0^0",
"\\infty^0"
],
"trans": "\\lim_{x\\to +\\infty}\\dfrac{x}{e^{x}}",
"transErr": [
"\\lim_{x\\to +\\infty}\\dfrac{x}{e^{- x}}",
"\\lim_{x\\to +\\infty}\\dfrac{e^{x}}{x}"
],
"expo": false,
"novo": "\\frac\\infty\\infty",
"passos": [
{
"d": [
"1",
"e^{x}"
],
"simp": "",
"errados": [
[
"x",
"e^{x}"
],
[
"-1",
"e^{x}"
]
],
"res": "0"
}
],
"sub": "\\lim_{x\\to +\\infty}",
"L": "0",
"valor": "0",
"valorOps": [
"0",
"1",
"-1",
"\\frac12"
]
},
{
"partes": [
{
"nome": "fator",
"tex": "x",
"lim": "-\\infty"
},
{
"nome": "fator",
"tex": "e^{x}",
"lim": "0"
}
],
"glnf": "",
"lim": "\\lim_{x\\to -\\infty}x\\,e^{x}",
"tipo": "0\\times\\infty",
"tipos": [
"\\infty-\\infty",
"1^\\infty",
"0^0",
"\\infty^0"
],
"trans": "\\lim_{x\\to -\\infty}\\dfrac{x}{e^{- x}}",
"transErr": [
"\\lim_{x\\to -\\infty}\\dfrac{x}{e^{x}}",
"\\lim_{x\\to -\\infty}\\dfrac{e^{- x}}{x}"
],
"expo": false,
"novo": "\\frac\\infty\\infty",
"passos": [
{
"d": [
"1",
"- e^{- x}"
],
"simp": "- e^{x}",
"errados": [
[
"x",
"- e^{- x}"
],
[
"1",
"e^{- x}"
]
],
"res": "0"
}
],
"sub": "\\lim_{x\\to -\\infty}",
"L": "0",
"valor": "0",
"valorOps": [
"0",
"1",
"-1",
"\\frac12"
]
},
{
"partes": [
{
"nome": "fator",
"tex": "x",
"lim": "+\\infty"
},
{
"nome": "fator",
"tex": "\\sin{\\left(\\frac{1}{x} \\right)}",
"lim": "0"
}
],
"glnf": "",
"lim": "\\lim_{x\\to +\\infty}x\\sin\\left(\\frac1x\\right)",
"tipo": "\\infty\\times0",
"tipos": [
"\\infty-\\infty",
"1^\\infty",
"0^0",
"\\infty^0"
],
"trans": "\\lim_{x\\to +\\infty}\\dfrac{\\sin{\\left(\\frac{1}{x} \\right)}}{\\frac{1}{x}}",
"transErr": [
"\\lim_{x\\to +\\infty}\\dfrac{x}{\\sin{\\left(\\frac{1}{x} \\right)}}",
"\\lim_{x\\to +\\infty}\\dfrac{\\sin{\\left(\\frac{1}{x} \\right)}}{x}",
"\\lim_{x\\to +\\infty}\\dfrac{\\frac{1}{x}}{\\sin{\\left(\\frac{1}{x} \\right)}}"
],
"expo": false,
"novo": "\\frac00",
"passos": [
{
"d": [
"- \\frac{\\cos{\\left(\\frac{1}{x} \\right)}}{x^{2}}",
"- \\frac{1}{x^{2}}"
],
"simp": "\\cos{\\left(\\frac{1}{x} \\right)}",
"errados": [
[
"\\sin{\\left(\\frac{1}{x} \\right)}",
"- \\frac{1}{x^{2}}"
],
[
"- \\frac{\\cos{\\left(\\frac{1}{x} \\right)}}{x^{2}}",
"\\frac{1}{x}"
]
],
"res": "1"
}
],
"sub": "\\lim_{x\\to +\\infty}",
"L": "1",
"valor": "1",
"valorOps": [
"1",
"0",
"-1",
"\\frac12"
]
},
{
"partes": [
{
"nome": "fator",
"tex": "x",
"lim": "+\\infty"
},
{
"nome": "fator",
"tex": "\\arctan{\\left(x \\right)} - \\frac{\\pi}{2}",
"lim": "0"
}
],
"glnf": "",
"lim": "\\lim_{x\\to +\\infty}x\\left(\\arctan x-\\frac\\pi2\\right)",
"tipo": "\\infty\\times0",
"tipos": [
"\\infty-\\infty",
"1^\\infty",
"0^0",
"\\infty^0"
],
"trans": "\\lim_{x\\to +\\infty}\\dfrac{\\arctan{\\left(x \\right)} - \\frac{\\pi}{2}}{\\frac{1}{x}}",
"transErr": [
"\\lim_{x\\to +\\infty}\\dfrac{x}{\\arctan{\\left(x \\right)} - \\frac{\\pi}{2}}",
"\\lim_{x\\to +\\infty}\\dfrac{\\arctan{\\left(x \\right)} - \\frac{\\pi}{2}}{x}",
"\\lim_{x\\to +\\infty}\\dfrac{\\frac{1}{x}}{\\arctan{\\left(x \\right)} - \\frac{\\pi}{2}}"
],
"expo": false,
"novo": "\\frac00",
"passos": [
{
"d": [
"\\frac{1}{x^{2} + 1}",
"- \\frac{1}{x^{2}}"
],
"simp": "- \\frac{x^{2}}{x^{2} + 1}",
"errados": [
[
"\\arctan{\\left(x \\right)} - \\frac{\\pi}{2}",
"- \\frac{1}{x^{2}}"
],
[
"\\frac{1}{x^{2} + 1}",
"\\frac{1}{x}"
]
],
"res": "-1"
}
],
"sub": "\\lim_{x\\to +\\infty}",
"L": "-1",
"valor": "-1",
"valorOps": [
"-1",
"0",
"1",
"\\frac12"
]
},
{
"partes": [
{
"nome": "parcela",
"tex": "\\frac{1}{x}",
"lim": "\\infty"
},
{
"nome": "parcela",
"tex": "\\frac{1}{e^{x} - 1}",
"lim": "\\infty"
}
],
"glnf": "",
"lim": "\\lim_{x\\to 0}\\left(\\frac1x-\\frac{1}{e^x-1}\\right)",
"tipo": "\\infty-\\infty",
"tipos": [
"0\\times\\infty",
"1^\\infty",
"0^0",
"\\infty^0"
],
"trans": "\\lim_{x\\to 0}\\dfrac{- x + e^{x} - 1}{x \\left(e^{x} - 1\\right)}",
"transErr": [
"\\lim_{x\\to 0}\\dfrac{1 - x}{x \\left(e^{x} - 1\\right)}",
"\\lim_{x\\to 0}\\dfrac{- x + e^{x} - 1}{x + e^{x} - 1}",
"\\lim_{x\\to 0}\\dfrac{x \\left(e^{x} - 1\\right)}{- x + e^{x} - 1}"
],
"expo": false,
"novo": "\\frac00",
"passos": [
{
"d": [
"e^{x} - 1",
"x e^{x} + e^{x} - 1"
],
"simp": "",
"errados": [
[
"- x + e^{x} - 1",
"x e^{x} + e^{x} - 1"
],
[
"e^{x} - 1",
"x \\left(e^{x} - 1\\right)"
]
],
"res": "ind"
},
{
"d": [
"e^{x}",
"\\left(x + 2\\right) e^{x}"
],
"simp": "\\frac{1}{x + 2}",
"errados": [
[
"e^{x} - 1",
"\\left(x + 2\\right) e^{x}"
],
[
"e^{x}",
"x e^{x} + e^{x} - 1"
]
],
"res": "\\frac{1}{2}"
}
],
"sub": "\\lim_{x\\to 0}",
"L": "\\frac{1}{2}",
"valor": "\\frac{1}{2}",
"valorOps": [
"\\frac{1}{2}",
"0",
"1",
"-1"
]
},
{
"partes": [
{
"nome": "parcela",
"tex": "\\frac{1}{\\sin{\\left(x \\right)}}",
"lim": "\\infty"
},
{
"nome": "parcela",
"tex": "\\frac{1}{x}",
"lim": "\\infty"
}
],
"glnf": "",
"lim": "\\lim_{x\\to 0}\\left(\\frac{1}{\\sin x}-\\frac1x\\right)",
"tipo": "\\infty-\\infty",
"tipos": [
"0\\times\\infty",
"1^\\infty",
"0^0",
"\\infty^0"
],
"trans": "\\lim_{x\\to 0}\\dfrac{x - \\sin{\\left(x \\right)}}{x \\sin{\\left(x \\right)}}",
"transErr": [
"\\lim_{x\\to 0}\\dfrac{- x + \\sin{\\left(x \\right)}}{x \\sin{\\left(x \\right)}}",
"\\lim_{x\\to 0}\\dfrac{x - \\sin{\\left(x \\right)}}{x + \\sin{\\left(x \\right)}}",
"\\lim_{x\\to 0}\\dfrac{x \\sin{\\left(x \\right)}}{x - \\sin{\\left(x \\right)}}"
],
"expo": false,
"novo": "\\frac00",
"passos": [
{
"d": [
"1 - \\cos{\\left(x \\right)}",
"x \\cos{\\left(x \\right)} + \\sin{\\left(x \\right)}"
],
"simp": "",
"errados": [
[
"x - \\sin{\\left(x \\right)}",
"x \\cos{\\left(x \\right)} + \\sin{\\left(x \\right)}"
],
[
"1 - \\cos{\\left(x \\right)}",
"x \\sin{\\left(x \\right)}"
]
],
"res": "ind"
},
{
"d": [
"\\sin{\\left(x \\right)}",
"- x \\sin{\\left(x \\right)} + 2 \\cos{\\left(x \\right)}"
],
"simp": "",
"errados": [
[
"1 - \\cos{\\left(x \\right)}",
"- x \\sin{\\left(x \\right)} + 2 \\cos{\\left(x \\right)}"
],
[
"\\sin{\\left(x \\right)}",
"x \\cos{\\left(x \\right)} + \\sin{\\left(x \\right)}"
]
],
"res": "0"
}
],
"sub": "\\lim_{x\\to 0}",
"L": "0",
"valor": "0",
"valorOps": [
"0",
"1",
"-1",
"\\frac12"
]
},
{
"partes": [
{
"nome": "parcela",
"tex": "\\frac{1}{\\ln{\\left(x \\right)}}",
"lim": "\\infty"
},
{
"nome": "parcela",
"tex": "\\frac{1}{x - 1}",
"lim": "\\infty"
}
],
"glnf": "",
"lim": "\\lim_{x\\to 1}\\left(\\frac{1}{\\ln x}-\\frac{1}{x-1}\\right)",
"tipo": "\\infty-\\infty",
"tipos": [
"0\\times\\infty",
"1^\\infty",
"0^0",
"\\infty^0"
],
"trans": "\\lim_{x\\to 1}\\dfrac{x - \\ln{\\left(x \\right)} - 1}{\\left(x - 1\\right) \\ln{\\left(x \\right)}}",
"transErr": [
"\\lim_{x\\to 1}\\dfrac{- x + \\ln{\\left(x \\right)} + 1}{\\left(x - 1\\right) \\ln{\\left(x \\right)}}",
"\\lim_{x\\to 1}\\dfrac{x - \\ln{\\left(x \\right)} - 1}{x + \\ln{\\left(x \\right)} - 1}",
"\\lim_{x\\to 1}\\dfrac{\\left(x - 1\\right) \\ln{\\left(x \\right)}}{x - \\ln{\\left(x \\right)} - 1}"
],
"expo": false,
"novo": "\\frac00",
"passos": [
{
"d": [
"\\frac{x - 1}{x}",
"\\ln{\\left(x \\right)} + 1 - \\frac{1}{x}"
],
"simp": "\\frac{x - 1}{x \\left(\\ln{\\left(x \\right)} + 1\\right) - 1}",
"errados": [
[
"x - \\ln{\\left(x \\right)} - 1",
"\\ln{\\left(x \\right)} + 1 - \\frac{1}{x}"
],
[
"\\frac{x - 1}{x}",
"\\left(x - 1\\right) \\ln{\\left(x \\right)}"
]
],
"res": "ind"
},
{
"d": [
"1",
"\\ln{\\left(x \\right)} + 2"
],
"simp": "",
"errados": [
[
"x - 1",
"\\ln{\\left(x \\right)} + 2"
],
[
"1",
"x \\left(\\ln{\\left(x \\right)} + 1\\right) - 1"
]
],
"res": "\\frac{1}{2}"
}
],
"sub": "\\lim_{x\\to 1}",
"L": "\\frac{1}{2}",
"valor": "\\frac{1}{2}",
"valorOps": [
"\\frac{1}{2}",
"0",
"1",
"-1"
]
},
{
"partes": [
{
"nome": "base",
"tex": "x + 1",
"lim": "1"
},
{
"nome": "expoente",
"tex": "\\frac{1}{x}",
"lim": "\\infty"
}
],
"glnf": "\\frac{\\ln{\\left(x + 1 \\right)}}{x}",
"lim": "\\lim_{x\\to 0}(1+x)^{\\frac1x}",
"tipo": "1^\\infty",
"tipos": [
"0\\times\\infty",
"\\infty-\\infty",
"0^0",
"\\infty^0"
],
"trans": "e^{\\lim_{x\\to 0}\\dfrac{\\ln{\\left(x + 1 \\right)}}{x}}",
"transErr": [
"e^{\\lim_{x\\to 0}\\dfrac{x}{\\ln{\\left(x + 1 \\right)}}}",
"e^{\\lim_{x\\to 0}\\dfrac{x + 1}{x}}",
"\\lim_{x\\to 0}\\dfrac{\\ln{\\left(x + 1 \\right)}}{x}"
],
"expo": true,
"novo": "\\frac00",
"passos": [
{
"d": [
"\\frac{1}{x + 1}",
"1"
],
"simp": "",
"errados": [
[
"\\ln{\\left(x + 1 \\right)}",
"1"
],
[
"\\frac{1}{x + 1}",
"x"
]
],
"res": "1"
}
],
"sub": "\\lim_{x\\to 0}",
"L": "1",
"valor": "e",
"valorOps": [
"e",
"0",
"1",
"-1"
]
},
{
"partes": [
{
"nome": "base",
"tex": "1 + \\frac{2}{x}",
"lim": "1"
},
{
"nome": "expoente",
"tex": "x",
"lim": "+\\infty"
}
],
"glnf": "x \\ln{\\left(1 + \\frac{2}{x} \\right)}",
"lim": "\\lim_{x\\to +\\infty}\\left(1+\\frac2x\\right)^{x}",
"tipo": "1^\\infty",
"tipos": [
"0\\times\\infty",
"\\infty-\\infty",
"0^0",
"\\infty^0"
],
"trans": "e^{\\lim_{x\\to +\\infty}\\dfrac{\\ln{\\left(1 + \\frac{2}{x} \\right)}}{\\frac{1}{x}}}",
"transErr": [
"e^{\\lim_{x\\to +\\infty}\\dfrac{1 + \\frac{2}{x}}{\\frac{1}{x}}}",
"e^{\\lim_{x\\to +\\infty}\\dfrac{x}{\\ln{\\left(1 + \\frac{2}{x} \\right)}}}",
"e^{\\lim_{x\\to +\\infty}\\dfrac{\\frac{1}{x}}{\\ln{\\left(1 + \\frac{2}{x} \\right)}}}"
],
"expo": true,
"novo": "\\frac00",
"passos": [
{
"d": [
"- \\frac{2}{x \\left(x + 2\\right)}",
"- \\frac{1}{x^{2}}"
],
"simp": "\\frac{2 x}{x + 2}",
"errados": [
[
"\\ln{\\left(1 + \\frac{2}{x} \\right)}",
"- \\frac{1}{x^{2}}"
],
[
"- \\frac{2}{x \\left(x + 2\\right)}",
"\\frac{1}{x}"
]
],
"res": "2"
}
],
"sub": "\\lim_{x\\to +\\infty}",
"L": "2",
"valor": "e^{2}",
"valorOps": [
"e^{2}",
"0",
"1",
"-1"
]
},
{
"partes": [
{
"nome": "base",
"tex": "x",
"lim": "1"
},
{
"nome": "expoente",
"tex": "\\frac{1}{1 - x}",
"lim": "\\infty"
}
],
"glnf": "\\frac{\\ln{\\left(x \\right)}}{1 - x}",
"lim": "\\lim_{x\\to 1}x^{\\frac{1}{1-x}}",
"tipo": "1^\\infty",
"tipos": [
"0\\times\\infty",
"\\infty-\\infty",
"0^0",
"\\infty^0"
],
"trans": "e^{\\lim_{x\\to 1}\\dfrac{\\ln{\\left(x \\right)}}{1 - x}}",
"transErr": [
"e^{\\lim_{x\\to 1}\\dfrac{x}{1 - x}}",
"e^{\\lim_{x\\to 1}\\dfrac{1 - x}{\\ln{\\left(x \\right)}}}",
"\\lim_{x\\to 1}\\dfrac{\\ln{\\left(x \\right)}}{1 - x}"
],
"expo": true,
"novo": "\\frac00",
"passos": [
{
"d": [
"\\frac{1}{x}",
"-1"
],
"simp": "- \\frac{1}{x}",
"errados": [
[
"\\ln{\\left(x \\right)}",
"-1"
],
[
"\\frac{1}{x}",
"1 - x"
]
],
"res": "-1"
}
],
"sub": "\\lim_{x\\to 1}",
"L": "-1",
"valor": "e^{-1}",
"valorOps": [
"e^{-1}",
"0",
"1",
"-1"
]
},
{
"partes": [
{
"nome": "base",
"tex": "x",
"lim": "0"
},
{
"nome": "expoente",
"tex": "x",
"lim": "0"
}
],
"glnf": "x \\ln{\\left(x \\right)}",
"lim": "\\lim_{x\\to 0^+}x^{x}",
"tipo": "0^0",
"tipos": [
"0\\times\\infty",
"\\infty-\\infty",
"1^\\infty",
"\\infty^0"
],
"trans": "e^{\\lim_{x\\to 0^+}\\dfrac{\\ln{\\left(x \\right)}}{\\frac{1}{x}}}",
"transErr": [
"e^{\\lim_{x\\to 0^+}\\dfrac{x}{\\ln{\\left(x \\right)}}}",
"e^{\\lim_{x\\to 0^+}\\dfrac{\\ln{\\left(x \\right)}}{x}}",
"e^{\\lim_{x\\to 0^+}\\dfrac{\\frac{1}{x}}{\\ln{\\left(x \\right)}}}"
],
"expo": true,
"novo": "\\frac\\infty\\infty",
"passos": [
{
"d": [
"\\frac{1}{x}",
"- \\frac{1}{x^{2}}"
],
"simp": "- x",
"errados": [
[
"\\ln{\\left(x \\right)}",
"- \\frac{1}{x^{2}}"
],
[
"\\frac{1}{x}",
"\\frac{1}{x}"
]
],
"res": "0"
}
],
"sub": "\\lim_{x\\to 0^+}",
"L": "0",
"valor": "1",
"valorOps": [
"1",
"0",
"-1",
"\\frac12"
]
},
{
"partes": [
{
"nome": "base",
"tex": "x",
"lim": "+\\infty"
},
{
"nome": "expoente",
"tex": "\\frac{1}{x}",
"lim": "0"
}
],
"glnf": "\\frac{\\ln{\\left(x \\right)}}{x}",
"lim": "\\lim_{x\\to +\\infty}x^{\\frac1x}",
"tipo": "\\infty^0",
"tipos": [
"0\\times\\infty",
"\\infty-\\infty",
"1^\\infty",
"0^0"
],
"trans": "e^{\\lim_{x\\to +\\infty}\\dfrac{\\ln{\\left(x \\right)}}{x}}",
"transErr": [
"e^{\\lim_{x\\to +\\infty}\\dfrac{x}{\\ln{\\left(x \\right)}}}",
"e^{\\lim_{x\\to +\\infty}\\dfrac{\\frac{1}{x}}{\\ln{\\left(x \\right)}}}",
"\\lim_{x\\to +\\infty}\\dfrac{\\ln{\\left(x \\right)}}{x}"
],
"expo": true,
"novo": "\\frac\\infty\\infty",
"passos": [
{
"d": [
"\\frac{1}{x}",
"1"
],
"simp": "",
"errados": [
[
"\\ln{\\left(x \\right)}",
"1"
],
[
"\\frac{1}{x}",
"x"
]
],
"res": "0"
}
],
"sub": "\\lim_{x\\to +\\infty}",
"L": "0",
"valor": "1",
"valorOps": [
"1",
"0",
"-1",
"\\frac12"
]
},
{
"partes": [
{
"nome": "base",
"tex": "x + 1",
"lim": "+\\infty"
},
{
"nome": "expoente",
"tex": "\\frac{1}{x}",
"lim": "0"
}
],
"glnf": "\\frac{\\ln{\\left(x + 1 \\right)}}{x}",
"lim": "\\lim_{x\\to +\\infty}(1+x)^{\\frac1x}",
"tipo": "\\infty^0",
"tipos": [
"0\\times\\infty",
"\\infty-\\infty",
"1^\\infty",
"0^0"
],
"trans": "e^{\\lim_{x\\to +\\infty}\\dfrac{\\ln{\\left(x + 1 \\right)}}{x}}",
"transErr": [
"e^{\\lim_{x\\to +\\infty}\\dfrac{x}{\\ln{\\left(x + 1 \\right)}}}",
"e^{\\lim_{x\\to +\\infty}\\dfrac{x + 1}{x}}",
"\\lim_{x\\to +\\infty}\\dfrac{\\ln{\\left(x + 1 \\right)}}{x}"
],
"expo": true,
"novo": "\\frac\\infty\\infty",
"passos": [
{
"d": [
"\\frac{1}{x + 1}",
"1"
],
"simp": "",
"errados": [
[
"\\ln{\\left(x + 1 \\right)}",
"1"
],
[
"\\frac{1}{x + 1}",
"x"
]
],
"res": "0"
}
],
"sub": "\\lim_{x\\to +\\infty}",
"L": "0",
"valor": "1",
"valorOps": [
"1",
"0",
"-1",
"\\frac12"
]
}
];
