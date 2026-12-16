<script lang="ts">
	import { onMount } from 'svelte';
	import { DEALS } from '$lib/catalog';
	import { store, money, productUrl } from '$lib/config';
	import { gsap, ScrollTrigger, reducedMotion } from '$lib/motion/scroll';
	import { fieldScene } from '$lib/motion/scenes';
	import { fitHeight } from '$lib/motion/fit';
	import { autoplay } from '$lib/motion/glide';
	import { tilt } from '$lib/motion/actions';
	import Arrow from '../Arrow.svelte';
	import { t, aisleName } from '$lib/i18n/index.svelte';

	const D = t().deals;

	let root: HTMLElement;
	let track: HTMLDivElement;
	const best = Math.max(...DEALS.map((d) => d.discount));

	onMount(() => {
		let stopAutoplay = () => {};
		const intro = root.querySelector<HTMLElement>('.deals__intro')!;
		const fit = () => fitHeight(intro, innerHeight - 110);
		fit();
		ScrollTrigger.addEventListener('refreshInit', fit);
		const ctx = gsap.context(() => {
			const distance = () => track.scrollWidth - innerWidth;
			const move = gsap.to(track, {
				x: () => -distance(),
				ease: 'none',
				scrollTrigger: {
					trigger: root,
					start: 'top top',
					end: () => `+=${distance()}`,
					pin: true,
					scrub: reducedMotion() ? true : 1,
					invalidateOnRefresh: true
				}
			});

			// Each card's product bobs up as it reaches the middle of the screen; its price tag swings in.
			gsap.utils.toArray<HTMLElement>('.deal:not(.deal--end)').forEach((card) => {
				const st = { trigger: card, containerAnimation: move, start: 'left 85%', end: 'center 50%', scrub: true };
				gsap.fromTo(card.querySelector('.deal__img'), { yPercent: 18, rotate: -8, scale: 0.85 }, { yPercent: 0, rotate: 0, scale: 1, ease: 'none', scrollTrigger: st });
				gsap.fromTo(card.querySelector('.deal__off'), { rotate: -40, scale: 0.4 }, { rotate: -8, scale: 1, ease: 'back.out(2)', scrollTrigger: st });
			});

			gsap.from('.deals__intro > *', { y: 40, autoAlpha: 0, stagger: 0.08, scrollTrigger: { trigger: root, start: 'top 70%' } });

			fieldScene(
				root,
				(f, mobile) => {
					f.setShape('bars', 2.2, 1);
					f.place({ x: mobile ? 0.3 : -0.62, y: mobile ? 0.55 : -0.35, scale: mobile ? 0.45 : 0.7, opacity: mobile ? 0.45 : 0.16, tilt: 0.15 });
				},
				{ start: 'top 55%', end: () => `+=${distance() + innerHeight * 0.9}` }
			);

			const pin = move.scrollTrigger!;
			stopAutoplay = autoplay(() => pin.start - innerHeight * 0.5, () => [pin.start, pin.end], { speed: 260, hold: 1200 });
		}, root);
		return () => {
			stopAutoplay();
			ScrollTrigger.removeEventListener('refreshInit', fit);
			ctx.revert();
		};
	});
</script>

