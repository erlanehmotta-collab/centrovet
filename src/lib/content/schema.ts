import { z } from "zod";

/**
 * CAMADA DE CONTEUDO ISOLADA (headless CMS fechado).
 *
 * Este arquivo define O UNICO formato de dado que o painel de IA / fluxo de
 * aprovacao pode gravar. Nao existe campo de HTML, classe CSS, rota, slot de
 * componente ou estilo. Qualquer tentativa de gravar algo fora deste schema e
 * rejeitada em runtime pelo store.
 */

const NO_MARKUP = /^[^<>{}$`\\]*$/;

const safeText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .refine((v) => NO_MARKUP.test(v), {
      message: "Nao e permitido usar < > { } $ ` \\ neste campo.",
    });

/** Somente URLs https de imagem. Bloqueia javascript:, data:, srcset tricks. */
const imageUrl = z
  .string()
  .trim()
  .url()
  .max(500)
  .refine((v) => v.startsWith("https://"), { message: "A imagem precisa ser uma URL https." })
  .refine((v) => /\.(jpg|jpeg|png|webp|avif)(\?.*)?$/i.test(v), {
    message: "A URL precisa terminar em .jpg, .png, .webp ou .avif",
  });

export const POST_CATEGORIES = ["Pães", "Doces", "Salgados", "Bebidas", "Promoção"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];

/** Metadados do post — a superficie TOTAL editavel pelo usuario/IA. */
export const postDraftSchema = z.object({
  titulo: safeText(60).min(3, "Informe um título."),
  legenda: safeText(280).min(3, "Informe uma legenda."),
  categoria: z.enum(POST_CATEGORIES),
  preco: z.number().min(0).max(9999),
  desconto: z.number().int().min(0).max(90),
  cupom: safeText(16)
    .regex(/^[A-Z0-9]*$/, "Use apenas letras maiúsculas e números.")
    .optional()
    .or(z.literal("")),
  imagem: imageUrl,
});

export type PostDraft = z.infer<typeof postDraftSchema>;

export const postSchema = postDraftSchema.extend({
  id: z.string().min(1).max(64),
  status: z.enum(["rascunho", "publicado"]),
  atualizadoEm: z.number().int(),
});

export type Post = z.infer<typeof postSchema>;

export const postsSchema = z.array(postSchema).max(200);

export function precoFinal(post: Pick<Post, "preco" | "desconto">): number {
  return Math.round(post.preco * (1 - post.desconto / 100) * 100) / 100;
}

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}