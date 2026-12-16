// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

/* Netlify Forms: Honeypot-Attribut, das Svelte nicht kennt */
declare module 'svelte/elements' {
	interface HTMLFormAttributes {
		'netlify-honeypot'?: string;
	}
}

export {};
