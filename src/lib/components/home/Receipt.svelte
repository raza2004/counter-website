<script lang="ts">
	import { onMount } from 'svelte';
	import { BASKET } from '$lib/catalog';
	import { FREE_SHIPPING_THRESHOLD, FLAT_SHIPPING, money, store } from '$lib/config';
	import { gsap, ScrollTrigger, reducedMotion } from '$lib/motion/scroll';
	import { fitHeight } from '$lib/motion/fit';
	import { autoplay } from '$lib/motion/glide';
	import { fieldScene } from '$lib/motion/scenes';
	import Arrow from '../Arrow.svelte';
	import { t, locale, num } from '$lib/i18n/index.svelte';

	const R = t().receipt;

	// Cheapest first, so the free-delivery meter only tips over near the end.
	const items = [...BASKET].sort((a, b) => a.finalPrice - b.finalPrice);
	const round = (n: number) => Math.round(n * 100) / 100;
	const subtotal = round(items.reduce((s, p) => s + p.finalPrice, 0));
	const saved = round(items.reduce((s, p) => s + (p.price - p.finalPrice), 0));
	const delivery = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
	const total = round(subtotal + delivery);
	const date = new Intl.DateTimeFormat(locale(), { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());

	// Deterministic barcode stripes.
	const bars = Array.from({ length: 46 }, (_, i) => 1 + ((i * 7 + 3) % 4));

	let root: HTMLElement;
	let paper: HTMLDivElement;
	let running = $state(0);
	let torn = $state(false);
	let copy: HTMLDivElement;
	/** On phones the paper grows up over the heading; the heading steps aside for it. */
	let covered = $state(false);
	const unlocked = $derived(running >= FREE_SHIPPING_THRESHOLD);
	const meter = $derived(Math.min(1, running / FREE_SHIPPING_THRESHOLD));

	onMount(() => {
		let stopAutoplay = () => {};
		const till = root.querySelector<HTMLElement>('.printer__body')!;
		const fit = () => {
			const wide = innerWidth > 860;
			fitHeight(copy, wide ? innerHeight - 120 : Infinity);
			// The finished receipt should be readable top to bottom, with room for the tear to lift it.
			fitHeight(paper.firstElementChild as HTMLElement, wide ? innerHeight - till.offsetHeight - 60 : Infinity);
		};
		fit();
		ScrollTrigger.addEventListener('refreshInit', fit);
		const ctx = gsap.context(() => {
			const lines = [...paper.querySelectorAll<HTMLElement>('[data-price]')];
			const tl = gsap.timeline({ defaults: { ease: 'none' } });

			// The paper rises out of the slot: the header leads, like a real till.
			tl.fromTo(paper, { yPercent: 100 }, { yPercent: 0, duration: 1 })
				.to('.led', { backgroundColor: '#2e3bff', boxShadow: '0 0 12px 2px #d9472b', duration: 0.02, repeat: 9, yoyo: true }, 0)
				// Tear: the receipt lifts away from the printer and tilts.
				.to(
					paper,
					{ y: -36, rotate: innerWidth <= 860 ? -2 : -3.5, filter: 'drop-shadow(0 36px 30px rgb(40 30 10 / 0.3))', duration: 0.22, ease: 'power2.out' },
					1.04
				);

			// Which items are out of the printer decides the running total on the meter.
			const update = () => {
				const slot = paper.parentElement!.getBoundingClientRect().bottom;
				let sum = 0;
				for (const l of lines) {
					const lr = l.getBoundingClientRect();
					if (lr.bottom <= slot + 1) sum += Number(l.dataset.price);
				}
				running = round(sum);
				covered = innerWidth <= 860 && paper.getBoundingClientRect().top < copy.getBoundingClientRect().bottom + 12;
				torn = tl.progress() > 1.04 / tl.duration();
			};

			// Follow the (smoothed) animation itself, not the raw scroll, so the meter never lags.
			tl.eventCallback('onUpdate', update);
			const pin = ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: () => `+=${innerHeight * (reducedMotion() ? 1 : 2.2)}`,
				pin: true,
				scrub: reducedMotion() ? true : 0.6,
				animation: tl,
				onRefresh: update
			});

			gsap.from('.receipt__copy > *', { y: 40, autoAlpha: 0, stagger: 0.08, scrollTrigger: { trigger: root, start: 'top 75%' } });

			// The paper section is opaque; rest the particles while it's on screen.
			fieldScene(root, (f) => f.place({ opacity: 0, duration: 0.6 }), { start: 'top 40%', end: () => `+=${innerHeight * 2.8}` });

			stopAutoplay = autoplay(() => pin.start - innerHeight * 0.5, () => [pin.start, pin.end - 8], { speed: innerHeight * 0.28, hold: 300 });
		}, root);
		return () => {
			stopAutoplay();
			ScrollTrigger.removeEventListener('refreshInit', fit);
			ctx.revert();
		};
	});
