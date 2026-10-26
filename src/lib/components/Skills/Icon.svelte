<script lang="ts">
	import type { Component } from "svelte";
	import type { SVGAttributes } from "svelte/elements";

	type Attributes = SVGAttributes<SVGSVGElement>;

	interface Props extends Omit<Attributes, "children"> {
		icon: Component<Attributes>;
	}

	let { icon: Icon, ...restProps }: Props = $props();
</script>

<Icon {...restProps} width="2.4em" height="2.4em" />
