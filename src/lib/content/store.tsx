import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import type { ContentWriteTicket } from "@/lib/admin/gate.functions";
import { SEED_POSTS } from "./seed";
import { postDraftSchema, postsSchema, type Post, type PostDraft } from "./schema";

/**
 * STORE DE CONTEUDO — ESCOPO FECHADO.
 *
 * Este contexto guarda EXCLUSIVAMENTE o array de posts. Ele nao conhece rotas,
 * componentes, temas, CSS ou qualquer estado de layout, e nao expoe nenhuma
 * API capaz de altera-los. Toda mutacao:
 *   1. exige um ticket de admin emitido pelo servidor (issueContentWriteTicket);
 *   2. e revalidada pelo schema Zod antes de entrar no array;
 *   3. grava somente chaves conhecidas de um post (whitelist).
 */

const STORAGE_KEY = "pani.content.posts.v1";

type ContentContextValue = {
  posts: Post[];
  publicados: Post[];
  salvarRascunho: (input: { id?: string; draft: PostDraft }, ticket: ContentWriteTicket) => Post;
  publicar: (id: string, ticket: ContentWriteTicket) => void;
  despublicar: (id: string, ticket: ContentWriteTicket) => void;
  remover: (id: string, ticket: ContentWriteTicket) => void;
};

const ContentContext = createContext<ContentContextValue | null>(null);

function assertTicket(ticket: ContentWriteTicket | undefined | null) {
  if (!ticket || ticket.scope !== "content:posts" || ticket.token.length < 8) {
    throw new Error("Operação bloqueada: autorização de administrador ausente.");
  }
  if (ticket.exp < Date.now()) {
    throw new Error("Sessão de administrador expirada. Entre novamente.");
  }
}

function loadFromStorage(): Post[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = postsSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(SEED_POSTS);

  useEffect(() => {
    const stored = loadFromStorage();
    if (stored) setPosts(stored);
  }, []);

  const persist = useCallback((next: Post[]) => {
    setPosts(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage indisponível: mantém apenas em memória */
    }
  }, []);

  const salvarRascunho = useCallback<ContentContextValue["salvarRascunho"]>(
    ({ id, draft }, ticket) => {
      assertTicket(ticket);
      // Revalidacao: so os campos do schema entram, qualquer extra e descartado.
      const clean = postDraftSchema.parse(draft);
      const alvoId = id ?? `post-${Date.now().toString(36)}`;
      let salvo: Post | undefined;
      setPosts((atual) => {
        const existente = atual.find((p) => p.id === alvoId);
        salvo = {
          ...clean,
          id: alvoId,
          status: existente?.status ?? "rascunho",
          atualizadoEm: Date.now(),
        };
        const next = existente
          ? atual.map((p) => (p.id === alvoId ? salvo! : p))
          : [salvo!, ...atual];
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* noop */
        }
        return next;
      });
      return { ...clean, id: alvoId, status: "rascunho", atualizadoEm: Date.now() };
    },
    [],
  );

  const setStatus = useCallback(
    (id: string, status: Post["status"], ticket: ContentWriteTicket) => {
      assertTicket(ticket);
      setPosts((atual) => {
        const next = atual.map((p) =>
          p.id === id ? { ...p, status, atualizadoEm: Date.now() } : p,
        );
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* noop */
        }
        return next;
      });
    },
    [],
  );

  const publicar = useCallback<ContentContextValue["publicar"]>(
    (id, ticket) => setStatus(id, "publicado", ticket),
    [setStatus],
  );
  const despublicar = useCallback<ContentContextValue["despublicar"]>(
    (id, ticket) => setStatus(id, "rascunho", ticket),
    [setStatus],
  );

  const remover = useCallback<ContentContextValue["remover"]>(
    (id, ticket) => {
      assertTicket(ticket);
      setPosts((atual) => {
        const next = atual.filter((p) => p.id !== id);
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* noop */
        }
        return next;
      });
    },
    [],
  );

  const value = useMemo<ContentContextValue>(
    () => ({
      posts,
      publicados: posts.filter((p) => p.status === "publicado"),
      salvarRascunho,
      publicar,
      despublicar,
      remover,
    }),
    [posts, salvarRascunho, publicar, despublicar, remover],
  );

  // persist referenciado para manter a API estável em futuras mutações
  void persist;

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent(): ContentContextValue {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent precisa estar dentro de <ContentProvider>.");
  return ctx;
}