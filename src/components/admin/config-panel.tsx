import { useState } from "react";
import {
  Instagram,
  Palette,
  Grid,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  ExternalLink,
  Edit3,
  Check,
  Camera,
  Layers,
  Wand2,
  Copy,
  Search,
  BookOpen,
  Filter,
  Flame,
  Clock,
  MessageCircle,
  Heart,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import bolo from "@/assets/post-bolo.jpg";
import brigadeiro from "@/assets/post-brigadeiro.jpg";
import paes from "@/assets/post-paes.jpg";
import heroImg from "@/assets/hero-padaria.jpg";

type PostHistorico = {
  id: number;
  img: string;
  titulo: string;
  data: string;
  curtidas: string;
  comentarios: string;
  categoria: string;
  legendaCompleta: string;
  hashtags: string;
};

const POSTS_HISTORICO_INICIAIS: PostHistorico[] = [
  {
    id: 1,
    img: paes,
    titulo: "Pão Rústico de Fermentação Natural",
    data: "Há 2 dias",
    curtidas: "184",
    comentarios: "19",
    categoria: "Padaria",
    legendaCompleta:
      "O segredo do nosso pão rústico está no tempo: 24 horas de fermentação natural com farinha selecionada. Casca ultra crocante e um miolo leve que desmancha na boca. Já passou para buscar o seu hoje?",
    hashtags: "#panificadocesabor #paorustico #fermentacaonatural #padariaartesanal #paoquentinho",
  },
  {
    id: 2,
    img: bolo,
    titulo: "Bolo de Chocolate com Ganache Belga",
    data: "Há 4 dias",
    curtidas: "312",
    comentarios: "42",
    categoria: "Confeitaria",
    legendaCompleta:
      "Aquele clássico que cura qualquer dia difícil: massa úmida de cacau nobre com generosa cobertura de ganache artesanal brilhante. Disponível em fatias no balcão ou sob encomenda inteiro!",
    hashtags: "#panificadocesabor #bolodechocolate #confeitariacaseira #ganachebelga #docesartesanais",
  },
  {
    id: 3,
    img: brigadeiro,
    titulo: "Brigadeiros Gourmet com Chocolate Nobre",
    data: "Há 6 dias",
    curtidas: "245",
    comentarios: "28",
    categoria: "Doces",
    legendaCompleta:
      "Enrolados à mão um por um todos os dias pela manhã. Feitos com chocolate puro e textura aveludada. Uma caixinha dessas transforma qualquer tarde comum em um momento especial.",
    hashtags: "#panificadocesabor #brigadeirogourmet #chocolatenobre #docesfinos #confeitaria",
  },
  {
    id: 4,
    img: heroImg,
    titulo: "Café da Manhã & Balcão Acolhedor",
    data: "Há 1 semana",
    curtidas: "198",
    comentarios: "15",
    categoria: "Cafeteria",
    legendaCompleta:
      "Começar o dia na Panificadora Doce Sabor é sentir aquele cheirinho de café passado na hora misturado com pão na chapa com requeijão tostado. Puxe uma cadeira e venha saborear!",
    hashtags: "#panificadocesabor #cafedamanha #paonachapa #cafeespecial #centro",
  },
  {
    id: 5,
    img: paes,
    titulo: "Fornada Quentinha das 16h",
    data: "Há 9 dias",
    curtidas: "276",
    comentarios: "34",
    categoria: "Padaria",
    legendaCompleta:
      "Sino da padaria tocou: tem fornada nova saindo agora! Aquele pão francês que estala na mão e derrete a manteiga no primeiro corte. Te esperamos para o lanche da tarde.",
    hashtags: "#panificadocesabor #fornadadas16 #paofrances #cafedatarde #crocante",
  },
  {
    id: 6,
    img: bolo,
    titulo: "Bolo Caseiro de Cenoura com Cobertura",
    data: "Há 11 dias",
    curtidas: "420",
    comentarios: "53",
    categoria: "Confeitaria",
    legendaCompleta:
      "Receita de vó que nunca erra: cenoura de verdade na massa fofinha e aquela calda crocante de chocolate que quebra a cada mordida. O queridinho da nossa vitrine!",
    hashtags: "#panificadocesabor #bolodecenoura #caldadechocolate #receitadevo #lanchedatarde",
  },
];

export function ConfigPanel() {
  const [sincronizando, setSincronizando] = useState(false);
  const [ultimaSincronizacao, setUltimaSincronizacao] = useState("Há 1 minuto");
  const [estiloFeed, setEstiloFeed] = useState<"rustico" | "confeitaria" | "cafeteria">("rustico");
  const [copiadoBio, setCopiadoBio] = useState(false);
  const [termoBusca, setTermoBusca] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>("todas");
  const [postModal, setPostModal] = useState<PostHistorico | null>(null);

  // Editable Bio State
  const [nomePerfil, setNomePerfil] = useState("Panificadora Doce Sabor 🥖");
  const [categoriaPerfil, setCategoriaPerfil] = useState("Padaria & Confeitaria Artesanal");
  const [bioTexto, setBioTexto] = useState(
    "🥖 Pães de fermentação lenta & fornadas quentinhas todo dia\n🍰 Bolos caseiros, sobremesas e confeitaria fina\n☕ O melhor café da manhã e café da tarde da cidade\n📍 Rua das Acácias, 214 — Centro\n👇 Peça pelo WhatsApp ou retire no balcão:"
  );

  const paletas = {
    rustico: [
      { nome: "Marrom Crosta Artesanal", hex: "#7A3E26" },
      { nome: "Creme Baunilha", hex: "#FDFBF7" },
      { nome: "Dourado Caramelo", hex: "#C78235" },
      { nome: "Chocolate Cacau Nobre", hex: "#3D2418" },
      { nome: "Trigo Dourado", hex: "#E8D8C0" },
    ],
    confeitaria: [
      { nome: "Rosa Pâtisserie", hex: "#D48B96" },
      { nome: "Creme Chantilly", hex: "#FFFDF9" },
      { nome: "Dourado Nobre", hex: "#D4AF37" },
      { nome: "Cacau Trufado", hex: "#4A2E2B" },
      { nome: "Framboesa Doce", hex: "#9E3D52" },
    ],
    cafeteria: [
      { nome: "Café Espresso Intenso", hex: "#2E1F1A" },
      { nome: "Leite Vaporizado", hex: "#F9F6F0" },
      { nome: "Canela & Noz-Moscada", hex: "#A75D3B" },
      { nome: "Mel da Serra", hex: "#E5A93C" },
      { nome: "Grão Torrado", hex: "#5C3E31" },
    ],
  };

  const destaquesStories = [
    { id: "fornadas", titulo: "Fornadas 🥖", img: paes },
    { id: "bolos", titulo: "Bolos 🍰", img: bolo },
    { id: "doces", titulo: "Doces Finos 🍫", img: brigadeiro },
    { id: "cafe", titulo: "Café ☕", img: heroImg },
    { id: "contato", titulo: "Localização 📍", img: paes },
  ];

  const postsFiltrados = POSTS_HISTORICO_INICIAIS.filter((p) => {
    const bateTexto =
      p.titulo.toLowerCase().includes(termoBusca.toLowerCase()) ||
      p.legendaCompleta.toLowerCase().includes(termoBusca.toLowerCase()) ||
      p.hashtags.toLowerCase().includes(termoBusca.toLowerCase());
    const bateCategoria = categoriaFiltro === "todas" || p.categoria === categoriaFiltro;
    return bateTexto && bateCategoria;
  });

  const handleSincronizar = () => {
    setSincronizando(true);
    setTimeout(() => {
      setSincronizando(false);
      setUltimaSincronizacao("Agora mesmo");
      toast.success("Identidade visual sincronizada com o perfil @panificadocesabor!");
    }, 1000);
  };

  const handleGerarBioComIA = () => {
    const biosSugeridas = [
      "🥖 O verdadeiro pão artesanal feito com fermentação natural\n🍰 Confeitaria fina, bolos fofinhos e doces nobres\n☕ O café da tarde perfeito te espera aqui\n📍 Rua das Acácias, 214 — Centro\n📲 Toque no link abaixo para ver o cardápio e pedir:",
      "✨ Tradição, afeto e sabor em cada fornada\n🥖 Pães quentinhos saindo de hora em hora\n🍰 Bolos e sobremesas para momentos especiais\n☕ Café moído na hora e balcão acolhedor\n👇 Faça sua encomenda no WhatsApp:",
    ];
    const sorteada = biosSugeridas[Math.floor(Math.random() * biosSugeridas.length)];
    setBioTexto(sorteada);
    toast.success("Bio magnética gerada pela IA com sucesso!");
  };

  const handleCopiarBio = () => {
    navigator.clipboard.writeText(bioTexto);
    setCopiadoBio(true);
    toast.success("Bio copiada para colar no aplicativo do Instagram!");
    setTimeout(() => setCopiadoBio(false), 2000);
  };

  const handleCopiarLegenda = (texto: string) => {
    navigator.clipboard.writeText(texto);
    toast.success("Legenda copiada para a área de transferência!");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner Status */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-warm)]">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[2.5px] shadow-lg">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950 font-bold text-amber-300 text-lg shadow-inner">
              PDS
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-black text-primary">@panificadocesabor</h3>
              <span className="flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Oficial & Sincronizado
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Identidade Visual Gastronômica · Banco de Legendas Anteriores · Detector Anti-Repetição
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSincronizar}
            disabled={sincronizando}
            className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${sincronizando ? "animate-spin" : ""}`} />
            <span>{sincronizando ? "Sincronizando..." : "Atualizar Fotos & Cores"}</span>
          </button>
          <a
            href="https://instagram.com/panificadocesabor"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:opacity-90 shadow-sm"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>Abrir @panificadocesabor</span>
            <ExternalLink className="h-3 w-3 ml-0.5" />
          </a>
        </div>
      </div>

      {/* ============================================================ */}
      {/* SEÇÃO 1: BANCO DE FOTOS E LEGENDAS JÁ PUBLICADAS NO INSTAGRAM */}
      {/* ============================================================ */}
      <div className="rounded-[var(--radius)] border border-primary/20 bg-card p-6 shadow-[var(--shadow-warm)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <h4 className="text-base font-bold text-primary">
                Banco de Fotos & Legendas Já Publicadas no Instagram
              </h4>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Consulte todo o histórico de textos, ganchos e hashtags já usados no @panificadocesabor para não repetir temas.
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                value={termoBusca}
                onChange={(e) => setTermoBusca(e.target.value)}
                placeholder="Pesquisar termo já postado (ex: cenoura, fornada...)"
                className="rounded-full border border-input bg-background pl-8 pr-3 py-1.5 text-xs w-64 focus:ring-2 focus:ring-primary/40 focus:outline-none"
              />
            </div>

            <select
              value={categoriaFiltro}
              onChange={(e) => setCategoriaFiltro(e.target.value)}
              className="rounded-full border border-input bg-background px-3 py-1.5 text-xs font-semibold"
            >
              <option value="todas">Todas as categorias</option>
              <option value="Padaria">Padaria</option>
              <option value="Confeitaria">Confeitaria</option>
              <option value="Doces">Doces</option>
              <option value="Cafeteria">Cafeteria</option>
            </select>
          </div>
        </div>

        {/* Gallery Cards of Past Instagram Posts */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {postsFiltrados.map((post) => (
            <div
              key={post.id}
              onClick={() => setPostModal(post)}
              className="group cursor-pointer rounded-2xl border border-border bg-background p-4 shadow-sm hover:border-primary hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
                  <img
                    src={post.img}
                    alt={post.titulo}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2 right-2 rounded-full bg-black/70 backdrop-blur-sm px-2 py-0.5 text-[10px] font-bold text-white">
                    {post.data}
                  </span>
                  <span className="absolute bottom-2 left-2 rounded-full bg-primary text-primary-foreground px-2 py-0.5 text-[9px] font-bold">
                    {post.categoria}
                  </span>
                </div>

                <div>
                  <h5 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                    {post.titulo}
                  </h5>
                  <p className="text-xs text-muted-foreground mt-1.5 line-clamp-3 leading-relaxed">
                    "{post.legendaCompleta}"
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="flex items-center gap-2">
                  <span>❤️ {post.curtidas}</span>
                  <span>💬 {post.comentarios}</span>
                </span>
                <span className="text-xs font-bold text-primary group-hover:underline">
                  Ver Legenda Completa →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* SEÇÃO 2: PERFIL DO INSTAGRAM + PALETAS & BIO */}
      {/* ============================================================ */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        
        {/* Left Column: Mockup Realista do Perfil do Instagram */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Instagram className="h-4 w-4" />
              <span>Perfil Oficial no Instagram (@panificadocesabor)</span>
            </h4>
            <span className="text-[11px] font-semibold text-muted-foreground">Prévia em Alta Resolução</span>
          </div>

          {/* Instagram Profile Container */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-xl space-y-6">
            {/* Header: Photo + Metrics */}
            <div className="flex items-center justify-between gap-4">
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[3px] shadow-md">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950 font-black text-amber-300 text-xl">
                    PDS
                  </div>
                </div>
                <div className="absolute bottom-0 right-0 h-5 w-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold border-2 border-card">
                  ✓
                </div>
              </div>

              <div className="flex-1 flex justify-around text-center">
                <div>
                  <span className="block font-black text-sm text-foreground">148</span>
                  <span className="text-[11px] text-muted-foreground">publicações</span>
                </div>
                <div>
                  <span className="block font-black text-sm text-foreground">3.420</span>
                  <span className="text-[11px] text-muted-foreground">seguidores</span>
                </div>
                <div>
                  <span className="block font-black text-sm text-foreground">412</span>
                  <span className="text-[11px] text-muted-foreground">seguindo</span>
                </div>
              </div>
            </div>

            {/* Profile Info & Bio */}
            <div className="space-y-1.5 text-xs">
              <h5 className="font-black text-sm text-foreground">{nomePerfil}</h5>
              <span className="block text-[11px] font-semibold text-muted-foreground">{categoriaPerfil}</span>
              <p className="whitespace-pre-line text-foreground/90 text-xs leading-relaxed pt-1">
                {bioTexto}
              </p>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="inline-block text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline pt-0.5"
              >
                🔗 panificadora-doce-sabor.vercel.app
              </a>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                className="rounded-lg bg-primary py-1.5 text-xs font-bold text-primary-foreground shadow text-center"
              >
                Seguir
              </button>
              <button
                type="button"
                className="rounded-lg border border-border bg-secondary py-1.5 text-xs font-semibold text-secondary-foreground hover:bg-secondary/80 text-center"
              >
                Mensagem
              </button>
            </div>

            {/* Stories Highlights (Destaques Circulares) */}
            <div className="space-y-2 pt-2 border-t border-border/60">
              <span className="block text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                Destaques do Perfil:
              </span>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                {destaquesStories.map((d) => (
                  <div key={d.id} className="flex flex-col items-center gap-1 shrink-0">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-border p-0.5 hover:border-primary transition-colors cursor-pointer">
                      <img src={d.img} alt={d.titulo} className="h-full w-full rounded-full object-cover" />
                    </div>
                    <span className="text-[10px] font-medium text-foreground truncate max-w-[60px] text-center">
                      {d.titulo}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3x3 Feed Grid */}
            <div className="space-y-2 pt-2 border-t border-border/60">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  <Grid className="h-3.5 w-3.5" />
                  <span>Grade do Feed (Harmonia Visual 3×3)</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-bold">● Cores Alinhadas</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 rounded-xl overflow-hidden pt-1">
                {POSTS_HISTORICO_INICIAIS.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setPostModal(item)}
                    className="group relative aspect-square overflow-hidden bg-muted cursor-pointer"
                  >
                    <img
                      src={item.img}
                      alt={item.titulo}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-1.5 opacity-0 group-hover:opacity-100 transition-opacity text-white text-[10px]">
                      <span className="font-bold truncate">{item.titulo}</span>
                      <span className="text-[9px] text-white/80">❤️ {item.curtidas} · 💬 {item.comentarios}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Customizador da Identidade Visual & Gerador de Bio */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Theme Palette Switcher */}
          <div className="rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-warm)] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-primary" />
                <div>
                  <h4 className="text-base font-bold text-primary">Paleta Cromática do Instagram</h4>
                  <p className="text-xs text-muted-foreground">
                    Cores dominantes para artes de posts, stories e destaques
                  </p>
                </div>
              </div>
            </div>

            {/* Palette Style Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setEstiloFeed("rustico")}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  estiloFeed === "rustico"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border text-foreground hover:bg-secondary"
                }`}
              >
                🥖 Padaria Rústica & Pães
              </button>
              <button
                type="button"
                onClick={() => setEstiloFeed("confeitaria")}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  estiloFeed === "confeitaria"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border text-foreground hover:bg-secondary"
                }`}
              >
                🍰 Confeitaria Fina
              </button>
              <button
                type="button"
                onClick={() => setEstiloFeed("cafeteria")}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  estiloFeed === "cafeteria"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border text-foreground hover:bg-secondary"
                }`}
              >
                ☕ Cafeteria Especial
              </button>
            </div>

            {/* Colors Swatches */}
            <div className="grid grid-cols-5 gap-2 pt-2">
              {paletas[estiloFeed].map((cor) => (
                <div
                  key={cor.nome}
                  className="rounded-xl border border-border bg-background p-2 text-center space-y-1.5 hover:scale-105 transition-transform"
                >
                  <div
                    className="mx-auto h-10 w-10 rounded-full shadow-inner border border-black/10"
                    style={{ backgroundColor: cor.hex }}
                  />
                  <div>
                    <span className="block text-[10px] font-bold truncate text-foreground">{cor.nome}</span>
                    <span className="block text-[9px] font-mono text-muted-foreground uppercase">{cor.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bio & Profile Customizer with AI */}
          <div className="rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-warm)] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wand2 className="h-5 w-5 text-primary" />
                <div>
                  <h4 className="text-base font-bold text-primary">Personalizador de Perfil & Bio com IA</h4>
                  <p className="text-xs text-muted-foreground">
                    Edite ou gere textos otimizados para converter visitantes em clientes
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGerarBioComIA}
                className="flex items-center gap-1 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 px-3 py-1 text-xs font-bold transition-colors shadow-xs"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Gerar Bio com IA</span>
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Nome no Perfil:</label>
                <input
                  value={nomePerfil}
                  onChange={(e) => setNomePerfil(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Categoria:</label>
                <input
                  value={categoriaPerfil}
                  onChange={(e) => setCategoriaPerfil(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold">Texto da Biografia (Bio do Instagram):</label>
                  <button
                    type="button"
                    onClick={handleCopiarBio}
                    className="flex items-center gap-1 text-[11px] font-bold text-primary hover:underline"
                  >
                    {copiadoBio ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copiadoBio ? "Copiado!" : "Copiar para o Instagram"}</span>
                  </button>
                </div>
                <textarea
                  value={bioTexto}
                  onChange={(e) => setBioTexto(e.target.value)}
                  rows={5}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs leading-relaxed"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MODAL DETALHE DO POST: LEITURA COMPLETA DA LEGENDA */}
      {/* ============================================================ */}
      {postModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase text-primary tracking-wider">
                  Post do Instagram ({postModal.data})
                </span>
                <h4 className="text-base font-bold text-foreground">{postModal.titulo}</h4>
              </div>
              <button
                type="button"
                onClick={() => setPostModal(null)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <img
                src={postModal.img}
                alt={postModal.titulo}
                className="h-48 w-full rounded-xl object-cover border border-border shadow-sm"
              />

              <div className="rounded-xl bg-secondary/50 p-4 space-y-2 border border-border/80">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary">Legenda Publicada:</span>
                  <button
                    type="button"
                    onClick={() => handleCopiarLegenda(postModal.legendaCompleta)}
                    className="flex items-center gap-1 text-[11px] font-bold text-primary hover:underline"
                  >
                    <Copy className="h-3 w-3" />
                    <span>Copiar Legenda</span>
                  </button>
                </div>
                <p className="text-xs text-foreground/90 whitespace-pre-line leading-relaxed">
                  {postModal.legendaCompleta}
                </p>
                <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400 pt-1">
                  {postModal.hashtags}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
                <span>Engajamento: ❤️ {postModal.curtidas} curtidas · 💬 {postModal.comentarios} comentários</span>
                <span className="text-emerald-600 font-bold">✓ Já Publicado</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => setPostModal(null)}
                className="rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground shadow"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
