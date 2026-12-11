<script lang="ts">
	import { Link, MetaTags } from "#components";
	import { m } from "#lib/paraglide/messages.js";
	import { resolve } from "$app/paths";
	import { page } from "$app/state";
</script>

<MetaTags title="Error" description="Error" />

<h1 class="error-code">{page.status}</h1>
<p>{page.error?.message ?? m["error.unknown"]()}</p>

<div class="links">
	<Link href={resolve("/")}>Return to homepage</Link>
	<Link href={resolve("/")}>Read blog</Link>
</div>

<style lang="scss">
	.error-code {
		color: var(--primary-color);
	}

	.links {
		display: flex;
		flex-direction: row;
	}
</style>
