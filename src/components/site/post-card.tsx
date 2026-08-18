import { formatBRL, precoFinal, type Post } from "@/lib/content/schema";
import { SITE } from "@/lib/site-config";
import { MessageCircle, Tag, Check, Copy } from "lucide-react";
import { useState } from "react";

/** Card de post: renderiza SOMENTE texto seguro com botão de WhatsApp e cupom */
export function PostCard({ post }: { post: Post }) {
  const final = precoFinal(post);
  const [copied, setCopied] = useState(false);

  const handleCopyCoupon = () => {
    if (!post.cupom) return;
    navigator.clipboard.writeText(post.cupom);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappMsg = `Olá! Vi no site o post "${post.titulo}"${post.cupom ? ` com o cupom ${post.cupom}` : ""} e gostaria de agendar/aproveitar a promoção!`;

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-warm)] transition-all group">
      <div>
        <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
          <img
            src={post.imagem}
            alt={post.titulo}
            loading="lazy"
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className="inline-block rounded-full bg-background/90 backdrop-blur px-3 py-1 text-xs font-bold text-primary shadow-xs border border-border">
              {post.categoria}
            </span>
          </div>
          {post.desconto > 0 && (
            <div className="absolute top-3 right-3">
              <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-extrabold text-accent-foreground shadow-xs">
                -{post.desconto}% OFF
              </span>
            </div>
          )}
        </div>

        <div className="space-y-3 p-5">
          <h3 className="text-lg font-bold text-primary leading-snug group-hover:text-primary/90">
            {post.titulo}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {post.legenda}
          </p>

          <div className="flex items-baseline gap-2 pt-1">
            {post.desconto > 0 && (
              <span className="text-xs text-muted-foreground line-through">
                {formatBRL(post.preco)}
              </span>
            )}
            <span className="text-2xl font-extrabold text-foreground">{formatBRL(final)}</span>
          </div>

          {post.cupom && (
            <div className="flex items-center justify-between rounded-xl bg-secondary/70 px-3 py-2 border border-border/80">
              <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                <Tag className="h-3.5 w-3.5" />
                <span>Cupom: <code className="font-mono">{post.cupom}</code></span>
              </div>
              <button
                type="button"
                onClick={handleCopyCoupon}
                className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                title="Copiar cupom"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-600">Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="p-5 pt-0">
        <a
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs sm:text-sm font-bold text-primary-foreground shadow-xs hover:bg-primary/90 transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Aproveitar no WhatsApp</span>
        </a>
      </div>
    </article>
  );
}