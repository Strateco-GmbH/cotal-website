/** Endgültige Domain, ohne Schrägstrich am Ende. Steht auch in static/robots.txt. */
export const siteUrl = 'https://cotal.de';

export type NavLink = { href: string; label: string };

export const navLinks: NavLink[] = [
	{ href: '/#ueber-uns', label: 'Über uns' },
	{ href: '/jobs/', label: 'Jobs' },
	{ href: '/#leistungen', label: 'Leistungen' },
	{ href: '/#kunden', label: 'Kunden' },
	{ href: '/#innovation', label: 'Innovation' },
	{ href: '/kontakt/', label: 'Kontakt' }
];

export const contact = {
	email: 'info@cotal.de',
	emailBewerbung: 'arbeiten@cotal.de',
	/** Nur Ziffern und Plus, damit tel: auf jedem Gerät funktioniert */
	phoneHref: '+4964146096800',
	phone: '+49 641 460 968 – 00',
	hours: 'Mo. – Fr. 9.00 – 18.00 Uhr',
	locations: [
		{ name: 'Gießen', street: 'Wiesecker Weg 75', city: '35396 Gießen' },
		{ name: 'Aschaffenburg', street: 'Gabriel-Dreßler-Str. 7', city: '63741 Aschaffenburg' }
	]
};

export const clients = [
	{ name: 'Cargoline', src: '/img/cargoline.webp' },
	{ name: 'Strateco', src: '/img/strateco.webp' },
	{ name: 'Tiramizoo', src: '/img/tiramizoo.webp' },
	{ name: 'DVPT', src: '/img/dvpt.webp' },
	{ name: 'HKTDC', src: '/img/hktdc.webp' },
	{ name: 'Formmed', src: '/img/formmed.webp' },
	{ name: 'United Soft Drinks', src: '/img/unitedsoftdrink.webp' },
	{ name: 'green4net', src: '/img/green4net.webp' },
	{ name: 'Pets Premium', src: '/img/petspremium.webp' }
];
