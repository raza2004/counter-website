<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { withField } from '$lib/gl/store';
	import { gsap, pageEntered } from '$lib/motion/scroll';
	import Arrow from '$lib/components/Arrow.svelte';
	import { t } from '$lib/i18n/index.svelte';

	const missing = $derived(page.status === 404);
	const E = $derived(t().error);

	onMount(() => {
		withField((f) => {
			f.setShape('scatter', 2.2, 1.4);
			f.place({ x: 0, y: 0, scale: 1, opacity: 0.8, tilt: 0 });
		});
		pageEntered().then(() => {
			if (document.querySelector('.err')) gsap.from('.err > *', { y: 40, autoAlpha: 0, stagger: 0.08 });
		});
	});
</script>

<svelte:head>
	<title>{missing ? E.notFoundMeta : E.errorMeta} · Counter</title>
</svelte:head>

<section class="wrap err" data-theme="peach">
	<p class="eyebrow">{page.status}</p>
	<h1>{missing ? E.notFound : E.error}</h1>
	<p class="err__lede">{missing ? E.notFoundLede : page.error?.message}</p>
	<div class="err__actions">
		<a class="btn btn--accent" href="/">{E.back} <Arrow dir="right" /></a>
		<a class="btn btn--ghost" href="/aisles">{E.seeAisles}</a>
	</div>
</section>

<style>
	.err {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		gap: 1.5rem;
		min-height: 100svh;
		padding-top: 100px;
	}
	h1 {
		max-width: 11em;
		font-size: var(--text-title);
	}
	.err__lede {
		color: var(--ink-soft);
	}
	.err__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
</style>