<section class="deals" bind:this={root} aria-label={D.aria} data-theme="rose">
	<div class="track" bind:this={track}>
		<div class="deals__intro" data-dodge>
			<p class="eyebrow">{D.eyebrow}</p>
			<h2>{D.title(best)} <em class="accent">{D.accent}</em></h2>
			<p class="deals__lede">{D.lede}</p>
			<a class="btn btn--ghost" href={store('/shop', { sort: 'discount' })}>{D.all} <Arrow /></a>
		</div>

		{#each DEALS as p (p.slug)}
			<a class="deal" data-dodge href={productUrl(p.slug)} data-cursor={t().cursor.view} use:tilt={7}>
				<div class="deal__frame">
					<img class="deal__img" src={p.thumbnail} alt="" decoding="async" width="300" height="300" />
					<span class="deal__off mono" dir="ltr">−{p.discount}%</span>
				</div>
				<div class="deal__info">
					<p class="mono deal__brand">{p.brand || aisleName(p.category)}</p>
					<h3>{p.title}</h3>
					<p class="deal__price">
						<span class="deal__now">{money(p.finalPrice)}</span>
						<s class="mono">{money(p.price)}</s>
					</p>
				</div>
				<span class="deal__go"><Arrow /></span>
				<span class="deal__glare" aria-hidden="true"></span>
			</a>
		{/each}

		<a class="deal deal--end" data-dodge href={store('/shop', { sort: 'discount' })} data-cursor={t().cursor.open}>
			<span class="mono">{D.endLabel}</span>
			<h3>{D.endTitle}</h3>
			<span class="deal__go deal__go--big"><Arrow size={28} /></span>
		</a>
	</div>
</section>

<style>
	.deals {
		position: relative;
		height: 100svh;
		overflow: hidden;
		/* Lays the wide track out from the left edge; right-to-left would start it off screen. */
		direction: ltr;
	}
	.track {
		display: flex;
		align-items: center;
		gap: clamp(14px, 1.6vw, 24px);
		height: 100%;
		width: max-content;
		padding-inline: var(--gutter);
		padding-top: 60px;
		will-change: transform;
		/* The rail always travels the same way (it is driven by scroll); text inside follows the page. */
		direction: ltr;
	}
	:global([dir='rtl']) .track > * {
		direction: rtl;
	}
	.deals__intro {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.5rem;
		width: min(80vw, 560px);
		padding-right: clamp(1rem, 4vw, 5rem);
	}
	.deals__intro h2 {
		font-size: var(--text-title);
	}
	.deals__lede {
		max-width: 34ch;
		color: var(--ink-soft);
	}

	.deal {
		position: relative;
		flex: none;
		display: flex;
		flex-direction: column;
		width: clamp(250px, 23vw, 340px);
		height: min(66svh, 540px);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		/* Opaque, so the particles pass behind the cards. */
		background: color-mix(in srgb, var(--canvas) 45%, #ffffff);
		box-shadow: 0 24px 50px -34px rgb(42 22 55 / 0.35);
		overflow: hidden;
		transform-style: preserve-3d;
		transition: border-color 400ms var(--ease);
	}
	.deal:hover {
		border-color: var(--accent);
	}
	.deal__frame {
		position: relative;
		flex: 1;
		display: grid;
		place-items: center;
		grid-template-rows: minmax(0, 1fr);
		min-height: 0;
		/* The shadow is painted once here; a live filter on each moving photo stalls small graphics chips. */
		background:
			radial-gradient(34% 5% at 50% 91%, rgb(42 22 55 / 0.2), transparent),
			radial-gradient(circle at 40% 35%, var(--plinth-hi), var(--plinth) 75%);
	}
	.deal__img {
		width: 74%;
		height: 84%;
		object-fit: contain;
		transition: scale 800ms var(--ease);
	}
	.deal:hover .deal__img {
		scale: 1.06;
	}
	.deal__off {
		position: absolute;
		top: 1rem;
		left: 1rem;
		display: grid;
		place-items: center;
		width: 4.2rem;
		height: 4.2rem;
		border-radius: 50%;
		background: var(--accent);
		color: var(--accent-ink);
		font-size: 0.95rem;
		font-weight: 700;
	}
	.deal__info {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 1.1rem 1.25rem 1.25rem;
	}
	.deal__brand {
		color: var(--ink-faint);
	}
	.deal__info h3 {
		font-size: clamp(1.25rem, 1rem + 0.7vw, 1.6rem);
		line-height: 1.05;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
	.deal__price {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
		margin-top: 0.2rem;
	}
	.deal__now {
		font-family: var(--font-display);
		font-size: 1.5rem;
		font-weight: 600;
		letter-spacing: -0.03em;
		color: var(--accent);
	}
	.deal__price s {
		color: var(--ink-faint);
	}
	.deal__go {
		position: absolute;
		right: 1rem;
		top: 1rem;
		display: grid;
		place-items: center;
		width: 2.3rem;
		height: 2.3rem;
		border-radius: 50%;
		background: var(--panel);
		transition: background-color 400ms, color 400ms, transform 500ms var(--ease);
	}
	.deal:hover .deal__go {
		background: var(--ink);
		color: var(--canvas);
		transform: rotate(45deg);
	}
	.deal__glare {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(400px circle at var(--gx, 50%) var(--gy, 50%), rgb(255 255 255 / 0.5), transparent 55%);
		opacity: 0;
		mix-blend-mode: soft-light;
		transition: opacity 400ms;
	}
	.deal:hover .deal__glare {
		opacity: 1;
	}

	.deal--end {
		justify-content: flex-end;
		gap: 1rem;
		padding: 1.5rem;
		background: var(--deep);
		border-color: var(--deep);
		color: var(--on-deep);
	}
	.deal--end .mono {
		color: var(--on-deep-soft);
	}
	.deal--end h3 {
		font-size: clamp(2rem, 1.4rem + 1.8vw, 3rem);
	}
	.deal__go--big {
		position: static;
		width: 4rem;
		height: 4rem;
		background: var(--accent);
		color: var(--accent-ink);
	}
	.deal--end:hover .deal__go {
		background: var(--accent);
		color: var(--accent-ink);
	}
</style>
