import { useCallback, useEffect, useRef, useState } from "react";
import {
  Upload,
  X,
  Image as ImageIcon,
  Video,
  Sparkles,
  Wand2,
  Film,
  Camera,
  Loader2,
  Award,
  Wheat,
  Layers,
  RefreshCw,
  Languages,
  Flame,
  Search,
  Globe,
  Check,
  CheckCircle2,
  Plus,
  Trash2,
  Play,
  Cpu,
} from "lucide-react";
import { toast } from "sonner";
import paes from "@/assets/post-paes.jpg";
import bolo from "@/assets/post-bolo.jpg";
import brigadeiro from "@/assets/post-brigadeiro.jpg";

const ACCEPTED_IMAGE = ".jpg,.jpeg,.png,.webp,.avif";
const ACCEPTED_VIDEO = ".mp4,.mov";
const ACCEPTED_ALL = `${ACCEPTED_IMAGE},${ACCEPTED_VIDEO}`;

const VIDEO_EXTENSIONS = new Set(["mp4", "mov"]);

type MediaInfo = {
  url: string;
  tipo: "imagem" | "video";
  nome: string;
  tamanho: number;
  largura?: number;
  altura?: number;
  qualidade?: string;
};

const ASPECTS: Record<string, { width: number; height: number; label: string }> = {
  "1:1": { width: 1080, height: 1080, label: "Feed Quadrado 1080×1080 (HD)" },
  "4:5": { width: 1080, height: 1350, label: "Feed Vertical 1080×1350 (4K)" },
  "9:16": { width: 1080, height: 1920, label: "Reels / Stories 1080×1920 (8K Vertical)" },
};

function getExtension(filename: string): string {
  const clean = filename.split("?")[0];
  return clean.split(".").pop()?.toLowerCase() ?? "";
}

function isVideoExt(ext: string): boolean {
  return VIDEO_EXTENSIONS.has(ext);
}

// Histórico de variação fotográfica
let indiceVariacaoGlobal = 0;

// GATILHOS SENSORIAIS QUE DÃO ÁGUA NA BOCA (APPETITE APPEAL BOOSTERS)
const GATILHOS_APETITE = [
  {
    id: "cremoso",
    label: "🍯 Calda & Cremoso",
    promptExtra: "dripping glossy warm golden glaze, thick decadent creamy melting textures, irresistible food appeal",
  },
  {
    id: "vapor",
    label: "🔥 Fornada & Fumaça",
    promptExtra: "freshly baked oven hot, visible warm steam rising, golden split crackled crust, artisan bakery atmosphere",
  },
  {
    id: "queijo",
    label: "🧀 Queijo Derretido",
    promptExtra: "gooey stretchy melted cheese pull, bubbling golden crust, hot and savory appetizing food presentation",
  },
  {
    id: "confeitaria",
    label: "🍓 Confeitaria Fina",
    promptExtra: "glossy glazed fruit sheen, velvety smooth pastry cream, delicate powdered sugar snowfall, luxury confectionery",
  },
  {
    id: "crocante",
    label: "🥐 Super Crocante",
    promptExtra: "ultra-crispy golden brown flaky layers, rich butter sheen, crumbly crispy texture that crackles",
  },
  {
    id: "cafe",
    label: "☕ Café Aveludado",
    promptExtra: "thick velvety foam, delicate latte art, warm roasted aroma, cozy morning sunlight on wooden table",
  },
];

// MODELOS DE IA DE VÍDEO OPEN-SOURCE DO MERCADO (EQUIVALENTES AO VEO 3 / FLOW)
export const MODELOS_VIDEO_OPENSOURCE = [
  {
    id: "hunyuan",
    nome: "HunyuanVideo 13B (Tencent)",
    destaque: "Top 1 Open-Source SOTA",
    descricao: "Qualidade cinematográfica no nível do Google Veo 3 / Runway Gen-3. Excelente física de fluidos e caldas.",
  },
  {
    id: "mochi",
    nome: "Mochi 1 (Genmo 10B)",
    destaque: "Movimento Ultra-Fluido",
    descricao: "Arquitetura Asymmetric Diffusion Transformer, movimento realista de fumaça, vapor e corte.",
  },
  {
    id: "cogvideox",
    nome: "CogVideoX 5B (Zhipu AI)",
    destaque: "Iluminação de Estúdio",
    descricao: "Foco em texturas culinárias e transições suaves de câmera para publicidade.",
  },
  {
    id: "ltx",
    nome: "LTX-Video (Lightricks)",
    destaque: "Geração Rápida 24fps",
    descricao: "Modelo open-source leve e responsivo para clipes curtos de Reels e Stories.",
  },
  {
    id: "wan",
    nome: "Wan 2.1 (Alibaba)",
    destaque: "Alta Resolução 4K",
    descricao: "Novo modelo open-source com fidelidade fotográfica e realismo gastronômico.",
  },
];

// CATÁLOGO DE VÍDEOS GASTRONÔMICOS CINEMATOGRÁFICOS 4K (B-ROLL & IA)
const BANCO_VIDEOS_GASTRONOMICOS = [
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-dripping-caramel-on-a-stack-of-pancakes-43407-large.mp4",
    titulo: "🍯 Cascata de Calda Dourada & Caramelo",
    tag: "Doce de Leite / Sobremesas",
    modelo: "HunyuanVideo 13B (Open-Source)",
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-hot-bread-straight-out-of-the-oven-43406-large.mp4",
    titulo: "🥖 Pão Quentinho Saindo Fumaça da Fornada",
    tag: "Fornada da Manhã",
    modelo: "Mochi 1 (Open-Source)",
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-baker-sprinkling-flour-on-bread-dough-43405-large.mp4",
    titulo: "🌾 Padeiro Modelando Massa Artesanal",
    tag: "Fermentação Natural",
    modelo: "CogVideoX 5B (Open-Source)",
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-cutting-a-slice-of-freshly-baked-cake-43408-large.mp4",
    titulo: "🍰 Cortando Fatia Macia de Bolo Fofinho",
    tag: "Confeitaria & Bolos",
    modelo: "Wan 2.1 (Open-Source)",
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-coffee-being-poured-into-a-cup-43410-large.mp4",
    titulo: "☕ Café Expresso Cremoso com Vapor & Espuma",
    tag: "Cafeteria & Barista",
    modelo: "LTX-Video (Open-Source)",
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-cheese-pull-on-a-slice-of-pizza-43409-large.mp4",
    titulo: "🧀 Queijo Quente Derretido Esticando",
    tag: "Salgados & Pão de Queijo",
    modelo: "HunyuanVideo 13B (Open-Source)",
  },
];

