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
    .regex(NO_MARKUP, "Não é permitido usar < > { } $ ` \\ neste campo.");

/**
 * Somente imagens: URL https ou asset interno (/...). Bloqueia javascript:,
 * data:, vbscript: e qualquer coisa que nao termine em extensao de imagem.
 */
/**
 * Aceita URLs https de imagem/vídeo, assets internos (/...) e blob: URLs
 * temporárias geradas pelo upload local. Extensões permitidas: imagem
 * (jpg, jpeg, png, webp, avif) e vídeo (mp4, mov). Bloqueia javascript:,
 * data:, vbscript: e qualquer esquema inseguro.
 */
const mediaUrl = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => {
      if (!val) return false;
      // blob: URLs from local file uploads (preview only, no persistence)
      if (val.startsWith("blob:")) return true;
      // https URLs or internal assets ending in image/video extension
      return /^(https:\/\/[^\s<>"']+|\/[A-Za-z0-9._/-]+)\.(jpg|jpeg|png|webp|avif|mp4|mov)(\?[A-Za-z0-9._=&-]*)?$/i.test(
        val,
      );
    },
    {
      message:
        "Use uma URL https terminando em .jpg, .png, .webp, .avif, .mp4, .mov ou faça upload de arquivo",
    },
  );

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
  imagem: mediaUrl,
  /** Formato do post no Instagram (somente metadado, não altera layout). */
  formatoInstagram: z.enum(["foto", "carrossel", "reels"]).optional(),
  /** Proporção da mídia: 1:1 (quadrado), 4:5 (vertical), 9:16 (reels). */
  midiaFormato: z.enum(["1:1", "4:5", "9:16"]).optional(),
  /** Tipo da mídia principal: imagem estática ou vídeo. */
  midiaTipo: z.enum(["imagem", "video"]).optional(),
  /** Texto/Título elegante renderizado diretamente sobre a foto ou vídeo. */
  textoSobreMidia: safeText(80).optional(),
  /** Posição/Estilo do texto sobre a mídia: 'topo', 'centro', 'base', 'badge'. */
  estiloSobreMidia: z.enum(["topo", "centro", "base", "badge"]).optional(),
});

export type PostDraft = z.infer<typeof postDraftSchema>;

export const postSchema = postDraftSchema.extend({
  id: z.string().min(1).max(64),
  status: z.enum(["rascunho", "publicado"]),
  atualizadoEm: z.number().int(),
});

export type Post = z.infer<typeof postSchema>;

export const postsSchema = z.array(postSchema).max(200);

export function precoFinal(post: { preco: number; desconto: number }): number {
  return Math.round(post.preco * (1 - post.desconto / 100) * 100) / 100;
}

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}