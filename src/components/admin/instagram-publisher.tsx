import { useState, useEffect } from "react";
import { CheckCircle2, Instagram, Globe, Sparkles, Loader2 } from "lucide-react";

export function InstagramPublisherModal({
  isOpen,
  publicarSite,
  publicarInstagram,
  onComplete,
}: {
  isOpen: boolean;
  publicarSite: boolean;
  publicarInstagram: boolean;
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
      // Step 2: Uploading / Graph API Mock
      setEtapa(2);
      setProgresso(65);
    }, 1000);

    const t2 = setTimeout(() => {
      // Step 3: Publishing to Feed & Site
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
    }, 4500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-md">
            <Instagram className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-primary">Publicador Multicanal</h3>
            <p className="text-xs text-muted-foreground">Sincronização com Meta Graph API & Site</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-muted-foreground">
              {etapa === 1 && "Otimizando mídia em alta resolução (1080p)..."}
              {etapa === 2 && "Enviando para o Instagram @panificadocesabor..."}
              {etapa === 3 && "Publicando no catálogo e feed da loja..."}
              {etapa === 4 && "Publicação concluída com sucesso!"}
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
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-background p-3">
            <Globe className="h-4 w-4 text-emerald-600" />
            <div className="text-xs">
              <span className="block font-semibold">Site da Loja</span>
              <span className="text-[10px] text-muted-foreground">
                {publicarSite ? (etapa === 4 ? "✓ Publicado" : "Atualizando...") : "Desmarcado"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-border bg-background p-3">
            <Instagram className="h-4 w-4 text-rose-600" />
            <div className="text-xs">
              <span className="block font-semibold">@panificadocesabor</span>
              <span className="text-[10px] text-muted-foreground">
                {publicarInstagram ? (etapa === 4 ? "✓ Postado" : "Transmitindo...") : "Desmarcado"}
              </span>
            </div>
          </div>
        </div>

        {etapa === 4 ? (
          <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold text-sm py-2">
            <CheckCircle2 className="h-5 w-5" />
            <span>Tudo pronto e publicado!</span>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs py-2">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
            <span>Processando via API segura...</span>
          </div>
        )}
      </div>
    </div>
  );
}
