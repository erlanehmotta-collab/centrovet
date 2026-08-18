import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Sparkles, Type } from "lucide-react";
import type { PostDraft } from "@/lib/content/schema";

export function InstagramPreview({
  draft,
  hashtags = "#panificadoradocesabor #padariaartesanal #docescaseiros #paoquentinho",
  aspecto = "1:1",
}: {
  draft: PostDraft;
  hashtags?: string;
  aspecto?: string;
}) {
  const arroba = "@panificadocesabor";
  const nomeLoja = "Panificadora Doce Sabor";

  const getMediaContainerAspect = () => {
    if (aspecto === "4:5") return "aspect-[4/5]";
    if (aspecto === "9:16") return "aspect-[9/16]";
    return "aspect-square";
  };

  const getTextAnimationClass = () => {
    const anim = draft.animacaoTexto;
    if (anim === "pulso") return "animate-pulse";
    if (anim === "flutuante") return "animate-bounce";
    if (anim === "fogo") return "animate-pulse drop-shadow-[0_0_10px_rgba(244,63,94,0.9)]";
    if (anim === "neon") return "drop-shadow-[0_0_12px_rgba(251,191,36,0.95)]";
    if (anim === "brilho") return "drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]";
    return "";
  };

  const getTextColorClass = () => {
    const cor = draft.corTexto;
    if (cor === "dourado") return "text-amber-300";
    if (cor === "rosa") return "text-rose-300";
    if (cor === "amarelo") return "text-yellow-300";
    if (cor === "caramelo") return "text-orange-200";
    return "text-white";
  };

  const renderTextOverlay = () => {
    if (!draft.textoSobreMidia) return null;

    const estilo = draft.estiloSobreMidia || "base";
    const animClass = getTextAnimationClass();
    const colorClass = getTextColorClass();

    if (estilo === "topo") {
      return (
        <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/85 via-black/40 to-transparent p-3 pt-4 text-center">
          <span className={`inline-block font-[family-name:var(--font-display)] text-xs sm:text-sm font-black tracking-wide drop-shadow-md ${colorClass} ${animClass}`}>
            {draft.textoSobreMidia}
          </span>
        </div>
      );
    }

    if (estilo === "centro") {
      return (
        <div className="absolute inset-0 flex items-center justify-center p-3">
          <div className="rounded-xl border border-white/30 bg-black/60 px-3.5 py-2 text-center backdrop-blur-md shadow-2xl max-w-[90%]">
            <span className={`block font-[family-name:var(--font-display)] text-xs sm:text-sm font-black tracking-wide ${colorClass} ${animClass}`}>
              {draft.textoSobreMidia}
            </span>
          </div>
        </div>
      );
    }

    if (estilo === "badge") {
      return (
        <div className="absolute bottom-2.5 left-2.5 max-w-[85%]">
          <div className={`inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-slate-950/90 px-3 py-1 text-[11px] font-black backdrop-blur-md shadow-lg ${colorClass} ${animClass}`}>
            <Sparkles className="h-3 w-3 text-amber-400 shrink-0" />
            <span className="truncate">{draft.textoSobreMidia}</span>
          </div>
        </div>
      );
    }

    // Default: 'base'
    return (
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-2.5 pt-6 text-left">
        <span className={`block font-[family-name:var(--font-display)] text-xs sm:text-sm font-black tracking-wide drop-shadow-md ${colorClass} ${animClass}`}>
          {draft.textoSobreMidia}
        </span>
      </div>
    );
  };

  const isStory = aspecto === "9:16" || draft.formatoInstagram === "stories";

  if (isStory) {
    return (
      <div className="mx-auto w-full max-w-[280px] h-[500px] rounded-[32px] border-[7px] border-slate-900 bg-slate-950 p-2 shadow-2xl ring-1 ring-slate-800 animate-in fade-in duration-200 relative flex flex-col justify-between overflow-hidden text-white">
        {/* Smartphone Speaker / Notch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 h-3.5 w-24 rounded-full bg-slate-900 z-20" />

        {/* Media Background */}
        {draft.imagem ? (
          draft.imagem.match(/\.(mp4|mov)/i) ? (
            <video
              src={draft.imagem}
              controls
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <img
              src={draft.imagem}
              alt={draft.titulo}
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover brightness-[0.8]"
            />
          )
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-900 p-4 text-center">
            <Sparkles className="h-7 w-7 text-primary mb-1.5 animate-pulse" />
            <p className="text-xs font-bold text-white">Story em Alta Resolução</p>
            <p className="text-[10px] text-white/70">1080×1920 (9:16 Vertical)</p>
          </div>
        )}

        {/* Top Story Header */}
        <div className="relative z-10 pt-3 px-1.5 space-y-1.5">
          <div className="h-1 w-full bg-white/40 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-white rounded-full" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[1px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950 font-black text-[8px] text-amber-300">
                  PDS
                </div>
              </div>
              <div>
                <span className="block font-bold text-[11px] leading-none drop-shadow">{arroba}</span>
                <span className="text-[8px] text-white/80">Há 15 min</span>
              </div>
            </div>
            <MoreHorizontal className="h-3.5 w-3.5 text-white drop-shadow" />
          </div>
        </div>

        {/* Bottom Story Overlays & CTA */}
        <div className="relative z-10 p-2.5 space-y-2">
          {/* Floating Discount Sticker */}
          {draft.desconto > 0 && (
            <div className="inline-flex items-center gap-1 rounded-lg bg-amber-500 text-neutral-950 px-2.5 py-0.5 text-[11px] font-black shadow-lg animate-bounce">
              <span>🔥 {draft.desconto}% OFF</span>
              {draft.cupom && <span>· {draft.cupom}</span>}
            </div>
          )}

          {/* Text Overlay Box if exists */}
          {draft.textoSobreMidia && (
            <div className="rounded-xl bg-black/60 backdrop-blur-md p-2.5 border border-white/20 shadow-xl">
              <span className="block font-bold text-xs text-white leading-snug">
                {draft.textoSobreMidia}
              </span>
            </div>
          )}

          {/* Direct message bar */}
          <div className="flex items-center gap-2 rounded-full border border-white/40 bg-white/20 backdrop-blur-sm px-3 py-1 text-xs text-white/90">
            <span className="flex-1 text-[9px]">Enviar mensagem...</span>
            <Heart className="h-3 w-3" />
            <Send className="h-3 w-3" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[290px] rounded-[32px] border-[7px] border-slate-900 bg-slate-950 p-1.5 shadow-2xl ring-1 ring-slate-800 animate-in fade-in duration-200">
      {/* Smartphone Speaker / Notch */}
      <div className="mx-auto mb-1.5 h-3.5 w-24 rounded-full bg-slate-800" />

      {/* Screen Content */}
      <div className="overflow-hidden rounded-[24px] bg-background text-foreground shadow-inner">
        {/* Instagram Header */}
        <div className="flex items-center justify-between border-b border-border/40 px-3 py-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[1.5px]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-background font-bold text-[10px] text-primary">
                DS
              </div>
            </div>
            <div>
              <span className="block font-bold leading-none text-[11px]">{arroba}</span>
              <span className="text-[9px] text-muted-foreground">{nomeLoja}</span>
            </div>
          </div>
          <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
        </div>

        {/* Media Container with Dynamic Text Overlay */}
        <div className={`relative w-full overflow-hidden bg-black/5 ${getMediaContainerAspect()}`}>
          {draft.imagem ? (
            draft.imagem.match(/\.(mp4|mov)/i) ? (
              <video
                src={draft.imagem}
                controls
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={draft.imagem}
                alt={draft.titulo}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all"
              />
            )
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-muted/40 p-4 text-center">
              <Sparkles className="h-8 w-8 text-primary/40 mb-2" />
              <p className="text-xs font-semibold text-muted-foreground">Mídia em Alta Definição</p>
              <p className="text-[10px] text-muted-foreground/70">1080x1080 (1:1) ou 1080x1350 (4:5)</p>
            </div>
          )}

          {/* Render Text Overlay on Media */}
          {renderTextOverlay()}

          {/* Discount badge if present and no conflicting badge */}
          {draft.desconto > 0 && draft.estiloSobreMidia !== "badge" && (
            <div className="absolute top-2 right-2 rounded-full bg-rose-600 px-2.5 py-1 text-[10px] font-bold text-white shadow-md">
              -{draft.desconto}% OFF
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="px-3 pt-2">
          <div className="flex items-center justify-between text-foreground">
            <div className="flex items-center gap-3">
              <Heart className="h-4 w-4 transition-colors hover:text-rose-500 cursor-pointer" />
              <MessageCircle className="h-4 w-4 cursor-pointer" />
              <Send className="h-4 w-4 cursor-pointer" />
            </div>
            <Bookmark className="h-4 w-4 cursor-pointer" />
          </div>

          <div className="mt-2 text-[10px] font-bold">142 curtidas</div>

          {/* Caption */}
          <div className="mt-1 space-y-1 text-xs">
            <p>
              <span className="font-bold mr-1 text-[11px]">{arroba}</span>
              <span className="font-semibold text-foreground text-[11px]">{draft.titulo || "Título da publicação"}</span>
            </p>
            <p className="text-muted-foreground text-[10px] whitespace-pre-line">
              {draft.legenda || "Legenda do post com descrição do produto delicioso e quentinho."}
            </p>
            {draft.cupom ? (
              <p className="text-[10px] font-bold text-rose-600">
                🏷️ Use o cupom: <span className="bg-rose-50 dark:bg-rose-950 px-1 py-0.5 rounded text-rose-700 dark:text-rose-300">{draft.cupom}</span>
              </p>
            ) : null}
            <p className="text-[9px] text-blue-600 dark:text-blue-400 leading-normal pt-1">{hashtags}</p>
          </div>

          {/* Comments and Timestamp */}
          <p className="mt-2 pb-3 text-[9px] text-muted-foreground uppercase tracking-wider">
            Há 5 minutos · Ver todos os 18 comentários
          </p>
        </div>
      </div>
    </div>
  );
}
