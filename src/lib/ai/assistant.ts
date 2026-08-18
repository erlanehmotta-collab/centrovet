import type { PostDraft } from "../content/schema";

export type AiMessage = {
  id: string;
  sender: "user" | "ai";
  text: string;
  draft?: Partial<PostDraft> & {
    hashtags?: string;
    cta?: string;
    promptFoto?: string;
    ganchoAlgoritmo?: string;
    dicaEngajamento?: string;
  };
  timestamp: number;
};

// Histórico de índices usados para garantir variação a cada clique
let indiceOverlay = 0;
let indiceLegenda = 0;
let indiceHashtag = 0;

function capitalizar(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function gerarHashtagDeNome(nome: string): string {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

/**
 * Retorna uma frase de impacto sobre a mídia para o Centrovet Cuidado Animal
 */
export function gerarFraseOverlayIA(servicoOuTitulo: string): {
  frase: string;
  estilo: "topo" | "centro" | "base" | "badge";
  animacao: "neon" | "brilho" | "flutuante" | "fogo" | "pulso";
} {
  const input = (servicoOuTitulo || "Cuidado Pet").trim();
  const nome = capitalizar(input);
  const lower = input.toLowerCase();
  indiceOverlay++;

  let opcoes: Array<{
    frase: string;
    estilo: "topo" | "centro" | "base" | "badge";
    animacao: "neon" | "brilho" | "flutuante" | "fogo" | "pulso";
  }> = [];

  if (lower.includes("vacina") || lower.includes("v10") || lower.includes("v8") || lower.includes("raiva") || lower.includes("imuniz")) {
    opcoes = [
      { frase: `${nome} · Proteção Máxima para Seu Pet 💉🐾`, estilo: "base", animacao: "brilho" },
      { frase: `Vacinas Importadas & Controle Rigoroso ✨`, estilo: "centro", animacao: "neon" },
      { frase: `Amor é Prevenir · Carteirinha em Dia 📋`, estilo: "topo", animacao: "pulso" },
      { frase: `Imunização Segura com Veterinários Especialistas 🩺`, estilo: "badge", animacao: "flutuante" },
    ];
  } else if (lower.includes("banho") || lower.includes("tosa") || lower.includes("ozonio") || lower.includes("spa") || lower.includes("estetica")) {
    opcoes = [
      { frase: `${nome} · Spa Pet & Ozonioterapia 🛁✨`, estilo: "base", animacao: "brilho" },
      { frase: `Pele Hidratada, Pelagem Brilhante & Perfumada 🐾`, estilo: "centro", animacao: "neon" },
      { frase: `Banho Relaxante sem Estresse ❤️`, estilo: "topo", animacao: "flutuante" },
      { frase: `Tosa Profissional na Tesoura & Máquina ✂️`, estilo: "badge", animacao: "pulso" },
    ];
  } else if (lower.includes("gato") || lower.includes("felino") || lower.includes("cat")) {
    opcoes = [
      { frase: `${nome} · Atendimento Cat Friendly 🐱✨`, estilo: "topo", animacao: "neon" },
      { frase: `Ambiente Silencioso & Especialistas Felinos 🐾`, estilo: "centro", animacao: "brilho" },
      { frase: `Seu Gatinho sem Estresse e com Todo Amor 💛`, estilo: "base", animacao: "flutuante" },
    ];
  } else if (lower.includes("castra") || lower.includes("cirurgi") || lower.includes("exame") || lower.includes("ultrassom") || lower.includes("raio")) {
    opcoes = [
      { frase: `${nome} · Centro Cirúrgico Moderno 🩺✨`, estilo: "badge", animacao: "brilho" },
      { frase: `Anestesia Inalatória & Monitoramento Total 💓`, estilo: "topo", animacao: "pulso" },
      { frase: `Diagnóstico Rápido e de Alta Precisão 🔬`, estilo: "centro", animacao: "neon" },
    ];
  } else {
    opcoes = [
      { frase: `${nome} · Cuidado e Amor com Seu Pet 🐾❤️`, estilo: "base", animacao: "brilho" },
      { frase: `Centrovet Cuidado Animal · Plantão 24h 🚨`, estilo: "topo", animacao: "neon" },
      { frase: `Medicina Veterinária com Excelência ✨`, estilo: "centro", animacao: "flutuante" },
      { frase: `Tudo para a Saúde e Felicidade do Seu Melhor Amigo 🐶🐱`, estilo: "badge", animacao: "pulso" },
    ];
  }

  const selecionada = opcoes[indiceOverlay % opcoes.length];
  return selecionada;
}

export const COMANDOS_CRIACAO_POSTS = [
  {
    slug: "/vacina",
    titulo: "💉 Campanha de Vacinação V10 & Antirrábica",
    categoria: "Vacinas",
    prompt: "Campanha de vacinação importada V10 e Antirrábica com 15% de desconto para cães e gatos",
    descricao: "Post de conscientização sobre reforço anual de vacinas e prevenção de viroses.",
  },
  {
    slug: "/banho",
    titulo: "🫧 Spa Pet & Banho com Ozonioterapia",
    categoria: "Banho & Tosa",
    prompt: "Spa Pet com banho relaxante, ozonioterapia bactericida e hidratação de pelagem",
    descricao: "Divulgação de cuidados estéticos, alívio de coceiras e tosa higiênica.",
  },
  {
    slug: "/tosa",
    titulo: "✂️ Tosa na Tesoura & Estética da Raça",
    categoria: "Banho & Tosa",
    prompt: "Tosa na tesoura para cães e gatos com profissionais especializados e estética da raça",
    descricao: "Apresentação de tosa especializada para Spitz, Shih Tzu, Poodle e outras raças.",
  },
  {
    slug: "/gatos",
    titulo: "🐱 Consultório Cat Friendly & Medicina Felina",
    categoria: "Consultas",
    prompt: "Atendimento veterinário Cat Friendly em ambiente silencioso sem contato com cães para gatos",
    descricao: "Medicina felina especializada focada em acolhimento sem estresse.",
  },
  {
    slug: "/castracao",
    titulo: "🏥 Mutirão de Castração Segura",
    categoria: "Cirurgias",
    prompt: "Campanha de castração segura com anestesia inalatória computadorizada e exames pré-operatórios",
    descricao: "Orientação sobre prevenção de tumores e longevidade do pet.",
  },
  {
    slug: "/exames",
    titulo: "🔬 Checkup Preventivo & Ultrassom",
    categoria: "Consultas",
    prompt: "Checkup clínico preventivo completo com exames laboratoriais de sangue e ultrassom veterinário",
    descricao: "Saúde geriátrica, prevenção de doenças renais e avaliação de rotina.",
  },
  {
    slug: "/odonto",
    titulo: "🦷 Odontologia Pet & Limpeza de Tártaro",
    categoria: "Consultas",
    prompt: "Tratamento periodontal e limpeza de tártaro por ultrassom para eliminar mau hálito e dor",
    descricao: "Conscientização sobre saúde bucal e prevenção de bactérias no coração e rins.",
  },
  {
    slug: "/antipulgas",
    titulo: "💊 Combate a Pulgas, Carrapatos e Vermes",
    categoria: "Pet Shop",
    prompt: "Kit de prevenção e combate a pulgas, carrapatos, vermes e leishmaniose com orientação veterinária",
    descricao: "Prevenção com comprimidos mastigáveis, coleiras e pipetas.",
  },
  {
    slug: "/plantao",
    titulo: "🚨 Plantão Veterinário 24h & Urgências",
    categoria: "Cirurgias",
    prompt: "Plantão veterinário emergencial em Janaúba para atendimento imediato de urgências e cirurgias",
    descricao: "Socorro imediato, UTI, oxigênio e suporte médico ininterrupto.",
  },
  {
    slug: "/petshop",
    titulo: "🛍️ Farmácia Veterinária & Rações Premium",
    categoria: "Pet Shop",
    prompt: "Farmácia veterinária completa com medicamentos e rações super premium para cães e gatos",
    descricao: "Ofertas de pet shop, petiscos saudáveis e brinquedos educativos.",
  },
  {
    slug: "/dicas",
    titulo: "💡 Dicas de Nutrição & Bem-Estar Pet",
    categoria: "Dicas de Saúde",
    prompt: "Dicas de cuidados diários, hidratação no calor e enriquecimento ambiental para pets",
    descricao: "Post educativo de alto salvamento e compartilhamento nas redes.",
  },
];

/**
 * MOTOR DE COPYWRITING VETERINÁRIO & PET SHOP COM IA
 * Gera títulos, legendas com múltiplos ângulos, hashtags e estratégias
 * para o Centrovet Cuidado Animal variando a cada clique!
 */
export function processAiPrompt(promptOuTitulo: string): {
  text: string;
  draft: Partial<PostDraft> & {
    hashtags: string;
    cta: string;
    promptFoto: string;
    ganchoAlgoritmo: string;
    dicaEngajamento: string;
  };
} {
  const inputOriginal = (promptOuTitulo || "").trim();
  const inputLimpo = inputOriginal || "Cuidado e saúde para cães e gatos";
  const nome = capitalizar(inputLimpo.replace(/^\/[a-z0-9_-]+\s*/i, ""));
  const lower = inputOriginal.toLowerCase();
  const tagNome = gerarHashtagDeNome(nome);

  indiceLegenda++;
  indiceHashtag++;

  // Detecta se há menção de desconto/porcentagem
  const matchPercent = lower.match(/(\d{1,2})\s*%/);
  const descontoDetectado = matchPercent ? parseInt(matchPercent[1], 10) : 0;
  const cupomGerado = descontoDetectado > 0 ? `PET${descontoDetectado}` : "";

  // 1. VACINAS E IMUNIZAÇÃO (/vacina)
  if (lower.includes("/vacina") || lower.includes("vacina") || lower.includes("v10") || lower.includes("v8") || lower.includes("raiva") || lower.includes("imuniz") || lower.includes("giardia") || lower.includes("gripe")) {
    const legendasVariadas = [
      `A carteirinha de vacinação do seu melhor amigo está em dia? 🐾💉\n\nVacinar é o maior ato de proteção e amor que você pode oferecer. No CentroVet Cuidado Animal, trabalhamos exclusivamente com vacinas importadas de alta eficácia, mantidas sob rigoroso controle térmico constante.\n\nProteja contra Cinomose, Parvovirose, Hepatite, Leptospirose, Raiva, Giárdia e Gripe Canina.\n\n👉 Não deixe para depois! Agende a vacinação pelo nosso WhatsApp.\n📌 Salve este post para lembrar da data do reforço anual!`,
      `Você sabia que muitos vírus sobrevivem no ambiente e podem contaminar pets mesmo dentro de casa? 🐶🐱💉\n\nManter o protocolo vacinal atualizado é fundamental para garantir uma vida longa e saudável para o seu companheiro. Aqui na CentroVet, a vacinação inclui uma pré-avaliação física completa pelo veterinário!\n\n💬 Quando foi a última dose do seu pet? Traga a carteirinha para avaliarmos gratuitamente!\n📲 Agendamento rápido pelo link da bio.`,
    ];

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);
    const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

    return {
      text: `✨ Copy de conscientização e agendamento de vacinação gerada para **${nome || "Vacinação Preventiva"}**!`,
      draft: {
        titulo: nome || "Campanha de Vacinação V10 & Antirrábica",
        legenda: legendaEscolhida,
        textoSobreMidia: overlayInfo.frase,
        estiloSobreMidia: overlayInfo.estilo,
        animacaoTexto: overlayInfo.animacao,
        corTexto: "dourado",
        categoria: "Vacinas",
        desconto: descontoDetectado || 15,
        cupom: cupomGerado || "VACINAPET15",
        preco: 115.0,
        hashtags: `#${tagNome || "vacinapet"} #vacinapet #v10importada #saudeanimal #centrovet #clinicaveterinaria #cuidadopet #janauba`,
        cta: "Agendar Vacinação no WhatsApp",
        ganchoAlgoritmo: "Alerta de saúde preventivo com pergunta direta que desperta responsabilidade do tutor.",
        dicaEngajamento: "Fotos de pets amigáveis ao lado do veterinário humanizam a clínica e aumentam os cliques.",
        promptFoto: `Cute golden retriever getting a gentle vaccine checkup by a caring veterinarian in a modern bright vet clinic in Janauba, warm atmosphere, 4k`,
      },
    };
  }

  // 2. BANHO, TOSA & SPA (/banho, /tosa)
  if (lower.includes("/banho") || lower.includes("/tosa") || lower.includes("banho") || lower.includes("tosa") || lower.includes("ozonio") || lower.includes("spa") || lower.includes("pelagem") || lower.includes("hidrat")) {
    const legendasVariadas = [
      `Seu pet merece um momento relaxante de puro carinho e bem-estar! 🛁✨🐶\n\nNosso Spa Pet conta com produtos hipoalergênicos de alta cosmética, água em temperatura controlada, secagem cuidadosa e toalhas individuais esterilizadas. E para peles sensíveis, nossa Ozonioterapia trata alergias, elimina fungos e deixa os pelos inacreditavelmente macios!\n\n✂️ Tosa na tesoura, tosa da raça e tosa higiênica com profissionais carinhosos e certificados.\n\n👉 Agende o horário do seu peludo pelo WhatsApp e garanta transporte seguro com nosso Táxi Dog!\n📌 Salve para o próximo fim de semana.`,
      `Olha o brilho desse pelo! ✨🐾 Mais do que estética, o banho e tosa regular é higiene e saúde para a pele do seu pet.\n\nNo CentroVet Cuidado Animal, nossa equipe trata cada cãozinho e gatinho com paciência, carinho e respeito aos seus limites. Sem estresse e com muito carinho!\n\n💬 O seu pet ama o dia do banho ou faz charme? Conta pra gente nos comentários!\n📲 Vagas limitadas para sábado, reserve já!`,
    ];

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);
    const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

    return {
      text: `✨ Copy de estética e Spa Pet criada com sucesso para **${nome || "Spa Pet & Ozonioterapia"}**!`,
      draft: {
        titulo: nome || "Spa Pet com Ozonioterapia & Banho Relaxante",
        legenda: legendaEscolhida,
        textoSobreMidia: overlayInfo.frase,
        estiloSobreMidia: overlayInfo.estilo,
        animacaoTexto: overlayInfo.animacao,
        corTexto: "amarelo",
        categoria: "Banho & Tosa",
        desconto: descontoDetectado || 20,
        cupom: cupomGerado || "SPAOZONIO",
        preco: 75.0,
        hashtags: `#${tagNome || "spapet"} #banhoetosa #spapet #ozonioterapia #centrovet #tosanatesoura #petcheiroso #janauba`,
        cta: "Reservar Horário de Banho",
        ganchoAlgoritmo: "Gancho visual de transformação antes/depois que estimula compartilhamentos com amigos.",
        dicaEngajamento: "Vídeos do pet relaxando na água ou sacudindo a espuma batem recordes de visualizações nos Reels.",
        promptFoto: `Adorable fluffy puppy wrapped in a soft warm towel after a luxury spa bubble bath, happy expression, 4k pet photography`,
      },
    };
  }

  // 3. ODONTOLOGIA PET (/odonto)
  if (lower.includes("/odonto") || lower.includes("odonto") || lower.includes("tartaro") || lower.includes("bucal") || lower.includes("dente") || lower.includes("boca") || lower.includes("halito")) {
    const legendaOdonto = `Você já sentiu aquele "bafinho" forte no seu pet? Cuidado: não é normal! 🦷🐶🐱\n\nO acúmulo de tártaro e placa bacteriana causa dor, perda de dentes e pode transportar bactérias diretamente para o coração e rins do seu amigo.\n\nNo CentroVet Cuidado Animal, realizamos profilaxia dentária ultrassônica segura com monitoramento completo.\n\n👉 Agende uma avaliação odontológica preventiva hoje mesmo!\n📌 Compartilhe essa dica de saúde com outros tutores.`;

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);

    return {
      text: `✨ Copy de saúde bucal e odontologia pet criada para **${nome || "Odontologia Veterinária"}**!`,
      draft: {
        titulo: nome || "Limpeza de Tártaro & Saúde Bucal Pet",
        legenda: legendaOdonto,
        textoSobreMidia: "Dentes Limpos, Vida Longa! 🦷✨",
        estiloSobreMidia: "badge",
        animacaoTexto: "brilho",
        corTexto: "dourado",
        categoria: "Consultas",
        desconto: descontoDetectado || 10,
        cupom: cupomGerado || "ODONTOPET10",
        preco: 190.0,
        hashtags: `#${tagNome || "odontopet"} #odontologiaveterinaria #saudebucalpet #tartarocanino #centrovet #janauba`,
        cta: "Avaliar Dentes do Pet",
        ganchoAlgoritmo: "Alerta de saúde bucal com quebra de mito sobre o mau hálito dos pets.",
        dicaEngajamento: "Mostrar a comparação antes e depois de dentes limpos atrai tutores preocupados.",
        promptFoto: `Smiling happy dog with clean white healthy teeth looking joyfully at camera, veterinary dental health, 4k`,
      },
    };
  }

  // 4. CONSULTAS, CHECKUPS & FELINOS (/gatos, /exames)
  if (lower.includes("/gatos") || lower.includes("/exames") || lower.includes("consulta") || lower.includes("checkup") || lower.includes("gato") || lower.includes("dermatolog") || lower.includes("cardiolog") || lower.includes("felino") || lower.includes("ultrassom") || lower.includes("sangue") || lower.includes("raio")) {
    const legendasVariadas = [
      `Cães e gatos não conseguem falar onde dói, por isso a consulta preventiva anual é indispensável! 🩺❤️\n\nNo CentroVet Cuidado Animal, oferecemos atendimento clínico geral e diversas especialidades: dermatologia, ortopedia, cardiologia, exames laboratoriais e medicina felina (ambiente Cat Friendly sem estresse).\n\nAvaliação física minuciosa, exames no local e suporte médico completo para a tranquilidade da sua família.\n\n👉 Agende a consulta de rotina do seu amigo pelo WhatsApp!\n📌 Compartilhe com quem tem um pet em casa.`,
      `Atenção tutores de gatinhos! 🐱✨ Os felinos possuem particularidades únicas e precisam de um ambiente silencioso e calmo para se sentirem seguros.\n\nNossa clínica conta com consultório exclusivo e protocolo Cat Friendly, minimizando ruídos e odores de outros animais. Cuidado gentil do jeito que os bichanos merecem.\n\n💬 Marque uma consulta para o seu gatinho hoje mesmo pelo WhatsApp!`,
    ];

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);
    const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

    return {
      text: `✨ Copy de saúde clínica e acolhimento gerada para **${nome || "Consulta Clínica Especializada"}**!`,
      draft: {
        titulo: nome || "Consulta Clínica & Checkup Preventivo",
        legenda: legendaEscolhida,
        textoSobreMidia: overlayInfo.frase,
        estiloSobreMidia: overlayInfo.estilo,
        animacaoTexto: overlayInfo.animacao,
        corTexto: "branco",
        categoria: "Consultas",
        desconto: descontoDetectado || 10,
        cupom: cupomGerado || "CHECKUP10",
        preco: 140.0,
        hashtags: `#${tagNome || "consultavet"} #consultaveterinaria #catfriendly #medicinaveterinaria #centrovet #checkuppet #saudefelina #janauba`,
        cta: "Agendar Consulta no WhatsApp",
        ganchoAlgoritmo: "Aviso de cuidado preventivo e medicina humanizada que gera salvamentos e consultas.",
        dicaEngajamento: "Fotos mostrando o carinho no atendimento geram alta empatia e confiança na marca.",
        promptFoto: `Female veterinary doctor smiling gently while examining a cute cat with a stethoscope in a warm modern clinic room, 4k`,
      },
    };
  }

  // 5. CIRURGIAS, CASTRAÇÃO & PLANTÃO (/castracao, /plantao)
  if (lower.includes("/castracao") || lower.includes("/plantao") || lower.includes("castra") || lower.includes("cirurgi") || lower.includes("emerg") || lower.includes("plantao") || lower.includes("24h") || lower.includes("urgenc")) {
    const legendasVariadas = [
      `A castração é um gesto de responsabilidade e carinho que previne tumores, infecções uterinas e fugas! 🐾🏥\n\nNo CentroVet Cuidado Animal, nosso centro cirúrgico é equipado com anestesia inalatória computadorizada, monitoramento cardíaco contínuo e ambiente 100% estéril. Pré e pós-operatório com suporte integral.\n\n👉 Tire suas dúvidas sobre castração segura com nossa equipe pelo WhatsApp!\n📌 Salve este post para consultar depois.`,
      `Emergência com seu pet em Janaúba? Não espere! Nosso plantão veterinário está a postos para atendimento de urgências clínicas e cirúrgicas. 🚨🐶🐱\n\nProntos para atender traumas, intoxicações, partos complicados e emergências com estrutura completa e suporte intensivo.\n\n📞 Ligue agora no plantão: (38) 3821-6093 ou chame no WhatsApp: (38) 99211-9984!`,
    ];

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);
    const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

    return {
      text: `✨ Copy cirúrgica e de emergência preparada para **${nome || "Centro Cirúrgico & Castração Segura"}**!`,
      draft: {
        titulo: nome || "Castração Segura com Anestesia Inalatória",
        legenda: legendaEscolhida,
        textoSobreMidia: overlayInfo.frase,
        estiloSobreMidia: overlayInfo.estilo,
        animacaoTexto: overlayInfo.animacao,
        corTexto: "dourado",
        categoria: "Cirurgias",
        desconto: descontoDetectado || 10,
        cupom: cupomGerado || "CASTRAPET10",
        preco: 250.0,
        hashtags: `#${tagNome || "castracaosegura"} #castracaoresponsavel #cirurgiaveterinaria #plantao24h #centrovet #emergenciaveterinaria #janauba`,
        cta: "Falar com Plantão no WhatsApp",
        ganchoAlgoritmo: "Autoridade médica veterinária com foco em segurança do paciente e anestesia moderna.",
        dicaEngajamento: "Esclarecer mitos sobre a castração estimula muitos comentários e dúvidas na publicação.",
        promptFoto: `High-tech veterinary operating surgical theater with modern monitors and caring surgical team, clean sterile environment, 4k`,
      },
    };
  }

  // 6. ANTIPARASITÁRIOS, FARMÁCIA & PET SHOP (/antipulgas, /petshop)
  if (lower.includes("/antipulgas") || lower.includes("/petshop") || lower.includes("pulga") || lower.includes("carrapato") || lower.includes("verme") || lower.includes("remedio") || lower.includes("farmacia") || lower.includes("racao") || lower.includes("acessorio") || lower.includes("pet shop")) {
    const legendaPetShop = `Proteção total contra pulgas, carrapatos e vermes! 💊🐾\n\nNo CentroVet Cuidado Animal, você encontra a farmácia veterinária mais completa de Janaúba, além de rações Super Premium, petiscos naturais e brinquedos para o enriquecimento ambiental do seu pet.\n\n👉 Venha conferir ou peça pelo WhatsApp com entrega rápida!\n📌 Proteja seu lar e seu peludo hoje mesmo.`;

    return {
      text: `✨ Copy promocional de farmácia e pet shop gerada para **${nome || "Prevenção & Farmácia Pet"}**!`,
      draft: {
        titulo: nome || "Combate a Pulgas, Carrapatos e Vermes",
        legenda: legendaPetShop,
        textoSobreMidia: "Proteção Total para o Seu Pet 🛡️🐾",
        estiloSobreMidia: "base",
        animacaoTexto: "brilho",
        corTexto: "amarelo",
        categoria: "Pet Shop",
        desconto: descontoDetectado || 10,
        cupom: cupomGerado || "PREVINE10",
        preco: 85.0,
        hashtags: `#${tagNome || "farmaciapet"} #antipulgas #farmaciaveterinaria #racaopremium #centrovet #petshopjanauba #janauba`,
        cta: "Comprar pelo WhatsApp",
        ganchoAlgoritmo: "Urgência de proteção contra doenças transmitidas por carrapatos e pulgas.",
        dicaEngajamento: "Posts com fotos de produtos e dicas de dosagem geram perguntas no direct e WhatsApp.",
        promptFoto: `Happy smiling dog sitting next to premium pet care products in a bright modern veterinary pharmacy, 4k`,
      },
    };
  }

  // 7. GENÉRICO VETERINÁRIO & DICAS DE SAÚDE (/dicas)
  const legendasVariadas = [
    `Cuidar do seu pet é a nossa maior vocação! Conheça as novidades e serviços do CentroVet Cuidado Animal: ${nome}! 🐾❤️\n\nConsultas, vacinas importadas, exames laboratoriais, centro cirúrgico, banho & tosa com ozonioterapia e farmácia completa no local.\n\n👉 Agende um horário ou tire suas dúvidas com nossa equipe pelo WhatsApp!\n📌 Marque aquele amigo tutor que quer o melhor para o seu pet.`,
    `A saúde do seu companheiro em primeiro lugar: venha conhecer o padrão de cuidado da CentroVet Cuidado Animal! 🐶🐱✨\n\nEstrutura moderna, equipe apaixonada e médicos veterinários dedicados para você ter tranquilidade em todos os momentos.\n\n💬 Como podemos ajudar o seu peludo hoje? Envie uma mensagem!`,
  ];

  const overlayInfo = gerarFraseOverlayIA(inputOriginal);
  const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

  return {
    text: `✨ Post completo para o CentroVet criado para **${nome}**!`,
    draft: {
      titulo: nome,
      legenda: legendaEscolhida,
      textoSobreMidia: overlayInfo.frase,
      estiloSobreMidia: overlayInfo.estilo,
      animacaoTexto: overlayInfo.animacao,
      corTexto: "dourado",
      categoria: "Dicas de Saúde",
      desconto: descontoDetectado,
      cupom: cupomGerado,
      preco: 120.0,
      hashtags: `#${tagNome || "centrovet"} #centrovet #cuidadoanimal #clinicaveterinaria #petlovers #bemestaranimal #saudepet #janauba`,
      cta: "Conhecer Nossos Cuidados",
      ganchoAlgoritmo: "Apresentação institucional focada em amor pelos animais e conveniência do tutor.",
      dicaEngajamento: "Perguntar a raça e a idade do pet do seguidor aumenta em 4x as respostas no post.",
      promptFoto: `Happy smiling dog and sweet cat sitting together in front of a modern cozy veterinary clinic, bright daylight, professional photo, 4k`,
    },
  };
}

