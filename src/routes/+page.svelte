<script lang="ts">
	import {
		ArrowRight,
		Languages,
		PhoneCall,
		ClipboardList,
		Headphones,
		Briefcase,
		Network,
		Layers,
		TrendingUp,
		Smile,
		Eye,
		ChartBar,
		CalendarCheck,
		Activity,
		FileAudio,
		Database
	} from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Typewriter from '#lib/components/Typewriter.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import ServiceItem from '#lib/components/ServiceItem.svelte';
	import ClientCarousel from '#lib/components/ClientCarousel.svelte';
	import { contact } from '#lib/site.ts';
	import { leistungen, leistungsIntro, innovation, innovationIntro } from '#lib/content.ts';

	const icons = {
		Languages,
		PhoneCall,
		ClipboardList,
		Headphones,
		Briefcase,
		Network,
		Layers,
		TrendingUp,
		Smile,
		Eye,
		ChartBar,
		CalendarCheck,
		Activity,
		FileAudio,
		Database
	};

	const facts = [
		{ k: '2012', v: 'gegründet' },
		{ k: '2', v: 'Standorte' },
		{ k: '95 %', v: 'Empfehlungsquote' },
		{ k: 'alle', v: 'EU-Sprachen' }
	];
</script>

<Seo
	title="COTAL Communication – Dialog- und Service-Center in Gießen"
	description="COTAL erledigt Ihre Kommunikation schriftlich und per Telefon, in allen europäischen Sprachen. Inbound, Outbound, Backoffice, IT Support und BPO, als Teil der STRATECO Unternehmensgruppe."
/>

<!-- Hero -->
<section class="relative isolate flex min-h-[clamp(420px,72vh,820px)] items-center overflow-hidden">
	<img
		src="/img/typing-keyboard.webp"
		alt=""
		aria-hidden="true"
		class="absolute inset-0 h-full w-full object-cover"
		width="1400"
		height="788"
		fetchpriority="high"
	/>
	<div
		class="absolute inset-0 bg-[rgba(30,26,28,0.58)] bg-gradient-to-b from-[rgba(30,26,28,0.72)] via-[rgba(30,26,28,0.5)] to-[rgba(30,26,28,0.7)]"
		aria-hidden="true"
	></div>

	<div class="relative mx-auto max-w-4xl px-5 py-24 text-center sm:py-28 lg:py-32">
		<p class="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
			Dialog- und Service-Center · Gießen
		</p>
		<h1
			class="mt-6 text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-6xl [text-wrap:balance]"
		>
			COTAL Communication
			<br />
			<Typewriter words={['Freundlich', 'Kompetent', 'Vielseitig']} tone="dark" />
		</h1>
		<p class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
			Als innovatives Dialog- und Service-Center erledigen wir für Sie effizient jede gewünschte
			Kommunikation, schriftlich oder per Telefon. Selbstverständlich betreuen wir auch alle anderen
			Kanäle wie Chats und soziale Medien.
		</p>
		<div class="mt-10 flex flex-wrap items-center justify-center gap-3">
			<a href="/kontakt/" class="btn-cta-primary">
				Anfrage senden
				<ArrowRight size={18} />
			</a>
			<a
				href="/#leistungen"
				class="btn-cta-outline"
				>Leistungen ansehen</a
			>
		</div>
	</div>
</section>

