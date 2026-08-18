import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ArrowLeft, Globe, Shield, Utensils, Sparkles, MapPin } from "lucide-react";
import { NAV, SITE } from "@/lib/site-config";

/**
 * CHROME ESTRUTURAL — NAVEGAÇÃO MULTIPÁGINAS
 * Permite alternar suavemente entre a Loja Virtual dos Clientes e o Painel Administrativo.
 */

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const routerState = useRouterState();
  const isAdmin = routerState?.location?.pathname?.startsWith("/admin");

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur shadow-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <Link to="/" className="leading-tight group flex items-center gap-2">
          <div>
            <span className="block font-[family-name:var(--font-display)] text-xl font-bold text-primary group-hover:opacity-90 transition-opacity">
              {SITE.nome}
            </span>
            <span className="text-[11px] tracking-wide text-muted-foreground uppercase">
              {SITE.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {NAV.map((item) => (
            <a
              key={item.hash}
              href={`/${item.hash}`}
              className="text-foreground/90 transition-colors hover:text-primary font-medium"
            >
              {item.label}
            </a>
          ))}

          {isAdmin ? (
            <Link
              to="/"
              className="flex items-center gap-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary px-3.5 py-1.5 text-xs font-bold transition-all border border-primary/30 shadow-xs"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Ver Loja Virtual</span>
            </Link>
          ) : (
            <Link
              to="/admin"
              className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Painel Admin</span>
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex rounded-full bg-primary px-4 py-2 text-xs sm:text-sm font-bold text-primary-foreground shadow-[var(--shadow-warm)] transition-transform hover:scale-[1.03]"
          >
            Pedir no WhatsApp
          </a>

          {/* Mobile hamburger menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            aria-label="Abrir menu de navegação"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu with All Pages */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 space-y-3 animate-in slide-in-from-top-2">
          <div className="space-y-1">
            <span className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-3">
              Páginas da Loja:
            </span>
            {NAV.map((item) => (
              <a
                key={item.hash}
                href={`/${item.hash}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg hover:bg-secondary transition-colors"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-border space-y-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-bold text-primary bg-primary/10 rounded-lg"
            >
              <Globe className="h-4 w-4" />
              <span>Página Inicial dos Clientes</span>
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-secondary rounded-lg"
            >
              <Shield className="h-4 w-4" />
              <span>Painel do Administrador</span>
            </Link>
          </div>
        </div>
      )}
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
          <Link to="/admin" className="mt-4 inline-block text-xs text-muted-foreground underline hover:text-primary">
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