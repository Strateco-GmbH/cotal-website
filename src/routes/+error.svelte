<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Seite nicht gefunden – COTAL</title>
</svelte:head>

<section class="bg-white py-24">
	<div class="mx-auto max-w-xl px-5 text-center">
		<p class="text-sm font-semibold uppercase tracking-[0.2em] text-cotal">404</p>
		<h1 class="mt-3 text-3xl font-semibold text-ink">Diese Seite gibt es nicht</h1>
		<p class="mt-3 text-ink/65">
			Der Pfad <code class="rounded bg-mist px-1.5 py-0.5 text-sm text-ink/80">{page.url.pathname}</code>
			ist unbekannt. Zurück zur Startseite oder direkt zu den Leistungen.
		</p>
		<div class="mt-7 flex justify-center gap-3">
			<a href="/" class="btn-cta-primary">Zur Startseite</a>
			<a href="/#leistungen" class="btn-cta-ghost">Leistungen</a>
		</div>
	</div>
</section>
