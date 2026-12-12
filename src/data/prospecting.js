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
export const INITIAL_LEADS = [
  { id: 'jp-001', company: 'Centro do Sorriso', niche: 'Odontologia', neighborhood: 'Miramar', address: 'Miramar, João Pessoa - PB', phone: '', machines: 6, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-002', company: 'Odonto Maria', niche: 'Odontologia', neighborhood: 'Miramar', address: 'Miramar, João Pessoa - PB', phone: '', machines: 5, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-003', company: 'Instituto Medeiros | Clínica Odontológica', niche: 'Odontologia', neighborhood: 'Miramar', address: 'R. Antônio Rabelo Júnior, 170, Sala 401 - Miramar', phone: '83991292872', machines: 7, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-004', company: 'Clinic Center', niche: 'Clínica / Saúde', neighborhood: 'Tambaú', address: 'R. José Augusto Trindade, 612 - Tambaú', phone: '8332210812', machines: 14, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-005', company: 'Diagson Unidade Tambaú', niche: 'Clínica / Saúde', neighborhood: 'Tambaú', address: 'Av. Pres. Epitácio Pessoa, 4161 - Tambaú', phone: '83993055125', machines: 18, rate: 90, hasSite: true, status: 'Pendente' },
  { id: 'jp-006', company: 'CF Contabilidade Officium', niche: 'Contabilidade', neighborhood: 'Manaíra', address: 'Manaíra, João Pessoa - PB', phone: '83987434975', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-007', company: 'Contabilize Assessoria Contábil', niche: 'Contabilidade', neighborhood: 'Manaíra', address: 'Rua Francisco de Assis Frade, 150 - Manaíra', phone: '8335139633', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-008', company: 'Informação Contabilidade', niche: 'Contabilidade', neighborhood: 'Manaíra', address: 'Rua Bananeiras, 361, Sala 205 - Manaíra', phone: '83996097117', machines: 9, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-009', company: 'Esfera Contabilidade', niche: 'Contabilidade', neighborhood: 'Manaíra', address: 'Av. Pombal, 1394 - Manaíra', phone: '8330347381', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-010', company: 'Luna Assessoria Contábil', niche: 'Contabilidade', neighborhood: 'Miramar', address: 'Rua João Domingos, 268-A - Miramar', phone: '8332446831', machines: 7, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-011', company: 'Vallence Contabilidade (Consultab)', niche: 'Contabilidade', neighborhood: 'Miramar', address: 'Rua Antônio Rabelo Júnior, 161 - Miramar', phone: '8332441470', machines: 10, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-012', company: 'Geraldo R. A. Nóbrega Contabilidade', niche: 'Contabilidade', neighborhood: 'Tambaú', address: 'Rua N. Sra. dos Navegantes, 521, Sala 407 - Tambaú', phone: '', machines: 6, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-013', company: 'Vita Advocacia e Consultoria', niche: 'Advocacia', neighborhood: 'Miramar', address: 'Eco Business Center, R. Antônio Rabelo Júnior, 161, Sala 1701 - Miramar', phone: '8332220222', machines: 12, rate: 90, hasSite: true, status: 'Pendente' },
  { id: 'jp-014', company: 'Advocacia Solon Benevides', niche: 'Advocacia', neighborhood: 'Miramar', address: 'R. Antônio Rabelo Júnior, 161, Salas 1002-1012 - Miramar', phone: '8335334500', machines: 15, rate: 90, hasSite: false, status: 'Pendente' },
  { id: 'jp-015', company: 'Mouzalas Azevedo Advocacia', niche: 'Advocacia', neighborhood: 'Miramar', address: 'Rua Deputado Geraldo Mariz, 678 - Miramar', phone: '8332258010', machines: 10, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-016', company: 'Cruz e Dantas Advogados Associados', niche: 'Advocacia', neighborhood: 'Miramar', address: 'Av. Senador Ruy Carneiro, 300 - Miramar', phone: '83999060000', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-017', company: 'Maia Júnior Advocacia', niche: 'Advocacia', neighborhood: 'Tambaú', address: 'Av. Senador Ruy Carneiro, 303, Sala 1302 - Tambaú', phone: '', machines: 6, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-018', company: 'Leones Advogados', niche: 'Advocacia', neighborhood: 'Cabo Branco', address: 'Av. Cabo Branco, 1780, Sala 12 - Cabo Branco', phone: '', machines: 6, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-019', company: 'David Landim Advocacia', niche: 'Advocacia', neighborhood: 'Cabo Branco', address: 'Av. Marcionila da Conceição, 1360, Sala 207 - Cabo Branco', phone: '83991350158', machines: 6, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-020', company: 'Enleve Negócios Imobiliários', niche: 'Imobiliária', neighborhood: 'Manaíra', address: 'Av. Pombal, 665, Sala 203 - Manaíra', phone: '83996332808', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-021', company: 'Mesquita Imobiliária', niche: 'Imobiliária', neighborhood: 'Miramar', address: 'Atuação Miramar / Brisamar - João Pessoa', phone: '8332253337', machines: 12, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-022', company: 'Bemorar Imobiliária', niche: 'Imobiliária', neighborhood: 'Bessa', address: 'R. Francisco Leocádio Ribeiro Coutinho, 555 - Bessa/Aeroclube', phone: '83988098937', machines: 9, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-023', company: 'RE/MAX Divina', niche: 'Imobiliária', neighborhood: 'Manaíra', address: 'Manaíra / Bessa, João Pessoa - PB', phone: '', machines: 14, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-024', company: 'Centro Clínico Vida e Saúde', niche: 'Clínica / Saúde', neighborhood: 'Bancários', address: 'Av. Bancário Sérgio Guerra, 265 - Bancários', phone: '83998656353', machines: 12, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-025', company: 'Espaço Livae Fisioterapia', niche: 'Clínica / Saúde', neighborhood: 'Bancários', address: 'R. Hercílio Alves de Souza, 108, Sala 05 - Bancários', phone: '83999855102', machines: 6, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-026', company: 'Clinfisio Clínica Integrada', niche: 'Clínica / Saúde', neighborhood: 'Bancários', address: 'Rua Maria Eliete de Coutinho Fabrício, 203 - Bancários', phone: '8332351635', machines: 7, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-027', company: 'Fisiocenter Reabilitação', niche: 'Clínica / Saúde', neighborhood: 'Bessa', address: 'Rua Waldemar Chianca, 276 - Bessa', phone: '8332466449', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-028', company: 'CTDor Bessa', niche: 'Clínica / Saúde', neighborhood: 'Bessa', address: 'Rua Tertuliano Castro, 890 - Bessa', phone: '', machines: 7, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-029', company: 'Cinthya Azevedo Fisioterapia', niche: 'Clínica / Saúde', neighborhood: 'Bessa', address: 'Av. Pres. Afonso Pena, 775, Sala 201 - Bessa', phone: '83981924802', machines: 5, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-030', company: 'Clifisio Torre', niche: 'Clínica / Saúde', neighborhood: 'Torre', address: 'Av. dos Expedicionários, 136 - Torre', phone: '8332438924', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-031', company: 'Fisioclim / CIF', niche: 'Clínica / Saúde', neighborhood: 'Torre', address: 'Rua Marechal Deodoro da Fonseca, 435 - Torre', phone: '83988113090', machines: 7, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-032', company: 'Cuidar Fisio', niche: 'Clínica / Saúde', neighborhood: 'Torre', address: 'Av. Júlia Freire, 68 - Torre', phone: '8332241955', machines: 6, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-033', company: 'Márcia Almeida Fisioterapia', niche: 'Clínica / Saúde', neighborhood: 'Expedicionários', address: 'Expedicionários, João Pessoa - PB', phone: '', machines: 5, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-034', company: 'CMV - Centro Médico Veterinário 24h', niche: 'Clínica / Saúde', neighborhood: 'Miramar', address: 'Rua João Domingos, 257 - Miramar', phone: '8332241190', machines: 10, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-035', company: 'Pet Shop Hobby Bichos', niche: 'Comércio / Serviços', neighborhood: 'Miramar', address: 'Av. Pres. Epitácio Pessoa, 4129 - Miramar', phone: '8332266374', machines: 6, rate: 60, hasSite: false, status: 'Pendente' },
  { id: 'jp-036', company: 'Miramar Pet Shop', niche: 'Comércio / Serviços', neighborhood: 'Miramar', address: 'Rua José Liberato, 245 - Miramar', phone: '83996099427', machines: 5, rate: 60, hasSite: false, status: 'Pendente' },
  { id: 'jp-037', company: 'Petz João Pessoa', niche: 'Comércio / Serviços', neighborhood: 'Tambaú', address: 'Av. Senador Ruy Carneiro, 711 - Tambaú', phone: '8330483252', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-038', company: 'Mima Pet Shop', niche: 'Comércio / Serviços', neighborhood: 'Manaíra', address: 'Av. Monteiro da Franca, 513, Loja 104 - Manaíra', phone: '83987376566', machines: 5, rate: 60, hasSite: false, status: 'Pendente' },
  { id: 'jp-039', company: 'Vida Animal Clínica Veterinária', niche: 'Clínica / Saúde', neighborhood: 'Manaíra', address: 'Av. Monteiro da Franca - Manaíra', phone: '8330211937', machines: 7, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-040', company: 'Vida Pet Centro Veterinário', niche: 'Clínica / Saúde', neighborhood: 'Bancários', address: 'R. Empresário João Rodrigues Alves, 61 - Bancários', phone: '83987535394', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-041', company: 'Odontologia Manaíra', niche: 'Odontologia', neighborhood: 'Manaíra', address: 'Av. São Gonçalo, 866 - Manaíra', phone: '83987956908', machines: 8, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-042', company: 'Implantare Clínica de Odontologia', niche: 'Odontologia', neighborhood: 'Manaíra', address: 'R. Escrivão Sebastião de Azevedo Bastos, 520 - Manaíra', phone: '8330317840', machines: 9, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-043', company: 'Odontocare Clínica Odontológica', niche: 'Odontologia', neighborhood: 'Manaíra', address: 'Av. Gov. Flávio Ribeiro Coutinho, 707 - Manaíra', phone: '83987167352', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-044', company: 'Odontoclin Bessa', niche: 'Odontologia', neighborhood: 'Bessa', address: 'Av. Gov. Argemiro de Figueiredo, 2941, Sala 105 - Bessa', phone: '8332386602', machines: 7, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-045', company: 'BIO Implantes', niche: 'Odontologia', neighborhood: 'Bessa', address: 'Boa Nova Beach Center, Sala 404 - Bessa', phone: '83996558531', machines: 6, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-046', company: 'Seja Mais Odontologia', niche: 'Odontologia', neighborhood: 'Bessa', address: 'Av. Pres. Nilo Peçanha, 527 - Bessa', phone: '83991557337', machines: 6, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-047', company: 'Applicata Contabilidade', niche: 'Contabilidade', neighborhood: 'Bessa', address: 'R. Pres. Nilo Peçanha, 753, Sala 104 - Bessa', phone: '', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-048', company: 'Capital Contabilidade e Soluções', niche: 'Contabilidade', neighborhood: 'Bessa', address: 'Rua Miriam Barreto Rabelo, 130 - Bessa', phone: '8332460667', machines: 9, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-049', company: 'Terzo Contabilidade', niche: 'Contabilidade', neighborhood: 'Expedicionários', address: 'Av. dos Expedicionários, 481 - Expedicionários', phone: '8330347381', machines: 12, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-050', company: 'Contábil Escritório de Contabilidade', niche: 'Contabilidade', neighborhood: 'Expedicionários', address: 'Rua Carlos Gomes, 385 - Expedicionários', phone: '83998737012', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-051', company: '3S Soluções Contábeis', niche: 'Contabilidade', neighborhood: 'Torre', address: 'Av. Dom Moisés Coelho, 152 - Torre', phone: '8332224369', machines: 9, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-052', company: 'ABC Construções / NeoABC', niche: 'Arquitetura / Engenharia', neighborhood: 'Miramar', address: 'Rua Nevinha Cavalcante, 289 - Miramar', phone: '83998180028', machines: 14, rate: 90, hasSite: true, status: 'Pendente' },
  { id: 'jp-053', company: 'Construtora Brascon', niche: 'Arquitetura / Engenharia', neighborhood: 'Miramar', address: 'Av. Senador Ruy Carneiro, 540 - Miramar', phone: '83988860363', machines: 15, rate: 90, hasSite: true, status: 'Pendente' },
  { id: 'jp-054', company: 'Construtora Alliance', niche: 'Arquitetura / Engenharia', neighborhood: 'Altiplano', address: 'Altiplano Cabo Branco, João Pessoa - PB', phone: '83999251282', machines: 20, rate: 90, hasSite: true, status: 'Pendente' },
  { id: 'jp-055', company: 'Alta Construções', niche: 'Arquitetura / Engenharia', neighborhood: 'Altiplano', address: 'R. Artur Vilhena de Carvalho, 29, Sala 001 - Altiplano', phone: '83982111001', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-056', company: 'Grupo Alba / Alba Real', niche: 'Arquitetura / Engenharia', neighborhood: 'Altiplano', address: 'R. Jurandir Grangeiro Palitot, 59, Sala 102 - Altiplano', phone: '83988326964', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-057', company: 'Laboratório Análisis Tambaú', niche: 'Clínica / Saúde', neighborhood: 'Tambaú', address: 'Av. N. Sra. dos Navegantes, 930 - Tambaú', phone: '8332478545', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-058', company: 'Laboratório Análisis Manaíra', niche: 'Clínica / Saúde', neighborhood: 'Manaíra', address: 'Rua João Câncio da Silva, 645 - Manaíra', phone: '8332085353', machines: 12, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-059', company: 'Laboratório Hemato Manaíra', niche: 'Clínica / Saúde', neighborhood: 'Manaíra', address: 'Av. Monteiro da França, 1029 - Manaíra', phone: '8332414818', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-060', company: 'Laboratório Hemato Tambauzinho', niche: 'Clínica / Saúde', neighborhood: 'Tambauzinho', address: 'R. Abdias Gomes de Almeida, 977 - Tambauzinho', phone: '8332414818', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-061', company: 'Laboratório Maurílio de Almeida', niche: 'Clínica / Saúde', neighborhood: 'Miramar', address: 'Central João Pessoa (Miramar / Torre)', phone: '8330442686', machines: 16, rate: 90, hasSite: false, status: 'Pendente' },
  { id: 'jp-062', company: 'Óticas Diniz Bancários', niche: 'Comércio / Serviços', neighborhood: 'Bancários', address: 'R. Comerciante Walfredo Macedo Brandão, 520 - Bancários', phone: '83991436561', machines: 6, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-063', company: 'Ótica Personallité', niche: 'Comércio / Serviços', neighborhood: 'Miramar', address: 'Miramar / Tambaú / Manaíra, João Pessoa - PB', phone: '', machines: 8, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-064', company: 'Lab Ótica', niche: 'Comércio / Serviços', neighborhood: 'Manaíra', address: 'Av. João Câncio da Silva, 435 - Manaíra', phone: '', machines: 5, rate: 60, hasSite: false, status: 'Pendente' },
  { id: 'jp-065', company: 'Dilecta Farmácia de Manipulação', niche: 'Comércio / Serviços', neighborhood: 'Manaíra', address: 'Av. Gen. Edson Ramalho, 415, Loja 103 - Manaíra', phone: '83991376194', machines: 12, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-066', company: 'Pharmapele Manaíra', niche: 'Comércio / Serviços', neighborhood: 'Manaíra', address: 'Av. Gov. Flávio Ribeiro Coutinho, 805, Loja T209 - Manaíra', phone: '8321066096', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-067', company: 'Roval Farmácia de Manipulação', niche: 'Comércio / Serviços', neighborhood: 'Manaíra', address: 'MAG Shopping, Av. Gov. Flávio Ribeiro Coutinho, 115 - Manaíra', phone: '83987100095', machines: 10, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-068', company: 'Genuspharma Manipulação', niche: 'Comércio / Serviços', neighborhood: 'Manaíra', address: 'R. João Câncio da Silva, 922 - Manaíra', phone: '8335669000', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-069', company: 'Farmaquattro Bessa', niche: 'Comércio / Serviços', neighborhood: 'Bessa', address: 'R. Fernando Luiz Henriques dos Santos, 125 - Bessa', phone: '', machines: 8, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-070', company: 'Tambaú Seguros Corretora', niche: 'Comércio / Serviços', neighborhood: 'Torre', address: 'Av. Pres. Epitácio Pessoa, 201 - Torre', phone: '83999840021', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-071', company: 'AGF / AGS Corretora de Seguros', niche: 'Comércio / Serviços', neighborhood: 'Torre', address: 'Av. Juarez Távora, 522 - Torre', phone: '8332247558', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-072', company: 'Autoescola Exclusiva', niche: 'Educação / Idiomas', neighborhood: 'Miramar', address: 'Av. Epitácio Pessoa, 3768 - Miramar', phone: '', machines: 6, rate: 60, hasSite: false, status: 'Pendente' },
  { id: 'jp-073', company: 'Autoescola Livramento', niche: 'Educação / Idiomas', neighborhood: 'Miramar', address: 'Av. Pres. Epitácio Pessoa, 3501 - Miramar', phone: '', machines: 6, rate: 60, hasSite: false, status: 'Pendente' },
  { id: 'jp-074', company: 'Auto Escola VIP', niche: 'Educação / Idiomas', neighborhood: 'Miramar', address: 'Praça Tito Silva, 387 - Miramar', phone: '', machines: 6, rate: 60, hasSite: false, status: 'Pendente' },
  { id: 'jp-075', company: 'Wizard Miramar', niche: 'Educação / Idiomas', neighborhood: 'Miramar', address: 'Av. Pres. Epitácio Pessoa, 3440 - Miramar', phone: '', machines: 12, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-076', company: 'CNA Miramar', niche: 'Educação / Idiomas', neighborhood: 'Miramar', address: 'Miramar, João Pessoa - PB', phone: '', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-077', company: 'Yázigi Tambaú', niche: 'Educação / Idiomas', neighborhood: 'Tambaú', address: 'Av. Antônio Lira, 300 - Tambaú', phone: '', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-078', company: 'CCAA Bessa', niche: 'Educação / Idiomas', neighborhood: 'Bessa', address: 'R. Fernando Luiz Henrique dos Santos, 1501 - Bessa', phone: '83998403175', machines: 10, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-079', company: 'CASAPELE Dermatologia e Estética', niche: 'Clínica / Saúde', neighborhood: 'Miramar', address: 'R. Hildebrando Tourinho, 140 - Miramar', phone: '8332474001', machines: 8, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-080', company: 'Uniderma PB', niche: 'Clínica / Saúde', neighborhood: 'Tambaú', address: 'Av. Nego, 707 - Tambaú', phone: '83999990567', machines: 9, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-081', company: 'Clínica Santa Catarina Dermatologia', niche: 'Clínica / Saúde', neighborhood: 'Manaíra', address: 'Manaíra, João Pessoa - PB', phone: '', machines: 7, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-082', company: 'Clínica Naē', niche: 'Clínica / Saúde', neighborhood: 'Manaíra', address: 'R. Maj. Ciraulo, 588 - Manaíra', phone: '83988909514', machines: 7, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-083', company: 'Papel Design', niche: 'Comércio / Serviços', neighborhood: 'Manaíra', address: 'Av. Gen. Édson Ramalho, 375 - Manaíra', phone: '8335782030', machines: 6, rate: 60, hasSite: false, status: 'Pendente' },
  { id: 'jp-084', company: 'Grafitus Papelaria', niche: 'Comércio / Serviços', neighborhood: 'Manaíra', address: 'Av. Gen. Édson Ramalho - Manaíra', phone: '8332465721', machines: 6, rate: 60, hasSite: false, status: 'Pendente' },
  { id: 'jp-085', company: 'Pbtec Serviços em Copiadoras e Gráfica', niche: 'Comércio / Serviços', neighborhood: 'Expedicionários', address: 'Av. dos Expedicionários, 97 - Expedicionários', phone: '', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-086', company: 'Fernandes Advogados Associados', niche: 'Advocacia', neighborhood: 'Torre', address: 'Rua José Américo de Almeida, 3100 - Torre', phone: '', machines: 12, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-087', company: 'CR Advocacia', niche: 'Advocacia', neighborhood: 'Altiplano', address: 'Pátio Shopping Altiplano, Salas 45-46 - Altiplano', phone: '83988275971', machines: 7, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-088', company: 'NJR Advogados', niche: 'Advocacia', neighborhood: 'Altiplano', address: 'R. Josita Almeida, 240, Escritório 14 - Altiplano', phone: '8335128111', machines: 8, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-089', company: 'Clínica Sculp', niche: 'Odontologia', neighborhood: 'Altiplano', address: 'Shopping Pátio Altiplano, Piso L2 - Altiplano', phone: '83993758818', machines: 8, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-090', company: 'Faccia Odontologia', niche: 'Odontologia', neighborhood: 'Altiplano', address: 'Edifício Altiplex José Olímpio - Altiplano', phone: '', machines: 7, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-091', company: 'Perfecto Odontologia', niche: 'Odontologia', neighborhood: 'Altiplano', address: 'Rua Emílio de Araújo Chaves, 525 - Altiplano', phone: '8396406252', machines: 6, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-092', company: 'Odonto Cabo Branco', niche: 'Odontologia', neighborhood: 'Cabo Branco', address: 'Rua Dr. Frutuoso Dantas, 57 - Cabo Branco', phone: '83999433009', machines: 7, rate: 75, hasSite: false, status: 'Pendente' },
  { id: 'jp-093', company: 'Montenegro Odontologia Avançada', niche: 'Odontologia', neighborhood: 'Cabo Branco', address: 'Cabo Branco, João Pessoa - PB', phone: '', machines: 6, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-094', company: 'Soberano Imóveis', niche: 'Imobiliária', neighborhood: 'Altiplano', address: 'Alliance Plaza Business, Salas 1208-1209 - Altiplano', phone: '83986520848', machines: 12, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-095', company: 'Eduardo Torres Consultoria Imobiliária', niche: 'Imobiliária', neighborhood: 'Tambauzinho', address: 'Tambauzinho / Altiplano, João Pessoa - PB', phone: '83988326098', machines: 7, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-096', company: 'Academia Korpus Bessa', niche: 'Comércio / Serviços', neighborhood: 'Bessa', address: 'R. Telegrafista Deusdedit José de Carvalho, 33 - Bessa', phone: '8331422400', machines: 8, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-097', company: 'Pure Pilates Tambaú', niche: 'Clínica / Saúde', neighborhood: 'Tambaú', address: 'Av. Profª. Maria Sales, 950 - Tambaú', phone: '83982036585', machines: 5, rate: 60, hasSite: true, status: 'Pendente' },
  { id: 'jp-098', company: 'Pousada Manaíra', niche: 'Turismo / Hotelaria', neighborhood: 'Manaíra', address: 'Rua Aluísio França, 136 - Manaíra', phone: '8331855015', machines: 6, rate: 60, hasSite: true, status: 'Pendente' },
  { id: 'jp-099', company: 'Hotel Cabo Branco Atlântico', niche: 'Turismo / Hotelaria', neighborhood: 'Cabo Branco', address: 'Av. Cabo Branco, 4550 - Cabo Branco', phone: '83986547928', machines: 14, rate: 75, hasSite: true, status: 'Pendente' },
  { id: 'jp-100', company: 'ITVisão Oftalmologia', niche: 'Clínica / Saúde', neighborhood: 'Tambauzinho', address: 'Rua Deputado José Mariz, 1246 - Tambauzinho', phone: '83987954215', machines: 14, rate: 90, hasSite: true, status: 'Pendente' },
];
