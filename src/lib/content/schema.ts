import { z } from "zod";

/**
 * CAMADA DE CONTEUDO ISOLADA (headless CMS fechado).
 *
 * Este arquivo define O UNICO formato de dado que o painel de IA / fluxo de
 * aprovacao pode gravar.
 */

// Bloqueia apenas tags HTML perigosas (< e >) permitindo pontuação, emojis e caracteres normais
const NO_HTML_TAGS = /^[^<>]*$/;

const safeText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `O texto deve ter no máximo ${max} caracteres.`)
    .regex(NO_HTML_TAGS, "Não é permitido usar tags HTML (< ou >) neste campo.");

/**
 * Aceita URLs https/http de imagem/vídeo, assets internos (/...) e blob: URLs
 * temporárias geradas pelo upload local e geradores de IA.
 */
const mediaUrl = z
  .string()
  .trim()
  .max(1000)
  .refine(
    (val) => {
      if (!val) return false;
      // blob URLs de upload
      if (val.startsWith("blob:")) return true;
      // assets locais do vite
      if (val.startsWith("/")) return true;
      // links web http/https
      if (/^https?:\/\//i.test(val)) {
        return !/^(javascript|data|vbscript):/i.test(val);
      }
      return false;
    },
    {
      message: "Informe uma URL válida de imagem/vídeo, selecione uma mídia da IA ou envie um arquivo.",
    }
  );

export const POST_CATEGORIES = [
  "Consultas",
  "Vacinas",
  "Banho & Tosa",
  "Cirurgias",
  "Promoção Pet",
  "Dicas de Saúde",
  "Pet Shop",
] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];

/** Metadados do post — a superficie TOTAL editavel pelo usuario/IA. */
export const postDraftSchema = z.object({
  titulo: safeText(120).min(3, "Informe um título com pelo menos 3 caracteres."),
  legenda: safeText(2000).min(3, "Informe uma legenda."),
  categoria: z.enum(POST_CATEGORIES),
  preco: z.number().min(0).max(99999),
  desconto: z.number().int().min(0).max(90),
  cupom: safeText(20)
    .regex(/^[A-Z0-9]*$/, "Use apenas letras maiúsculas e números.")
    .optional()
    .or(z.literal("")),
  imagem: mediaUrl,
  /** Array com fotos adicionais para o modo carrossel no Instagram. */
  imagensCarrossel: z.array(z.string()).max(10).optional(),
  /** Formato do post no Instagram (somente metadado, não altera layout). */
  formatoInstagram: z.enum(["foto", "carrossel", "reels", "stories"]).optional(),
  /** Proporção da mídia: 1:1 (quadrado), 4:5 (vertical), 9:16 (reels/stories). */
  midiaFormato: z.enum(["1:1", "4:5", "9:16"]).optional(),
  /** Tipo da mídia principal: imagem estática ou vídeo. */
  midiaTipo: z.enum(["imagem", "video"]).optional(),
  /** Texto/Título elegante renderizado diretamente sobre a foto ou vídeo. */
  textoSobreMidia: safeText(120).optional(),
  /** Posição/Estilo do texto sobre a mídia: 'topo', 'centro', 'base', 'badge', 'badge-dourado', 'badge-rosa', 'badge-artesanal', 'badge-premium', 'badge-promocao', 'neon', 'editorial', 'impacto', 'caligrafia', 'glassmorphism', '3d-moderno', 'faixa-degrade'. */
  estiloSobreMidia: z.enum([
    "topo",
    "centro",
    "base",
    "badge",
    "badge-dourado",
    "badge-rosa",
    "badge-artesanal",
    "badge-premium",
    "badge-promocao",
    "neon",
    "editorial",
    "impacto",
    "caligrafia",
    "glassmorphism",
    "3d-moderno",
    "faixa-degrade",
  ]).optional(),
  /** Efeito de animação tipográfica nas letras sobre a mídia. */
  animacaoTexto: z.enum(["nenhuma", "pulso", "brilho", "flutuante", "fogo", "neon"]).optional(),
  /** Cor da tipografia sobre a mídia. */
  corTexto: z.enum(["dourado", "branco", "caramelo", "rosa", "amarelo", "pistache", "vermelho", "ciano"]).optional(),
});

export type PostDraft = z.infer<typeof postDraftSchema>;

export const postSchema = postDraftSchema.extend({
  id: z.string().min(1).max(64),
  status: z.enum(["rascunho", "publicado"]),
  atualizadoEm: z.number().int(),
});

export type Post = z.infer<typeof postSchema>;

export const postsSchema = z.array(postSchema).max(500);

export function precoFinal(post: { preco: number; desconto: number }): number {
  return Math.round(post.preco * (1 - post.desconto / 100) * 100) / 100;
}

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}