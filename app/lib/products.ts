export type Package = {
  litros: number;
  label: string;
};

export type Product = {
  slug: string;
  nome: string;
  categoria: "Fachadas e Paredes" | "Lajes e Coberturas" | "Baldrames e Fundações" | "Reservatórios";
  resumo: string;
  descricao: string;
  destaque?: string;
  cor: "blue" | "red" | "yellow";
  /** m² cobertos por litro, em uma demão */
  rendimentoM2PorLitro: number;
  demaosRecomendadas: number;
  embalagens: Package[];
  caracteristicas: string[];
};

export const products: Product[] = [
  {
    slug: "lona-liquida-fachadas",
    nome: "Lona Líquida Fachadas",
    categoria: "Fachadas e Paredes",
    resumo: "Impermeabilizante base etanol para paredes externas e fachadas.",
    descricao:
      "Formulado para uso em paredes de alvenaria e fachadas expostas ao tempo. Forma uma membrana elástica que acompanha a movimentação da estrutura sem perder a estanqueidade, com secagem rápida e baixo odor por ser base etanol.",
    destaque: "Mais vendido",
    cor: "blue",
    rendimentoM2PorLitro: 3.5,
    demaosRecomendadas: 2,
    embalagens: [
      { litros: 3.6, label: "Galão 3,6L" },
      { litros: 18, label: "Balde 18L" },
    ],
    caracteristicas: [
      "Base etanol, baixo odor",
      "Elástico, acompanha trincas finas",
      "Resistente a UV e chuva",
      "Secagem ao toque em 2h",
    ],
  },
  {
    slug: "lona-liquida-baldrame",
    nome: "Lona Líquida Baldrame",
    categoria: "Baldrames e Fundações",
    resumo: "Formulação reforçada para baldrames, vigas baldrame e fundações.",
    descricao:
      "Alta espessura de película para bloquear a umidade ascendente do solo em baldrames e fundações antes do levantamento da alvenaria. Aplicação em rolo ou trincha, com excelente aderência em concreto e blocos de cimento.",
    destaque: "Indicado para fundações",
    cor: "red",
    rendimentoM2PorLitro: 2.2,
    demaosRecomendadas: 3,
    embalagens: [
      { litros: 3.6, label: "Galão 3,6L" },
      { litros: 18, label: "Balde 18L" },
    ],
    caracteristicas: [
      "Alta espessura de película",
      "Bloqueia umidade ascendente do solo",
      "Aderência em concreto e bloco de cimento",
      "Resistente a solos ácidos",
    ],
  },
  {
    slug: "lona-liquida-laje",
    nome: "Lona Líquida Laje",
    categoria: "Lajes e Coberturas",
    resumo: "Para lajes expostas e coberturas, com reforço contra raios UV.",
    descricao:
      "Desenvolvido para áreas horizontais sujeitas a acúmulo de água e exposição solar direta. Camada final com maior resistência a UV, reduzindo o ressecamento e o surgimento de fissuras ao longo dos anos.",
    cor: "yellow",
    rendimentoM2PorLitro: 2.8,
    demaosRecomendadas: 3,
    embalagens: [
      { litros: 3.6, label: "Galão 3,6L" },
      { litros: 18, label: "Balde 18L" },
    ],
    caracteristicas: [
      "Reforço contra raios UV",
      "Suporta acúmulo de água (poças)",
      "Superfície transitável após cura",
      "Reduz temperatura interna do ambiente",
    ],
  },
  {
    slug: "lona-liquida-caixa-dagua",
    nome: "Lona Líquida Caixa D'Água",
    categoria: "Reservatórios",
    resumo: "Atóxica, própria para reservatórios de água potável.",
    descricao:
      "Formulação atóxica após cura completa, indicada para impermeabilização interna de caixas d'água, cisternas e reservatórios de água potável, sem alterar cor, odor ou sabor da água.",
    cor: "blue",
    rendimentoM2PorLitro: 3.0,
    demaosRecomendadas: 2,
    embalagens: [{ litros: 3.6, label: "Galão 3,6L" }],
    caracteristicas: [
      "Atóxica após cura (contato com água potável)",
      "Não altera odor ou sabor da água",
      "Fácil limpeza e manutenção",
      "Aplicação interna e externa",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}
