<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { expoOut } from 'svelte/easing';
	import { AISLES } from '$lib/catalog';
	import { store, money } from '$lib/config';
	import { gsap, ScrollTrigger, scrollState, reducedMotion } from '$lib/motion/scroll';
	import { fieldScene } from '$lib/motion/scenes';
	import type { ThemeName } from '$lib/theme';
	import Arrow from './Arrow.svelte';
	import { t, aisleName } from '$lib/i18n/index.svelte';

	let {
		eyebrow,
		title,
		accent,
		note = t().tt.note,
		theme = 'peach'
	}: { eyebrow: string; title: string; accent: string; note?: string; theme?: ThemeName } = $props();
	const T = t().tt;

	const N = AISLES.length;
	const STEP = 360 / N;
	const TILT = 24;

	let root: HTMLElement;
	let stage: HTMLDivElement;
	let ring: HTMLDivElement;
	let cards: HTMLAnchorElement[] = $state([]);
	let active = $state(0);
	const current = $derived(AISLES[active]);

	// Ring state lives outside Svelte: it changes every frame.
	let angle = 0;
	let target: number | null = null;
	let idleUntil = 0;
	let dragMoved = 0;

	/** Signed angle in (-180, 180]. */
	const wrap = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;
	const nudge = (ms = 4000) => (idleUntil = performance.now() + ms);

	/** Rotates the ring so card i faces the viewer. */
	function bringToFront(i: number) {
		target = angle - wrap(angle + i * STEP);
		nudge(5000);
	}
	const step = (dir: 1 | -1) => bringToFront((active - dir + N) % N);

	function onCardClick(e: MouseEvent, i: number) {
		if (dragMoved > 6) {
			e.preventDefault(); // it was a drag, not a click
			return;
		}
		if (i !== active) {
			e.preventDefault();
			bringToFront(i);
		}
	}

	onMount(() => {
		const reduced = reducedMotion();
		const build = { p: reduced ? 1 : 0 };
		let radius = 600;
		let vel = 0;
		let dragging = false;
		let lastX = 0;
		let lastT = 0;

		const layout = () => {
			const w = gsap.utils.clamp(84, 150, innerWidth * 0.094);
			ring.style.setProperty('--w', `${w}px`);
			radius = (w * 1.14 * N) / (2 * Math.PI);
			// How far the front card hangs below the stage at full tilt: the controls start under it.
			const h = stage.offsetHeight;
			const a = (TILT * Math.PI) / 180;
			const scale = 2000 / (2000 - radius * Math.cos(a));
			const low = h * 0.48 + radius * Math.sin(a) + w * 0.65 * Math.cos(a);
			const bottom = h * 0.3 + (low - h * 0.3) * scale;
			root.style.setProperty('--drop', `${Math.max(8, bottom - h + 24)}px`);
		};

		const render = (_t: number, dt: number) => {
			if (target !== null) {
				const d = target - angle;
				angle += d * Math.min(1, dt * 0.006);
				if (Math.abs(d) < 0.02) {
					angle = target;
					target = null;
				}
			} else if (!dragging) {
				angle += vel * dt;
				vel *= Math.pow(0.93, dt / 16.7);
				if (performance.now() > idleUntil && !reduced) angle -= dt * 0.006 + scrollState.velocity * 0.04;
			}

			let best = -2;
			let bestI = 0;
			for (let i = 0; i < N; i++) {
				const el = cards[i];
				if (!el) continue;
				const th = angle + i * STEP;
				const c = Math.cos((th * Math.PI) / 180);
				// Cards fly out from the centre one after another when the ring first appears.
				const k = gsap.utils.clamp(0, 1, build.p * 1.8 - (i / N) * 0.8);
				const r = radius * (1 - Math.pow(1 - k, 3));
				el.style.transform = `rotateY(${th}deg) translateZ(${r}px)`;
				// Fade the faces, not the card: opacity on a preserve-3d element flattens it, and the
				// far cards would then show their fronts mirrored instead of their backs.
				el.style.setProperty('--o', (k * (0.28 + 0.72 * Math.max(0, c))).toFixed(2));
				// Only the side that faces the viewer is drawn: half the layers for the same picture.
				el.classList.toggle('is-away', c < -0.2);
				el.classList.toggle('is-near', c > 0.5);
				if (c > best) {
					best = c;
					bestI = i;
				}
			}
			if (bestI !== active) active = bestI;
		};

		// Drag to spin, with a fling on release.
		const down = (e: PointerEvent) => {
			dragging = true;
			dragMoved = 0;
			target = null;
			lastX = e.clientX;
			lastT = performance.now();
			vel = 0;
			stage.setPointerCapture(e.pointerId);
		};
		const move = (e: PointerEvent) => {
			if (!dragging) return;
			const now = performance.now();
			const dx = e.clientX - lastX;
			dragMoved += Math.abs(dx);
			const deg = dx * 0.16;
			angle += deg;
			vel = deg / Math.max(1, now - lastT);
			lastX = e.clientX;
			lastT = now;
			nudge();
		};
		const up = (e: PointerEvent) => {
			if (!dragging) return;
			dragging = false;
			if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
			nudge();
		};
		stage.addEventListener('pointerdown', down);
		stage.addEventListener('pointermove', move);
		stage.addEventListener('pointerup', up);
		stage.addEventListener('pointercancel', up);

		layout();
		addEventListener('resize', layout);

		const ctx = gsap.context(() => {
			// Only spend frames on the ring while it is near the screen.
			ScrollTrigger.create({
				trigger: root,
				start: 'top bottom',
				end: 'bottom top',
				onToggle: (self) => (self.isActive ? gsap.ticker.add(render) : gsap.ticker.remove(render))
			});
			if (!reduced) {
				gsap.to(build, { p: 1, duration: 2.6, ease: 'power2.out', scrollTrigger: { trigger: root, start: 'top 65%' } });
				gsap.from('.tt__head > *', { y: 40, autoAlpha: 0, stagger: 0.08, scrollTrigger: { trigger: root, start: 'top 70%' } });
				// The whole ring tips toward you as you scroll past.
				gsap.fromTo(ring, { rotateX: -TILT }, { rotateX: -16, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
			}
			render(0, 0);

			fieldScene(root, (f, mobile) => {
				f.setShape('ring', 2.2, 1);
				f.place({ x: 0, y: mobile ? -0.05 : -0.08, scale: mobile ? 1.2 : 1.75, opacity: 0.3, tilt: 0.32 });
			});
		}, root);

		return () => {
			gsap.ticker.remove(render);
			removeEventListener('resize', layout);
			stage.removeEventListener('pointerdown', down);
			stage.removeEventListener('pointermove', move);
			stage.removeEventListener('pointerup', up);
			stage.removeEventListener('pointercancel', up);
			ctx.revert();
		};
	});
</script>

<section class="tt" bind:this={root} aria-label={T.aria} data-theme={theme}>
	<div class="wrap tt__head">
		<p class="eyebrow">{eyebrow}</p>
		<h2>{title} <em class="accent">{accent}</em></h2>
		<p class="tt__note" data-dodge>{note}</p>
	</div>

	<div class="tt__stage" bind:this={stage} data-cursor={t().cursor.drag}>
		<div class="tt__ring" bind:this={ring}>
			{#each AISLES as a, i (a.slug)}
				<a
					class="tt__card"
					class:is-front={i === active}
					bind:this={cards[i]}
					href={store('/shop', { category: a.slug })}
					onclick={(e) => onCardClick(e, i)}
					onfocus={() => bringToFront(i)}
					draggable="false"
					aria-label="{aisleName(a.slug)}, {T.items(a.count)}"
				>
					<span class="face face--front">
						<span class="plinth"><img src={a.thumbnail} alt="" decoding="async" width="160" height="160" draggable="false" /></span>
						<span class="face__name">{aisleName(a.slug)}</span>
					</span>
					<span class="face face--back" aria-hidden="true">
						<span class="face__name">{aisleName(a.slug)}</span>
					</span>
				</a>
			{/each}
		</div>

		<!-- The aisle facing you is named in the hollow of the ring. -->
		<div class="tt__now" aria-live="polite">
			{#key current.slug}
				<div class="tt__now-in" data-dodge in:fly={{ y: 40, duration: 700, easing: expoOut }} out:fly={{ y: -40, duration: 400 }}>
					<h3>{aisleName(current.slug)}</h3>
					<p class="mono">{T.items(current.count)} · {T.from(money(current.minPrice))}</p>
				</div>
			{/key}
		</div>
	</div>

	<div class="wrap tt__controls" data-dodge>
		<button class="tt__arrow" onclick={() => step(-1)} aria-label={T.prev}><Arrow dir="up" /></button>
		<a class="btn btn--accent" href={store('/shop', { category: current.slug })}>{T.shop(aisleName(current.slug))} <Arrow /></a>
		<button class="tt__arrow" onclick={() => step(1)} aria-label={T.next}><Arrow dir="down" /></button>
	</div>
</section>

<style>
	.tt {
		position: relative;
		padding-block: clamp(90px, 12vw, 160px) clamp(60px, 8vw, 110px);
		overflow: hidden;
	}
	.tt__head {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: end;
		gap: 1rem 3rem;
	}
	.tt__head .eyebrow {
		grid-column: 1 / -1;
	}
	.tt__head h2 {
		font-size: var(--text-title);
		max-width: 12ch;
	}
	.tt__note {
		max-width: 26ch;
		color: var(--ink-soft);
	}

	.tt__stage {
		position: relative;
		height: clamp(400px, 64vh, 620px);
		margin-top: clamp(0.5rem, 2vw, 1.5rem);
		perspective: 2000px;
		perspective-origin: 50% 30%;
		touch-action: pan-y;
		user-select: none;
		cursor: grab;
	}
	.tt__stage:active {
		cursor: grabbing;
	}
	.tt__ring {
		--w: 150px;
		position: absolute;
		left: 50%;
		top: 48%;
		width: 0;
		height: 0;
		transform-style: preserve-3d;
		transform: rotateX(-22deg);
	}
	.tt__card {
		position: absolute;
		left: calc(var(--w) / -2);
		top: calc(var(--w) * -0.65);
		width: var(--w);
		height: calc(var(--w) * 1.3);
		transform-style: preserve-3d;
		/* Never opacity here: it flattens the card and its back would show the front mirrored. */
		will-change: transform;
		-webkit-user-drag: none;
	}
	.face {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		padding: calc(var(--w) * 0.09);
		border-radius: calc(var(--w) * 0.12);
		opacity: var(--o, 0);
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
	}
	.face--front {
		/* Opaque, tinted by the section colour, so the far side of the ring never shows through. */
		background: color-mix(in srgb, var(--canvas) 28%, #ffffff);
		border: 1px solid var(--line);
		box-shadow: 0 20px 40px -26px rgb(42 22 55 / 0.5);
		transition: border-color 400ms, box-shadow 400ms;
	}
	.is-front .face--front {
		border-color: var(--accent);
		box-shadow: 0 30px 60px -30px rgb(46 59 255 / 0.55);
	}
	.face--back {
		transform: rotateY(180deg);
		justify-content: center;
		background: color-mix(in srgb, var(--canvas) 70%, #ffffff);
		border: 1px solid var(--line);
	}
	.plinth {
		display: grid;
		place-items: center;
		width: 100%;
		aspect-ratio: 1;
		border-radius: 50%;
		background: radial-gradient(circle at 35% 30%, var(--plinth-hi), var(--plinth) 70%);
	}
	.plinth img {
		width: 82%;
		height: 82%;
		object-fit: contain;
		pointer-events: none;
	}
	.face__name {
		width: 100%;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		text-align: center;
		font-family: var(--font-mono);
		font-size: max(0.62rem, calc(var(--w) * 0.068));
		letter-spacing: 0.02em;
		color: var(--ink-soft);
	}
	.tt__card:global(.is-away) .face--front,
	.tt__card:global(.is-near) .face--back {
		display: none;
	}
	.face--back .face__name {
		color: var(--ink-faint);
	}

	/* Sits in the hollow of the ring: back cards pass above it, front cards below. */
	.tt__now {
		position: absolute;
		left: 50%;
		top: 46%;
		width: min(90vw, 560px);
		transform: translate(-50%, -50%);
		display: grid;
		overflow: hidden;
		pointer-events: none;
		z-index: 2;
	}
	.tt__now-in {
		grid-area: 1 / 1;
		align-self: center;
		text-align: center;
	}
	.tt__now h3 {
		font-size: clamp(1.8rem, 1rem + 2.6vw, 3.4rem);
	}
	.tt__controls {
		/* Prev on the left, next on the right in every language: they turn the ring, not the text. */
		direction: ltr;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 1rem;
		margin-top: var(--drop, 0.5rem);
	}
	.tt__now .mono {
		margin-top: 0.4rem;
		color: var(--ink-soft);
	}
	.tt__arrow {
		display: grid;
		place-items: center;
		width: 3.5rem;
		height: 3.5rem;
		border: 1px solid var(--line);
		border-radius: 50%;
		background: var(--panel);
		rotate: -90deg;
		transition: background-color 300ms, color 300ms, border-color 300ms;
	}
	.tt__arrow:hover {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--canvas);
	}

	@media (max-width: 760px) {
		.tt__head {
			grid-template-columns: 1fr;
		}
		.tt__stage {
			height: clamp(340px, 52vh, 460px);
		}
	}
</style>
