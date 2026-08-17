import { formatBRL, precoFinal, type Post } from "@/lib/content/schema";

/** Card de post: renderiza SOMENTE texto puro dos metadados (sem HTML do usuário). */
export function PostCard({ post }: { post: Post }) {
  const final = precoFinal(post);
  return (
    <article className="overflow-hidden rounded-[var(--radius)] border border-border bg-card shadow-[var(--shadow-warm)]">
      <img
        src={post.imagem}
        alt={post.titulo}
        loading="lazy"
        width={1024}
        height={1024}
        className="aspect-square w-full object-cover"
      />
      <div className="space-y-3 p-5">
        <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
          {post.categoria}
        </span>
        <h3 className="text-xl font-bold text-primary">{post.titulo}</h3>
        <p className="text-sm text-muted-foreground">{post.legenda}</p>
        <div className="flex items-end gap-3">
          {post.desconto > 0 ? (
            <span className="text-sm text-muted-foreground line-through">
              {formatBRL(post.preco)}
            </span>
          ) : null}
          <span className="text-2xl font-bold">{formatBRL(final)}</span>
          {post.desconto > 0 ? (
            <span className="mb-1 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground">
              -{post.desconto}%
            </span>
          ) : null}
        </div>
        {post.cupom ? (
          <p className="text-xs font-semibold tracking-wide text-primary">
            Cupom: <span className="rounded bg-secondary px-2 py-1">{post.cupom}</span>
          </p>
        ) : null}
      </div>
    </article>
  );
}