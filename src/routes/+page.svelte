<script lang="ts">
	import { Experience, Link, MetaTags, Ticker } from "#components";
	import { email, github, linkedIn } from "#lib/info.js";
	import { resolve } from "$app/paths";
</script>

<MetaTags description="Home Page description" />

<section>
	<h1 class="header">
		Hey, I'm <Ticker content={["Danylo", "Dan", "Daniel", "Danil"]} /> !
	</h1>

	<p class="details">Software Engineer, based in Czech Republic, Prague</p>
</section>

<section>
	<h2>About Me</h2>

	<p>I enjoy coding fast-performing applications with a unique, quirky design.</p>

	<div class="buttons">
		<Link href={github} variant="arrow-right" newTab>GitHub</Link>
		<Link href={linkedIn} variant="arrow-right" newTab>LinkedIn</Link>
		<Link href="mailto:{email}" variant="arrow-right">Write an email</Link>
	</div>
</section>

<section>
	<h2>Experience</h2>

	<Experience.Card>
		<Experience.Role
			position="Tagging Specialist"
			period="2026 - Present"
			link={{ href: "https://vml.com/czech-republic", title: "VML" }}
		>
			<ul>
				<li>
					Implemented, configured, tested, and maintained web tags using Tag Management Systems
					(e.g. Google Tag Manager, Adobe Launch)
				</li>
				<li>
					Ensured accurate tracking of user interactions, website events, campaigns, and conversions
					across digital platform
				</li>
			</ul>
		</Experience.Role>

		<Experience.Role
			position="Content Editor"
			period="2022 - 2025"
			link={{ href: "https://vml.com/czech-republic", title: "VML" }}
		>
			<ul>
				<li>Worked with CMS, managed content updates, ran SEO check</li>
				<li>Communicated with QA, PM and the rest of Content Editors</li>
				<li>
					Created a Browser Extension <Link
						href="https://github.com/KovalchukDanil0/AEMFixes"
						underline
						newTab>github.com/KovalchukDanil0/AEMFixes</Link
					> to increase productivity of team by automating repetitive work
				</li>
			</ul>
		</Experience.Role>

		<Experience.Role
			position="Coursework in BS (Degree)"
			period="2020 - 2022"
			link={{ href: "https://vml.com/czech-republic", title: "Mariupol University" }}
		>
			<ul>
				<li>Studied higher mathematics and low-level programmng in C++/C#</li>
			</ul>
		</Experience.Role>
	</Experience.Card>
</section>

<section>
	<h2>Projects</h2>
</section>

<section>
	<h2>Skills</h2>
</section>

<Link href={resolve("/skills")}>See my skills</Link>

<style lang="scss">
	@use "#styles/mixins" as m;

	.header {
		display: inline-flex;
		white-space: pre;
	}

	.details {
		text-decoration-style: wavy;
		text-decoration-color: var(--primary-color);
		text-decoration-thickness: 2px;
		text-decoration-line: underline;
	}

	section {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		align-items: start;
		justify-content: space-evenly;
		width: 100%;

		:global(> p) {
			margin: 0;
			padding: 0;
		}

		> .buttons {
			display: flex;
			flex-direction: row;
			gap: 1ch;
		}
	}
</style>
