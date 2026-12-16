<script lang="ts">
	import { Mail, Phone, MapPin, Clock } from '@lucide/svelte';
	import { contact } from '#lib/site.ts';
	import { impressum } from '#lib/legal.ts';

	const footerLinks = [
		{ href: '/#ueber-uns', label: 'Über uns' },
		{ href: '/#leistungen', label: 'Leistungen' },
		{ href: '/#innovation', label: 'Innovation' },
		{ href: '/#kunden', label: 'Kunden' },
		{ href: '/ueber-uns/', label: 'Das Unternehmen' },
		{ href: '/leistungen/', label: 'Leistungen im Detail' },
		{ href: '/referenzen/', label: 'Referenzen' },
		{ href: '/jobs/', label: 'Jobs' },
		{ href: '/kontakt/', label: 'Kontakt' }
	];
</script>

<footer class="border-t border-base-300 bg-mist">
	<div class="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
		<div class="sm:col-span-2 lg:col-span-1">
			<img
				src="/img/cotal-logo.webp"
				alt="COTAL – a STRATECO company"
				class="h-11 w-auto"
				width="435"
				height="132"
			/>
			<p class="mt-4 max-w-xs text-sm leading-relaxed text-ink/70">
				Dialog- und Service-Center für Inbound und Outbound. Teil der STRATECO Unternehmensgruppe.
			</p>
		</div>

		<div>
			<h2 class="text-sm font-semibold uppercase tracking-widest text-ink/65">Navigation</h2>
			<ul class="mt-4 space-y-2 text-sm">
				{#each footerLinks as link (link.href)}
					<li><a class="text-ink/70 hover:text-cotal" href={link.href}>{link.label}</a></li>
				{/each}
			</ul>
		</div>

		<div>
			<h2 class="text-sm font-semibold uppercase tracking-widest text-ink/65">Kontakt</h2>
			<ul class="mt-4 space-y-3 text-sm">
				<li class="flex items-start gap-2">
					<Mail size={16} class="mt-0.5 shrink-0 text-cotal" />
					<a class="text-ink/70 hover:text-cotal" href={`mailto:${contact.email}`}>{contact.email}</a>
				</li>
				<li class="flex items-start gap-2">
					<Phone size={16} class="mt-0.5 shrink-0 text-cotal" />
					<a class="text-ink/70 hover:text-cotal" href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
				</li>
				<li class="flex items-start gap-2">
					<Clock size={16} class="mt-0.5 shrink-0 text-cotal" />
					<span class="text-ink/70">{contact.hours}</span>
				</li>
			</ul>
		</div>

		<div>
			<h2 class="text-sm font-semibold uppercase tracking-widest text-ink/65">Standorte</h2>
			<ul class="mt-4 space-y-3 text-sm">
				{#each contact.locations as loc (loc.name)}
					<li class="flex items-start gap-2">
						<MapPin size={16} class="mt-0.5 shrink-0 text-cotal" />
						<span class="text-ink/70">
							{loc.street}<br />{loc.city}
						</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="border-t border-base-300">
		<div
			class="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-ink/65 sm:flex-row sm:items-center sm:justify-between lg:px-8"
		>
			<p>© Copyright COTAL, part of STRATECO</p>
			<ul class="flex flex-wrap gap-x-5 gap-y-2">
				<li><a class="hover:text-cotal" href="/impressum/">Impressum</a></li>
				<li><a class="hover:text-cotal" href="/datenschutz/">Datenschutz</a></li>
				<li><a class="hover:text-cotal" href={impressum.hinweisgeber} rel="noopener">Hinweisgebermeldeportal</a></li>
				<li>
					<a class="hover:text-cotal" href="https://www.strateco.de" rel="noopener"
						>powered by STRATECO</a
					>
				</li>
			</ul>
		</div>
	</div>
</footer>
