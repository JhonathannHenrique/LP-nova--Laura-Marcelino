// Fonte única dos fatos do negócio e das perguntas frequentes.
// A seção de perguntas da página e a ficha do Google (JSON-LD, gerada no
// build por scripts/prerender.mjs) leem daqui, então elas nunca ficam
// diferentes. Se mudar um texto aqui, confira também public/llms.txt
// (o build avisa se alguma pergunta não estiver igual lá).

export const SITE_URL = "https://lauramarcelino.com.br/";

export const NEGOCIO = {
  nome: "Laura Marcelino - Social Media e Storymaker",
  cidade: "Joinville/SC",
  regiao: "Joinville e região",
  whatsapp: "(47) 99292-4525",
  whatsappLink: "https://wa.me/5547992924525",
  telefone: "+5547992924525",
  email: "lauramarcelino936@gmail.com",
  instagram: "https://instagram.com/laura_marcelino_",
  instagramArroba: "@laura_marcelino_",
  linkedin: "https://www.linkedin.com/in/laura-marcelino-7b325231b/",
  pagamento: "PIX, Cartão, Transferência e Dinheiro",
};

// Tem que ser idêntica à <meta name="description"> do index.html
// (o build confere).
export const DESCRICAO =
  "Social media em Joinville/SC: captação e edição de vídeos, roteiros, trends e postagens em todas as redes. Peça seu orçamento gratuito pelo WhatsApp.";

export const SERVICOS = [
  "Gravação e captação de vídeo",
  "Edição de vídeo",
  "Planejamento de roteiros",
  "Planejamento de engajamento e trends do momento",
  "Postagens em todas as redes sociais",
  "Curadoria de perfil",
  "Posicionamento de marca e pessoal",
  "Tráfego pago estratégico",
];

export interface Pergunta {
  pergunta: string;
  resposta: string;
}

export const PERGUNTAS: Pergunta[] = [
  {
    pergunta: "Quanto custa o serviço de social media em Joinville/SC?",
    resposta:
      "O orçamento é gratuito e feito pelo WhatsApp: me conta o que você precisa e eu te respondo com o valor para o seu projeto. Aceito PIX, cartão, transferência e dinheiro.",
  },
  {
    pergunta: "Como funciona o atendimento?",
    resposta:
      "É só me chamar no WhatsApp. Eu entendo o que você precisa e começamos juntos a construir a sua presença digital.",
  },
  {
    pergunta: "Quanto tempo leva para os conteúdos ficarem prontos?",
    resposta:
      "O atendimento é na hora e, em média, os conteúdos ficam prontos em 1 dia útil, com uma entrega rápida e organizada.",
  },
  {
    pergunta: "Quais regiões você atende?",
    resposta:
      "Atendo Joinville/SC e região, tanto na gestão das redes quanto nas gravações e captações de vídeo.",
  },
  {
    pergunta: "Para quem é o seu trabalho?",
    resposta:
      "Para qualquer pessoa ou marca que queira vídeos bem feitos e redes sociais mais fortes. O foco é sempre a estratégia para alavancar as visualizações e trazer novos públicos para o seu perfil.",
  },
  {
    pergunta: "Quais serviços você oferece?",
    resposta:
      "Gravação e captação, edição de vídeo, planejamento de roteiros, planejamento de engajamento e trends do momento, postagens em todas as redes sociais, curadoria de perfil, posicionamento de marca e pessoal e tráfego pago estratégico. Também faço a cobertura de eventos com o Reel Time, os stories em tempo real.",
  },
  {
    pergunta: "Por que escolher a Laura Marcelino como social media?",
    resposta:
      "Porque eu trabalho com estratégia para alavancar as visualizações nas redes sociais, entrego os conteúdos de forma rápida e organizada e tenho foco total em engajar e trazer novos públicos para a sua marca.",
  },
  {
    pergunta: "Como peço um orçamento?",
    resposta:
      "Pelo WhatsApp (47) 99292-4525 ou pelo Instagram @laura_marcelino_. O orçamento é gratuito e o atendimento é na hora.",
  },
];

// Ficha do negócio para o Google e as IAs (schema.org).
export function fichaDoNegocio() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}#negocio`,
        name: NEGOCIO.nome,
        alternateName: "Laura Marcelino",
        url: SITE_URL,
        image: `${SITE_URL}og-image.jpg`,
        description: DESCRICAO,
        telephone: NEGOCIO.telefone,
        email: NEGOCIO.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Joinville",
          addressRegion: "SC",
          addressCountry: "BR",
        },
        areaServed: [
          { "@type": "City", name: "Joinville" },
          { "@type": "Place", name: NEGOCIO.regiao },
        ],
        knowsAbout: [
          "social media",
          "captações",
          "edições de vídeo",
          "real time",
          "Reel Time (stories em tempo real)",
          "storymaker",
        ],
        audience: {
          "@type": "Audience",
          audienceType:
            "Pessoas e marcas em geral, principalmente quem busca vídeos e social media",
        },
        founder: { "@id": `${SITE_URL}#person` },
        sameAs: [NEGOCIO.instagram, NEGOCIO.linkedin],
        paymentAccepted: NEGOCIO.pagamento,
        makesOffer: [
          {
            name: "Social Media",
            description:
              "Planejamento estratégico de conteúdo, gestão de calendário editorial, criação de artes e textos, gravação e edição de reels, análise de métricas.",
          },
          ...SERVICOS.map((name) => ({ name })),
          {
            name: "Storymaker / Cobertura de Eventos",
            description:
              "Cobertura de eventos como casamentos, aniversários, lançamentos e encontros corporativos, com Reel Time (stories em tempo real) e conteúdo pós-evento.",
          },
        ].map((servico) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            ...servico,
            areaServed: NEGOCIO.cidade,
          },
        })),
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}#person`,
        name: "Laura Marcelino",
        url: SITE_URL,
        image: `${SITE_URL}og-image.jpg`,
        jobTitle: "Social Media & Storymaker",
        description:
          "Estudante de Publicidade e Propaganda na IELUSC e Social Media em Joinville/SC, especializada em vídeo, planejamento de conteúdo e cobertura de eventos em tempo real (Reel Time).",
        worksFor: { "@id": `${SITE_URL}#negocio` },
        sameAs: [NEGOCIO.instagram, NEGOCIO.linkedin],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}#perguntas`,
        mainEntity: PERGUNTAS.map(({ pergunta, resposta }) => ({
          "@type": "Question",
          name: pergunta,
          acceptedAnswer: { "@type": "Answer", text: resposta },
        })),
      },
    ],
  };
}
