<script lang="ts">
	import { onMount } from 'svelte';
	import { AISLES, aisle } from '$lib/catalog';
	import { ask, money, store } from '$lib/config';
	import { gsap, SplitText, ScrollTrigger, reducedMotion } from '$lib/motion/scroll';
	import { fitHeight } from '$lib/motion/fit';
	import { autoplay } from '$lib/motion/glide';
	import { isMobile } from '$lib/motion/scenes';
	import { withField } from '$lib/gl/store';
	import type { ShapeName } from '$lib/gl/shapes';
	import Arrow from '../Arrow.svelte';
	import { t } from '$lib/i18n/index.svelte';

	// The words come from the dictionary (same order); the shapes and demos stay fixed.
	const KEYS: { key: string; shape: ShapeName }[] = [
		{ key: 'ask', shape: 'bubble' },
		{ key: 'chat', shape: 'knot' },
		{ key: 'private', shape: 'lock' },
		{ key: 'compare', shape: 'bars' },
		{ key: 'app', shape: 'phone' }
	];
	const S = t().story;
	const chapters = KEYS.map((k, i) => ({ ...k, ...S.chapters[i] }));

	// Demo data, all real catalog entries.
	const sentence = S.sentence;
	const chips = S.chips;
	const dadGifts = ['mens-shirts', 'mens-shoes', 'sunglasses', 'mens-watches']
		.flatMap((s) => aisle(s).picks)
		.filter((p) => p.finalPrice < 100)
		.slice(0, 2);
	const viewed = [aisle('fragrances').picks[1], aisle('sunglasses').picks[0], aisle('womens-bags').picks[0], aisle('skin-care').picks[0]];
	const phones = aisle('smartphones').picks;
	const cheapest = Math.min(...phones.map((p) => p.finalPrice));
	const dearest = Math.max(...phones.map((p) => p.finalPrice));

	let root: HTMLElement;
	let active = $state(0);

	onMount(() => {
		const N = chapters.length;
		let stopAutoplay = () => {};
		const stage = root.querySelector<HTMLElement>('.story__chapters')!;
		const fit = () => root.querySelectorAll<HTMLElement>('.ch').forEach((ch) => fitHeight(ch, stage.clientHeight - 12));
		fit();
		ScrollTrigger.addEventListener('refreshInit', fit);
		const ctx = gsap.context(() => {
			const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.25 } });

			chapters.forEach((_, i) => {
				const ch = root.querySelector<HTMLElement>(`[data-ch="${i}"]`)!;
				const title = ch.querySelector<HTMLElement>('.ch__title')!;
				const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
				const body = ch.querySelector('.ch__body');
				const demo = ch.querySelector('.demo');
				gsap.set(ch, { autoAlpha: 1 });
				const at = i;
				if (i === 0) {
					// The first chapter arrives on its own as the section does, so the pin never opens on an empty screen.
					gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 60%' }, defaults: { duration: 0.9 } })
						.from(split.lines, { yPercent: 110, stagger: 0.08 })
						.from(body, { autoAlpha: 0, y: 30 }, 0.15)
						.from(demo, { autoAlpha: 0, y: 50, scale: 0.96 }, 0.25);
				} else {
					tl.from(split.lines, { yPercent: 110, stagger: 0.04 }, at)
						.from(body, { autoAlpha: 0, y: 30 }, at + 0.06)
						.from(demo, { autoAlpha: 0, y: 50, scale: 0.96 }, at + 0.1);
				}

				// Each demo plays its own little sequence while its chapter holds.
				const d = demo as HTMLElement;
				if (i === 0) {
					tl.to(d.querySelectorAll('.w[data-chip]'), { '--hl': 1, stagger: 0.07, duration: 0.08 }, at + 0.28).from(
						d.querySelectorAll('.chip'),
						{ autoAlpha: 0, y: 18, scale: 0.7, stagger: 0.07, duration: 0.12, ease: 'back.out(2)' },
						at + 0.3
					);
				} else if (i === 1) {
					tl.from(d.querySelectorAll('.msg'), { autoAlpha: 0, y: 24, stagger: 0.12, duration: 0.12 }, at + 0.22).from(
						d.querySelectorAll('.prod'),
						{ autoAlpha: 0, x: -20, stagger: 0.06, duration: 0.1 },
						at + 0.42
					);
				} else if (i === 2) {
					tl.from(d.querySelectorAll('.seen'), { autoAlpha: 0, y: 20, stagger: 0.05, duration: 0.1 }, at + 0.22)
						.from(d.querySelectorAll('.seen__bar i'), { scaleY: 0, transformOrigin: 'bottom', stagger: 0.05, duration: 0.12 }, at + 0.32)
						.from(d.querySelector('.demo__note'), { autoAlpha: 0, duration: 0.1 }, at + 0.48);
				} else if (i === 3) {
					tl.from(d.querySelectorAll('.col__bar'), { scaleY: 0, transformOrigin: 'bottom', stagger: 0.05, duration: 0.15 }, at + 0.22)
						.from(d.querySelector('.col.best .best__tag'), { autoAlpha: 0, y: 10, scale: 0.6, duration: 0.1, ease: 'back.out(2.5)' }, at + 0.45)
						.to(d.querySelectorAll('.col:not(.best)'), { opacity: 0.45, duration: 0.1 }, at + 0.45);
				} else if (i === 4) {
					tl.to(d.querySelectorAll('.key'), { y: 4, boxShadow: '0 0 0 0 var(--line)', duration: 0.05, stagger: 0.04 }, at + 0.3)
						.to(d.querySelectorAll('.key'), { y: 0, boxShadow: '0 4px 0 0 var(--line)', duration: 0.05 }, at + 0.42)
						.from(d.querySelectorAll('.status'), { autoAlpha: 0, x: -16, stagger: 0.06, duration: 0.1 }, at + 0.36);
				}

				if (i < N - 1) {
					tl.fromTo(split.lines, { yPercent: 0 }, { yPercent: -110, stagger: 0.03, ease: 'power3.in', duration: 0.2, immediateRender: false }, at + 0.8)
						.fromTo([body, demo], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -30, ease: 'power3.in', duration: 0.18, immediateRender: false }, at + 0.8);
				}
			});
			tl.to({}, { duration: 0.3 }, N - 0.3); // hold the last chapter before unpinning

			// Progress rail: each segment fills across its chapter.
			root.querySelectorAll<HTMLElement>('.rail__fill').forEach((fill, i) => {
				tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, i);
			});

			const shapes = chapters.map((c) => c.shape);
			const placeField = () =>
				withField((f) => {
					const m = isMobile();
					const side = document.documentElement.dir === 'rtl' ? -1 : 1;
					f.place({ x: m ? 0 : 0.47 * side, y: m ? 0.42 : 0, scale: m ? 0.58 : 1, opacity: 1, tilt: 0.12 });
				});

			const pin = ScrollTrigger.create({
				trigger: root,
				start: 'top top',
				end: () => `+=${innerHeight * N * (reducedMotion() ? 0.6 : 1.1)}`,
				pin: true,
				scrub: reducedMotion() ? true : 0.8,
				animation: tl,
				onToggle: (self) => {
					if (!self.isActive) return;
					placeField();
					withField((f) => f.setShape(shapes[Math.min(N - 1, Math.floor(self.progress * N))], 1.6, 1));
				},
				onUpdate: (self) => {
					const seg = Math.min(N - 0.0001, self.progress * N);
					const i = Math.floor(seg);
					const local = seg - i;
					active = i;
					withField((f) => {
						if (local > 0.75 && i < N - 1) f.scrub(shapes[i], shapes[i + 1], (local - 0.75) / 0.25, 0.9);
						else if (local > 0.08 || i > 0) f.setShape(shapes[i], 1.2, 0.8);
					});
				}
			});

			// Left alone, the section walks through its chapters, resting on each once its demo has played.
			stopAutoplay = autoplay(
				() => pin.start - innerHeight * 0.5,
				() => chapters.map((_, i) => pin.start + ((pin.end - pin.start) * (i + 0.7)) / N),
				{ speed: innerHeight * 0.42, hold: 2400, settle: true }
			);
		}, root);
		return () => {
			stopAutoplay();
			ScrollTrigger.removeEventListener('refreshInit', fit);
			ctx.revert();
		};
	});
