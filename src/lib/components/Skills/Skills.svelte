<script lang="ts">
	import { getTheme } from "#lib/context.js";
	import type { HTMLAttributes } from "svelte/elements";
	import BlenderDark from "virtual:icons/skill-icons/blender-dark";
	import BlenderLight from "virtual:icons/skill-icons/blender-light";
	import Css from "virtual:icons/skill-icons/css";
	import Html from "virtual:icons/skill-icons/html";
	import JavaScript from "virtual:icons/skill-icons/javascript";
	import PythonDark from "virtual:icons/skill-icons/python-dark";
	import PythonLight from "virtual:icons/skill-icons/python-light";
	import Rust from "virtual:icons/skill-icons/rust";
	import TauriDark from "virtual:icons/skill-icons/tauri-dark";
	import TauriLight from "virtual:icons/skill-icons/tauri-light";
	import TypeScript from "virtual:icons/skill-icons/typescript";
	import { Icon } from ".";

	type Props = HTMLAttributes<EventTarget>;

	let props: Props = $props();

	let theme = getTheme();
	let isThemeDark = $derived(theme.value() === "dark");
</script>

<div {...props} class="skills">
	<div class="category">
		<h3>Web</h3>

		<div class="grid">
			<Icon icon={Html} />
			<Icon icon={Css} />
			<Icon icon={TypeScript} />
			<Icon icon={JavaScript} />
		</div>
	</div>

	<div class="category">
		<h3>Native</h3>

		<div class="grid">
			<Icon icon={Rust} />
			{#if isThemeDark}
				<Icon icon={TauriDark} />
			{:else}
				<Icon icon={TauriLight} />
			{/if}
		</div>
	</div>

	<div class="category">
		<h3>General Purpose</h3>

		<div class="grid">
			{#if isThemeDark}
				<Icon icon={PythonDark} />
			{:else}
				<Icon icon={PythonLight} />
			{/if}
		</div>
	</div>

	<div class="category">
		<h3>Art</h3>

		<div class="grid">
			{#if isThemeDark}
				<Icon icon={BlenderDark} />
			{:else}
				<Icon icon={BlenderLight} />
			{/if}
		</div>
	</div>
</div>

<style lang="scss">
	$gap: 8px;

	.skills {
		width: 100%;

		display: flex;
		flex-direction: row;
		align-items: start;
		justify-content: space-around;
		gap: $gap;
	}

	.category {
		display: flex;
		flex-direction: column;
		align-items: center;

		width: 100%;
	}

	.grid {
		$cell-size: 2.4em;

		width: 50%;

		display: grid;
		grid-template-rows: $cell-size;
		grid-auto-rows: $cell-size;
		grid-template-columns: repeat(auto-fit, minmax($cell-size, 1fr));

		align-items: center;
		justify-items: center;
		gap: $gap;
	}
</style>
