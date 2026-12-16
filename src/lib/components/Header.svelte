<script lang="ts">
	import { page } from '$app/state';
	import { Menu, X, ArrowRight, Phone } from '@lucide/svelte';
	import { contact, navLinks } from '#lib/site.ts';

	let open = $state(false);
	let scrolled = $state(false);

	/* Sticky-Header: nur die Hintergrundfarbe wechselt, nie die Position */
	$effect(() => {
		const onScroll = () => (scrolled = window.scrollY > 12);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	/* Seitenwechsel schließt das Menü */
	$effect(() => {
		page.url.pathname;
		open = false;
	});

	/* Offenes Menü: Hintergrund gesperrt (Scrollen und Fokus). Escape und der Wechsel
	   auf die Desktop-Breite schließen es, sonst bliebe die Seite dort gesperrt. */
	$effect(() => {
		if (!open) return;
		const root = document.documentElement;
		const hintergrund = document.querySelectorAll<HTMLElement>('main, footer');
		const desktop = window.matchMedia('(min-width: 48rem)');
		const close = () => (open = false);
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') close();
		};

		root.style.overflow = 'hidden';
		hintergrund.forEach((el) => (el.inert = true));
		window.addEventListener('keydown', onKey);
		desktop.addEventListener('change', close);
		return () => {
			root.style.overflow = '';
			hintergrund.forEach((el) => (el.inert = false));
			window.removeEventListener('keydown', onKey);
			desktop.removeEventListener('change', close);
		};
	});

	/* Aktiv nur für echte Seiten: Sprungmarken (/#…) gleichen nie einem Pfad */
	const isActive = (href: string) => page.url.pathname === href;
</script>

<header
	class="sticky top-0 z-40 border-b transition-colors duration-300 md:backdrop-blur {scrolled
		? 'border-base-300 bg-white md:bg-white/90'
		: 'border-transparent bg-white'}"
>
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 lg:h-24 lg:gap-8 lg:px-8">
		<a href="/" class="flex items-center" aria-label="COTAL Startseite">
			<img
				src="/img/cotal-logo.webp"
				alt="COTAL – a STRATECO company"
				class="h-8 w-auto sm:h-9 lg:h-11"
				width="435"
				height="132"
			/>
		</a>

		<nav class="hidden items-center md:flex" aria-label="Hauptnavigation">
			<ul class="flex items-center gap-1 lg:gap-2">
				{#each navLinks as link (link.href)}
					<li>
						<a
							href={link.href}
							class="nav-link {isActive(link.href) ? 'nav-link--active' : ''}"
							aria-current={isActive(link.href) ? 'page' : undefined}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<button
			type="button"
			class="flex h-11 w-11 items-center justify-center rounded-lg text-ink md:hidden"
			aria-expanded={open}
			aria-controls="mobile-nav"
			aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
			onclick={() => (open = !open)}
		>
			{#if open}<X size={24} />{:else}<Menu size={24} />{/if}
		</button>
	</div>

	{#if open}
		<div
			id="mobile-nav"
			class="fixed inset-x-0 top-16 bottom-0 z-50 overscroll-contain bg-white md:hidden"
		>
			<nav class="flex h-full flex-col overflow-y-auto px-5 pt-2 pb-8" aria-label="Mobile Navigation">
				<ul class="divide-y divide-base-300">
					{#each navLinks as link (link.href)}
						<li>
							<a
								href={link.href}
								class="flex items-center justify-between py-4 text-xl font-medium {isActive(link.href)
									? 'text-cotal'
									: 'text-ink'}"
								aria-current={isActive(link.href) ? 'page' : undefined}
								onclick={() => (open = false)}
							>
								{link.label}
								<ArrowRight size={20} class="text-ink/30" />
							</a>
						</li>
					{/each}
				</ul>

				<div class="mt-8 space-y-3">
					<a href="/kontakt/" class="btn-cta-primary w-full" onclick={() => (open = false)}>
						Anfrage senden
						<ArrowRight size={18} />
					</a>
					<a href={`tel:${contact.phoneHref}`} class="btn-cta-ghost w-full">
						<Phone size={18} />
						{contact.phone}
					</a>
				</div>

				<p class="mt-auto pt-8 text-sm leading-relaxed text-ink/65">
					{contact.locations[0].street}<br />
					{contact.locations[0].city}
				</p>
			</nav>
		</div>
	{/if}
</header>
