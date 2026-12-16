<script lang="ts">
	import { page } from '$app/state';
	import { siteUrl } from '#lib/site.ts';

	type Props = { title: string; description: string };

	let { title, description }: Props = $props();

	const url = $derived(siteUrl + page.url.pathname);
</script>

<!-- Titel, Beschreibung, Canonical und Vorschau beim Teilen (Open Graph) -->
<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="de_DE" />
	<meta property="og:site_name" content="COTAL" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content="{siteUrl}/img/og-cotal.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="COTAL – a STRATECO company" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