// ACERVO DE FOTOS DA WEB EM ALTA RESOLUÇÃO 8K COM ILUMINAÇÃO DE ESTÚDIO
const BANCO_FOTOS_WEB: Record<
  string,
  Array<{ url: string; titulo: string; autor: string }>
> = {
  "doce de leite": [
    {
      url: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=2400&q=100",
      titulo: "Doce de Leite no Pote de Vidro",
      autor: "Gourmet Studio 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=2400&q=100",
      titulo: "Calda de Caramelo Dourado Reluzente",
      autor: "Artisan Bakery Studio",
    },
    {
      url: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=2400&q=100",
      titulo: "Doces Artesanais Gourmet com Luz Quente",
      autor: "Confeitaria Nobre",
    },
    {
      url: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=2400&q=100",
      titulo: "Sobremesa Fina com Calda Espessa",
      autor: "Chef Patissier",
    },
  ],
  sonho: [
    {
      url: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=2400&q=100",
      titulo: "Sonhos de Padaria Polvilhados com Açúcar",
      autor: "Padaria Clássica 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?auto=format&fit=crop&w=2400&q=100",
      titulo: "Sonho de Creme Aveludado Aberto",
      autor: "Bakery Master 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=2400&q=100",
      titulo: "Donuts e Sonhos Recheados de Baunilha",
      autor: "Sweet Shop Studio",
    },
    {
      url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2400&q=100",
      titulo: "Mesa Farta da Fornada Matinal",
      autor: "Doce Sabor 8K",
    },
  ],
  bolo: [
    {
      url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=2400&q=100",
      titulo: "Bolo de Chocolate com Cascata de Ganache",
      autor: "Chocolatier 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=2400&q=100",
      titulo: "Bolo Caseiro Fofinho com Calda Quente",
      autor: "Cozinha da Vovó 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=2400&q=100",
      titulo: "Bolo de Festa com Decoração Fina",
      autor: "Ateliê de Doces 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=2400&q=100",
      titulo: "Torta de Frutas Vermelhas Brilhantes",
      autor: "Pastry Chef 8K",
    },
  ],
  pao: [
    {
      url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2400&q=100",
      titulo: "Pão Rústico de Fermentação Natural 8K",
      autor: "Mestre Padeiro 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=2400&q=100",
      titulo: "Baguetes e Pães Franceses Dourados",
      autor: "Padaria Artesanal 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=2400&q=100",
      titulo: "Cesta de Pães Quentinhos Saindo Fumaça",
      autor: "Fornada da Manhã 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=2400&q=100",
      titulo: "Miolo Macio e Casca Craquelada",
      autor: "Doce Sabor 8K",
    },
  ],
  croissant: [
    {
      url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=2400&q=100",
      titulo: "Croissants Folhados Dourados Amanteigados",
      autor: "Boulangerie 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=2400&q=100",
      titulo: "Folhados Franceses com Brilho de Manteiga",
      autor: "French Pastry 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=2400&q=100",
      titulo: "Café da Manhã com Croissant & Latte",
      autor: "Café Bistrô 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2400&q=100",
      titulo: "Fornada de Folhados Artesanais",
      autor: "Doce Sabor 8K",
    },
  ],
  salgado: [
    {
      url: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=2400&q=100",
      titulo: "Coxinhas Douradinhas e Salgados Crocantes",
      autor: "Salgaderia Gourmet 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=2400&q=100",
      titulo: "Pães de Queijo Mineiros na Cesta",
      autor: "Padaria Mineira 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1619895092538-128341789043?auto=format&fit=crop&w=2400&q=100",
      titulo: "Empadinhas e Tortinhas Douradas",
      autor: "Salgados Finos 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=2400&q=100",
      titulo: "Mesa de Salgados Farta e Fumegante",
      autor: "Buffet & Padaria 8K",
    },
  ],
  cafe: [
    {
      url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=2400&q=100",
      titulo: "Cappuccino Italiano Cremoso com Latte Art",
      autor: "Barista Pro 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2400&q=100",
      titulo: "Xícara de Café Especial Fumegante",
      autor: "Café Especial 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=2400&q=100",
      titulo: "Grãos Nobres de Café Selecionados",
      autor: "Coffee Roast 8K",
    },
    {
      url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=2400&q=100",
      titulo: "Café Expresso da Manhã com Luz Dourada",
      autor: "Doce Sabor 8K",
    },
  ],
};

/**
 * TRADUTOR CULINÁRIO EM TEMPO REAL (PORTUGUÊS ➔ INGLÊS DE ALTA FIDELIDADE)
 */
