<script lang="ts">
	import { onMount } from 'svelte';
	import { TOTAL, AISLES } from '$lib/catalog';
	import { store, ask } from '$lib/config';
	import { gsap, SplitText } from '$lib/motion/scroll';
	import { fieldScene } from '$lib/motion/scenes';
	import { magnetic } from '$lib/motion/actions';
	import Arrow from '../Arrow.svelte';
	import { t, joinedScript } from '$lib/i18n/index.svelte';

	const F = t().finale;
	let root: HTMLElement;
	let title: HTMLElement;

	onMount(() => {
		const ctx = gsap.context(() => {
			const joined = joinedScript();
			const split = SplitText.create(title, { type: joined ? 'words,lines' : 'chars,lines', mask: 'lines', linesClass: 'split-line' });
			gsap.from(joined ? split.words : split.chars, {
				yPercent: 120,
				rotate: 8,
				stagger: joined ? 0.08 : 0.02,
				duration: 1.3,
				scrollTrigger: { trigger: title, start: 'top 80%' }
			});
			gsap.from('.finale__fade', { y: 30, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: title, start: 'top 70%' } });

			fieldScene(
				root,
				(f, mobile) => {
					f.setShape('monogram', 2.6, 1.3);
					const side = document.documentElement.dir === 'rtl' ? -1 : 1;
					f.place({ x: mobile ? 0 : 0.6 * side, y: mobile ? 0.45 : -0.08, scale: mobile ? 0.6 : 0.92, opacity: 1, tilt: 0 });
				},
				{ start: 'top 65%', end: 'bottom top' }
			);
		}, root);
		return () => ctx.revert();
	});
</script>

<section class="finale" bind:this={root} data-theme="pistachio">
	<div class="wrap finale__inner">
		<p class="eyebrow finale__fade">{F.eyebrow}</p>
		<h2 class="finale__title" data-dodge bind:this={title}>{F.title} <em class="accent">{F.accent}</em></h2>
		<p class="finale__lede finale__fade" data-dodge>{F.lede(TOTAL, AISLES.length)}</p>
		<div class="finale__actions finale__fade" data-dodge>
			<a class="btn btn--accent finale__btn" href={store('/')} use:magnetic={0.4}>
				<span data-magnetic-inner>{t().nav.open}</span>
				<Arrow />
			</a>
			<a class="btn btn--ghost" href={ask('something nice under $30')} use:magnetic={0.3}>
				<span data-magnetic-inner>{F.ask}</span>
			</a>
		</div>
	</div>
</section>

<style>
	.finale {
		position: relative;
		min-height: 110svh;
		display: flex;
		align-items: center;
		padding-block: 120px;
	}
	.finale__inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.75rem;
	}
	.finale__title {
		max-width: 6.5em;
		font-size: var(--text-mega);
		line-height: 0.86;
		letter-spacing: -0.06em;
	}
	.finale__lede {
		max-width: 36ch;
		font-size: clamp(1.05rem, 0.95rem + 0.4vw, 1.3rem);
		color: var(--ink-soft);
	}
	.finale__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.finale__btn {
		height: 4.25rem;
		padding-inline: 2.25rem;
		font-size: 1.1rem;
	}
	.finale .btn--ghost {
		height: 4.25rem;
	}
	@media (max-width: 860px) {
		.finale {
			align-items: flex-end;
		}
	}
</style>
