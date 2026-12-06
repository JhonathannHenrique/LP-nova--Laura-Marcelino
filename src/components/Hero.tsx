import OrbitPhoto from "./OrbitPhoto";

const ORBIT_IMAGES = [
  "/img/orbit/orbit-1.jpg",
  "/img/orbit/orbit-2.jpg",
  "/img/orbit/orbit-3.jpg",
  "/img/orbit/orbit-4.jpg",
  "/img/orbit/orbit-5.jpg",
  "/img/orbit/orbit-6.jpg",
];

const ORBIT_TILTS = [-6, 4, -3, 5, -5, 3];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-cream px-6 pt-20 pb-12 sm:pt-24 sm:pb-16"
    >
      {/* soft ambient glow, same pink used on the current site */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(219,39,119,0.10) 0%, rgba(219,39,119,0.05) 45%, rgba(219,39,119,0) 70%)",
        }}
      />

      <div className="orbit-stage fade-up">
        <div className="orbit-ring orbit-ring--spin">
          {ORBIT_IMAGES.map((src, i) => (
            <OrbitPhoto
              key={src}
              src={src}
              alt={`Cobertura de evento por Laura Marcelino, Social Media e Storymaker em Joinville/SC — foto ${
                i + 1
              }`}
              angle={i * 60 + 30}
              tilt={ORBIT_TILTS[i]}
            />
          ))}
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
          <h1 className="flex flex-col items-center">
            <span className="mb-2 text-[10px] font-medium uppercase tracking-[0.3em] text-mauve sm:mb-3 sm:text-[11px] sm:tracking-[0.35em]">
              Social Media &amp; Storymaker
            </span>{" "}
            <span className="font-display text-[11vw] italic leading-[0.95] text-ink sm:text-6xl md:text-7xl">
              Laura <br />
              Marcelino
            </span>{" "}
            <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.3em] text-mauve sm:mt-3 sm:text-[11px] sm:tracking-[0.35em]">
              em Joinville/SC
            </span>
          </h1>
        </div>
      </div>

      <p className="fade-up mt-10 max-w-xl text-center text-sm text-ink-soft sm:text-base">
        Sou social media e storymaker em Joinville/SC e transformo ideias em
        conteúdo com leveza, emoção e identidade. Da captação à edição de
        vídeo, do roteiro às trends, cuido das redes de pessoas e marcas que
        querem mais visualizações e novos públicos. Atendo Joinville e região,
        com orçamento gratuito pelo WhatsApp.
      </p>

      <div className="fade-up mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#contato"
          className="rounded-full bg-mauve px-7 py-3 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(164,121,136,0.6)] transition hover:bg-mauve-dark"
        >
          Fale comigo
        </a>
        <a
          href="#trabalhos"
          className="rounded-full border border-mauve/30 px-7 py-3 text-sm font-medium text-ink transition hover:border-mauve hover:bg-blush-light"
        >
          Conheça meus trabalhos
        </a>
      </div>
    </section>
  );
}
