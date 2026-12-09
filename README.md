# Forno Nero — pizzaria

Landing page conceitual de portfólio, desenhada no Figma e feita em React + TypeScript + Vite, com animações de scroll em GSAP.

A pizza gira e se abre em 6 fatias (a mesma foto recortada com clip-path), e os ingredientes entram voando com as legendas. No cardápio, um card com a prévia do sabor segue o cursor. No CTA, ingredientes flutuam em profundidade.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/
npm run lint
npm test
```

## Onde mexer

- **Textos, preços, contato e imagens:** `src/content.ts`. Quase toda alteração começa e termina nesse arquivo.
- **Número do WhatsApp:** `brand.whatsapp` em `src/content.ts` (só dígitos, com DDI e DDD, ex.: `5543999999999`).
- **Cores e fontes:** variáveis no topo de `src/styles/global.css`.
- **Seções:** `src/sections/`, uma por arquivo, cada uma com seu CSS Module ao lado.
- **Animações:** ficam dentro do `useGSAP` de cada seção. As curvas de easing e o registro dos plugins estão em `src/lib/motion.ts`.
- **Ingredientes recortados:** `src/assets/images/ingredientes/` tem os ingredientes com fundo transparente, gerados de `ingredientes.webp` por `python3 tools/recortar_ingredientes.py` (precisa de `pip install pillow numpy scipy`). Para recortar outra peça, adicione a caixa em `PECAS` no script.

## Publicar na Cloudflare Pages

1. No painel da Cloudflare: Workers & Pages → Create → Pages → Connect to Git e escolha este repositório.
2. Build command: `npm run build` · Build output directory: `dist`.
3. A versão do Node vem do arquivo `.node-version`. O arquivo `public/_headers` deixa os arquivos com hash em cache por um ano.

## Acessibilidade

Com `prefers-reduced-motion` ativado, nenhuma animação de scroll roda e as seções animadas viram blocos normais, com o mesmo conteúdo.
