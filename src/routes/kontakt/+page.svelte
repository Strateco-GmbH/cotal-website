<script lang="ts">
	import { ArrowRight, Check, Mail, Phone, MapPin, Clock } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import { contact } from '#lib/site.ts';

	let name = $state('');
	let firma = $state('');
	let email = $state('');
	let telefon = $state('');
	let bereich = $state('Inbound');
	let nachricht = $state('');
	let consent = $state(false);
	let touched = $state(false);
	let gesendet = $state(false);

	const bereiche = ['Inbound', 'Outbound', 'BPO / Outsourcing', 'IT Support', 'Sonstiges'];

	const fehler = $derived({
		name: name.trim().length < 2,
		email: !/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email.trim()),
		nachricht: nachricht.trim().length < 10,
		consent: !consent
	});

	const gueltig = $derived(!Object.values(fehler).some(Boolean));

	function absenden(e: SubmitEvent) {
		touched = true;
		if (!gueltig) {
			e.preventDefault();
			return;
		}
		/* Kein preventDefault: Netlify Forms übernimmt den POST und zeigt /danke/ */
		gesendet = true;
	}
</script>

<!-- Zurück-Button: Seite kommt aus dem Browser-Cache, Absenden wieder freigeben -->
<svelte:window onpageshow={() => (gesendet = false)} />

<Seo
	title="Kontakt – COTAL"
	description="Kontakt zu COTAL: Telefon, E-Mail und Standorte in Gießen und Aschaffenburg. Anfragen beantworten wir in der Regel am selben Werktag."
/>

<section class="bg-gradient-to-b from-white to-cotal-50/50 pb-16 pt-16 lg:pt-20">
	<div class="mx-auto max-w-5xl px-5 text-center lg:px-8">
		<SectionHead
			kicker="Kontakt"
			align="center"
			title="Sprechen wir über Ihr Projekt" level="h1"
			lead="Erzählen Sie kurz, worum es geht. Wir melden uns mit einem konkreten Vorschlag, in der Regel am selben Werktag."
		/>
	</div>
</section>

