import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "omnilog",
		compatibilityDate: "2026-05-27",
		compatibilityFlags: [
			"nodejs_compat",
		],
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});
