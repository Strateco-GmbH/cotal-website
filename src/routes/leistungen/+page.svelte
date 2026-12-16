<script lang="ts">
	import {
		ArrowRight,
		Languages,
		PhoneCall,
		ClipboardList,
		Headphones,
		Briefcase,
		Network,
		Layers,
		TrendingUp,
		Smile,
		Eye,
		ChartBar,
		CalendarCheck
	} from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import ServiceItem from '#lib/components/ServiceItem.svelte';
	import { leistungen, leistungsIntro } from '#lib/content.ts';

	const icons = {
		Languages,
		PhoneCall,
		ClipboardList,
		Headphones,
		Briefcase,
		Network,
		Layers,
		TrendingUp,
		Smile,
		Eye,
		ChartBar,
		CalendarCheck
	};
</script>

<Seo
	title="Leistungen – COTAL"
	description="Inbound und Outbound als Bausteine: Telefonzentrale, Kundenbetreuung, Backoffice, Vertriebsunterstützung und BPO in allen europäischen Sprachen."
/>

<section class="bg-gradient-to-b from-white to-cotal-50/50 pb-16 pt-16 lg:pt-20">
	<div class="mx-auto max-w-5xl px-5 text-center lg:px-8">
		<SectionHead
			kicker="Leistungen"
			title="Leistungen – das nehmen wir wörtlich"
			level="h1"
			lead={leistungsIntro}
			align="center"
		/>
	</div>
</section>

{#each leistungen as block, b (block.title)}
	<section class="{b % 2 === 0 ? 'bg-white' : 'bg-mist'} py-16 lg:py-20">
		<div class="mx-auto max-w-6xl px-5 lg:px-8">
			<div class="flex flex-wrap items-baseline justify-between gap-3 border-b border-base-300 pb-5">
				<h2 class="text-2xl font-semibold text-ink sm:text-3xl">{block.title}</h2>
				<span class="text-sm text-ink/65">{block.items.length} Bausteine</span>
			</div>
			<ul data-fade class="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-14">
				{#each block.items as item, i (item.title)}
					<li class="w-full sm:w-[calc(50%-1rem)] {block.items.length === 7
						? 'lg:w-[calc(25%-1.5rem)]'
						: 'lg:w-[calc(33.333%-1.34rem)]'}">
						<ServiceItem
							icon={icons[item.icon]}
							title={item.title}
							text={item.text}
							index={i}
							layout="card"
						/>
					</li>
				{/each}
			</ul>
		</div>
	</section>
{/each}

<section class="section-ink py-16 text-white">
	<div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 lg:px-8">
		<p class="text-xl font-semibold">Sie wollen wissen, was davon zu Ihnen passt?</p>
		<a href="/kontakt/" class="btn-cta-primary">
			Anfrage senden
			<ArrowRight size={18} />
		</a>
	</div>
</section>
