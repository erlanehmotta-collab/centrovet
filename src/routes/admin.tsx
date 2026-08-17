import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Section, SiteFooter, SiteHeader } from "@/components/site/chrome";
import { PostCard } from "@/components/site/post-card";
import {
  adminLogin,
  adminLogout,
  adminStatus,
  issueContentWriteTicket,
  type ContentWriteTicket,
} from "@/lib/admin/gate.functions";
import { POST_CATEGORIES, postDraftSchema, type PostDraft } from "@/lib/content/schema";
import { ContentProvider, useContent } from "@/lib/content/store";
import { SUGESTOES } from "@/lib/content/suggestions";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Área do administrador — Pani Cá Doce Sabor" },
      { name: "description", content: "Acesso restrito ao administrador da padaria." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Área do administrador" },
      { property: "og:description", content: "Acesso restrito." },
    ],
  }),
  component: AdminRoute,
});

const DRAFT_VAZIO: PostDraft = {
  titulo: "",
  legenda: "",
  categoria: "Promoção",
  preco: 0,
  desconto: 0,
  cupom: "",
  imagem: "",
};

function AdminRoute() {
  const status = useServerFn(adminStatus);
  const [admin, setAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    status()
      .then((r) => setAdmin(r.admin))
      .catch(() => setAdmin(false));
  }, [status]);

  if (admin === null) {
    return <p className="p-10 text-muted-foreground">Verificando sessão…</p>;
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      {admin ? (
        <ContentProvider>
          <PainelAdmin onLogout={() => setAdmin(false)} />
        </ContentProvider>
      ) : (
        <LoginAdmin onSuccess={() => setAdmin(true)} />
      )}
      <SiteFooter />
    </div>
  );
}