</script>

<section class="receipt" bind:this={root} aria-label={R.aria}>
	<div class="wrap receipt__grid">
		<div class="receipt__copy" class:covered bind:this={copy} data-dodge>
			<p class="eyebrow">{R.eyebrow}</p>
			<h2>{R.title} <em>{R.accent}</em></h2>
			<p class="receipt__lede">{R.lede}</p>

			<div class="meter" class:unlocked>
				<div class="meter__head">
					<span>{unlocked ? R.unlocked : R.freeAt(money(FREE_SHIPPING_THRESHOLD))}</span>
					<span class="mono">{money(running)}</span>
				</div>
				<div class="meter__track"><span class="meter__fill" style:transform="scaleX({meter})"></span></div>
				<p class="mono meter__note">
					{unlocked ? R.nothing : R.toGo(money(Math.max(0, FREE_SHIPPING_THRESHOLD - running)), money(FLAT_SHIPPING))}
				</p>
			</div>

			<a class="btn btn--accent receipt__cta" href={store('/shop', { sort: 'discount' })}>
				{R.cta} <Arrow />
			</a>
		</div>

		<div class="printer" class:torn data-dodge>
			<div class="mouth">
				<div class="sheet" bind:this={paper}>
				<div class="paper">
					<header class="paper__head">
						<svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">
							<path d="M41.5 22.4A14 14 0 1 0 41.5 41.6" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" />
							<rect x="40" y="13" width="10" height="10" rx="2.5" fill="var(--paper-accent)" />
						</svg>
						<strong>COUNTER</strong>
						<span>{R.tagline}</span>
						<span>{date}</span>
					</header>
					<div class="rule"></div>
					<ul class="paper__items">
						{#each items as p (p.title)}
							<li data-price={p.finalPrice}>
								<span class="it__name">{p.title}</span>
								<span>{p.finalPrice.toFixed(2)}</span>
								{#if p.discount}
									<span class="it__off">{num(R.was(p.price.toFixed(2), p.discount))}</span>
								{/if}
							</li>
						{/each}
					</ul>
					<div class="rule"></div>
					<dl class="paper__sum">
						<dt>{num(R.items(items.length))}</dt>
						<dd>{subtotal.toFixed(2)}</dd>
						<dt class="hot">{R.saved}</dt>
						<dd class="hot">{num(`−${saved.toFixed(2)}`)}</dd>
						<dt>{R.delivery}</dt>
						<dd>{delivery ? delivery.toFixed(2) : R.free}</dd>
						<dt class="big">{R.total}</dt>
						<dd class="big">{money(total)}</dd>
					</dl>
					<div class="rule"></div>
					<p class="paper__pay">{R.paid}</p>
					<div class="barcode" aria-hidden="true">
						{#each bars as w, i (i)}
							<i style:width="{w}px" style:opacity={i % 3 === 0 ? 0 : 1}></i>
						{/each}
					</div>
					<p class="paper__thanks">{R.thanks}</p>
				</div>
				</div>
			</div>
			<div class="printer__body" aria-hidden="true">
				<span class="slot"></span>
				<span class="led"></span>
			</div>
		</div>
	</div>
</section>

<style>
	.receipt {
		position: relative;
		z-index: 2;
		height: 100svh;
		overflow: hidden;
		background: var(--deep);
		color: var(--on-deep);
	}
	.receipt :global(.eyebrow) {
		color: var(--on-deep-soft);
	}
	.receipt__grid {
		display: grid;
		grid-template-columns: 1fr minmax(300px, 400px);
		grid-template-rows: minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 8rem);
		height: 100%;
		align-items: center;
	}
	.receipt__copy {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.5rem;
		max-width: 560px;
		transition: opacity 350ms;
	}
	.receipt__copy.covered {
		opacity: 0;
	}
	.receipt__copy h2 {
		font-size: var(--text-title);
	}
	.receipt__copy em {
		color: #a9b2ff;
	}
	.receipt__lede {
		max-width: 42ch;
		color: var(--on-deep-soft);
	}

	.meter {
		width: min(100%, 420px);
		padding: 1rem 1.1rem;
		border: 1px solid var(--deep-line);
		border-radius: 16px;
		background: var(--deep-2);
	}
	.meter__head {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		font-weight: 500;
	}
	.meter__track {
		height: 8px;
		margin-block: 0.75rem 0.5rem;
		border-radius: 99px;
		background: rgb(243 239 230 / 0.12);
		overflow: hidden;
	}
	.meter__fill {
		display: block;
		height: 100%;
		background: var(--on-deep);
		transform-origin: left;
		transition:
			transform 500ms var(--ease),
			background-color 400ms;
	}
	:global([dir='rtl']) .meter__fill {
		transform-origin: right;
	}
	.meter.unlocked .meter__fill {
		background: var(--accent);
	}
	.meter.unlocked .meter__head span:first-child {
		color: #a9b2ff;
	}
	.meter__note {
		color: var(--on-deep-soft);
	}
	.receipt__cta::before {
		background: var(--on-deep);
	}
	.receipt__cta:hover {
		color: var(--deep);
	}

	/* ---------- the printer ---------- */
	.printer {
		position: relative;
		align-self: end;
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
	}
	.mouth {
		position: relative;
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		padding-inline: 22px;
		/* Only the printer hides paper; it can rise past the top freely. */
		clip-path: inset(-200% -50% 0 -50%);
	}
	.paper {
		position: relative;
		padding: 1.6rem 1.4rem 2.2rem;
		background: #fffdf8;
		font-family: var(--font-mono);
		font-size: clamp(0.66rem, 0.45rem + 0.55vh, 0.8rem);
		line-height: 1.55;
		color: var(--paper-ink);
		box-shadow: 0 1px 0 #eee6d6;
		transform-origin: 50% 100%;
		/* Zigzag tear along the bottom edge. */
		--z: 8px;
		mask:
			linear-gradient(#000 0 0) top / 100% calc(100% - var(--z)) no-repeat,
			conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / calc(var(--z) * 2) var(--z) repeat-x;
		-webkit-mask:
			linear-gradient(#000 0 0) top / 100% calc(100% - var(--z)) no-repeat,
			conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / calc(var(--z) * 2) var(--z) repeat-x;
	}
	.sheet {
		transform-origin: 50% 100%;
		filter: drop-shadow(0 2px 2px rgb(40 30 10 / 0.08));
	}
	.paper__head {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.1rem;
		text-align: center;
	}
	.paper__head svg {
		margin-bottom: 0.4rem;
	}
	.paper__head strong {
		font-size: 1.25em;
		letter-spacing: 0.3em;
	}
	.paper__head span {
		color: var(--paper-faint);
	}
	.rule {
		margin-block: 0.8rem;
		border-top: 1.5px dashed #cbc2b1;
	}
	.paper__items li {
		display: grid;
		grid-template-columns: 1fr auto;
		column-gap: 1rem;
		padding-block: 0.15rem;
	}
	.it__name {
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		text-transform: uppercase;
	}
	.it__off {
		grid-column: 1 / -1;
		color: var(--paper-accent);
		font-size: 0.9em;
	}
	.paper__sum {
		display: grid;
		grid-template-columns: 1fr auto;
		row-gap: 0.15rem;
		margin: 0;
	}
	.paper__sum dd {
		margin: 0;
		text-align: end;
	}
	.paper__sum .hot {
		color: var(--paper-accent);
		font-weight: 700;
	}
	.paper__sum .big {
		margin-top: 0.35rem;
		font-size: 1.35em;
		font-weight: 700;
	}
	.paper__pay,
	.paper__thanks {
		text-align: center;
		color: var(--paper-faint);
	}
	.barcode {
		display: flex;
		justify-content: center;
		gap: 1.5px;
		height: 44px;
		margin-block: 0.9rem 0.5rem;
	}
	.barcode i {
		display: block;
		background: var(--paper-ink);
	}

	.printer__body {
		position: relative;
		z-index: 2;
		height: 92px;
		border-radius: 22px 22px 0 0;
		background: linear-gradient(180deg, #e3efc9, #b7cd8c);
		box-shadow:
			inset 0 1px 0 rgb(255 255 255 / 0.9),
			0 -14px 40px -18px rgb(0 0 0 / 0.45);
	}
	@media (max-height: 680px) and (min-width: 861px) {
		.printer__body {
			height: 56px;
		}
	}
	.slot {
		position: absolute;
		top: 0;
		left: 14px;
		right: 14px;
		height: 6px;
		border-radius: 0 0 4px 4px;
		background: #050403;
	}
	.led {
		position: absolute;
		right: 22px;
		bottom: 22px;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #8fa66a;
	}
	.torn .led {
		background: #5be0a0;
		box-shadow: 0 0 10px 1px #5be0a0;
	}

	@media (max-width: 860px) {
		.receipt__grid {
			grid-template-columns: 1fr;
			grid-template-rows: auto 1fr;
			gap: 1.25rem;
			padding-top: 84px;
		}
		.receipt__lede,
		.receipt__cta {
			display: none;
		}
		.receipt__copy {
			gap: 1rem;
		}
		.receipt__copy h2 {
			font-size: clamp(1.9rem, 8vw, 2.6rem);
		}
		.printer {
			width: min(100%, 340px);
			justify-self: center;
			min-height: 0;
		}
		.printer__body {
			height: 56px;
		}
	}
</style>
