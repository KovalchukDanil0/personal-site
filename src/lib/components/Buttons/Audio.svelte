<script lang="ts">
	import type { HTMLAudioAttributes } from "svelte/elements";
	import { Button } from ".";

	interface Props extends HTMLAudioAttributes {
		files: string[];
	}

	let { files, ...restProps }: Props = $props();

	let audioElm = $state<HTMLAudioElement>();
</script>

<Button
	onclick={() => {
		if (!audioElm) {
			return;
		}

		audioElm.currentTime = 0;
		audioElm.play();
	}}
>
	<audio {...restProps} bind:this={audioElm} preload="none" controlslist="nodownload">
		<div>
			<p>Your browser doesn't support HTML5 audio</p>
		</div>

		{#each files as file}
			<source src={file} />
		{/each}
	</audio>
</Button>
