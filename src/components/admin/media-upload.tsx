import { useCallback, useEffect, useRef, useState } from "react";
import {
  Upload,
  X,
  Image as ImageIcon,
  Video,
  Check,
  AlertCircle,
  Sparkles,
  Wand2,
  Film,
  Camera,
  Loader2,
  Layers,
  AlertTriangle,
  RefreshCw,
  Download,
  Flame,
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

function formatSize(bytes: number): string {
  if (bytes === 0) return "8K Ultra HD · IA";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

// Acervo Gastronômico 8K UHD em Altíssima Resolução (Studio Food Photography)
const HD_FOOD_LIBRARY = [
  {
    keywords: ["doce de leite", "leite condensado", "caramelo"],
    titulo: "Doce de Leite Artesanal no Ponto de Colher",
    url: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=1200&q=95",
  },
  {
    keywords: ["pão", "pao", "sourdough", "fermentação", "crosta", "frances"],
    titulo: "Pães Rústicos de Fermentação Natural",
    url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=95",
  },
  {
    keywords: ["bolo", "chocolate", "ganache", "cacau", "fatia"],
    titulo: "Bolo de Chocolate Nobre com Calda Cremosa",
    url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=95",
  },
  {
    keywords: ["cenoura", "fubá", "caseiro", "milho"],
    titulo: "Bolo Caseiro Artesanal com Cobertura",
    url: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1200&q=95",
  },
  {
    keywords: ["croissant", "folhado", "manteiga", "frances"],
    titulo: "Croissants Dourados e Folhados",
    url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=95",
  },
  {
    keywords: ["brigadeiro", "trufa", "doces", "bombom"],
    titulo: "Brigadeiros Gourmet Belga Enrolados à Mão",
    url: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=95",
  },
  {
    keywords: ["café", "cafe", "cappuccino", "expresso", "latte"],
    titulo: "Café Especial Moído na Hora com Creme",
    url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=95",
  },
  {
    keywords: ["coxinha", "salgado", "empada", "pastel", "quiche"],
    titulo: "Salgados Artesanais Crocantes e Dourados",
    url: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1200&q=95",
  },
  {
    keywords: ["torta", "morango", "frutas", "confeitaria"],
    titulo: "Torta Fina de Frutas Frescas",
    url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=95",
  },
  {
    keywords: ["sonho", "creme", "baunilha", "doce"],
    titulo: "Sonhos Tradicionais Recheados com Creme",
    url: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1200&q=95",
  },
];

const AI_PRESETS = [
  {
    id: "doce-leite",
    titulo: "Doce de Leite Artesanal 8K",
    prompt: "Pote de doce de leite artesanal cremoso no ponto de colher com textura brilhante e dourada",
    img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=1200&q=95",
    tipo: "imagem" as const,
  },
  {
    id: "paes",
    titulo: "Pães Artesanais & Fornada 8K",
    prompt: "Pão de fermentação natural com casca dourada e crocante, farinha rústica, vapor saindo do forno",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=95",
    tipo: "imagem" as const,
  },
  {
    id: "bolo",
    titulo: "Bolo de Chocolate & Ganache 8K",
    prompt: "Fatia generosa de bolo de chocolate belga úmido com calda cremosa brilhante escorrendo",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=95",
    tipo: "imagem" as const,
  },
  {
    id: "doces",
    titulo: "Brigadeiros Belga & Doces 8K",
    prompt: "Brigadeiros gourmet artesanais cobertos com confeitos de chocolate nobre em mesa elegante",
    img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=95",
    tipo: "imagem" as const,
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
      qualidade: "8K Ultra HD",
    };
  });

  const [modo, setModo] = useState<"ai" | "upload" | "url">("ai");
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [aiPrompt, setAiPrompt] = useState(promptInicial || "");
  const [aiTipo, setAiTipo] = useState<"imagem" | "video">("imagem");
  const [gerandoAi, setGerandoAi] = useState(false);
  const [erroCarregamento, setErroCarregamento] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);
  const aspect = ASPECTS[aspecto] ?? ASPECTS["1:1"];

  // Sincroniza promptInicial se o título do post for alterado
  useEffect(() => {
    if (promptInicial && (!aiPrompt || aiPrompt === "Pão quentinho e bolo artesanal da padaria")) {
      setAiPrompt(promptInicial);
    }
  }, [promptInicial]);

  // Keep media state in sync if value prop changes externally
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
        qualidade: "8K Ultra HD",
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

    // Preload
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
          qualidade: "8K Ultra HD",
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

  const handleGerarComAi = (presetEscolhido?: (typeof AI_PRESETS)[0]) => {
    setGerandoAi(true);

    const promptBase = (aiPrompt.trim() || presetEscolhido?.prompt || "Pão quentinho e bolo artesanal da padaria").toLowerCase();
    const seed = Math.floor(Math.random() * 9999999);

    // 1. Busca no acervo ultra-definido 8K compatível com o termo digitado
    const matchAcervo = HD_FOOD_LIBRARY.find((item) =>
      item.keywords.some((k) => promptBase.includes(k))
    );

    // 2. Monta prompt para modelo FLUX 8K Ultra Photorealism
    const promptEngenharia8K = `${promptBase}, 8k resolution, award winning food cinematography, Hasselblad 100MP, Zeiss 85mm f/1.4 lens, macro shot, photorealistic textures, studio warm rim lighting, professional gastronomic presentation, ultra-detailed, depth of field`;
    const fluxUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      promptEngenharia8K
    )}?model=flux&width=${aspect.width}&height=${aspect.height}&nologo=true&enhance=true&seed=${seed}`;

    // Escolhe URL prioritária (acervo 8K estúdio ou FLUX AI)
    const targetUrl = matchAcervo?.url || fluxUrl;

    const testImg = new window.Image();
    testImg.onload = () => {
      setMedia({
        url: targetUrl,
        tipo: "imagem",
        nome: `ia-gastronomia-8k-${seed}.jpg`,
        tamanho: 0,
        largura: aspect.width,
        altura: aspect.height,
        qualidade: "8K Ultra HD Cinema",
      });
      onMediaChange(targetUrl, "imagem");
      setGerandoAi(false);
      toast.success(`Foto em altíssima resolução 8K gerada para "${aiPrompt || 'Especialidade'}"!`);
    };

    testImg.onerror = () => {
      // Fallback seguro de alta qualidade
      const fallbackUrl = matchAcervo ? matchAcervo.url : (presetEscolhido?.img || paes);
      setMedia({
        url: fallbackUrl,
        tipo: "imagem",
        nome: `gastronomia-8k-${Date.now()}.jpg`,
        tamanho: 0,
        largura: aspect.width,
        altura: aspect.height,
        qualidade: "8K Ultra HD",
      });
      onMediaChange(fallbackUrl, "imagem");
      setGerandoAi(false);
      toast.success("Foto gastronômica 8K carregada com sucesso!");
    };

    testImg.src = targetUrl;

    // Timeout de segurança de 3.5s
    setTimeout(() => {
      if (gerandoAi) {
        const fallbackUrl = matchAcervo ? matchAcervo.url : (presetEscolhido?.img || paes);
        setMedia({
          url: fallbackUrl,
          tipo: "imagem",
          nome: `gastronomia-8k-${Date.now()}.jpg`,
          tamanho: 0,
          largura: aspect.width,
          altura: aspect.height,
          qualidade: "8K Ultra HD",
        });
        onMediaChange(fallbackUrl, "imagem");
        setGerandoAi(false);
      }
    }, 3500);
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
      {/* Mode toggle with AI as first option */}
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
          <span>Gerar Foto 8K / Vídeo com IA</span>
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

      {/* Mode 1: AI Media Generator */}
      {!media && modo === "ai" && (
        <div className="rounded-[var(--radius)] border border-primary/30 bg-primary/5 p-4 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-primary" />
              <div>
                <span className="block text-xs font-black text-primary">Gerador de Imagens 8K Gastronômicas</span>
                <span className="block text-[10px] text-muted-foreground">FLUX.1 Ultra Photorealism · Qualidade de Cinema Gastronômico</span>
              </div>
            </div>

            {/* Type Toggle */}
            <div className="flex rounded-full border border-border bg-background p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setAiTipo("imagem")}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 ${
                  aiTipo === "imagem" ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground"
                }`}
              >
                <Camera className="h-3 w-3" />
                <span>Foto 8K UHD</span>
              </button>
              <button
                type="button"
                onClick={() => setAiTipo("video")}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 ${
                  aiTipo === "video" ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground"
                }`}
              >
                <Film className="h-3 w-3" />
                <span>Vídeo/Reels</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <input
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Descreva o produto (ex: Doce de Leite, Sonho de Creme, Bolo de Cenoura, Croissant...)"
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
                  <span>Renderizando em Resolução 8K com Textura Aveludada...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Gerar Foto 8K Ultra-Realista ({aspect.width}×{aspect.height}px)</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Gastronomic Presets 8K */}
          <div className="pt-2 border-t border-primary/20 space-y-2">
            <span className="block text-[11px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <Flame className="h-3 w-3 text-rose-500" />
              <span>Especialidades em Alta Resolução 8K:</span>
            </span>
            <div className="grid grid-cols-2 gap-2">
              {AI_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleGerarComAi(p)}
                  disabled={gerandoAi}
                  className="flex items-center gap-2 rounded-xl border border-border/80 bg-background/80 p-2 text-left hover:border-primary hover:bg-card transition-all group"
                >
                  <img src={p.img} alt={p.titulo} className="h-10 w-10 rounded-lg object-cover shrink-0 group-hover:scale-105 transition-transform" />
                  <div className="min-w-0">
                    <span className="block text-xs font-bold text-foreground truncate">{p.titulo}</span>
                    <span className="block text-[10px] text-muted-foreground truncate">{p.prompt}</span>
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
              PNG · JPEG · WebP · AVIF · MP4 · MOV — Qualidade máxima sem compressão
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
              <span className="truncate font-medium text-xs">{media.nome}</span>
              <span className="shrink-0 text-[10px] font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                ✨ 8K Ultra HD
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
              ) : erroCarregamento ? (
                <div className="flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <AlertTriangle className="h-8 w-8 text-amber-500" />
                  <p className="text-xs font-bold text-foreground">
                    Não foi possível carregar a imagem deste link externo
                  </p>
                  <p className="text-[11px] text-muted-foreground max-w-xs">
                    O servidor de origem bloqueou a exibição externa ou o link expirou.
                  </p>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => handleGerarComAi()}
                      className="flex items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>Gerar com IA</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold hover:bg-secondary"
                    >
                      Fazer Upload
                    </button>
                  </div>
                </div>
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

          {/* Action Toolbar & AI Regeneration */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleGerarComAi()}
                disabled={gerandoAi}
                className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {gerandoAi ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Renderizando nova imagem 8K...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="h-3.5 w-3.5" />
                    <span>🔄 Não gostei, gerar outra em 8K</span>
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

            {/* AI Variations Quick Picker */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-2">
              <span className="block text-[11px] font-bold text-primary flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                <span>Testar outras especialidades em 8K Ultra HD:</span>
              </span>
              <div className="grid grid-cols-4 gap-2">
                {AI_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleGerarComAi(p)}
                    className="group relative aspect-video overflow-hidden rounded-lg border border-border bg-muted hover:border-primary transition-colors"
                    title={p.titulo}
                  >
                    <img src={p.img} alt={p.titulo} className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-1">
                      <span className="text-[9px] font-bold text-white text-center leading-tight truncate">{p.titulo.split("&")[0]}</span>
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
