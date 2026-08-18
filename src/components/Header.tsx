import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#contato", label: "Contato" },
];

const PILL_TRANSITION =
  "[transition:width_0.7s_ease-in-out,gap_0.7s_ease-in-out,padding_0.7s_ease-in-out,border-radius_0.7s_ease-in-out,background-color_0.7s_ease-in-out,border-color_0.7s_ease-in-out,box-shadow_0.7s_ease-in-out,backdrop-filter_0.7s_ease-in-out]";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (scrolled) setOpen(false);
  }, [scrolled]);

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 flex justify-center [transition:padding_0.7s_ease-in-out] ${
        scrolled ? "pt-3" : "pt-0"
      }`}
    >
      <header
        className={`relative flex items-center overflow-hidden ${PILL_TRANSITION} ${
          scrolled
            ? "w-[min(94%,720px)] justify-between gap-6 rounded-full border border-white/60 bg-white/55 px-6 py-2.5 shadow-[0_10px_36px_-10px_rgba(219,39,119,0.4),0_2px_8px_-2px_rgba(164,121,136,0.25),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl backdrop-saturate-150"
            : "w-[min(100%,1152px)] justify-between gap-6 rounded-none border border-transparent bg-transparent px-6 py-4 shadow-none"
        }`}
      >
        {/* glass sheen overlay */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/50 via-white/5 to-transparent [transition:opacity_0.7s_ease-in-out] ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        <a
          href="#inicio"
          className="relative font-display text-lg italic text-mauve sm:text-xl"
        >
          Laura Marcelino
        </a>

        <nav className="relative hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-soft transition hover:text-mauve"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            className="rounded-full bg-mauve px-5 py-2 text-sm font-medium text-white transition hover:bg-mauve-dark"
          >
            Vamos conversar
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="relative text-ink md:hidden"
          aria-label="Abrir menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {open && (
        <nav
          className={`absolute left-1/2 flex w-[min(90%,360px)] -translate-x-1/2 flex-col gap-1 rounded-3xl border border-white/60 bg-white/70 p-3 shadow-[0_16px_40px_-12px_rgba(219,39,119,0.35)] backdrop-blur-xl backdrop-saturate-150 md:hidden ${
            scrolled ? "top-[calc(100%+0.75rem)]" : "top-[calc(100%+0.5rem)]"
          }`}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-ink-soft transition hover:bg-blush-light hover:text-mauve"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-full bg-mauve px-5 py-3 text-center text-sm font-medium text-white"
          >
            Vamos conversar
          </a>
        </nav>
      )}
    </div>
  );
}
