<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		kicker?: string;
		title: string;
		lead?: string;
		align?: 'left' | 'center';
		level?: 'h1' | 'h2';
		/** 'default' begrenzt die Headline-Breite, 'full' nutzt den ganzen Container */
		width?: 'default' | 'full';
		children?: Snippet;
	};

	let {
		kicker,
		title,
		lead,
		align = 'left',
		level = 'h2',
		width = 'default',
		children
	}: Props = $props();
</script>

<div
	class={width === 'full'
		? align === 'center'
			? 'mx-auto text-center'
			: ''
		: align === 'center'
			? 'mx-auto max-w-5xl text-center'
			: 'max-w-4xl'}
>
	{#if kicker}
		<p class="text-xs font-semibold uppercase tracking-[0.2em] text-cotal">{kicker}</p>
	{/if}
	{#if level === 'h1'}
		<h1
			class="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl [text-wrap:balance]"
			>{title}</h1
		>
	{:else}
		<h2 class="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl [text-wrap:balance]">{title}</h2>
	{/if}
	{#if lead}
		<p class="mt-4 text-lg leading-relaxed text-ink/70">{lead}</p>
	{/if}
	{#if children}
		<div class="mt-6">{@render children()}</div>
	{/if}
</div>
