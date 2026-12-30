export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Protensão", href: "#protensao" },
  { label: "Serviços", href: "#servicos" },
  { label: "Vantagens", href: "#vantagens" },
  { label: "Obras", href: "#obras" },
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
    title: "Fornecimento dos Acessórios de Ancoragens",
    description:
      "Acessórios necessários para ancoragens ativas e passivas.",
    iconName: "package-check",
  },
  {
    id: "montagem-cabos",
    number: "02",
    title: "Montagem e Posicionamento de Cabos",
    description:
      "Instalação precisa das cordoalhas na fôrma seguindo rigorosamente o traçado em conformidade com as cotas do projeto estrutural fornecido.",
    iconName: "ruler",
  },
  {
    id: "protensao-alongamento",
    number: "03",
    title: "Protensão e Alongamento",
    description:
      "Tensionamento controlado é executado após os resultados obtidos de laboratório da resistência do concreto estarem compatíveis com os valores especificados em projeto.",
    iconName: "gauge",
  },
  {
    id: "corte-grauteamento",
    number: "04",
    title: "Corte de Pontas e Grauteamento",
    description:
      "Acabamento final das ancoragens ativas com corte técnico das sobras de cordoalhas, colocação de graxa anticorrosiva e preenchimento dos nichos com graute tix.",
    iconName: "scissors",
  },
  {
    id: "equipamentos-protensao",
    number: "05",
    title: "Equipamentos de Protensão",
    description:
      "Disponibilização de conjuntos completos de macacos, bombas hidráulicas-elétricas com manutenção e calibração em dia.",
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
  iconName: "zap" | "maximize-2" | "trending-down";
}

export const ADVANTAGES_LIST: readonly AdvantageItem[] = [
  {
    title: "Desforma mais rápida",
    description:
      "Permite retirar as fôrmas e escoramentos em menos tempo (no ato da protensão), otimizando o giro de equipamentos e a produtividade da obra.",
    metricTag: "Giro de Fôrmas",
    iconName: "zap",
  },
  {
    title: "Vãos maiores e menos pilares",
    description:
      "Liberdade arquitetônica e melhor aproveitamento de garagens e plantas livres.",
    metricTag: "Esbeltez Estrutural",
    iconName: "maximize-2",
  },
  {
    title: "Economia de materiais",
    description:
      "Menor consumo global de aço passivo (convencional), volume de concreto e de fôrma.",
    metricTag: "Eficiência Direta",
    iconName: "trending-down",
  },
];

export interface GalleryPhoto {
  src: string;
  alt: string;
  title: string;
  /** Localização padronizada na 2ª linha: "Bairro, Cidade - UF". */
  location?: string;
  /** Legenda exibida apenas ao expandir a foto no modal (lightbox). */
  overlayCaption?: string;
  /** Descrição opcional exibida abaixo da foto (quando aplicável). */
  caption?: string;
  tag: string;
}

export const FEATURED_WORK = {
  title: "Galeria de Arte Maraçani França",
  location: "Piedade, Jaboatão dos Guararapes - PE",
  scope:
    "Execução de protensão com cordoalhas engraxadas em laje nervurada.",
  photos: [
    {
      src: "/images/obra-galeria-1.jpg",
      alt: "Galeria de Arte Maraçani França — montagem das cordoalhas em Piedade, Jaboatão dos Guararapes - PE.",
      title: "Galeria de Arte Maraçani França",
      location: "Piedade, Jaboatão dos Guararapes - PE",
      overlayCaption:
        "Galeria de Arte Maraçani França — Montagem das cordoalhas (Piedade, Jaboatão dos Guararapes - PE).",
      tag: "Montagem de Cordoalhas",
    },
    {
      src: "/images/obra-galeria-2.jpg",
      alt: "Galeria de Arte Maraçani França — concretagem da laje em Piedade, Jaboatão dos Guararapes - PE.",
      title: "Galeria de Arte Maraçani França",
      location: "Piedade, Jaboatão dos Guararapes - PE",
      overlayCaption:
        "Galeria de Arte Maraçani França — Concretagem da laje (Piedade, Jaboatão dos Guararapes - PE).",
      tag: "Acompanhamento de Concretagem",
    },
  ] satisfies readonly GalleryPhoto[],
};

