export const SITE_CONFIG = {
  name: "Contabilidade Revoar",
  legalName: "Contabilidade Revoar",
  cnpj: "35.769.315/0001-82",
  foundedYear: 2021,
  url: "https://www.contabilidaderevoar.com.br",
  phoneDisplay: "(47) 9 9134-0911",
  phoneHref: "tel:+5547991340911",
  secondaryPhoneDisplay: "(47) 9 9923-5465",
  secondaryPhoneHref: "tel:+5547999235465",
  whatsappNumber: "5547991340911",
  email: "rafael@contabilidaderevoar.com.br",
  niboUrl: "https://passport.nibo.com.br/Account/Login",
  niboUrlIsPlaceholder: false,
  googleReviewsUrl: "https://share.google/yRKv8Md0VqvwhgjE0",
  googleRating: "5,0",
  googleReviewCount: 49,
  regionSummary: "Itajaí e Litoral Catarinense, SC",
  social: {
    instagram: {
      label: "@contabilidaderevoar",
      url: "https://www.instagram.com/contabilidaderevoar",
    },
    instagramPersonal: {
      label: "@rafaelrevoar",
      url: "https://www.instagram.com/rafaelrevoar",
    },
    linkedin: {
      label: "contabilidaderevoar",
      url: "https://www.linkedin.com/company/contabilidaderevoar",
    },
    facebook: {
      label: "revoarcontabilidade",
      url: "https://www.facebook.com/revoarcontabilidade",
    },
  },
} as const;

export function buildWhatsappUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export const WHATSAPP_LINKS = {
  geral: buildWhatsappUrl(
    "Olá, vim pelo site da Contabilidade Revoar e gostaria de falar com um contador."
  ),
  migracao: buildWhatsappUrl(
    "Olá, gostaria de entender como funciona a migração de contabilidade para a Revoar."
  ),
  abertura: buildWhatsappUrl(
    "Olá, quero abrir um CNPJ com apoio da Contabilidade Revoar."
  ),
  consultiva: buildWhatsappUrl(
    "Olá, tenho interesse na contabilidade consultiva da Revoar."
  ),
  financeira: buildWhatsappUrl(
    "Olá, gostaria de saber mais sobre a assessoria financeira da Revoar."
  ),
} as const;

export interface ServiceFront {
  code: string;
  title: string;
  summary: string;
  forWho: string;
  deliverables: string[];
  ctaLabel: string;
  whatsappHref: string;
}

export const SERVICE_FRONTS: ServiceFront[] = [
  {
    code: "01",
    title: "Contabilidade consultiva",
    summary:
      "Acompanhamento diário da legislação e dos seus números para você decidir com segurança.",
    forWho:
      "Empresários que precisam de leitura clara de impostos, regime tributário e resultados reais todo mês.",
    deliverables: [
      "Apuração fiscal e contábil com revisão diária das mudanças na legislação",
      "Análise periódica de enquadramento tributário para evitar pagamento a mais",
      "Reuniões presenciais ou online para ler os números da operação com você",
    ],
    ctaLabel: "Conversar sobre contabilidade consultiva",
    whatsappHref: WHATSAPP_LINKS.consultiva,
  },
  {
    code: "02",
    title: "Assessoria financeira",
    summary:
      "Clareza sobre caixa, margens e custos para sua empresa vender mais e reter lucro.",
    forWho:
      "Negócios em crescimento onde o faturamento sobe, mas falta visão real de quanto sobra no caixa.",
    deliverables: [
      "Organização do fluxo de caixa e conciliação financeira no aplicativo próprio",
      "Acompanhamento de margem, despesas fixas e ponto de equilíbrio",
      "Apoio direto para separar finanças da empresa e dos sócios",
    ],
    ctaLabel: "Conversar sobre assessoria financeira",
    whatsappHref: WHATSAPP_LINKS.financeira,
  },
  {
    code: "03",
    title: "Abertura de CNPJ",
    summary:
      "Estrutura societária e tributária correta desde o primeiro dia, sem burocracia.",
    forWho:
      "Quem vai tirar uma empresa do papel ou formalizar uma operação no Litoral Catarinense.",
    deliverables: [
      "Definição de CNAEs, natureza jurídica e melhor regime tributário inicial",
      "Protocolo completo de registro, inscrições e alvarás necessários",
      "Configuração inicial para emissão de notas fiscais e operação regular",
    ],
    ctaLabel: "Abrir meu CNPJ com a Revoar",
    whatsappHref: WHATSAPP_LINKS.abertura,
  },
  {
    code: "04",
    title: "Consultoria diária",
    summary:
      "Contato direto com quem conhece a sua empresa, sem abrir chamados ou esperar dias.",
    forWho:
      "Líderes que precisam tirar dúvidas rápidas sobre notas, contratações, contratos e decisões do dia.",
    deliverables: [
      "Atendimento próximo por WhatsApp e reuniões presenciais quando necessário",
      "Orientação prática sobre pró-labore, distribuição de lucros e folha",
      "Postura ativa dentro da rotina da empresa antes que um erro aconteça",
    ],
    ctaLabel: "Falar com um contador agora",
    whatsappHref: WHATSAPP_LINKS.geral,
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Contato inicial",
    description:
      "Conversamos de forma direta sobre o momento da sua empresa e o que hoje trava sua operação.",
  },
  {
    step: "02",
    title: "Documentação",
    description:
      "Nossa equipe coleta e organiza os documentos com você ou direto com seu contador anterior.",
  },
  {
    step: "03",
    title: "Pronto",
    description:
      "Sua empresa passa a operar com acompanhamento contábil e financeiro ativo no dia a dia.",
  },
] as const;

