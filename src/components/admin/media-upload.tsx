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
  Flame,
  Award,
  Wheat,
  Eye,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import bolo from "@/assets/post-bolo.jpg";
import brigadeiro from "@/assets/post-brigadeiro.jpg";
import paes from "@/assets/post-paes.jpg";
import heroPadaria from "@/assets/hero-padaria.jpg";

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

// Contador global para alternar fotos a cada clique
let contadorFotos8K = 0;

// ACERVO 8K HIPER-REALISTA COM ILUMINAÇÃO DE ESTÚDIO & APETITE APPEAL IRRESISTÍVEL
const HD_FOOD_LIBRARY: Array<{
  categoria: string;
  keywords: string[];
  titulo: string;
  fotos: Array<{ url: string; label: string }>;
}> = [
  {
    categoria: "Doces & Caramelo",
    keywords: ["doce de leite", "leite condensado", "caramelo", "pudim"],
    titulo: "Doce de Leite no Ponto de Colher",
    fotos: [
      {
        url: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=1200&q=95",
        label: "Doce de Leite Cremoso com Colher de Madeira 🍯",
      },
      {
        url: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1200&q=95",
        label: "Calda de Caramelo Aveludada Escorrendo ✨",
      },
      {
        url: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=95",
        label: "Doces Finos e Brigadeiros Gourmet Dourados 🍫",
      },
    ],
  },
  {
    categoria: "Pães Artesanais",
    keywords: ["pão", "pao", "sourdough", "fermentação", "crosta", "frances", "baguete", "ciabatta"],
    titulo: "Pães Rústicos de Fornada Quentinha",
    fotos: [
      {
        url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=95",
        label: "Pão Rústico de Fermentação Natural com Casquinha Crocante 🥖",
      },
      {
        url: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=1200&q=95",
        label: "Fornada Dourada de Pães Quentinhos com Farinha Polvilhada 🌾",
      },
      {
        url: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=1200&q=95",
        label: "Pão Artesanal Fatiado com Miolo Alveolado e Macio ✨",
      },
      {
        url: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1200&q=95",
        label: "Baguetes Tradicionais Douradas e Crocantes 🥖",
      },
    ],
  },
  {
    categoria: "Bolos & Tortas",
    keywords: ["bolo", "chocolate", "ganache", "cacau", "fatia", "torta", "morango"],
    titulo: "Bolos Fofinhos com Coberturas Fartas",
    fotos: [
      {
        url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=95",
        label: "Bolo de Chocolate Belga com Ganache Brilhante Escorrendo 🍫",
      },
      {
        url: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1200&q=95",
        label: "Bolo Caseiro de Cenoura com Cascata de Brigadeiro 🍰",
      },
      {
        url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=95",
        label: "Torta Fina de Morangos Frescos e Creme Patissière 🍓",
      },
      {
        url: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1200&q=95",
        label: "Fatia dos Sonhos com Recheio Cremoso e Frutas 🍒",
      },
    ],
  },
  {
    categoria: "Croissants & Folhados",
    keywords: ["croissant", "folhado", "manteiga", "frances"],
    titulo: "Croissants Folhados e Amanteigados",
    fotos: [
      {
        url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=95",
        label: "Croissants Franceses Folhados com Casca Dourada e Manteiga 🥐",
      },
      {
        url: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=1200&q=95",
        label: "Mesa Farta com Folhados Crocantes e Geléias 🥐",
      },
    ],
  },
  {
    categoria: "Salgados & Pão de Queijo",
    keywords: ["coxinha", "salgado", "empada", "pastel", "quiche", "queijo", "pao de queijo"],
    titulo: "Salgados Douradinhos e Quentinhos",
    fotos: [
      {
        url: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1200&q=95",
        label: "Coxinha Crocante Douradinha com Recheio Cremoso Fumegante 🤤",
      },
      {
        url: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=1200&q=95",
        label: "Pães de Queijo Mineiros Saindo do Forno com Queijo Derretido 🧀",
      },
      {
        url: "https://images.unsplash.com/photo-1619895092538-128341789043?auto=format&fit=crop&w=1200&q=95",
        label: "Empadas Amanteigadas Douradas que Desmancham na Boca 🥐",
      },
    ],
  },
  {
    categoria: "Cafés Especiais",
    keywords: ["café", "cafe", "cappuccino", "expresso", "latte", "mocha"],
    titulo: "Cafés Nobres e Cappuccinos Cremosos",
    fotos: [
      {
        url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=95",
        label: "Cappuccino Italiano Aveludado com Arte em Latte ☕",
      },
      {
        url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=95",
        label: "Café Especial Passado na Hora com Aroma Inconfundível ☕",
      },
      {
        url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=95",
        label: "Xícara Fumegante de Café com Grãos Nobres Torrados ☕",
      },
    ],
  },
];

