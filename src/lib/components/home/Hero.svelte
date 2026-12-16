<script lang="ts">
	import { onMount } from 'svelte';
	import { STORE_URL, PROMPTS, ask, money } from '$lib/config';
	import { TOTAL, AISLES, aisle } from '$lib/catalog';
	import { gsap, SplitText, pageEntered, reducedMotion, coarsePointer } from '$lib/motion/scroll';
	import { fieldScene } from '$lib/motion/scenes';
	import { magnetic } from '$lib/motion/actions';
	import Arrow from '../Arrow.svelte';
	import { t, joinedScript } from '$lib/i18n/index.svelte';

	let root: HTMLElement;
	let title: HTMLElement;
	let input: HTMLInputElement;
	// Shown in the visitor's language; the chips still query the store with the English originals.
	const prompts = t().prompts;
	let placeholder = $state(prompts[4]);
	let typed = $state('');

	// Three real products, picked from different aisles, float around the orbit.
	const tags = [aisle('fragrances').picks[0], aisle('sunglasses').picks[0], aisle('laptops').picks[1]];

	onMount(() => {
		let alive = true;
		const ctx = gsap.context(() => {
			// Arabic, Urdu and Hindi letters join up, so those animate word by word.
			const joined = joinedScript();
			const split = SplitText.create(title, { type: joined ? 'words,lines' : 'chars,lines', mask: 'lines', linesClass: 'split-line' });
			const units = joined ? split.words : split.chars;
			gsap.set(units, { yPercent: 115, rotate: 6 });
			gsap.set('.hero__fade', { autoAlpha: 0, y: 24 });
			gsap.set('.tag', { autoAlpha: 0, scale: 0.7 });

			pageEntered().then(() => {
				if (!root?.isConnected) return; // replaced (e.g. by a language change) before it entered
				gsap.timeline()
					.to(units, { yPercent: 0, rotate: 0, duration: 1.4, stagger: joined ? 0.08 : 0.025, ease: 'expo.out' })
					.to('.hero__fade', { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.45)
					.to('.tag', { autoAlpha: 1, scale: 1, duration: 1.2, stagger: 0.12, ease: 'elastic.out(1, 0.6)' }, 0.9);
			});

			// Leaving the hero: lines drift up at different speeds and fade out.
			split.lines.forEach((line, i) => {
				gsap.to(line, {
					yPercent: -40 - i * 25,
					autoAlpha: 0.0,
					ease: 'none',
					scrollTrigger: { trigger: root, start: 'top top', end: 'bottom 30%', scrub: true }
				});
			});
			gsap.to('.tags', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } });

			fieldScene(
				root,
				(f, mobile) => {
					f.setShape('orbit', 2.6, 1.2);
					// Right-to-left pages put the headline on the right, so the orbit moves left.
					const side = document.documentElement.dir === 'rtl' ? -1 : 1;
					f.place({ x: mobile ? 0 : 0.42 * side, y: mobile ? 0.62 : 0, scale: mobile ? 0.5 : 1.05, opacity: 1, tilt: 0 });
				},
				{ start: 'top bottom', end: 'bottom 55%' }
			);
		}, root);

		// Typewriter placeholder, cycling through the store's own example requests.
		const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
		(async () => {
			if (reducedMotion()) return;
			await pageEntered();
			let i = 0;
			while (alive) {
				const text = prompts[i++ % prompts.length];
				for (let c = 0; c <= text.length && alive; c++) {
					placeholder = text.slice(0, c);
					await sleep(55 + Math.random() * 45);
				}
				await sleep(1900);
				for (let c = text.length; c >= 0 && alive; c--) {
					placeholder = text.slice(0, c);
					await sleep(22);
				}
				await sleep(300);
			}
		})();

		// Price tags lean away from the cursor at different depths.
		let off = () => {};
		if (!coarsePointer() && !reducedMotion()) {
			const movers = [...root.querySelectorAll<HTMLElement>('.tag')].map((el, i) => ({
				x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' }),
				y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3.out' }),
				depth: [28, -40, 18][i]
			}));
			const move = (e: PointerEvent) => {
				const nx = e.clientX / innerWidth - 0.5;
				const ny = e.clientY / innerHeight - 0.5;
				for (const m of movers) {
					m.x(nx * m.depth);
					m.y(ny * m.depth);
				}
			};
			addEventListener('pointermove', move, { passive: true });
			off = () => removeEventListener('pointermove', move);
		}

		return () => {
			alive = false;
			off();
			ctx.revert();
		};
	});
