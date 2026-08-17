import type { PostCategory } from "./schema";

export type Sugestao = {
  id: string;
  data: string;
  titulo: string;
  legenda: string;
  categoria: PostCategory;
  desconto: number;
  cupom: string;
  hashtags: string;
  cta: string;
};

export const SUGESTOES: readonly Sugestao[] = Object.freeze([
  {
    id: "pascoa",
    data: "Páscoa — Março / Abril",
    titulo: "Ovos de Páscoa e Colomba Artesanal",
    legenda: "Nossos ovos de colher e colombas trufadas estão com encomendas abertas! Feitos com chocolate nobre e recheios caseiros irresistíveis.",
    categoria: "Doces",
    desconto: 15,
    cupom: "PASCOA15",
    hashtags: "#pascoa #chocolategourmet #panificadoradocesabor #ovodecolher #confeitaria",
    cta: "Encomendar pelo WhatsApp",
  },
  {
    id: "maes",
    data: "Dia das Mães — 2º domingo de maio",
    titulo: "Cesta Especial de Café da Manhã",
    legenda: "Surpreenda quem você ama com uma cesta recheada de pães artesanais, bolos caseiros, croissants, frutas e geleia da casa.",
    categoria: "Promoção",
    desconto: 10,
    cupom: "MAES10",
    hashtags: "#diadasmaes #cafedamanha #cestasespeciais #panificadoradocesabor #docescaseiros",
    cta: "Garantir minha cesta",
  },
  {
    id: "namorados",
    data: "Dia dos Namorados — 12 de junho",
    titulo: "Combo Doce Amor para Dois",
    legenda: "Fatia generosa de torta de frutas vermelhas + 2 cappuccinos cremosos + caixa com 6 brigadeiros belga.",
    categoria: "Doces",
    desconto: 20,
    cupom: "AMOR20",
    hashtags: "#diadosnamorados #comboamor #panificadoradocesabor #chocolatebelga #momentosdoces",
    cta: "Reservar mesa ou pedido",
  },
  {
    id: "juninas",
    data: "Festas Juninas — Junho e Julho",
    titulo: "Kit Arraiá da Panificadora",
    legenda: "Bolo de milho cremoso, bolo de fubá com goiabada, broa de milho e canjica quentinha para aquecer suas tardes.",
    categoria: "Promoção",
    desconto: 15,
    cupom: "ARRAIA15",
    hashtags: "#festajunina #arraia #bolodemilho #canjica #panificadoradocesabor #saborcaseiro",
    cta: "Ver delícias juninas",
  },
  {
    id: "pais",
    data: "Dia dos Pais — 2º domingo de agosto",
    titulo: "Café Especial com o Paizão",
    legenda: "Bolo caseiro de cenoura com calda quente de chocolate + 6 pães de queijo recheados + café coado especial.",
    categoria: "Promoção",
    desconto: 15,
    cupom: "PAIS15",
    hashtags: "#diadospais #cafecompai #panificadoradocesabor #paodequeijo #boloscaseiros",
    cta: "Aproveitar promoção",
  },
  {
    id: "criancas",
    data: "Dia das Crianças — 12 de outubro",
    titulo: "Caixa Doce Diversão",
    legenda: "Cupcakes decorados, mini donuts coloridos, brigadeiros confeitados e pães doces que encantam os pequenos.",
    categoria: "Doces",
    desconto: 10,
    cupom: "KIDS10",
    hashtags: "#diadascriancas #docescoloridos #cupcakes #panificadoradocesabor #alegriadoce",
    cta: "Comprar para a garotada",
  },
  {
    id: "blackfriday",
    data: "Black Friday — Última sexta de novembro",
    titulo: "Mega Black Bakery: 25% OFF",
    legenda: "Toda a linha de bolos recheados inteiros e caixas de doces finos com 25% de desconto exclusivo neste fim de semana.",
    categoria: "Promoção",
    desconto: 25,
    cupom: "BLACK25",
    hashtags: "#blackfriday #megadesconto #panificadoradocesabor #bolosartesanais #confeitaria",
    cta: "Pegar meu desconto",
  },
  {
    id: "natal",
    data: "Natal e Fim de Ano — Dezembro",
    titulo: "Panetones e Chocotones Trufados",
    legenda: "Massa de fermentação natural de 48h, recheios trufados de ninho com nutella, pistache e doce de leite argentino.",
    categoria: "Doces",
    desconto: 12,
    cupom: "NATAL12",
    hashtags: "#natal #panetoneartesanal #chocotone #panificadoradocesabor #ceianatalina",
    cta: "Fazer minha encomenda",
  },
  {
    id: "pao-doce",
    data: "Festival de Pães Artesanais",
    titulo: "Festival de Pães de Fermentação Natural",
    legenda: "Pães de sourdough, ciabattas, baguetes francesas e pães recheados saindo quentinhos do forno a cada hora.",
    categoria: "Pães",
    desconto: 15,
    cupom: "PAES15",
    hashtags: "#sourdough #paoartesanal #fermentacaonatural #panificadoradocesabor #crocante",
    cta: "Pedir pão quentinho",
  },
]);