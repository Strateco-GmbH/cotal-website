<script lang="ts">
	import {
		ArrowRight,
		Handshake,
		Building2,
		Quote,
		HeartHandshake,
		ShieldCheck,
		Lightbulb,
		Scale,
		Users,
		Star
	} from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import ServiceItem from '#lib/components/ServiceItem.svelte';
	import { leitbild } from '#lib/content.ts';

	const icons = { HeartHandshake, ShieldCheck, Lightbulb, Scale, Users, Star };
</script>

<Seo
	title="Über uns – COTAL"
	description="Seit 2012 in Gießen, seit 2016 Teil der STRATECO Unternehmensgruppe: Wer COTAL ist, wie wir arbeiten und nach welchem Leitbild."
/>

<section class="bg-gradient-to-b from-white to-cotal-50/50 pb-16 pt-16 lg:pt-20">
	<div class="mx-auto max-w-5xl px-5 text-center lg:px-8">
		<SectionHead
			kicker="Über uns"
			align="center"
			title="Expertise und Engagement für Ihr CRM"
			level="h1"
			lead="Ihre Kundenbeziehungen sind mit das Wertvollste, was Ihr Unternehmen besitzt. Und ebenso wie Ihre Hausbank Ihre Finanzen verwaltet, sieht COTAL es als seine Aufgabe an, diese Kundenwerte zu pflegen und zu vermehren: zuverlässig, partnerschaftlich und engagiert."
		/>
	</div>
</section>

<section data-fade class="bg-white pb-20 pt-14 lg:pb-24 lg:pt-16">
	<div class="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:px-8">
		<div class="space-y-5 text-lg leading-relaxed text-ink/75">
			<p>
				Aufbauend auf vielen Jahren Berufserfahrung im Vertrieb sowie der Gestaltung und Optimierung von
				Geschäftsprozessen für Direktvertrieb, Kundenbetreuung und Innendienst wurde 2012 COTAL
				gegründet. Der Standort des Unternehmens in Gießen liegt gut erreichbar, in der Mitte Deutschlands
				und in unmittelbarer Nähe zum Rhein-Main-Gebiet. 2021 kam Aschaffenburg als zweiter Standort dazu.
			</p>
			<p>
				2016 begann für COTAL eine neue Ära: als Teil der STRATECO Unternehmensgruppe mit Sitz in Bad
				Homburg erweiterten sich das Kompetenzspektrum und die Leistungsfähigkeit. Von der
				Strategieberatung und Konzeption über Technologieberatung und Implementierung bis hin zu
				„Marketing as a Service“ können wir unseren gemeinsamen Kunden nun ein umfassendes
				Leistungsportfolio bieten. Im Mittelpunkt steht dabei immer nur eines: exzellente Ergebnisse für
				unsere Kunden zu erreichen.
			</p>
			<p class="font-medium text-ink">Wir haben Sie neugierig gemacht? Fordern Sie uns heraus!</p>
			<a href="/kontakt/" class="btn-cta-primary">
				Kontakt aufnehmen
				<ArrowRight size={18} />
			</a>
		</div>

		<div class="space-y-6">
			<div class="rounded-2xl bg-mist p-6 sm:p-8">
				<p class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cotal">
					<Building2 size={16} /> Ein starkes Netzwerk
				</p>
				<p class="mt-3 leading-relaxed text-ink/75">
					Mit STRATECO haben wir einen einzigartigen Partner und Taktgeber an unserer Seite, der uns den
					Zugang zu einem ganzen Pool an Experten aus den unterschiedlichsten Disziplinen ermöglicht.
				</p>
				<p class="mt-3 text-sm text-ink/65">Problemlösungskompetenz at its best.</p>
				<a
					href="https://www.strateco.de"
					class="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cotal hover:underline"
					rel="noopener">Zur STRATECO Unternehmensgruppe <ArrowRight size={14} /></a
				>
			</div>
			<div class="rounded-2xl bg-ink p-6 text-white sm:p-8">
				<p class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
					<Handshake size={16} /> Unsere Geschichte
				</p>
				<dl class="mt-4 space-y-3 text-sm">
					<div class="flex gap-4">
						<dt class="w-12 shrink-0 font-semibold text-white">2012</dt>
						<dd class="text-white/70">Gründung von COTAL in Gießen</dd>
					</div>
					<div class="flex gap-4">
						<dt class="w-12 shrink-0 font-semibold text-white">2016</dt>
						<dd class="text-white/70">Teil der STRATECO Unternehmensgruppe (Bad Homburg)</dd>
					</div>
					<div class="flex gap-4">
						<dt class="w-12 shrink-0 font-semibold text-white">2021</dt>
						<dd class="text-white/70">Zweiter Standort in Aschaffenburg</dd>
					</div>
				</dl>
			</div>
		</div>
	</div>
</section>

<section data-fade class="bg-mist py-20 lg:py-24">
	<div class="mx-auto max-w-6xl px-5 lg:px-8">
		<SectionHead
			kicker="Leitbild"
			title="Das COTAL Leitbild"
			lead="Der Maßstab, an dem Sie uns messen können."
		/>
		<div class="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
			{#each leitbild as item, i (item.title)}
				<ServiceItem icon={icons[item.icon]} title={item.title} text={item.text} index={i} />
			{/each}
		</div>
	</div>
</section>

<section data-fade class="bg-white py-20 lg:py-24">
	<div class="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8">
		<figure class="rounded-2xl border border-base-300 p-8">
			<Quote size={22} class="text-cotal-100" />
			<blockquote class="mt-3 text-lg leading-relaxed text-ink/80">
				„Als innovatives Dialog- und Service-Center erledigen wir für Sie effizient jede gewünschte
				Kommunikation, schriftlich oder per Telefon. Selbstverständlich betreuen wir auch alle anderen
				Kanäle wie Chats und soziale Medien.“
			</blockquote>
			<figcaption class="mt-4 text-sm text-ink/65">COTAL Communication</figcaption>
		</figure>
		<div>
			<h2 class="text-2xl font-semibold leading-tight text-ink">Lernen Sie uns im Gespräch kennen</h2>
			<p class="mt-3 leading-relaxed text-ink/70">
				Ob Telefonzentrale, ganze Abteilung oder Kampagne: Eine kurze Schilderung reicht, wir sagen Ihnen
				direkt, was wir übernehmen können.
			</p>
			<a href="/kontakt/" class="btn-cta-primary mt-5">Anfrage senden</a>
		</div>
	</div>
</section>
