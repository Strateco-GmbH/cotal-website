<script lang="ts">
	import { Check, ArrowRight } from '@lucide/svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
</script>

<svelte:head>
	<title>Danke für Ihre Anfrage – COTAL</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="bg-gradient-to-b from-white to-cotal-50/50 py-20 lg:py-28">
	<div class="mx-auto max-w-3xl px-5 text-center lg:px-8">
		<span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cotal/10 text-cotal">
			<Check size={32} />
		</span>
		<div class="mt-8">
			<SectionHead
				align="center"
				level="h1"
				title="Danke, Ihre Anfrage ist angekommen."
				lead="Wir prüfen Ihr Anliegen und melden uns in der Regel am selben Werktag bei Ihnen."
			/>
		</div>
		<div class="mt-10 flex flex-wrap justify-center gap-3">
			<a class="btn-cta-primary" href="/">Zur Startseite <ArrowRight size={18} /></a>
			<a class="btn-cta-ghost" href="/leistungen/">Leistungen ansehen</a>
		</div>
	</div>
</section>
