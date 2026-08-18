import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Stethoscope,
  Heart,
  ShieldCheck,
  Sparkles,
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  MapPin,
  ChevronDown,
  Star,
  CheckCircle2,
  AlertCircle,
  Search,
  Syringe,
  Scissors,
  Activity,
  ShoppingBag,
  HeartPulse,
  Send,
  Instagram,
} from "lucide-react";

import { Section, SiteFooter, SiteHeader } from "@/components/site/chrome";
import { PostCard } from "@/components/site/post-card";
import { ContentProvider, useContent } from "@/lib/content/store";
import { formatBRL } from "@/lib/content/schema";
import { CARDAPIO, DEPOIMENTOS, FAQS, SERVICOS_DESTAQUES, SITE } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Centrovet Cuidado Animal — Clínica Veterinária, Estética & Pet Shop" },
      {
        name: "description",
        content:
          "Cuidado veterinário humanizado, consultas, vacinas importadas, cirurgias, exames, banho e tosa com ozonioterapia e plantão emergencial 24h.",
      },
      { property: "og:title", content: "Centrovet Cuidado Animal — Clínica Veterinária & Pet Shop" },
      {
        property: "og:description",
        content: "Cuidado integral e carinho de verdade para cães e gatos. Agende consultas e banho e tosa pelo WhatsApp.",
      },
    ],
  }),
  component: () => (
    <ContentProvider>
      <PaginaPublica />
    </ContentProvider>
  ),
});

