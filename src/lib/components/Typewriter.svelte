<script lang="ts">
	type Props = {
		words?: string[];
		prefix?: string;
		typeSpeed?: number;
		eraseSpeed?: number;
		holdMs?: number;
		markMs?: number;
		tone?: 'light' | 'dark';
	};

	let {
		words = ['Freundlich', 'Kompetent', 'Vielseitig'],
		prefix = '',
		typeSpeed = 100,
		eraseSpeed = 45,
		holdMs = 1500,
		markMs = 520,
		tone = 'light'
	}: Props = $props();

	let index = $state(0);
	let text = $state('');
	/* typing -> gesetzt -> markieren (Farbfläche fährt ein) -> halten -> löschen */
	let phase = $state<'typing' | 'mark' | 'holding' | 'erasing'>('typing');
	let marked = $state(false);
	let reduced = $state(false);

	$effect(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			text = words[0];
			marked = true;
		}
	});

	$effect(() => {
		if (reduced) return;

		const word = words[index % words.length];
		let timer: ReturnType<typeof setTimeout>;

		if (phase === 'typing') {
			marked = false;
			if (text.length < word.length) {
				timer = setTimeout(() => (text = word.slice(0, text.length + 1)), typeSpeed);
			} else {
				/* Wort steht vollständig, dann erst fährt die Markierung ein */
				timer = setTimeout(() => (phase = 'mark'), 260);
			}
		} else if (phase === 'mark') {
			marked = true;
			timer = setTimeout(() => (phase = 'holding'), markMs);
		} else if (phase === 'holding') {
			timer = setTimeout(() => (phase = 'erasing'), holdMs);
		} else {
			if (text.length > 0) {
				marked = false;
				timer = setTimeout(() => (text = text.slice(0, -1)), eraseSpeed);
			} else {
				index = (index + 1) % words.length;
				phase = 'typing';
			}
		}

		return () => clearTimeout(timer);
	});
	/* Markierung fährt erst ein, wenn das Wort vollständig getippt ist */
	const fill = $derived(reduced || marked ? 100 : 0);
</script>

<span class="inline-flex min-h-[1.25em] items-baseline">
	{#if prefix}<span>{prefix}</span>{/if}
	<span
		class="marker px-1 font-semibold {tone === 'dark' ? 'marker-dark text-white' : 'text-cotal'}"
		style="--marker-fill: {fill}%; transition: background-size {marked ? '520ms cubic-bezier(0.22, 1, 0.36, 1)' : '140ms ease-out'}"
		aria-hidden="true"
	>
		{text || '\u00a0'}
		<span
			class="ml-0.5 inline-block w-[2px] animate-pulse align-middle text-[0.9em] {tone === 'dark'
				? 'bg-white'
				: 'bg-cotal'}">&nbsp;</span
		>
	</span>
	<span class="sr-only">{words.join(', ')}</span>
</span>
