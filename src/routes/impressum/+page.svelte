<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { impressum, haftung } from '#lib/legal.ts';
</script>

<Seo
	title="Impressum – COTAL"
	description="Impressum und Anbieterkennzeichnung von COTAL, einer Marke der STRATECO GmbH."
/>

<section class="bg-white py-16 lg:py-20">
	<div class="mx-auto max-w-3xl px-5 lg:px-8">
		<h1 class="text-3xl font-semibold text-ink sm:text-4xl">Impressum</h1>

		<div class="mt-8 grid gap-8 sm:grid-cols-2">
			{#each impressum.standorte as s (s.name)}
				<div class="rounded-2xl border border-base-300 p-5">
					<h2 class="font-semibold text-ink">{s.name}</h2>
					<p class="mt-2 text-ink/75">
						{#each s.zeilen as z (z)}<span class="block">{z}</span>{/each}
					</p>
					<p class="mt-3 text-sm text-ink/65">
						Telefon: {s.telefon}<br />
						Telefax: {s.telefax}
					</p>
				</div>
			{/each}
		</div>

		<div class="mt-8 space-y-6 text-ink/75">
			<div>
				<h2 class="font-semibold text-ink">Betriebsleitung</h2>
				<p class="mt-2">{impressum.betriebsleitung}</p>
			</div>

			<div>
				<h2 class="font-semibold text-ink">COTAL – eine Marke der</h2>
				<p class="mt-2">
					{#each impressum.marke.zeilen as z (z)}<span class="block">{z}</span>{/each}
				</p>
				<p class="mt-3 text-sm">
					Telefon: {impressum.marke.telefon}<br />
					Telefax: {impressum.marke.telefax}<br />
					<a class="underline hover:text-cotal" href="https://www.strateco.de">{impressum.marke.web}</a>
				</p>
			</div>

			<div>
				<h2 class="font-semibold text-ink">{impressum.gesellschaft.name}</h2>
				<p class="mt-2 text-sm leading-relaxed">
					Geschäftsführer: {impressum.gesellschaft.geschaeftsfuehrer}<br />
					{impressum.gesellschaft.register}<br />
					USt-IdNr.: {impressum.gesellschaft.ustId}<br />
					Steuernummer: {impressum.gesellschaft.steuernummer}
				</p>
			</div>

			<div>
				<h2 class="font-semibold text-ink">Webdesign, Konzeption, Umsetzung</h2>
				<p class="mt-2">{impressum.webdesign}</p>
			</div>

			<div>
				<h2 class="font-semibold text-ink">Hinweisgebermeldeportal</h2>
				<p class="mt-2">
					<a class="underline hover:text-cotal" href={impressum.hinweisgeber}
						>app.whistle-report.com – Meldeportal</a
					>
				</p>
			</div>

			{#each haftung as h (h.titel)}
				<div>
					<h2 class="font-semibold text-ink">{h.titel}</h2>
					<p class="mt-2 text-sm leading-relaxed">{h.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>
