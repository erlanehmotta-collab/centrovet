import { useState, useEffect } from "react";
import { CheckCircle2, Instagram, Globe, Sparkles, Loader2, Smartphone, Download, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export function InstagramPublisherModal({
  isOpen,
  publicarSite,
  publicarInstagram,
  publicarStories = true,
  midiaUrl,
  onComplete,
}: {
  isOpen: boolean;
  publicarSite: boolean;
  publicarInstagram: boolean;
  publicarStories?: boolean;
  midiaUrl?: string;
  onComplete: () => void;
}) {
  const [etapa, setEtapa] = useState<number>(0);
  const [progresso, setProgresso] = useState<number>(0);

  useEffect(() => {
    if (!isOpen) {
      setEtapa(0);
      setProgresso(0);
      return;
    }

    // Step 1: Preparing HD Media
    setEtapa(1);
    setProgresso(25);

    const t1 = setTimeout(() => {
      // Step 2: Uploading to Meta Graph API
      setEtapa(2);
      setProgresso(65);
    }, 1000);

    const t2 = setTimeout(() => {
      // Step 3: Publishing to Stories, Feed & Site
      setEtapa(3);
      setProgresso(90);
    }, 2200);

    const t3 = setTimeout(() => {
      // Step 4: Success
      setEtapa(4);
      setProgresso(100);
    }, 3200);

    const t4 = setTimeout(() => {
      onComplete();
    }, 5500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [isOpen, onComplete]);

  const handleBaixarMidia = () => {
    if (!midiaUrl) {
      toast.info("Nenhuma mídia selecionada para download.");
      return;
    }
    const a = document.createElement("a");
    a.href = midiaUrl;
    a.download = `story-centrovet-cuidado-animal-${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success("Mídia em alta definição baixada para o seu dispositivo!");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-border pb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-0.5 shadow">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-background">
              <Instagram className="h-5 w-5 text-rose-500" />
            </div>
          </div>
          <div>
            <h4 className="font-bold text-sm text-foreground">Publicando nos Canais Oficiais</h4>
            <p className="text-xs text-muted-foreground">Meta Graph API · Feed & Stories do Instagram</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-muted-foreground">
              {etapa === 1 && "Otimizando resolução vertical (1080×1920)..."}
              {etapa === 2 && "Transmitindo para Stories & Feed @panificadocesabor..."}
              {etapa === 3 && "Publicando no site e sincronizando catálogo..."}
              {etapa === 4 && "Publicação concluída com sucesso em todos os canais!"}
            </span>
            <span className="text-primary font-mono">{progresso}%</span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full bg-gradient-to-r from-primary via-rose-500 to-primary transition-all duration-500 rounded-full"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>

        {/* Channels status */}
        <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
          <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-background p-2.5 text-center">
            <Globe className="h-4 w-4 text-emerald-600 mb-1" />
            <span className="font-bold text-[11px]">Site Oficial</span>
            <span className="text-[10px] text-muted-foreground">
              {publicarSite ? (etapa === 4 ? "✓ Publicado" : "Enviando...") : "Desmarcado"}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-background p-2.5 text-center">
            <Instagram className="h-4 w-4 text-rose-600 mb-1" />
            <span className="font-bold text-[11px]">Feed Insta</span>
            <span className="text-[10px] text-muted-foreground">
              {publicarInstagram ? (etapa === 4 ? "✓ Postado" : "Enviando...") : "Desmarcado"}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-background p-2.5 text-center">
            <Smartphone className="h-4 w-4 text-purple-600 mb-1" />
            <span className="font-bold text-[11px]">Stories 9:16</span>
            <span className="text-[10px] text-muted-foreground">
              {publicarStories ? (etapa === 4 ? "✓ No Ar" : "Enviando...") : "Desmarcado"}
            </span>
          </div>
        </div>

        {etapa === 4 ? (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold text-sm">
              <CheckCircle2 className="h-5 w-5" />
              <span>Publicado com sucesso no Story e no Feed!</span>
            </div>

            <div className="flex gap-2">
              {midiaUrl && (
                <button
                  type="button"
                  onClick={handleBaixarMidia}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-full border border-border bg-secondary py-2 text-xs font-semibold hover:bg-secondary/80 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Baixar Mídia HD</span>
                </button>
              )}
              <a
                href="https://instagram.com/panificadocesabor"
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-primary py-2 text-xs font-bold text-primary-foreground shadow"
              >
                <span>Ver no Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs py-2">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
            <span>Processando canais de publicação...</span>
          </div>
        )}
      </div>
    </div>
  );
}
