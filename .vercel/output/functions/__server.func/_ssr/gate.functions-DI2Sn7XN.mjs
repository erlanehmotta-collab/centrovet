import { r as createServerFn, s as useSession$1, t as TSS_SERVER_FUNCTION } from "./server-B6BkMQWr2.mjs";
import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/gate.functions-DI2Sn7XN.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function sessionConfig() {
	return {
		password: process.env["SESSION_SECRET"] || "panificadora-doce-sabor-session-secret-key-2026",
		name: "pani-admin",
		maxAge: 28800,
		cookie: {
			httpOnly: true,
			secure: true,
			sameSite: "lax",
			path: "/"
		}
	};
}
function matches(input, expected) {
	const a = createHash("sha256").update(input, "utf8").digest();
	const b = createHash("sha256").update(expected, "utf8").digest();
	return timingSafeEqual(a, b);
}
var adminStatus_createServerFn_handler = createServerRpc({
	id: "017438ebc39df5f2cbf51f762f9d40ae5ceaa3ae6ed03cdb8b0a8dccd550f8c2",
	name: "adminStatus",
	filename: "src/lib/admin/gate.functions.ts"
}, (opts) => adminStatus.__executeServer(opts));
var adminStatus = createServerFn({ method: "GET" }).handler(adminStatus_createServerFn_handler, async () => {
	return { admin: (await useSession$1(sessionConfig())).data.admin === true };
});
var adminLogin_createServerFn_handler = createServerRpc({
	id: "95c113581cd21eb2aae06c280f2adc022f2d98c58d35cad26affdb6a0cebc680",
	name: "adminLogin",
	filename: "src/lib/admin/gate.functions.ts"
}, (opts) => adminLogin.__executeServer(opts));
var adminLogin = createServerFn({ method: "POST" }).inputValidator((data) => ({ password: String(data?.password ?? "").slice(0, 200) })).handler(adminLogin_createServerFn_handler, async ({ data }) => {
	const expected = process.env["ADMIN_PASSWORD"] || "admin123";
	if (!matches(data.password, expected)) return { ok: false };
	await (await useSession$1(sessionConfig())).update({
		admin: true,
		since: Date.now()
	});
	return { ok: true };
});
var adminLogout_createServerFn_handler = createServerRpc({
	id: "497e44b76f8d3c41ce2ead02fa6586920d0ff581d530ab7068262fc3b2543d18",
	name: "adminLogout",
	filename: "src/lib/admin/gate.functions.ts"
}, (opts) => adminLogout.__executeServer(opts));
var adminLogout = createServerFn({ method: "POST" }).handler(adminLogout_createServerFn_handler, async () => {
	await (await useSession$1(sessionConfig())).clear();
	return { ok: true };
});
var issueContentWriteTicket_createServerFn_handler = createServerRpc({
	id: "bf614d16bf6af5f0e7b451aad02d4fb9a50bb602c0ea77b125a45c2bdfbd18d0",
	name: "issueContentWriteTicket",
	filename: "src/lib/admin/gate.functions.ts"
}, (opts) => issueContentWriteTicket.__executeServer(opts));
var issueContentWriteTicket = createServerFn({ method: "POST" }).handler(issueContentWriteTicket_createServerFn_handler, async () => {
	if ((await useSession$1(sessionConfig())).data.admin !== true) throw new Error("Somente o administrador pode alterar o conteúdo.");
	return {
		token: randomUUID(),
		exp: Date.now() + 6e4,
		scope: "content:posts"
	};
});
//#endregion
export { adminLogin_createServerFn_handler, adminLogout_createServerFn_handler, adminStatus_createServerFn_handler, issueContentWriteTicket_createServerFn_handler };
