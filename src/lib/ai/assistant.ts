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

type CopywritingStrategy = {
  keywords: string[];
  titulo: string;
  textoSobreMidia: string;
  estiloSobreMidia: "topo" | "centro" | "base" | "badge";
  legendaSite: string;
  legendaInstagram: string;
  categoria: PostDraft["categoria"];
  desconto: number;
  cupom: string;
  hashtags: string;
  cta: string;
  ganchoAlgoritmo: string;
  dicaEngajamento: string;
  promptFoto: string;
};

const STRATEGIES: CopywritingStrategy[] = [
  {
    keywords: ["desconto", "promoção", "promocao", "off", "%", "oferta"],
    titulo: "Festival de Sabores Artesanais",
    textoSobreMidia: "15% OFF · Feito Hoje, Para Hoje",
    estiloSobreMidia: "badge",
    legendaSite: "Uma seleção especial dos nossos pães e doces mais pedidos com desconto exclusivo por tempo limitado.",
    legendaInstagram: `Tem aromas que abraçam a gente antes mesmo da primeira mordida... 🥖✨

Hoje preparamos uma fornada especial dos nossos clássicos artesanais: casquinha dourada e crocante por fora, miolo macio e aquele sabor caseiro que não tem comparação.

🏷️ Condição especial de hoje: use o cupom DOCE15 no balcão ou pelo WhatsApp e aproveite 15% de desconto.

💬 Me conta nos comentários: você é do time que ama o pão quentinho saindo do forno ou não resiste a uma fatia de bolo com café fresco?

📌 Salve este post para lembrar de passar aqui no café da tarde!`,
    categoria: "Promoção",
    desconto: 15,
    cupom: "DOCE15",
    hashtags: "#panificadoradocesabor #paoartesanal #confeitariaartesanal #docescaseiros #horadocafe #paodeverdade #padariagourmet",
    cta: "Pedir pelo WhatsApp",
    ganchoAlgoritmo: "Gancho sensorial focado em retenção nos primeiros 3 segundos + pergunta aberta para gerar comentários orgânicos.",
    dicaEngajamento: "O algoritmo prioriza posts com salvamentos e respostas nos comentários nos primeiros 30 minutos.",
    promptFoto: "High-resolution product photography, 4k, professional warm lighting, macro lens, detailed textures of freshly baked artisan golden sourdough bread on rustic wood",
  },
  {
    keywords: ["bolo", "torta", "doce", "chocolate", "brigadeiro", "sobremesa", "fatia", "cenoura"],
    titulo: "Bolo Caseiro com Ganache Cremosa",
    textoSobreMidia: "Fatia dos Sonhos · Chocolate Belga",
    estiloSobreMidia: "base",
    legendaSite: "Massa fofinha com receita de família, recheio generoso e cobertura cremosa de chocolate nobre.",
    legendaInstagram: `A pausa perfeita para o seu dia tem nome e textura: uma fatia generosa de bolo fresquinho com chocolate de verdade. 🍰☕

Aqui na Panificadora Doce Sabor, cada receita é preparada lentamente com ingredientes nobres, ovos frescos e muito carinho para que cada mordida seja uma experiência inesquecível.

✨ Disponível para pronta-entrega ou encomendas inteiras para a sua família.

👉 Envie este post para aquela pessoa que te deve um café da tarde hoje!
📌 Salve para não perder o cardápio de doces da semana.`,
    categoria: "Doces",
    desconto: 10,
    cupom: "BOLO10",
    hashtags: "#bolocaseiro #chocolatebelga #confeitariacomamor #panificadoradocesabor #docesartesanais #pausaparaocafe #gastronomiaartesanal",
    cta: "Garantir minha fatia",
    ganchoAlgoritmo: "Chamada para compartilhamento via Direct ('Envie para quem te deve um café') — métrica mais valorizada pelo algoritmo atual.",
    dicaEngajamento: "Compartilhamentos via DM aumentam a distribuição para a aba Explorar.",
    promptFoto: "High-resolution food photography, 4k, studio lighting, macro shot of moist chocolate cake slice with dripping warm glossy chocolate ganache, sharp focus, 8k textures",
  },
  {
    keywords: ["pão", "pao", "croissant", "baguete", "queijo", "café", "cafe", "manha", "manhã", "fornada"],
    titulo: "Pão Quentinho de Hora em Hora",
    textoSobreMidia: "Fornada Quentinha Saindo Agora 🥖",
    estiloSobreMidia: "topo",
    legendaSite: "Pães franceses e especiais assados de hora em hora. Crocância inconfundível e sabor tradicional.",
    legendaInstagram: `O som da casquinha crocante quebrando logo cedo é a nossa trilha sonora favorita. 🥐✨

Nada substitui a tradição de começar o dia com pão de fermentação natural, manteiga derretendo e um café coado na hora. 

⏰ Fornadas quentinhas saindo a cada hora no nosso balcão.

💬 Qual o seu ritual matinal preferido? Conta pra gente aqui embaixo!
📌 Salve para lembrar de garantir seus pães fresquinhos na volta pra casa.`,
    categoria: "Pães",
    desconto: 0,
    cupom: "",
    hashtags: "#paoquentinho #paodequeijo #cafedamanha #panificadoradocesabor #padariadebairro #crocante #fermentacaonatural",
    cta: "Ver horários das fornadas",
    ganchoAlgoritmo: "Storytelling de rotina e apego emocional, gerando conexão genuína com os clientes da região.",
    dicaEngajamento: "Posts com fotos apetitosas e perguntas simples geram mais respostas rápidas no feed.",
    promptFoto: "High-resolution commercial photography, 4k, warm morning lighting, rustic wooden table with steam rising from fresh bread, artisan bakery atmosphere, 8k",
  },
  {
    keywords: ["salgado", "coxinha", "empada", "lanche", "crocante", "tarde"],
    titulo: "Salgados Artesanais Douradinhos",
    textoSobreMidia: "Recheio Generoso & Massa Leve",
    estiloSobreMidia: "badge",
    legendaSite: "Coxinhas de frango com catupiry cremoso e empadas amanteigadas assadas e fritas na hora.",
    legendaInstagram: `Crocante por fora, surpreendentemente cremoso por dentro. 🤤

Nossos salgados artesanais são feitos com frango desfiado temperado com ervas frescas, catupiry de verdade e uma massa dourada que desmancha na boca. 

Perfeito para o seu lanche da tarde ou para encomendar em caixas para sua reunião e festa.

👉 Marque nos comentários o amigo que nunca nega uma boa coxinha!
📌 Salve para quando bater aquela fominha no final da tarde.`,
    categoria: "Salgados",
    desconto: 10,
    cupom: "LANCHE10",
    hashtags: "#coxinhanobre #salgadosartesanais #panificadoradocesabor #horadolanche #catupiryoriginal #lanchedatarde",
    cta: "Encomendar Salgados",
    ganchoAlgoritmo: "Foco em apelo visual apetitoso e marcação de amigos para expandir o alcance orgânico sem custo.",
    dicaEngajamento: "Marcar amigos traz novos visitantes qualificados para o perfil da loja.",
    promptFoto: "High-resolution food photography, 4k, appetizing commercial lighting, golden brown crispy coxinha being broken in half showing creamy shredded chicken filling, steam",
  },
];

