import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(fileURLToPath(new URL(".", import.meta.url)), "..");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");
const indexPath = path.join(root, "dist", "index.html");

const { render, fichaDoNegocio, DESCRICAO, PERGUNTAS } = await import(ssrEntry);
const appHtml = render();
const template = readFileSync(indexPath, "utf-8");

// ---------- Conferências: o build para se algo ficar diferente ----------
const erros = [];
const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">");

const titulo = decode(template.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
const descricao = decode(
  template.match(/<meta name="description"\s+content="([^"]*)"/)?.[1] ?? "",
);
if (titulo.length > 60) erros.push(`Título com ${titulo.length} caracteres (máx. 60).`);
if (descricao.length > 155) erros.push(`Descrição com ${descricao.length} caracteres (máx. 155).`);
if (descricao !== DESCRICAO)
  erros.push("A meta description do index.html está diferente de DESCRICAO em src/content/negocio.ts.");

const h1s = appHtml.match(/<h1[\s>]/g) ?? [];
if (h1s.length !== 1) erros.push(`A página tem ${h1s.length} H1 (precisa ter 1).`);

const textoPagina = decode(appHtml.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, ""));
const llms = readFileSync(path.join(root, "public", "llms.txt"), "utf-8");
for (const { pergunta, resposta } of PERGUNTAS) {
  if (!textoPagina.includes(pergunta)) erros.push(`Pergunta fora da página: "${pergunta}"`);
  if (!textoPagina.includes(resposta)) erros.push(`Resposta fora da página: "${pergunta}"`);
  if (!llms.includes(`### ${pergunta}\n${resposta}`))
    erros.push(`public/llms.txt não tem igual a pergunta/resposta: "${pergunta}"`);
}
if (!llms.includes(DESCRICAO)) erros.push("public/llms.txt não tem a descrição atual.");

if (erros.length) {
  console.error("\nO build parou: a página, a ficha do Google e o llms.txt precisam bater.\n");
  for (const e of erros) console.error(` - ${e}`);
  process.exit(1);
}

// ---------- Monta o HTML final ----------
const ficha = JSON.stringify(fichaDoNegocio(), null, 2).replace(/</g, "\\u003c");
const finalHtml = template
  .replace(
    "<!--ficha-do-negocio-->",
    `<script type="application/ld+json">\n${ficha}\n  </script>`,
  )
  .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

writeFileSync(indexPath, finalHtml);
rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });

console.log("Prerender concluído: conteúdo e ficha do negócio injetados em dist/index.html");