function LoginAdmin({ onSuccess }: { onSuccess: () => void }) {
  const login = useServerFn(adminLogin);
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(false);
  const [carregando, setCarregando] = useState(false);

  return (
    <Section id="login" titulo="Área do administrador" descricao="Acesso restrito à padaria.">
      <form
        className="max-w-sm space-y-4 rounded-[var(--radius)] border border-border bg-card p-6"
        onSubmit={async (e) => {
          e.preventDefault();
          setCarregando(true);
          setErro(false);
          try {
            const r = await login({ data: { password: senha } });
            if (r.ok) onSuccess();
            else setErro(true);
          } finally {
            setCarregando(false);
            setSenha("");
          }
        }}
      >
        <label className="block text-sm font-semibold" htmlFor="senha">
          Senha do administrador
        </label>
        <input
          id="senha"
          type="password"
          autoComplete="current-password"
          value={senha}
          maxLength={200}
          onChange={(e) => setSenha(e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        />
        {erro ? <p className="text-sm text-destructive">Senha incorreta.</p> : null}
        <button
          type="submit"
          disabled={carregando}
          className="w-full rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60"
        >
          {carregando ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </Section>
  );
}

function PainelAdmin({ onLogout }: { onLogout: () => void }) {
  const { posts, salvarRascunho, publicar, despublicar, remover } = useContent();
  const pedirTicket = useServerFn(issueContentWriteTicket);
  const logout = useServerFn(adminLogout);

  const [draft, setDraft] = useState<PostDraft>(DRAFT_VAZIO);
  const [editandoId, setEditandoId] = useState<string | undefined>(undefined);
  const [erros, setErros] = useState<string[]>([]);

  /** Toda escrita passa por aqui: sem ticket de admin, nada é gravado. */
  async function comTicket(acao: (t: ContentWriteTicket) => void) {
    try {
      const ticket = (await pedirTicket()) as ContentWriteTicket;
      acao(ticket);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Ação não autorizada.");
    }
  }

  function set<K extends keyof PostDraft>(key: K, value: PostDraft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  async function salvar() {
    const parsed = postDraftSchema.safeParse(draft);
    if (!parsed.success) {
      setErros(parsed.error.issues.map((i) => `${String(i.path[0])}: ${i.message}`));
      return;
    }
    setErros([]);
    await comTicket((ticket) => {
      salvarRascunho({ id: editandoId, draft: parsed.data }, ticket);
      toast.success("Rascunho salvo. Revise e publique quando quiser.");
      setDraft(DRAFT_VAZIO);
      setEditandoId(undefined);
    });
  }

  return (
    <>
      <Section
        id="assistente"
        titulo="Assistente de conteúdo"
        descricao="Sugestões de datas comemorativas. Ao aplicar, os campos do post são preenchidos — nada de layout é alterado."
      >
        <div className="flex justify-end">
          <button
            onClick={async () => {
              await logout();
              onLogout();
            }}
            className="rounded-full border border-border px-4 py-2 text-xs font-semibold"
          >
            Sair da conta admin
          </button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUGESTOES.map((s) => (
            <div key={s.id} className="rounded-[var(--radius)] border border-border bg-card p-5">
              <p className="text-xs font-semibold text-muted-foreground uppercase">{s.data}</p>
              <h3 className="mt-2 text-lg font-bold text-primary">{s.titulo}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.legenda}</p>
              <button
                onClick={() =>
                  setDraft((d) => ({
                    ...d,
                    titulo: s.titulo,
                    legenda: s.legenda,
                    categoria: s.categoria,
                    desconto: s.desconto,
                    cupom: s.cupom,
                  }))
                }
                className="mt-4 rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground"
              >
                Usar sugestão
              </button>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="editor"
        titulo={editandoId ? "Editar post" : "Novo post"}
        descricao="Campos limitados aos metadados do post. Tags, HTML e classes CSS são rejeitados."
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 rounded-[var(--radius)] border border-border bg-card p-6">
            <Campo label="Título">
              <input
                value={draft.titulo}
                maxLength={60}
                onChange={(e) => set("titulo", e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </Campo>
            <Campo label="Legenda">
              <textarea
                value={draft.legenda}
                maxLength={280}
                rows={3}
                onChange={(e) => set("legenda", e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </Campo>
            <Campo label="Categoria">
              <select
                value={draft.categoria}
                onChange={(e) => set("categoria", e.target.value as PostDraft["categoria"])}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {POST_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Campo>
            <div className="grid grid-cols-2 gap-4">
              <Campo label="Preço (R$)">
                <input
                  type="number"
                  min={0}
                  max={9999}
                  step="0.5"
                  value={draft.preco}
                  onChange={(e) => set("preco", Number(e.target.value))}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                />
              </Campo>
              <Campo label="Desconto (%)">
                <input
                  type="number"
                  min={0}
                  max={90}
                  step={1}
                  value={draft.desconto}
                  onChange={(e) => set("desconto", Number(e.target.value))}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                />
              </Campo>
            </div>
            <Campo label="Cupom (A-Z e números)">
              <input
                value={draft.cupom ?? ""}
                maxLength={16}
                onChange={(e) =>
                  set("cupom", e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </Campo>
            <Campo label="Imagem (URL https .jpg/.png/.webp)">
              <input
                value={draft.imagem}
                maxLength={500}
                placeholder="https://…/foto.jpg"
                onChange={(e) => set("imagem", e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </Campo>

            {erros.length > 0 ? (
              <ul className="space-y-1 text-sm text-destructive">
                {erros.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            ) : null}

            <div className="flex flex-wrap gap-3">
              <button
                onClick={salvar}
                className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
              >
                Salvar rascunho
              </button>
              {editandoId ? (
                <button
                  onClick={() => {
                    setDraft(DRAFT_VAZIO);
                    setEditandoId(undefined);
                  }}
                  className="rounded-full border border-border px-5 py-2 text-sm font-semibold"
                >
                  Cancelar edição
                </button>
              ) : null}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-muted-foreground">Prévia</p>
            {postDraftSchema.safeParse(draft).success ? (
              <PostCard
                post={{
                  ...postDraftSchema.parse(draft),
                  id: "preview",
                  status: "rascunho",
                  atualizadoEm: Date.now(),
                }}
              />
            ) : (
              <p className="text-sm text-muted-foreground">
                Preencha os campos válidos para ver a prévia.
              </p>
            )}
          </div>
        </div>
      </Section>

      <Section id="fila" titulo="Posts" descricao="Aprove, despublique ou remova publicações.">
        <div className="space-y-3">
          {posts.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border border-border bg-card p-4"
            >
              <div>
                <p className="font-semibold">{p.titulo}</p>
                <p className="text-xs text-muted-foreground">
                  {p.categoria} ·{" "}
                  {p.status === "publicado" ? "Publicado" : "Rascunho aguardando aprovação"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    const { id, status, atualizadoEm, ...rest } = p;
                    void status;
                    void atualizadoEm;
                    setDraft(rest);
                    setEditandoId(id);
                  }}
                  className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold"
                >
                  Editar
                </button>
                {p.status === "publicado" ? (
                  <button
                    onClick={() =>
                      comTicket((t) => {
                        despublicar(p.id, t);
                        toast.success("Post despublicado.");
                      })
                    }
                    className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold"
                  >
                    Despublicar
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      comTicket((t) => {
                        publicar(p.id, t);
                        toast.success("Publicado na página inicial.");
                      })
                    }
                    className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground"
                  >
                    Aprovar e publicar
                  </button>
                )}
                <button
                  onClick={() =>
                    comTicket((t) => {
                      remover(p.id, t);
                      toast.success("Post removido.");
                    })
                  }
                  className="rounded-full border border-destructive px-4 py-1.5 text-xs font-semibold text-destructive"
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

function Campo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}