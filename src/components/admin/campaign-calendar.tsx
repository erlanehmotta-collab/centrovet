import { useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  Plus,
  Trash2,
  Instagram,
  Globe,
  Share2,
  Send,
  Zap,
  TrendingUp,
  MessageCircle,
  Smartphone,
  Eye,
  Tag,
  Gift,
  Flame,
  Award,
  Wand2,
  Copy,
  Check,
  Edit3,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

export type ScheduledCampaign = {
  id: string;
  titulo: string;
  descricao: string;
  imagem: string;
  dataAgendada: string; // YYYY-MM-DD
  horario: string; // HH:MM
  canais: {
    site: boolean;
    instagram: boolean;
    stories: boolean;
    whatsapp: boolean;
  };
  recorrencia: "unica" | "semanal" | "mensal" | "sazonal";
  status: "agendado" | "concluido" | "rascunho";
  desconto?: number;
  cupom?: string;
  meta: string;
  copyInstagram: string;
  copySiteBanner: string;
  copyWhatsapp: string;
  gatilhoMental: string;
};

const INITIAL_CAMPAIGNS: ScheduledCampaign[] = [
  {
    id: "camp-1",
    titulo: "Campanha de Vacinação V10 + Antirrábica 💉",
    descricao: "Prevenção das principais doenças caninas com vacinas importadas e avaliação médica prévia gratuita.",
    imagem: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80",
    dataAgendada: new Date().toISOString().split("T")[0],
    horario: "09:00",
    canais: { site: true, instagram: true, stories: true, whatsapp: true },
    recorrencia: "semanal",
    status: "agendado",
    desconto: 15,
    cupom: "VACINA15",
    meta: "Aumentar a imunização preventiva dos pets em Janaúba e região",
    copyInstagram: "Proteja seu melhor amigo com vacinas importadas de alta eficácia! 🐾💉 Carteirinha em dia é sinônimo de vida longa e feliz. Use o cupom VACINA15 para 15% OFF!",
    copySiteBanner: "💉 Mês da Vacinação: Agende V10 + Antirrábica com 15% OFF usando o cupom VACINA15.",
    copyWhatsapp: "Olá! 🐾 A carteirinha de vacinação do seu pet está em dia? No CentroVet Cuidado Animal, estamos com 15% de desconto nas vacinas essenciais com o cupom *VACINA15*.",
    gatilhoMental: "Amor, Responsabilidade & Prevenção",
  },
  {
    id: "camp-2",
    titulo: "Sábado de Spa Pet & Ozonioterapia 🛁",
    descricao: "Banho terapêutico relaxante que trata dermatites, hidrata a pele e restaura o brilho dos pelos.",
    imagem: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80",
    dataAgendada: new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0],
    horario: "08:30",
    canais: { site: true, instagram: true, stories: true, whatsapp: true },
    recorrencia: "semanal",
    status: "agendado",
    desconto: 20,
    cupom: "SPAOZONIO",
    meta: "Preencher a grade de agendamentos de banho e tosa para o fim de semana",
    copyInstagram: "Seu pet merece esse carinho! 🛁✨ Banho com ozonioterapia, tosa na tesoura e produtos hipoalergênicos de alta qualidade. Agende no WhatsApp com o cupom SPAOZONIO!",
    copySiteBanner: "🛁 Spa Pet Especial: 20% OFF no Banho com Ozônio com o cupom SPAOZONIO.",
    copyWhatsapp: "Que tal deixar seu pet cheiroso e relaxado para o fim de semana? Garanta uma das últimas vagas de banho e tosa na CentroVet com 20% OFF usando o cupom *SPAOZONIO*!",
    gatilhoMental: "Bem-Estar, Carinho & Exclusividade",
  },
  {
    id: "camp-3",
    titulo: "Checkup Preventivo & Atendimento Cat Friendly 🐱",
    descricao: "Consultório exclusivo para felinos sem estresse com avaliação física e exames rápidos.",
    imagem: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    dataAgendada: new Date(Date.now() + 86400000 * 4).toISOString().split("T")[0],
    horario: "10:00",
    canais: { site: true, instagram: true, stories: true, whatsapp: true },
    recorrencia: "mensal",
    status: "agendado",
    desconto: 10,
    cupom: "GATINHO10",
    meta: "Conscientizar tutores de felinos sobre a importância de consultas de rotina",
    copyInstagram: "Gatos precisam de cuidado especializado e ambiente calmo! 🐱 No CentroVet, temos protocolo Cat Friendly para seu gatinho se sentir seguro. Use o cupom GATINHO10!",
    copySiteBanner: "🐱 Mês do Gato: Checkup Felino com 10% OFF usando o cupom GATINHO10.",
    copyWhatsapp: "Olá tutor de gatinho! Sabia que a saúde preventiva dos felinos previne doenças renais silenciosas? Agende a consulta com 10% de desconto usando o cupom *GATINHO10*!",
    gatilhoMental: "Cuidado Especializado & Segurança",
  },
];

