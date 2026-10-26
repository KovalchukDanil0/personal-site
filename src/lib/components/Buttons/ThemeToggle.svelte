<script lang="ts">
	import { getTheme } from "#lib/context.js";
	import { setThemeCookie, type Theme } from "#lib/themes.js";
	import { Moon, Sun } from "@lucide/svelte";
	import type { HTMLButtonAttributes } from "svelte/elements";
	import { Button } from "..";

	type Props = Omit<HTMLButtonAttributes, "children">;

	let props: Props = $props();

	let theme = getTheme();
	let isThemeDark = $derived(theme.value() === "dark");
</script>

<Button
	variant="theme-select"
	onclick={() => {
		const newTheme: Theme = isThemeDark ? "light" : "dark";
		theme.value = () => newTheme;
		setThemeCookie(newTheme);
	}}
	{...props}
>
	{#if isThemeDark}
		<Moon />
	{:else}
		<Sun />
	{/if}
</Button>
