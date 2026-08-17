import { useState } from "react";
import { Instagram, Palette, Grid, CheckCircle2, RefreshCw, Sparkles, ExternalLink } from "lucide-react";
import bolo from "@/assets/post-bolo.jpg";
import brigadeiro from "@/assets/post-brigadeiro.jpg";
import paes from "@/assets/post-paes.jpg";
import heroImg from "@/assets/hero-padaria.jpg";

export function ConfigPanel() {
  const [sincronizando, setSincronizando] = useState(false);
  const [ultimaSincronizacao, setUltimaSincronizacao] = useState("Há 2 minutos");

  const paletaCores = [
    { nome: "Marrom Crosta Artesanal", hex: "#7A3E26", oklch: "oklch(0.45 0.115 48)" },
    { nome: "Creme Baunilha", hex: "#FDFBF7", oklch: "oklch(0.985 0.012 84)" },
    { nome: "Dourado Caramelo", hex: "#C78235", oklch: "oklch(0.78 0.13 68)" },
    { nome: "Chocolate Cacau Nobre", hex: "#3D2418", oklch: "oklch(0.26 0.045 47)" },
    { nome: "Trigo Suave", hex: "#EBE3D5", oklch: "oklch(0.93 0.035 82)" },
  ];

  const fotosMock = [
    { id: 1, img: paes, titulo: "Pães Artesanais" },
    { id: 2, img: bolo, titulo: "Bolo de Cenoura" },
    { id: 3, img: brigadeiro, titulo: "Brigadeiros Belga" },
    { id: 4, img: heroImg, titulo: "Balcão & Café" },
    { id: 5, img: paes, titulo: "Fornada Quentinha" },
    { id: 6, img: bolo, titulo: "Confeitaria Fina" },
    { id: 7, img: brigadeiro, titulo: "Doces para Encomenda" },
    { id: 8, img: heroImg, titulo: "Ambiente da Padaria" },
    { id: 9, img: paes, titulo: "Pão Francês Crocante" },
  ];

  const handleSincronizar = () => {
    setSincronizando(true);
    setTimeout(() => {
      setSincronizando(false);
      setUltimaSincronizacao("Agora mesmo");
    }, 1200);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Instagram Profile Status Card */}
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-warm)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-0.5 shadow-md">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-background font-bold text-primary text-base">
                DS
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-primary">@panificadocesabor</h3>
                <span className="flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Sincronizado
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Panificadora Doce Sabor · Última sincronização: {ultimaSincronizacao}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSincronizar}
              disabled={sincronizando}
              className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${sincronizando ? "animate-spin" : ""}`} />
              <span>{sincronizando ? "Extraindo dados..." : "Atualizar Fotos & Cores"}</span>
            </button>
            <a
              href="https://instagram.com/panificadocesabor"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 shadow-sm"
            >
              <span>Ver no Instagram</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Color Palette Extraction */}
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-warm)] space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="h-5 w-5 text-primary" />
          <div>
            <h4 className="text-base font-bold text-primary">Paleta de Cores Predominante Extraída</h4>
            <p className="text-xs text-muted-foreground">
              Extraída harmonicamente das postagens do feed do @panificadocesabor para alimentar a identidade visual
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          {paletaCores.map((cor) => (
            <div key={cor.nome} className="rounded-xl border border-border/80 bg-background p-3 text-center space-y-2">
              <div
                className="mx-auto h-12 w-12 rounded-full shadow-inner border border-black/10 transition-transform hover:scale-110"
                style={{ backgroundColor: cor.hex }}
              />
              <div>
                <span className="block text-xs font-bold truncate text-foreground">{cor.nome}</span>
                <span className="block text-[10px] font-mono text-muted-foreground uppercase">{cor.hex}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Photos Grid Mock */}
      <div className="rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-warm)] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Grid className="h-5 w-5 text-primary" />
            <div>
              <h4 className="text-base font-bold text-primary">Fotos Recentes do Perfil (Grid 3×3)</h4>
              <p className="text-xs text-muted-foreground">
                Mídia sincronizada para uso rápido nos posts e banners da loja
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-muted-foreground">9 postagens ativas</span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2">
          {fotosMock.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-muted"
            >
              <img
                src={item.img}
                alt={item.titulo}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] sm:text-xs font-medium text-white truncate">{item.titulo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