</script>

<section class="hero" bind:this={root} data-theme="pistachio">
	<div class="wrap hero__inner">
		<p class="eyebrow hero__fade">{t().hero.eyebrow(TOTAL, AISLES.length)}</p>

		<h1 class="hero__title" bind:this={title}>
			{t().hero.title}&nbsp;<em class="accent">{t().hero.accent}</em>
		</h1>

		<p class="hero__lede hero__fade">{t().hero.lede}</p>

		<form class="ask hero__fade" action="{STORE_URL}/shop" method="get">
			<svg class="ask__spark" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
				<path d="M8 1.5 9.4 6.6 14.5 8l-5.1 1.4L8 14.5 6.6 9.4 1.5 8l5.1-1.4z" fill="currentColor" />
			</svg>
			<label class="sr-only" for="hero-ask">{t().hero.askLabel}</label>
			<input id="hero-ask" name="q" bind:this={input} bind:value={typed} placeholder={placeholder} autocomplete="off" />
			<input type="hidden" name="smart" value="1" />
			<button class="btn btn--accent ask__go" use:magnetic={0.2}>
				<span data-magnetic-inner>{t().hero.find}</span>
				<Arrow dir="right" />
			</button>
		</form>

		<ul class="hero__chips hero__fade" data-dodge aria-label={t().hero.tryAsking}>
			{#each PROMPTS.slice(0, 4) as p, i (p)}
				<li><a href={ask(p)}>{prompts[i]}</a></li>
			{/each}
		</ul>
	</div>

	<div class="tags" aria-hidden="true">
		{#each tags as p, i (p.title)}
			<a class="tag tag--{i}" data-dodge href={ask(p.title)} tabindex="-1" data-cursor={t().cursor.find}>
				<img src={p.thumbnail} alt="" width="44" height="44" />
				<span class="tag__name">{p.title}</span>
				<span class="tag__price mono">{money(p.finalPrice)}</span>
				{#if p.discount}<span class="tag__off mono" dir="ltr">−{p.discount}%</span>{/if}
			</a>
		{/each}
	</div>

	<div class="wrap hero__foot hero__fade mono">
		<span data-dodge><bdi dir="ltr"><kbd>⌘</kbd><kbd>K</kbd></bdi> {t().hero.kbd}</span>
		<span class="hero__foot-r" data-dodge>{t().hero.delivery}</span>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding-top: 96px;
		overflow: clip;
	}
	.hero__inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.75rem;
	}
	.hero__title {
		max-width: 8.2em;
		font-size: var(--text-hero);
		font-weight: 600;
		line-height: 0.88;
		letter-spacing: -0.055em;
	}
	.hero__title em {
		font-weight: 500;
		letter-spacing: -0.03em;
	}
	.hero__lede {
		max-width: 34ch;
		font-size: clamp(1.05rem, 0.95rem + 0.4vw, 1.3rem);
		color: var(--ink-soft);
	}

	.ask {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		width: min(100%, 560px);
		padding: 0.4rem 0.4rem 0.4rem 1.25rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: var(--glass);
		transition: border-color 300ms;
	}
	.ask:focus-within {
		border-color: var(--accent);
	}
	.ask__spark {
		flex: none;
		color: var(--accent);
	}
	.ask input {
		flex: 1;
		min-width: 0;
		height: 3rem;
		background: none;
		border: 0;
		outline: none;
		color: var(--ink);
		font: inherit;
		font-size: 1.05rem;
	}
	.ask input::placeholder {
		color: var(--ink-faint);
	}
	.ask__go {
		height: 3rem;
	}

	.hero__chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		max-width: 560px;
	}
	.hero__chips a {
		display: inline-block;
		padding: 0.4rem 0.9rem;
		border-radius: 999px;
		background: rgb(42 22 55 / 0.06);
		color: var(--ink-soft);
		font-size: 0.88rem;
		transition: background-color 300ms, color 300ms;
	}
	.hero__chips a:hover {
		background: var(--accent-soft);
		color: var(--accent);
	}

	.tags {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	.tag {
		position: absolute;
		display: grid;
		grid-template-columns: 44px auto;
		grid-template-rows: auto auto;
		column-gap: 0.75rem;
		align-items: center;
		padding: 0.45rem 1rem 0.45rem 0.45rem;
		border: 1px solid var(--line-soft);
		border-radius: 999px;
		background: var(--glass);
		pointer-events: auto;
		transition: border-color 300ms;
	}
	.tag:hover {
		border-color: var(--accent);
	}
	.tag img {
		grid-row: span 2;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: var(--plinth);
		object-fit: contain;
		padding: 3px;
	}
	.tag__name {
		max-width: 16ch;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: 0.85rem;
		font-weight: 500;
	}
	.tag__price {
		color: var(--ink-soft);
	}
	.tag__off {
		position: absolute;
		top: -10px;
		right: -8px;
		padding: 0.1rem 0.45rem;
		border-radius: 999px;
		background: var(--accent);
		color: var(--accent-ink);
		font-size: 0.68rem;
		font-weight: 600;
	}
	/* Kept to the right of the headline: the title can run wide (and wider still in German). */
	.tag--0 {
		top: 31%;
		right: 9%;
	}
	.tag--1 {
		top: 60%;
		right: 6%;
	}
	.tag--2 {
		top: 74%;
		right: 33%;
	}
	:global([dir='rtl']) .tag {
		direction: ltr;
	}
	:global([dir='rtl']) .tag--0 {
		right: auto;
		left: 9%;
	}
	:global([dir='rtl']) .tag--1 {
		right: auto;
		left: 6%;
	}
	:global([dir='rtl']) .tag--2 {
		right: auto;
		left: 33%;
	}

	.hero__foot {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 1.5rem;
		margin-inline: auto;
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		color: var(--ink-faint);
	}
	kbd {
		display: inline-grid;
		place-items: center;
		min-width: 1.6em;
		height: 1.6em;
		margin-right: 0.2em;
		padding-inline: 0.3em;
		border: 1px solid var(--line);
		border-bottom-width: 2px;
		border-radius: 5px;
		font-family: inherit;
		color: var(--ink-soft);
	}

	@media (max-width: 1100px) {
		.tag--0 {
			right: 5%;
			top: 30%;
		}
		:global([dir='rtl']) .tag--0 {
			right: auto;
			left: 5%;
		}
		.tag--2 {
			display: none;
		}
	}
	@media (max-width: 860px) {
		.hero {
			justify-content: flex-end;
			padding-bottom: 5.5rem;
		}
		.tags {
			display: none;
		}
		/* Keyboard shortcuts mean nothing on touch screens; the corner is the language button's. */
		.hero__foot {
			display: none;
		}
		.ask__go :global(span) {
			display: none;
		}
		.ask__go {
			width: 3rem;
			padding: 0;
			justify-content: center;
		}
	}
	/* A laptop with a scaled-up display: wide, but barely 500px tall. */
	@media (max-height: 680px) and (min-width: 861px) {
		.hero {
			padding-top: 72px;
		}
		.hero__inner {
			gap: clamp(0.7rem, 2.4vh, 1.25rem);
		}
		.hero__title {
			font-size: min(var(--text-hero), 16vh);
		}
		.hero__lede {
			max-width: 48ch;
			font-size: 1rem;
		}
		/* Taller scripts need a smaller size for the search box to stay on screen. */
		:global(html:is(:lang(ar), :lang(ur), :lang(hi))) .hero__title {
			font-size: min(var(--text-hero), 11vh);
		}
		.hero__foot,
		.tag--2 {
			display: none;
		}
	}
</style>
