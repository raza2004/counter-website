<script lang="ts">
	import { onMount } from 'svelte';
	import { NAV, store, ask, money, FREE_SHIPPING_THRESHOLD } from '$lib/config';
	import { TOTAL, AISLES } from '$lib/catalog';
	import { t } from '$lib/i18n/index.svelte';
	import { underCurtain } from '$lib/motion/curtain';
	import { gsap, ScrollTrigger, scrollTo, reducedMotion, coarsePointer } from '$lib/motion/scroll';
	import Roll from './Roll.svelte';
	import Arrow from './Arrow.svelte';

	const WORD = 'Counter';
	let root: HTMLElement;
	let word: HTMLElement;

	const storeLinks = $derived([
		{ label: t().footer.shopAll, href: store('/shop') },
		{ label: t().footer.markdowns, href: store('/shop', { sort: 'discount' }) },
		{ label: t().footer.bestRated, href: store('/shop', { sort: 'rating' }) },
		// The store's parser reads English, so the query stays English whatever the page language.
		{ label: t().footer.gift, href: ask('gift under $50') }
	]);

	onMount(() => {
		const letters = [...word.querySelectorAll<HTMLElement>('.wm__l')];
		const ctx = gsap.context(() => {
			gsap.from(letters, {
				yPercent: 100,
				duration: 1.2,
				stagger: 0.05,
				ease: 'expo.out',
				scrollTrigger: { trigger: word, start: 'top 95%' }
			});
		}, root);

		// Letters swell toward the cursor: weight and width follow distance.
		if (reducedMotion() || coarsePointer()) return () => ctx.revert();
		const move = (e: PointerEvent) => {
			for (const l of letters) {
				const r = l.getBoundingClientRect();
				const d = Math.abs(e.clientX - (r.left + r.width / 2));
				const near = Math.max(0, 1 - d / (innerWidth * 0.28));
				gsap.to(l, { '--w': 260 + near * 540, '--s': 78 + near * 22, duration: 0.6, ease: 'power3.out' });
			}
		};
		const leave = () => gsap.to(letters, { '--w': 600, '--s': 100, duration: 1, ease: 'power3.out' });
		word.addEventListener('pointermove', move);
		word.addEventListener('pointerleave', leave);
		return () => {
			ctx.revert();
			word.removeEventListener('pointermove', move);
			word.removeEventListener('pointerleave', leave);
		};
	});

	const refresh = () => ScrollTrigger.refresh();

	// Smooth-scrolling back up would drag every pinned section past half-built; wipe and jump instead.
	const backToTop = () => underCurtain(() => scrollTo(0, true), { fast: true });
</script>

<svelte:window onload={refresh} />

<footer class="foot" bind:this={root}>
	<div class="wrap foot__grid" data-dodge>
		<div class="foot__intro">
			<p class="eyebrow">{t().footer.open}</p>
			<p class="foot__lead">{t().footer.lead(TOTAL, AISLES.length, money(FREE_SHIPPING_THRESHOLD))}</p>
			<a class="btn btn--accent" href={store('/')}>{t().nav.open} <Arrow /></a>
		</div>
		<nav class="foot__col" aria-label={t().footer.inStore}>
			<p class="mono foot__head">{t().footer.inStore}</p>
			{#each storeLinks as l (l.href)}
				<a href={l.href}><Roll text={l.label} /></a>
			{/each}
		</nav>
		<nav class="foot__col" aria-label={t().footer.onSite}>
			<p class="mono foot__head">{t().footer.onSite}</p>
			{#each NAV as l (l.href)}
				<a href={l.href}><Roll text={t().nav[l.key]} /></a>
			{/each}
		</nav>
	</div>

	<div class="wm" data-dodge bind:this={word} aria-label={WORD} role="img">
		{#each WORD.split('') as ch, i (i)}
			<span class="wm__mask" aria-hidden="true"><span class="wm__l">{ch}</span></span>
		{/each}
	</div>

	<div class="wrap foot__base mono" data-dodge>
		<p>{t().footer.copy(new Date().getFullYear())}</p>
		<button onclick={backToTop}><Roll text={t().footer.top} /></button>
	</div>
</footer>

<style>
	.foot {
		position: relative;
		z-index: 2;
		overflow: hidden;
		padding-top: clamp(80px, 12vw, 160px);
		background: var(--deep);
		color: var(--on-deep);
		border-radius: clamp(20px, 3vw, 40px) clamp(20px, 3vw, 40px) 0 0;
	}
	.foot :global(.eyebrow) {
		color: var(--on-deep-soft);
	}
	.foot__grid {
		display: grid;
		grid-template-columns: 1.6fr 1fr 1fr;
		gap: 3rem;
	}
	.foot__intro {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.5rem;
	}
	.foot__lead {
		max-width: 26ch;
		font-family: var(--font-display);
		font-size: clamp(1.6rem, 1rem + 1.6vw, 2.4rem);
		line-height: 1.1;
		letter-spacing: -0.03em;
	}
	.foot__col {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.7rem;
		color: var(--on-deep-soft);
	}
	.foot__col a:hover {
		color: var(--on-deep);
	}
	.foot__head {
		margin-bottom: 0.5rem;
		color: var(--on-deep-soft);
		opacity: 0.7;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}
	.wm {
		/* One box per letter: keep the brand reading left to right on right-to-left pages. */
		direction: ltr;
		display: flex;
		justify-content: center;
		margin-top: clamp(60px, 10vw, 140px);
		font-family: var(--font-display);
		font-size: clamp(5rem, 24.5vw, 26rem);
		line-height: 0.78;
		letter-spacing: -0.06em;
		color: var(--on-deep);
		user-select: none;
	}
	.wm__mask {
		display: inline-block;
		overflow: hidden;
		padding-top: 0.04em;
	}
	.wm__l {
		--w: 600;
		--s: 100;
		display: inline-block;
		font-weight: var(--w);
		font-stretch: calc(var(--s) * 1%);
		font-variation-settings:
			'wght' var(--w),
			'wdth' var(--s);
	}
	.wm__mask:last-child .wm__l {
		color: #a9b2ff;
	}
	.foot__base {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 1.5rem;
		color: var(--on-deep-soft);
		border-top: 1px solid var(--deep-line);
	}
	.foot__base button:hover {
		color: var(--on-deep);
	}

	@media (max-width: 860px) {
		.foot__grid {
			grid-template-columns: 1fr 1fr;
		}
		.foot__intro {
			grid-column: 1 / -1;
		}
		.foot__base {
			flex-direction: column;
			align-items: flex-start;
		}
	}
</style>
