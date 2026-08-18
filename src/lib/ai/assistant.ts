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
 * Retorna uma frase de impacto sobre a mídia diferente a cada clique
 */
export function gerarFraseOverlayIA(produtoOuTitulo: string): {
  frase: string;
  estilo: "topo" | "centro" | "base" | "badge";
  animacao: "neon" | "brilho" | "flutuante" | "fogo" | "pulso";
} {
  const input = (produtoOuTitulo || "Especialidade").trim();
  const nome = capitalizar(input);
  const lower = input.toLowerCase();
  indiceOverlay++;

  let opcoes: Array<{
    frase: string;
    estilo: "topo" | "centro" | "base" | "badge";
    animacao: "neon" | "brilho" | "flutuante" | "fogo" | "pulso";
  }> = [];

  if (lower.includes("doce de leite") || lower.includes("leite condensado") || lower.includes("caramelo")) {
    opcoes = [
      { frase: `${nome} · Ponto de Colher 🍯`, estilo: "base", animacao: "brilho" },
      { frase: `Cremoso, Aveludado & Feito na Casa ✨`, estilo: "centro", animacao: "neon" },
      { frase: `Aquele Gostinho Caseiro Inesquecível 🍯`, estilo: "base", animacao: "flutuante" },
      { frase: `Receita Tradicional de Família 🌾`, estilo: "topo", animacao: "pulso" },
      { frase: `Derrete na Boca · Prove Hoje 🤤`, estilo: "badge", animacao: "fogo" },
      { frase: `Pura Perfeição Artesanal 🍯`, estilo: "base", animacao: "brilho" },
    ];
  } else if (lower.includes("bolo") || lower.includes("torta") || lower.includes("cenoura") || lower.includes("morango") || lower.includes("chocolate")) {
    opcoes = [
      { frase: `${nome} · Fatia dos Sonhos 🍰`, estilo: "base", animacao: "brilho" },
      { frase: `Massa Fofinha com Cobertura Generosa ✨`, estilo: "centro", animacao: "neon" },
      { frase: `O Café da Tarde Perfeito Te Espera ☕`, estilo: "topo", animacao: "flutuante" },
      { frase: `Receita Especial da Nossa Confeitaria 🍰`, estilo: "base", animacao: "pulso" },
      { frase: `Sabor Artesanal em Cada Fatia ❤️`, estilo: "badge", animacao: "fogo" },
      { frase: `Impossível Comer um Pedaço Só 🤤`, estilo: "centro", animacao: "brilho" },
    ];
  } else if (lower.includes("pão") || lower.includes("pao") || lower.includes("croissant") || lower.includes("queijo") || lower.includes("baguete") || lower.includes("sourdough")) {
    opcoes = [
      { frase: `Fornada Quentinha · ${nome} 🥖`, estilo: "topo", animacao: "fogo" },
      { frase: `Casquinha Crocante & Miolo Macio ✨`, estilo: "base", animacao: "brilho" },
      { frase: `Estala na Mão & Derrete a Manteiga 🧈`, estilo: "centro", animacao: "neon" },
      { frase: `Fermentação Natural de Verdade 🌾`, estilo: "badge", animacao: "pulso" },
      { frase: `Saindo do Forno Agora Mesmo 🥖`, estilo: "topo", animacao: "flutuante" },
      { frase: `Tradição & Sabor de Padaria Raiz ❤️`, estilo: "base", animacao: "brilho" },
    ];
  } else if (lower.includes("salgado") || lower.includes("coxinha") || lower.includes("empada") || lower.includes("pastel") || lower.includes("quiche")) {
    opcoes = [
      { frase: `${nome} · Massa Fininha & Recheio Farto 🥐`, estilo: "badge", animacao: "fogo" },
      { frase: `Crocante por Fora, Cremoso por Dentro 🤤`, estilo: "centro", animacao: "neon" },
      { frase: `Frito e Assado na Hora pra Você ✨`, estilo: "topo", animacao: "brilho" },
      { frase: `A Pausa Perfeita para a Sua Tarde 🥐`, estilo: "base", animacao: "flutuante" },
      { frase: `O Verdadeiro Salgado Artesanal 🤤`, estilo: "badge", animacao: "pulso" },
    ];
  } else if (lower.includes("café") || lower.includes("cafe") || lower.includes("cappuccino") || lower.includes("expresso") || lower.includes("latte")) {
    opcoes = [
      { frase: `${nome} · Grãos Nobres Moídos na Hora ☕`, estilo: "topo", animacao: "brilho" },
      { frase: `Aquele Aroma que Abraça o Seu Dia ✨`, estilo: "centro", animacao: "neon" },
      { frase: `Cremoso, Quentinho & Aconchegante ☕`, estilo: "base", animacao: "flutuante" },
      { frase: `O Combustível Perfeito pra Sua Manhã ⚡`, estilo: "badge", animacao: "fogo" },
    ];
  } else {
    opcoes = [
      { frase: `${nome} · Feito Hoje com Amor ✨`, estilo: "base", animacao: "brilho" },
      { frase: `Especialidade Fresquinha da Casa 🥖`, estilo: "centro", animacao: "neon" },
      { frase: `Sabor Inconfundível da Panificadora ❤️`, estilo: "topo", animacao: "flutuante" },
      { frase: `Qualidade Artesanal em Cada Detalhe 🌾`, estilo: "badge", animacao: "pulso" },
      { frase: `Uma Experiência para o Seu Paladar 🤤`, estilo: "base", animacao: "fogo" },
    ];
  }

  const selecionada = opcoes[indiceOverlay % opcoes.length];
  return selecionada;
}

