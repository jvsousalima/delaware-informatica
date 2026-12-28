export const CRM_STATUSES = [
  { id: 'Pendente', label: 'Pendente' },
  { id: 'Mensagem Enviada', label: 'Mensagem Enviada' },
  { id: 'Respondeu', label: 'Respondeu' },
  { id: 'Fechado', label: 'Fechado' },
];

export const NEIGHBORHOOD_FILTERS = [
  'Miramar',
  'Tambaú',
  'Manaíra',
  'Cabo Branco',
  'Altiplano',
  'Tambauzinho',
  'Torre',
  'Expedicionários',
  'Bancários',
  'Bessa',
];

export const NICHES = [
  'Clínica / Saúde',
  'Odontologia',
  'Contabilidade',
  'Advocacia',
  'Imobiliária',
  'Arquitetura / Engenharia',
  'Comércio / Serviços',
  'Educação / Idiomas',
  'Turismo / Hotelaria',
  'Alimentação',
];

export const PLAN_TIERS = [
  { id: 'essencial', label: 'Essencial (R$ 60/máq)', rate: 60 },
  { id: 'padrao', label: 'Padrão (R$ 75/máq)', rate: 75 },
  { id: 'prioritario', label: 'Prioritário (R$ 90/máq)', rate: 90 },
];

export function calculateMonthlyValue(machines, rate = 75) {
  return Math.max(500, (machines || 8) * rate);
}

export function calculateIcpScore(lead) {
  let score = 0;
  if (lead.machines >= 5 && lead.machines <= 20) score += 4;
  else if (lead.machines > 0) score += 2;
  if (lead.phone?.trim()) score += 2;
  if (!lead.hasSite) score += 2;
  else score += 1;
  if (['Miramar', 'Tambaú', 'Manaíra', 'Tambauzinho', 'Torre'].includes(lead.neighborhood)) {
    score += 2;
  } else {
    score += 1;
  }
  return Math.min(10, score);
}

export function generateLeadWhatsAppMessage(lead) {
  const empresa = lead.company;
  const bairro = lead.neighborhood;
  const estimado = calculateMonthlyValue(lead.machines, lead.rate || 75);

  if (!lead.hasSite) {
    return `Olá, equipe da ${empresa}! Aqui é da Delaware Informática (base aqui no Miramar, João Pessoa).

Atendemos empresas no ${bairro} com suporte técnico mensal preventivo e corretivo para computadores e notebooks (de R$ 60 a R$ 90/máquina, a partir de R$ 500/mês com garantia de 3 a 6 meses).

Também notei que vocês ainda não têm um site próprio no Google — podemos incluir a criação da página profissional da ${empresa} junto ao plano de manutenção para gerar mais clientes.

Posso te enviar os detalhes ou agendar uma avaliação rápida sem compromisso?`;
  }

  return `Olá, equipe da ${empresa}! Aqui é da Delaware Informática (base no Miramar, João Pessoa).

Trabalhamos com contratos mensais de manutenção preventiva e suporte corretivo ilimitado para empresas do ramo de ${lead.niche} no ${bairro} (${lead.machines} máquinas estimadas: ~R$ ${estimado}/mês, com garantia de 3 a 6 meses).

Evitamos lentidão, superaquecimento e paradas inesperadas na equipe. Posso enviar nossa proposta resumida ou agendar um diagnóstico inicial sem compromisso?`;
}

// 100 empresas reais em João Pessoa - PB coletadas de diretórios públicos e buscas locais
