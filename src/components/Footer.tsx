import { NEGOCIO } from "../content/negocio";

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-10 text-center text-xs text-cream/60">
      <address className="space-y-1.5 not-italic">
        <p className="text-sm text-cream/85">
          {NEGOCIO.nome}
          <span className="hidden sm:inline"> · </span>
          <span className="block sm:inline">Social media em {NEGOCIO.cidade}</span>
        </p>
        <p>{NEGOCIO.cidade}</p>
        <p>
          WhatsApp:{" "}
          <a
            href={NEGOCIO.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="text-cream/85 transition hover:text-white"
          >
            {NEGOCIO.whatsapp}
          </a>
        </p>
      </address>
      <p className="mx-auto mt-6 max-w-xs border-t border-cream/10 pt-6">
        © {new Date().getFullYear()} Laura Marcelino. Todos os direitos
        reservados.
      </p>
    </footer>
  );
}
