<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLButtonAttributes } from "svelte/elements";

	interface Props extends HTMLButtonAttributes {
		frontTitle: string;
		frontDescription: string;
		children: Snippet;
	}

	let { frontTitle, frontDescription, children, ...restProps }: Props = $props();

	type FlippedType = "right" | "left";
	let flipped = $state(false);
	let flippedSide = $state<FlippedType>();
</script>

<button
	{...restProps}
	class="flip-card"
	class:flipped-left={flipped && flippedSide === "left"}
	class:flipped-right={flipped && flippedSide === "right"}
	onclick={({ currentTarget, clientX }) => {
		const rect = currentTarget.getBoundingClientRect();
		const middle = rect.left + rect.width / 2;

		flippedSide = clientX < middle ? "left" : "right";
		flipped = !flipped;
	}}
	aria-pressed={flipped}
	aria-label={flipped ? "Show front of card" : "Show back of card"}
>
	<div class="card-inner">
		<div class="card-face card-front" aria-hidden={flipped}>
			<h3>{frontTitle}</h3>
			<p>{frontDescription}</p>
			<span class="hint">See details ↗</span>
		</div>

		<div class="card-face card-back" aria-hidden={!flipped}>
			<p>{@render children?.()}</p>
		</div>
	</div>
</button>

<style lang="scss">
	/*.card {

		border-style: dashed;
		border-width: 2px;
		border-radius: 10px;
		padding: 20px;
		width: 25%;
		text-align: center;

		@include m.screen-small {
			width: 100%;
		}
	}*/

	@use "#styles/mixins" as m;

	button.flip-card {
		width: 25%;
		border: none;
		background: transparent;
		cursor: pointer;
		perspective: 1000px;
		padding: 0;

		&:focus-visible {
			outline-width: 3px;
			outline-offset: 5px;
			outline-style: solid;
			outline-color: var(--tertiary-color);
		}
	}

	.card-inner {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		transform-style: preserve-3d;
		transition-property: transform;
		transition-duration: 600ms;
		transition-timing-function: cubic-bezier(0.2, 0.7, 0.2, 1);
		position: relative;

		.flipped-right & {
			transform: rotateY(180deg);
		}

		.flipped-left & {
			transform: rotateY(-180deg);
		}
	}

	.card-face {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 3px;
		height: 100%;
		width: 100%;
		padding: 28px 14px;
		color: var(--text-color);
		border-radius: 16px;
		border-style: solid;
		border-width: 1px;
		backface-visibility: hidden;
		background-color: var(--background-color);
		text-align: center;
	}

	.card-front {
		border-color: var(--secondary-color);
		position: absolute;

		&:hover {
			border-color: var(--primary-color);
		}
	}

	.card-back {
		border-color: var(--primary-color);
		color: var(--text-color);
		transform: rotateY(180deg);
	}

	.hint {
		margin-top: 20px;
		font-size: 12px;
	}

	p {
		margin: 0;
		padding: 0;
	}
</style>
