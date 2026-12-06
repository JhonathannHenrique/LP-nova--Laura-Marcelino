# Laura Marcelino · Social Media e Storymaker

Site institucional desenvolvido para Laura Marcelino, social media e storymaker em Joinville/SC, com foco em SEO local e em aparecer nas respostas de buscadores e IAs.

**Acesse:** [lauramarcelino.com.br](https://lauramarcelino.com.br)

## Sobre

Esta é a segunda versão do site, refeita do zero. A página apresenta os serviços, mostra trabalhos realizados, responde às dúvidas mais comuns e leva o visitante ao contato pelo WhatsApp.

O ponto técnico principal é o build: a página é pré-renderizada em HTML no momento do build, então o conteúdo chega pronto para o Google e para os robôs das IAs, mesmo sem executar JavaScript. Os dados do negócio e as perguntas frequentes ficam numa fonte única (`src/content/negocio.ts`), lida tanto pela página quanto pela ficha do negócio em JSON-LD, e o build confere se tudo está igual antes de publicar.

## Funcionalidades

- **Hero** com fotos girando em órbita ao redor do título.
- **Sobre**, **Serviços** e **Trabalhos** (portfólio com fotos de cada projeto e o tipo de entrega: fotos, reels, Reel Time).
- **Perguntas frequentes** em `<details>`, com links para WhatsApp e Instagram dentro das respostas.
- **Contato** com WhatsApp, e-mail, Instagram e LinkedIn.
- Menu fixo que muda ao rolar e menu móvel.
- Imagens com carregamento sob demanda (`loading="lazy"`).

**SEO e GEO (busca por IA)**

- Pré-renderização no build (`renderToString` no servidor e `hydrateRoot` no navegador).
- Ficha do negócio em JSON-LD (schema.org `ProfessionalService`) gerada a partir de `src/content/negocio.ts` e injetada no HTML.
- Conferências que param o build se algo sair do padrão: título com até 60 caracteres, descrição com até 155, exatamente um H1, meta description igual à do arquivo de conteúdo e cada pergunta frequente presente na página e no `llms.txt`.
- `llms.txt`, `robots.txt` liberando os robôs de busca e de IA, `sitemap.xml`, canonical, Open Graph, `site.webmanifest` e favicons em vários tamanhos.

## Tecnologias

- React 19 e TypeScript
- Vite 8 (build do cliente e build SSR)
- Tailwind CSS 4
- lucide-react (ícones)
- Node.js (script de pré-renderização em `scripts/prerender.mjs`)
- Oxlint

## Como rodar

Pré-requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev       # ambiente de desenvolvimento
npm run build     # checagem de tipos, build do cliente, build SSR e pré-renderização em dist/
npm run preview   # serve o build localmente
npm run lint      # Oxlint
```

Não usa variáveis de ambiente.

## Estrutura

```
src/
├── App.tsx               # monta as seções
├── main.tsx              # hidratação no navegador
├── entry-server.tsx      # render no servidor, usado no build
├── content/negocio.ts    # fonte única: dados do negócio, serviços, perguntas e JSON-LD
└── components/           # Header, Hero, OrbitPhoto, About, Services, Portfolio, Faq, Contact, Footer
scripts/prerender.mjs     # confere SEO e injeta HTML e JSON-LD em dist/index.html
public/                   # imagens, llms.txt, robots.txt, sitemap.xml, manifest e favicons
```

## Autor

**Jhonathan Henrique**, desenvolvedor de software, formado em Análise e Desenvolvimento de Sistemas e cursando pós-graduação em Engenharia de Software. Santa Catarina.

- Site: [jhonathanhenrique.com.br](https://jhonathanhenrique.com.br)
- LinkedIn: [linkedin.com/in/jhonathannhenrique](https://www.linkedin.com/in/jhonathannhenrique/)
