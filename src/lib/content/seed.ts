import type { Post } from "./schema";

import brigadeiro from "@/assets/post-brigadeiro.jpg";
import paes from "@/assets/post-paes.jpg";
import bolo from "@/assets/post-bolo.jpg";

/** Conteudo inicial do feed. Apenas dados — nenhum layout. */
export const SEED_POSTS: Post[] = [
  {
    id: "seed-brigadeiro",
    titulo: "Caixa de brigadeiro gourmet",
    legenda:
      "Caixa com 12 brigadeiros gourmet feitos com chocolate belga. Encomende com 1 dia de antecedência.",
    categoria: "Doces",
    preco: 48,
    desconto: 15,
    cupom: "DOCE15",
    imagem: brigadeiro,
    status: "publicado",
    atualizadoEm: Date.now(),
  },
  {
    id: "seed-paes",
    titulo: "Combo pão quentinho da tarde",
    legenda: "Das 16h às 18h, o quilo do pão francês sai com desconto especial.",
    categoria: "Pães",
    preco: 18.9,
    desconto: 20,
    cupom: "TARDE20",
    imagem: paes,
    status: "publicado",
    atualizadoEm: Date.now(),
  },
  {
    id: "seed-bolo",
    titulo: "Bolo de cenoura com ganache",
    legenda: "Fatia generosa de bolo caseiro com ganache cremosa, acompanha café expresso.",
    categoria: "Promoção",
    preco: 15,
    desconto: 10,
    cupom: "",
    imagem: bolo,
    status: "publicado",
    atualizadoEm: Date.now(),
  },
];