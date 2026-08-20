import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(fileURLToPath(new URL(".", import.meta.url)), "..");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");
const indexPath = path.join(root, "dist", "index.html");

const { render } = await import(ssrEntry);
const appHtml = render();

const template = readFileSync(indexPath, "utf-8");
const finalHtml = template.replace(
  '<div id="root"></div>',
  `<div id="root">${appHtml}</div>`
);

writeFileSync(indexPath, finalHtml);
rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });

console.log("Prerender concluído: conteúdo estático injetado em dist/index.html");
