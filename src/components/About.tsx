export default function About() {
  return (
    <section id="sobre" className="bg-cream px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-blush-light" />
          <img
            src="/img/laura-about.jpg"
            alt="Laura Marcelino registrando um evento"
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-mauve">
            Quem sou
          </span>
          <h2 className="mt-3 font-display text-3xl italic text-ink sm:text-4xl">
            Comunicação, criatividade e conexão
          </h2>
          <div className="mt-6 space-y-4 text-ink-soft">
            <p>
              Sou estudante do terceiro ano de Publicidade e Propaganda na
              faculdade IELUSC, tenho 20 anos e trabalho como Social Media.
            </p>
            <p>
              Sou apaixonada por comunicação e por tudo o que envolve
              criatividade, conexão e expressão.
            </p>
            <p>
              Acredito no poder das ideias e adoro transformar conceitos em
              conteúdos que geram impacto.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
