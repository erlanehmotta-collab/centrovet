import { useState } from "react";
import { Sparkles, Send, Bot, User, ArrowRight, Zap, CheckCircle2 } from "lucide-react";
import { processAiPrompt, COMANDOS_CRIACAO_POSTS, type AiMessage } from "@/lib/ai/assistant";
import type { PostDraft } from "@/lib/content/schema";

export function AiChat({
  onApplyDraft,
}: {
  onApplyDraft: (draft: Partial<PostDraft> & { hashtags?: string; cta?: string }) => void;
}) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<AiMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Olá! Sou o Assistente de Inteligência Artificial do **CentroVet Cuidado Animal** 🐾🩺.\n\nEscolha um dos **Comandos Rápidos** abaixo ou digite qualquer comando ou ideia livremente:",
      timestamp: Date.now(),
    },
  ]);

  const dispararPrompt = (promptTexto: string) => {
    const promptLimpo = promptTexto.trim();
    if (!promptLimpo || loading) return;

    const userMsg: AiMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: promptLimpo,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const response = processAiPrompt(promptLimpo);
      const aiMsg: AiMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: response.text,
        draft: response.draft,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setLoading(false);
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispararPrompt(input);
  };

  return (
    <div className="flex flex-col h-[520px] rounded-[var(--radius)] border border-border bg-card shadow-[var(--shadow-warm)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <div>
            <h4 className="text-sm font-bold text-primary">Assistente & Comandos de Criação com IA</h4>
            <p className="text-[11px] text-muted-foreground">11 comandos automáticos para Instagram, Feed e WhatsApp</p>
          </div>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2.5 py-1 rounded-full border border-primary/20">
          IA Veterinária Ativa
        </span>
      </div>

      {/* Quick Action Command Chips Carousel */}
      <div className="border-b border-border bg-muted/30 px-3 py-2 overflow-x-auto flex items-center gap-1.5 scrollbar-thin">
        <span className="text-[10px] font-bold text-muted-foreground uppercase shrink-0 flex items-center gap-1">
          <Zap className="h-3 w-3 text-amber-500" /> Comandos:
        </span>
        {COMANDOS_CRIACAO_POSTS.map((cmd) => (
          <button
            key={cmd.slug}
            type="button"
            onClick={() => dispararPrompt(cmd.prompt)}
            disabled={loading}
            className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-background border border-border/80 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-xs disabled:opacity-50"
            title={cmd.descricao}
          >
            {cmd.titulo}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 text-sm ${
              m.sender === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                m.sender === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground border border-border"
              }`}
            >
              {m.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed text-xs sm:text-sm ${
                m.sender === "user"
                  ? "bg-primary text-primary-foreground rounded-tr-none"
                  : "bg-secondary/70 text-foreground border border-border/80 rounded-tl-none"
              }`}
            >
              <div className="whitespace-pre-line">{m.text}</div>

              {m.id === "welcome" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-3 pt-2 border-t border-border/60">
                  {COMANDOS_CRIACAO_POSTS.slice(0, 6).map((cmd) => (
                    <button
                      key={cmd.slug}
                      type="button"
                      onClick={() => dispararPrompt(cmd.prompt)}
                      className="text-left text-[11px] p-2 rounded-xl bg-background/80 hover:bg-primary/15 border border-border hover:border-primary/40 transition-colors flex items-center justify-between group"
                    >
                      <span className="font-semibold text-foreground group-hover:text-primary truncate">
                        {cmd.titulo}
                      </span>
                      <span className="text-[9px] font-mono text-muted-foreground shrink-0 ml-1">
                        {cmd.slug}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {m.draft && (
                <div className="mt-3 pt-2.5 border-t border-border/60 space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="bg-primary/10 text-primary font-bold px-2 py-0.5 rounded">
                      {m.draft.categoria}
                    </span>
                    {m.draft.desconto ? (
                      <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold px-2 py-0.5 rounded">
                        Cupom: {m.draft.cupom} ({m.draft.desconto}% OFF)
                      </span>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => onApplyDraft(m.draft!)}
                    className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-md transition-transform hover:scale-[1.02]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Aplicar no Editor & Previews do Instagram</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 text-sm">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-secondary-foreground border border-border">
              <Bot className="h-4 w-4 animate-spin text-primary" />
            </div>
            <div className="rounded-2xl rounded-tl-none bg-secondary/70 border border-border/80 px-4 py-2.5 text-xs text-muted-foreground flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-primary animate-pulse" />
              <span>A IA está gerando o post estratégico com copywriting veterinário e hashtags...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="border-t border-border p-3 bg-background flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite um comando (ex: /vacina, /banho, /castracao) ou sua ideia..."
          className="flex-1 rounded-full border border-input bg-card px-4 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-50 transition-transform hover:scale-105 shadow"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