const IMAGENS_DISPONIVEIS = [
  { label: "Vacinação Pet", img: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80" },
  { label: "Spa & Banho", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80" },
  { label: "Gatinhos", img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80" },
  { label: "Veterinária & Pet", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80" },
];

const STORAGE_KEY = "centrovet.admin.scheduled_campaigns.v1";

export function CampaignCalendar({
  onSelectCampaignForPost,
}: {
  onSelectCampaignForPost: (campaign: ScheduledCampaign) => void;
}) {
  const [campaigns, setCampaigns] = useState<ScheduledCampaign[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // fallback
        }
      }
    }
    return INITIAL_CAMPAIGNS;
  });

  const [campanhaAtiva, setCampanhaAtiva] = useState<ScheduledCampaign>(campaigns[0] || INITIAL_CAMPAIGNS[0]);
  const [visualizadorCanal, setVisualizadorCanal] = useState<"story" | "site" | "whatsapp">("story");
  const [modalNovo, setModalNovo] = useState(false);
  const [modalEdicaoRapida, setModalEdicaoRapida] = useState<{
    tipo: "titulo" | "copy" | "desconto" | "imagem" | "horario";
    aberto: boolean;
  }>({ tipo: "titulo", aberto: false });
  const [copiado, setCopiado] = useState(false);

  // Form State
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState<string>(paes);
  const [dataAgendada, setDataAgendada] = useState(new Date().toISOString().split("T")[0]);
  const [horario, setHorario] = useState("16:00");
  const [canais, setCanais] = useState({ site: true, instagram: true, stories: true, whatsapp: true });
  const [recorrencia, setRecorrencia] = useState<ScheduledCampaign["recorrencia"]>("semanal");
  const [desconto, setDesconto] = useState(10);
  const [cupom, setCupom] = useState("DOCE10");
  const [meta, setMeta] = useState("Aumentar vendas e fluxo de clientes no balcão");
  const [gatilhoMental, setGatilhoMental] = useState("Sensorial & Urgência de Fornada");

  const salvarCampanhas = (novas: ScheduledCampaign[]) => {
    setCampaigns(novas);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(novas));
    }
  };

  const atualizarCampanhaAtiva = (campos: Partial<ScheduledCampaign>) => {
    const atualizada = { ...campanhaAtiva, ...campos };
    setCampanhaAtiva(atualizada);
    const listaAtualizada = campaigns.map((c) => (c.id === atualizada.id ? atualizada : c));
    salvarCampanhas(listaAtualizada);
    toast.success("Alteração salva na visualização!");
  };

  const handleCriarCampanha = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim()) {
      toast.error("Informe o título da campanha.");
      return;
    }

    const nova: ScheduledCampaign = {
      id: `camp-${Date.now()}`,
      titulo: titulo.trim(),
      descricao: descricao.trim() || "Campanha criada via Central de Marketing com IA.",
      imagem,
      dataAgendada,
      horario,
      canais,
      recorrencia,
      status: "agendado",
      desconto: desconto > 0 ? desconto : undefined,
      cupom: cupom.trim() ? cupom.trim().toUpperCase() : undefined,
      meta,
      gatilhoMental,
      copyInstagram: `${titulo} no CentroVet Cuidado Animal! 🐾 Cuidado veterinário humanizado e carinho de verdade para o seu pet. ${
        desconto > 0 ? `Ganhe ${desconto}% OFF com o cupom ${cupom.toUpperCase()}!` : ""
      } #centrovet #cuidadoanimal #clinicaveterinaria #saudepet #janauba`,
      copySiteBanner: `${titulo}: ${desconto > 0 ? `Aproveite ${desconto}% OFF usando o cupom ${cupom.toUpperCase()}` : "Confira os cuidados preventivos para seu pet!"}`,
      copyWhatsapp: `Olá! Temos uma novidade especial no CentroVet Cuidado Animal: ${titulo}! ${
        desconto > 0 ? `Aproveite seu desconto de ${desconto}% com o cupom *${cupom.toUpperCase()}*.` : ""
      }`,
    };

    salvarCampanhas([nova, ...campaigns]);
    setCampanhaAtiva(nova);
    toast.success("Campanha de marketing veterinário agendada com sucesso!");
    setModalNovo(false);
    setTitulo("");
    setDescricao("");
  };

  const handleRemoverCampanha = (id: string) => {
    const filtradas = campaigns.filter((c) => c.id !== id);
    salvarCampanhas(filtradas);
    if (campanhaAtiva.id === id && filtradas.length > 0) {
      setCampanhaAtiva(filtradas[0]);
    }
    toast.success("Campanha removida.");
  };

  const handleGerarEstrategiaComIA = () => {
    const hoje = new Date();
    const novasGeradas: ScheduledCampaign[] = [
      {
        id: `ia-${Date.now()}-1`,
        titulo: "Quarta da Prevenção: Vermifugação & Antipulgas 💊",
        descricao: "Promoção preventiva no meio da semana para orientar tutores sobre a proteção contra parasitas.",
        imagem: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80",
        dataAgendada: new Date(hoje.getTime() + 86400000 * 2).toISOString().split("T")[0],
        horario: "10:30",
        canais: { site: true, instagram: true, stories: true, whatsapp: true },
        recorrencia: "semanal",
        status: "agendado",
        desconto: 15,
        cupom: "PREVENCAO15",
        meta: "Aumentar a venda de preventivos e consultas de rotina na quarta-feira",
        copyInstagram: "Proteja seu melhor amigo de pulgas, carrapatos e vermes! 🐾💊 Quarta-feira é dia de prevenção no CentroVet com 15% OFF nos principais antiparasitários com o cupom PREVENCAO15!",
        copySiteBanner: "💊 Quarta da Prevenção: 15% OFF em vermífugos e antipulgas com o cupom PREVENCAO15.",
        copyWhatsapp: "Olá tutor! Seu pet está protegido contra pulgas e parasitas? Aproveite o cupom *PREVENCAO15* para retirar o combo preventivo com 15% OFF no CentroVet!",
        gatilhoMental: "Cuidado Proativo & Amor ao Pet",
      },
      {
        id: `ia-${Date.now()}-2`,
        titulo: "Sexta do Spa: Banho Hidratante & Ozonioterapia 🛁",
        descricao: "Campanha para preencher os horários de banho e estética animal antes do fim de semana.",
        imagem: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80",
        dataAgendada: new Date(hoje.getTime() + 86400000 * 4).toISOString().split("T")[0],
        horario: "14:00",
        canais: { site: true, instagram: true, stories: true, whatsapp: true },
        recorrencia: "semanal",
        status: "agendado",
        desconto: 20,
        cupom: "SPASEXTA20",
        meta: "Esgotar as vagas de estética animal para sexta e sábado",
        copyInstagram: "Fim de semana chegando e seu pet merece ficar limpinho, perfumado e relaxado! 🛁✨ Ganhe 20% OFF no pacote de banho + hidratação com o cupom SPASEXTA20.",
        copySiteBanner: "🛁 Sexta do Spa Pet: 20% OFF no banho com o cupom SPASEXTA20.",
        copyWhatsapp: "Seu pet merece um banho relaxante com ozonioterapia para o fim de semana! Agende hoje mesmo com 20% de desconto pelo cupom *SPASEXTA20*.",
        gatilhoMental: "Carinho, Higiene & Bem-Estar",
      },
      {
        id: `ia-${Date.now()}-3`,
        titulo: "Campanha de Castração Segura & Conscientização 🏥",
        descricao: "Campanha informativa sobre os benefícios da castração preventiva contra tumores e fugas.",
        imagem: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
        dataAgendada: new Date(hoje.getTime() + 86400000 * 6).toISOString().split("T")[0],
        horario: "11:00",
        canais: { site: true, instagram: true, stories: true, whatsapp: true },
        recorrencia: "mensal",
        status: "agendado",
        desconto: 10,
        cupom: "CASTRAPET10",
        meta: "Incentivar cirurgias eletivas preventivas com exames pré-operatórios completos",
        copyInstagram: "Castrar é um ato de amor e longevidade! ❤️ No CentroVet, contamos com centro cirúrgico completo e anestesia inalatória segura. Agende a avaliação com 10% OFF usando CASTRAPET10.",
        copySiteBanner: "🏥 Castração Segura: Avaliação pré-operatória com 10% OFF usando CASTRAPET10.",
        copyWhatsapp: "Sabia que a castração previne doenças graves e aumenta a expectativa de vida do seu pet? Fale com nossos veterinários e tire suas dúvidas com 10% OFF no cupom *CASTRAPET10*.",
        gatilhoMental: "Longevidade, Segurança & Medicina Preventiva",
      },
    ];

    const atualizadas = [...novasGeradas, ...campaigns];
    salvarCampanhas(atualizadas);
    setCampanhaAtiva(novasGeradas[0]);
    toast.success("Plano estratégico de 3 campanhas veterinárias gerado pela IA com sucesso!");
  };

  const handleCopiarTexto = (texto: string) => {
    navigator.clipboard.writeText(texto);
    setCopiado(true);
    toast.success("Texto da campanha copiado para a área de transferência!");
    setTimeout(() => setCopiado(false), 2000);
  };

  // Calendar calculations
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner with AI Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-warm)]">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-bold text-primary">Central de Marketing & Campanhas com IA</h3>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Crie campanhas estratégicas com visualizador interativo em tempo real. Clique em qualquer texto, foto ou cupom para editar na hora!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleGerarEstrategiaComIA}
            className="flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/30 px-4 py-2 text-xs font-bold text-primary hover:bg-primary/20 transition-all shadow-xs"
          >
            <Wand2 className="h-4 w-4" />
            <span>✨ Gerar 3 Campanhas Prontas com IA</span>
          </button>

          <button
            type="button"
            onClick={() => setModalNovo(true)}
            className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow hover:opacity-90 transition-opacity"
          >
            <Plus className="h-4 w-4" />
            <span>Criar Nova Campanha</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid: Left = Visualizador Próprio da Campanha / Right = Calendário & Fila */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        
        {/* ============================================================ */}
        {/* VISUALIZADOR PRÓPRIO DA CAMPANHA (Live Click-to-Edit Mockup Sticky) */}
        {/* ============================================================ */}
        <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24 lg:self-start max-h-[calc(100vh-7rem)] overflow-y-auto scrollbar-none pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-primary" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Visualizador Próprio Interativo
              </span>
            </div>

            {/* Viewer Channel Switcher */}
            <div className="flex rounded-full border border-border bg-background p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setVisualizadorCanal("story")}
                className={`flex items-center gap-1 rounded-full px-3 py-1 text-[11px] transition-all ${
                  visualizadorCanal === "story"
                    ? "bg-primary text-primary-foreground shadow-sm font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Smartphone className="h-3 w-3" />
                <span>Story / Reels</span>
              </button>

              <button
                type="button"
                onClick={() => setVisualizadorCanal("site")}
                className={`flex items-center gap-1 rounded-full px-3 py-1 text-[11px] transition-all ${
                  visualizadorCanal === "site"
                    ? "bg-primary text-primary-foreground shadow-sm font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Globe className="h-3 w-3" />
                <span>Banner do Site</span>
              </button>

              <button
                type="button"
                onClick={() => setVisualizadorCanal("whatsapp")}
                className={`flex items-center gap-1 rounded-full px-3 py-1 text-[11px] transition-all ${
                  visualizadorCanal === "whatsapp"
                    ? "bg-emerald-600 text-white shadow-sm font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <MessageCircle className="h-3 w-3" />
                <span>WhatsApp VIP</span>
              </button>
            </div>
          </div>

          {/* Active Campaign Header Details with Click-to-Edit Badges */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                {/* Gatilho Mental Badge */}
                <button
                  type="button"
                  onClick={() => setModalEdicaoRapida({ tipo: "copy", aberto: true })}
                  className="group inline-flex items-center gap-1 rounded-full bg-primary/20 text-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1 hover:bg-primary/30 transition-colors"
                  title="Clique para editar estratégia"
                >
                  <span>{campanhaAtiva.gatilhoMental || "Estratégia de Marketing"}</span>
                  <Edit3 className="h-2.5 w-2.5 opacity-70 group-hover:opacity-100" />
                </button>

                {/* Clickable Title */}
                <h4
                  onClick={() => setModalEdicaoRapida({ tipo: "titulo", aberto: true })}
                  className="text-base font-bold text-foreground hover:text-primary cursor-pointer flex items-center gap-1.5 transition-colors group"
                  title="Clique para editar o título"
                >
                  <span>{campanhaAtiva.titulo}</span>
                  <Edit3 className="h-3 w-3 opacity-40 group-hover:opacity-100 text-primary shrink-0" />
                </h4>

                <p
                  onClick={() => setModalEdicaoRapida({ tipo: "copy", aberto: true })}
                  className="text-xs text-muted-foreground mt-0.5 hover:text-foreground cursor-pointer transition-colors"
                  title="Clique para editar a descrição"
                >
                  {campanhaAtiva.descricao}
                </p>
              </div>

              {/* Clickable Discount & Cupom */}
              <div
                onClick={() => setModalEdicaoRapida({ tipo: "desconto", aberto: true })}
                className="text-right shrink-0 cursor-pointer p-1 rounded-lg hover:bg-rose-500/10 transition-colors group"
                title="Clique para alterar desconto ou cupom"
              >
                {campanhaAtiva.desconto ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 text-white px-2.5 py-1 text-xs font-black shadow-sm group-hover:scale-105 transition-transform">
                    <span>-{campanhaAtiva.desconto}% OFF</span>
                    <Edit3 className="h-3 w-3" />
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-primary underline">+ Adicionar Cupom</span>
                )}
                {campanhaAtiva.cupom && (
                  <span className="block text-[10px] font-mono font-bold text-muted-foreground mt-1">
                    CUPOM: {campanhaAtiva.cupom}
                  </span>
                )}
              </div>
            </div>

            {/* Bottom bar of active campaign card */}
            <div className="flex flex-wrap items-center justify-between text-xs text-muted-foreground pt-2 border-t border-primary/10 gap-2">
              <button
                type="button"
                onClick={() => setModalEdicaoRapida({ tipo: "horario", aberto: true })}
                className="flex items-center gap-1 font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                title="Clique para alterar data e horário de disparo"
              >
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span>{campanhaAtiva.dataAgendada} às {campanhaAtiva.horario}</span>
                <Edit3 className="h-2.5 w-2.5 opacity-60 ml-0.5" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModalEdicaoRapida({ tipo: "imagem", aberto: true })}
                  className="flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground hover:bg-secondary transition-colors"
                  title="Trocar imagem da campanha"
                >
                  <ImageIcon className="h-3 w-3 text-primary" />
                  <span>Trocar Foto</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectCampaignForPost(campanhaAtiva)}
                  className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-primary-foreground shadow hover:opacity-90 transition-opacity"
                >
                  <Zap className="h-3 w-3" />
                  <span>Publicar no Criador</span>
                </button>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-muted-foreground bg-secondary/50 rounded-lg p-2 flex items-center justify-between">
            <span className="flex items-center gap-1 font-medium">
              💡 <strong>Dica Interativa:</strong> Clique em qualquer texto, foto ou desconto abaixo para editar na hora!
            </span>
          </div>

          {/* ============================================================ */}
          {/* 1. MOCKUP DO INSTAGRAM STORY / REELS (CLICKABLE) */}
          {/* ============================================================ */}
          {visualizadorCanal === "story" && (
            <div className="relative mx-auto w-full max-w-[320px] rounded-[38px] border-[6px] border-neutral-900 bg-neutral-950 p-2 shadow-2xl overflow-hidden aspect-[9/16] flex flex-col justify-between text-white group">
              {/* Smartphone Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 h-4 w-28 bg-neutral-900 rounded-full z-20" />
              
              {/* Clickable Background Media */}
              <img
                src={campanhaAtiva.imagem}
                alt={campanhaAtiva.titulo}
                onClick={() => setModalEdicaoRapida({ tipo: "imagem", aberto: true })}
                className="absolute inset-0 h-full w-full object-cover brightness-[0.75] cursor-pointer group-hover:brightness-[0.85] transition-all"
                title="Clique na foto para trocar a imagem"
              />

              {/* Trocar Foto Floating Badge on Hover */}
              <button
                type="button"
                onClick={() => setModalEdicaoRapida({ tipo: "imagem", aberto: true })}
                className="absolute top-16 right-4 z-20 rounded-full bg-black/70 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-white flex items-center gap-1 hover:bg-primary transition-colors"
              >
                <ImageIcon className="h-3 w-3" />
                <span>Trocar Foto</span>
              </button>

              {/* Story Top Progress Bar & Profile */}
              <div className="relative z-10 pt-4 px-2 space-y-2">
                <div className="h-1 w-full bg-white/40 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-white rounded-full animate-pulse" />
                </div>

                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full border-2 border-primary bg-primary/20 flex items-center justify-center font-bold text-xs text-white">
                    PDS
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white drop-shadow">panificadocesabor</span>
                    <span className="block text-[9px] text-white/80">Campanha Programada</span>
                  </div>
                </div>
              </div>

              {/* Story Interactive Clickable Stickers & Overlay */}
              <div className="relative z-10 p-4 space-y-3">
                {/* Floating Discount Sticker (Clickable) */}
                {campanhaAtiva.desconto && (
                  <div
                    onClick={() => setModalEdicaoRapida({ tipo: "desconto", aberto: true })}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 text-neutral-950 px-3 py-1.5 text-xs font-black shadow-lg animate-bounce cursor-pointer hover:bg-amber-400 transition-colors"
                    title="Clique para editar desconto ou cupom"
                  >
                    <Flame className="h-4 w-4 text-rose-700" />
                    <span>{campanhaAtiva.desconto}% OFF · CUPOM: {campanhaAtiva.cupom}</span>
                    <Edit3 className="h-3 w-3 ml-1 opacity-70" />
                  </div>
                )}

                {/* Campaign Headline (Clickable) */}
                <div
                  onClick={() => setModalEdicaoRapida({ tipo: "copy", aberto: true })}
                  className="rounded-xl bg-black/70 backdrop-blur-md p-3.5 border border-white/20 shadow-xl space-y-1.5 cursor-pointer hover:border-primary transition-all group/box"
                  title="Clique para editar o texto da campanha no Story"
                >
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-sm text-amber-300 drop-shadow flex items-center gap-1">
                      <span>{campanhaAtiva.titulo}</span>
                      <Edit3 className="h-3 w-3 opacity-60 group-hover/box:opacity-100" />
                    </h5>
                  </div>
                  <p className="text-[11px] text-white/95 leading-snug line-clamp-3">
                    {campanhaAtiva.copyInstagram}
                  </p>
                </div>

                {/* Direct Message mockup */}
                <div className="flex items-center gap-2 rounded-full border border-white/40 bg-white/20 backdrop-blur-sm px-4 py-2 text-xs text-white/90">
                  <span className="flex-1 text-[11px]">Enviar mensagem ou pedir no balcão...</span>
                  <Send className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* 2. MOCKUP DO BANNER DO SITE (CLICKABLE) */}
          {/* ============================================================ */}
          {visualizadorCanal === "site" && (
            <div className="rounded-2xl border border-border bg-card shadow-lg overflow-hidden space-y-4">
              <div className="bg-primary/10 border-b border-primary/20 px-4 py-2.5 flex items-center justify-between text-xs font-bold text-primary">
                <span className="flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-rose-600 animate-pulse" />
                  <span>Destaque Promocional no Topo da Loja</span>
                </span>
                <span className="text-[10px] bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                  Ao Vivo no Site
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {/* Clickable Image */}
                  <div
                    onClick={() => setModalEdicaoRapida({ tipo: "imagem", aberto: true })}
                    className="relative cursor-pointer group shrink-0"
                    title="Clique para trocar a imagem do banner"
                  >
                    <img
                      src={campanhaAtiva.imagem}
                      alt={campanhaAtiva.titulo}
                      className="h-28 w-28 sm:h-32 sm:w-32 rounded-xl object-cover border border-border shadow group-hover:opacity-80 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 rounded-xl transition-opacity text-white text-xs font-bold">
                      Trocar Foto
                    </div>
                  </div>

                  <div className="space-y-2 text-center sm:text-left min-w-0 flex-1">
                    <span className="inline-block text-[11px] font-bold text-primary uppercase tracking-wider">
                      Oferta Exclusiva CentroVet
                    </span>

                    {/* Clickable Title */}
                    <h5
                      onClick={() => setModalEdicaoRapida({ tipo: "titulo", aberto: true })}
                      className="text-base font-bold text-foreground hover:text-primary cursor-pointer transition-colors flex items-center gap-1.5 justify-center sm:justify-start"
                      title="Clique para editar o título"
                    >
                      <span>{campanhaAtiva.titulo}</span>
                      <Edit3 className="h-3.5 w-3.5 text-muted-foreground" />
                    </h5>

                    {/* Clickable Banner Text */}
                    <p
                      onClick={() => setModalEdicaoRapida({ tipo: "copy", aberto: true })}
                      className="text-xs text-muted-foreground leading-relaxed hover:text-foreground cursor-pointer transition-colors"
                      title="Clique para editar o texto do banner"
                    >
                      {campanhaAtiva.copySiteBanner}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1 justify-center sm:justify-start">
                      {campanhaAtiva.cupom && (
                        <div
                          onClick={() => setModalEdicaoRapida({ tipo: "desconto", aberto: true })}
                          className="flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-mono font-bold text-primary cursor-pointer hover:bg-primary/20 transition-colors"
                          title="Clique para editar o cupom"
                        >
                          <Tag className="h-3.5 w-3.5" />
                          <span>{campanhaAtiva.cupom}</span>
                          <Edit3 className="h-2.5 w-2.5 opacity-60" />
                        </div>
                      )}
                      <button
                        type="button"
                        className="rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground shadow"
                      >
                        Agendar no WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* 3. MOCKUP DE WHATSAPP / MENSAGEM VIP (CLICKABLE) */}
          {/* ============================================================ */}
          {visualizadorCanal === "whatsapp" && (
            <div className="rounded-2xl border border-emerald-600/30 bg-[#0b141a] text-white p-4 shadow-xl space-y-3 font-sans">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-xs text-white">
                    CV
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-white">CentroVet Cuidado Animal VIP</span>
                    <span className="block text-[10px] text-emerald-400">Disparo de WhatsApp Programado</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopiarTexto(campanhaAtiva.copyWhatsapp)}
                  className="flex items-center gap-1 rounded-full bg-emerald-600 hover:bg-emerald-500 px-3 py-1 text-[11px] font-bold text-white transition-colors"
                >
                  {copiado ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiado ? "Copiado!" : "Copiar Mensagem"}</span>
                </button>
              </div>

              {/* Clickable WhatsApp Balloon Message */}
              <div
                onClick={() => setModalEdicaoRapida({ tipo: "copy", aberto: true })}
                className="max-w-[88%] rounded-2xl rounded-tl-none bg-[#005c4b] p-3 text-xs text-white space-y-2 shadow-md cursor-pointer hover:bg-[#006e5a] transition-colors group/wpp"
                title="Clique no balão para editar a mensagem do WhatsApp"
              >
                <div className="relative">
                  <img
                    src={campanhaAtiva.imagem}
                    alt={campanhaAtiva.titulo}
                    className="h-36 w-full rounded-lg object-cover"
                  />
                  <div className="absolute top-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-[9px] text-white flex items-center gap-1">
                    <Edit3 className="h-2.5 w-2.5" />
                    <span>Editar</span>
                  </div>
                </div>

                <p className="whitespace-pre-line leading-relaxed text-[12px]">
                  {campanhaAtiva.copyWhatsapp}
                </p>

                <div className="flex items-center justify-between text-[9px] text-white/70 pt-1 border-t border-white/10">
                  <span className="text-emerald-200">Clique para editar texto</span>
                  <span>{campanhaAtiva.horario} · Enviado via IA</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ============================================================ */}
        {/* RIGHT COLUMN: CALENDÁRIO VISUAL & FILA DE CAMPANHAS */}
        {/* ============================================================ */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Visual Month Calendar */}
          <div className="rounded-[var(--radius)] border border-border bg-card p-5 shadow-[var(--shadow-warm)] space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-primary flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                <span>{monthNames[currentMonth]} {currentYear}</span>
              </h4>
              <span className="text-[11px] font-semibold text-muted-foreground">
                {campaigns.length} campanhas programadas
              </span>
            </div>

            {/* Days of week header */}
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-muted-foreground">
              <span>DOM</span>
              <span>SEG</span>
              <span>TER</span>
              <span>QUA</span>
              <span>QUI</span>
              <span>SEX</span>
              <span>SÁB</span>
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} className="h-12 rounded-lg bg-muted/20 opacity-40" />
              ))}

              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const dayCampaigns = campaigns.filter((c) => c.dataAgendada === dateStr);
                const isActive = campanhaAtiva.dataAgendada === dateStr;
                const isToday = day === new Date().getDate();

                return (
                  <button
                    key={dateStr}
                    type="button"
                    onClick={() => {
                      if (dayCampaigns.length > 0) {
                        setCampanhaAtiva(dayCampaigns[0]);
                      }
                    }}
                    className={`h-12 rounded-lg p-1 text-left flex flex-col justify-between border transition-all ${
                      isActive
                        ? "border-primary bg-primary/10 ring-2 ring-primary/30"
                        : isToday
                        ? "border-amber-400/80 bg-amber-500/5"
                        : "border-border/60 bg-background hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-bold ${
                          isToday ? "text-amber-600 dark:text-amber-400" : "text-foreground"
                        }`}
                      >
                        {day}
                      </span>
                      {dayCampaigns.length > 0 && (
                        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground">
                          {dayCampaigns.length}
                        </span>
                      )}
                    </div>

                    {dayCampaigns.length > 0 && (
                      <div className="h-1.5 w-full rounded-full bg-primary/70" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* List of Scheduled Campaigns */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-primary flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Fila de Campanhas Agendadas</span>
              </h4>
              <span className="text-xs font-semibold text-muted-foreground">
                Clique para abrir no visualizador
              </span>
            </div>

            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {campaigns.map((c) => {
                const isCurrent = campanhaAtiva.id === c.id;
                return (
                  <div
                    key={c.id}
                    onClick={() => setCampanhaAtiva(c)}
                    className={`cursor-pointer rounded-xl border p-3.5 shadow-sm transition-all space-y-2 ${
                      isCurrent
                        ? "border-primary bg-primary/10 shadow-md ring-1 ring-primary/30"
                        : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={c.imagem}
                          alt={c.titulo}
                          className="h-10 w-10 rounded-lg object-cover shrink-0 border border-border"
                        />
                        <div className="min-w-0">
                          <h5 className="font-bold text-xs text-foreground truncate">{c.titulo}</h5>
                          <span className="block text-[10px] text-muted-foreground truncate">
                            {c.meta}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {c.desconto && (
                          <span className="rounded-full bg-rose-100 dark:bg-rose-950 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300">
                            -{c.desconto}%
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoverCampanha(c.id);
                          }}
                          className="text-muted-foreground hover:text-destructive p-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-border/40 text-[10px] text-muted-foreground">
                      <span className="font-semibold text-primary">
                        📅 {c.dataAgendada} às {c.horario}
                      </span>
                      <span className="flex items-center gap-1 text-xs">
                        {c.canais.instagram && <Instagram className="h-3 w-3 text-rose-600" />}
                        {c.canais.site && <Globe className="h-3 w-3 text-emerald-600" />}
                        {c.canais.whatsapp && <MessageCircle className="h-3 w-3 text-green-500" />}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MODAL DE EDIÇÃO RÁPIDA INLINE (CLICK-TO-EDIT) */}
      {/* ============================================================ */}
      {modalEdicaoRapida.aberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h4 className="text-sm font-bold text-primary flex items-center gap-1.5">
                <Edit3 className="h-4 w-4" />
                <span>
                  {modalEdicaoRapida.tipo === "titulo" && "Editar Título da Campanha"}
                  {modalEdicaoRapida.tipo === "copy" && "Editar Textos da Campanha (IA)"}
                  {modalEdicaoRapida.tipo === "desconto" && "Editar Desconto & Cupom"}
                  {modalEdicaoRapida.tipo === "imagem" && "Escolher Imagem de Destaque"}
                  {modalEdicaoRapida.tipo === "horario" && "Alterar Data e Horário de Disparo"}
                </span>
              </h4>
              <button
                type="button"
                onClick={() => setModalEdicaoRapida({ ...modalEdicaoRapida, aberto: false })}
                className="text-muted-foreground hover:text-foreground text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* 1. TÍTULO */}
            {modalEdicaoRapida.tipo === "titulo" && (
              <div className="space-y-3">
                <label className="block text-xs font-bold">Título da Campanha:</label>
                <input
                  value={campanhaAtiva.titulo}
                  onChange={(e) => atualizarCampanhaAtiva({ titulo: e.target.value })}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-primary/40 focus:outline-none"
                />
              </div>
            )}

            {/* 2. COPY MULTICANAL */}
            {modalEdicaoRapida.tipo === "copy" && (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">Texto para o Story / Instagram:</label>
                  <textarea
                    value={campanhaAtiva.copyInstagram}
                    onChange={(e) => atualizarCampanhaAtiva({ copyInstagram: e.target.value })}
                    rows={3}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Texto do Banner do Site:</label>
                  <input
                    value={campanhaAtiva.copySiteBanner}
                    onChange={(e) => atualizarCampanhaAtiva({ copySiteBanner: e.target.value })}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Mensagem de WhatsApp VIP:</label>
                  <textarea
                    value={campanhaAtiva.copyWhatsapp}
                    onChange={(e) => atualizarCampanhaAtiva({ copyWhatsapp: e.target.value })}
                    rows={3}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-mono"
                  />
                </div>
              </div>
            )}

            {/* 3. DESCONTO & CUPOM */}
            {modalEdicaoRapida.tipo === "desconto" && (
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">Desconto (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={90}
                    value={campanhaAtiva.desconto || ""}
                    placeholder="Ex: 15"
                    onChange={(e) =>
                      atualizarCampanhaAtiva({ desconto: e.target.value ? Number(e.target.value) : undefined })
                    }
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Código do Cupom</label>
                  <input
                    value={campanhaAtiva.cupom || ""}
                    placeholder="Ex: PROMO15"
                    onChange={(e) => atualizarCampanhaAtiva({ cupom: e.target.value.toUpperCase() })}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-mono uppercase"
                  />
                </div>
              </div>
            )}

            {/* 4. IMAGEM */}
            {modalEdicaoRapida.tipo === "imagem" && (
              <div className="space-y-2">
                <span className="block text-xs font-bold">Selecione uma imagem da padaria:</span>
                <div className="grid grid-cols-2 gap-2">
                  {IMAGENS_DISPONIVEIS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        atualizarCampanhaAtiva({ imagem: item.img });
                        setModalEdicaoRapida({ ...modalEdicaoRapida, aberto: false });
                      }}
                      className={`relative rounded-xl border p-1.5 text-left transition-all ${
                        campanhaAtiva.imagem === item.img
                          ? "border-primary bg-primary/10 ring-2 ring-primary/40"
                          : "border-border hover:border-primary/40 bg-background"
                      }`}
                    >
                      <img src={item.img} alt={item.label} className="h-16 w-full object-cover rounded-lg" />
                      <span className="block text-[11px] font-bold text-center mt-1 truncate">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 5. HORÁRIO E DATA */}
            {modalEdicaoRapida.tipo === "horario" && (
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">Data de Disparo</label>
                  <input
                    type="date"
                    value={campanhaAtiva.dataAgendada}
                    onChange={(e) => atualizarCampanhaAtiva({ dataAgendada: e.target.value })}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Horário</label>
                  <input
                    type="time"
                    value={campanhaAtiva.horario}
                    onChange={(e) => atualizarCampanhaAtiva({ horario: e.target.value })}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold"
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2 border-t border-border">
              <button
                type="button"
                onClick={() => setModalEdicaoRapida({ ...modalEdicaoRapida, aberto: false })}
                className="rounded-full bg-primary px-5 py-1.5 text-xs font-bold text-primary-foreground shadow"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL: CRIAR NOVA CAMPANHA FUTURA COM IA */}
      {/* ============================================================ */}
      {modalNovo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <form
            onSubmit={handleCriarCampanha}
            className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h4 className="text-base font-bold text-primary">Criar Nova Campanha de Marketing</h4>
              </div>
              <button
                type="button"
                onClick={() => setModalNovo(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Título da Campanha</label>
                <input
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ex: Fornada Quentinha das 16h 🥖 ou Festival de Doces"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-primary/40 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Gatilho Mental da IA / Objetivo</label>
                <select
                  value={gatilhoMental}
                  onChange={(e) => setGatilhoMental(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold"
                >
                  <option value="Sensorial & Urgência de Fornada">Sensorial & Urgência (Pão quentinho, café passado na hora)</option>
                  <option value="Afetividade & Família">Afetividade & Família (Bolos caseiros de fim de semana)</option>
                  <option value="Exclusividade VIP & Desconto">Exclusividade VIP (Cupons e combos limitados)</option>
                  <option value="Desejo Gourmet & Presente Nobre">Desejo Gourmet (Doces finos, brigadeiros belga)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold mb-1">Escolher Foto de Destaque da Campanha</label>
                <div className="grid grid-cols-4 gap-2">
                  {IMAGENS_DISPONIVEIS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setImagem(item.img)}
                      className={`relative rounded-xl border overflow-hidden p-1 transition-all ${
                        imagem === item.img
                          ? "border-primary ring-2 ring-primary/40"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <img src={item.img} alt={item.label} className="h-14 w-full object-cover rounded-lg" />
                      <span className="block text-[10px] font-bold text-center mt-1 truncate">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Data do Disparo</label>
                  <input
                    type="date"
                    value={dataAgendada}
                    onChange={(e) => setDataAgendada(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Horário Estratégico</label>
                  <input
                    type="time"
                    value={horario}
                    onChange={(e) => setHorario(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Desconto (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={90}
                    value={desconto === 0 ? "" : desconto}
                    placeholder="Ex: 15"
                    onChange={(e) => setDesconto(e.target.value === "" ? 0 : Number(e.target.value))}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Cupom Promocional</label>
                  <input
                    value={cupom}
                    placeholder="Ex: DOCE15"
                    onChange={(e) => setCupom(e.target.value.toUpperCase())}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-mono uppercase"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-border">
                <label className="block font-bold mb-1.5">Canais Ativos da Campanha:</label>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-1.5 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={canais.instagram}
                      onChange={(e) => setCanais((p) => ({ ...p, instagram: e.target.checked }))}
                      className="rounded border-input text-primary"
                    />
                    <span>Instagram Story/Feed</span>
                  </label>
                  <label className="flex items-center gap-1.5 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={canais.site}
                      onChange={(e) => setCanais((p) => ({ ...p, site: e.target.checked }))}
                      className="rounded border-input text-primary"
                    />
                    <span>Banner do Site</span>
                  </label>
                  <label className="flex items-center gap-1.5 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={canais.whatsapp}
                      onChange={(e) => setCanais((p) => ({ ...p, whatsapp: e.target.checked }))}
                      className="rounded border-input text-primary"
                    />
                    <span>WhatsApp VIP</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => setModalNovo(false)}
                className="rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-secondary"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground shadow hover:opacity-90"
              >
                Salvar & Agendar Campanha
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
