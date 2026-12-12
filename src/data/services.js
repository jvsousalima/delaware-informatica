export const CONTACT = {
  brand: 'Delaware Informática',
  phoneDisplay: '(83) 98786-5353',
  whatsappNumber: '5583987865353',
  instagramUrl: 'https://www.instagram.com/delaware_informatica/',
  instagramHandle: '@delaware_informatica',
  baseNeighborhood: 'Miramar, João Pessoa - PB',
  homeFee: 60,
  warrantyRange: '3 a 6 meses',
};

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encoded}`;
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
    price: 30,
    priceLabel: 'A partir de R$ 30,00',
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
    price: 140,
    priceLabel: 'A partir de R$ 140,00',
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
    price: 210,
    priceLabel: 'A partir de R$ 210,00',
    turnaround: 'Mesmo dia',
    summary:
      'O pacote definitivo para notebook lento ou superaquecendo: manutenção térmica interna + sistema operacional novo.',
    includes: ['Economia no pacote combinado', 'Higienização e pasta térmica', 'Formatação limpa com drivers'],
    featured: true,
    badge: 'Mais procurado',
  },
  {
    id: 'office-365',
    name: 'Office 365 oficial',
    category: 'software',
    price: 60,
    priceLabel: 'A partir de R$ 60,00',
    turnaround: 'Na hora',
    summary:
      'Instalação e ativação oficial do pacote Office 365 com Word, Excel, PowerPoint e integração na nuvem sem riscos.',
    includes: ['Licenciamento oficial e seguro', 'Sem ativadores piratas', 'Pronto para uso corporativo'],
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
    a: 'Você pode agendar a entrega e retirada diretamente na nossa base no bairro Miramar sem nenhuma taxa extra. Se preferir comodidade, vamos até sua residência ou empresa em qualquer bairro de João Pessoa com taxa única de deslocamento de R$ 60,00.',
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