/** Página Pública Principal do Centrovet Cuidado Animal */
function PaginaPublica() {
  const { publicados } = useContent();

  // Estados do Agendador Interativo
  const [petTipo, setPetTipo] = useState<"Cachorro" | "Gato" | "Outro">("Cachorro");
  const [petNome, setPetNome] = useState("");
  const [tutorNome, setTutorNome] = useState("");
  const [servicoEscolhido, setServicoEscolhido] = useState("Consulta Clínica");
  const [horarioPreferido, setHorarioPreferido] = useState("Manhã (08h às 12h)");
  const [observacoes, setObservacoes] = useState("");

  // Estado do Filtro da Tabela de Preços
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>("Todos");
  const [buscaPreco, setBuscaPreco] = useState("");

  // Estado do FAQ interativo
  const [faqAberto, setFaqAberto] = useState<number | null>(0);

  // Gerador de mensagem WhatsApp para o agendamento
  const handleEnviarAgendamento = (e: React.FormEvent) => {
    e.preventDefault();
    const mensagem = `🐾 *Agendamento - Centrovet Cuidado Animal*\n\n` +
      `👤 *Tutor(a):* ${tutorNome || "Não informado"}\n` +
      `🐶 *Pet:* ${petNome || "Não informado"} (${petTipo})\n` +
      `🩺 *Serviço Desejado:* ${servicoEscolhido}\n` +
      `⏰ *Período de Preferência:* ${horarioPreferido}\n` +
      (observacoes ? `📝 *Observações:* ${observacoes}\n\n` : "\n") +
      `Gostaria de verificar os horários disponíveis. Obrigado!`;

    const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
  };

  // Filtragem de serviços na tabela
  const categoriasUnicas = ["Todos", ...CARDAPIO.map((c) => c.grupo)];
  const tabelaFiltrada = CARDAPIO.map((grupo) => {
    if (categoriaAtiva !== "Todos" && grupo.grupo !== categoriaAtiva) {
      return null;
    }
    const itensFiltrados = grupo.itens.filter(
      (item) =>
        item.nome.toLowerCase().includes(buscaPreco.toLowerCase()) ||
        item.descricao.toLowerCase().includes(buscaPreco.toLowerCase())
    );
    if (itensFiltrados.length === 0) return null;
    return { ...grupo, itens: itensFiltrados };
  }).filter(Boolean) as typeof CARDAPIO;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      <SiteHeader />

      {/* HERO SECTION */}
      <section id="inicio" className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-border/60">
        <div className="absolute inset-0 bg-radial from-primary/5 via-transparent to-transparent -z-10" />
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary border border-primary/20 shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Medicina Veterinária Humanizada & Amor em Cada Detalhe</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-[1.15]">
                O melhor cuidado para quem faz a sua vida <span className="text-primary underline decoration-accent/60 decoration-wavy decoration-2">mais feliz</span> 🐾
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                Consultas clínicas especializadas, vacinas importadas, centro cirúrgico moderno, exames rápidos e banho & tosa com ozonioterapia. Tudo em um só lugar com plantão 24h.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de agendar uma consulta ou serviço para o meu pet no CentroVet Cuidado Animal.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center text-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-sm sm:text-base font-bold text-primary-foreground shadow-[var(--shadow-warm)] hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" />
                  <span className="leading-none">Agendar no WhatsApp</span>
                </a>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center text-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm sm:text-base font-bold text-foreground hover:border-pink-500/50 hover:bg-pink-500/5 transition-all shadow-xs"
                >
                  <Instagram className="h-5 w-5 text-pink-600 dark:text-pink-400 shrink-0" />
                  <span className="leading-none">Instagram {SITE.instagram}</span>
                </a>
              </div>

              {/* Selos de Confiança */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-border/80 text-xs font-semibold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span>Plantão 24 Horas</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span>Ambiente Cat Friendly</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span>Equipe Especializada</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="overflow-hidden rounded-3xl border-4 border-card bg-card shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80"
                    alt="Veterinária carinhosa examinando um filhote de cachorro no Centrovet"
                    width={800}
                    height={800}
                    className="w-full h-96 sm:h-[420px] object-cover"
                  />
                  <div className="p-5 bg-card/95 backdrop-blur border-t border-border/80 flex items-center justify-between">
                    <div>
                      <span className="block text-sm font-bold text-primary">Dra. Mariana & Equipe</span>
                      <span className="block text-xs text-muted-foreground">Clínica Médica & Cirúrgica</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                      <Star className="h-3.5 w-3.5 fill-current" /> 4.9 (500+ avaliações)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS COUNTER */}
      <section className="bg-secondary/40 py-10 border-b border-border/60">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <span className="block text-3xl sm:text-4xl font-extrabold text-primary">+15.000</span>
              <span className="mt-1 block text-xs sm:text-sm font-medium text-muted-foreground">Pets Atendidos com Amor</span>
            </div>
            <div className="p-4">
              <span className="block text-3xl sm:text-4xl font-extrabold text-primary">12 Anos</span>
              <span className="mt-1 block text-xs sm:text-sm font-medium text-muted-foreground">De Tradição e Excelência</span>
            </div>
            <div className="p-4">
              <span className="block text-3xl sm:text-4xl font-extrabold text-primary">24 Horas</span>
              <span className="mt-1 block text-xs sm:text-sm font-medium text-muted-foreground">Plantão para Emergências</span>
            </div>
            <div className="p-4">
              <span className="block text-3xl sm:text-4xl font-extrabold text-primary">100%</span>
              <span className="mt-1 block text-xs sm:text-sm font-medium text-muted-foreground">Dedicação e Transparência</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS EM DESTAQUE */}
      <Section
        id="servicos"
        subtitulo="Nossos Serviços"
        titulo="Tudo o que seu pet precisa em um só lugar"
        descricao="Equipamentos de última geração e profissionais apaixonados pelo bem-estar animal."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICOS_DESTAQUES.map((servico) => (
            <div
              key={servico.titulo}
              className="rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-card)] hover:border-primary/50 hover:shadow-[var(--shadow-warm)] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    {servico.icone === "Stethoscope" && <Stethoscope className="h-6 w-6" />}
                    {servico.icone === "ShieldAlert" && <ShieldCheck className="h-6 w-6" />}
                    {servico.icone === "HeartPulse" && <HeartPulse className="h-6 w-6" />}
                    {servico.icone === "Sparkles" && <Sparkles className="h-6 w-6" />}
                    {servico.icone === "Syringe" && <Syringe className="h-6 w-6" />}
                    {servico.icone === "ShoppingBag" && <ShoppingBag className="h-6 w-6" />}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {servico.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {servico.titulo}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {servico.descricao}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border/70">
                <a
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Olá! Gostaria de agendar o serviço de ${servico.titulo} no CentroVet Cuidado Animal.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center text-center gap-2 rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground py-2.5 px-3 text-xs font-bold transition-all shadow-2xs"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span className="leading-none">Agendar no WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* TABELA DE PREÇOS E SERVIÇOS FIXOS */}
      <Section
        id="precos"
        subtitulo="Transparência & Confiança"
        titulo="Tabela de Serviços & Procedimentos"
        descricao="Consulte os valores médios de nossas consultas, vacinas, exames e estética animal."
        className="bg-secondary/20 rounded-3xl"
      >
        {/* Barra de Filtros e Pesquisa */}
        <div className="space-y-4 max-w-4xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar serviço (ex: Consulta, Vacina V10, Banho, Ultrassom)..."
              value={buscaPreco}
              onChange={(e) => setBuscaPreco(e.target.value)}
              className="w-full rounded-2xl border border-border bg-card pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {categoriasUnicas.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaAtiva(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  categoriaAtiva === cat
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tabela em Cards Organizados */}
        {tabelaFiltrada.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>Nenhum serviço encontrado para a busca "{buscaPreco}".</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {tabelaFiltrada.map((grupo) => (
              <div
                key={grupo.grupo}
                className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-[var(--shadow-card)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-border/80 mb-5">
                    <h3 className="text-xl font-bold text-primary">{grupo.grupo}</h3>
                    <span className="text-xs font-semibold text-muted-foreground">Valores fixos</span>
                  </div>

                  <ul className="space-y-4 divide-y divide-border/60">
                    {grupo.itens.map((item, idx) => (
                      <li key={item.nome} className={`pt-3.5 first:pt-0 flex items-center justify-between gap-4 ${idx > 0 ? "" : ""}`}>
                        <div className="space-y-0.5 pr-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-foreground">{item.nome}</span>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.descricao}</p>
                        </div>
                        <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                          <span className="block text-base font-extrabold text-primary">
                            {item.preco === 0 ? "Incluso" : formatBRL(item.preco)}
                          </span>
                          <a
                            href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Olá! Gostaria de agendar "${item.nome}" para o meu pet no CentroVet Cuidado Animal.`)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center text-center gap-1.5 text-xs font-bold text-primary hover:text-primary-foreground bg-primary/10 hover:bg-primary px-3 py-1.5 rounded-full transition-all shadow-2xs leading-none"
                          >
                            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>Agendar</span>
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>* Procedimentos cirúrgicos ou internações complexas exigem avaliação prévia e exames pré-operatórios.</p>
        </div>
      </Section>

      {/* SIMULADOR DE AGENDAMENTO INTELIGENTE (ONLINE FORM -> WHATSAPP) */}
      <Section
        id="agendamento"
        subtitulo="Agilidade & Comodidade"
        titulo="Agende o Atendimento do Seu Pet"
        descricao="Preencha as informações básicas e envie diretamente para nossa equipe de atendimento no WhatsApp."
      >
        <div className="max-w-2xl mx-auto rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-[var(--shadow-warm)]">
          <form onSubmit={handleEnviarAgendamento} className="space-y-5">
            {/* Escolha da Espécie */}
            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                Espécie do seu Pet
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(["Cachorro", "Gato", "Outro"] as const).map((tipo) => (
                  <button
                    key={tipo}
                    type="button"
                    onClick={() => setPetTipo(tipo)}
                    className={`rounded-2xl border py-3 text-sm font-bold transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      petTipo === tipo
                        ? "bg-primary text-primary-foreground border-primary shadow-xs"
                        : "bg-secondary/40 border-border text-foreground hover:bg-secondary"
                    }`}
                  >
                    <span>{tipo === "Cachorro" ? "🐶 Cão" : tipo === "Gato" ? "🐱 Gato" : "🦜 Outro"}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Nomes */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Nome do Pet *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Thor, Mel, Fred..."
                  value={petNome}
                  onChange={(e) => setPetNome(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Seu Nome (Tutor) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Camila Ribeiro"
                  value={tutorNome}
                  onChange={(e) => setTutorNome(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Serviço e Horário */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Serviço Desejado
                </label>
                <select
                  value={servicoEscolhido}
                  onChange={(e) => setServicoEscolhido(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Consulta Clínica Geral">Consulta Clínica Geral</option>
                  <option value="Vacinação / Imunização">Vacinação / Imunização</option>
                  <option value="Banho & Tosa Completo">Banho & Tosa Completo</option>
                  <option value="Ozonioterapia & Hidratação">Ozonioterapia & Hidratação</option>
                  <option value="Exames de Sangue / Ultrassom">Exames de Sangue / Ultrassom</option>
                  <option value="Castração / Cirurgia">Castração / Cirurgia</option>
                  <option value="Plantão Emergencial 24h">Plantão Emergencial 24h</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Melhor Período
                </label>
                <select
                  value={horarioPreferido}
                  onChange={(e) => setHorarioPreferido(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Manhã (08h às 12h)">Manhã (08h às 12h)</option>
                  <option value="Tarde (13h às 17h)">Tarde (13h às 17h)</option>
                  <option value="Noite (17h às 20h)">Noite (17h às 20h)</option>
                  <option value="Urgente / Hoje mesmo">Urgente / Hoje mesmo</option>
                </select>
              </div>
            </div>

            {/* Observações */}
            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                Algum sintoma, porte do pet ou observação? (Opcional)
              </label>
              <textarea
                rows={2}
                placeholder="Ex: Porte médio, precisa de tosa na tesoura e tem pele sensível."
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-base font-extrabold text-primary-foreground shadow-[var(--shadow-warm)] hover:bg-primary/90 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
            >
              <Send className="h-5 w-5" />
              <span>Confirmar & Enviar no WhatsApp</span>
            </button>
          </form>
        </div>
      </Section>

      {/* NOVIDADES, CAMPANHAS E PROMOÇÕES (DINÂMICAS) */}
      <Section
        id="novidades"
        subtitulo="Feed & Campanhas"
        titulo="Novidades, Dicas e Promoções da Semana"
        descricao="Acompanhe as campanhas de vacinação, ofertas em estética pet e dicas dos nossos veterinários."
      >
        {publicados.length === 0 ? (
          <p className="text-center py-10 text-muted-foreground">Nenhuma publicação ativa no momento.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {publicados.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </Section>

      {/* DEPOIMENTOS DE TUTORES */}
      <Section
        id="depoimentos"
        subtitulo="Quem Ama Confia"
        titulo="O que dizem os tutores sobre o Centrovet"
        descricao="Mais do que clientes, fazemos parte da história de amor de milhares de famílias com seus pets."
        className="bg-secondary/30 rounded-3xl"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {DEPOIMENTOS.map((dep) => (
            <div
              key={dep.nome}
              className="rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-[var(--shadow-card)] flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: dep.estrelas }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-foreground/90 italic leading-relaxed">
                  "{dep.comentario}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border/80">
                <span className="block text-sm font-bold text-primary">{dep.nome}</span>
                <span className="block text-xs text-muted-foreground">{dep.pet}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ SECTION */}
      <Section
        id="faq"
        subtitulo="Tire Suas Dúvidas"
        titulo="Perguntas Frequentes"
        descricao="Confira as respostas para as principais dúvidas sobre atendimento, exames e serviços veterinários."
      >
        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq, index) => {
            const aberto = faqAberto === index;
            return (
              <div
                key={faq.pergunta}
                className="rounded-2xl border border-border bg-card overflow-hidden transition-all shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setFaqAberto(aberto ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-sm sm:text-base text-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  <span>{faq.pergunta}</span>
                  <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform duration-200 shrink-0 ${aberto ? "rotate-180 text-primary" : ""}`} />
                </button>
                {aberto && (
                  <div className="px-5 pb-5 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border/50 animate-in fade-in">
                    {faq.resposta}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* CTA PLANTÃO 24H BANNER */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-3xl bg-primary text-primary-foreground p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-accent text-accent-foreground px-3 py-1 rounded-full">
              Plantão Noturno & Urgências
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Seu pet precisa de socorro imediato?
            </h2>
            <p className="text-sm sm:text-base text-primary-foreground/85 leading-relaxed">
              Nossa equipe médica e UTI veterinária estão operando 24 horas por dia, 7 dias por semana. Traga seu pet diretamente ou nos contate no WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={`tel:${SITE.whatsapp}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-extrabold text-accent-foreground shadow-lg hover:scale-[1.03] transition-all"
            >
              <Phone className="h-4 w-4" />
              <span>Ligar {SITE.telefone}</span>
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("🚨 EMERGÊNCIA VETERINÁRIA! Preciso de atendimento imediato.")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-primary px-7 py-3.5 text-sm font-extrabold shadow-lg hover:scale-[1.03] transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Emergência</span>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

