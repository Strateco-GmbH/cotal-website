<script lang="ts">
	import { Quote } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import ClientCarousel from '#lib/components/ClientCarousel.svelte';
	import { kundenzitate } from '#lib/content.ts';
</script>

<Seo
	title="Referenzen – COTAL"
	description="Ausgewählte Projekte aus Logistik, Medizintechnik, Industrie und Messewesen: Kundenstimmen zur Zusammenarbeit mit COTAL."
/>

<section class="bg-gradient-to-b from-white to-cotal-50/50 pb-16 pt-16 lg:pt-20">
	<div class="mx-auto max-w-5xl px-5 text-center lg:px-8">
		<SectionHead
			kicker="Referenzen"
			align="center"
			title="Was wären wir ohne Sie, unsere Kunden?"
			level="h1"
			lead="Die nachfolgende Auswahl an erfolgreichen Projekten steht exemplarisch für unser breites Branchenspektrum und die verschiedenen Leistungsmodule, die wir Ihnen anbieten können. Weitere Beispiele, auch für Ihre spezifischen Anforderungen, stellen wir Ihnen gerne im persönlichen Gespräch vor!"
		/>
	</div>
</section>

<section class="bg-white pb-20 pt-16 lg:pb-24 lg:pt-20">
	<div data-fade class="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3 lg:px-8">
		{#each kundenzitate as ref (ref.name)}
			<figure class="ref-card flex flex-col rounded-2xl p-7">
				<p class="text-xs font-semibold uppercase tracking-[0.16em] text-cotal">{ref.title}</p>
				<blockquote class="mt-4 flex-1 text-base leading-relaxed text-ink/75">
					<Quote size={18} class="mb-2 text-cotal/35" />
					{ref.quote}
				</blockquote>
				<figcaption class="mt-6 border-t border-cotal/25 pt-4">
					<p class="font-semibold text-ink">{ref.name}</p>
					<p class="text-sm text-ink/65">{ref.role}</p>
				</figcaption>
			</figure>
		{/each}
	</div>
</section>

<section class="bg-mist py-20 lg:py-24">
	<div class="mx-auto max-w-6xl px-5 lg:px-8">
		<SectionHead kicker="Kunden" title="Unsere Kunden, mit 95 % Empfehlungsquote" align="center" />
		<div class="mt-10">
			<ClientCarousel />
		</div>
	</div>
</section>

<section class="section-ink py-16 text-white">
	<div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 lg:px-8">
		<p class="text-xl font-semibold">Passt Ihr Projekt in dieses Bild?</p>
		<a href="/kontakt/" class="btn-cta-primary">Projekt besprechen</a>
	</div>
</section>
