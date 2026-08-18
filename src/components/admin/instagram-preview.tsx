import { useState, useEffect } from "react";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  Sparkles,
  Type,
  Award,
  Flame,
  Wheat,
  Crown,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";
import type { PostDraft } from "@/lib/content/schema";

export function InstagramPreview({
  draft,
  hashtags = "#centrovet #cuidadoanimal #clinicaveterinaria #saudepet #janauba",
  aspecto = "1:1",
  slideAtivo = 0,
  onSlideChange,
}: {
  draft: PostDraft;
  hashtags?: string;
  aspecto?: string;
  slideAtivo?: number;
  onSlideChange?: (index: number) => void;
}) {
  const arroba = "@centrovetcuidadoanimal";
  const nomeLoja = "CentroVet Cuidado Animal";

  const isCarrossel = draft.formatoInstagram === "carrossel";
  const isStories = draft.formatoInstagram === "stories" || draft.formatoInstagram === "reels" || aspecto === "9:16";
  const [slideAtual, setSlideAtual] = useState(slideAtivo ?? 0);

  // Sincroniza sempre que a foto for clicada no editor
  useEffect(() => {
    if (slideAtivo !== undefined) {
      setSlideAtual(slideAtivo);
    }
  }, [slideAtivo]);

  // Lista de imagens para navegação em carrossel
  const listaImagens: string[] = isCarrossel
    ? draft.imagensCarrossel && draft.imagensCarrossel.length > 0
      ? draft.imagensCarrossel
      : [
          draft.imagem || "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1000&q=80",
          "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1000&q=80",
          "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=80",
          "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1000&q=80",
        ]
    : [draft.imagem || "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1000&q=80"];

  const totalSlides = listaImagens.length;
  const imagemAtiva = listaImagens[slideAtual % totalSlides] || draft.imagem || listaImagens[0];

  const proximoSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const next = (slideAtual + 1) % totalSlides;
    setSlideAtual(next);
    onSlideChange?.(next);
  };

  const slideAnterior = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const prev = (slideAtual - 1 + totalSlides) % totalSlides;
    setSlideAtual(prev);
    onSlideChange?.(prev);
  };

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
    if (cor === "pistache") return "text-emerald-300";
    if (cor === "vermelho") return "text-rose-400";
    if (cor === "ciano") return "text-cyan-300";
    return "text-white";
  };

  const renderTextOverlay = () => {
    if (!draft.textoSobreMidia) return null;
    const estilo = draft.estiloSobreMidia || "badge-dourado";
    const animClass = getTextAnimationClass();
    const colorClass = getTextColorClass();

    // 1. NEON GLOW MODERNO (LETREIRO BRILHANTE)
    if (estilo === "neon") {
      return (
        <div className="absolute inset-0 flex items-center justify-center p-3 pointer-events-none z-10">
          <div className={`rounded-2xl border-2 border-amber-300/90 bg-neutral-950/90 px-4 py-2 text-center backdrop-blur-md shadow-[0_0_20px_rgba(251,191,36,0.6)] max-w-[90%] ${colorClass} ${animClass}`}>
            <span className="block font-mono text-xs sm:text-sm font-black tracking-widest uppercase drop-shadow-[0_0_10px_rgba(251,191,36,1)]">
              ⚡ {draft.textoSobreMidia} ⚡
            </span>
          </div>
        </div>
      );
    }

    // 2. EDITORIAL MINIMALISTA DE LUXO (REVISTA GOURMET)
    if (estilo === "editorial") {
      return (
        <div className="absolute inset-x-0 bottom-4 flex items-center justify-center px-2 pointer-events-none z-10">
          <div className={`rounded-full border border-white/50 bg-black/75 px-4 py-1.5 text-center backdrop-blur-md shadow-2xl max-w-[92%] ${colorClass} ${animClass}`}>
            <span className="block font-serif text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-white/95 truncate">
              {draft.textoSobreMidia}
            </span>
          </div>
        </div>
      );
    }

    // 3. BOLD STREETWEAR / ALTO IMPACTO VISUAL
    if (estilo === "impacto") {
      return (
        <div className="absolute inset-0 flex items-center justify-center p-3 pointer-events-none z-10">
          <div className={`rotate-[-1.5deg] rounded-xl border-2 border-black bg-amber-400 px-4 py-2 text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-[90%] ${animClass}`}>
            <span className="block font-black text-xs sm:text-sm uppercase tracking-tight text-neutral-950">
              🔥 {draft.textoSobreMidia}
            </span>
          </div>
        </div>
      );
    }

    // 4. CALIGRAFIA ARTESANAL / CURSIVE DOCE
    if (estilo === "caligrafia") {
      return (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center px-2 pointer-events-none z-10">
          <div className={`rounded-2xl border border-rose-300/60 bg-neutral-950/85 px-4 py-1.5 text-center backdrop-blur-md shadow-2xl max-w-[92%] ${colorClass} ${animClass}`}>
            <span className="block italic text-xs sm:text-sm font-bold tracking-wide">
              ✨ {draft.textoSobreMidia} ✨
            </span>
          </div>
        </div>
      );
    }

    // 5. VIDRO FOSCO / GLASSMORPHISM MODERNO
    if (estilo === "glassmorphism") {
      return (
        <div className="absolute inset-0 flex items-center justify-center p-3 pointer-events-none z-10">
          <div className={`rounded-2xl border border-white/40 bg-white/20 dark:bg-black/40 px-4 py-2.5 text-center backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] max-w-[90%] ${colorClass} ${animClass}`}>
            <span className="block font-bold text-xs sm:text-sm text-white drop-shadow-md">
              {draft.textoSobreMidia}
            </span>
            <span className="block text-[8px] uppercase tracking-widest text-white/80 font-semibold mt-0.5">
              CentroVet Cuidado Animal
            </span>
          </div>
        </div>
      );
    }

    // 6. TIPOGRAFIA 3D COM SOMBRA DE PROFUNDIDADE
    if (estilo === "3d-moderno") {
      return (
        <div className="absolute inset-0 flex items-center justify-center p-3 pointer-events-none z-10">
          <div className={`rounded-xl border border-white/30 bg-black/70 px-4 py-2 text-center backdrop-blur-md shadow-2xl max-w-[90%] ${animClass}`}>
            <span className="block font-black text-xs sm:text-sm uppercase tracking-wide text-amber-300 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] drop-shadow-[3px_3px_0px_rgba(244,63,94,0.9)]">
              {draft.textoSobreMidia}
            </span>
          </div>
        </div>
      );
    }

    // 7. FAIXA DEGRADÊ MODERNO
    if (estilo === "faixa-degrade") {
      return (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center px-2 pointer-events-none z-10">
          <div className={`rounded-full border border-white/40 bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 px-4 py-1 text-xs font-black text-white shadow-xl max-w-[92%] ${animClass}`}>
            <span className="text-center truncate">{draft.textoSobreMidia}</span>
          </div>
        </div>
      );
    }

    // 8. SELO DOURADO NOBRE (CENTRALIZADO)
    if (estilo === "badge-dourado" || estilo === "badge") {
      return (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center px-2 pointer-events-none z-10">
          <div className={`inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-amber-400/90 bg-neutral-950/90 px-3.5 py-1 text-xs font-black backdrop-blur-md shadow-2xl max-w-[92%] ${colorClass} ${animClass}`}>
            <Sparkles className="h-3 w-3 text-amber-400 shrink-0" />
            <span className="text-center truncate">{draft.textoSobreMidia}</span>
            <Sparkles className="h-3 w-3 text-amber-400 shrink-0" />
          </div>
        </div>
      );
    }

    // 9. SELO COM BORDA ROSADA / ROSE GOLD (CONFEITARIA FINA)
    if (estilo === "badge-rosa") {
      return (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center px-2 pointer-events-none z-10">
          <div className={`inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-rose-400 bg-neutral-950/90 px-3.5 py-1 text-xs font-black text-rose-100 backdrop-blur-md shadow-2xl ring-1 ring-rose-400/50 max-w-[92%] ${animClass}`}>
            <Heart className="h-3 w-3 text-rose-400 fill-rose-400 shrink-0" />
            <span className="text-center truncate">{draft.textoSobreMidia}</span>
            <Sparkles className="h-3 w-3 text-rose-400 shrink-0" />
          </div>
        </div>
      );
    }

    // 10. SELO ARTESANAL RÚSTICO / FORNADA
    if (estilo === "badge-artesanal") {
      return (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center px-2 pointer-events-none z-10">
          <div className={`inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-amber-500/80 bg-stone-950/90 px-3.5 py-1 text-xs font-black backdrop-blur-md shadow-2xl max-w-[92%] ${colorClass} ${animClass}`}>
            <Wheat className="h-3.5 w-3.5 text-amber-400 shrink-0" />
            <span className="text-center tracking-wide uppercase text-[11px] truncate">{draft.textoSobreMidia}</span>
          </div>
        </div>
      );
    }

    // 11. SELO PREMIUM / COROA
    if (estilo === "badge-premium") {
      return (
        <div className="absolute inset-0 flex items-center justify-center p-3 pointer-events-none z-10">
          <div className={`inline-flex flex-col items-center justify-center gap-1 rounded-2xl border-2 border-amber-300 bg-neutral-950/90 px-4 py-2 text-center backdrop-blur-md shadow-2xl max-w-[88%] ${colorClass} ${animClass}`}>
            <Crown className="h-4 w-4 text-amber-300 shrink-0" />
            <span className="block font-[family-name:var(--font-display)] text-xs sm:text-sm font-black tracking-wide text-center">{draft.textoSobreMidia}</span>
            <span className="text-[8px] uppercase tracking-widest text-amber-300/80 font-bold">CentroVet Cuidado Animal</span>
          </div>
        </div>
      );
    }

    // 12. SELO DE OFERTA / CUPOM VIBRANTE
    if (estilo === "badge-promocao") {
      return (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center px-2 pointer-events-none z-10">
          <div className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-600 via-amber-600 to-rose-600 px-4 py-1 text-xs font-black text-white shadow-2xl border border-white/40 max-w-[92%] ${animClass}`}>
            <Flame className="h-3.5 w-3.5 text-yellow-300 shrink-0 animate-pulse" />
            <span className="text-center truncate">{draft.textoSobreMidia}</span>
          </div>
        </div>
      );
    }

    // 13. FAIXA CENTRALIZADA TRANSLÚCIDA
    if (estilo === "centro") {
      return (
        <div className="absolute inset-0 flex items-center justify-center p-3 pointer-events-none z-10">
          <div className="rounded-xl border border-white/30 bg-black/65 px-4 py-2 text-center backdrop-blur-md shadow-2xl max-w-[90%]">
            <span className={`block font-[family-name:var(--font-display)] text-xs sm:text-sm font-black tracking-wide text-center ${colorClass} ${animClass}`}>
              {draft.textoSobreMidia}
            </span>
          </div>
        </div>
      );
    }

    // 14. FAIXA SUPERIOR CENTRALIZADA
    if (estilo === "topo") {
      return (
        <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/85 via-black/40 to-transparent p-3 pt-4 text-center z-10">
          <span className={`inline-block font-[family-name:var(--font-display)] text-xs sm:text-sm font-black tracking-wide drop-shadow-md text-center ${colorClass} ${animClass}`}>
            {draft.textoSobreMidia}
          </span>
        </div>
      );
    }

    // 15. FAIXA INFERIOR CENTRALIZADA (BASE)
    return (
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-2.5 pt-6 text-center z-10">
        <span className={`block font-[family-name:var(--font-display)] text-xs sm:text-sm font-black tracking-wide drop-shadow-md text-center ${colorClass} ${animClass}`}>
          {draft.textoSobreMidia}
        </span>
      </div>
    );
  };

  // Modo Stories / Reels
  if (isStories) {
    return (
      <div className="relative mx-auto w-full max-w-[280px] aspect-[9/16] overflow-hidden rounded-[28px] border-[6px] border-slate-900 bg-black text-white shadow-2xl ring-1 ring-slate-800 flex flex-col justify-between p-3 select-none">
        {/* Background Media */}
        <div className="absolute inset-0 z-0">
          {draft.imagem?.match(/\.(mp4|mov)/i) ? (
            <video src={draft.imagem} autoPlay loop muted playsInline className="h-full w-full object-cover" />
          ) : (
            <img
              src={imagemAtiva}
              alt="Story Preview"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover contrast-[1.07] saturate-[1.12] brightness-[1.04]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
        </div>

        {/* Top Story Header */}
        <div className="relative z-10 space-y-2">
          {/* Story progress bars */}
          <div className="flex gap-1">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <div
                key={idx}
                className={`h-1 flex-1 rounded-full ${
                  idx === slideAtual ? "bg-white" : idx < slideAtual ? "bg-white/90" : "bg-white/30"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[1.5px]">
                <div className="h-full w-full rounded-full bg-black flex items-center justify-center text-[10px] font-bold text-amber-400">
                  DS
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
          {draft.desconto > 0 && (
            <div className="inline-flex items-center gap-1 rounded-lg bg-amber-500 text-neutral-950 px-2.5 py-0.5 text-[11px] font-black shadow-lg animate-bounce">
              <span>🔥 {draft.desconto}% OFF</span>
              {draft.cupom && <span>· {draft.cupom}</span>}
            </div>
          )}

          {draft.textoSobreMidia && (
            <div className="rounded-xl bg-black/60 backdrop-blur-md p-2.5 border border-white/20 shadow-xl">
              <span className="block font-bold text-xs text-white leading-snug">
                {draft.textoSobreMidia}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 rounded-full border border-white/40 bg-white/20 backdrop-blur-sm px-3 py-1 text-xs text-white/90">
            <span className="flex-1 text-[9px]">Enviar mensagem...</span>
            <Heart className="h-3 w-3" />
            <Send className="h-3 w-3" />
          </div>
        </div>
      </div>
    );
  }

  // Modo Feed / Carrossel (Smartphone Mockup Interativo)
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

        {/* Media Container with Dynamic Carousel Navigation */}
        <div className={`group relative w-full overflow-hidden bg-black/5 ${getMediaContainerAspect()}`}>
          {imagemAtiva ? (
            imagemAtiva.match(/\.(mp4|mov)/i) ? (
              <video
                key={imagemAtiva}
                src={imagemAtiva}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={imagemAtiva}
                alt={draft.titulo}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all contrast-[1.07] saturate-[1.12] brightness-[1.04] drop-shadow-sm"
              />
            )
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-muted/40 p-4 text-center">
              <Sparkles className="h-8 w-8 text-primary/40 mb-2" />
              <p className="text-xs font-semibold text-muted-foreground">Mídia em Alta Definição</p>
              <p className="text-[10px] text-muted-foreground/70">1080x1080 (1:1) ou 1080x1350 (4:5)</p>
            </div>
          )}

          {/* CONTROLES DO CARROSSEL: SETAS ESQUERDA / DIREITA */}
          {isCarrossel && totalSlides > 1 && (
            <>
              {/* Botão Anterior */}
              <button
                type="button"
                onClick={slideAnterior}
                className="absolute left-1.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md shadow-lg transition-transform hover:scale-110 active:scale-95 z-20"
                title="Foto anterior do carrossel"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {/* Botão Próximo */}
              <button
                type="button"
                onClick={proximoSlide}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md shadow-lg transition-transform hover:scale-110 active:scale-95 z-20"
                title="Próxima foto do carrossel"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Indicador de Slide do Instagram (ex: 1/4) */}
              <div className="absolute top-2 right-2 rounded-full bg-black/75 px-2 py-0.5 text-[9px] font-black text-white backdrop-blur-md shadow-md z-20 flex items-center gap-1">
                <Layers className="h-2.5 w-2.5 text-primary" />
                <span>{slideAtual + 1}/{totalSlides}</span>
              </div>
            </>
          )}

          {/* Render Text Overlay on Media */}
          {renderTextOverlay()}

          {/* Discount badge if present and no conflicting badge */}
          {draft.desconto > 0 && draft.estiloSobreMidia !== "badge" && (
            <div className="absolute top-2 left-2 rounded-full bg-rose-600 px-2.5 py-1 text-[10px] font-bold text-white shadow-md z-10">
              -{draft.desconto}% OFF
            </div>
          )}
        </div>

        {/* Action Buttons & Carousel Indicator Dots */}
        <div className="px-3 pt-2">
          <div className="flex items-center justify-between text-foreground">
            <div className="flex items-center gap-3">
              <Heart className="h-4 w-4 transition-colors hover:text-rose-500 cursor-pointer" />
              <MessageCircle className="h-4 w-4 cursor-pointer" />
              <Send className="h-4 w-4 cursor-pointer" />
            </div>

            {/* BOLINHAS DO CARROSSEL INSTAGRAM (PAGINADOR CENTRAL) */}
            {isCarrossel && totalSlides > 1 && (
              <div className="flex items-center gap-1">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSlideAtual(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === slideAtual
                        ? "w-3 bg-blue-500"
                        : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground"
                    }`}
                  />
                ))}
              </div>
            )}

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
        </div>
      </div>
    </div>
  );
}
