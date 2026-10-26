import { paraglideVitePlugin } from "@inlang/paraglide-js";
import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { playwright } from "@vitest/browser-playwright";
import browserslist from "browserslist";
import { browserslistToTargets } from "lightningcss";
import unpluginIcons from "unplugin-icons/vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import { defineConfig } from "vitest/config";

const CLIENT_TESTS = ["src/**/*.svelte.test.ts"];

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
			preprocess: vitePreprocess(),
		}),
		ViteImageOptimizer(),
		unpluginIcons({ compiler: "svelte" }),
		paraglideVitePlugin({
			project: "./project.inlang",
			outdir: "./src/lib/paraglide",
			emitTsDeclarations: true,
			strategy: ["cookie", "preferredLanguage", "url", "baseLocale"],
			urlPatterns: [
				{
					pattern: "/blog",
					localized: [
						["en", "/blog"],
						["cs", "/blogu"],
					],
				},

				{
					pattern: "/resume",
					localized: [
						["en", "/resume"],
						["cs", "/životopis"],
					],
				},
			],
		}),
	],

	build: {
		minify: "oxc",
		cssMinify: "lightningcss",
	},
	css: {
		transformer: "lightningcss",
		lightningcss: {
			targets: browserslistToTargets(browserslist(">= 0.25%")),
		},
	},
	resolve: process.env["VITEST"] ? { conditions: ["browser"] } : undefined,

	test: {
		expect: { requireAssertions: true },
		includeTaskLocation: true,
		projects: [
			{
				extends: true,
				test: {
					name: "client",
					browser: {
						enabled: true,
						provider: playwright({ contextOptions: { colorScheme: "dark" } }),
						instances: [{ browser: "chromium", headless: false }],
					},
					include: CLIENT_TESTS,
					exclude: ["src/lib/server/**"],
				},
			},
			{
				extends: true,
				test: {
					name: "server",
					environment: "node",
					include: ["src/**/*.test.{js,ts}"],
					exclude: CLIENT_TESTS,
				},
			},
		],
	},
});
