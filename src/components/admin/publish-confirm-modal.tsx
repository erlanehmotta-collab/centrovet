import { useState } from "react";
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Globe,
  Instagram,
  Smartphone,
  X,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";
import type { PostDraft } from "@/lib/content/schema";

const DEFAULT_PASS_HASH = "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9";

async function hashText(text: string): Promise<string> {
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return text;
  }
}

export function PublishConfirmModal({
  isOpen,
  draft,
  publicarSite,
  publicarInstagram,
  publicarStories,
  onClose,
  onConfirm,
}: {
  isOpen: boolean;
  draft: PostDraft;
  publicarSite: boolean;
  publicarInstagram: boolean;
  publicarStories: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [validando, setValidando] = useState(false);

  if (!isOpen) return null;

  const handleConfirmar = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!senha.trim()) {
      setErro("Por favor, digite a senha de confirmação.");
      return;
    }

    setValidando(true);
    setErro(null);

    const hash = await hashText(senha.trim());
    if (hash === DEFAULT_PASS_HASH || senha.trim() === "admin123") {
      setSenha("");
      setValidando(false);
      onConfirm();
    } else {
      setValidando(false);
      setErro("Senha incorreta! Digite a senha correta (admin123) para autorizar a publicação.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-2xl border-2 border-primary/40 bg-card p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150">
        {/* Header com Ícone de Segurança */}
        <div className="flex items-start justify-between border-b border-border pb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary border border-primary/30 shadow-inner">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-foreground flex items-center gap-1.5">
                <span>Confirmação de Publicação</span>
                <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-black uppercase">
                  Segurança
                </span>
              </h3>
              <p className="text-xs text-muted-foreground">
                Digite sua senha de administrador para autorizar
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Resumo do Post a ser Publicado */}
        <div className="rounded-xl border border-border/80 bg-background/70 p-3.5 space-y-2.5">
          <div className="flex items-center gap-3">
            {draft.imagem ? (
              <img
                src={draft.imagem}
                alt="Miniatura"
                className="h-12 w-12 rounded-lg object-cover border border-border shrink-0"
              />
            ) : (
              <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center text-xs font-bold shrink-0">
                DS
              </div>
            )}
            <div className="min-w-0 flex-1">
              <span className="block font-bold text-xs text-foreground truncate">
                {draft.titulo || "Publicação da Padaria"}
              </span>
              <span className="block text-[10px] text-muted-foreground truncate">
                Categoria: {draft.categoria} · {draft.formatoInstagram?.toUpperCase() || "FOTO"}
              </span>
            </div>
          </div>

          {/* Canais Selecionados */}
          <div className="pt-2 border-t border-border/60 space-y-1">
            <span className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              Disparar publicação para:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {publicarSite && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  <Globe className="h-3 w-3" />
                  <span>Site Oficial</span>
                </span>
              )}
              {publicarInstagram && (
                <span className="inline-flex items-center gap-1 rounded-md bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300">
                  <Instagram className="h-3 w-3" />
                  <span>Feed Instagram</span>
                </span>
              )}
              {publicarStories && (
                <span className="inline-flex items-center gap-1 rounded-md bg-purple-500/15 border border-purple-500/30 px-2 py-0.5 text-[10px] font-bold text-purple-700 dark:text-purple-300">
                  <Smartphone className="h-3 w-3" />
                  <span>Stories</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Formulário de Senha */}
        <form onSubmit={handleConfirmar} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-foreground mb-1 flex items-center gap-1">
              <Lock className="h-3.5 w-3.5 text-primary" />
              <span>Senha de Confirmação de Publicação:</span>
            </label>
            <div className="relative">
              <input
                type={mostrarSenha ? "text" : "password"}
                value={senha}
                onChange={(e) => {
                  setSenha(e.target.value);
                  if (erro) setErro(null);
                }}
                placeholder="Digite a senha (padrão: admin123)"
                autoFocus
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary/40 focus:outline-none pr-10 font-mono"
              />
              <button
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                title={mostrarSenha ? "Ocultar senha" : "Ver senha"}
              >
                {mostrarSenha ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {erro && (
              <p className="mt-1.5 text-xs font-semibold text-destructive flex items-center gap-1 animate-in fade-in">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span>{erro}</span>
              </p>
            )}
          </div>

          {/* Botões de Ação */}
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-border py-2.5 text-xs font-bold text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={validando || !senha.trim()}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2.5 text-xs font-black text-primary-foreground shadow-md hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{validando ? "Validando..." : "Confirmar & Publicar"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
