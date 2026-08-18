/**
 * CONFIGURAÇÃO ESTRUTURAL — CENTROVET CUIDADO ANIMAL
 *
 * Navegação, serviços clínicos, estética, vacinas, tabela de valores e contato.
 */

export const SITE = Object.freeze({
  nome: "CentroVet",
  sobrenome: "Cuidado Animal",
  tagline: "Clínica Veterinária, Banho & Tosa e Pet Shop",
  descricao:
    "Cuidado integral, medicina veterinária humanizada, estética animal e carinho de verdade para cães e gatos em Janaúba e região.",
  endereco: "Rua Barão do Gorutuba, 162 — Centro",
  cidade: "Janaúba - MG",
  cep: "39440-000",
  telefone: "(38) 3821-6093",
  whatsapp: "5538992119984",
  whatsappFormatado: "(38) 99211-9984",
  instagram: "@centrovetcuidadoanimal",
  instagramUrl: "https://www.instagram.com/centrovetcuidadoanimal",
  horarios: "Seg a Sex: 08h às 18h · Sáb: 08h às 13h · Plantão Veterinário",
  plantao24h: "Plantão Veterinário Emergencial",
  email: "contato@centrovetcuidadoanimal.com.br",
});

export const NAV = Object.freeze([
  { label: "Início", hash: "#inicio" },
  { label: "Serviços", hash: "#servicos" },
  { label: "Preços & Planos", hash: "#precos" },
  { label: "Agendamento", hash: "#agendamento" },
  { label: "Novidades", hash: "#novidades" },
  { label: "Depoimentos", hash: "#depoimentos" },
  { label: "Contato", hash: "#contato" },
]);

export type MenuItem = {
  nome: string;
  descricao: string;
  preco: number;
  categoria?: string;
  popular?: boolean;
};

export const CARDAPIO = Object.freeze([
  Object.freeze({
    grupo: "Consultas & Procedimentos",
    itens: Object.freeze<MenuItem[]>([
      { nome: "Consulta Clínica Geral", descricao: "Avaliação física completa, peso e anamnese detalhada", preco: 140.0 },
      { nome: "Consulta Especializada", descricao: "Dermatologia, Cardiologia, Ortopedia ou Felinos", preco: 220.0 },
      { nome: "Retorno da Consulta", descricao: "Até 15 dias após a consulta inicial", preco: 0.0 },
      { nome: "Plantão Emergencial 24h", descricao: "Atendimento prioritário e estabilização imediata", preco: 230.0 },
      { nome: "Aplicação de Microchip", descricao: "Identificação internacional com cadastro vitalício", preco: 110.0 },
    ]),
  }),
  Object.freeze({
    grupo: "Vacinação & Prevenção",
    itens: Object.freeze<MenuItem[]>([
      { nome: "Vacina V10 Importada (Cães)", descricao: "Proteção contra 10 principais doenças caninas", preco: 115.0 },
      { nome: "Vacina Antirrábica", descricao: "Imunização anual contra Raiva para cães e gatos", preco: 85.0 },
      { nome: "Vacina Quíntupla V5 (Gatos)", descricao: "Proteção máxima felina incluindo FeLV", preco: 135.0 },
      { nome: "Vacina Gripe Canina (Intranasal)", descricao: "Prevenção eficaz da tosse dos canis", preco: 98.0 },
      { nome: "Vacina contra Giárdia", descricao: "Dose individual para controle de giardíase", preco: 105.0 },
    ]),
  }),
  Object.freeze({
    grupo: "Banho & Estética Animal",
    itens: Object.freeze<MenuItem[]>([
      { nome: "Banho Completo - Porte Pequeno", descricao: "Shampoo neutro, corte de unhas e limpeza de ouvidos", preco: 65.0 },
      { nome: "Banho Completo - Porte Médio", descricao: "Shampoo hipoalergênico e finalização com leave-in", preco: 85.0 },
      { nome: "Banho Completo - Porte Grande", descricao: "Secagem térmica e higienização profunda", preco: 115.0 },
      { nome: "Tosa Higiênica Adicional", descricao: "Patas, barriga e região íntima", preco: 30.0 },
      { nome: "Tosa da Raça / Tosa Geral Máquina", descricao: "Acabamento profissional na tesoura", preco: 80.0 },
      { nome: "Ozonioterapia & Hidratação de Pelagem", descricao: "Tratamento dermatológico e brilho intenso", preco: 55.0 },
    ]),
  }),
  Object.freeze({
    grupo: "Exames & Diagnósticos",
    itens: Object.freeze<MenuItem[]>([
      { nome: "Hemograma Completo Veterinário", descricao: "Coleta e análise sanguínea completa", preco: 75.0 },
      { nome: "Perfil Bioquímico Renal e Hepático", descricao: "Ureia, creatinina, ALT, FA e proteínas", preco: 130.0 },
      { nome: "Ultrassonografia Abdominal", descricao: "Com laudo digital e imagens em alta resolução", preco: 210.0 },
      { nome: "Raio-X Digital (2 projeções)", descricao: "Exame radiológico computadorizado de alta precisão", preco: 190.0 },
    ]),
  }),
]);

