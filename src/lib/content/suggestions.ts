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
    id: "vacinacao-anual",
    data: "Março — Mês da Vacinação e Prevenção",
    titulo: "Campanha de Imunização Anual V10 + Antirrábica",
    legenda: "A prevenção é a maior prova de amor! Traga seu cão ou gato para atualizar as vacinas essenciais e ganhe avaliação odontológica gratuita.",
    categoria: "Vacinas",
    desconto: 15,
    cupom: "VACINAPET15",
    hashtags: "#vacinacaoanimal #saudepet #centrovet #v10 #antirrabica #clinicaveterinaria",
    cta: "Agendar Vacinação no WhatsApp",
  },
  {
    id: "maio-amarelo-pet",
    data: "Maio — Mês da Saúde Bucal dos Pets",
    titulo: "Prevenção de Tártaro & Avaliação Oral Pet",
    legenda: "O mau hálito e o tártaro podem causar doenças cardíacas e renais nos pets. Agende uma avaliação odontológica e garanta um sorriso saudável para o seu peludo.",
    categoria: "Consultas",
    desconto: 20,
    cupom: "SORRISOPET",
    hashtags: "#odontologiapet #tartarectomia #centrovet #saudeoralpet #denteslimpos",
    cta: "Agendar Avaliação Bucal",
  },
  {
    id: "junho-verao-inverno",
    data: "Julho — Cuidados no Inverno com Idosinhos",
    titulo: "Checkup Geriátrico & Alívio Articular no Frio",
    legenda: "Com a queda na temperatura, cães e gatos idosos sofrem mais com artrose e dores nas articulações. Nosso checkup inclui avaliação ortopédica e raio-x.",
    categoria: "Consultas",
    desconto: 15,
    cupom: "PETSENIOR15",
    hashtags: "#petidoso #ortopediaveterinaria #centrovet #geriatriaveterinaria #cuidadocomfrio",
    cta: "Agendar Checkup Geriátrico",
  },
  {
    id: "agosto-combate-pulgas",
    data: "Agosto — Mês de Combate a Pulgas e Carrapatos",
    titulo: "Combo Proteção Total: Antiparasitários com Desconto",
    legenda: "Proteja toda a família! Os melhores antipulgas e carrapaticidas com desconto especial e brinde exclusivo na nossa farmácia veterinária.",
    categoria: "Promoção Pet",
    desconto: 12,
    cupom: "LIVREDEPULGAS",
    hashtags: "#antipulgas #semcarrapato #farmaciaveterinaria #centrovet #prevencaopet",
    cta: "Garantir Proteção no WhatsApp",
  },
  {
    id: "outubro-rosa-pet",
    data: "Outubro — Outubro Rosa Pet",
    titulo: "Prevenção ao Câncer de Mama em Cadelas e Gatas",
    legenda: "A castração precoce e a palpação preventiva salvam vidas. Traga sua pet para exame clínico preventivo com nossa equipe especializada.",
    categoria: "Cirurgias",
    desconto: 20,
    cupom: "OUTUBROROSA",
    hashtags: "#outubrorosapet #castracaoresponsavel #centrovet #medicinaveterinaria #oncologiapet",
    cta: "Agendar Exame Preventivo",
  },
  {
    id: "novembro-azul-pet",
    data: "Novembro — Novembro Azul Pet",
    titulo: "Saúde dos Machos: Prevenção de Doenças Prostáticas",
    legenda: "Cães e gatos machos também precisam de cuidados especiais com a próstata e o trato urinário. Agende o ultrassom e a consulta preventiva.",
    categoria: "Consultas",
    desconto: 15,
    cupom: "NOVEMBROAZUL",
    hashtags: "#novembroazulpet #ultrassompet #centrovet #cuidadopet #saudecanina",
    cta: "Agendar Ultrassom",
  },
  {
    id: "dezembro-verde",
    data: "Dezembro — Dezembro Verde (Guarda Responsável)",
    titulo: "Spa Pet de Fim de Ano: Cheiroso para as Festas",
    legenda: "Deixe seu melhor amigo perfumado e relaxado com nosso banho de ozônio, hidratação profunda e tosa estilizada para as celebrações de fim de ano.",
    categoria: "Banho & Tosa",
    desconto: 10,
    cupom: "SPAFESTAS",
    hashtags: "#banhoetosa #spapet #ozonioterapia #centrovet #petcheiroso #dezembroverde",
    cta: "Reservar Horário de Banho",
  },
]);