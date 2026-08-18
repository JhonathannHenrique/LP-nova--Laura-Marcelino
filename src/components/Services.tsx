import {
  CalendarDays,
  Clapperboard,
  LineChart,
  Palette,
  Radio,
  Video,
} from "lucide-react";

const SOCIAL_MEDIA_ITEMS = [
  { icon: Palette, text: "Criação de artes e textos alinhados com sua identidade" },
  { icon: CalendarDays, text: "Gestão de calendário editorial" },
  { icon: Video, text: "Gravação e edição de vídeos para feed e reels" },
  { icon: LineChart, text: "Planejamento estratégico de conteúdo" },
  { icon: Radio, text: "Reel Time (Stories em tempo real)" },
  { icon: LineChart, text: "Análise de desempenho e métricas para tomada de decisão" },
];

const STORYMAKER_ITEMS = [
  {
    icon: Radio,
    title: "Reel Time",
    text: "Captação e postagem instantânea nos stories, garantindo que o público acompanhe os melhores momentos à medida que acontecem.",
  },
  {
    icon: Clapperboard,
    title: "Conteúdo pós-evento",
    text: "Produção de vídeos para feed e reels, com edição criativa e estratégica, perfeitos para gerar engajamento e valorizar ainda mais a experiência vivida.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="bg-paper px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-mauve">
            Serviços
          </span>
          <h2 className="mt-3 font-display text-3xl italic text-ink sm:text-4xl">
            Do planejamento ao momento real
          </h2>
          <p className="mt-4 text-ink-soft">
            Dois jeitos de contar a sua história: com estratégia contínua nas
            redes ou com a cobertura viva dos seus eventos mais importantes.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Social Media */}
          <div className="rounded-3xl bg-cream p-8 shadow-sm sm:p-10">
            <h3 className="font-display text-2xl italic text-mauve">
              Social Media
            </h3>
            <p className="mt-3 text-sm text-ink-soft">
              Meu trabalho vai muito além de postar conteúdos. Atuo
              estrategicamente para fortalecer a presença digital da sua
              marca com um planejamento completo e personalizado.
            </p>
            <ul className="mt-6 space-y-4">
              {SOCIAL_MEDIA_ITEMS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-blush-light text-mauve">
                    <Icon size={16} strokeWidth={2} />
                  </span>
                  <span className="text-sm text-ink-soft">{text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-soft">
              Tudo isso com foco em gerar conexão real com seu público,
              aumentar seu engajamento e posicionar sua marca de forma
              profissional nas redes sociais.
            </p>
          </div>

          {/* Storymaker */}
          <div className="rounded-3xl bg-mauve p-8 text-cream shadow-sm sm:p-10">
            <h3 className="font-display text-2xl italic">Storymaker</h3>
            <p className="mt-3 text-sm text-cream/85">
              Minha missão é transformar momentos em experiências visuais
              autênticas e envolventes. Faço a cobertura de eventos como
              casamentos, aniversários, lançamentos e encontros corporativos,
              registrando os bastidores e os detalhes de forma criativa.
            </p>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-cream/70">
              Durante o evento, duas formas de entrega
            </p>
            <ul className="mt-4 space-y-5">
              {STORYMAKER_ITEMS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-cream/15 text-cream">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-cream/85">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm text-cream/85">
              Cada cobertura é pensada para contar uma história com leveza,
              emoção e identidade, seja em tempo real ou com uma curadoria
              mais elaborada para o pós.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
