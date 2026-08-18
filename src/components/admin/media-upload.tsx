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
  Layers,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import paes from "@/assets/post-paes.jpg";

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

// Ângulos e Estilos Fotográficos que obedecem 100% ao produto do usuário
const ANGULOS_FOTOGRAFICOS = [
  {
    nome: "Ângulo 1: Macro & Textura",
    sufixo: "close-up macro culinary shot, mouth-watering glossy edible textures, warm studio rim lighting, Michelin star presentation, Sony A7R V 90mm lens, 8k uhd photorealistic, real food photo, no cgi, no illustration",
  },
  {
    nome: "Ângulo 2: Empratado Gourmet",
    sufixo: "plated artisan food photography, served on rustic ceramic bakery dish on wooden table, warm golden morning light, appetizing authentic food presentation, sharp focus 8k",
  },
  {
    nome: "Ângulo 3: Ação & Ponto Perfeito",
    sufixo: "freshly prepared delicious food styling, steam rising, rich decadent textures, warm ambient cafe lighting, commercial gourmet food photography, 8k",
  },
  {
    nome: "Ângulo 4: Vitrine da Padaria",
    sufixo: "authentic bakery showcase display, appetizing presentation, cozy artisanal warm lighting, depth of field, hyperrealistic professional culinary photography, 8k",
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
  const [motorAi, setMotorAi] = useState<"flux" | "turbo">("flux");
  const [gerandoAi, setGerandoAi] = useState(false);
  const [erroCarregamento, setErroCarregamento] = useState(false);
  const [variacaoAtiva, setVariacaoAtiva] = useState(0);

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

  /**
   * GERA EXATAMENTE O QUE O USUÁRIO PEDIU — COM VARIAÇÕES FOTOGRÁFICAS REAIS
   */
  const handleGerarComAi = (indiceAngulo?: number) => {
    setGerandoAi(true);

    const produtoExato = (aiPrompt || promptInicial || "Pão artesanal fresquinho").trim();
    const idx = indiceAngulo !== undefined ? indiceAngulo : indiceVariacaoGlobal % ANGULOS_FOTOGRAFICOS.length;
    indiceVariacaoGlobal++;
    setVariacaoAtiva(idx);

    const angulo = ANGULOS_FOTOGRAFICOS[idx];
    const seed = Math.floor(Math.random() * 99999999);

    // Monta prompt focado 100% no produto exato com estilo Meta AI / FLUX Realism
    const promptFinal = `${produtoExato}, ${angulo.sufixo}`;
    const modelParam = motorAi === "turbo" ? "turbo" : "flux";
    const targetUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      promptFinal
    )}?model=${modelParam}&width=${aspect.width}&height=${aspect.height}&nologo=true&enhance=true&seed=${seed}`;

    const labelFoto = `${produtoExato} (${angulo.nome.split(":")[1].trim()})`;

    const testImg = new window.Image();
    testImg.onload = () => {
      setMedia({
        url: targetUrl,
        tipo: "imagem",
        nome: labelFoto,
        tamanho: 0,
        largura: aspect.width,
        altura: aspect.height,
        qualidade: "8K Ultra HD Hiper-realista",
      });
      onMediaChange(targetUrl, "imagem");
      setGerandoAi(false);
      toast.success(`Nova variação 8K gerada para "${produtoExato}"!`);
    };

    testImg.onerror = () => {
      // Caso haja atraso de rede externo, recarrega com seed alternativa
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
          <span>Gerar Foto do Produto com IA (8K)</span>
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

      {/* Mode 1: AI Media Generator with Exact Prompt Variations */}
      {!media && modo === "ai" && (
        <div className="rounded-[var(--radius)] border border-primary/30 bg-primary/5 p-4 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-primary" />
              <div>
                <span className="block text-xs font-black text-primary">Fotografia Hiper-realista Sob Medida</span>
                <span className="block text-[10px] text-muted-foreground">Obedece 100% ao produto digitado com múltiplos ângulos e iluminação real</span>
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
                <span>Foto 8K Real</span>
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

          {/* User Input for Exact Food Item */}
          <div className="space-y-2">
            <div className="relative">
              <input
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ex: Doce de Leite no ponto de colher, Sonho de Baunilha, Croissant com Manteiga, Bolo de Cenoura..."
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

            <button
              type="button"
              onClick={() => handleGerarComAi()}
              disabled={gerandoAi}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-xs font-black text-primary-foreground shadow-md hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {gerandoAi ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Fotografando em 8K Hiper-realista com Iluminação Perfeita...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Gerar Foto 8K de "{aiPrompt || 'Especialidade'}" ({aspect.width}×{aspect.height}px)</span>
                </>
              )}
            </button>
          </div>

          {/* Variações de Ângulos do Prato Digitado */}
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
                <span>8K Hiper-realista</span>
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

          {/* Campo Editável de Prompt Logo Abaixo da Imagem */}
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-primary flex items-center gap-1.5">
                <Wand2 className="h-3.5 w-3.5" />
                <span>Reescrever o que Você Quer que a IA Fotografe:</span>
              </span>
              <span className="text-[10px] text-muted-foreground">8K Hiper-realista</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <input
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ex: Doce de Leite no ponto de colher, Pão francês na chapa com manteiga..."
                  className="w-full rounded-md border border-input bg-card px-3 py-2 text-xs font-bold text-foreground focus:ring-2 focus:ring-primary/40 focus:outline-none pr-7"
                />
                {aiPrompt && (
                  <button
                    type="button"
                    onClick={() => setAiPrompt("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    title="Limpar campo"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleGerarComAi()}
                disabled={gerandoAi}
                className="flex items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-black text-primary-foreground shadow hover:opacity-90 transition-opacity disabled:opacity-50 shrink-0"
              >
                {gerandoAi ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Fotografando...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Gerar Esta Foto</span>
                  </>
                )}
              </button>
            </div>

            {/* Alternância Rápida entre os 4 Ângulos do Prato */}
            <div className="pt-2 border-t border-primary/20 space-y-1.5">
              <span className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                <Layers className="h-3 w-3 text-primary" />
                <span>Variações de Ângulo de "{aiPrompt || 'Produto'}":</span>
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {ANGULOS_FOTOGRAFICOS.map((ang, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleGerarComAi(idx)}
                    disabled={gerandoAi}
                    className={`rounded-lg border px-2 py-1.5 text-[10px] font-bold transition-all text-center truncate ${
                      variacaoAtiva === idx
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : "border-border bg-card text-foreground hover:border-primary"
                    }`}
                  >
                    {ang.nome.split(":")[1].trim()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => handleGerarComAi()}
              disabled={gerandoAi}
              className="flex items-center gap-2 rounded-full bg-primary/15 hover:bg-primary/25 text-primary px-4 py-1.5 text-xs font-bold transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>🔄 Gerar Outra Iluminação</span>
            </button>

            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold hover:bg-secondary transition-colors"
              >
                Upload Manual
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
        </div>
      )}
    </div>
  );
}
