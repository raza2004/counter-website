<script lang="ts">
	import { onMount } from 'svelte';
	import { TOTAL, AISLES } from '$lib/catalog';
	import { store } from '$lib/config';
	import { gsap, SplitText, pageEntered } from '$lib/motion/scroll';
	import { fieldScene } from '$lib/motion/scenes';
	import { magnetic } from '$lib/motion/actions';
	import Arrow from '$lib/components/Arrow.svelte';
	import Turntable from '$lib/components/Turntable.svelte';
	import { t, joinedScript } from '$lib/i18n/index.svelte';

	const B = t().about;
	const principles = B.principles;
	const spec = B.spec.map(([k, v]) => [k, typeof v === 'function' ? v(TOTAL, AISLES.length) : v] as const);
	const next = B.next;

	let root: HTMLElement;
	let title: HTMLElement;

	onMount(() => {
		// Right-to-left pages mirror the particle placements.
		const side = document.documentElement.dir === 'rtl' ? -1 : 1;
		const ctx = gsap.context(() => {
			const joined = joinedScript();
			const split = SplitText.create(title, { type: joined ? 'words,lines' : 'chars,lines', mask: 'lines', linesClass: 'split-line' });
			const units = joined ? split.words : split.chars;
			gsap.set(units, { yPercent: 115 });
			gsap.set('.pg__fade', { autoAlpha: 0, y: 24 });
			pageEntered().then(() => {
				if (!root?.isConnected) return;
				gsap.timeline()
					.to(units, { yPercent: 0, stagger: joined ? 0.08 : 0.018, duration: 1.3 })
					.to('.pg__fade', { autoAlpha: 1, y: 0, stagger: 0.08 }, 0.4);
			});

			// Principle titles rise line by line; bodies follow.
			gsap.utils.toArray<HTMLElement>('.pr').forEach((el) => {
				const t = SplitText.create(el.querySelector('h3')!, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
				gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%' } })
					.from(t.lines, { yPercent: 110, stagger: 0.08, duration: 1.1 })
					.from(el.querySelector('p'), { autoAlpha: 0, y: 24, duration: 1 }, 0.15)
					.from(el, { '--line': 0, duration: 1.4, ease: 'expo.inOut' }, 0);
			});

			gsap.utils.toArray<HTMLElement>('.spec__row, .next__item').forEach((row) => {
				gsap.from(row, { autoAlpha: 0, y: 30, duration: 1, scrollTrigger: { trigger: row, start: 'top 90%' } });
			});

			fieldScene(
				root.querySelector('.pg__hero')!,
				(f, mobile) => {
					f.setShape('knot', 2.4, 1.2);
					f.place({ x: mobile ? 0 : 0.52 * side, y: mobile ? 0.45 : 0.05, scale: mobile ? 0.6 : 1, opacity: 1, tilt: 0.3 });
				},
				{ start: 'top bottom', end: 'bottom 50%' }
			);
			fieldScene(root.querySelector('.principles')!, (f, mobile) => {
				f.setShape('ring', 2.2, 1);
				f.place({ x: mobile ? 0 : -0.55 * side, y: 0, scale: mobile ? 0.8 : 1.1, opacity: 0.4, tilt: 0.6 });
			});
			fieldScene(root.querySelector('.under')!, (f, mobile) => {
				f.setShape('lock', 2.2, 1);
				f.place({ x: mobile ? 0 : 0.6 * side, y: mobile ? 0.3 : 0.1, scale: mobile ? 0.5 : 0.75, opacity: 0.5, tilt: 0.2 });
			});
			fieldScene(
				root.querySelector('.story-end')!,
				(f, mobile) => {
					f.setShape('monogram', 2.4, 1.2);
					f.place({ x: mobile ? 0 : 0.5 * side, y: mobile ? 0.4 : 0, scale: mobile ? 0.55 : 0.9, opacity: 1, tilt: 0 });
				},
				{ start: 'top 60%', end: 'bottom top' }
			);
		}, root);
		return () => ctx.revert();
	});
</script>

<svelte:head>
	<title>{B.metaTitle}</title>
	<meta name="description" content={B.metaDesc} />
</svelte:head>

<div bind:this={root}>
	<section class="wrap pg__hero" data-theme="butter">
		<p class="eyebrow pg__fade">{B.eyebrow}</p>
		<h1 class="pg__title" bind:this={title}>{B.title} <em class="accent">{B.accent}</em></h1>
		<p class="pg__lede pg__fade" data-dodge>{B.lede(TOTAL, AISLES.length)}</p>
	</section>

	<section class="wrap principles" data-theme="peach">
		<div class="principles__head">
			<p class="eyebrow">{B.rulesEyebrow}</p>
			<h2>{B.rulesTitle}</h2>
		</div>
		<ol class="principles__list">
			{#each principles as p (p.title)}
				<li class="pr">
					<h3 data-dodge>{p.title}</h3>
					<p data-dodge>{p.body}</p>
				</li>
			{/each}
		</ol>
	</section>

	<Turntable eyebrow={B.ttEyebrow} title={B.ttTitle} accent={B.ttAccent} note={B.ttNote} theme="pistachio" />

	<section class="wrap under" data-theme="lilac">
		<div class="under__head">
			<p class="eyebrow">{B.underEyebrow}</p>
			<h2>{B.underTitle}</h2>
		</div>
		<dl class="spec">
			{#each spec as [k, v] (k)}
				<div class="spec__row" data-dodge>
					<dt class="mono">{k}</dt>
					<dd>{v}</dd>
				</div>
			{/each}
		</dl>

		<div class="next">
			<p class="eyebrow">{B.nextEyebrow}</p>
			<ul>
				{#each next as [k, v] (k)}
					<li class="next__item" data-dodge>
						<span class="next__k">{k}</span>
						<span class="next__v">{v}</span>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="wrap story-end" data-theme="rose">
		<h2 data-dodge>{B.endTitle}</h2>
		<a class="btn btn--accent" href={store('/')} use:magnetic={0.35}>
			<span data-magnetic-inner>{t().nav.open}</span>
			<Arrow />
		</a>
	</section>
</div>

<style>
	.pg__hero {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: flex-end;
		gap: 1.75rem;
		min-height: 100svh;
		padding-top: 140px;
		padding-bottom: clamp(3rem, 7vw, 6rem);
	}
	.pg__title {
		max-width: 8.5em;
		font-size: var(--text-hero);
		line-height: 0.88;
		letter-spacing: -0.055em;
	}
	.pg__lede {
		max-width: 44ch;
		font-size: clamp(1.05rem, 0.95rem + 0.4vw, 1.3rem);
		color: var(--ink-soft);
	}

	.principles {
		display: grid;
		grid-template-columns: 1fr 1.25fr;
		gap: clamp(2rem, 6vw, 8rem);
		padding-block: clamp(100px, 14vw, 200px);
	}
	.principles__head {
		position: sticky;
		top: 120px;
		align-self: start;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}
	.principles__head h2,
	.under__head h2 {
		font-size: var(--text-title);
		max-width: 10ch;
	}
	.pr {
		--line: 1;
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		padding-block: 2.25rem;
	}
	.pr::before {
		content: '';
		position: absolute;
		inset: 0 0 auto;
		height: 1px;
		background: var(--line);
		transform: scaleX(var(--line));
		transform-origin: left;
	}
	:global([dir='rtl']) .pr::before {
		transform-origin: right;
	}
	.pr h3 {
		width: fit-content;
		font-size: clamp(1.8rem, 1.2rem + 1.8vw, 3rem);
	}
	.pr p {
		max-width: 46ch;
		color: var(--ink-soft);
	}

	.under {
		padding-block: clamp(100px, 14vw, 200px);
	}
	.under__head {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-bottom: 3rem;
	}
	.spec {
		margin: 0;
		max-width: 980px;
		border-top: 1px solid var(--line);
	}
	.spec__row {
		display: grid;
		grid-template-columns: 220px 1fr;
		gap: 1.5rem;
		padding-block: 1.25rem;
		border-bottom: 1px solid var(--line);
	}
	.spec__row dt {
		color: var(--ink-faint);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		padding-top: 0.25rem;
	}
	.spec__row dd {
		margin: 0;
		font-size: clamp(1.05rem, 0.95rem + 0.4vw, 1.35rem);
	}
	.next {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		max-width: 980px;
		margin-top: clamp(4rem, 8vw, 7rem);
	}
	.next ul {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
	}
	.next__item {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 1.25rem;
		border: 1px dashed var(--line);
		border-radius: var(--radius);
	}
	.next__k {
		font-family: var(--font-display);
		font-size: 1.35rem;
		font-weight: 600;
		letter-spacing: -0.03em;
	}
	.next__v {
		color: var(--ink-soft);
		font-size: 0.95rem;
	}

	.story-end {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		gap: 2rem;
		min-height: 90svh;
	}
	.story-end h2 {
		max-width: 8em;
		font-size: var(--text-hero);
		line-height: 0.9;
	}

	@media (max-width: 860px) {
		.principles {
			grid-template-columns: 1fr;
		}
		.principles__head {
			position: static;
		}
		.spec__row {
			grid-template-columns: 1fr;
			gap: 0.4rem;
		}
		.next ul {
			grid-template-columns: 1fr;
		}
		.story-end {
			justify-content: flex-end;
			padding-bottom: 4rem;
		}
	}
</style>
