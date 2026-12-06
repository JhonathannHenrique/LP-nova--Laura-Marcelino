import { renderToString } from "react-dom/server";
import App from "./App";
import { DESCRICAO, PERGUNTAS, fichaDoNegocio } from "./content/negocio";

export function render() {
  return renderToString(<App />);
}

export { DESCRICAO, PERGUNTAS, fichaDoNegocio };
