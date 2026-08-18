import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Globe, Shield, Heart, MapPin, Phone, Clock, MessageCircle, Sparkles, Instagram, Lock } from "lucide-react";
import { NAV, SITE } from "@/lib/site-config";

/**
 * CHROME ESTRUTURAL — CENTROVET CUIDADO ANIMAL
 * Cabeçalho institucional elegante com plantão 24h e rodapé completo.
 */

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const routerState = useRouterState();
  const isAdmin = routerState?.location?.pathname?.startsWith("/admin");

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-md transition-all">
      {/* Top Banner de Plantão / Emergência Elegante */}
      <div className="bg-primary text-primary-foreground px-4 py-1.5 text-xs font-medium">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300"></span>
            </span>
            <span className="text-[11px] sm:text-xs">
              Plantão Veterinário 24h: <strong className="font-bold tracking-wide">{SITE.telefone}</strong>
            </span>
          </div>
          <span className="hidden sm:inline-block text-[11px] opacity-80 font-normal">
            {SITE.endereco}
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        {/* LOGO ELEGANTE: Cuidado Animal embaixo do CentroVet */}
        <Link to="/" className="leading-tight group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all shadow-xs border border-primary/20">
            <Heart className="h-6 w-6 fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-primary tracking-tight leading-tight">
              {SITE.nome}
            </span>
            <span className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase leading-none">
              {SITE.sobrenome}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {NAV.map((item) => (
            <a
              key={item.hash}
              href={`/${item.hash}`}
              className="text-foreground/80 transition-colors hover:text-primary font-medium hover:underline underline-offset-4"
            >
              {item.label}
            </a>
          ))}

          {isAdmin ? (
            <Link
              to="/"
              className="flex items-center gap-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1 text-xs font-bold transition-all border border-primary/20"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Ver Site</span>
            </Link>
          ) : (
            <Link
              to="/admin"
              title="Acesso Administrativo"
              className="flex items-center gap-1 text-[11px] text-muted-foreground/60 hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-secondary/40"
            >
              <Lock className="h-3 w-3" />
              <span>Admin</span>
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de agendar uma consulta ou serviço no CentroVet Cuidado Animal.")}`}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-bold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] text-center"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="leading-none">Agendar no WhatsApp</span>
          </a>

          {/* Mobile hamburger menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            aria-label="Abrir menu de navegação"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background p-5 space-y-4 animate-in slide-in-from-top-2">
          <div className="space-y-1">
            <span className="block text-[11px] font-bold text-muted-foreground uppercase tracking-wider px-3 pb-1">
              Menu de Navegação:
            </span>
            {NAV.map((item) => (
              <a
                key={item.hash}
                href={`/${item.hash}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold rounded-lg hover:bg-secondary transition-colors text-foreground"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-border space-y-2">
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de falar com o CentroVet.")}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-xs"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Agendar no WhatsApp</span>
            </a>

            <div className="flex gap-2 pt-2">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-primary bg-primary/10 rounded-lg"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Site Público</span>
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-muted-foreground border border-border rounded-lg"
              >
                <Lock className="h-3 w-3" />
                <span>Admin</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contato" className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <h3 className="text-xl font-bold text-primary">
                {SITE.nome} <span className="text-accent-foreground font-normal">{SITE.sobrenome}</span>
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {SITE.descricao}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                <Sparkles className="h-3.5 w-3.5" />
                CRMV Responsável Técnico Ativo
              </span>
            </div>
          </div>

          <div className="text-sm space-y-2">
            <p className="font-bold text-foreground">Localização & Endereço</p>
            <div className="flex items-start gap-2 text-muted-foreground pt-1">
              <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <div>
                <p>{SITE.endereco}</p>
                <p className="text-xs">{SITE.cidade}</p>
              </div>
            </div>
            <div className="pt-2">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(SITE.endereco + ", " + SITE.cidade)}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Abrir rota no Google Maps →
              </a>
            </div>
          </div>

          <div className="text-sm space-y-2">
            <p className="font-bold text-foreground">Horários de Atendimento</p>
            <div className="flex items-start gap-2 text-muted-foreground pt-1">
              <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="leading-relaxed">{SITE.horarios}</p>
                <p className="mt-1 font-semibold text-primary">🚨 Plantão Noturno e Emergências 24h</p>
              </div>
            </div>
          </div>

          <div className="text-sm space-y-3">
            <p className="font-bold text-foreground">Canais de Contato & Redes</p>
            <div className="space-y-1.5 text-muted-foreground">
              <a
                href={`tel:${SITE.whatsapp}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>{SITE.telefone}</span>
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de falar com o CentroVet Cuidado Animal.")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors font-medium text-foreground"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{SITE.whatsappFormatado}</span>
              </a>
            </div>

            {/* BOTÃO AGENDAR NO WHATSAPP */}
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de agendar uma consulta ou serviço no CentroVet Cuidado Animal.")}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs py-2.5 px-4 shadow-sm hover:scale-[1.02] transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Agendar no WhatsApp</span>
            </a>

            {/* BOTÃO QUE LEVA PRO INSTAGRAM */}
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white font-bold text-xs py-2.5 px-4 shadow-md hover:opacity-95 hover:scale-[1.02] transition-all"
            >
              <Instagram className="h-4 w-4" />
              <span>Instagram {SITE.instagram}</span>
            </a>

            <div className="pt-1">
              <Link
                to="/admin"
                className="inline-block text-xs text-muted-foreground underline hover:text-primary"
              >
                Acesso do Administrador
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {SITE.nome} {SITE.sobrenome}. Todos os direitos reservados.</p>
          <p>Feito com amor para pets e tutores 🐾</p>
        </div>
      </div>
    </footer>
  );
}

export function Section({
  id,
  titulo,
  subtitulo,
  descricao,
  children,
  className = "",
}: {
  id: string;
  titulo: string;
  subtitulo?: string;
  descricao?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 py-16 scroll-mt-20 ${className}`}>
      <div className="text-center max-w-3xl mx-auto">
        {subtitulo ? (
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3.5 py-1 rounded-full mb-3 border border-primary/20">
            {subtitulo}
          </span>
        ) : null}
        <h2 className="text-3xl font-extrabold text-primary sm:text-4xl">{titulo}</h2>
        {descricao ? <p className="mt-3 text-base text-muted-foreground leading-relaxed">{descricao}</p> : null}
      </div>
      <div className="mt-12">{children}</div>
    </section>
  );
}