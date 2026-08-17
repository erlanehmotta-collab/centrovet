import { createFileRoute } from "@tanstack/react-router";

import heroImg from "@/assets/hero-padaria.jpg";
import { Section, SiteFooter, SiteHeader } from "@/components/site/chrome";
import { PostCard } from "@/components/site/post-card";
import { ContentProvider, useContent } from "@/lib/content/store";
import { formatBRL } from "@/lib/content/schema";
import { CARDAPIO, SITE } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Panificadora Doce Sabor — Padaria e confeitaria artesanal" },
      {
        name: "description",
        content:
          "Cardápio com preços, pães quentinhos, bolos caseiros, salgados e as promoções da semana da Panificadora Doce Sabor.",
      },
      { property: "og:title", content: "Panificadora Doce Sabor — Padaria e confeitaria artesanal" },
      {
        property: "og:description",
        content: "Veja o cardápio com preços e as promoções da semana.",
      },
    ],
  }),
  component: () => (
    <ContentProvider>
      <PaginaPublica />
    </ContentProvider>
  ),
});

/** Página 100% pública: sem editor, sem assistente de IA, sem botões de publicação. */
function PaginaPublica() {
  const { publicados } = useContent();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section id="inicio" className="mx-auto max-w-6xl px-5 pt-12 pb-4">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent-foreground uppercase">
              Feito hoje, para hoje
            </p>
            <h1 className="mt-4 text-4xl leading-tight font-bold text-primary sm:text-5xl">
              Pão quentinho, bolo caseiro e doce de verdade
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{SITE.descricao}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#cardapio"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-warm)]"
              >
                Ver cardápio e preços
              </a>
              <a
                href="#novidades"
                className="rounded-full border border-border px-6 py-3 text-sm font-semibold"
              >
                Promoções da semana
              </a>
            </div>
          </div>
          <img
            src={heroImg}
            alt="Balcão da padaria com pães dourados e doces"
            width={1600}
            height={1000}
            className="rounded-[var(--radius)] object-cover shadow-[var(--shadow-warm)]"
          />
        </div>
      </section>

      <Section
        id="cardapio"
        titulo="Cardápio & preços"
        descricao="Tabela fixa da casa. Os valores podem variar em produtos por encomenda."
      >
        <div className="grid gap-8 md:grid-cols-3">
          {CARDAPIO.map((grupo) => (
            <div
              key={grupo.grupo}
              className="rounded-[var(--radius)] border border-border bg-card p-6"
            >
              <h3 className="text-lg font-bold text-primary">{grupo.grupo}</h3>
              <ul className="mt-4 space-y-4">
                {grupo.itens.map((item) => (
                  <li key={item.nome} className="flex items-start justify-between gap-4">
                    <span>
                      <span className="block text-sm font-semibold">{item.nome}</span>
                      <span className="block text-xs text-muted-foreground">{item.descricao}</span>
                    </span>
                    <span className="text-sm font-bold whitespace-nowrap">
                      {formatBRL(item.preco)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="novidades"
        titulo="Novidades e promoções"
        descricao="Publicações aprovadas pela padaria."
      >
        {publicados.length === 0 ? (
          <p className="text-muted-foreground">Nenhuma promoção publicada no momento.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {publicados.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </Section>

      <SiteFooter />
    </div>
  );
}