<!-- Zahlen -->
<section class="border-b border-base-300 bg-white">
	<dl class="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 text-center sm:grid-cols-4 lg:px-8">
		{#each facts as item (item.v)}
			<div>
				<dt class="text-2xl font-semibold text-ink">{item.k}</dt>
				<dd class="text-sm text-ink/65">{item.v}</dd>
			</div>
		{/each}
	</dl>
</section>

<!-- Über uns -->
<section id="ueber-uns" data-fade class="bg-white py-20 lg:py-24">
	<div class="mx-auto max-w-6xl px-5 lg:px-8">
		<SectionHead
			kicker="Über uns"
			title="Energie eines Start-ups, Erfahrung von Experten"
			align="center"
			width="full"
		/>
		<div class="mx-auto mt-8 max-w-3xl space-y-5 text-center text-lg leading-relaxed text-ink/75">
			<p>
				Wir agieren als Ihre mobile und flexible Sachbearbeitung. Damit Sie jederzeit die Kontrolle
				behalten, bieten wir Ihnen außerordentliche Transparenz im Verbund mit modernster funktionaler
				Technik. So ist unser Team vollständig in Ihre Prozesse integriert.
			</p>
			<p>
				Wenn Sie einen besonders flexiblen, leistungsstarken und innovativen Dienstleister suchen, sind
				Sie bei uns richtig – überzeugen Sie sich selbst.
				<a class="font-medium text-cotal underline underline-offset-2 hover:no-underline" href="/ueber-uns/"
					>Mehr über COTAL</a
				>
			</p>
		</div>
	</div>
</section>

<!-- Leistungen -->
<section id="leistungen" data-fade class="bg-mist py-20 lg:py-24">
	<div class="mx-auto max-w-6xl px-5 lg:px-8">
		<SectionHead
			kicker="Leistungen"
			title="Leistungen – das nehmen wir wörtlich"
			lead={leistungsIntro}
			align="center"
		/>

		<div class="mt-16 space-y-16">
			{#each leistungen as block (block.title)}
				<div>
					<div class="flex items-baseline gap-4 border-b border-base-300 pb-4">
						<h3 class="text-2xl font-semibold text-ink">{block.title}</h3>
						<span class="text-sm text-ink/65">{block.items.length} Bausteine</span>
					</div>
					<ul data-fade class="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-14">
						{#each block.items as item, i (item.title)}
							<li
								class="w-full sm:w-[calc(50%-1rem)] {block.items.length === 7
									? 'lg:w-[calc(25%-1.5rem)]'
									: 'lg:w-[calc(33.333%-1.34rem)]'}"
							>
								<ServiceItem
									icon={icons[item.icon]}
									title={item.title}
									text={item.text}
									index={i}
									layout="card"
								/>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
		<div class="mt-14 flex justify-center">
			<a href="/leistungen/" class="btn-cta-ghost">
				Alle Leistungen im Detail
				<ArrowRight size={18} />
			</a>
		</div>
	</div>
</section>

<!-- Innovation -->
<section id="innovation" data-fade class="bg-white py-20 lg:py-24">
	<div class="mx-auto max-w-6xl px-5 lg:px-8">
		<SectionHead
			kicker="Innovation"
			title="Innovative Transparenz bei Dialog und Service"
			lead={innovationIntro}
			align="center"
		/>
		<div class="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
			{#each innovation as item, i (item.title)}
				<ServiceItem
					icon={icons[item.icon]}
					title={item.title}
					text={item.text}
					index={i}
					layout="card"
				/>
			{/each}
		</div>
	</div>
</section>

<!-- Kunden -->
<section id="kunden" data-fade class="bg-mist py-20 lg:py-24">
	<div class="mx-auto max-w-6xl px-5 lg:px-8">
		<SectionHead kicker="Kunden" title="Unsere Kunden, mit 95 % Empfehlungsquote" align="center" />
		<div class="mt-12">
			<ClientCarousel>
				{#snippet actions()}
					<a href="/referenzen/" class="btn-cta-ghost">
						Referenzen ansehen
						<ArrowRight size={18} />
					</a>
				{/snippet}
			</ClientCarousel>
		</div>
	</div>
</section>

<!-- Kontakt-Teaser -->
<section id="kontakt" data-fade class="section-ink py-20 text-white lg:py-24">
	<div class="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:px-8">
		<div>
			<h2 class="text-3xl font-semibold leading-tight sm:text-4xl">
				Sie suchen einen flexiblen, leistungsstarken Dienstleister?
			</h2>
			<p class="mt-4 max-w-xl text-lg leading-relaxed text-white/70">
				Überzeugen Sie sich selbst. Wir antworten auf Ihre Anfrage in der Regel am selben Werktag.
			</p>
			<p class="mt-3 text-sm text-white/60">
				{contact.locations[0].street} · {contact.locations[0].city} | {contact.locations[1].street} · {contact
					.locations[1].city}
			</p>
		</div>
		<div class="flex flex-wrap gap-3 lg:justify-end">
			<a href="/kontakt/" class="btn-cta-primary">Kontakt aufnehmen</a>
			<a
				href={`tel:${contact.phoneHref}`}
				class="btn-cta-outline">{contact.phone}</a
			>
		</div>
	</div>
</section>