export function processAiPrompt(prompt: string): {
  text: string;
  draft: Partial<PostDraft> & {
    hashtags: string;
    cta: string;
    promptFoto: string;
    ganchoAlgoritmo: string;
    dicaEngajamento: string;
  };
} {
  const lower = prompt.toLowerCase();
  
  const matchPercent = lower.match(/(\d{1,2})\s*%/);
  const discountFromPrompt = matchPercent ? parseInt(matchPercent[1], 10) : null;

  let matched = STRATEGIES[0];
  for (const s of STRATEGIES) {
    if (s.keywords.some((k) => lower.includes(k))) {
      matched = s;
      break;
    }
  }

  const finalDesconto = discountFromPrompt !== null ? discountFromPrompt : matched.desconto;
  const cupomGerado = finalDesconto > 0 ? `DOCE${finalDesconto}` : "";

  return {
    text: `✨ **Post Otimizado para o Algoritmo do Instagram & Site** gerado com sucesso!

🧠 **Estratégia de Engajamento Aplicada (Sem Apelação, Elegante e Persuasiva):**
• **Gancho de Retenção:** Primeiras linhas sensoriais para prender o olhar no feed.
• **Gatilho de Compartilhamento & Salvamento:** Estruturado para o algoritmo do Instagram distribuir o post no Explorar.
• **Texto Sobre a Mídia (Overlay):** *" ${matched.textoSobreMidia} "* (aplicado diretamente sobre a foto/vídeo).
• **Tom de Voz:** Sofisticado, acolhedor e apetitoso — alinhado à tradição da Panificadora Doce Sabor.

Clique em **"Aplicar no Editor"** para carregar todos os dados e visualizar o texto sobreposto na foto/vídeo!`,
    draft: {
      titulo: matched.titulo,
      legenda: matched.legendaInstagram,
      textoSobreMidia: matched.textoSobreMidia,
      estiloSobreMidia: matched.estiloSobreMidia,
      categoria: matched.categoria,
      desconto: finalDesconto,
      cupom: cupomGerado,
      preco: matched.categoria === "Doces" ? 45.0 : matched.categoria === "Pães" ? 18.9 : 28.0,
      hashtags: matched.hashtags,
      cta: matched.cta,
      ganchoAlgoritmo: matched.ganchoAlgoritmo,
      dicaEngajamento: matched.dicaEngajamento,
      promptFoto: matched.promptFoto,
    },
  };
}