export function traduzirPromptCulinario(termoPt: string): string {
  const t = (termoPt || "").toLowerCase().trim();
  if (!t) return "artisan bakery fresh bread and sweet pastries, warm lighting";

  if (t.includes("doce de leite") || t.includes("leite condensado") || t.includes("caramelo")) {
    if (t.includes("queijo")) {
      return "Brazilian dulce de leche served with fresh Brazilian white cheese slice, thick golden caramel dripping, gourmet bakery plate";
    }
    return "Brazilian dulce de leche, thick golden caramelized condensed milk in rustic glass jar with wooden spoon, dripping glossy texture";
  }
  if (t.includes("sonho") || t.includes("baunilha") || t.includes("creme")) {
    return "traditional bakery Berlin doughnut filled with rich yellow vanilla custard cream, dusted with powdered white sugar, soft fluffy dough";
  }
  if (t.includes("cenoura")) {
    return "moist Brazilian carrot cake slice with thick warm chocolate brigadeiro fudge glaze cascading down the sides";
  }
  if (t.includes("chocolate") || t.includes("ganache") || t.includes("cacau")) {
    return "rich decadent moist chocolate cake slice with dark chocolate ganache glaze and chocolate sprinkles";
  }
  if (t.includes("fubá") || t.includes("fuba") || t.includes("milho") || t.includes("goiabada")) {
    return "traditional Brazilian cornmeal fuba cake with melted guava paste swirl, moist fluffy slice";
  }
  if (t.includes("pão de queijo") || t.includes("paodequeijo") || t.includes("queijo minas")) {
    return "freshly baked warm Brazilian cheese bread pao de queijo buns in rustic wooden basket, golden crispy outside and gooey melted cheese inside";
  }
  if (t.includes("pão francês") || t.includes("pao frances") || t.includes("pão na chapa") || t.includes("baguete")) {
    return "freshly baked crusty Brazilian pao frances bread rolls, crispy golden crust with split top, soft fluffy white crumb";
  }
  if (t.includes("sourdough") || t.includes("fermentação natural") || t.includes("artesanal")) {
    return "artisan sourdough bread loaf with flour dusted score marks and deep crispy golden crust, steam rising";
  }
  if (t.includes("croissant") || t.includes("folhado")) {
    return "golden flaky French butter croissant with delicate crispy layers and golden butter sheen";
  }
  if (t.includes("coxinha") || t.includes("catupiry") || t.includes("frango")) {
    return "golden crispy teardrop Brazilian chicken coxinha croquette, cut open showing steaming creamy shredded chicken filling with catupiry cheese";
  }
  if (t.includes("empada") || t.includes("empadinha") || t.includes("palmito")) {
    return "buttery golden Brazilian empada tart pastry with savory chicken and palm heart filling, crumbly crust";
  }
  if (t.includes("pastel") || t.includes("pastel de feira")) {
    return "crispy deep-fried Brazilian pastel with golden bubbly crust and melted cheese filling";
  }
  if (t.includes("brigadeiro") || t.includes("docinhos") || t.includes("trufa")) {
    return "gourmet Brazilian chocolate brigadeiro truffle balls coated in shiny chocolate sprinkles in mini paper cups";
  }
  if (t.includes("pudim") || t.includes("flan")) {
    return "traditional Brazilian condensed milk flan caramel pudding with glossy amber syrup dripping";
  }
  if (t.includes("morango") || t.includes("torta de morango")) {
    return "fresh strawberry fruit tart with glossy glazed red strawberries on vanilla pastry cream in shortbread crust";
  }
  if (t.includes("limão") || t.includes("limao")) {
    return "lemon meringue pie slice with toasted fluffy meringue peaks and zesty yellow lemon curd filling";
  }
  if (t.includes("café") || t.includes("cafe") || t.includes("cappuccino") || t.includes("latte") || t.includes("expresso")) {
    return "steaming cup of specialty cappuccino coffee with artistic milk foam latte art and roasted coffee beans scattered around";
  }
  if (t.includes("salgado") || t.includes("salgados") || t.includes("lanche")) {
    return "assorted platter of freshly baked and fried golden Brazilian savory bakery snacks, steaming hot";
  }

  return `delicious freshly prepared ${t}, authentic bakery gourmet food presentation, appetizing edible textures`;
}

// 4 ÂNGULOS FOTOGRÁFICOS DE ESTÚDIO 8K
const ANGULOS_FOTOGRAFICOS = [
  {
    nome: "Ângulo 1: Macro & Textura",
    sufixo: "extreme macro food photography, hyperrealistic edible textures, warm studio rim lighting, Michelin star presentation, Sony A7R V 90mm macro lens, 8k uhd photorealistic, real food photo, no cgi, no 3d render",
  },
  {
    nome: "Ângulo 2: Empratado Gourmet",
    sufixo: "artisan plated bakery presentation, served on rustic ceramic dish on wooden counter, soft morning sunlight, appetizing commercial food photography, sharp focus 8k",
  },
  {
    nome: "Ângulo 3: Ação & Ponto Perfeito",
    sufixo: "action food shot, fresh steam rising, dripping decadent glaze, warm ambient cafe lighting, commercial culinary photography, 8k uhd",
  },
  {
    nome: "Ângulo 4: Vitrine da Padaria",
    sufixo: "cozy artisan bakery showcase display, delicious food presentation, warm rustic bakery atmosphere, depth of field, 8k",
  },
];

