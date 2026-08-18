/**
 * DICIONÁRIO E MOTOR DE AUTO-ACENTUAÇÃO INTELIGENTE EM PORTUGUÊS (PT-BR)
 * Corrige automaticamente palavras sem acento comuns de padaria, confeitaria e culinária.
 */

const MAPA_ACENTUACAO: Record<string, string> = {
  // Pães e Massas
  pao: "Pão",
  paes: "Pães",
  frances: "Francês",
  sueco: "Sueco",
  australiano: "Australiano",
  sourdough: "Sourdough",
  brioche: "Brioche",
  baguete: "Baguete",
  ciabatta: "Ciabatta",
  croissant: "Croissant",
  folhado: "Folhado",
  artesanal: "Artesanal",
  integral: "Integral",
  graos: "Grãos",
  centeio: "Centeio",
  fermentacao: "Fermentação",
  tradicao: "Tradição",
  padaria: "Padaria",
  fornada: "Fornada",
  fumegante: "Fumegante",
  crosta: "Crosta",
  craquelada: "Craquelada",
  fatia: "Fatia",
  manteiga: "Manteiga",
  queijo: "Queijo",
  requeijao: "Requeijão",
  catupiry: "Catupiry",

  // Doces, Bolos e Confeitaria
  acucar: "Açúcar",
  acucarado: "Açucarado",
  fuba: "Fubá",
  fubá: "Fubá",
  maracuja: "Maracujá",
  limao: "Limão",
  limoes: "Limões",
  maca: "Maçã",
  macas: "Maçãs",
  goiaba: "Goiaba",
  goiabada: "Goiabada",
  doce: "Doce",
  doces: "Doces",
  docinho: "Docinho",
  docinhos: "Docinhos",
  brigadeiro: "Brigadeiro",
  beijinho: "Beijinho",
  bicho: "Bicho",
  trufa: "Trufa",
  trufas: "Trufas",
  chocolate: "Chocolate",
  ganache: "Ganache",
  baunilha: "Baunilha",
  caramelo: "Caramelo",
  cafe: "Café",
  cafes: "Cafés",
  cha: "Chá",
  chas: "Chás",
  expresso: "Expresso",
  cappuccino: "Cappuccino",
  gelado: "Gelado",
  quente: "Quente",
  quentinho: "Quentinho",
  quentinha: "Quentinha",
  delicia: "Delícia",
  delicias: "Delícias",
  sabor: "Sabor",
  sabores: "Sabores",
  caseiro: "Caseiro",
  caseira: "Caseira",
  vovo: "Vovó",
  mineiro: "Mineiro",
  mineira: "Mineira",
  cremoso: "Cremoso",
  cremosa: "Cremosa",
  cremosidade: "Cremosidade",
  recheio: "Recheio",
  recheado: "Recheado",
  recheada: "Recheada",
  cobertura: "Cobertura",
  irresistivel: "Irresistível",
  incrivel: "Incrível",
  maravilhoso: "Maravilhoso",
  maravilhosa: "Maravilhosa",
  especial: "Especial",
  especiais: "Especiais",
  novidade: "Novidade",
  promocao: "Promoção",
  promocoes: "Promoções",
  desconto: "Desconto",
  imperdivel: "Imperdível",
  preco: "Preço",
  gratis: "Grátis",
  opcao: "Opção",
  opcoes: "Opções",
  porcao: "Porção",
  porcoes: "Porções",
  refeicao: "Refeição",
  nutricao: "Nutrição",
  perfeicao: "Perfeição",
  coracao: "Coração",
  paixao: "Paixão",
  manha: "Manhã",
  tarde: "Tarde",
  noite: "Noite",
  almoco: "Almoço",
  lanche: "Lanche",
  domingo: "Domingo",
  sabado: "Sábado",
  hoje: "Hoje",
  agora: "Agora",
  venha: "Venha",
  experimente: "Experimente",
  aproveite: "Aproveite",
  garanta: "Garanta",
  peça: "Peça",
  peca: "Peça",
};

/**
 * Aplica acentuação automática inteligente preservando pontuação e maiúsculas/minúsculas.
 */
export function autoAcentuarTexto(texto: string): string {
  if (!texto) return "";

  // Divide o texto preservando espaços e pontuações
  return texto.replace(/\b([a-zA-ZáéíóúÁÉÍÓÚãõÃÕâêîôûÂÊÎÔÛçÇ]+)\b/g, (palavra) => {
    const limpa = palavra
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const correcao = MAPA_ACENTUACAO[limpa];
    if (!correcao) return palavra;

    // Preserva se toda a palavra estava em maiúsculas (ex: PAO -> PÃO)
    if (palavra === palavra.toUpperCase() && palavra.length > 1) {
      return correcao.toUpperCase();
    }

    // Se começava com maiúscula (ex: Pao -> Pão)
    if (palavra.charAt(0) === palavra.charAt(0).toUpperCase()) {
      return correcao.charAt(0).toUpperCase() + correcao.slice(1);
    }

    // Se era toda minúscula (ex: pao -> pão)
    return correcao.toLowerCase();
  });
}
