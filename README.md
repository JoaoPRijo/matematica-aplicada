# Matemática Aplicada: materiais interativos

Site estático para o GitHub Pages (Iscte Sintra, 2026/2027). Não há passo de compilação: basta servir esta pasta.
Os slides usam o mesmo motor e o mesmo grafismo dos slides de Álgebra Linear e Aplicações.

```
index.html                              página inicial (lista de materiais)
assets/
├── css/slides.css                      tema comum (cores, tipos de letra, blocos, modo escuro)
├── js/slides.js                        motor: passos, índice, modo estudo, ecrã inteiro, ecrã preto,
│                                       apontadores, flashcards, perguntas rápidas e "revelar"
├── js/plano2d.js                       animações R^2 -> R^2 (canvas)
├── js/espaco3d.js                      animações R^3 -> R^3 (three.js)
├── js/gerador-vp.js                    gerador "Será vetor próprio?"
├── js/diagonalizacao.js                exercício guiado de diagonalização
├── js/grafico.js                       gráficos de funções (canvas)
├── js/circulo.js                       círculo trigonométrico
├── js/funcoes-ex.js                    geradores de exercícios de funções e regra de Cauchy guiada
└── img/
slides/
├── 6-valores-vetores-proprios/
└── 7-funcoes/
```

Cada diapositivo é um `<section class="slide" data-id="…" data-title="…" data-sec="…">`; o que deve
aparecer passo a passo leva a classe `step`. Os gráficos leem as cores das variáveis CSS, por isso
funcionam também no modo escuro.

## Publicar

Settings → Pages → *Deploy from a branch* → `main` / `(root)`.

## Ver localmente

```bash
python3 -m http.server 8000
```

e abrir <http://localhost:8000>. (A animação 3D precisa de um servidor por usar módulos JavaScript.)

As fórmulas usam MathJax 3.2.2 e o three.js 0.160.0, carregados do jsDelivr, e os tipos de letra vêm do
Google Fonts, por isso é preciso ligação à internet.

## Atalhos nos slides

`→` / `↓` / `PageDown` avançar · `←` / `↑` / `PageUp` recuar (funciona com o apontador) · `I` índice ·
`E` modo estudo (mostra todos os passos; é o modo por omissão no telemóvel) · `F` ecrã inteiro ·
`B` ecrã preto. Cada slide tem endereço próprio, por exemplo `slides/7-funcoes/#regra-de-cauchy`.
