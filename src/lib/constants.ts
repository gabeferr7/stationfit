export const SITE = {
  name: "StationFit",
  whatsappDisplay: "+55 31 3643-4599",
  whatsappNumber: "553136434599",
  address: {
    street: "Av. Amazonas, 687",
    neighborhood: "Centro",
    city: "Belo Horizonte - MG",
    full: "Av. Amazonas, 687 - Centro, Belo Horizonte - MG",
  },
  instagram: "https://instagram.com/stationfit",
  instagramHandle: "@stationfit",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Av.+Amazonas,+687,+Centro,+Belo+Horizonte+-+MG&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Av.+Amazonas,+687,+Centro,+Belo+Horizonte+-+MG",
};

export function buildWhatsappUrl(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MODALIDADES = [
  {
    slug: "musculacao",
    name: "Musculação",
    description:
      "Equipamentos modernos e treino personalizado para ganho de força, hipertrofia e condicionamento.",
    image: "/images/modalidade-musculacao.jpg",
  },
  {
    slug: "muay-thai",
    name: "Muay Thai",
    description:
      "A arte das oito armas. Técnica, autodefesa e queima calórica intensa com professores especializados.",
    image: "/images/modalidade-muaythai.jpg",
  },
  {
    slug: "fit-dance",
    name: "Fit Dance",
    description:
      "Coreografias energéticas ao som dos maiores hits. Diversão garantida enquanto você evolui.",
    image: "/images/modalidade-fitdance.jpg",
  },
  {
    slug: "ciclismo-indoor",
    name: "Ciclismo Indoor",
    description:
      "Aulas de spin bike com iluminação e trilha sonora envolvente para máxima performance cardiovascular.",
    image: "/images/modalidade-ciclismo.jpg",
  },
] as const;

export const DIFERENCIAIS = [
  {
    title: "Equipamentos modernos",
    description: "Máquinas de última geração para treinos mais eficientes e seguros.",
  },
  {
    title: "Ambiente climatizado",
    description: "Conforto térmico em todos os espaços, o ano inteiro.",
  },
  {
    title: "Professores qualificados",
    description: "Equipe capacitada acompanhando cada etapa da sua evolução.",
  },
  {
    title: "Atendimento personalizado",
    description: "Planos de treino ajustados aos seus objetivos e rotina.",
  },
  {
    title: "Estrutura completa",
    description: "Musculação, aulas coletivas, avaliação física e muito mais.",
  },
  {
    title: "Diversas modalidades",
    description: "Do treino de força à dança, você escolhe como se movimentar.",
  },
] as const;

export const GALLERY_IMAGES = [
  { src: "/images/gallery-1.jpg", alt: "Rack de halteres em ambiente escuro e moderno" },
  { src: "/images/gallery-2.jpg", alt: "Aluna realizando treino abdominal na StationFit" },
  { src: "/images/gallery-3.jpg", alt: "Treino de força em equipamento de musculação" },
  { src: "/images/gallery-4.jpg", alt: "Aluna em treino funcional com kettlebell" },
  { src: "/images/gallery-5.jpg", alt: "Aluno em barra fixa, treino de costas" },
  { src: "/images/gallery-6.jpg", alt: "Espaço amplo de cardio e musculação" },
  { src: "/images/gallery-7.jpg", alt: "Aula coletiva em grupo com barras" },
  { src: "/images/gallery-8.jpg", alt: "Luvas de boxe prontas para o treino de Muay Thai" },
] as const;

export const PLANS = [
  {
    id: "anual",
    name: "Anual",
    price: "129,90",
    installments: "12x",
    highlight: false,
    features: [
      "30 dias de pausa de plano",
      "Horário livre (musculação e coletivas)",
      "12 meses de duração",
      "Sem multa para cancelar, apenas 45 dias de aviso",
    ],
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "134,90",
    installments: "3x",
    highlight: true,
    features: [
      "Horário livre (musculação e coletivas)",
      "3 meses de duração com dias corridos",
      "Ideal para quem quer testar a rotina",
    ],
  },
  {
    id: "mensal",
    name: "Mensal",
    price: "149,90",
    priceCash: "139,90",
    installments: null,
    highlight: false,
    features: [
      "30 dias corridos",
      "Horário livre (musculação e coletivas)",
      "Sem fidelidade",
      "7% de desconto pagando em dinheiro",
    ],
  },
  {
    id: "circuito-novo",
    name: "Circuito Aluno Novo",
    price: "99,90",
    installments: null,
    highlight: false,
    features: [
      "Cadastro e licença no app",
      "Avaliação física de brinde",
      "2 dias de treino acompanhado individualmente",
    ],
  },
] as const;

export const AULAS_COLETIVAS = [
  { name: "Ritbox", schedule: "Terça: 19:35h e Sexta: 18h" },
  { name: "Bike Indoor", schedule: "Segunda, quarta e sexta: 18:40h" },
  { name: "Muay Thai", schedule: "Terça e quinta: 07:00h · Seg, qua e sex: 18:40h" },
  { name: "Ritmos", schedule: "Terça e quinta: 06:15h · Seg e qua: 18h e 19:40h" },
  { name: "Funcional", schedule: "Seg e qua: 06:15h · Ter e qui: 18:45h · Sex: 7h (Abdominal)" },
  { name: "Jump", schedule: "Seg e qua: 07:00h · Sexta: 6:20h · Ter e qui: 18h" },
] as const;

export const WEEKLY_SCHEDULE = {
  hours: ["6:15h", "7:00h", "18:00h", "18:40h", "19:35h"],
  days: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"],
  rows: [
    ["Funcional", "Ritmos", "Funcional", "Ritmos", "Jump"],
    ["Jump", "Muay Thai", "Jump", "Muay Thai", "Abdominal"],
    ["Ritmos", "Jump", "Ritmos", "Jump", "Ritbox"],
    ["Muay Thai, Bike Indoor", "Funcional", "Muay Thai, Bike Indoor", "Funcional", "Muay Thai, Bike Indoor"],
    ["Ritmos", "Ritbox", "Ritmos", "-", "-"],
  ],
} as const;

export const OPENING_HOURS = [
  { label: "Segunda a Sexta", time: "05:30 às 22:30" },
  { label: "Sábado", time: "08:00 às 16:00" },
  { label: "Domingo", time: "09:00 às 13:00" },
] as const;

export const TESTIMONIALS = [
  {
    name: "Marina Alves",
    role: "Aluna de Musculação",
    quote:
      "Troquei de academia e foi a melhor decisão. Estrutura impecável e professores que realmente acompanham minha evolução.",
    rating: 5,
  },
  {
    name: "Rafael Torres",
    role: "Aluno de Muay Thai",
    quote:
      "O nível técnico das aulas de Muay Thai é surpreendente. Em poucos meses já senti diferença no condicionamento e na confiança.",
    rating: 5,
  },
  {
    name: "Camila Duarte",
    role: "Aluna de Fit Dance",
    quote:
      "As aulas de Fit Dance são o melhor horário da minha semana. Energia contagiante e um ambiente muito acolhedor.",
    rating: 5,
  },
  {
    name: "Bruno Mendes",
    role: "Aluno de Ciclismo Indoor",
    quote:
      "Estrutura de altíssimo nível, muito acima da média das academias da região central. Recomendo de olhos fechados.",
    rating: 5,
  },
] as const;

export const NAV_LINKS = [
  { href: "#modalidades", label: "Modalidades" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#galeria", label: "Galeria" },
  { href: "#planos", label: "Planos" },
  { href: "#horarios", label: "Horários" },
  { href: "#localizacao", label: "Localização" },
] as const;