/**
 * Galeria de outras obras executadas e comparativo técnico.
 *
 * NOTA PARA ATUALIZAÇÕES FUTURAS DO CLIENTE:
 * - Para adicionar novas fotos de obras enviadas pelo cliente:
 *   1. Salve a imagem em `public/images/<nome-do-arquivo>.jpg`.
 *   2. Adicione um novo objeto `GalleryPhoto` nesta lista com `src`, `alt`, `title`, `location`, `overlayCaption` e `tag`.
 * - Figura 3 ("Desempenho Sem Fissuras"):
 *   Quando o cliente enviar a ilustração atualizada (legível, com representação da curva côncava para baixo),
 *   substitua o arquivo `public/images/comparativo-viga-protensao.jpg` (ou atualize o campo `src` abaixo).
 */
export const APPLICATION_SHOWCASE: readonly GalleryPhoto[] = [
  {
    src: "/images/casas-com-protensao.jpg",
    alt: "Residência em Serra Negra, Bezerros - PE — montagem das cordoalhas.",
    title: "Residência",
    location: "Serra Negra, Bezerros - PE",
    overlayCaption:
      "Residência — Montagem das cordoalhas (Serra Negra, Bezerros - PE).",
    tag: "Residencial",
  },
  {
    src: "/images/obra-alphaville-recife.jpg",
    alt: "Residência em Alphaville, Jaboatão dos Guararapes - PE — montagem das cordoalhas.",
    title: "Residência",
    location: "Alphaville, Jaboatão dos Guararapes - PE",
    overlayCaption:
      "Residência — Montagem das cordoalhas (Alphaville, Jaboatão dos Guararapes - PE).",
    tag: "Residencial",
  },
  {
    src: "/images/obra-concretagem-adaucto-jose-de-melo.jpg",
    alt: "Equipe Protenmix em concretagem da laje do Edifício Adaucto José de Melo, Rua do Progresso nº 210, Soledade, Recife - PE.",
    title: "Edifício Adaucto José de Melo",
    location: "Soledade, Recife - PE",
    overlayCaption:
      "Edifício Adaucto José de Melo — Rua do Progresso, nº 210, Soledade, Recife - PE (Concretagem da laje).",
    tag: "Concretagem",
  },
  {
    src: "/images/obra-edificio-adaucto-jose-de-melo.jpg",
    alt: "Edifício Adaucto José de Melo, Rua do Progresso nº 210, Soledade, Recife - PE, executado pela Protenmix Engenharia.",
    title: "Edifício Adaucto José de Melo",
    location: "Soledade, Recife - PE",
    overlayCaption:
      "Edifício Adaucto José de Melo — Rua do Progresso, nº 210, Soledade, Recife - PE (Concluído).",
    tag: "Concluído",
  },
  {
    src: "/images/obra-argo-smart-flats-porto-de-galinhas.jpg",
    alt: "Argo Smart Flats em Porto de Galinhas, Ipojuca - PE.",
    title: "Argo Smart Flats",
    location: "Porto de Galinhas, Ipojuca - PE",
    overlayCaption: "Argo Smart Flats — Porto de Galinhas, Ipojuca - PE.",
    tag: "Em construção",
  },
  // TODO(cliente): Substituir imagem da Figura 3 ("Desempenho Sem Fissuras")
  // quando o cliente fornecer a versão legível com a curva côncava para baixo.
  {
    src: "/images/comparativo-viga-protensao.svg",
    alt: "Comparativo estrutural entre viga de concreto simples, concreto armado convencional e viga com protensão sem ruptura ou fissura",
    title: "Desempenho Sem Fissuras",
    tag: "Comportamento Estrutural",
  },
];
