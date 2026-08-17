import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as SITE, c as SiteHeader, h as useContent, i as PostCard, l as formatBRL, n as ContentProvider, o as Section, s as SiteFooter, t as CARDAPIO, u as hero_padaria_default } from "./hero-padaria-DEIlK9xY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BRdDH6wi.js
var import_jsx_runtime = require_jsx_runtime();
/** Página 100% pública: sem editor, sem assistente de IA, sem botões de publicação. */
function PaginaPublica() {
	const { publicados } = useContent();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "inicio",
				className: "mx-auto max-w-6xl px-5 pt-12 pb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-center gap-10 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold tracking-[0.2em] text-accent-foreground uppercase",
							children: "Feito hoje, para hoje"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 text-4xl leading-tight font-bold text-primary sm:text-5xl",
							children: "Pão quentinho, bolo caseiro e doce de verdade"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-lg text-muted-foreground",
							children: SITE.descricao
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#cardapio",
								className: "rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-warm)]",
								children: "Ver cardápio e preços"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#novidades",
								className: "rounded-full border border-border px-6 py-3 text-sm font-semibold",
								children: "Promoções da semana"
							})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: hero_padaria_default,
						alt: "Balcão da padaria com pães dourados e doces",
						width: 1600,
						height: 1e3,
						className: "rounded-[var(--radius)] object-cover shadow-[var(--shadow-warm)]"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				id: "cardapio",
				titulo: "Cardápio & preços",
				descricao: "Tabela fixa da casa. Os valores podem variar em produtos por encomenda.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-8 md:grid-cols-3",
					children: CARDAPIO.map((grupo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[var(--radius)] border border-border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-bold text-primary",
							children: grupo.grupo
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-4",
							children: grupo.itens.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-semibold",
									children: item.nome
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground",
									children: item.descricao
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-bold whitespace-nowrap",
									children: formatBRL(item.preco)
								})]
							}, item.nome))
						})]
					}, grupo.grupo))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				id: "novidades",
				titulo: "Novidades e promoções",
				descricao: "Publicações aprovadas pela padaria.",
				children: publicados.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Nenhuma promoção publicada no momento."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: publicados.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post }, post.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaginaPublica, {}) });
//#endregion
export { SplitComponent as component };
