import type { PostDraft } from "../content/schema";

export type AiMessage = {
  id: string;
  sender: "user" | "ai";
  text: string;
  draft?: Partial<PostDraft> & { hashtags?: string; cta?: string; promptFoto?: string };
  timestamp: number;
};

const TEMPLATES: Array<{
  keywords: string[];
  titulo: string;
  legenda: string;
  categoria: PostDraft["categoria"];
  desconto: number;
  cupom: string;
  hashtags: string;
  cta: string;
  promptFoto: string;
}> = [
  {
    keywords: ["desconto", "promoção", "promocao", "off", "%"],
    titulo: "Super Promoção da Semana",
    legenda: "Aproveite nossos pães e doces artesanais com desconto imperdível por tempo limitado! Venha saborear ou peça pelo WhatsApp.",
    categoria: "Promoção",
    desconto: 15,
    cupom: "DOCE15",
    hashtags: "#panificadoradocesabor #promocaodasemana #paoquentinho #confeitariaartesanal #docescaseiros",
    cta: "Pedir com Desconto",
    promptFoto: "High-resolution product photography, 4k, professional lighting, macro lens, detailed textures, sharp focus of golden crispy artisan bread and chocolate cakes on rustic bakery counter",
  },
  {
    keywords: ["bolo", "torta", "doce", "chocolate", "brigadeiro", "sobremesa", "fatia"],
    titulo: "Fatia dos Sonhos: Bolo Caseiro Artesanal",
    legenda: "Massa super macia com recheio cremoso e cobertura generosa de chocolate belga. Perfeito para acompanhar um café fresquinho!",
    categoria: "Doces",
    desconto: 10,
    cupom: "BOLO10",
    hashtags: "#bolocaseiro #confeitaria #chocolatebelga #panificadoradocesabor #docesgourmet #horadocafe",
    cta: "Quero meu bolo",
    promptFoto: "High-resolution food photography, 4k, professional studio lighting, macro shot of moist chocolate cake slice with dripping warm ganache, fine details, sharp focus",
  },
  {
    keywords: ["pão", "pao", "croissant", "baguete", "queijo", "café", "manha", "manhã"],
    titulo: "Combo Café da Manhã Completo",
    legenda: "Comece o dia com pão francês quentinho crocante, pão de queijo da canastra e cappuccino cremoso feito na hora.",
    categoria: "Pães",
    desconto: 20,
    cupom: "MANHA20",
    hashtags: "#paodequeijo #paofrances #cafedamanha #panificadoradocesabor #padariaartesanal #crocante",
    cta: "Começar bem o dia",
    promptFoto: "High-resolution commercial photography, 4k, warm morning lighting, rustic wooden table with freshly baked artisan bread, steam rising, cheese bread, sharp focus, 8k textures",
  },
  {
    keywords: ["salgado", "coxinha", "empada", "lanche", "tarde"],
    titulo: "Salgados Dourados & Crocantes",
    legenda: "Coxinhas de frango com catupiry cremoso e empadas que derretem na boca, assadas e fritas na hora para o seu lanche!",
    categoria: "Salgados",
    desconto: 15,
    cupom: "LANCHE15",
    hashtags: "#coxinha #salgadosartesanais #horadolanche #panificadoradocesabor #crocante",
    cta: "Pedir salgados",
    promptFoto: "High-resolution food photography, 4k, appetizing commercial lighting, golden brown crispy coxinha and gourmet pasties, steam, delicious textures, sharp focus",
  },
];

export function processAiPrompt(prompt: string): {
  text: string;
  draft: Partial<PostDraft> & { hashtags: string; cta: string; promptFoto: string };
} {
  const lower = prompt.toLowerCase();
  
  // Detect discount percentage in prompt (e.g. 15%, 20%)
  const matchPercent = lower.match(/(\d{1,2})\s*%/);
  const discountFromPrompt = matchPercent ? parseInt(matchPercent[1], 10) : null;

  // Match best template
  let matched = TEMPLATES[0];
  for (const t of TEMPLATES) {
    if (t.keywords.some((k) => lower.includes(k))) {
      matched = t;
      break;
    }
  }

  const finalDesconto = discountFromPrompt !== null ? discountFromPrompt : matched.desconto;
  const cupomGerado = `DOCE${finalDesconto}`;

  return {
    text: `✨ Criei uma proposta de post completa para você! Gerou automaticamente a versão otimizada para o site da loja e para o Instagram @panicadocesabor:

• **Título:** ${matched.titulo}
• **Desconto:** ${finalDesconto}% com cupom **${cupomGerado}**
• **Legenda Instagram:** Com hashtags estratégicas de padaria e chamada para ação (CTA).
• **Prompt de Mídia HD:** Termos profissionais injetados para fotografia 4K.

Clique em **"Aplicar no Editor"** abaixo para carregar todos os dados e visualizar o preview do smartphone!`,
    draft: {
      titulo: matched.titulo,
      legenda: matched.legenda,
      categoria: matched.categoria,
      desconto: finalDesconto,
      cupom: cupomGerado,
      preco: matched.categoria === "Doces" ? 45.0 : matched.categoria === "Pães" ? 18.9 : 28.0,
      hashtags: matched.hashtags,
      cta: matched.cta,
      promptFoto: matched.promptFoto,
    },
  };
}
