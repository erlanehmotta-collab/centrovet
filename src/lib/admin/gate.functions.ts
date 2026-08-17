import { createServerFn } from "@tanstack/react-start";
import { useSession } from "@tanstack/react-start/server";
import { createHash, timingSafeEqual, randomUUID } from "node:crypto";

/**
 * SESSAO DE ADMINISTRADOR (server-side).
 *
 * A senha nunca chega ao bundle do cliente: a comparacao acontece somente
 * dentro do handler. O painel de IA, o editor de posts e o botao
 * "Aprovar e publicar" so funcionam com esta sessao ativa.
 */

type AdminSession = { admin?: true; since?: number };

function sessionConfig() {
  const password = process.env["SESSION_SECRET"];
  if (!password) throw new Error("SESSION_SECRET ausente.");
  return {
    password,
    name: "pani-admin",
    maxAge: 60 * 60 * 8,
    cookie: { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/" },
  };
}

function matches(input: string, expected: string): boolean {
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

export const adminStatus = createServerFn({ method: "GET" }).handler(async () => {
  const session = await useSession<AdminSession>(sessionConfig());
  return { admin: session.data.admin === true };
});

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator((data: { password: string }) => ({
    password: String(data?.password ?? "").slice(0, 200),
  }))
  .handler(async ({ data }) => {
    const expected = process.env["ADMIN_PASSWORD"];
    if (!expected) throw new Error("ADMIN_PASSWORD ausente.");
    if (!matches(data.password, expected)) return { ok: false as const };
    const session = await useSession<AdminSession>(sessionConfig());
    await session.update({ admin: true, since: Date.now() });
    return { ok: true as const };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const session = await useSession<AdminSession>(sessionConfig());
  await session.clear();
  return { ok: true as const };
});

/**
 * Autorizacao de ESCRITA DE CONTEUDO. Toda mutacao do feed de posts exige um
 * ticket emitido aqui — sem sessao de admin, nenhum ticket e emitido e o store
 * recusa a operacao. O ticket nao concede nenhum poder sobre layout/rotas/CSS.
 */
export const issueContentWriteTicket = createServerFn({ method: "POST" }).handler(async () => {
  const session = await useSession<AdminSession>(sessionConfig());
  if (session.data.admin !== true) {
    throw new Error("Somente o administrador pode alterar o conteúdo.");
  }
  return { token: randomUUID(), exp: Date.now() + 60_000, scope: "content:posts" as const };
});

export type ContentWriteTicket = {
  token: string;
  exp: number;
  scope: "content:posts";
};