</script>

<section class="story" bind:this={root} aria-label={S.aria} data-theme="butter">
	<div class="wrap story__stage">
		<p class="eyebrow story__eyebrow">{S.eyebrow}</p>

		<div class="story__chapters">
			{#each chapters as c, i (c.key)}
				<article class="ch" data-ch={i} aria-hidden={active !== i}>
					<h2 class="ch__title">{c.title}</h2>
					<p class="ch__body">{c.body}</p>

					<div class="demo demo--{c.key}" data-dodge>
						{#if c.key === 'ask'}
							<a class="q" href={ask('perfume for him under $80, best rated')} data-cursor={t().cursor.try}>
								{#each sentence as s, k (k)}
									<span class="w" data-chip={s.chip}>{s.t}</span>
								{/each}
							</a>
							<div class="chips">
								<span class="mono chips__label">{S.understood}</span>
								{#each chips as chip, k (chip)}
									<span class="chip" class:chip--hot={k === 2}>{chip}</span>
								{/each}
							</div>
						{:else if c.key === 'chat'}
							<div class="msg msg--me">{S.dadAsk}</div>
							<div class="msg msg--shop">
								<span class="mono msg__who">Counter</span>
								{S.reply}
								{#each dadGifts as p (p.title)}
									<span class="prod">
										<img src={p.thumbnail} alt="" width="40" height="40" decoding="async" />
										<span class="prod__t">{p.title}</span>
										<span class="mono">{money(p.finalPrice)}</span>
										<span class="prod__add" aria-hidden="true">+</span>
									</span>
								{/each}
							</div>
						{:else if c.key === 'private'}
							<p class="mono demo__label">{S.viewed}</p>
							<div class="seen__row">
								{#each viewed as p, k (p.title)}
									<div class="seen">
										<img src={p.thumbnail} alt={p.title} width="64" height="64" decoding="async" />
										<span class="seen__bar"><i style:height="{100 - k * 24}%"></i></span>
									</div>
								{/each}
							</div>
							<p class="demo__note"><span class="lockdot"></span> {S.viewedNote}</p>
						{:else if c.key === 'compare'}
							<div class="cols">
								{#each phones as p (p.title)}
									<div class="col" class:best={p.finalPrice === cheapest}>
										<span class="best__tag mono">{p.finalPrice === cheapest ? S.bestPrice : ''}</span>
										<span class="col__well"><span class="col__bar" style:height="{30 + (p.finalPrice / dearest) * 70}%"></span></span>
										<span class="col__t">{p.title}</span>
										<span class="mono col__p">{money(p.finalPrice)}</span>
									</div>
								{/each}
							</div>
						{:else}
							<div class="keys" aria-label="Command K">
								<bdi class="keys__pair" dir="ltr"><span class="key">⌘</span><span class="key">K</span></bdi>
								<span class="keys__t">{S.keys}</span>
							</div>
							<p class="status"><span class="dot dot--ok"></span> {S.installable}</p>
							<p class="status"><span class="dot"></span> {S.offline}</p>
						{/if}
					</div>
				</article>
			{/each}
		</div>

		<ol class="rail" aria-hidden="true" data-dodge>
			{#each chapters as c, i (c.key)}
				<li class:on={active === i}>
					<span class="rail__track"><span class="rail__fill"></span></span>
					<span class="mono">{c.label}</span>
				</li>
			{/each}
		</ol>

		<a class="story__cta" href={store('/shop')} data-dodge>
			<span>{S.browseAll(AISLES.length)}</span>
			<Arrow />
		</a>
	</div>
</section>

<style>
	.story {
		position: relative;
		height: 100svh;
		overflow: hidden;
	}
	.story__stage {
		position: relative;
		height: 100%;
		display: grid;
		grid-template-rows: auto 1fr auto;
		padding-top: 110px;
		padding-bottom: 2rem;
	}
	.story__chapters {
		position: relative;
		width: min(100%, 560px);
	}
	.ch {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1.25rem;
		visibility: hidden;
	}
	.ch__title {
		font-size: var(--text-title);
		max-width: 11ch;
	}
	.ch__body {
		max-width: 40ch;
		color: var(--ink-soft);
	}

	/* ---------- demos ---------- */
	.demo {
		margin-top: 1rem;
		padding: 1.25rem;
		border: 1px solid var(--line-soft);
		border-radius: var(--radius);
		background: var(--glass);
		max-width: 460px;
	}
	.demo__label {
		color: var(--ink-faint);
		margin-bottom: 0.9rem;
	}

	.q {
		display: block;
		padding: 0.85rem 1.1rem;
		border-radius: 999px;
		border: 1px solid var(--line);
		background: var(--sunken);
		font-size: 1.05rem;
	}
	.w {
		--hl: 0;
		white-space: pre;
		background: linear-gradient(transparent 62%, color-mix(in oklab, var(--accent) calc(var(--hl) * 45%), transparent) 62%);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.45rem;
		margin-top: 1rem;
	}
	.chips__label {
		color: var(--ink-faint);
		margin-right: 0.25rem;
	}
	.chip {
		padding: 0.3rem 0.75rem;
		border-radius: 999px;
		background: rgb(42 22 55 / 0.07);
		font-size: 0.85rem;
	}
	.chip--hot {
		background: var(--accent-soft);
		color: var(--accent);
	}

	.msg {
		max-width: 92%;
		padding: 0.75rem 1rem;
		border-radius: 18px;
		font-size: 0.95rem;
		line-height: 1.45;
	}
	.msg--me {
		margin-inline-start: auto;
		margin-bottom: 0.75rem;
		border-end-end-radius: 6px;
		background: var(--ink);
		color: var(--canvas);
	}
	.msg--shop {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		border-end-start-radius: 6px;
		background: var(--sunken);
		border: 1px solid var(--line);
	}
	.msg__who {
		color: var(--accent);
	}
	.prod {
		display: grid;
		grid-template-columns: 40px 1fr auto 28px;
		align-items: center;
		gap: 0.7rem;
		padding: 0.35rem;
		border-radius: 12px;
		background: var(--panel);
	}
	.prod img {
		width: 40px;
		height: 40px;
		border-radius: 10px;
		background: var(--plinth);
		object-fit: contain;
	}
	.prod__t {
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		font-size: 0.85rem;
	}
	.prod__add {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: var(--accent);
		color: var(--accent-ink);
		font-weight: 600;
	}

	.seen__row {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0.75rem;
	}
	.seen {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.seen img {
		width: 100%;
		aspect-ratio: 1;
		border-radius: 14px;
		background: var(--plinth);
		object-fit: contain;
		padding: 4px;
	}
	.seen__bar {
		position: relative;
		height: 40px;
		border-radius: 6px;
		background: rgb(42 22 55 / 0.05);
		overflow: hidden;
	}
	.seen__bar i {
		position: absolute;
		inset: auto 0 0;
		background: linear-gradient(to top, var(--accent), color-mix(in oklab, var(--accent) 40%, transparent));
		border-radius: 6px;
	}
	.demo__note {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		margin-top: 0.9rem;
		font-size: 0.85rem;
		color: var(--ink-soft);
	}
	.lockdot {
		width: 8px;
		height: 8px;
		border-radius: 2px;
		background: var(--accent);
	}

	.cols {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0.6rem;
		height: 220px;
		align-items: end;
	}
	.col {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		height: 100%;
		gap: 0.4rem;
		min-width: 0;
	}
	.col__well {
		flex: 1;
		min-height: 0;
		display: flex;
		align-items: flex-end;
	}
	.col__bar {
		display: block;
		width: 100%;
		border-radius: 10px 10px 4px 4px;
		background: var(--plinth);
		border: 1px solid rgb(255 255 255 / 0.6);
	}
	.col.best .col__bar {
		background: var(--accent);
		border-color: var(--accent);
	}
	.col__t {
		font-size: 0.75rem;
		line-height: 1.2;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
	.col__p {
		color: var(--ink-soft);
	}
	.col.best .col__p {
		color: var(--accent);
	}
	.best__tag {
		min-height: 1.2em;
		color: var(--accent);
		font-size: 0.68rem;
		text-transform: uppercase;
	}

	.keys {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}
	.keys__pair {
		display: flex;
		gap: 0.5rem;
	}
	.key {
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		border-radius: 10px;
		border: 1px solid var(--line);
		background: var(--panel);
		box-shadow: 0 4px 0 0 var(--line);
		font-family: var(--font-mono);
		font-size: 1.2rem;
	}
	.keys__t {
		margin-left: 0.5rem;
		font-size: 0.9rem;
		color: var(--ink-soft);
	}
	.status {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding-block: 0.55rem;
		border-top: 1px solid var(--line);
		font-size: 0.9rem;
	}
	.dot {
		flex: none;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--ink-faint);
	}
	.dot--ok {
		background: var(--accent);
		box-shadow: 0 0 0 4px var(--accent-soft);
	}

	/* ---------- rail ---------- */
	.rail {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 0.75rem;
		width: min(100%, 560px);
	}
	.rail li {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		color: var(--ink-faint);
		transition: color 400ms;
	}
	.rail li.on {
		color: var(--ink);
	}
	.rail__track {
		height: 2px;
		background: var(--line);
		overflow: hidden;
	}
	.rail__fill {
		display: block;
		height: 100%;
		background: var(--accent);
		transform-origin: left;
	}
	:global([dir='rtl']) .rail__fill {
		transform-origin: right;
	}
	.story__cta {
		position: absolute;
		inset-inline-end: var(--gutter);
		bottom: 2rem;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--ink-soft);
		font-size: 0.9rem;
		transition: color 300ms;
	}
	.story__cta:hover {
		color: var(--accent);
	}

	@media (max-width: 860px) {
		.story__stage {
			padding-top: 84px;
		}
		.story__chapters {
			align-self: end;
		}
		.ch {
			justify-content: flex-end;
			gap: 0.75rem;
		}
		.ch__title {
			font-size: clamp(2rem, 8.5vw, 2.6rem);
		}
		.ch__body {
			font-size: 0.95rem;
		}
		.demo {
			padding: 0.9rem;
			margin-top: 0.25rem;
		}
		.cols {
			height: 150px;
		}
		.story__cta {
			display: none;
		}
		.rail {
			margin-top: 1rem;
		}
	}
	@media (max-height: 760px) and (min-width: 861px) {
		.ch__body {
			display: none;
		}
		.ch__title {
			max-width: 16ch;
			font-size: min(var(--text-title), 9vh);
		}
		.cols {
			height: clamp(130px, 27vh, 220px);
		}
		.story__stage {
			padding-top: 88px;
			padding-bottom: 1.25rem;
		}
		.ch {
			gap: 0.5rem;
		}
		.demo {
			margin-top: 0.4rem;
			padding: 1rem;
		}
	}
</style>
