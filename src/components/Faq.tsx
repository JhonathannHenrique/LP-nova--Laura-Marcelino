import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { NEGOCIO, PERGUNTAS } from "../content/negocio";
import { WhatsAppIcon } from "./BrandIcons";

// Deixa o WhatsApp e o Instagram clicáveis sem mudar o texto da resposta
// (o texto precisa ser idêntico ao da ficha do Google).
const LINKS: Record<string, string> = {
  [NEGOCIO.whatsapp]: NEGOCIO.whatsappLink,
  [NEGOCIO.instagramArroba]: NEGOCIO.instagram,
};
const LINK_PATTERN = new RegExp(
  `(${Object.keys(LINKS)
    .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
);

function comLinks(texto: string): ReactNode[] {
  return texto.split(LINK_PATTERN).map((parte, i) =>
    LINKS[parte] ? (
      <a
        key={i}
        href={LINKS[parte]}
        target="_blank"
        rel="noreferrer"
        className="font-medium text-mauve underline decoration-mauve/30 underline-offset-4 transition hover:decoration-mauve"
      >
        {parte}
      </a>
    ) : (
      parte
    ),
  );
}

export default function Faq() {
  return (
    <section id="duvidas" className="bg-paper px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-mauve">
            Perguntas frequentes
          </span>
          <h2 className="mt-3 font-display text-3xl italic text-ink sm:text-4xl">
            Antes de começarmos
          </h2>
          <p className="mt-4 text-ink-soft">
            Valores, prazos e como funciona o meu trabalho de social media em
            Joinville/SC, tudo respondido aqui.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {PERGUNTAS.map(({ pergunta, resposta }) => (
            <details
              key={pergunta}
              className="group rounded-3xl bg-cream px-6 py-5 shadow-sm transition-shadow open:shadow-md sm:px-8 sm:py-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-lg italic text-ink sm:text-xl">
                  {pergunta}
                </h3>
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-blush-light text-mauve transition-transform duration-300 group-open:rotate-45">
                  <Plus size={16} strokeWidth={2} />
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                {comLinks(resposta)}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-ink-soft">
            Ficou alguma dúvida que não está aqui?
          </p>
          <a
            href={NEGOCIO.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-mauve px-7 py-3 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(164,121,136,0.6)] transition hover:bg-mauve-dark"
          >
            <WhatsAppIcon size={16} />
            Me chama no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
