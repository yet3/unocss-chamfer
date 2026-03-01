import { svelte } from "@sveltejs/vite-plugin-svelte";
import browserslist from "browserslist";
import { browserslistToTargets } from "lightningcss";
import UnocssVitePlugin from "unocss/vite";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
	plugins: [UnocssVitePlugin(), svelte()],

	css: {
		transformer: "lightningcss",
		lightningcss: {
			targets: browserslistToTargets(browserslist(">= 0.25%")),
		},
	},

	build: {
		cssMinify: "lightningcss",
	},
});
