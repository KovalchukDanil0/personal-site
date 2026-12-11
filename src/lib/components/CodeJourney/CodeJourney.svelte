<script lang="ts">
	import { FlipCard } from "..";
</script>

<!-- Make cards more interactive, for example when user hovers a card (it displayes some png and years) it rotates and shows info -->
<div class="code-journey">
	<FlipCard
		frontTitle="Game Development Course"
		frontDescription="I signed up for a programming course for juniors in Step It Academy"
	>
		Despite it was programming course I spent most of my time learning video editing, 3D modeling,
		and working with vector graphics. It was only the module dedicated to game development that
		helped me realize just how much I enjoy programming.
	</FlipCard>

	<FlipCard frontTitle="Horror Games" frontDescription="The genre that is easy to make">
		I spent a huge amount of time creating horror games all by myself, but the realization that I
		had to handle the assets, music, and script on my own made me give it up pretty quickly.
	</FlipCard>

	<FlipCard frontTitle="Python on Mobile?" frontDescription="Test">
		I had almost given up on it, but then I started learning Python programming right on my phone
		during Computer Science class. During that time, I created numerous graphics using the "turtle"
		module.
	</FlipCard>

	<FlipCard frontTitle="Test" frontDescription="Test">
		While studying at the university's Faculty of Computer Science, I met people with whom I
		developed native desktop software on C# as part of an exam assignment.
	</FlipCard>

	<FlipCard frontTitle="Test" frontDescription="Test">
		The war broke out, and I moved to the Czech Republic - only to discover that I was addicted to
		Full-Stack web development.
	</FlipCard>
</div>

<style lang="scss">
	@use "#styles/mixins" as m;

	.code-journey {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		gap: 35px;
		width: 100%;

		@include m.screen-small {
			flex-direction: column;
			gap: 15px;
		}
	}
</style>
