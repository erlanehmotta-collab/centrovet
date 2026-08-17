import { useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Instagram,
  Globe,
  Share2,
  ChevronLeft,
  ChevronRight,
  Send,
  Zap,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { SUGESTOES } from "@/lib/content/suggestions";

export type ScheduledCampaign = {
  id: string;
  titulo: string;
  descricao: string;
  dataAgendada: string; // YYYY-MM-DD
  horario: string; // HH:MM
  canais: {
    site: boolean;
    instagram: boolean;
    stories: boolean;
  };
  recorrencia: "unica" | "semanal" | "mensal" | "sazonal";
  status: "agendado" | "concluido" | "rascunho";
  desconto?: number;
  cupom?: string;
  meta: string;
};

const INITIAL_CAMPAIGNS: ScheduledCampaign[] = [
  {
    id: "camp-1",
    titulo: "Fornada Especial das 16h 🥖",
    descricao: "Post de engajamento no Instagram e destaque no site chamando os clientes para o café da tarde.",
    dataAgendada: new Date().toISOString().split("T")[0],
    horario: "15:45",
    canais: { site: true, instagram: true, stories: true },
    recorrencia: "semanal",
    status: "agendado",
    desconto: 10,
    cupom: "TARDE10",
    meta: "Aumentar fluxo no balcão no fim da tarde",
  },
  {
    id: "camp-2",
    titulo: "Festival de Bolos Caseiros no Sábado 🍰",
    descricao: "Divulgação dos sabores do fim de semana para encomendas de família.",
    dataAgendada: new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0],
    horario: "09:00",
    canais: { site: true, instagram: true, stories: true },
    recorrencia: "semanal",
    status: "agendado",
    desconto: 15,
    cupom: "SABADO15",
    meta: "Bater meta de encomendas de bolos inteiros",
  },
  {
    id: "camp-3",
    titulo: "Campanha Especial de Dia dos Namorados 💖",
    descricao: "Combo Doce Amor para dois com tortas finas e brigadeiros belga.",
    dataAgendada: "2026-06-10",
    horario: "11:30",
    canais: { site: true, instagram: true, stories: true },
    recorrencia: "sazonal",
    status: "agendado",
    desconto: 20,
    cupom: "AMOR20",
    meta: "Venda antecipada de cestas e sobremesas",
  },
];

