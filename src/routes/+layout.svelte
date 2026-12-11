<script lang="ts">
	// Make achievements system
	// Make the public chat

	import { Aside, Footer, Header, Separator } from "#components";
	import { setCurrentYear, setIsBot, setTheme } from "#lib/context.js";
	import "#styles/_index.scss";
	import { onNavigate } from "$app/navigation";
	import { page } from "$app/state";
	import { MediaQuery } from "svelte/reactivity";

	let { children, data } = $props();
	let { currentYear, theme, isBot, scrollWidth } = $derived(data);

	const isThemeSet = Boolean(theme);
	const colorScheme = new MediaQuery("prefers-color-scheme: dark");
	let themePrefers = $derived(colorScheme.current);

	setCurrentYear(currentYear);

	let themeState = $state<App.ThemeState>({ value: () => theme });
	setTheme(themeState);

	setIsBot(isBot);

	let canonicalUrl = $derived(page.url.origin + page.url.pathname);

	$effect(() => {
		if (!isThemeSet) {
			theme = themePrefers ? "dark" : "light";
		}
	});

	onNavigate(({ complete, shallow }) => {
		if (shallow || !document.startViewTransition) {
			return Promise.resolve();
		}

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await complete;
			});
		});
	});
</script>

<svelte:head>
	<link href={canonicalUrl} rel="canonical" />
</svelte:head>

<div class="layout">
	<Header />
	<Aside width={scrollWidth} />

	<Separator bind:width={scrollWidth} />

	<div class="main-wrapper">
		<main>
			{@render children()}
		</main>

		<Footer />
	</div>
</div>

<style lang="scss">
	@use "#styles/mixins" as m;
	@use "#styles/variables" as v;

	.layout {
		display: flex;
		flex-direction: row;

		min-height: calc(100dvh - (2 * v.$body-padding));

		@include m.screen-small {
			flex-direction: column;
		}
	}

	.main-wrapper {
		display: flex;
		flex-direction: column;
		padding: 0 20px;
		width: 100%;
		gap: 24px;
	}

	main {
		display: flex;
		flex-direction: column;
		align-items: start;
		gap: 36px;
		z-index: 50;

		flex: 1 1 auto;
	}
</style>
