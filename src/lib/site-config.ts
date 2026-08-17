/**
 * CONFIGURACAO ESTRUTURAL — IMUTAVEL.
 *
 * Nada aqui e editavel pelo painel de administracao nem pelo assistente de IA.
 * Navegacao, secoes institucionais, contato e tabela de precos fixos vivem
 * neste modulo e sao congelados com Object.freeze em tempo de import.
 */

export const SITE = Object.freeze({
  nome: "Panificadora Doce Sabor",
  tagline: "Padaria & confeitaria artesanal",
  descricao:
    "Pães quentinhos saindo do forno todos os dias, bolos caseiros, salgados e doces feitos com receita de família.",
  endereco: "Rua das Acácias, 214 — Centro",
  telefone: "(11) 99999-0000",
  whatsapp: "5511999990000",
  instagram: "@panificadocesabor",
  instagramUrl: "https://instagram.com/panificadocesabor",
  horarios: "Seg a Sáb 06h–20h · Dom 06h–13h",
});

export const NAV = Object.freeze([
  { label: "Início", hash: "#inicio" },
  { label: "Cardápio", hash: "#cardapio" },
  { label: "Novidades", hash: "#novidades" },
  { label: "Contato", hash: "#contato" },
]);

export type MenuItem = { nome: string; descricao: string; preco: number };

export const CARDAPIO = Object.freeze([
  Object.freeze({
    grupo: "Padaria",
    itens: Object.freeze<MenuItem[]>([
      { nome: "Pão francês (kg)", descricao: "Crocante, assado de hora em hora", preco: 18.9 },
      { nome: "Pão de queijo (un)", descricao: "Queijo meia cura", preco: 4.5 },
      { nome: "Broa de fubá (un)", descricao: "Com erva-doce", preco: 6.0 },
      { nome: "Pão integral (un)", descricao: "Fermentação natural", preco: 16.0 },
    ]),
  }),
  Object.freeze({
    grupo: "Confeitaria",
    itens: Object.freeze<MenuItem[]>([
      { nome: "Bolo de cenoura c/ ganache (fatia)", descricao: "Massa fofinha", preco: 9.5 },
      { nome: "Bolo caseiro inteiro", descricao: "Sabores do dia", preco: 62.0 },
      { nome: "Brigadeiro gourmet (un)", descricao: "Chocolate belga", preco: 4.0 },
      { nome: "Torta de limão (fatia)", descricao: "Merengue maçaricado", preco: 12.0 },
    ]),
  }),
  Object.freeze({
    grupo: "Salgados & bebidas",
    itens: Object.freeze<MenuItem[]>([
      { nome: "Coxinha de frango", descricao: "Com catupiry", preco: 8.5 },
      { nome: "Empada de palmito", descricao: "Massa amanteigada", preco: 9.0 },
      { nome: "Café expresso", descricao: "Grãos torrados na casa", preco: 5.5 },
      { nome: "Cappuccino cremoso", descricao: "Canela e chocolate", preco: 11.0 },
    ]),
  }),
]);