/**
 * MOTOR DE COPYWRITING DINÂMICO GASTRONÔMICO COM IA
 * Gera títulos, legendas com múltiplos ângulos, hashtags e estratégias
 * variando a cada clique!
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
  const inputLimpo = inputOriginal || "Pão quentinho e doces artesanais";
  const nome = capitalizar(inputLimpo);
  const lower = inputLimpo.toLowerCase();
  const tagNome = gerarHashtagDeNome(inputLimpo);

  indiceLegenda++;
  indiceHashtag++;

  // Detecta se há menção de desconto/porcentagem
  const matchPercent = lower.match(/(\d{1,2})\s*%/);
  const descontoDetectado = matchPercent ? parseInt(matchPercent[1], 10) : 0;
  const cupomGerado = descontoDetectado > 0 ? `DOCE${descontoDetectado}` : "";

  // 1. DOCE DE LEITE
  if (lower.includes("doce de leite") || lower.includes("leite condensado") || lower.includes("caramelo")) {
    const legendasVariadas = [
      `Aquele gostinho de infância que conforta a alma: nosso ${nome} é preparado no ponto perfeito de colher, com cozimento lento e textura ultra aveludada. 🍯✨\n\nFeito artesanalmente na Panificadora Doce Sabor, sem pressa e com ingredientes nobres. Combina perfeitamente com uma fatia de queijo minas, pão quentinho ou para comer direto no pote!\n\n👉 Envie este post para quem ama um bom doce caseiro!\n📌 Salve para não esquecer de provar no balcão hoje.`,
      `Sabe aquele doce de leite com brilho dourado e textura acetinada que desmancha na boca? É exatamente esse que sai da nossa cozinha todos os dias! 🍯💛\n\nProduzido artesanalmente em pequenos lotes para garantir o máximo frescor e cremosidade. Uma colherada e você vai entender por que ele é um dos nossos maiores orgulhos.\n\n💬 Você prefere comer puro de colher ou no pão com queijo? Me conta aqui embaixo!\n🏷️ Disponível para pronta-entrega na loja.`,
      `Tradição que se prova em cada colherada: conheça o ${nome} da Panificadora Doce Sabor! 🍯🤤\n\nCozido pacientemente em fogo brando até atingir aquele tom caramelo perfeito e consistência única. Sem conservantes artificiais, feito com afeto e leite selecionado.\n\n👉 Marque a pessoa que te deve um pote dessa maravilha!\n📌 Toque no link da bio para encomendar pelo WhatsApp.`,
    ];

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);
    const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

    return {
      text: `✨ Copy sensorial criada com sucesso para **${nome}**!`,
      draft: {
        titulo: nome,
        legenda: legendaEscolhida,
        textoSobreMidia: overlayInfo.frase,
        estiloSobreMidia: overlayInfo.estilo,
        animacaoTexto: overlayInfo.animacao,
        corTexto: "dourado",
        categoria: "Doces",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 16.5,
        hashtags: `#${tagNome} #docedeleitecaseiro #panificadocesabor #confeitariaartesanal #docescaseiros #horadocafe #saborafetuoso`,
        cta: "Garantir meu Doce de Leite",
        ganchoAlgoritmo: "Gancho afetivo de memória olfativa e gustativa focado em compartilhamento via Direct.",
        dicaEngajamento: "Destaque o brilho dourado e a textura da colher para reter a atenção nos primeiros 3 segundos.",
        promptFoto: `Artisan delicious creamy ${nome} in rustic glass jar with wooden spoon dripping golden caramel texture, warm bakery lighting, 4k food photography`,
      },
    };
  }

  // 2. BOLOS & TORTAS
  if (lower.includes("bolo") || lower.includes("torta") || lower.includes("cenoura") || lower.includes("fubá") || lower.includes("morango") || lower.includes("chocolate")) {
    const legendasVariadas = [
      `Tem combinação melhor do que uma fatia de ${nome} quentinha com uma xícara de café passado na hora? 🍰☕\n\nMassa super fofinha, receita tradicional de família e cobertura generosa preparada todos os dias pela nossa confeitaria. O café da tarde perfeito te espera aqui na Panificadora Doce Sabor!\n\n✨ Disponível em fatias no balcão ou sob encomenda inteiro para sua família.\n\n💬 Quem aí não resiste a um pedaço desses? Deixe um ❤️ nos comentários!\n📌 Salve para passar aqui mais tarde.`,
      `O abraço em forma de doce que o seu dia merece: acabamos de cortar uma fornada fresca de ${nome}! 🍰🤤\n\nTextura aveludada, aroma irresistível que perfuma toda a loja e ingredientes selecionados com o padrão de qualidade que você já conhece. Perfeito para comemorar pequenas vitórias ou transformar a tarde em um momento especial.\n\n👉 Envie para aquela pessoa especial que merece uma fatia hoje!\n📲 Encomendas e reservas pelo WhatsApp no link da bio.`,
      `Aquele clássico artesanal preparado com o maior carinho: nosso ${nome} está te esperando na vitrine! 🍰✨\n\nCada detalhe é pensado para entregar uma experiência gastronômica inesquecível a cada garfada. Venha saborear no nosso balcão aconchegante com aquele cafezinho especial.\n\n💬 Qual seu sabor de bolo favorito da nossa padaria? Conta pra gente!\n📌 Salve o post para não perder.`,
    ];

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);
    const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

    return {
      text: `✨ Legenda irresistível criada para **${nome}**!`,
      draft: {
        titulo: nome,
        legenda: legendaEscolhida,
        textoSobreMidia: overlayInfo.frase,
        estiloSobreMidia: overlayInfo.estilo,
        animacaoTexto: overlayInfo.animacao,
        corTexto: "dourado",
        categoria: "Doces",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 28.0,
        hashtags: `#${tagNome} #bolocaseiro #confeitariacomamor #panificadocesabor #cafedatarde #bolosartesanais #docescaseiros`,
        cta: "Pedir pelo WhatsApp",
        ganchoAlgoritmo: "Convite direto para interação com pergunta aberta e apelo de apetite imediato.",
        dicaEngajamento: "Mostre o corte da fatia fofinha com calda escorrendo para disparar o desejo de consumo.",
        promptFoto: `Delicious fresh baked ${nome} slice on elegant ceramic plate with dripping glossy topping, warm cozy cafe atmosphere, 4k photography`,
      },
    };
  }

  // 3. PÃES & FORNADAS
  if (lower.includes("pão") || lower.includes("pao") || lower.includes("croissant") || lower.includes("queijo") || lower.includes("baguete") || lower.includes("sourdough")) {
    const legendasVariadas = [
      `Aquele estalo crocante da casca dourada e o miolo macio que abraça a manteiga... Nosso ${nome} é fruto de fermentação lenta e paciência artesanal. 🥖🌾\n\nAssado de hora em hora para que você leve para casa sempre quentinho e no ponto perfeito. O verdadeiro pão de padaria tradicional te espera no balcão da Panificadora Doce Sabor.\n\n⏰ Fornadas frescas saindo agora mesmo!\n💬 Qual o seu recheio favorito para acompanhar? Manteiga, requeijão ou queijo tostado?`,
      `O som da casca crocante quebrando logo cedo é a nossa música favorita: ${nome} quentinho no balcão! 🥐✨\n\nFarinha especial, fermentação natural e assamento cuidadoso para garantir leveza e digestibilidade incomparáveis. Venha buscar o seu antes que acabe a fornada!\n\n👉 Marque quem vai passar na padaria para buscar o pão hoje!\n📌 Salve para lembrar os horários das fornadas.`,
      `Pão de verdade, feito com alma e tradição: experimente o nosso ${nome}! 🥖🤤\n\nSem atalhos industriais, com o tempo de descanso que a massa pede e aquele aroma rústico inconfundível. Uma delícia para o café da manhã ou para o lanche da noite.\n\n👉 Peça pelo WhatsApp ou retire no balcão: Rua das Acácias, 214 — Centro.`,
    ];

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);
    const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

    return {
      text: `✨ Legenda crocante gerada para **${nome}**!`,
      draft: {
        titulo: nome,
        legenda: legendaEscolhida,
        textoSobreMidia: overlayInfo.frase,
        estiloSobreMidia: overlayInfo.estilo,
        animacaoTexto: overlayInfo.animacao,
        corTexto: "amarelo",
        categoria: "Pães",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 18.9,
        hashtags: `#${tagNome} #paoquentinho #fermentacaonatural #panificadocesabor #padariadebairro #crocante #paodeverdade`,
        cta: "Ver Horários das Fornadas",
        ganchoAlgoritmo: "Pergunta sobre rotina matinal que estimula respostas rápidas de clientes locais.",
        dicaEngajamento: "Fotos com vapor saindo do pão e manteiga derretida geram altos salvamentos.",
        promptFoto: `Freshly baked golden artisan ${nome} on rustic baker wooden paddle with steam rising, flour dust, warm bakery lighting, 4k`,
      },
    };
  }

  // 4. SALGADOS
  if (lower.includes("coxinha") || lower.includes("empada") || lower.includes("salgado") || lower.includes("pastel") || lower.includes("quiche")) {
    const legendasVariadas = [
      `Douradinho por fora, massa fininha e aquele recheio farto e temperado com ervas frescas. Nosso ${nome} é a estrela do lanche da tarde! 🥐🤤\n\nFrito ou assado na hora para garantir a máxima crocância e cremosidade. Perfeito para a sua pausa rápida ou para levar em caixas para sua festa e reunião.\n\n👉 Marque aqui aquele amigo que é apaixonado por um salgado quentinho!\n📌 Salve para não esquecer de pedir quando bater a fome.`,
      `Massa crocante, recheio fumegante e cremosidade sem igual: conheça o ${nome} da Panificadora Doce Sabor! 🥐✨\n\nPreparado todos os dias com ingredientes nobres e aquele tempero especial de família. Impossível comer um só!\n\n💬 Você prefere com café gelado ou um suco natural? Deixe nos comentários!\n📲 Encomendas em quantidade pelo WhatsApp.`,
    ];

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);
    const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

    return {
      text: `✨ Copy saborosa gerada para **${nome}**!`,
      draft: {
        titulo: nome,
        legenda: legendaEscolhida,
        textoSobreMidia: overlayInfo.frase,
        estiloSobreMidia: overlayInfo.estilo,
        animacaoTexto: overlayInfo.animacao,
        corTexto: "dourado",
        categoria: "Salgados",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 8.5,
        hashtags: `#${tagNome} #salgadosartesanais #horadolanche #panificadocesabor #crocantedemais #lanchedatarde`,
        cta: "Pedir Salgados Quentinhos",
        ganchoAlgoritmo: "Gancho de desejo imediato focado no horário do almoço e lanche da tarde.",
        dicaEngajamento: "O corte do salgado mostrando o recheio cremoso e fumegante é o formato mais viral.",
        promptFoto: `Crispy golden brown ${nome} broken in half showing steaming delicious creamy filling, professional appetizing food photography, 4k`,
      },
    };
  }

  // 5. BEBIDAS & CAFÉS
  if (lower.includes("café") || lower.includes("cafe") || lower.includes("cappuccino") || lower.includes("expresso") || lower.includes("latte")) {
    const legendasVariadas = [
      `O dia só começa de verdade depois de uma boa xícara de ${nome}! Grãos selecionados, torra equilibrada e aquele aroma que perfuma todo o ambiente. ☕✨\n\nSeja para despertar pela manhã ou para acompanhar seu pão favorito à tarde, nossa cafeteria prepara cada xícara com precisão e carinho.\n\n👉 Envie para quem precisa de um café reforçado hoje!\n📌 Salve para o seu próximo café da manhã na Panificadora Doce Sabor.`,
      `A pausa mais esperada do seu dia: venha tomar um ${nome} cremoso na Panificadora Doce Sabor! ☕💛\n\nExtraído no ponto ideal para valorizar as notas sensoriais dos melhores grãos do Brasil. O par perfeito para a sua fatia de bolo ou pão na chapa.\n\n💬 Como você gosta do seu café? Puro, com canela ou com bastante espuma?`,
    ];

    const overlayInfo = gerarFraseOverlayIA(inputOriginal);
    const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

    return {
      text: `✨ Legenda acolhedora criada para **${nome}**!`,
      draft: {
        titulo: nome,
        legenda: legendaEscolhida,
        textoSobreMidia: overlayInfo.frase,
        estiloSobreMidia: overlayInfo.estilo,
        animacaoTexto: overlayInfo.animacao,
        corTexto: "branco",
        categoria: "Bebidas",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 7.5,
        hashtags: `#${tagNome} #cafeespecial #cafeteria #panificadocesabor #pausaparaocafe #aromaartesanal`,
        cta: "Venha Tomar um Café",
        ganchoAlgoritmo: "Storytelling de rotina e conexão sensorial com apreciadores de café.",
        dicaEngajamento: "Fotos da xícara com vapor ou latte art elegante geram alto engajamento no feed matinal.",
        promptFoto: `Steaming cup of artisan ${nome} with latte art on wooden rustic table with coffee beans around, warm morning sunlight, 4k`,
      },
    };
  }

  // 6. GENÉRICO INTELIGENTE MULTI-VARIAÇÃO
  const legendasVariadas = [
    `Tem novidade deliciosa na nossa vitrine: venha se encantar com o nosso ${nome}! Preparado artesanalmente com receita tradicional e ingredientes selecionados da Panificadora Doce Sabor. 🥖✨\n\nCuidado em cada detalhe, textura perfeita e aquele sabor inconfundível que só quem faz com amor consegue entregar. Perfeito para o seu café ou para levar para quem você ama!\n\n👉 Já passou para experimentar hoje? Conte pra gente nos comentários!\n📌 Salve para não perder essa delícia.`,
    `A estrela do dia na Panificadora Doce Sabor: ${nome} fresquinho e feito com dedicação artesanal! ✨🤤\n\nReceita autêntica, textura impecável e aquele carinho caseiro em cada preparo. Uma verdadeira tentação para transformar a sua rotina.\n\n💬 Marque alguém que precisa provar essa delícia com você hoje!\n📲 Peça pelo WhatsApp ou retire no balcão.`,
  ];

  const overlayInfo = gerarFraseOverlayIA(inputOriginal);
  const legendaEscolhida = legendasVariadas[indiceLegenda % legendasVariadas.length];

  return {
    text: `✨ Post estratégico criado sob medida para **${nome}**!`,
    draft: {
      titulo: nome,
      legenda: legendaEscolhida,
      textoSobreMidia: overlayInfo.frase,
      estiloSobreMidia: overlayInfo.estilo,
      animacaoTexto: overlayInfo.animacao,
      corTexto: "dourado",
      categoria: "Doces",
      desconto: descontoDetectado,
      cupom: cupomGerado,
      preco: 15.0,
      hashtags: `#${tagNome} #panificadocesabor #artesanal #padariagourmet #docescaseiros #saborespecial`,
      cta: "Experimentar Agora",
      ganchoAlgoritmo: "Apresentação de produto com prova de frescor diário e chamada amigável para comentários.",
      dicaEngajamento: "Perguntas de feedback simples aumentam a retenção do público no perfil.",
      promptFoto: `Artisan delicious gourmet ${nome} freshly prepared in bakery showcase, appetizing food styling, warm studio lighting, 4k ultra-detailed`,
    },
  };
}
