import { useCallback, useRef, useState } from "react";
import { Upload, X, Image as ImageIcon, Video, Check, AlertCircle } from "lucide-react";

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
};

const ASPECTS: Record<string, { width: number; height: number; label: string }> = {
  "1:1": { width: 1080, height: 1080, label: "Feed Quadrado 1080×1080" },
  "4:5": { width: 1080, height: 1350, label: "Feed Vertical 1080×1350" },
  "9:16": { width: 1080, height: 1920, label: "Reels / Stories 1080×1920" },
};

function getExtension(filename: string): string {
  const clean = filename.split("?")[0];
  return clean.split(".").pop()?.toLowerCase() ?? "";
}

function isVideoExt(ext: string): boolean {
  return VIDEO_EXTENSIONS.has(ext);
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function MediaUpload({
  value,
  aspecto,
  onMediaChange,
}: {
  value: string;
  aspecto: string;
  onMediaChange: (url: string, tipo: "imagem" | "video") => void;
}) {
  const [media, setMedia] = useState<MediaInfo | null>(() => {
    if (!value) return null;
    const ext = getExtension(value);
    return {
      url: value,
      tipo: isVideoExt(ext) ? "video" : "imagem",
      nome: value.split("/").pop()?.split("?")[0] ?? "media",
      tamanho: 0,
    };
  });
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [modo, setModo] = useState<"upload" | "url">("upload");
  const fileRef = useRef<HTMLInputElement>(null);
  const aspect = ASPECTS[aspecto] ?? ASPECTS["1:1"];

  const processFile = useCallback(
    (file: File) => {
      const ext = getExtension(file.name);
      const tipo: "imagem" | "video" = isVideoExt(ext) ? "video" : "imagem";

      // Zero compression — use original file as-is via Object URL
      const url = URL.createObjectURL(file);

      const info: MediaInfo = {
        url,
        tipo,
        nome: file.name,
        tamanho: file.size,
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
    if (!trimmed) return;
    const ext = getExtension(trimmed);
    const tipo: "imagem" | "video" = isVideoExt(ext) ? "video" : "imagem";
    setMedia({
      url: trimmed,
      tipo,
      nome: trimmed.split("/").pop()?.split("?")[0] ?? "media",
      tamanho: 0,
    });
    onMediaChange(trimmed, tipo);
    setUrlInput("");
  }, [urlInput, onMediaChange]);

  const clearMedia = useCallback(() => {
    if (media?.url.startsWith("blob:")) {
      URL.revokeObjectURL(media.url);
    }
    setMedia(null);
    onMediaChange("", "imagem");
    if (fileRef.current) fileRef.current.value = "";
  }, [media, onMediaChange]);

  const resOk =
    media?.largura && media?.altura
      ? media.largura >= aspect.width && media.altura >= aspect.height
      : null;

  const aspectPadding = `${(aspect.height / aspect.width) * 100}%`;

  return (
    <div className="space-y-3">
      {/* Mode toggle */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setModo("upload")}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            modo === "upload"
              ? "bg-primary text-primary-foreground"
              : "border border-border hover:bg-card"
          }`}
        >
          Upload de arquivo
        </button>
        <button
          type="button"
          onClick={() => setModo("url")}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            modo === "url"
              ? "bg-primary text-primary-foreground"
              : "border border-border hover:bg-card"
          }`}
        >
          Colar URL
        </button>
      </div>

      {/* Upload or URL input */}
      {!media && (
        <>
          {modo === "upload" ? (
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
                <p className="text-sm font-semibold">
                  Arraste a mídia aqui ou clique para selecionar
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  PNG · JPEG · WebP · AVIF · MP4 · MOV — Qualidade original, sem compressão
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground/70">
                  Resolução recomendada: {aspect.width}×{aspect.height}px ({aspect.label})
                </p>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept={ACCEPTED_ALL}
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://exemplo.com/foto.jpg"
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
        </>
      )}

      {/* Preview */}
      {media && (
        <div className="space-y-2 animate-in fade-in duration-300">
          {/* File info bar */}
          <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-card px-3 py-2">
            <div className="flex min-w-0 items-center gap-2 text-sm">
              {media.tipo === "video" ? (
                <Video className="h-4 w-4 shrink-0 text-muted-foreground" />
              ) : (
                <ImageIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
              )}
              <span className="truncate font-medium">{media.nome}</span>
              {media.tamanho > 0 && (
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatSize(media.tamanho)}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={clearMedia}
              className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              aria-label="Remover mídia"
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
                />
              ) : (
                <img
                  src={media.url}
                  alt="Preview da mídia"
                  className="h-full w-full object-contain"
                />
              )}
            </div>
          </div>

          {/* Resolution info */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {media.largura && media.altura ? (
              <span className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1">
                {resOk ? (
                  <Check className="h-3.5 w-3.5 text-green-600" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
                )}
                <span
                  className={
                    resOk ? "font-semibold text-green-700" : "font-semibold text-amber-600"
                  }
                >
                  {media.largura}×{media.altura}px
                </span>
              </span>
            ) : null}
            <span className="text-muted-foreground">
              Recomendado: {aspect.width}×{aspect.height}px
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
