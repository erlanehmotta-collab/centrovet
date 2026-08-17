import type { PostCategory } from "./schema";

/**
 * ASSISTENTE DE CONTEUDO (somente admin).
 * Sugestoes pre-aprovadas: preenchem apenas campos de metadados do post.
 * Nao existe entrada livre de prompt que gere HTML, CSS ou componentes.
 */
export type Sugestao = {
  id: string;
  data: string;
  titulo: string;
  legenda: string;
  categoria: PostCategory;
  desconto: number;
  cupom: string;
};

export const SUGESTOES: readonly Sugestao[] = Object.freeze([
  {
    id: "pais",
    data: "Dia dos Pais — 2º domingo de agosto",
    titulo: "Combo Dia dos Pais",
    legenda: "Bolo caseiro + 6 pães de queijo + café coado para comemorar com o pai.",
    categoria: "Promoção",
    desconto: 15,
    cupom: "PAIS15",
  },
  {
    id: "criancas",
    data: "Dia das Crianças — 12 de outubro",
    titulo: "Caixa doce das crianças",
    legenda: "Brigadeiros, beijinhos e cupcakes decorados para a criançada.",
    categoria: "Doces",
    desconto: 10,
    cupom: "KIDS10",
  },
  {
    id: "natal",
    data: "Natal — 25 de dezembro",
    titulo: "Encomenda de panetone artesanal",
    legenda: "Panetone recheado feito na casa. Encomendas até dia 20.",
    categoria: "Doces",
    desconto: 12,
    cupom: "NATAL12",
  },
  {
    id: "juninas",
    data: "Festas Juninas — junho",
    titulo: "Kit arraiá da padaria",
    legenda: "Bolo de fubá, broa e paçoca caseira para o mês de festa.",
    categoria: "Promoção",
    desconto: 20,
    cupom: "ARRAIA20",
  },
  {
    id: "maes",
    data: "Dia das Mães — 2º domingo de maio",
    titulo: "Cesta de café da manhã",
    legenda: "Pães quentinhos, bolo, sucos e doces entregues na porta.",
    categoria: "Promoção",
    desconto: 10,
    cupom: "MAES10",
  },
]);