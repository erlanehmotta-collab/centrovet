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

// Formata texto com inicial maiúscula
function capitalizar(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Limpa caracteres especiais para criar hashtags
function gerarHashtagDeNome(nome: string): string {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

/**
 * MOTOR DE COPYWRITING DINÂMICO GASTRONÔMICO COM IA
 * Gera títulos, legendas para Instagram e Site, overlays de foto e hashtags
 * 100% personalizados de acordo com o produto ou título informado pelo usuário!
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
  const inputLimpo = inputOriginal || "Pão quentinho e doce caseiro";
  const lower = inputLimpo.toLowerCase();

  // Detecta se há menção de desconto/porcentagem
  const matchPercent = lower.match(/(\d{1,2})\s*%/);
  const descontoDetectado = matchPercent ? parseInt(matchPercent[1], 10) : 0;
  const cupomGerado = descontoDetectado > 0 ? `DOCE${descontoDetectado}` : "";

  // 1. DOCES & CONFEITARIA ESPECÍFICA (Ex: doce de leite, brigadeiro, bolo, torta, sonho, pudim, chocolate)
  if (
    lower.includes("doce de leite") ||
    lower.includes("leite condensado") ||
    lower.includes("caramelo")
  ) {
    const nomeItem = inputOriginal || "Doce de Leite Artesanal";
    const tagNome = gerarHashtagDeNome(nomeItem);
    return {
      text: `✨ Copy sensorial criada com sucesso para **${nomeItem}**!`,
      draft: {
        titulo: capitalizar(nomeItem),
        legenda: `Aquele gostinho de infância que conforta a alma: nosso ${nomeItem} é preparado no ponto perfeito de colher, com cozimento lento e textura ultra aveludada. 🍯✨\n\nFeito artesanalmente na Panificadora Doce Sabor, sem pressa e com ingredientes de verdade. Combina perfeitamente com uma fatia de queijo minas, pão quentinho ou para comer direto no pote!\n\n👉 Envie este post para quem ama um bom doce caseiro!\n📌 Salve para não esquecer de provar no balcão hoje.`,
        textoSobreMidia: `${capitalizar(nomeItem)} · Ponto de Colher 🍯`,
        estiloSobreMidia: "base",
        categoria: "Doces",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 16.5,
        hashtags: `#${tagNome} #docedeleitecaseiro #panificadocesabor #confeitariaartesanal #docescaseiros #horadocafe #saborafetuoso`,
        cta: "Garantir meu Doce de Leite",
        ganchoAlgoritmo: "Gancho afetivo de memória olfativa e gustativa focado em compartilhamento via Direct.",
        dicaEngajamento: "Destaque o brilho dourado e a textura da colher para reter a atenção nos primeiros 3 segundos.",
        promptFoto: `Artisan delicious creamy ${nomeItem} in rustic glass jar with wooden spoon dripping golden caramel texture, warm bakery lighting, 4k food photography`,
      },
    };
  }

  if (
    lower.includes("bolo") ||
    lower.includes("torta") ||
    lower.includes("cenoura") ||
    lower.includes("fubá") ||
    lower.includes("fuba") ||
    lower.includes("morango") ||
    lower.includes("limão") ||
    lower.includes("limao")
  ) {
    const nomeItem = inputOriginal || "Bolo Artesanal Caseiro";
    const tagNome = gerarHashtagDeNome(nomeItem);
    return {
      text: `✨ Legenda irresistível criada para **${nomeItem}**!`,
      draft: {
        titulo: capitalizar(nomeItem),
        legenda: `Tem combinação melhor do que uma fatia de ${nomeItem} quentinha com uma xícara de café passado na hora? 🍰☕\n\nMassa super fofinha, receita tradicional de família e cobertura generosa preparada todos os dias pela nossa confeitaria. O café da tarde perfeito te espera aqui na Panificadora Doce Sabor!\n\n✨ Disponível em fatias no balcão ou sob encomenda inteiro para sua família.\n\n💬 Quem aí não resiste a um pedaço desses? Deixe um ❤️ nos comentários!\n📌 Salve para passar aqui mais tarde.`,
        textoSobreMidia: `${capitalizar(nomeItem)} · Massa Fofinha 🍰`,
        estiloSobreMidia: "base",
        categoria: "Doces",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 28.0,
        hashtags: `#${tagNome} #bolocaseiro #confeitariacomamor #panificadocesabor #cafedatarde #bolosartesanais #docescaseiros`,
        cta: "Pedir pelo WhatsApp",
        ganchoAlgoritmo: "Convite direto para interação com pergunta aberta e apelo de apetite imediato.",
        dicaEngajamento: "Mostre o corte da fatia fofinha com calda escorrendo para disparar o desejo de consumo.",
        promptFoto: `Delicious fresh baked ${nomeItem} slice on elegant ceramic plate with dripping glossy topping, warm cozy cafe atmosphere, 4k photography`,
      },
    };
  }

  if (
    lower.includes("brigadeiro") ||
    lower.includes("chocolate") ||
    lower.includes("trufa") ||
    lower.includes("bombom") ||
    lower.includes("ganache") ||
    lower.includes("nutella")
  ) {
    const nomeItem = inputOriginal || "Brigadeiro Gourmet Belga";
    const tagNome = gerarHashtagDeNome(nomeItem);
    return {
      text: `✨ Copy de alta conversão gerada para **${nomeItem}**!`,
      draft: {
        titulo: capitalizar(nomeItem),
        legenda: `Para quem não abre mão do chocolate nobre de verdade: nosso ${nomeItem} é enrolado à mão diariamente com textura que derrete na boca. 🍫✨\n\nO equilíbrio exato entre o cacau encorpado e a cremosidade artesanal da Panificadora Doce Sabor. Perfeito para presentear quem você ama ou para adoçar o seu dia!\n\n👉 Marque nos comentários a pessoa que vai te pagar um desses hoje!\n📌 Salve o post para garantir sua caixinha.`,
        textoSobreMidia: `${capitalizar(nomeItem)} · Chocolate Puro 🍫`,
        estiloSobreMidia: "badge",
        categoria: "Doces",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 4.5,
        hashtags: `#${tagNome} #chocolatenobre #brigadeirogourmet #panificadocesabor #docesfinos #confeitariaartesanal`,
        cta: "Encomendar Caixinha",
        ganchoAlgoritmo: "Gatilho de marcação de amigos nos comentários para ampliar alcance orgânico.",
        dicaEngajamento: "Fotos macro com granulado brilhante aumentam a taxa de clique nos primeiros minutos.",
        promptFoto: `Gourmet artisan ${nomeItem} with glossy chocolate texture and luxury sprinkles on dark stone plate, macro professional 4k lighting`,
      },
    };
  }

  // 2. PÃES & FORNADAS (Ex: pão francês, sourdough, fermentação natural, croissant, baguete, pão de queijo)
  if (
    lower.includes("pão") ||
    lower.includes("pao") ||
    lower.includes("croissant") ||
    lower.includes("baguete") ||
    lower.includes("queijo") ||
    lower.includes("ciabatta") ||
    lower.includes("brioche") ||
    lower.includes("sourdough")
  ) {
    const nomeItem = inputOriginal || "Pão de Fermentação Natural";
    const tagNome = gerarHashtagDeNome(nomeItem);
    return {
      text: `✨ Legenda crocante e apetitosa gerada para **${nomeItem}**!`,
      draft: {
        titulo: capitalizar(nomeItem),
        legenda: `Aquele estalo crocante da casca dourada e o miolo macio que abraça a manteiga... Nosso ${nomeItem} é fruto de fermentação lenta e paciência artesanal. 🥖🌾\n\nAssado de hora em hora para que você leve para casa sempre quentinho e no ponto perfeito. O verdadeiro pão de padaria tradicional te espera no balcão da Panificadora Doce Sabor.\n\n⏰ Fornadas frescas saindo agora mesmo!\n💬 Qual o seu recheio favorito para acompanhar? Manteiga, requeijão ou queijo tostado?`,
        textoSobreMidia: `Fornada Quentinha · ${capitalizar(nomeItem)} 🥖`,
        estiloSobreMidia: "topo",
        categoria: "Pães",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 18.9,
        hashtags: `#${tagNome} #paoquentinho #fermentacaonatural #panificadocesabor #padariadebairro #crocante #paodeverdade`,
        cta: "Ver Horários das Fornadas",
        ganchoAlgoritmo: "Pergunta sobre rotina matinal que estimula respostas rápidas de clientes locais.",
        dicaEngajamento: "Fotos com vapor saindo do pão e manteiga derretida geram altos salvamentos.",
        promptFoto: `Freshly baked golden artisan ${nomeItem} on rustic baker wooden paddle with steam rising, flour dust, warm bakery lighting, 4k`,
      },
    };
  }

  // 3. SALGADOS (Ex: coxinha, empada, esfiha, quiche, pastel, enroladinho)
  if (
    lower.includes("coxinha") ||
    lower.includes("empada") ||
    lower.includes("salgado") ||
    lower.includes("pastel") ||
    lower.includes("esfiha") ||
    lower.includes("quiche") ||
    lower.includes("folhado")
  ) {
    const nomeItem = inputOriginal || "Salgado Artesanal Dourado";
    const tagNome = gerarHashtagDeNome(nomeItem);
    return {
      text: `✨ Copy crocante e saborosa gerada para **${nomeItem}**!`,
      draft: {
        titulo: capitalizar(nomeItem),
        legenda: `Douradinho por fora, massa fininha e aquele recheio farto e temperado com ervas frescas. Nosso ${nomeItem} é a estrela do lanche da tarde! 🥐🤤\n\nFrito ou assado na hora para garantir a máxima crocância e cremosidade. Perfeito para a sua pausa rápida ou para levar em caixas para sua festa e reunião.\n\n👉 Marque aqui aquele amigo que é apaixonado por um salgado quentinho!\n📌 Salve para não esquecer de pedir quando bater a fome.`,
        textoSobreMidia: `${capitalizar(nomeItem)} · Massa Leve & Recheio Generoso`,
        estiloSobreMidia: "badge",
        categoria: "Salgados",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 8.5,
        hashtags: `#${tagNome} #salgadosartesanais #horadolanche #panificadocesabor #crocantedemais #lanchedatarde`,
        cta: "Pedir Salgados Quentinhos",
        ganchoAlgoritmo: "Gancho de desejo imediato focado no horário do almoço e lanche da tarde.",
        dicaEngajamento: "O corte do salgado mostrando o recheio cremoso e fumegante é o formato mais viral.",
        promptFoto: `Crispy golden brown ${nomeItem} broken in half showing steaming delicious creamy filling, professional appetizing food photography, 4k`,
      },
    };
  }

  // 4. BEBIDAS & CAFÉS (Ex: café, cappuccino, expresso, latte, suco, chá)
  if (
    lower.includes("café") ||
    lower.includes("cafe") ||
    lower.includes("cappuccino") ||
    lower.includes("expresso") ||
    lower.includes("latte") ||
    lower.includes("suco") ||
    lower.includes("cha") ||
    lower.includes("chá")
  ) {
    const nomeItem = inputOriginal || "Café Especial Cremoso";
    const tagNome = gerarHashtagDeNome(nomeItem);
    return {
      text: `✨ Legenda acolhedora criada para **${nomeItem}**!`,
      draft: {
        titulo: capitalizar(nomeItem),
        legenda: `O dia só começa de verdade depois de uma boa xícara de ${nomeItem}! Grãos selecionados, torra equilibrada e aquele aroma que perfuma todo o ambiente. ☕✨\n\nSeja para despertar pela manhã ou para acompanhar seu pão favorito à tarde, nossa cafeteria prepara cada xícara com precisão e carinho.\n\n👉 Envie para quem precisa de um café reforçado hoje!\n📌 Salve para o seu próximo café da manhã na Panificadora Doce Sabor.`,
        textoSobreMidia: `${capitalizar(nomeItem)} · Grãos Nobres ☕`,
        estiloSobreMidia: "topo",
        categoria: "Bebidas",
        desconto: descontoDetectado,
        cupom: cupomGerado,
        preco: 7.5,
        hashtags: `#${tagNome} #cafeespecial #cafeteria #panificadocesabor #pausaparaocafe #aromaartesanal`,
        cta: "Venha Tomar um Café",
        ganchoAlgoritmo: "Storytelling de rotina e conexão sensorial com apreciadores de café.",
        dicaEngajamento: "Fotos da xícara com vapor ou latte art elegante geram alto engajamento no feed matinal.",
        promptFoto: `Steaming cup of artisan ${nomeItem} with latte art on wooden rustic table with coffee beans around, warm morning sunlight, 4k`,
      },
    };
  }

  // 5. GENÉRICO INTELIGENTE BASEADO NO NOME DIGITADO
  const nomeItem = inputOriginal || "Especialidade da Casa";
  const tagNome = gerarHashtagDeNome(nomeItem);
  return {
    text: `✨ Post estratégico criado sob medida para **${nomeItem}**!`,
    draft: {
      titulo: capitalizar(nomeItem),
      legenda: `Tem novidade deliciosa na nossa vitrine: venha se encantar com o nosso ${nomeItem}! Preparado artesanalmente com receita tradicional e ingredientes selecionados da Panificadora Doce Sabor. 🥖✨\n\nCuidado em cada detalhe, textura perfeita e aquele sabor inconfundível que só quem faz com amor consegue entregar. Perfeito para o seu café ou para levar para quem você ama!\n\n👉 Já passou para experimentar hoje? Conte pra gente nos comentários!\n📌 Salve para não perder essa delícia.`,
      textoSobreMidia: `${capitalizar(nomeItem)} · Feito Hoje na Casa ✨`,
      estiloSobreMidia: "base",
      categoria: "Doces",
      desconto: descontoDetectado,
      cupom: cupomGerado,
      preco: 15.0,
      hashtags: `#${tagNome} #panificadocesabor #artesanal #padariagourmet #docescaseiros #saborespecial`,
      cta: "Experimentar Agora",
      ganchoAlgoritmo: "Apresentação de produto com prova de frescor diário e chamada amigável para comentários.",
      dicaEngajamento: "Perguntas de feedback simples aumentam a retenção do público no perfil.",
      promptFoto: `Artisan delicious gourmet ${nomeItem} freshly prepared in bakery showcase, appetizing food styling, warm studio lighting, 4k ultra-detailed`,
    },
  };
}
