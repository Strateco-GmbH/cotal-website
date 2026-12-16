<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import interLatin from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
	import './layout.css';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';

	let { children } = $props();

	let io: IntersectionObserver | undefined;

	/* Bereiche blenden beim Scrollen ein (data-fade). Läuft beim Start und nach jedem
	   Seitenwechsel. threshold 0: sehr hohe Bereiche erreichen auf kleinen Displays nie
	   einen festen Prozentanteil und blieben sonst unsichtbar. */
	afterNavigate(() => {
		io?.disconnect();
		io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (!e.isIntersecting) continue;
					e.target.classList.add('is-visible');
					io?.unobserve(e.target);
				}
			},
			{ rootMargin: '0px 0px -12% 0px' }
		);
		for (const el of document.querySelectorAll('[data-fade]:not(.is-visible)')) io.observe(el);
	});
</script>

<svelte:head>
	<link rel="preload" href={interLatin} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<a
	href="#main"
	class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink focus:shadow-lg"
>Zum Inhalt springen</a>

<Header />

<main id="main">
	{@render children()}
</main>

<Footer />
