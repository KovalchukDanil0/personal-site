<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	interface Props extends HTMLAttributes<EventTarget> {
		children: Snippet;
	}

	let { children, ...restProps }: Props = $props();
</script>

<section {...restProps}>
	{@render children()}
</section>

<style lang="scss">
	section {
		display: flex;
		flex-direction: column;
		gap: 24px;
		align-items: start;
		justify-content: space-evenly;
		width: 100%;

		:global(> p) {
			margin: 0;
			padding: 0;
		}
	}
</style>
