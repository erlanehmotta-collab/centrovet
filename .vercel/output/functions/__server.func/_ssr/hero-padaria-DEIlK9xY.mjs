import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as objectType, i as numberType, n as enumType, o as stringType, r as literalType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hero-padaria-DEIlK9xY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* CONFIGURACAO ESTRUTURAL — IMUTAVEL.
*
* Nada aqui e editavel pelo painel de administracao nem pelo assistente de IA.
* Navegacao, secoes institucionais, contato e tabela de precos fixos vivem
* neste modulo e sao congelados com Object.freeze em tempo de import.
*/
var SITE = Object.freeze({
	nome: "Panificadora Doce Sabor",
	tagline: "Padaria & confeitaria artesanal",
	descricao: "Pães quentinhos saindo do forno todos os dias, bolos caseiros, salgados e doces feitos com receita de família.",
	endereco: "Rua das Acácias, 214 — Centro",
	telefone: "(11) 99999-0000",
	whatsapp: "5511999990000",
	horarios: "Seg a Sáb 06h–20h · Dom 06h–13h"
});
var NAV = Object.freeze([
	{
		label: "Início",
		hash: "#inicio"
	},
	{
		label: "Cardápio",
		hash: "#cardapio"
	},
	{
		label: "Novidades",
		hash: "#novidades"
	},
	{
		label: "Contato",
		hash: "#contato"
	}
]);
var CARDAPIO = Object.freeze([
	Object.freeze({
		grupo: "Padaria",
		itens: Object.freeze([
			{
				nome: "Pão francês (kg)",
				descricao: "Crocante, assado de hora em hora",
				preco: 18.9
			},
			{
				nome: "Pão de queijo (un)",
				descricao: "Queijo meia cura",
				preco: 4.5
			},
			{
				nome: "Broa de fubá (un)",
				descricao: "Com erva-doce",
				preco: 6
			},
			{
				nome: "Pão integral (un)",
				descricao: "Fermentação natural",
				preco: 16
			}
		])
	}),
	Object.freeze({
		grupo: "Confeitaria",
		itens: Object.freeze([
			{
				nome: "Bolo de cenoura c/ ganache (fatia)",
				descricao: "Massa fofinha",
				preco: 9.5
			},
			{
				nome: "Bolo caseiro inteiro",
				descricao: "Sabores do dia",
				preco: 62
			},
			{
				nome: "Brigadeiro gourmet (un)",
				descricao: "Chocolate belga",
				preco: 4
			},
			{
				nome: "Torta de limão (fatia)",
				descricao: "Merengue maçaricado",
				preco: 12
			}
		])
	}),
	Object.freeze({
		grupo: "Salgados & bebidas",
		itens: Object.freeze([
			{
				nome: "Coxinha de frango",
				descricao: "Com catupiry",
				preco: 8.5
			},
			{
				nome: "Empada de palmito",
				descricao: "Massa amanteigada",
				preco: 9
			},
			{
				nome: "Café expresso",
				descricao: "Grãos torrados na casa",
				preco: 5.5
			},
			{
				nome: "Cappuccino cremoso",
				descricao: "Canela e chocolate",
				preco: 11
			}
		])
	})
]);
/**
* CHROME ESTRUTURAL — IMUTAVEL.
* Cabecalho, rodape e containers nao recebem props de conteudo editavel e nao
* leem o store de posts. Nenhum fluxo do painel consegue altera-los.
*/
function SiteHeader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "leading-tight",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-[family-name:var(--font-display)] text-xl font-bold text-primary",
						children: SITE.nome
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs tracking-wide text-muted-foreground uppercase",
						children: SITE.tagline
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-6 text-sm font-medium md:flex",
					children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.hash,
						className: "transition-colors hover:text-primary",
						children: item.label
					}, item.hash))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `https://wa.me/${SITE.whatsapp}`,
					className: "rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-warm)] transition-transform hover:scale-[1.03]",
					children: "Pedir no WhatsApp"
				})
			]
		})
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		id: "contato",
		className: "mt-24 border-t border-border bg-secondary/50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-lg font-bold text-primary",
					children: SITE.nome
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: SITE.descricao
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Onde estamos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: SITE.endereco
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: SITE.horarios
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Fale com a gente"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: SITE.telefone
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin",
							className: "mt-4 inline-block text-xs text-muted-foreground underline",
							children: "Área do administrador"
						})
					]
				})
			]
		})
	});
}
function Section({ id, titulo, descricao, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		className: "mx-auto max-w-6xl px-5 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-3xl font-bold text-primary sm:text-4xl",
				children: titulo
			}),
			descricao ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-muted-foreground",
				children: descricao
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children
			})
		]
	});
}
/**
* CAMADA DE CONTEUDO ISOLADA (headless CMS fechado).
*
* Este arquivo define O UNICO formato de dado que o painel de IA / fluxo de
* aprovacao pode gravar. Nao existe campo de HTML, classe CSS, rota, slot de
* componente ou estilo. Qualquer tentativa de gravar algo fora deste schema e
* rejeitada em runtime pelo store.
*/
var NO_MARKUP = /^[^<>{}$`\\]*$/;
var safeText = (max) => stringType().trim().max(max).regex(NO_MARKUP, "Não é permitido usar < > { } $ ` \\ neste campo.");
/**
* Somente imagens: URL https ou asset interno (/...). Bloqueia javascript:,
* data:, vbscript: e qualquer coisa que nao termine em extensao de imagem.
*/
/**
* Aceita URLs https de imagem/vídeo, assets internos (/...) e blob: URLs
* temporárias geradas pelo upload local. Extensões permitidas: imagem
* (jpg, jpeg, png, webp, avif) e vídeo (mp4, mov). Bloqueia javascript:,
* data:, vbscript: e qualquer esquema inseguro.
*/
var mediaUrl = stringType().trim().max(500).refine((val) => {
	if (!val) return false;
	if (val.startsWith("blob:")) return true;
	return /^(https:\/\/[^\s<>"']+|\/[A-Za-z0-9._/-]+)\.(jpg|jpeg|png|webp|avif|mp4|mov)(\?[A-Za-z0-9._=&-]*)?$/i.test(val);
}, { message: "Use uma URL https terminando em .jpg, .png, .webp, .avif, .mp4, .mov ou faça upload de arquivo" });
var POST_CATEGORIES = [
	"Pães",
	"Doces",
	"Salgados",
	"Bebidas",
	"Promoção"
];
/** Metadados do post — a superficie TOTAL editavel pelo usuario/IA. */
var postDraftSchema = objectType({
	titulo: safeText(60).min(3, "Informe um título."),
	legenda: safeText(280).min(3, "Informe uma legenda."),
	categoria: enumType(POST_CATEGORIES),
	preco: numberType().min(0).max(9999),
	desconto: numberType().int().min(0).max(90),
	cupom: safeText(16).regex(/^[A-Z0-9]*$/, "Use apenas letras maiúsculas e números.").optional().or(literalType("")),
	imagem: mediaUrl,
	/** Formato do post no Instagram (somente metadado, não altera layout). */
	formatoInstagram: enumType([
		"foto",
		"carrossel",
		"reels"
	]).optional(),
	/** Proporção da mídia: 1:1 (quadrado), 4:5 (vertical), 9:16 (reels). */
	midiaFormato: enumType([
		"1:1",
		"4:5",
		"9:16"
	]).optional(),
	/** Tipo da mídia principal: imagem estática ou vídeo. */
	midiaTipo: enumType(["imagem", "video"]).optional(),
	/** Texto/Título elegante renderizado diretamente sobre a foto ou vídeo. */
	textoSobreMidia: safeText(80).optional(),
	/** Posição/Estilo do texto sobre a mídia: 'topo', 'centro', 'base', 'badge'. */
	estiloSobreMidia: enumType([
		"topo",
		"centro",
		"base",
		"badge"
	]).optional()
});
var postSchema = postDraftSchema.extend({
	id: stringType().min(1).max(64),
	status: enumType(["rascunho", "publicado"]),
	atualizadoEm: numberType().int()
});
var postsSchema = arrayType(postSchema).max(200);
function precoFinal(post) {
	return Math.round(post.preco * (1 - post.desconto / 100) * 100) / 100;
}
function formatBRL(value) {
	return value.toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL"
	});
}
/** Card de post: renderiza SOMENTE texto puro dos metadados (sem HTML do usuário). */
function PostCard({ post }) {
	const final = precoFinal(post);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "overflow-hidden rounded-[var(--radius)] border border-border bg-card shadow-[var(--shadow-warm)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: post.imagem,
			alt: post.titulo,
			loading: "lazy",
			width: 1024,
			height: 1024,
			className: "aspect-square w-full object-cover"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground",
					children: post.categoria
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xl font-bold text-primary",
					children: post.titulo
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: post.legenda
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end gap-3",
					children: [
						post.desconto > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted-foreground line-through",
							children: formatBRL(post.preco)
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-2xl font-bold",
							children: formatBRL(final)
						}),
						post.desconto > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mb-1 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground",
							children: [
								"-",
								post.desconto,
								"%"
							]
						}) : null
					]
				}),
				post.cupom ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-semibold tracking-wide text-primary",
					children: ["Cupom: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded bg-secondary px-2 py-1",
						children: post.cupom
					})]
				}) : null
			]
		})]
	});
}
var post_brigadeiro_default = "/assets/post-brigadeiro-C5ztemrz.jpg";
var post_paes_default = "/assets/post-paes-BL73zmvp.jpg";
var post_bolo_default = "/assets/post-bolo-BR-aTba5.jpg";
/** Conteudo inicial do feed. Apenas dados — nenhum layout. */
var SEED_POSTS = [
	{
		id: "seed-brigadeiro",
		titulo: "Caixa de brigadeiro gourmet",
		legenda: "Caixa com 12 brigadeiros gourmet feitos com chocolate belga. Encomende com 1 dia de antecedência.",
		categoria: "Doces",
		preco: 48,
		desconto: 15,
		cupom: "DOCE15",
		imagem: post_brigadeiro_default,
		status: "publicado",
		atualizadoEm: Date.now()
	},
	{
		id: "seed-paes",
		titulo: "Combo pão quentinho da tarde",
		legenda: "Das 16h às 18h, o quilo do pão francês sai com desconto especial.",
		categoria: "Pães",
		preco: 18.9,
		desconto: 20,
		cupom: "TARDE20",
		imagem: post_paes_default,
		status: "publicado",
		atualizadoEm: Date.now()
	},
	{
		id: "seed-bolo",
		titulo: "Bolo de cenoura com ganache",
		legenda: "Fatia generosa de bolo caseiro com ganache cremosa, acompanha café expresso.",
		categoria: "Promoção",
		preco: 15,
		desconto: 10,
		cupom: "",
		imagem: post_bolo_default,
		status: "publicado",
		atualizadoEm: Date.now()
	}
];
/**
* STORE DE CONTEUDO — ESCOPO FECHADO.
*
* Este contexto guarda EXCLUSIVAMENTE o array de posts. Ele nao conhece rotas,
* componentes, temas, CSS ou qualquer estado de layout, e nao expoe nenhuma
* API capaz de altera-los. Toda mutacao:
*   1. exige um ticket de admin emitido pelo servidor (issueContentWriteTicket);
*   2. e revalidada pelo schema Zod antes de entrar no array;
*   3. grava somente chaves conhecidas de um post (whitelist).
*/
var STORAGE_KEY = "pani.content.posts.v1";
var ContentContext = (0, import_react.createContext)(null);
function assertTicket(ticket) {
	if (!ticket || ticket.scope !== "content:posts" || ticket.token.length < 8) throw new Error("Operação bloqueada: autorização de administrador ausente.");
	if (ticket.exp < Date.now()) throw new Error("Sessão de administrador expirada. Entre novamente.");
}
function loadFromStorage() {
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const parsed = postsSchema.safeParse(JSON.parse(raw));
		return parsed.success ? parsed.data : null;
	} catch {
		return null;
	}
}
function ContentProvider({ children }) {
	const [posts, setPosts] = (0, import_react.useState)(SEED_POSTS);
	(0, import_react.useEffect)(() => {
		const stored = loadFromStorage();
		if (stored) setPosts(stored);
	}, []);
	(0, import_react.useCallback)((next) => {
		setPosts(next);
		try {
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
		} catch {}
	}, []);
	const salvarRascunho = (0, import_react.useCallback)(({ id, draft }, ticket) => {
		assertTicket(ticket);
		const clean = postDraftSchema.parse(draft);
		const alvoId = id ?? `post-${Date.now().toString(36)}`;
		let salvo;
		setPosts((atual) => {
			const existente = atual.find((p) => p.id === alvoId);
			salvo = {
				...clean,
				id: alvoId,
				status: existente?.status ?? "rascunho",
				atualizadoEm: Date.now()
			};
			const next = existente ? atual.map((p) => p.id === alvoId ? salvo : p) : [salvo, ...atual];
			try {
				window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
			} catch {}
			return next;
		});
		return {
			...clean,
			id: alvoId,
			status: "rascunho",
			atualizadoEm: Date.now()
		};
	}, []);
	const setStatus = (0, import_react.useCallback)((id, status, ticket) => {
		assertTicket(ticket);
		setPosts((atual) => {
			const next = atual.map((p) => p.id === id ? {
				...p,
				status,
				atualizadoEm: Date.now()
			} : p);
			try {
				window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
			} catch {}
			return next;
		});
	}, []);
	const publicar = (0, import_react.useCallback)((id, ticket) => setStatus(id, "publicado", ticket), [setStatus]);
	const despublicar = (0, import_react.useCallback)((id, ticket) => setStatus(id, "rascunho", ticket), [setStatus]);
	const remover = (0, import_react.useCallback)((id, ticket) => {
		assertTicket(ticket);
		setPosts((atual) => {
			const next = atual.filter((p) => p.id !== id);
			try {
				window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
			} catch {}
			return next;
		});
	}, []);
	const value = (0, import_react.useMemo)(() => ({
		posts,
		publicados: posts.filter((p) => p.status === "publicado"),
		salvarRascunho,
		publicar,
		despublicar,
		remover
	}), [
		posts,
		salvarRascunho,
		publicar,
		despublicar,
		remover
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentContext.Provider, {
		value,
		children
	});
}
function useContent() {
	const ctx = (0, import_react.useContext)(ContentContext);
	if (!ctx) throw new Error("useContent precisa estar dentro de <ContentProvider>.");
	return ctx;
}
var hero_padaria_default = "/assets/hero-padaria-Do5Of44a.jpg";
//#endregion
export { SITE as a, SiteHeader as c, postDraftSchema as d, post_bolo_default as f, useContent as h, PostCard as i, formatBRL as l, post_paes_default as m, ContentProvider as n, Section as o, post_brigadeiro_default as p, POST_CATEGORIES as r, SiteFooter as s, CARDAPIO as t, hero_padaria_default as u };
