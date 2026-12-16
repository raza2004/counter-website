<script lang="ts">
	import { onMount } from 'svelte';
	import { TOTAL, AISLES } from '$lib/catalog';
	import { gsap, SplitText } from '$lib/motion/scroll';
	import { autoplay, topOf } from '$lib/motion/glide';
	import { fieldScene } from '$lib/motion/scenes';
	import { t } from '$lib/i18n/index.svelte';

	let root: HTMLElement;
	let text: HTMLElement;

	onMount(() => {
		// Left alone, the page moves on until the whole paragraph has lit up.
		const stopAutoplay = autoplay(() => topOf(root) - innerHeight * 0.4, () => [topOf(text) + text.offsetHeight - innerHeight * 0.44], { speed: 130 });
		const ctx = gsap.context(() => {
			// Words light up one by one as the paragraph passes through the viewport.
			const split = SplitText.create(text, { type: 'words' });
			gsap.fromTo(
				split.words,
				{ opacity: 0.13 },
				{ opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: text, start: 'top 80%', end: 'bottom 45%', scrub: true } }
			);
			gsap.from('.mani__meta > *', { y: 30, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: '.mani__meta', start: 'top 85%' } });

			// The orbit drifts behind the words, larger and dimmer.
			fieldScene(root, (f, mobile) => {
				f.setShape('orbit', 2, 0.6);
				f.place({ x: mobile ? 0 : -0.35, y: 0, scale: mobile ? 1.1 : 1.6, opacity: 0.32, tilt: 0.5 });
			});
		}, root);
		return () => {
			stopAutoplay();
			ctx.revert();
		};
	});
</script>

<section class="mani" bind:this={root} data-theme="lilac">
	<div class="wrap">
		<p class="eyebrow">{t().mani.eyebrow}</p>
		<p class="mani__text" data-dodge bind:this={text}>
			{t().mani.text(TOTAL, AISLES.length)} <em class="accent">{t().mani.em}</em>
		</p>
		<div class="mani__meta">
			<p data-dodge><span class="mono">{t().mani.searching}</span>{t().mani.searchingBody}</p>
			<p data-dodge><span class="mono">{t().mani.recommending}</span>{t().mani.recommendingBody}</p>
			<p data-dodge><span class="mono">{t().mani.paying}</span>{t().mani.payingBody}</p>
		</div>
	</div>
</section>

<style>
	.mani {
		position: relative;
		padding-block: clamp(120px, 18vw, 260px);
	}
	.mani__text {
		max-width: 22ch;
		margin-top: 2rem;
		font-family: var(--font-display);
		font-size: var(--text-lead);
		font-weight: 500;
		line-height: 1.06;
		letter-spacing: -0.04em;
	}
	.mani__meta {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2rem;
		max-width: 1100px;
		margin-top: clamp(4rem, 8vw, 7rem);
		padding-top: 2rem;
		border-top: 1px solid var(--line);
		color: var(--ink-soft);
	}
	.mani__meta span {
		display: block;
		margin-bottom: 0.6rem;
		color: var(--ink);
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}
	@media (max-width: 760px) {
		.mani__meta {
			grid-template-columns: 1fr;
		}
	}
</style>
