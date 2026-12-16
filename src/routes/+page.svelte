<script lang="ts">
	import { TOTAL, AISLES } from '$lib/catalog';
	import { t } from '$lib/i18n/index.svelte';
	import Hero from '$lib/components/home/Hero.svelte';
	import Manifesto from '$lib/components/home/Manifesto.svelte';
	import Story from '$lib/components/home/Story.svelte';
	import Turntable from '$lib/components/Turntable.svelte';
	import DealsRail from '$lib/components/home/DealsRail.svelte';
	import Receipt from '$lib/components/home/Receipt.svelte';
	import Finale from '$lib/components/home/Finale.svelte';

	const description = $derived(t().meta.homeDesc(TOTAL, AISLES.length));
</script>

<svelte:head>
	<title>{t().meta.homeTitle}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={t().meta.homeTitle} />
	<meta property="og:description" content={description} />
</svelte:head>

<Hero />
<Manifesto />
<Story />
<Turntable eyebrow={t().tt.eyebrow} title={t().tt.title(AISLES.length)} accent={t().tt.accent} />
<DealsRail />
<Receipt />
<Finale />
