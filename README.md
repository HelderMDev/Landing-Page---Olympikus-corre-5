# Olympikus Corre 5 – Landing page

Versão em **HTML, CSS e JavaScript puro** (sem React, TypeScript, Tailwind ou Vite).
Basta abrir o `index.html` no navegador, sem instalar nada.

## Estrutura

```
corre-5/
├── index.html              Estrutura da página (semântica e acessível)
├── css/
│   ├── fonts.css           @font-face das fontes locais
│   ├── base.css            Variáveis (cores/fontes), reset e estilos globais
│   ├── components.css      Botão, ícone de seta, rótulo de seção, animação .reveal
│   ├── sections.css        Estilos de cada seção (header → footer)
│   └── responsive.css      Ajustes para tablet (≤900px) e celular (≤560px)
├── js/
│   ├── reveal.js           Animação de entrada ao rolar a página
│   └── navigation.js       Rolagem suave e foco nos links internos
└── assets/
    ├── fonts/              Anton, Anta, Michroma, Inter, DM Sans (WOFF2)
    ├── images/             Fotos em WebP + logo e favicon
    └── icons/              SVGs (listras, sombra, busca)
```

## Responsividade

| Largura | Comportamento |
|---|---|
| ≥ 1100px | Layout do protótipo (1280px) **escalado proporcionalmente** com a largura da janela, sem limite: ocupa sempre 100% da tela (notebook, ultrawide, zoom out), sem faixas laterais |
| ≤ 1099px | Tablet: seções empilhadas (hero com texto em cima e tênis embaixo, fotos em largura total) |
| ≤ 900px | Links do menu ocultos no cabeçalho |
| ≤ 700px | Cards de benefícios em coluna única |
| ≤ 480px | Celular: botões em largura total, tipografia reduzida |
| ≤ 360px | Telas muito pequenas: rótulo "CORRE 5" do cabeçalho oculto |

No desktop todas as medidas usam a unidade `--u` (definida em `css/base.css`), que vale 1px em 1280px de largura.
Em tablet e celular `--u` volta a ser 1px (veja `css/responsive.css`).

## O que mudou em relação ao código do Figma

- React/TSX → HTML estático; os dados repetidos (benefícios, perguntas) viraram marcação direta.
- Tailwind/Vite/TypeScript removidos (sem `package.json`, sem build).
- CSS dividido por responsabilidade em vez de um arquivo único.
- Fontes servidas localmente (antes vinham dos servidores do Figma); pesos Inter/DM Sans via fonte variável.
- Imagens convertidas de PNG para WebP: de ~8,5 MB para ~0,9 MB no total.
- Setas "↗" e "↓" trocadas por ícones SVG, para ficarem iguais em qualquer dispositivo.
- Imagens abaixo da dobra com `loading="lazy"`, `width`/`height` definidos e imagem do hero pré-carregada.

## Fidelidade ao protótipo

O protótipo foi desenhado em **1280 px** de largura. Nessa largura a página tem a mesma altura
total (4399 px) e as seções estão alinhadas ao protótipo com diferença de 0 a 2 px nos textos.