export const CITIES = [
  { name: "Itajaí", note: "Base regional e atendimento presencial" },
  { name: "Navegantes", note: "Atendimento presencial na empresa" },
  { name: "Balneário Camboriú", note: "Atendimento presencial na empresa" },
  { name: "Itapema", note: "Atendimento presencial na empresa" },
  { name: "Florianópolis", note: "Atendimento consultivo e presencial" },
  { name: "São José e região", note: "Grande Florianópolis" },
] as const;

export const GOOGLE_REVIEWS = [
  {
    id: "review-1",
    quote:
      "Nunca vi um atendimento tão próximo e tão especializado como o do Rafael, sempre muito atencioso e ágil em resolver todo tipo de questão, além da assessoria na gestão e vida financeira da empresa.",
    author: "STUDIO MOH",
    meta: "5 estrelas no Google",
  },
  {
    id: "review-2",
    quote:
      "Ótimo atendimento, com serviços personalizados de alto nível. Desde a abertura empresarial até a consultoria de rotina, a Revoar resolve os assuntos burocráticos com excelência.",
    author: "Caroline Lourenço",
    meta: "5 estrelas no Google",
  },
  {
    id: "review-3",
    quote:
      "Muito profissional e atencioso, me orientou em todas as minhas dúvidas com paciência e profissionalismo. Confio 100% em deixar a contabilidade do meu estúdio nas mãos dele.",
    author: "Thalissa Bechtold",
    meta: "5 estrelas no Google",
  },
  {
    id: "review-4",
    quote:
      "Excelência em tudo o que fazem, sem sombra de dúvidas o melhor da região. Minha empresa muito bem atendida e cumpre com os prazos estabelecidos.",
    author: "William De Souza Gomes",
    meta: "WM Elétrica · 5 estrelas no Google",
  },
  {
    id: "review-5",
    quote:
      "Atendimento muito profissional e eficaz. Fui atendido pelo Rafael em mais de uma situação e sempre foi muito prestativo, propondo soluções claras para cada caso.",
    author: "Fernando Rebêllo",
    meta: "5 estrelas no Google",
  },
  {
    id: "review-6",
    quote:
      "Rafael realiza um trabalho de excelência. Sua postura profissional e seu conhecimento fizeram a diferença na escolha do profissional para a demanda que precisei.",
    author: "Samanta Francez",
    meta: "5 estrelas no Google",
  },
  {
    id: "review-7",
    quote:
      "O atendimento da Revoar é disparado o melhor. Agradeço muito ao Rafa por tirar muitas dúvidas, descomplicar o contábil da minha empresa e estar sempre disposto a ajudar.",
    author: "Christiane Cabral",
    meta: "5 estrelas no Google",
  },
  {
    id: "review-8",
    quote:
      "Simplesmente surpreendente, atendimento extremamente qualificado. Com tanta qualidade e expertise fui obrigada a fechar o contrato com vocês.",
    author: "Ediane Romani",
    meta: "5 estrelas no Google",
  },
  {
    id: "review-9",
    quote:
      "Profissional muito bem preparado. Fez todo o processo de abertura do meu CNPJ com muita agilidade!",
    author: "Luisa Fernanda Berto",
    meta: "5 estrelas no Google",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Como funciona a troca de contabilidade na prática?",
    answer:
      "Depois da conversa inicial e da assinatura do contrato, assumimos todo o contato técnico com o seu contador atual. Buscamos balancetes, livros fiscais, folha e acessos para que a virada aconteça sem parar sua empresa.",
  },
  {
    question: "Preciso cobrar documentos do meu contador anterior?",
    answer:
      "Não. A Revoar faz a solicitação formal e o acompanhamento da entrega junto ao escritório anterior. Você não precisa intermediar essa conversa nem perder tempo cobrando arquivos.",
  },
  {
    question: "O atendimento é só online ou vocês vão até a empresa?",
    answer:
      "Atendemos presencialmente em Itajaí, Navegantes, Balneário Camboriú, Itapema, Florianópolis, São José e região, além de manter contato diário ágil por WhatsApp e reuniões por vídeo quando for mais prático.",
  },
  {
    question: "Como acompanho guias, documentos e números no dia a dia?",
    answer:
      "Todos os clientes têm acesso ao Espaço do Empresário pelo nosso aplicativo próprio. Por lá você consulta impostos, documentos contábeis, folha e informações financeiras de forma organizada, junto com o apoio direto da nossa equipe.",
  },
  {
    question: "Vocês também cuidam da abertura do primeiro CNPJ?",
    answer:
      "Sim. Orientamos desde a escolha do regime tributário e das atividades até o registro completo, para que sua empresa já comece estruturada para pagar o imposto correto e operar com tranquilidade.",
  },
] as const;