<section data-fade class="bg-white pb-20 pt-14 lg:pb-24 lg:pt-16">
	<div class="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-8">
		<form
			name="kontakt"
			method="POST"
			action="/danke/"
			data-netlify="true"
			netlify-honeypot="bot-field"
			class="rounded-2xl border border-base-300 bg-white p-6 sm:p-8"
			onsubmit={absenden}
			novalidate
		>
			<input type="hidden" name="form-name" value="kontakt" />
			<p class="hidden">
				<label>Nicht ausfüllen: <input name="bot-field" /></label>
			</p>
			<div class="grid gap-5 sm:grid-cols-2">
				<label class="block">
					<span class="text-sm font-medium text-ink">Name *</span>
					<input
						class="mt-1.5 w-full rounded-lg border border-base-300 bg-white px-3 py-2.5 text-ink outline-none focus:border-cotal {touched &&
						fehler.name
							? 'border-error'
							: ''}"
						name="name"
						bind:value={name}
						autocomplete="name"
						aria-invalid={touched && fehler.name}
					/>
					{#if touched && fehler.name}<span class="mt-1 block text-xs text-error"
							>Bitte Namen angeben.</span
						>{/if}
				</label>

				<label class="block">
					<span class="text-sm font-medium text-ink">Unternehmen</span>
					<input
						class="mt-1.5 w-full rounded-lg border border-base-300 bg-white px-3 py-2.5 text-ink outline-none focus:border-cotal"
						name="unternehmen"
						bind:value={firma}
						autocomplete="organization"
					/>
				</label>

				<label class="block">
					<span class="text-sm font-medium text-ink">E-Mail *</span>
					<input
						type="email"
						class="mt-1.5 w-full rounded-lg border border-base-300 bg-white px-3 py-2.5 text-ink outline-none focus:border-cotal {touched &&
						fehler.email
							? 'border-error'
							: ''}"
						name="email"
						bind:value={email}
						autocomplete="email"
						aria-invalid={touched && fehler.email}
					/>
					{#if touched && fehler.email}<span class="mt-1 block text-xs text-error"
							>Bitte eine gültige E-Mail-Adresse angeben.</span
						>{/if}
				</label>

				<label class="block">
					<span class="text-sm font-medium text-ink">Telefon</span>
					<input
						type="tel"
						class="mt-1.5 w-full rounded-lg border border-base-300 bg-white px-3 py-2.5 text-ink outline-none focus:border-cotal"
						name="telefon"
						bind:value={telefon}
						autocomplete="tel"
					/>
				</label>
			</div>

			<fieldset class="mt-5">
				<legend class="text-sm font-medium text-ink">Worum geht es?</legend>
				<div class="mt-2 flex flex-wrap gap-2">
					{#each bereiche as b (b)}
						<label class="cursor-pointer">
							<input type="radio" name="bereich" value={b} bind:group={bereich} class="peer sr-only" />
							<span
								class="inline-block rounded-full border border-base-300 px-4 py-1.5 text-sm text-ink/70 transition peer-checked:border-cotal peer-checked:bg-cotal peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cotal"
								>{b}</span
							>
						</label>
					{/each}
				</div>
			</fieldset>

			<label class="mt-5 block">
				<span class="text-sm font-medium text-ink">Nachricht *</span>
				<textarea
					rows="5"
					class="mt-1.5 w-full rounded-lg border border-base-300 bg-white px-3 py-2.5 text-ink outline-none focus:border-cotal {touched &&
					fehler.nachricht
						? 'border-error'
						: ''}"
					name="nachricht"
					bind:value={nachricht}
					aria-invalid={touched && fehler.nachricht}
				></textarea>
				{#if touched && fehler.nachricht}<span class="mt-1 block text-xs text-error"
						>Bitte beschreiben Sie Ihr Anliegen in ein bis zwei Sätzen.</span
					>{/if}
			</label>

			<label class="mt-5 flex items-start gap-3 text-sm text-ink/70">
				<input
					type="checkbox"
					name="einwilligung"
					value="ja"
					aria-invalid={touched && fehler.consent}
					bind:checked={consent}
					class="mt-0.5 h-4 w-4 rounded border-base-300 accent-[var(--color-cotal)]"
				/>
				<span>
					Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage gespeichert
					werden. Details in der <a class="underline hover:text-cotal" href="/datenschutz/">Datenschutzerklärung</a>.
				</span>
			</label>
			{#if touched && fehler.consent}<span class="mt-1 block text-xs text-error"
					>Bitte Einwilligung bestätigen.</span
				>{/if}

			<button type="submit" class="btn-cta-primary mt-6 w-full" disabled={gesendet}>
				{gesendet ? 'Wird gesendet …' : 'Anfrage absenden'}
				<ArrowRight size={18} />
			</button>
			<p class="mt-3 text-xs text-ink/65">
				Ihre Angaben gehen direkt an unser Team. Eine Kopie erhalten Sie nicht automatisch; wir melden
				uns in der Regel am selben Werktag.
			</p>
		</form>

		<div class="space-y-8">
			<div class="rounded-2xl bg-mist p-6">
				<h2 class="text-sm font-semibold uppercase tracking-widest text-ink/65">Direkt</h2>
				<ul class="mt-4 space-y-3 text-ink/80">
					<li class="flex items-start gap-3">
						<Phone size={18} class="mt-0.5 shrink-0 text-cotal" />
						<a class="hover:text-cotal" href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
					</li>
					<li class="flex items-start gap-3">
						<Mail size={18} class="mt-0.5 shrink-0 text-cotal" />
						<a class="hover:text-cotal" href={`mailto:${contact.email}`}>{contact.email}</a>
					</li>
					<li class="flex items-start gap-3">
						<Clock size={18} class="mt-0.5 shrink-0 text-cotal" />
						<span>{contact.hours}</span>
					</li>
				</ul>
			</div>

			<div class="grid gap-4 sm:grid-cols-2">
				{#each contact.locations as loc (loc.name)}
					<div class="rounded-2xl border border-base-300 p-5">
						<p class="flex items-center gap-2 text-sm font-semibold text-ink">
							<MapPin size={16} class="text-cotal" /> {loc.name}
						</p>
						<p class="mt-2 text-sm leading-relaxed text-ink/65">{loc.street}<br />{loc.city}</p>
					</div>
				{/each}
			</div>

			<div class="rounded-2xl border border-base-300 p-6">
				<h2 class="flex items-center gap-2 text-sm font-semibold text-ink">
					<Check size={16} class="text-cotal" /> Was wir in der ersten Antwort liefern
				</h2>
				<ul class="mt-3 space-y-2 text-sm text-ink/65">
					<li>Eine Einschätzung, ob und wie wir Ihr Volumen abdecken.</li>
					<li>Einen Vorschlag für das passende Leistungsmodul.</li>
					<li>Einen Termin für ein 20-Minuten-Gespräch.</li>
				</ul>
			</div>
		</div>
	</div>
</section>
