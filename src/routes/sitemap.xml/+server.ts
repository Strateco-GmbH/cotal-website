import { siteUrl } from '#lib/site.ts';

export const prerender = true;

/* Alle Seiten automatisch aus den Routen, ohne die Danke-Seite (noindex) */
const pfade = Object.keys(import.meta.glob('../**/+page.svelte'))
	.map((datei) => datei.replace(/^\.\./, '').replace('+page.svelte', ''))
	.filter((pfad) => pfad !== '/danke/')
	.sort();

export function GET() {
	const urls = pfade.map((pfad) => `\t<url><loc>${siteUrl}${pfad}</loc></url>`).join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
