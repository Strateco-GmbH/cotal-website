<script lang="ts">
	import { ArrowRight, Mail, Headphones, Briefcase, TrendingUp, GraduationCap } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import { contact } from '#lib/site.ts';

	const stellenportal = 'https://strateco.jobs.personio.de';
	const bewerbung = contact.emailBewerbung;

	const felder = [
		{
			icon: Headphones,
			title: 'Telefonie und Kundenbetreuung',
			text: 'Kundenanliegen annehmen, qualifizieren und im 1st Level beantworten.'
		},
		{
			icon: Briefcase,
			title: 'Backoffice',
			text: 'Schriftliche Bearbeitung bis zu den nachgelagerten internen und externen Prozessen.'
		},
		{
			icon: TrendingUp,
			title: 'Vertriebsunterstützung',
			text: 'Terminierung, Kampagnen und Nachverfolgung für Außendienstteams.'
		},
		{
			icon: GraduationCap,
			title: 'Quereinstieg',
			text: 'Wir arbeiten Sie ein, wenn Sprachgefühl, Sorgfalt und Freude am Kontakt stimmen.'
		}
	];
</script>

<Seo
	title="Jobs – COTAL"
	description="Arbeiten bei COTAL in Gießen und Aschaffenburg: Telefonie, Backoffice und Vertriebsunterstützung. Stellen im Portal der STRATECO Gruppe, Initiativbewerbungen jederzeit."
/>

<section class="bg-gradient-to-b from-white to-cotal-50/50 pb-16 pt-16 lg:pt-20">
	<div class="mx-auto max-w-5xl px-5 text-center lg:px-8">
		<SectionHead
			kicker="Jobs"
			align="center"
			title="Sie sind auf der Suche nach einer neuen Aufgabe?"
			level="h1"
			lead="Kein Problem – wir sind immer auf der Suche nach motivierten neuen Kollegen in einem breiten Aufgabenfeld."
		/>
	</div>
</section>

<section data-fade class="bg-white pb-16 pt-16 lg:pb-20 lg:pt-20">
	<div class="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:px-8">
		<div class="space-y-5 text-lg leading-relaxed text-ink/75">
			<p>
				Als Dienstleister in der Kommunikationsbranche muss man vielseitig bleiben. Und so versteht sich
				auch COTAL: Mit Kunden aus allen Branchen und den dadurch entstehenden, vielfältigen Aufgaben
				kommt selten Langeweile auf. Unsere Auftraggeber kommen aus den Bereichen der Logistik, der
				medizinischen Technik, Arztpraxen, der herstellenden Industrie, und sogar staatliche Einrichtungen
				sind dabei.
			</p>
			<p>
				Falls Sie einen guten Draht zu Menschen haben, keine Angst haben, wenn das Telefon klingelt, und
				Sie gut mit Sprache arbeiten können, dann suchen Sie nicht weiter: Sie sind bei uns bereits
				richtig.
			</p>
		</div>
		<div class="rounded-2xl bg-mist p-6 sm:p-8">
			<h2 class="font-semibold text-ink">Aktuell können wir Ihnen folgende Jobs anbieten</h2>
			<p class="mt-3 text-sm leading-relaxed text-ink/65">
				Alle offenen Stellen von COTAL und der STRATECO Gruppe stehen im gemeinsamen Bewerberportal.
				Filtern Sie dort auf COTAL, dann sehen Sie die Stellen an unseren Standorten Gießen und
				Aschaffenburg.
			</p>
			<a href={stellenportal} class="btn-cta-primary mt-10" rel="noopener">
				Hier geht's zu den Jobs
				<ArrowRight size={18} />
			</a>
			<p class="mt-3 text-xs text-ink/65">strateco.jobs.personio.de</p>
		</div>
	</div>
</section>

<section data-fade class="bg-mist py-20 lg:py-24">
	<div class="mx-auto max-w-6xl px-5 lg:px-8">
		<SectionHead kicker="Aufgabenfelder" title="Wo wir einstellen" />
		<div class="mt-10 grid gap-6 sm:grid-cols-2">
			{#each felder as feld (feld.title)}
				<div class="rounded-2xl border border-base-300 bg-white p-6">
					<span class="grid h-11 w-11 place-items-center rounded-full bg-cotal-50 text-cotal">
						<feld.icon size={20} strokeWidth={1.75} />
					</span>
					<h3 class="mt-4 font-semibold text-ink">{feld.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-ink/65">{feld.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section data-fade class="bg-white py-20 lg:py-24">
	<div class="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8">
		<div>
			<h2 class="text-3xl font-semibold leading-tight text-ink">Jetzt initiativ bewerben</h2>
			<p class="mt-4 text-lg leading-relaxed text-ink/70">
				Auch wenn gerade nichts für Sie dabei ist, können Sie uns gerne Ihre Unterlagen zukommen lassen.
				Wir melden uns zeitnah bei Ihnen.
			</p>
			<p class="mt-3 text-sm text-ink/65">Bewerbungen an {bewerbung}</p>
		</div>
		<div class="flex flex-wrap gap-3 lg:justify-end">
			<a
				href={`mailto:${bewerbung}?subject=${encodeURIComponent('Initiativbewerbung COTAL')}`}
				class="btn-cta-primary"
			>
				<Mail size={18} />
				Jetzt initiativ bewerben
			</a>
			<a href={`tel:${contact.phoneHref}`} class="btn-cta-ghost"
				>{contact.phone}</a
			>
		</div>
	</div>
</section>
