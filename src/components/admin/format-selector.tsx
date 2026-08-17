import { Image, Layers, Video } from "lucide-react";

export type InstagramFormat = "foto" | "carrossel" | "reels";

type FormatOption = {
  id: InstagramFormat;
  label: string;
  descricao: string;
  resolucao: string;
  icon: typeof Image;
};

const FORMATOS: FormatOption[] = [
  {
    id: "foto",
    label: "Foto Única",
    descricao: "Post estático para o feed",
    resolucao: "1080×1080 ou 1080×1350",
    icon: Image,
  },
  {
    id: "carrossel",
    label: "Carrossel",
    descricao: "Até 10 slides deslizáveis",
    resolucao: "1080×1080 ou 1080×1350",
    icon: Layers,
  },
  {
    id: "reels",
    label: "Vídeo / Reels",
    descricao: "Vídeo vertical para Reels e Stories",
    resolucao: "1080×1920",
    icon: Video,
  },
];

export const ASPECT_RATIOS: Record<string, { width: number; height: number; label: string }> = {
  "1:1": { width: 1080, height: 1080, label: "Quadrado" },
  "4:5": { width: 1080, height: 1350, label: "Vertical" },
  "9:16": { width: 1080, height: 1920, label: "Reels" },
};

export function getAspectOptions(format: InstagramFormat): string[] {
  return format === "reels" ? ["9:16"] : ["1:1", "4:5"];
}

export function getDefaultAspect(format: InstagramFormat): string {
  return format === "reels" ? "9:16" : "1:1";
}

export function FormatSelector({
  value,
  onChange,
}: {
  value: InstagramFormat;
  onChange: (f: InstagramFormat) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {FORMATOS.map((f) => {
        const Icon = f.icon;
        const selected = value === f.id;
        return (
          <button
            key={f.id}
            type="button"
            onClick={() => onChange(f.id)}
            className={`relative flex flex-col items-center gap-2 rounded-[var(--radius)] border-2 p-4 text-center transition-all duration-200 ${
              selected
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border hover:border-primary/30 hover:bg-card"
            }`}
          >
            <Icon
              className={`h-6 w-6 ${selected ? "text-primary" : "text-muted-foreground"}`}
            />
            <span className={`text-sm font-bold ${selected ? "text-primary" : ""}`}>
              {f.label}
            </span>
            <span className="text-[11px] leading-tight text-muted-foreground">
              {f.descricao}
            </span>
            <span className="mt-auto text-[10px] font-mono text-muted-foreground/70">
              {f.resolucao}
            </span>
            {selected && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                ✓
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function AspectSelector({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (a: string) => void;
}) {
  return (
    <div className="flex gap-2">
      {options.map((opt) => {
        const r = ASPECT_RATIOS[opt];
        const selected = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              selected
                ? "bg-primary text-primary-foreground"
                : "border border-border text-foreground hover:bg-card"
            }`}
          >
            {r?.label ?? opt} ({opt})
          </button>
        );
      })}
    </div>
  );
}
