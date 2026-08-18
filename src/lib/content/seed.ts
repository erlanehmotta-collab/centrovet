import type { Post } from "./schema";

/** Conteúdo inicial do feed da Centrovet Cuidado Animal */
export const SEED_POSTS: Post[] = [
  {
    id: "seed-vacinacao-especial",
    titulo: "Campanha de Imunização: V10 + Antirrábica",
    legenda:
      "Proteja seu melhor amigo com vacinas importadas de altíssima eficácia. Agende o combo com 15% de desconto neste mês.",
    categoria: "Vacinas",
    preco: 180,
    desconto: 15,
    cupom: "VACINAPET15",
    imagem: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80",
    status: "publicado",
    atualizadoEm: Date.now() - 3600000 * 2,
  },
  {
    id: "seed-spa-banho-ozonio",
    titulo: "Spa Pet: Banho Relaxante + Ozonioterapia",
    legenda:
      "Tratamento bactericida e fungicida que hidrata a pele e restaura o brilho natural dos pelos. Seu pet merece esse carinho!",
    categoria: "Banho & Tosa",
    preco: 110,
    desconto: 20,
    cupom: "SPAOZONIO",
    imagem: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80",
    status: "publicado",
    atualizadoEm: Date.now() - 3600000 * 5,
  },
  {
    id: "seed-checkup-felino",
    titulo: "Mês do Gato: Checkup & Atendimento Cat Friendly",
    legenda:
      "Ambiente calmo, livre de estresse e com veterinários especializados em medicina felina. Inclui avaliação física e hemograma.",
    categoria: "Consultas",
    preco: 190,
    desconto: 10,
    cupom: "GATINHO10",
    imagem: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    status: "publicado",
    atualizadoEm: Date.now() - 3600000 * 12,
  },
  {
    id: "seed-antiparasitario-combo",
    titulo: "Combo Proteção Total: Antipulgas + Vermífugo",
    legenda:
      "Mantenha pulgas, carrapatos e vermes longe do seu lar. Kit com comprimidos mastigáveis palatáveis para cães e gatos.",
    categoria: "Promoção Pet",
    preco: 145,
    desconto: 12,
    cupom: "PETSAUDAVEL",
    imagem: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
    status: "publicado",
    atualizadoEm: Date.now() - 3600000 * 24,
  },
];