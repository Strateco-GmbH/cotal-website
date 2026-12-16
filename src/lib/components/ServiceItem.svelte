<script lang="ts">
	import type { Component } from 'svelte';

	type IconComponent = Component<{ size?: number | string; strokeWidth?: number; class?: string }>;

	type Props = {
		icon: IconComponent;
		title: string;
		text: string;
		index?: number;
		/** 'row' = Icon links neben Text (Inbound/Outbound), 'card' = großes Icon über dem Text */
		layout?: 'row' | 'card';
	};

	let { icon: Icon, title, text, index = 0, layout = 'row' }: Props = $props();

	let el: HTMLDivElement | undefined = $state();
	let filled = $state(false);
	let reduced = $state(false);

	$effect(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			filled = true;
			return;
		}
		if (!el) return;

		const io = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						/* kurze Staffelung, damit die Kreise nacheinander füllen */
						setTimeout(() => (filled = true), 80 * index);
						io.disconnect();
					}
				}
			},
			{ threshold: 0.35 }
		);
		io.observe(el);
		return () => io.disconnect();
	});

	/* Ring-Geometrie für die beiden Größen */
	const size = $derived(layout === 'card' ? 108 : 64);
	const r = $derived(layout === 'card' ? 52 : 30);
	const C = $derived(2 * Math.PI * r);
	const iconSize = $derived(layout === 'card' ? 44 : 26);
</script>

{#if layout === 'card'}
	<div bind:this={el} class="text-center">
		<div class="relative mx-auto" style="width: {size}px; height: {size}px">
			<svg viewBox="0 0 {size} {size}" class="h-full w-full -rotate-90" aria-hidden="true">
				<circle
					cx={size / 2}
					cy={size / 2}
					{r}
					fill="none"
					stroke="var(--color-cotal-100)"
					stroke-width="1.5"
				></circle>
				<circle
					cx={size / 2}
					cy={size / 2}
					{r}
					fill="none"
					stroke="var(--color-cotal)"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-dasharray={C}
					stroke-dashoffset={filled ? 0 : C}
					style="transition: stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)"
				></circle>
			</svg>
			<span class="absolute inset-0 grid place-items-center">
				<Icon size={iconSize} strokeWidth={1.4} class="text-cotal" />
			</span>
		</div>
		<h3 class="mt-5 text-lg font-semibold text-ink">{title}</h3>
		<p class="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/65">{text}</p>
	</div>
{:else}
	<div bind:this={el} class="flex gap-4">
		<div class="relative mt-0.5 h-14 w-14 shrink-0">
			<svg viewBox="0 0 64 64" class="h-14 w-14 -rotate-90" aria-hidden="true">
				<circle cx="32" cy="32" r="30" fill="none" stroke="var(--color-cotal-100)" stroke-width="2"
				></circle>
				<circle
					cx="32"
					cy="32"
					r="30"
					fill="none"
					stroke="var(--color-cotal)"
					stroke-width="2"
					stroke-linecap="round"
					stroke-dasharray={C}
					stroke-dashoffset={filled ? 0 : C}
					style="transition: stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)"
				></circle>
			</svg>
			<span class="absolute inset-0 grid place-items-center">
				<Icon size={26} strokeWidth={1.5} class="text-cotal" />
			</span>
		</div>

		<div>
			<h3 class="font-semibold text-ink">{title}</h3>
			<p class="mt-1 text-sm leading-relaxed text-ink/65">{text}</p>
		</div>
	</div>
{/if}
