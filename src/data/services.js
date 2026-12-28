export const CONTACT = {
  brand: 'Delaware Informática',
  phoneDisplay: '(83) 98786-5353',
  whatsappNumber: '5583987865353',
  instagramUrl: 'https://www.instagram.com/delaware_informatica/',
  instagramHandle: '@delaware_informatica',
  baseNeighborhood: 'Miramar, João Pessoa - PB',
  googleUrl: 'https://share.google/3ZbcZN9QHfXjuj5Cp',
  homeFee: 60,
  warrantyRange: '3 a 6 meses',
};

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encoded}`;
}

export function getOperatingStatus(now = new Date()) {
  const brt = new Date(now.toLocaleString('en-US', { timeZone: 'America/Fortaleza' }));
  const day = brt.getDay(); // 0=Dom, 1=Seg ... 6=Sab
  const mins = brt.getHours() * 60 + brt.getMinutes();

  if (day >= 1 && day <= 5 && mins >= 8 * 60 && mins < 18 * 60) {
    return {
      isOpen: true,
      isUrgencyOnly: false,
      shortLabel: 'Atendendo agora',
      detailLabel: 'Fecha às 18h · Miramar e domicílio',
    };
  }

  if (day === 6 && mins >= 8 * 60 && mins < 13 * 60) {
    return {
      isOpen: true,
      isUrgencyOnly: false,
      shortLabel: 'Atendendo agora',
      detailLabel: 'Fecha às 13h · Miramar e domicílio',
    };
  }

  return {
    isOpen: true,
    isUrgencyOnly: true,
    shortLabel: 'Plantão 24h p/ urgências',
    detailLabel: 'Atendimento normal às 08h · Urgências via WhatsApp',
  };
}

// Só mostramos preço nos serviços de entrada; nos demais, orçamento pelo WhatsApp.
export function getPriceLabel(service) {
  if (service.price === 0) return 'Diagnóstico grátis';
  return service.showPrice ? service.priceLabel.replace(',00', '') : 'Orçamento grátis';
}

export const SERVICE_CATEGORIES = [
  { id: 'todos', label: 'Todos os serviços' },
  { id: 'notebook', label: 'Notebooks' },
  { id: 'pc', label: 'PCs & Montagem' },
  { id: 'software', label: 'Diagnóstico & Software' },
];

export const SERVICES = [
  {
    id: 'diagnostico',
    name: 'Diagnóstico / Orçamento',
    category: 'software',
    price: 0,
    priceLabel: 'Grátis',
    turnaround: 'Mesmo dia',
    summary:
      'Inspeção completa de hardware, temperaturas, saúde do SSD/HD, fonte e placa-mãe com laudo técnico objetivo.',
    includes: ['Teste de estresse e sensores', 'Verificação de armazenamento', 'Orçamento claro antes de executar'],
    featured: false,
  },
  {
    id: 'formatacao',
    name: 'Formatação com programas',
    category: 'software',
    price: 100,
    priceLabel: 'A partir de R$ 100,00',
    showPrice: true,
    turnaround: '3h a 5h',
    summary:
      'Sistema limpo, drivers oficiais atualizados, pacote essencial de produtividade e otimização de inicialização.',
    includes: ['Backup assistido sob consulta', 'Drivers originais do fabricante', 'Ajuste de desempenho e energia'],
    featured: false,
  },
  {
    id: 'limpeza-pc',
    name: 'Limpeza interna de PC',
    category: 'pc',
    price: 120,
    priceLabel: 'A partir de R$ 120,00',
    showPrice: true,
    turnaround: '3h a 4h',
    summary:
      'Remoção de poeira em ventoinhas, dissipadores e fonte, organização básica de cabos e troca de pasta térmica.',
    includes: ['Pasta térmica de alta condutividade', 'Limpeza de coolers e filtros', 'Teste térmico pós-serviço'],
    featured: false,
  },
  {
    id: 'combo-pc',
    name: 'Combo Limpeza + Formatação PC',
    category: 'pc',
    price: 200,
    priceLabel: 'A partir de R$ 200,00',
    turnaround: 'Mesmo dia',
    summary:
      'Revisão completa de desktop: hardware higienizado com pasta térmica renovada e sistema operacional zerado.',
    includes: ['Economia no pacote combinado', 'Limpeza térmica completa', 'Sistema + drivers + programas'],
    featured: true,
    badge: 'Melhor custo-benefício PC',
  },
  {
    id: 'montagem-pc',
    name: 'Montagem de PC',
    category: 'pc',
    price: 180,
    priceLabel: 'A partir de R$ 180,00',
    turnaround: '1 dia útil',
    summary:
      'Montagem profissional para setups de trabalho, edição ou jogos com cable management limpo e atualização de BIOS.',
    includes: ['Cable management organizado', 'Configuração de XMP/EXPO e BIOS', 'Teste de estabilidade completo'],
    featured: false,
  },
  {
    id: 'limpeza-notebook',
    name: 'Limpeza completa de Notebook',
    category: 'notebook',
    price: 190,
    priceLabel: 'A partir de R$ 190,00',
    turnaround: '4h a 6h',
    summary:
      'Desmontagem técnica segura, limpeza do sistema de exaustão, substituição da pasta térmica e revisão das dobradiças.',
    includes: ['Desobstrução de dissipadores', 'Troca de pasta térmica CPU/GPU', 'Redução real de ruído e calor'],
    featured: false,
  },
  {
    id: 'combo-notebook',
    name: 'Combo Limpeza + Formatação Notebook',
    category: 'notebook',
    price: 270,
    priceLabel: 'A partir de R$ 270,00',
    turnaround: 'Mesmo dia',
    summary:
      'O pacote definitivo para notebook lento ou superaquecendo: manutenção térmica interna + sistema operacional novo.',
    includes: ['Economia no pacote combinado', 'Higienização e pasta térmica', 'Formatação limpa com drivers'],
    featured: true,
    badge: 'Mais procurado',
  },
  {
    id: 'upgrade-ssd-ram',
    name: 'Upgrade de SSD e Memória RAM',
    category: 'pc',
    price: 80,
    priceLabel: 'A partir de R$ 80,00',
    showPrice: true,
    turnaround: 'Na hora',
    summary:
      'Instalação física de SSD NVMe/SATA e memória RAM em PCs e notebooks para deixar a máquina muito mais rápida, com teste de desempenho.',
    includes: ['Verificação de compatibilidade', 'Instalação física segura', 'Teste de velocidade e estabilidade'],
    featured: false,
  },
  {
    id: 'impressora-rede',
    name: 'Impressoras, Wi-Fi e Periféricos',
    category: 'pc',
    price: 90,
    priceLabel: 'A partir de R$ 90,00',
    showPrice: true,
    turnaround: 'Mesmo dia',
    summary:
      'Configuração presencial, solução de falhas de conexão USB/Wi-Fi em impressoras e ajuste de rede local para casa ou escritório.',
    includes: [
      'Diagnóstico de falha de impressão',
      'Conexão Wi-Fi e rede local',
      'Teste presencial em todos os PCs',
    ],
    featured: false,
  },
];

export const NEIGHBORHOODS = [
  'Miramar',
  'Tambaú',
  'Manaíra',
  'Cabo Branco',
  'Bancários',
  'Bessa',
  'Altiplano',
  'Tambauzinho',
];

export const FAQS = [
  {
    q: 'Como funciona o atendimento no Miramar vs. atendimento a domicílio?',
    a: 'Você pode agendar a entrega e retirada diretamente na nossa base no bairro Miramar sem nenhuma taxa extra. Se preferir comodidade, vamos até sua residência ou empresa em qualquer bairro de João Pessoa — consulte disponibilidade e condições de deslocamento pelo WhatsApp.',
  },
  {
    q: 'Qual é a garantia dos serviços e peças?',
    a: 'Todos os serviços e peças fornecidas pela Delaware Informática contam com garantia de 3 a 6 meses, conforme o tipo de componente ou intervenção realizada.',
  },
  {
    q: 'O plano mensal para empresas atende quantos computadores?',
    a: 'O contrato mensal corporativo é estruturado para empresas com parque de 5 a 20 máquinas, com investimento entre R$ 60 e R$ 90 por computador/mês e piso mínimo a partir de R$ 500/mês.',
  },
  {
    q: 'Vocês fazem upgrade de SSD e memória RAM na hora?',
    a: 'Sim. Avaliamos a compatibilidade exata do seu notebook ou desktop e executamos a instalação com clonagem ou formatação limpa, conforme a sua necessidade.',
  },
];