const STORAGE_KEY = "pani.admin.scheduled_campaigns.v1";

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

  const [modalNovo, setModalNovo] = useState(false);
  const [dataSelecionada, setDataSelecionada] = useState<string>(
    new Date().toISOString().split("T")[0],
  );

  // Form state
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataAgendada, setDataAgendada] = useState(new Date().toISOString().split("T")[0]);
  const [horario, setHorario] = useState("16:00");
  const [canais, setCanais] = useState({ site: true, instagram: true, stories: true });
  const [recorrencia, setRecorrencia] = useState<ScheduledCampaign["recorrencia"]>("unica");
  const [desconto, setDesconto] = useState(0);
  const [cupom, setCupom] = useState("");
  const [meta, setMeta] = useState("Atrair clientes para o café da tarde");

  // Save to localStorage helper
  const salvarCampanhas = (novas: ScheduledCampaign[]) => {
    setCampaigns(novas);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(novas));
    }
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
      descricao: descricao.trim() || "Campanha estratégica agendada via IA.",
      dataAgendada,
      horario,
      canais,
      recorrencia,
      status: "agendado",
      desconto: desconto > 0 ? desconto : undefined,
      cupom: cupom.trim() ? cupom.trim().toUpperCase() : undefined,
      meta,
    };

    salvarCampanhas([...campaigns, nova]);
    toast.success("Campanha agendada com sucesso no calendário!");
    setModalNovo(false);
    setTitulo("");
    setDescricao("");
    setCupom("");
    setDesconto(0);
  };

  const handleRemoverCampanha = (id: string) => {
    salvarCampanhas(campaigns.filter((c) => c.id !== id));
    toast.success("Campanha removida.");
  };

  const handleGerarPlanoComAi = () => {
    const hoje = new Date();
    const novasGeradas: ScheduledCampaign[] = [
      {
        id: `ia-${Date.now()}-1`,
        titulo: "Quarta dos Pães Especiais 🥖",
        descricao: "Fornada de ciabattas e pães de fermentação natural saindo quentinhos às 16h.",
        dataAgendada: new Date(hoje.getTime() + 86400000 * 3).toISOString().split("T")[0],
        horario: "15:30",
        canais: { site: true, instagram: true, stories: true },
        recorrencia: "semanal",
        status: "agendado",
        desconto: 10,
        cupom: "PAO10",
        meta: "Fidelizar clientes no meio da semana",
      },
      {
        id: `ia-${Date.now()}-2`,
        titulo: "Sexta Doce: Bolo em Dobro 🍰",
        descricao: "Compre 1 fatia de bolo com cobertura e ganhe café expresso especial.",
        dataAgendada: new Date(hoje.getTime() + 86400000 * 5).toISOString().split("T")[0],
        horario: "14:00",
        canais: { site: true, instagram: true, stories: true },
        recorrencia: "semanal",
        status: "agendado",
        desconto: 15,
        cupom: "DOCE15",
        meta: "Aumentar ticket médio na sexta-feira",
      },
      {
        id: `ia-${Date.now()}-3`,
        titulo: "Domingo em Família: Kit Café da Manhã 🥐",
        descricao: "Pães quentinhos, mini broas e salgados artesanais para o café em família.",
        dataAgendada: new Date(hoje.getTime() + 86400000 * 7).toISOString().split("T")[0],
        horario: "07:30",
        canais: { site: true, instagram: true, stories: true },
        recorrencia: "semanal",
        status: "agendado",
        meta: "Esgotar fornadas matinais de domingo",
      },
    ];

    salvarCampanhas([...campaigns, ...novasGeradas]);
    toast.success("Plano de 3 campanhas automáticas gerado pela IA para o mês!");
  };

  // Calendar rendering calculations (Current Month)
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
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-warm)]">
        <div>
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-bold text-primary">Planejador de Campanhas & Agendamento com IA</h3>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Programe lançamentos, promoções sazonais e datas comemorativas com disparo automático no Site e no Instagram (@panicadocesabor).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleGerarPlanoComAi}
            className="flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-bold text-primary hover:bg-primary/20 transition-colors shadow-xs"
          >
            <Sparkles className="h-4 w-4" />
            <span>Gerar Cronograma do Mês com IA</span>
          </button>

          <button
            type="button"
            onClick={() => setModalNovo(true)}
            className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow hover:opacity-90 transition-opacity"
          >
            <Plus className="h-4 w-4" />
            <span>Nova Campanha Futura</span>
          </button>
        </div>
      </div>

      {/* Grid: Calendário Visual + Fila de Campanhas */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left Column: Visual Month Calendar */}
        <div className="lg:col-span-6 rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-warm)] space-y-4">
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
            {/* Empty offset days */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="h-14 rounded-lg bg-muted/20 opacity-40" />
            ))}

            {/* Days of current month */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const dayCampaigns = campaigns.filter((c) => c.dataAgendada === dateStr);
              const isSelected = dataSelecionada === dateStr;
              const isToday = day === new Date().getDate();

              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => setDataSelecionada(dateStr)}
                  className={`h-14 rounded-lg p-1 text-left flex flex-col justify-between border transition-all ${
                    isSelected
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

                  {dayCampaigns.length > 0 ? (
                    <div className="space-y-0.5">
                      <div className="h-1.5 w-full rounded-full bg-primary/70" />
                    </div>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex items-center justify-between text-[11px] text-muted-foreground border-t border-border">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>Campanha Agendada</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span>Dia Atual</span>
            </span>
          </div>
        </div>

        {/* Right Column: Scheduled Campaigns List */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-primary flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Campanhas Agendadas & Fila de Disparo</span>
            </h4>
            <span className="text-xs font-semibold text-muted-foreground">
              {campaigns.length} na fila
            </span>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {campaigns.length === 0 ? (
              <div className="rounded-[var(--radius)] border border-border bg-card p-8 text-center space-y-3">
                <CalendarIcon className="h-8 w-8 text-muted-foreground mx-auto" />
                <p className="text-xs text-muted-foreground">Nenhuma campanha agendada ainda.</p>
                <button
                  type="button"
                  onClick={handleGerarPlanoComAi}
                  className="rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground"
                >
                  Gerar com IA
                </button>
              </div>
            ) : (
              campaigns.map((c) => (
                <div
                  key={c.id}
                  className="rounded-[var(--radius)] border border-border bg-card p-4 shadow-sm space-y-3 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="font-bold text-sm text-primary">{c.titulo}</h5>
                        {c.desconto && (
                          <span className="rounded-full bg-rose-100 dark:bg-rose-950 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300">
                            -{c.desconto}% ({c.cupom})
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{c.descricao}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoverCampanha(c.id)}
                      className="text-muted-foreground hover:text-destructive p-1 transition-colors"
                      title="Excluir agendamento"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60 text-xs">
                    <div className="flex items-center gap-3 text-muted-foreground text-[11px]">
                      <span className="flex items-center gap-1 font-semibold text-foreground">
                        <CalendarIcon className="h-3 w-3 text-primary" />
                        {c.dataAgendada} às {c.horario}
                      </span>
                      <span className="capitalize bg-secondary px-2 py-0.5 rounded text-[10px]">
                        {c.recorrencia === "unica" && "Disparo Único"}
                        {c.recorrencia === "semanal" && "Toda Semana"}
                        {c.recorrencia === "mensal" && "Todo Mês"}
                        {c.recorrencia === "sazonal" && "Data Sazonal"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        {c.canais.site && <Globe className="h-3 w-3 text-emerald-600" title="Site da Loja" />}
                        {c.canais.instagram && <Instagram className="h-3 w-3 text-rose-600" title="Feed Instagram" />}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectCampaignForPost(c)}
                        className="flex items-center gap-1 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground px-3 py-1 text-[11px] font-bold text-secondary-foreground transition-colors"
                      >
                        <Zap className="h-3 w-3" />
                        <span>Carregar no Criador de Posts</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modal: Nova Campanha Futura */}
      {modalNovo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <form
            onSubmit={handleCriarCampanha}
            className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                <h4 className="text-base font-bold text-primary">Agendar Nova Campanha Futura</h4>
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
                  placeholder="Ex: Fornada das 16h 🥖 ou Bolo do Fim de Semana"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold focus:ring-2 focus:ring-primary/40 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Descrição / Objetivo da Campanha</label>
                <textarea
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  rows={2}
                  placeholder="Ex: Atrair mais clientes para o café da tarde e bater meta de vendas..."
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs focus:ring-2 focus:ring-primary/40 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Data de Disparo</label>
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
                  <label className="block font-bold mb-1">Desconto Promocional (%)</label>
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
                  <label className="block font-bold mb-1">Cupom da Campanha</label>
                  <input
                    value={cupom}
                    placeholder="Ex: TARDE15"
                    onChange={(e) => setCupom(e.target.value.toUpperCase())}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Frequência da Campanha</label>
                <select
                  value={recorrencia}
                  onChange={(e) => setRecorrencia(e.target.value as ScheduledCampaign["recorrencia"])}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold"
                >
                  <option value="unica">Disparo Único (Na data e hora marcada)</option>
                  <option value="semanal">Semanal (Todo mesmo dia da semana)</option>
                  <option value="mensal">Mensal (Todo mesmo dia do mês)</option>
                  <option value="sazonal">Sazonal / Data Comemorativa</option>
                </select>
              </div>

              <div className="pt-2 border-t border-border">
                <label className="block font-bold mb-1.5">Canais de Disparo Programado:</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1.5 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={canais.site}
                      onChange={(e) => setCanais((prev) => ({ ...prev, site: e.target.checked }))}
                      className="rounded border-input text-primary"
                    />
                    <span>Site da Loja</span>
                  </label>
                  <label className="flex items-center gap-1.5 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={canais.instagram}
                      onChange={(e) => setCanais((prev) => ({ ...prev, instagram: e.target.checked }))}
                      className="rounded border-input text-primary"
                    />
                    <span>Instagram (@panicadocesabor)</span>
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
                Confirmar Agendamento
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
