<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { clients } from '#lib/site.ts';

	/* Optionaler Inhalt rechts in der Steuerzeile (z. B. Link zur Detailseite) */
	let { actions }: { actions?: Snippet } = $props();

	let track: HTMLUListElement | undefined = $state();
	let paused = $state(false);

	function step(dir: 1 | -1) {
		if (!track) return;
		const card = track.querySelector('li');
		if (!card) return;
		const w = card.getBoundingClientRect().width + 24;
		track.scrollBy({ left: dir * w * 2, behavior: 'smooth' });
	}

	$effect(() => {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce) return;
		const id = setInterval(() => {
			if (paused || document.hidden || !track) return;
			const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
			if (atEnd) track.scrollTo({ left: 0, behavior: 'smooth' });
			else step(1);
		}, 4200);
		return () => clearInterval(id);
	});
</script>

<div
	class="relative"
	role="region"
	aria-label="Kundenkarussell"
	onmouseenter={() => (paused = true)}
	onmouseleave={() => (paused = false)}
	onfocusin={() => (paused = true)}
	onfocusout={() => (paused = false)}
>
	<ul
		bind:this={track}
		class="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
		aria-label="Kunden und Referenzen"
	>
		{#each clients as client (client.name)}
			<li
				class="flex h-24 w-[78vw] max-w-64 shrink-0 snap-start items-center justify-center rounded-2xl border border-base-300 bg-white px-6 sm:w-56"
			>
				<img
					src={client.src}
					alt={client.name}
					class="client-logo max-h-12 w-auto object-contain"
					loading="lazy"
					width="326"
					height="126"
				/>
			</li>
		{/each}
	</ul>

	<div class="mt-4 flex items-center justify-between gap-4">
		<div class="flex gap-2">
		<button
			type="button"
			class="btn btn-circle btn-sm border-base-300 bg-white text-ink/70"
			aria-label="Vorherige Referenzen"
			onclick={() => step(-1)}
		>
			<ChevronLeft size={18} />
		</button>
		<button
			type="button"
			class="btn btn-circle btn-sm border-base-300 bg-white text-ink/70"
			aria-label="Weitere Referenzen"
			onclick={() => step(1)}
		>
			<ChevronRight size={18} />
		</button>
		</div>
		{#if actions}
			<div>{@render actions()}</div>
		{/if}
	</div>
</div>
