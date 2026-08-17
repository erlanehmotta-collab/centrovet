import { useState } from "react";
import { Sparkles, Send, Bot, User, ArrowRight } from "lucide-react";
import { processAiPrompt, type AiMessage } from "@/lib/ai/assistant";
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
      text: "Olá! Sou o seu Assistente de Marketing com IA da Panificadora Doce Sabor 🥖🧁. Digite qualquer ideia de post ou promoção livremente (ex: *\"Crie um post de promoção oferecendo 15% de desconto\"* ou *\"Post de bolo de chocolate para a tarde\"*).",
      timestamp: Date.now(),
    },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt || loading) return;

    const userMsg: AiMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: prompt,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const response = processAiPrompt(prompt);
      const aiMsg: AiMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: response.text,
        draft: response.draft,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setLoading(false);
    }, 700);
  };

  return (
    <div className="flex flex-col h-[480px] rounded-[var(--radius)] border border-border bg-card shadow-[var(--shadow-warm)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border bg-secondary/40 px-4 py-3">
        <Sparkles className="h-5 w-5 text-primary" />
        <div>
          <h4 className="text-sm font-bold text-primary">Assistente de Conteúdo com IA</h4>
          <p className="text-[11px] text-muted-foreground">Gera textos estratégicos, cupons e legendas otimizadas</p>
        </div>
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
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 leading-relaxed text-xs sm:text-sm ${
                m.sender === "user"
                  ? "bg-primary text-primary-foreground rounded-tr-none"
                  : "bg-secondary/70 text-foreground border border-border/80 rounded-tl-none"
              }`}
            >
              <div className="whitespace-pre-line">{m.text}</div>

              {m.draft && (
                <button
                  type="button"
                  onClick={() => onApplyDraft(m.draft!)}
                  className="mt-3 flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow transition-transform hover:scale-[1.02]"
                >
                  <span>Aplicar no Editor e Previews</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 text-sm">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-secondary-foreground border border-border">
              <Bot className="h-4 w-4 animate-spin" />
            </div>
            <div className="rounded-2xl rounded-tl-none bg-secondary/70 border border-border/80 px-4 py-2.5 text-xs text-muted-foreground">
              A IA está gerando o post com técnicas de copywriting para padaria...
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="border-t border-border p-3 bg-background flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ex: Crie um post de promoção oferecendo 15% de desconto..."
          className="flex-1 rounded-full border border-input bg-card px-4 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-50 transition-transform hover:scale-105"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
