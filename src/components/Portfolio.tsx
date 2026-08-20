interface Project {
  title: string;
  tag: string;
  description: string;
  images: [string, string] | [string, string, string];
}

const PROJECTS: Project[] = [
  {
    title: "Alyssa 2 Anos",
    tag: "Fotos espontâneas · Reels + momentos",
    description:
      "Cobertura completa de aniversário infantil, com fotos espontâneas e reels que capturaram cada detalhe da festa.",
    images: [
      "/img/portfolio/alyssa-1.jpg",
      "/img/portfolio/alyssa-2.jpg",
      "/img/portfolio/alyssa-3.jpg",
    ],
  },
  {
    title: "Chá Revelação",
    tag: "Reels geral · Trend",
    description:
      "Registro emotivo de um chá revelação, com edição em trend para valorizar o momento da descoberta.",
    images: ["/img/portfolio/cha-revelacao-1.jpg", "/img/portfolio/cha-revelacao-2.jpg"],
  },
  {
    title: "Márcia Regina Acessórios",
    tag: "Fotos · Reels",
    description:
      "Produção de fotos de produto e reels para uma marca de acessórios, com direção de imagem e still de detalhes.",
    images: [
      "/img/portfolio/marcia-regina-1.jpg",
      "/img/portfolio/marcia-regina-2.jpg",
      "/img/portfolio/marcia-regina-3.jpg",
    ],
  },
  {
    title: "Mueller Vibes",
    tag: "Reel Time",
    description:
      "Cobertura em tempo real do evento The Dance Space, no shopping Mueller, com stories dinâmicos ao vivo.",
    images: ["/img/portfolio/mueller-vibes-1.jpg", "/img/portfolio/mueller-vibes-2.jpg"],
  },
  {
    title: "Kalu",
    tag: "Fotos · Reels",
    description:
      "Ensaio fotográfico e reels de moda para a marca Kalu, com direção de still e cenas de produto.",
    images: ["/img/portfolio/kalu-1.jpg", "/img/portfolio/kalu-2.jpg"],
  },
  {
    title: "LNC Basketball",
    tag: "Reel Time",
    description:
      "Cobertura em tempo real do All Star Game da Liga Norte de Basketball, com stories dinâmicos e takes estratégicos para reels — a proposta era transportar os seguidores para dentro do evento.",
    images: ["/img/portfolio/lnc-basketball-1.jpg", "/img/portfolio/lnc-basketball-2.jpg"],
  },
];

export default function Portfolio() {
  return (
    <section id="trabalhos" className="bg-cream px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-mauve">
            Trabalhos
          </span>
          <h2 className="mt-3 font-display text-3xl italic text-ink sm:text-4xl">
            Experiências que já contei
          </h2>
          <p className="mt-4 text-ink-soft">
            Uma seleção de marcas e eventos que confiaram a mim o registro dos
            seus melhores momentos.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="group overflow-hidden rounded-3xl bg-paper shadow-sm transition hover:shadow-lg"
            >
              {p.images.length === 3 ? (
                <div className="grid grid-cols-3 grid-rows-2 gap-0.5 bg-white/40 p-0.5">
                  <img
                    src={p.images[0]}
                    alt={`${p.title} — ${p.description}`}
                    className="col-span-2 row-span-2 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <img
                    src={p.images[1]}
                    alt={`${p.title} — ${p.tag}`}
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                  <img
                    src={p.images[2]}
                    alt={`${p.title} — ${p.tag}`}
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-0.5 bg-white/40 p-0.5">
                  <img
                    src={p.images[0]}
                    alt={`${p.title} — ${p.description}`}
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                  />
                  <img
                    src={p.images[1]}
                    alt={`${p.title} — ${p.tag}`}
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                  {p.tag}
                </span>
                <h3 className="mt-2 font-display text-xl italic text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-ink-soft">{p.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
