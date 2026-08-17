import { Link } from "@tanstack/react-router";

import { NAV, SITE } from "@/lib/site-config";

/**
 * CHROME ESTRUTURAL — IMUTAVEL.
 * Cabecalho, rodape e containers nao recebem props de conteudo editavel e nao
 * leem o store de posts. Nenhum fluxo do painel consegue altera-los.
 */

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link to="/" className="leading-tight">
          <span className="block font-[family-name:var(--font-display)] text-xl font-bold text-primary">
            {SITE.nome}
          </span>
          <span className="text-xs tracking-wide text-muted-foreground uppercase">
            {SITE.tagline}
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {NAV.map((item) => (
            <a key={item.hash} href={item.hash} className="transition-colors hover:text-primary">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={`https://wa.me/${SITE.whatsapp}`}
          className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-warm)] transition-transform hover:scale-[1.03]"
        >
          Pedir no WhatsApp
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contato" className="mt-24 border-t border-border bg-secondary/50">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-primary">{SITE.nome}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{SITE.descricao}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Onde estamos</p>
          <p className="mt-2 text-muted-foreground">{SITE.endereco}</p>
          <p className="text-muted-foreground">{SITE.horarios}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Fale com a gente</p>
          <p className="mt-2 text-muted-foreground">{SITE.telefone}</p>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-1 block text-primary font-semibold hover:underline"
          >
            Instagram: {SITE.instagram}
          </a>
          <Link to="/admin" className="mt-4 inline-block text-xs text-muted-foreground underline">
            Área do administrador
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function Section({
  id,
  titulo,
  descricao,
  children,
}: {
  id: string;
  titulo: string;
  descricao?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-bold text-primary sm:text-4xl">{titulo}</h2>
      {descricao ? <p className="mt-2 max-w-2xl text-muted-foreground">{descricao}</p> : null}
      <div className="mt-10">{children}</div>
    </section>
  );
}