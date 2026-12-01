export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Protensão", href: "#protensao" },
  { label: "Serviços", href: "#servicos" },
  { label: "Vantagens", href: "#vantagens" },
  { label: "Obra em Destaque", href: "#obras" },
  { label: "Orçamento", href: "#orcamento" },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName:
    | "package-check"
    | "ruler"
    | "gauge"
    | "scissors"
    | "wrench"
    | "hard-hat";
}

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    id: "fornecimento-insumos",
    number: "01",
    title: "Fornecimento de Materiais e Insumos",
    description:
      "Todos os acessórios certificados necessários para ancoragens ativas e passivas, entregues com rastreabilidade técnica para a obra.",
    iconName: "package-check",
  },
  {
    id: "montagem-cabos",
    number: "02",
    title: "Montagem e Posicionamento de Cabos",
    description:
      "Instalação precisa das cordoalhas na fôrma seguindo rigorosamente o traçado, as cadeirinhas e as cotas do projeto estrutural fornecido.",
    iconName: "ruler",
  },
  {
    id: "protensao-alongamento",
    number: "03",
    title: "Protensão e Alongamento",
    description:
      "Tensionamento controlado após a concretagem com macacos hidráulicos calibrados e aferidos, com emissão de relatórios técnicos de alongamento.",
    iconName: "gauge",
  },
  {
    id: "corte-grauteamento",
    number: "04",
    title: "Corte de Pontas e Grauteamento",
    description:
      "Acabamento final das ancoragens com corte técnico das sobras de cordoalhas, vedação protetora e preenchimento dos nichos com graute.",
    iconName: "scissors",
  },
  {
    id: "equipamentos-protensao",
    number: "05",
    title: "Equipamentos de Protensão",
    description:
      "Conjuntos completos de macacos hidráulicos e bombas elétricas de alta precisão com manutenção preventiva e certificados de calibração em dia.",
    iconName: "wrench",
  },
  {
    id: "apoio-tecnico",
    number: "06",
    title: "Apoio Técnico em Obra",
    description:
      "Acompanhamento especializado junto à engenharia da construtora para otimizar o cronograma de concretagem, desforma e retirada do escoramento.",
    iconName: "hard-hat",
  },
];

export interface AdvantageItem {
  title: string;
  description: string;
  metricTag: string;
  iconName:
    | "zap"
    | "maximize-2"
    | "layers"
    | "trending-down"
    | "sparkles"
    | "shield-check";
}

export const ADVANTAGES_LIST: readonly AdvantageItem[] = [
  {
    title: "Desforma mais rápida",
    description:
      "Retirada antecipada das fôrmas, acelerando o giro de equipamentos e o cronograma da obra.",
    metricTag: "Giro de Fôrmas",
    iconName: "zap",
  },
  {
    title: "Vãos maiores e menos pilares",
    description:
      "Liberdade arquitetônica e melhor aproveitamento de garagens e plantas livres.",
    metricTag: "Amplitude Estrutural",
    iconName: "maximize-2",
  },
  {
    title: "Lajes mais esbeltas e leves",
    description:
      "Redução da espessura da laje e do peso próprio, aliviando cargas nas fundações.",
    metricTag: "Menor Peso Próprio",
    iconName: "layers",
  },
  {
    title: "Economia de materiais",
    description:
      "Menor consumo global de aço passivo, volume de concreto e madeira de fôrma.",
    metricTag: "Eficiência Direta",
    iconName: "trending-down",
  },
  {
    title: "Canteiro limpo e organizado",
    description:
      "Cabos entregues prontos para montagem, reduzindo perdas, entulho e retrabalho.",
    metricTag: "Produtividade",
    iconName: "sparkles",
  },
  {
    title: "Alta durabilidade",
    description:
      "Dupla proteção (graxa especial + capa de PEAD) que blinda o aço contra corrosão e evita fissuras.",
    metricTag: "Proteção Dupla PEAD",
    iconName: "shield-check",
  },
];

export interface GalleryPhoto {
  src: string;
  alt: string;
  title: string;
  caption: string;
  tag: string;
}

export const FEATURED_WORK = {
  title: "Galeria de Arte Maraçani França",
  location: "Piedade — Jaboatão dos Guararapes, PE",
  scope:
    "Execução de protensão com cordoalhas engraxadas em laje nervurada.",
  badges: [
    "Laje Nervurada Protendida",
    "Cordoalhas Engraxadas PEAD",
    "Execução em Canteiro",
  ],
  photos: [
    {
      src: "/images/obra-galeria-1.jpg",
      alt: "Equipe da Protenmix Engenharia na montagem e conferência das cordoalhas engraxadas azuis em laje nervurada da Galeria de Arte Maraçani França — Piedade, Jaboatão dos Guararapes - PE",
      title: "Galeria de Arte Maraçani França — Montagem e Conferência",
      caption:
        "Equipe técnica da Protenmix em campo posicionando e conferindo as cordoalhas engraxadas revestidas em PEAD azul nas nervuras da laje em Piedade, Jaboatão dos Guararapes - PE.",
      tag: "Montagem de Cordoalhas",
    },
    {
      src: "/images/obra-galeria-2.jpg",
      alt: "Execução e concretagem bombeada da laje nervurada protendida na Galeria de Arte Maraçani França em Piedade — Jaboatão dos Guararapes, PE",
      title: "Galeria de Arte Maraçani França — Etapa de Concretagem",
      caption:
        "Acompanhamento técnico durante o lançamento de concreto bombeado sobre a laje nervurada protendida na Galeria de Arte Maraçani França (Piedade — Jaboatão dos Guararapes).",
      tag: "Acompanhamento de Concretagem",
    },
  ] satisfies readonly GalleryPhoto[],
};

export const APPLICATION_SHOWCASE: readonly GalleryPhoto[] = [
  {
    src: "/images/casas-com-protensao.jpg",
    alt: "Obra residencial em Serra Negra, Bezerros - Pernambuco, executada com laje nervurada e sistema de protensão pela Protenmix Engenharia",
    title: "Residência em Serra Negra — Bezerros, PE",
    caption:
      "Execução real em casa de alto padrão em Serra Negra, Bezerros (PE): laje protendida esbelta que viabiliza grandes vãos livres, balanços arrojados e integração com a paisagem.",
    tag: "Serra Negra — Bezerros, PE",
  },
  {
    src: "/images/obra-alphaville-recife.jpg",
    alt: "Equipe técnica executando a montagem de cordoalhas engraxadas em laje na obra Residencial Alphaville Recife",
    title: "Residencial Alphaville Recife",
    caption:
      "Equipe técnica em campo na montagem e posicionamento das cordoalhas engraxadas em laje residencial de alto padrão no Alphaville Recife.",
    tag: "Alphaville — Recife, PE",
  },
  {
    src: "/images/piso-industrial-protendido.jpg",
    alt: "Sistema de piso industrial protendido com malha de cordoalhas engraxadas para galpões e centros logísticos",
    title: "Pisos Industriais Protendidos",
    caption:
      "Economia a curto e longo prazo em galpões e centros logísticos, com elevada capacidade de carga e drástica redução de juntas e manutenção.",
    tag: "Galpões & Logística",
  },
  {
    src: "/images/comparativo-viga-protensao.jpg",
    alt: "Comparativo estrutural entre viga de concreto simples, concreto armado convencional e viga com protensão sem ruptura ou fissura",
    title: "Desempenho Sem Fissuras",
    caption:
      "A compressão ativa aplicada pelas cordoalhas combate esforços de tração, eliminando fissurações e flechas excessivas na estrutura.",
    tag: "Comportamento Estrutural",
  },
];
