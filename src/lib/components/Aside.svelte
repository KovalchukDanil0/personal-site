<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { Navigation } from ".";
	import { Toggles } from "./Navigation";

	interface Props extends Omit<HTMLAttributes<EventTarget>, "children"> {
		width: number;
	}

	let { width, ...restProps }: Props = $props();
</script>

<aside {...restProps} style:width="{width}px">
	<Navigation />

	<Toggles />
</aside>

<style lang="scss">
	@use "#styles/mixins" as m;
	@use "#styles/variables" as v;

	aside {
		$margin: 16px;
		$height: calc(100dvh - (2 * v.$body-padding) - $margin * 2);

		position: sticky;
		top: calc((100dvh - $height) / 2);
		display: flex;
		flex-direction: column;
		height: $height;
		margin: $margin 0;

		@include m.screen-small {
			display: none;
		}
	}
</style>