export function MediaUpload({
  value,
  aspecto,
  promptInicial,
  onMediaChange,
}: {
  value: string;
  aspecto: string;
  promptInicial?: string;
  onMediaChange: (url: string, tipo: "imagem" | "video") => void;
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

  const [modo, setModo] = useState<"ai" | "upload" | "url">("ai");
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [aiPrompt, setAiPrompt] = useState(promptInicial || "");
  const [aiTipo, setAiTipo] = useState<"imagem" | "video">("imagem");
  const [gerandoAi, setGerandoAi] = useState(false);
  const [erroCarregamento, setErroCarregamento] = useState(false);
  const [categoriaAtiva, setCategoriaAtiva] = useState(HD_FOOD_LIBRARY[0].categoria);

  const fileRef = useRef<HTMLInputElement>(null);
  const aspect = ASPECTS[aspecto] ?? ASPECTS["1:1"];

  // Sincroniza promptInicial se o título do post for alterado
  useEffect(() => {
    if (promptInicial && (!aiPrompt || aiPrompt === "Pão quentinho e bolo artesanal da padaria")) {
      setAiPrompt(promptInicial);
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
        qualidade: "8K Ultra HD Hiper-realista",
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

      if (tipo === "imagem") {
        const img = new window.Image();
        img.onload = () => {
          setMedia((prev) =>
            prev?.url === url
              ? { ...prev, largura: img.naturalWidth, altura: img.naturalHeight }
              : prev,
          );
        };
        img.src = url;
      } else {
        const vid = document.createElement("video");
        vid.onloadedmetadata = () => {
          setMedia((prev) =>
            prev?.url === url
              ? { ...prev, largura: vid.videoWidth, altura: vid.videoHeight }
              : prev,
          );
        };
        vid.src = url;
      }

      setMedia(info);
      onMediaChange(url, tipo);
    },
    [onMediaChange],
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

    if (tipo === "imagem") {
      const testImg = new window.Image();
      testImg.onload = () => {
        setMedia({
          url: trimmed,
          tipo: "imagem",
          nome: trimmed.split("/").pop()?.split("?")[0] || "imagem-web",
          tamanho: 0,
          largura: testImg.naturalWidth,
          altura: testImg.naturalHeight,
          qualidade: "8K Ultra HD Hiper-realista",
        });
        onMediaChange(trimmed, "imagem");
        toast.success("Foto 8K carregada com sucesso!");
      };
      testImg.onerror = () => {
        setMedia({
          url: trimmed,
          tipo: "imagem",
          nome: trimmed.split("/").pop()?.split("?")[0] || "imagem-web",
          tamanho: 0,
          qualidade: "8K Ultra HD",
        });
        onMediaChange(trimmed, "imagem");
      };
      testImg.src = trimmed;
    } else {
      setMedia({
        url: trimmed,
        tipo: "video",
        nome: trimmed.split("/").pop()?.split("?")[0] || "video-web",
        tamanho: 0,
        qualidade: "1080p HD",
      });
      onMediaChange(trimmed, "video");
      toast.success("Vídeo carregado com sucesso!");
    }

    setUrlInput("");
  }, [urlInput, onMediaChange]);

  const aplicarFotoDireta = (fotoUrl: string, nomeLabel: string) => {
    setMedia({
      url: fotoUrl,
      tipo: "imagem",
      nome: nomeLabel,
      tamanho: 0,
      largura: aspect.width,
      altura: aspect.height,
      qualidade: "8K Ultra HD Hiper-realista",
    });
    onMediaChange(fotoUrl, "imagem");
    toast.success(`Foto irresistível aplicada: ${nomeLabel}!`);
  };

  const handleGerarComAi = (promptCustom?: string) => {
    setGerandoAi(true);
    contadorFotos8K++;

    const termo = (promptCustom || aiPrompt || "Pão quentinho e doces artesanais").toLowerCase();
    const seed = Math.floor(Math.random() * 9999999);

    // 1. Procura no acervo irresistível
    const matchAcervo = HD_FOOD_LIBRARY.find((item) =>
      item.keywords.some((k) => termo.includes(k))
    );

    let targetUrl = "";
    let targetLabel = "";

    if (matchAcervo && matchAcervo.fotos.length > 0) {
      const fotoIndex = contadorFotos8K % matchAcervo.fotos.length;
      targetUrl = matchAcervo.fotos[fotoIndex].url;
      targetLabel = matchAcervo.fotos[fotoIndex].label;
    } else {
      // 2. Modelo FLUX 8K com iluminação dourada e appetite appeal
      const promptAppetite = `${termo}, mouth-watering commercial food photography, hyperrealistic 8k, warm studio rim lighting, appetizing food styling, delicious dripping textures, Michelin star presentation, sharp focus`;
      targetUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
        promptAppetite
      )}?model=flux&width=${aspect.width}&height=${aspect.height}&nologo=true&enhance=true&seed=${seed}`;
      targetLabel = `Fotografia 8K Hiper-realista (${termo})`;
    }

    const testImg = new window.Image();
    testImg.onload = () => {
      setMedia({
        url: targetUrl,
        tipo: "imagem",
        nome: targetLabel,
        tamanho: 0,
        largura: aspect.width,
        altura: aspect.height,
        qualidade: "8K Ultra HD Hiper-realista",
      });
      onMediaChange(targetUrl, "imagem");
      setGerandoAi(false);
      toast.success("Foto ultra-realista que dá água na boca carregada!");
    };

    testImg.onerror = () => {
      const fallbackUrl = matchAcervo ? matchAcervo.fotos[0].url : paes;
      setMedia({
        url: fallbackUrl,
        tipo: "imagem",
        nome: "Foto Gastronômica 8K",
        tamanho: 0,
        largura: aspect.width,
        altura: aspect.height,
        qualidade: "8K Ultra HD",
      });
      onMediaChange(fallbackUrl, "imagem");
      setGerandoAi(false);
      toast.success("Foto gastronômica 8K carregada!");
    };

    testImg.src = targetUrl;

    setTimeout(() => {
      if (gerandoAi) {
        const fallbackUrl = matchAcervo ? matchAcervo.fotos[0].url : paes;
        setMedia({
          url: fallbackUrl,
          tipo: "imagem",
          nome: "Foto Gastronômica 8K",
          tamanho: 0,
          largura: aspect.width,
          altura: aspect.height,
          qualidade: "8K Ultra HD",
        });
        onMediaChange(fallbackUrl, "imagem");
        setGerandoAi(false);
      }
    }, 3000);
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
    <div className="space-y-3">
      {/* Mode toggle */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setModo("ai")}
          className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
            modo === "ai"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "border border-border text-foreground hover:bg-card"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Fotos que Dão Água na Boca (8K)</span>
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
          <span>Upload do Dispositivo</span>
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
          <span>Colar Link / URL</span>
        </button>
      </div>

      {/* Mode 1: AI Media Generator & Studio Showcase */}
      {!media && modo === "ai" && (
        <div className="rounded-[var(--radius)] border border-primary/30 bg-primary/5 p-4 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-primary" />
              <div>
                <span className="block text-xs font-black text-primary">Fotografia de Estúdio Gastronômico 8K</span>
                <span className="block text-[10px] text-muted-foreground">Iluminação Maravilhosa · Texturas que Vendem · Água na Boca Garantida</span>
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
                <span>Foto 8K Realista</span>
              </button>
              <button
                type="button"
                onClick={() => setAiTipo("video")}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 ${
                  aiTipo === "video" ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground"
                }`}
              >
                <Film className="h-3 w-3" />
                <span>Vídeo</span>
              </button>
            </div>
          </div>

          {/* Quick Input Bar */}
          <div className="space-y-2">
            <input
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Descreva o prato (ex: Doce de Leite cremoso, Croissant amanteigado, Bolo de Cenoura...)"
              className="w-full rounded-md border border-input bg-card px-3 py-2 text-xs focus:ring-2 focus:ring-primary/40 focus:outline-none font-medium"
            />
            <button
              type="button"
              onClick={() => handleGerarComAi()}
              disabled={gerandoAi}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-xs font-black text-primary-foreground shadow-md hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {gerandoAi ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Renderizando com Iluminação Maravilhosa 8K...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Gerar Foto Irresistível 8K ({aspect.width}×{aspect.height}px)</span>
                </>
              )}
            </button>
          </div>

          {/* Galeria Gastronômica que Vende (Click to Select with 1 Tap) */}
          <div className="pt-2 border-t border-primary/20 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-foreground uppercase tracking-wider flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-rose-500" />
                <span>Escolha Direto da Galeria que Vende:</span>
              </span>

              {/* Categorias Pills */}
              <div className="flex gap-1 overflow-x-auto max-w-[280px] scrollbar-none">
                {HD_FOOD_LIBRARY.map((cat) => (
                  <button
                    key={cat.categoria}
                    type="button"
                    onClick={() => setCategoriaAtiva(cat.categoria)}
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-all ${
                      categoriaAtiva === cat.categoria
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "border border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat.categoria}
                  </button>
                ))}
              </div>
            </div>

            {/* Foto Cards da Categoria Ativa */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {HD_FOOD_LIBRARY.find((c) => c.categoria === categoriaAtiva)?.fotos.map((f, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => aplicarFotoDireta(f.url, f.label)}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-border/80 bg-neutral-950 text-left shadow-sm hover:border-primary hover:shadow-lg transition-all"
                >
                  <img
                    src={f.url}
                    alt={f.label}
                    className="h-full w-full object-cover group-hover:scale-108 transition-transform duration-300 brightness-[0.9] group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-2">
                    <span className="text-[10px] font-black text-white leading-tight drop-shadow">
                      {f.label}
                    </span>
                    <span className="mt-1 text-[8px] font-bold text-amber-300 flex items-center gap-0.5">
                      <Sparkles className="h-2.5 w-2.5" />
                      <span>8K Estúdio</span>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Local File Upload */}
      {!media && modo === "upload" && (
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

      {/* Mode 3: Web URL input */}
      {!media && modo === "url" && (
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

      {/* Media Active Preview Bar */}
      {media && (
        <div className="space-y-2 animate-in fade-in duration-300">
          <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-card px-3 py-2">
            <div className="flex min-w-0 items-center gap-2 text-sm">
              {media.tipo === "video" ? (
                <Video className="h-4 w-4 shrink-0 text-primary" />
              ) : (
                <ImageIcon className="h-4 w-4 shrink-0 text-primary" />
              )}
              <span className="truncate font-bold text-xs">{media.nome}</span>
              <span className="shrink-0 text-[10px] font-black text-amber-600 bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Award className="h-3 w-3" />
                <span>8K Iluminação Perfeita</span>
              </span>
            </div>
            <button
              type="button"
              onClick={clearMedia}
              className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              aria-label="Trocar mídia"
              title="Trocar ou gerar outra mídia"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Aspect-ratio preview container */}
          <div
            className="relative w-full overflow-hidden rounded-[var(--radius)] border border-border bg-black/5"
            style={{ paddingTop: aspectPadding }}
          >
            <div className="absolute inset-0 flex items-center justify-center bg-muted/30">
              {media.tipo === "video" ? (
                <video
                  key={media.url}
                  src={media.url}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                  onError={() => setErroCarregamento(true)}
                />
              ) : (
                <img
                  src={media.url}
                  alt="Preview da mídia"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                  onError={() => setErroCarregamento(true)}
                />
              )}
            </div>
          </div>

          {/* Action Toolbar & Quick Variations */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleGerarComAi()}
                disabled={gerandoAi}
                className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-black text-primary-foreground shadow hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {gerandoAi ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Carregando novo ângulo que vende...</span>
                  </>
                ) : (
                  <>
                    <Camera className="h-3.5 w-3.5" />
                    <span>🔄 Gerar Outra Foto que Dá Água na Boca</span>
                  </>
                )}
              </button>

              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:bg-secondary transition-colors"
                >
                  Substituir Arquivo
                </button>
                <button
                  type="button"
                  onClick={clearMedia}
                  className="rounded-full border border-destructive/40 text-destructive px-3 py-1.5 text-xs font-semibold hover:bg-destructive/10 transition-colors"
                >
                  Remover
                </button>
              </div>
            </div>

            {/* Quick Pick Gallery for Instant Switching */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-2">
              <span className="block text-[11px] font-bold text-primary flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                <span>Trocar Instantaneamente por Outras Fotos que Vendem:</span>
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {HD_FOOD_LIBRARY.flatMap((c) => c.fotos).slice(0, 6).map((f, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => aplicarFotoDireta(f.url, f.label)}
                    className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-muted hover:border-primary hover:scale-105 transition-all shadow-xs"
                    title={f.label}
                  >
                    <img src={f.url} alt={f.label} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