export const SERVICOS_DESTAQUES = Object.freeze([
  {
    titulo: "Clínica & Especialidades",
    descricao: "Consultas preventivas, checkups, dermatologia, cardiologia e ortopedia com equipamentos de ponta.",
    badge: "Saúde Completa",
    icone: "Stethoscope",
  },
  {
    titulo: "Plantão Emergencial 24h",
    descricao: "Estrutura hospitalar pronta para atendimento imediato, oxigenoterapia e UTI veterinária.",
    badge: "24 Horas",
    icone: "ShieldAlert",
  },
  {
    titulo: "Centro Cirúrgico Moderno",
    descricao: "Anestesia inalatória computadorizada, castração segura e cirurgias de tecidos moles e ortopédicas.",
    badge: "Segurança Máxima",
    icone: "HeartPulse",
  },
  {
    titulo: "Banho, Tosa & Spa Pet",
    descricao: "Banhos relaxantes, tosa na tesoura, ozonioterapia e produtos hipoalergênicos de primeira linha.",
    badge: "Bem-estar & Carinho",
    icone: "Sparkles",
  },
  {
    titulo: "Vacinação & Imunização",
    descricao: "Vacinas importadas com controle térmico rigoroso e carteirinha digital de vacinação.",
    badge: "Prevenção",
    icone: "Syringe",
  },
  {
    titulo: "Farmácia & Pet Shop",
    descricao: "Rações Super Premium, medicamentos veterinários controlados, brinquedos e acessórios.",
    badge: "Conveniência",
    icone: "ShoppingBag",
  },
]);

export const DEPOIMENTOS = Object.freeze([
  {
    nome: "Camila Ribeiro",
    pet: "Tutora do Thor (Golden Retriever)",
    comentario:
      "O carinho e a dedicação da equipe da Centrovet salvaram a pata do Thor! A estrutura é impecável e o atendimento humanizado fez toda a diferença.",
    estrelas: 5,
  },
  {
    nome: "Marcos Vinicius",
    pet: "Tutor da Luna & Fred (Gatinhos)",
    comentario:
      "A área exclusiva para felinos é fantástica! Meus gatos não se estressam e o banho com ozônio deixou o pelo deles sedoso demais.",
    estrelas: 5,
  },
  {
    nome: "Dra. Juliana Prado",
    pet: "Tutora da Mel (Shih-tzu)",
    comentario:
      "Faço o acompanhamento preventivo da Mel há 3 anos na Centrovet. Os veterinários explicam tudo nos mínimos detalhes com muito amor e competência.",
    estrelas: 5,
  },
]);

export const FAQS = Object.freeze([
  {
    pergunta: "Como funciona o agendamento de consultas ou banho e tosa?",
    resposta:
      "Você pode agendar diretamente pelo simulador online do nosso site, que enviará todos os dados pré-preenchidos para o nosso WhatsApp, ou ligar diretamente para nossa recepção.",
  },
  {
    pergunta: "A clínica possui atendimento de emergência 24 horas?",
    resposta:
      "Sim! Possuímos equipe veterinária de prontidão para emergências e urgências 24 horas por dia, com sala de emergência e suporte de oxigênio e medicação imediata.",
  },
  {
    pergunta: "Quais vacinas meu pet precisa tomar?",
    resposta:
      "Para cães, o protocolo essencial inclui as doses da vacina múltipla (V8 ou V10), além de Raiva, Gripe Canina e Giárdia. Para gatos, vacina Quádrupla ou Quíntupla (V4/V5) e Raiva.",
  },
  {
    pergunta: "Existe serviço de Táxi Dog (transporte de pets)?",
    resposta:
      "Sim! Oferecemos serviço de leva e traz com transporte climatizado, seguro e higienizado para a região. Consulte a disponibilidade no WhatsApp.",
  },
]);