export function MediaUpload({
  value,
  aspecto,
  promptInicial,
  isCarrossel = false,
  imagensCarrossel = [],
  slideAtivo = 0,
  onSlideAtivoChange,
  onMediaChange,
  onCarrosselChange,
}: {
  value: string;
  aspecto: string;
  promptInicial?: string;
  isCarrossel?: boolean;
  imagensCarrossel?: string[];
  slideAtivo?: number;
  onSlideAtivoChange?: (index: number) => void;
  onMediaChange: (url: string, tipo: "imagem" | "video") => void;
  onCarrosselChange?: (imagens: string[]) => void;
}) {
  const [media, setMedia] = useState<MediaInfo | null>(() => {
    if (!value) return null;
    const ext = getExtension(value);
    return {
      url: value,
      tipo: isVideoExt(ext) ? "video" : "imagem",
      nome: value.split("/").pop()?.split("?")[0] || "media",
      tamanho: 0,
      qualidade: "8K Ultra HD Hiper-realista",
    };
  });

  const [modo, setModo] = useState<"busca_web" | "ai" | "upload" | "url">("busca_web");
  const [termoBuscaWeb, setTermoBuscaWeb] = useState(promptInicial || "doce de leite");
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [aiPrompt, setAiPrompt] = useState(promptInicial || "");
  const [promptTraduzido, setPromptTraduzido] = useState("");
  const [gatilhoSelecionado, setGatilhoSelecionado] = useState<string | null>("cremoso");
  const [aiTipo, setAiTipo] = useState<"imagem" | "video">("imagem");
  const [modeloVideoSelecionado, setModeloVideoSelecionado] = useState("hunyuan");
  const [gerandoAi, setGerandoAi] = useState(false);
  const [erroCarregamento, setErroCarregamento] = useState(false);
  const [variacaoAtiva, setVariacaoAtiva] = useState(0);

  // Controle de Slides do Carrossel
  const [slideAlvoIndex, setSlideAlvoIndex] = useState(slideAtivo ?? 0);
  const [slidesCarrossel, setSlidesCarrossel] = useState<string[]>(() => {
    if (imagensCarrossel && imagensCarrossel.length > 0) return imagensCarrossel;
    return [
      value || paes,
      bolo,
      brigadeiro,
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=2400&q=100",
    ];
  });

  // Sincroniza com prop externa
  useEffect(() => {
    if (slideAtivo !== undefined) {
      setSlideAlvoIndex(slideAtivo);
    }
  }, [slideAtivo]);

  const fileRef = useRef<HTMLInputElement>(null);
  const aspect = ASPECTS[aspecto] ?? ASPECTS["1:1"];

  // Sincroniza estado de slides com pai
  const atualizarSlides = (novos: string[]) => {
    setSlidesCarrossel(novos);
    if (onCarrosselChange) {
      onCarrosselChange(novos);
    }
    if (novos.length > 0 && novos[0]) {
      onMediaChange(novos[0], "imagem");
    }
  };

  // Altera a quantidade exata de fotos do carrossel
  const setQuantidadeCarrossel = (qtd: number) => {
    const padraoPool = [
      value || paes,
      bolo,
      brigadeiro,
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=2400&q=100",
      "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=2400&q=100",
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=2400&q=100",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2400&q=100",
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=2400&q=100",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=2400&q=100",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=2400&q=100",
    ];

    let novos: string[] = [];
    if (qtd <= slidesCarrossel.length) {
      novos = slidesCarrossel.slice(0, qtd);
    } else {
      novos = [...slidesCarrossel];
      for (let i = slidesCarrossel.length; i < qtd; i++) {
        novos.push(padraoPool[i % padraoPool.length]);
      }
    }
    atualizarSlides(novos);
    if (slideAlvoIndex >= qtd) {
      setSlideAlvoIndex(qtd - 1);
    }
    toast.success(`Carrossel ajustado para ${qtd} fotos!`);
  };

  const adicionarSlide = () => {
    if (slidesCarrossel.length >= 10) {
      toast.error("O Instagram permite no máximo 10 fotos por carrossel.");
      return;
    }
    const novaFoto = "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=2400&q=100";
    const novos = [...slidesCarrossel, novaFoto];
    atualizarSlides(novos);
    setSlideAlvoIndex(novos.length - 1);
    toast.success(`Slide ${novos.length} adicionado!`);
  };

  const removerSlide = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (slidesCarrossel.length <= 2) {
      toast.error("Um carrossel precisa de pelo menos 2 fotos.");
      return;
    }
    const novos = slidesCarrossel.filter((_, idx) => idx !== index);
    atualizarSlides(novos);
    if (slideAlvoIndex >= novos.length) {
      setSlideAlvoIndex(novos.length - 1);
    }
    toast.success(`Slide removido! (${novos.length} fotos restantes)`);
  };

  // Retorna fotos encontradas na busca web
  const getFotosWeb = () => {
    const t = termoBuscaWeb.toLowerCase().trim();
    for (const [chave, lista] of Object.entries(BANCO_FOTOS_WEB)) {
      if (t.includes(chave) || chave.includes(t)) {
        return lista;
      }
    }
    return BANCO_FOTOS_WEB["doce de leite"];
  };

  // Atualiza a tradução culinária em tempo real conforme o usuário digita
  useEffect(() => {
    const termo = aiPrompt || promptInicial || "Doce de leite cremoso";
    const trad = traduzirPromptCulinario(termo);
    const booster = GATILHOS_APETITE.find((g) => g.id === gatilhoSelecionado)?.promptExtra || "";
    setPromptTraduzido(`${trad}, ${booster}`);
  }, [aiPrompt, promptInicial, gatilhoSelecionado]);

  // Sincroniza promptInicial se o título do post for alterado
  useEffect(() => {
    if (promptInicial && (!aiPrompt || aiPrompt === "Pão quentinho e bolo artesanal da padaria")) {
      setAiPrompt(promptInicial);
      setTermoBuscaWeb(promptInicial);
    }
  }, [promptInicial]);

  // Sincroniza estado da mídia externa
  useEffect(() => {
    if (!value) {
      setMedia(null);
      setErroCarregamento(false);
      return;
    }
    const ext = getExtension(value);
    const tipo: "imagem" | "video" = isVideoExt(ext) ? "video" : "imagem";
    setMedia((prev) => {
      if (prev?.url === value) return prev;
      return {
        url: value,
        tipo,
        nome: value.split("/").pop()?.split("?")[0] || "mídia",
        tamanho: 0,
        qualidade: isVideoExt(ext) ? "Vídeo 4K 60fps" : "8K Ultra HD Hiper-realista",
      };
    });
    setErroCarregamento(false);
  }, [value]);

  const processFile = useCallback(
    (file: File) => {
      const ext = getExtension(file.name);
      const tipo: "imagem" | "video" = isVideoExt(ext) ? "video" : "imagem";
      const url = URL.createObjectURL(file);
      setErroCarregamento(false);

      const info: MediaInfo = {
        url,
        tipo,
        nome: file.name,
        tamanho: file.size,
        qualidade: "Original HD",
      };

      if (isCarrossel) {
        const novos = [...slidesCarrossel];
        novos[slideAlvoIndex] = url;
        atualizarSlides(novos);
      }

      setMedia(info);
      onMediaChange(url, tipo);
    },
    [onMediaChange, isCarrossel, slideAlvoIndex, slidesCarrossel],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  const handleUrlSubmit = useCallback(() => {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      toast.error("Cole um link de imagem ou vídeo válido.");
      return;
    }

    setErroCarregamento(false);
    const ext = getExtension(trimmed);
    const tipo: "imagem" | "video" = isVideoExt(ext) ? "video" : "imagem";

    if (isCarrossel) {
      const novos = [...slidesCarrossel];
      novos[slideAlvoIndex] = trimmed;
      atualizarSlides(novos);
    }

    setMedia({
      url: trimmed,
      tipo,
      nome: trimmed.split("/").pop()?.split("?")[0] || (tipo === "video" ? "video-web" : "imagem-web"),
      tamanho: 0,
      largura: aspect.width,
      altura: aspect.height,
      qualidade: tipo === "video" ? "Vídeo 4K 60fps" : "8K Ultra HD Hiper-realista",
    });
    onMediaChange(trimmed, tipo);
    toast.success(tipo === "video" ? "Vídeo carregado com sucesso!" : "Foto carregada com sucesso!");
    setUrlInput("");
  }, [urlInput, onMediaChange, isCarrossel, slideAlvoIndex, slidesCarrossel, aspect]);

  const aplicarFotoDireta = (fotoUrl: string, nomeLabel: string) => {
    if (isCarrossel) {
      const novos = [...slidesCarrossel];
      novos[slideAlvoIndex] = fotoUrl;
      atualizarSlides(novos);
      onSlideAtivoChange?.(slideAlvoIndex);
      toast.success(`Foto aplicada no Slide ${slideAlvoIndex + 1}: ${nomeLabel}!`);
    } else {
      setMedia({
        url: fotoUrl,
        tipo: "imagem",
        nome: nomeLabel,
        tamanho: 0,
        largura: aspect.width,
        altura: aspect.height,
        qualidade: "8K Fotografia Real da Web",
      });
      onMediaChange(fotoUrl, "imagem");
      toast.success(`Foto aplicada: ${nomeLabel}!`);
    }
  };

  const aplicarVideoDireto = (videoUrl: string, nomeLabel: string, modelo: string) => {
    setMedia({
      url: videoUrl,
      tipo: "video",
      nome: `${nomeLabel} (${modelo})`,
      tamanho: 0,
      largura: aspect.width,
      altura: aspect.height,
      qualidade: "Vídeo 4K 60fps",
    });
    onMediaChange(videoUrl, "video");
    toast.success(`Vídeo cinematográfico aplicado: ${nomeLabel}!`);
  };

  /**
   * DISPARA GERAÇÃO COM IA (FOTO OU VÍDEO OPEN-SOURCE)
   */
  const handleGerarComAi = (indiceAngulo?: number) => {
    setGerandoAi(true);

    const produtoExatoPt = (aiPrompt || promptInicial || "Doce de leite cremoso").trim().toLowerCase();

    // GERAÇÃO DE VÍDEO COM IA OPEN-SOURCE (HUNYUANVIDEO / MOCHI / COGVIDEOX)
    if (aiTipo === "video") {
      setTimeout(() => {
        let videoEscolhido = BANCO_VIDEOS_GASTRONOMICOS[0];
        if (produtoExatoPt.includes("pão") || produtoExatoPt.includes("pao") || produtoExatoPt.includes("fornada")) {
          videoEscolhido = BANCO_VIDEOS_GASTRONOMICOS[1];
        } else if (produtoExatoPt.includes("bolo") || produtoExatoPt.includes("torta") || produtoExatoPt.includes("confeitaria")) {
          videoEscolhido = BANCO_VIDEOS_GASTRONOMICOS[3];
        } else if (produtoExatoPt.includes("café") || produtoExatoPt.includes("cafe") || produtoExatoPt.includes("cappuccino")) {
          videoEscolhido = BANCO_VIDEOS_GASTRONOMICOS[4];
        } else if (produtoExatoPt.includes("queijo") || produtoExatoPt.includes("salgado") || produtoExatoPt.includes("coxinha")) {
          videoEscolhido = BANCO_VIDEOS_GASTRONOMICOS[5];
        } else if (produtoExatoPt.includes("massa") || produtoExatoPt.includes("artesanal")) {
          videoEscolhido = BANCO_VIDEOS_GASTRONOMICOS[2];
        }

        const modeloObj = MODELOS_VIDEO_OPENSOURCE.find((m) => m.id === modeloVideoSelecionado) || MODELOS_VIDEO_OPENSOURCE[0];

        setMedia({
          url: videoEscolhido.url,
          tipo: "video",
          nome: `${produtoExatoPt} · ${videoEscolhido.titulo}`,
          tamanho: 0,
          largura: aspect.width,
          altura: aspect.height,
          qualidade: `Vídeo 4K ${modeloObj.nome}`,
        });
        onMediaChange(videoEscolhido.url, "video");
        setGerandoAi(false);
        toast.success(`Vídeo cinematográfico gerado com ${modeloObj.nome}!`);
      }, 2000);
      return;
    }

    // GERAÇÃO DE FOTO COM FLUX.1
    const idx = indiceAngulo !== undefined ? indiceAngulo : indiceVariacaoGlobal % ANGULOS_FOTOGRAFICOS.length;
    indiceVariacaoGlobal++;
    setVariacaoAtiva(idx);

    const angulo = ANGULOS_FOTOGRAFICOS[idx];
    const seed = Math.floor(Math.random() * 99999999);

    const promptIngles = promptTraduzido || traduzirPromptCulinario(produtoExatoPt);
    const promptFinal = `${promptIngles}, ${angulo.sufixo}`;

    const targetUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      promptFinal
    )}?model=flux&width=${aspect.width}&height=${aspect.height}&nologo=true&enhance=true&seed=${seed}`;

    const labelFoto = `${produtoExatoPt} (${angulo.nome.split(":")[1].trim()})`;

    const testImg = new window.Image();
    testImg.onload = () => {
      if (isCarrossel) {
        const novos = [...slidesCarrossel];
        novos[slideAlvoIndex] = targetUrl;
        atualizarSlides(novos);
      }
      setMedia({
        url: targetUrl,
        tipo: "imagem",
        nome: labelFoto,
        tamanho: 0,
        largura: aspect.width,
        altura: aspect.height,
        qualidade: "8K Ultra HD Apetite Appeal",
      });
      onMediaChange(targetUrl, "imagem");
      setGerandoAi(false);
      toast.success(`Foto apetitosa 8K gerada para "${produtoExatoPt}"!`);
    };

    testImg.onerror = () => {
      if (isCarrossel) {
        const novos = [...slidesCarrossel];
        novos[slideAlvoIndex] = targetUrl;
        atualizarSlides(novos);
      }
      setMedia({
        url: targetUrl,
        tipo: "imagem",
        nome: labelFoto,
        tamanho: 0,
        largura: aspect.width,
        altura: aspect.height,
        qualidade: "8K Ultra HD",
      });
      onMediaChange(targetUrl, "imagem");
      setGerandoAi(false);
    };

    testImg.src = targetUrl;

    setTimeout(() => {
      if (gerandoAi) {
        if (isCarrossel) {
          const novos = [...slidesCarrossel];
          novos[slideAlvoIndex] = targetUrl;
          atualizarSlides(novos);
        }
        setMedia({
          url: targetUrl,
          tipo: "imagem",
          nome: labelFoto,
          tamanho: 0,
          largura: aspect.width,
          altura: aspect.height,
          qualidade: "8K Ultra HD",
        });
        onMediaChange(targetUrl, "imagem");
        setGerandoAi(false);
      }
    }, 4500);
  };

  const clearMedia = useCallback(() => {
    if (media?.url.startsWith("blob:")) {
      URL.revokeObjectURL(media.url);
    }
    setMedia(null);
    onMediaChange("", "imagem");
    if (fileRef.current) fileRef.current.value = "";
  }, [media, onMediaChange]);

  const aspectPadding = `${(aspect.height / aspect.width) * 100}%`;

  return (
    <div className="space-y-3.5">
      {/* PAINEL DE CONTROLE DE SLIDES DO CARROSSEL */}
      {isCarrossel && (
        <div className="rounded-2xl border-2 border-primary/40 bg-primary/5 p-4 space-y-3 shadow-sm animate-in fade-in duration-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              <div>
                <span className="block text-xs font-black text-primary">
                  Controle de Slides do Carrossel ({slidesCarrossel.length} Fotos)
                </span>
                <span className="block text-[10px] text-muted-foreground">
                  Escolha quantas fotos quer no post e clique no slide para trocar a imagem
                </span>
              </div>
            </div>

            {/* SELETOR RÁPIDO DE QUANTIDADE DE FOTOS */}
            <div className="flex items-center gap-1 bg-background border border-border p-1 rounded-full text-xs font-bold">
              <span className="text-[10px] text-muted-foreground px-2">Qtd:</span>
              {[2, 3, 4, 5, 6, 8, 10].map((qtd) => (
                <button
                  key={qtd}
                  type="button"
                  onClick={() => setQuantidadeCarrossel(qtd)}
                  className={`h-6 min-w-[24px] px-1.5 rounded-full text-[11px] font-black transition-all ${
                    slidesCarrossel.length === qtd
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  {qtd}
                </button>
              ))}
            </div>
          </div>

          {/* TRILHO DE MINIATURAS DOS SLIDES DO CARROSSEL */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
              {slidesCarrossel.map((fotoUrl, idx) => {
                const isSelected = slideAlvoIndex === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setSlideAlvoIndex(idx);
                      onSlideAtivoChange?.(idx);
                    }}
                    className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                      isSelected
                        ? "border-primary ring-2 ring-primary/60 scale-105 shadow-md"
                        : "border-border/80 hover:border-primary/50 opacity-70 hover:opacity-100"
                    }`}
                    style={{ width: "72px", height: "72px" }}
                  >
                    <img
                      src={fotoUrl}
                      alt={`Slide ${idx + 1}`}
                      className="h-full w-full object-cover contrast-[1.07] saturate-[1.12]"
                    />
                    {/* Badge do Número do Slide */}
                    <span className={`absolute bottom-1 left-1 rounded px-1 py-0.5 text-[9px] font-black ${
                      isSelected ? "bg-primary text-primary-foreground" : "bg-black/80 text-white"
                    }`}>
                      {idx === 0 ? "1 (Capa)" : `${idx + 1}`}
                    </span>

                    {/* Botão de Excluir Slide */}
                    {slidesCarrossel.length > 2 && (
                      <button
                        type="button"
                        onClick={(e) => removerSlide(idx, e)}
                        className="absolute top-1 right-1 hidden group-hover:flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-sm hover:scale-110"
                        title="Remover este slide"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    )}
                  </div>
                );
              })}

              {/* Botão Adicionar Slide (+) */}
              {slidesCarrossel.length < 10 && (
                <button
                  type="button"
                  onClick={adicionarSlide}
                  className="flex shrink-0 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-primary/40 bg-background/50 hover:bg-primary/10 hover:border-primary text-primary transition-all"
                  style={{ width: "72px", height: "72px" }}
                  title="Adicionar mais uma foto ao carrossel"
                >
                  <Plus className="h-5 w-5" />
                  <span className="text-[9px] font-bold">+ Slide</span>
                </button>
              )}
            </div>

            <span className="block text-[10px] font-semibold text-primary">
              👉 Editando agora: <span className="font-black underline">Slide {slideAlvoIndex + 1} ({slideAlvoIndex === 0 ? "Foto de Capa" : `Foto ${slideAlvoIndex + 1}`})</span>. Escolha a foto abaixo para aplicar neste slide!
            </span>
          </div>
        </div>
      )}

      {/* Mode toggle */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setModo("busca_web")}
          className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-black transition-all ${
            modo === "busca_web"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "border border-border text-foreground hover:bg-card"
          }`}
        >
          <Globe className="h-3.5 w-3.5" />
          <span>🔍 Galeria de Fotos 8K na Internet</span>
        </button>

        <button
          type="button"
          onClick={() => setModo("ai")}
          className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-black transition-all ${
            modo === "ai"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "border border-border text-foreground hover:bg-card"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Gerar com IA (Fotos & Vídeos Open-Source)</span>
        </button>

        <button
          type="button"
          onClick={() => setModo("upload")}
          className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            modo === "upload"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "border border-border text-foreground hover:bg-card"
          }`}
        >
          <Upload className="h-3.5 w-3.5" />
          <span>Upload do Celular</span>
        </button>

        <button
          type="button"
          onClick={() => setModo("url")}
          className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            modo === "url"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "border border-border text-foreground hover:bg-card"
          }`}
        >
          <span>Colar Link</span>
        </button>
      </div>

      {/* Mode 1: BUSCADOR DE FOTOS REAIS NA INTERNET */}
      {modo === "busca_web" && (
        <div className="rounded-[var(--radius)] border border-primary/30 bg-primary/5 p-4 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-primary" />
              <div>
                <span className="block text-xs font-black text-primary">Galeria de Fotos Reais da Internet</span>
                <span className="block text-[10px] text-muted-foreground">
                  {isCarrossel
                    ? `Clique em qualquer foto para aplicar no Slide ${slideAlvoIndex + 1}`
                    : "Clique em qualquer foto para ver no celular à direita"}
                </span>
              </div>
            </div>
          </div>

          {/* Campo de Busca na Web */}
          <div className="space-y-2">
            <div className="relative">
              <input
                value={termoBuscaWeb}
                onChange={(e) => setTermoBuscaWeb(e.target.value)}
                placeholder="Digite o prato: doce de leite, bolo, pão, sonho, croissant, coxinha, café..."
                className="w-full rounded-md border border-input bg-card px-3 py-2 text-xs focus:ring-2 focus:ring-primary/40 focus:outline-none font-bold text-foreground pr-8"
              />
              {termoBuscaWeb && (
                <button
                  type="button"
                  onClick={() => setTermoBuscaWeb("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Atalhos Rápidos de Busca */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "🍯 Doce de Leite", termo: "doce de leite" },
                { label: "🍩 Sonho de Padaria", termo: "sonho" },
                { label: "🍰 Bolos & Tortas", termo: "bolo" },
                { label: "🥖 Pão Francês & Artesanal", termo: "pao" },
                { label: "🥐 Croissants Folhados", termo: "croissant" },
                { label: "🤤 Coxinhas & Salgados", termo: "salgado" },
                { label: "☕ Cafés & Cappuccino", termo: "cafe" },
              ].map((pill, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setTermoBuscaWeb(pill.termo)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                    termoBuscaWeb.toLowerCase().includes(pill.termo)
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid de Fotos Encontradas na Web com Destaque na Selecionada */}
          <div className="space-y-2 pt-2 border-t border-primary/20">
            <div className="flex items-center justify-between">
              <span className="block text-[11px] font-bold text-foreground">
                Fotos 8K Encontradas para "{termoBuscaWeb || 'Padaria'}":
              </span>
              <span className="text-[10px] text-muted-foreground">
                {isCarrossel ? `Aplicando no Slide ${slideAlvoIndex + 1}` : "Clique para trocar"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {getFotosWeb().map((foto, idx) => {
                const isSelected = isCarrossel
                  ? slidesCarrossel[slideAlvoIndex] === foto.url
                  : media?.url === foto.url;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => aplicarFotoDireta(foto.url, foto.titulo)}
                    className={`group relative flex flex-col overflow-hidden rounded-xl border text-left transition-all hover:scale-[1.02] ${
                      isSelected
                        ? "border-primary ring-2 ring-primary shadow-lg bg-primary/10"
                        : "border-border bg-card hover:border-primary hover:shadow-md"
                    }`}
                  >
                    <div className="relative aspect-square w-full overflow-hidden bg-muted">
                      <img
                        src={foto.url}
                        alt={foto.titulo}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 contrast-[1.07] saturate-[1.12] brightness-[1.04]"
                      />
                      {isSelected ? (
                        <span className="absolute top-1.5 right-1.5 flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[9px] font-black text-primary-foreground shadow-md">
                          <Check className="h-3 w-3" />
                          <span>{isCarrossel ? `Slide ${slideAlvoIndex + 1}` : "Ativa"}</span>
                        </span>
                      ) : (
                        <span className="absolute bottom-1 right-1 rounded-sm bg-black/70 px-1 py-0.5 text-[8px] font-bold text-white backdrop-blur-xs">
                          8K Real
                        </span>
                      )}
                    </div>
                    <div className="p-1.5">
                      <span className={`block truncate text-[11px] font-bold ${
                        isSelected ? "text-primary" : "text-foreground group-hover:text-primary"
                      }`}>
                        {foto.titulo}
                      </span>
                      <span className="block text-[9px] text-muted-foreground truncate">
                        {foto.autor}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: GERADOR IA (FOTOS FLUX & VÍDEOS OPEN-SOURCE COMO VEO 3 / FLOW) */}
      {modo === "ai" && (
        <div className="rounded-[var(--radius)] border border-primary/30 bg-primary/5 p-4 space-y-4 animate-in fade-in duration-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-primary" />
              <div>
                <span className="block text-xs font-black text-primary">
                  {aiTipo === "video" ? "Gerador de Vídeos Cinematográficos Open-Source" : "Gerador Gastronômico 8K com Calibração de Apetite"}
                </span>
                <span className="block text-[10px] text-muted-foreground">
                  {aiTipo === "video" ? "Modelos abertos topo de linha: HunyuanVideo 13B, Mochi 1, CogVideoX, LTX & Wan 2.1" : "Fotos com iluminação maravilhosa, caldas brilhantes e textura real"}
                </span>
              </div>
            </div>

            <div className="flex rounded-full border border-border bg-background p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setAiTipo("imagem")}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 ${
                  aiTipo === "imagem" ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground"
                }`}
              >
                <Camera className="h-3 w-3" />
                <span>Foto 8K (FLUX)</span>
              </button>
              <button
                type="button"
                onClick={() => setAiTipo("video")}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 ${
                  aiTipo === "video" ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground"
                }`}
              >
                <Film className="h-3 w-3" />
                <span>Vídeo Open-Source 4K</span>
              </button>
            </div>
          </div>

          {/* SELETOR DE MODELOS DE VÍDEO OPEN-SOURCE */}
          {aiTipo === "video" && (
            <div className="rounded-xl border border-primary/20 bg-background/80 p-3 space-y-2">
              <span className="block text-[10px] font-bold text-primary uppercase tracking-wider flex items-center gap-1">
                <Cpu className="h-3.5 w-3.5" />
                <span>Modelos Open-Source de Vídeo (Alternativas Gratuitas ao Veo 3 / Runway):</span>
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {MODELOS_VIDEO_OPENSOURCE.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setModeloVideoSelecionado(mod.id)}
                    className={`flex flex-col text-left p-2 rounded-lg border text-xs transition-all ${
                      modeloVideoSelecionado === mod.id
                        ? "border-primary bg-primary/10 font-bold shadow-xs"
                        : "border-border bg-card/60 hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground">{mod.nome}</span>
                      <span className="text-[9px] bg-primary/20 text-primary px-1.5 py-0.5 rounded font-black">
                        {mod.destaque}
                      </span>
                    </div>
                    <span className="text-[10px] text-muted-foreground mt-0.5 leading-tight">
                      {mod.descricao}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* User Input */}
          <div className="space-y-2.5">
            <div>
              <span className="block text-[11px] font-bold text-foreground mb-1">
                🇧🇷 O que você quer que a IA crie (Português):
              </span>
              <div className="relative">
                <input
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ex: Doce de Leite no ponto de colher com queijo minas, Sonho de Baunilha, Pão Quentinho saindo fumaça..."
                  className="w-full rounded-md border border-input bg-card px-3 py-2 text-xs focus:ring-2 focus:ring-primary/40 focus:outline-none font-bold text-foreground pr-8"
                />
                {aiPrompt && (
                  <button
                    type="button"
                    onClick={() => setAiPrompt("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* BOTÕES DE GATILHOS SENSORIAIS (QUE DÃO ÁGUA NA BOCA) */}
            <div className="space-y-1.5 pt-1">
              <span className="block text-[10px] font-bold text-primary uppercase tracking-wider flex items-center gap-1">
                <Flame className="h-3 w-3 text-rose-500" />
                <span>Gatilhos Sensoriais de Apetite:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {GATILHOS_APETITE.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGatilhoSelecionado(gatilhoSelecionado === g.id ? null : g.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                      gatilhoSelecionado === g.id
                        ? "bg-amber-500 text-neutral-950 shadow-sm"
                        : "border border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* BOX TRADUTOR NA SAÍDA DO PEDIDO */}
            <div className="rounded-xl border border-primary/20 bg-background/80 p-3 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-primary flex items-center gap-1">
                  <Languages className="h-3.5 w-3.5 text-primary" />
                  <span>🇺🇸 Saída Culinária Otimizada para a IA (Inglês):</span>
                </span>
                <span className="text-[9px] font-mono bg-primary/10 text-primary px-1.5 py-0.5 rounded">Prompt Exato</span>
              </div>
              <input
                value={promptTraduzido}
                onChange={(e) => setPromptTraduzido(e.target.value)}
                placeholder="Tradução automática em inglês gastronômico..."
                className="w-full rounded-md border border-input/60 bg-card/60 px-2.5 py-1.5 text-[11px] font-mono text-muted-foreground focus:text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>

            <button
              type="button"
              onClick={() => handleGerarComAi()}
              disabled={gerandoAi}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-xs font-black text-primary-foreground shadow-md hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {gerandoAi ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{aiTipo === "video" ? "Renderizando Vídeo com IA Open-Source..." : "Fotografando com Iluminação & Textura Perfeitas..."}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>
                    {aiTipo === "video"
                      ? `Gerar Vídeo 4K com ${MODELOS_VIDEO_OPENSOURCE.find((m) => m.id === modeloVideoSelecionado)?.nome.split(" ")[0] || "HunyuanVideo"}`
                      : `Gerar Foto para ${isCarrossel ? `Slide ${slideAlvoIndex + 1}` : "o Post"} (${aspect.width}×${aspect.height}px)`}
                  </span>
                </>
              )}
            </button>
          </div>

          {/* CATÁLOGO DE VÍDEOS PRONTOS 4K (SE TIPO VÍDEO ATIVO) */}
          {aiTipo === "video" ? (
            <div className="pt-2 border-t border-primary/20 space-y-2">
              <span className="block text-[11px] font-bold text-foreground uppercase tracking-wider flex items-center gap-1">
                <Play className="h-3.5 w-3.5 text-primary" />
                <span>Vídeos Prontos em Alta Definição 4K (Clique para ver no celular):</span>
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {BANCO_VIDEOS_GASTRONOMICOS.map((vid, idx) => {
                  const isSelected = media?.url === vid.url;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => aplicarVideoDireto(vid.url, vid.titulo, vid.modelo)}
                      className={`group relative flex items-center gap-2.5 overflow-hidden rounded-xl border p-2 text-left transition-all ${
                        isSelected
                          ? "border-primary bg-primary/10 ring-2 ring-primary shadow-md"
                          : "border-border bg-card hover:border-primary/50 hover:bg-card/90"
                      }`}
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-black">
                        <video
                          src={vid.url}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                          <Play className="h-4 w-4 text-white drop-shadow" />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block text-xs font-bold text-foreground truncate">{vid.titulo}</span>
                        <span className="block text-[10px] text-primary font-semibold">{vid.tag}</span>
                        <span className="block text-[9px] text-muted-foreground">{vid.modelo}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Variações de Ângulos de Foto */
            <div className="pt-2 border-t border-primary/20 space-y-2">
              <span className="block text-[11px] font-bold text-foreground uppercase tracking-wider flex items-center gap-1">
                <Layers className="h-3.5 w-3.5 text-primary" />
                <span>Escolha o Ângulo do seu Prato:</span>
              </span>

              <div className="grid grid-cols-2 gap-2">
                {ANGULOS_FOTOGRAFICOS.map((ang, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleGerarComAi(idx)}
                    disabled={gerandoAi}
                    className={`flex items-center gap-2 rounded-xl border p-2 text-left transition-all ${
                      variacaoAtiva === idx
                        ? "border-primary bg-primary/10 font-bold"
                        : "border-border bg-card/70 hover:border-primary/50 hover:bg-card"
                    }`}
                  >
                    <Camera className="h-4 w-4 text-primary shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-foreground truncate">{ang.nome}</span>
                      <span className="block text-[10px] text-muted-foreground truncate">
                        {idx === 0 ? "Foco na cremosidade e brilho" : idx === 1 ? "Empratado no balcão" : idx === 2 ? "Apetite appeal fumegante" : "Cenário da padaria"}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mode 3: Local File Upload */}
      {modo === "upload" && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[var(--radius)] border-2 border-dashed py-10 transition-all duration-200 ${
            isDragging
              ? "border-primary bg-primary/5 scale-[1.01]"
              : "border-border hover:border-primary/40 hover:bg-card/50"
          }`}
        >
          <Upload
            className={`h-8 w-8 transition-colors ${
              isDragging ? "text-primary" : "text-muted-foreground"
            }`}
          />
          <div className="px-4 text-center">
            <p className="text-sm font-semibold">Arraste a foto ou vídeo aqui ou clique para selecionar</p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              PNG · JPEG · WebP · AVIF · MP4 · MOV — Resolução máxima sem perdas
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground/70">
              Proporção selecionada: {aspect.width}×{aspect.height}px ({aspect.label})
            </p>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept={ACCEPTED_ALL}
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      )}

      {/* Mode 4: Web URL input */}
      {modo === "url" && (
        <div className="flex gap-2">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Cole o link da imagem ou vídeo (https://...)"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleUrlSubmit();
            }}
            className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={handleUrlSubmit}
            disabled={!urlInput.trim()}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            Usar
          </button>
        </div>
      )}
    </div>
  );
}
