<script lang="ts">
	import { onMount } from 'svelte';
	import { Flip } from 'gsap/Flip';
	import { AISLES, TOTAL, DEPARTMENTS, departmentOf } from '$lib/catalog';
	import { store, money } from '$lib/config';
	import { gsap, SplitText, ScrollTrigger, pageEntered, coarsePointer, reducedMotion } from '$lib/motion/scroll';
	import { fieldScene } from '$lib/motion/scenes';
	import Arrow from '$lib/components/Arrow.svelte';
	import { t, aisleName, joinedScript, type Dict } from '$lib/i18n/index.svelte';

	gsap.registerPlugin(Flip);

	const A = t().aisles;
	const dept = (id: string) => t().depts[id as keyof Dict['depts']] ?? id;

	let root: HTMLElement;
	let title: HTMLElement;
	let list: HTMLUListElement;
	let preview: HTMLDivElement;
	let filter = $state('all');
	let hovered = $state(-1);

	const deptLabel = (slug: string) => {
		const id = departmentOf(slug);
		return id ? dept(id) : '';
	};
	const filters = [{ id: 'all', label: A.everything, count: AISLES.length }, ...DEPARTMENTS.map((d) => ({ id: d.id, label: dept(d.id), count: d.aisles.length }))];

	function choose(id: string) {
		if (id === filter) return;
		filter = id;
		const rows = [...list.querySelectorAll<HTMLElement>('.row')];
		const state = Flip.getState(rows);
		for (const r of rows) r.classList.toggle('is-out', id !== 'all' && r.dataset.dept !== id);
		Flip.from(state, {
			duration: reducedMotion() ? 0 : 0.8,
			ease: 'expo.inOut',
			stagger: 0.015,
			absolute: true,
			onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.03, delay: 0.2 }),
			onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.3 }),
			onComplete: () => ScrollTrigger.refresh()
		});
	}

	onMount(() => {
		const ctx = gsap.context(() => {
			const joined = joinedScript();
			const split = SplitText.create(title, { type: joined ? 'words,lines' : 'chars,lines', mask: 'lines', linesClass: 'split-line' });
			const units = joined ? split.words : split.chars;
			gsap.set(units, { yPercent: 115 });
			gsap.set('.pg__fade', { autoAlpha: 0, y: 24 });
			pageEntered().then(() => {
				if (!root?.isConnected) return;
				gsap.timeline()
					.to(units, { yPercent: 0, stagger: joined ? 0.08 : 0.02, duration: 1.3 })
					.to('.pg__fade', { autoAlpha: 1, y: 0, stagger: 0.08 }, 0.35);
			});

			ScrollTrigger.batch('.row', {
				start: 'top 92%',
				onEnter: (els) => gsap.fromTo(els, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.06, duration: 1, overwrite: true }),
				once: true
			});

			fieldScene(
				root.querySelector('.pg__hero')!,
				(f, mobile) => {
					f.setShape('shelves', 2.4, 1.1);
					const side = document.documentElement.dir === 'rtl' ? -1 : 1;
					f.place({ x: mobile ? 0 : 0.5 * side, y: mobile ? 0.5 : 0.35, scale: mobile ? 0.55 : 0.85, opacity: 0.55, tilt: 0.25 });
				},
				{ start: 'top bottom', end: 'bottom 65%' }
			);
			// The shelves would sit right behind the list, so they leave when it takes over.
			fieldScene(list, (f) => f.place({ opacity: 0, duration: 0.6 }), { start: 'top 65%', end: 'bottom top' });
		}, root);

		// The preview follows the cursor and tilts with how fast it moves.
		let off = () => {};
		if (!coarsePointer()) {
			const px = gsap.quickTo(preview, 'x', { duration: 0.7, ease: 'power3.out' });
			const py = gsap.quickTo(preview, 'y', { duration: 0.7, ease: 'power3.out' });
			const rot = gsap.quickTo(preview, 'rotation', { duration: 0.9, ease: 'power3.out' });
			let lastX = 0;
			const move = (e: PointerEvent) => {
				px(e.clientX);
				py(e.clientY);
				rot(gsap.utils.clamp(-14, 14, (e.clientX - lastX) * 0.6));
				lastX = e.clientX;
			};
			addEventListener('pointermove', move, { passive: true });
			off = () => removeEventListener('pointermove', move);
		}
		return () => {
			off();
			ctx.revert();
		};
	});

	$effect(() => {
		if (!preview) return;
		gsap.to(preview, { scale: hovered >= 0 ? 1 : 0, autoAlpha: hovered >= 0 ? 1 : 0, duration: 0.5, ease: hovered >= 0 ? 'back.out(1.6)' : 'power3.out' });
	});
</script>

<svelte:head>
	<title>{A.metaTitle}</title>
	<meta name="description" content={A.metaDesc(AISLES.length, TOTAL)} />
</svelte:head>

<div class="pg" bind:this={root} data-theme="lilac">
	<section class="wrap pg__hero">
		<p class="eyebrow pg__fade">{A.eyebrow}</p>
		<h1 class="pg__title" bind:this={title}>{A.title} <em class="accent">{A.accent}</em></h1>
		<p class="pg__lede pg__fade" data-dodge>{A.lede(TOTAL, AISLES.length)}</p>

		<div class="filters pg__fade" data-dodge role="group" aria-label={A.filterLabel}>
			{#each filters as f (f.id)}
				<button class:on={filter === f.id} aria-pressed={filter === f.id} onclick={() => choose(f.id)}>
					{f.label}<span class="mono">{f.count}</span>
				</button>
			{/each}
		</div>
	</section>

	<section class="wrap">
		<ul class="rows" data-dodge bind:this={list} onpointerleave={() => (hovered = -1)}>
			{#each AISLES as a, i (a.slug)}
				<li class="row" data-dept={departmentOf(a.slug)} data-flip-id={a.slug}>
					<a href={store('/shop', { category: a.slug })} onpointerenter={() => (hovered = i)} onfocus={() => (hovered = i)} onblur={() => (hovered = -1)} data-cursor={t().cursor.shop}>
						<img class="row__thumb" src={a.thumbnail} alt="" decoding="async" width="56" height="56" />
						<span class="row__name">{aisleName(a.slug)}</span>
						<span class="row__dept mono">{deptLabel(a.slug)}</span>
						<span class="row__count mono">{t().tt.items(a.count)}</span>
						<span class="row__price mono">{t().tt.from(money(a.minPrice))}</span>
						<span class="row__go"><Arrow /></span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
</div>

<div class="preview" bind:this={preview} aria-hidden="true">
	{#each AISLES as a, i (a.slug)}
		<div class="preview__card" class:on={hovered === i}>
			<img src={a.thumbnail} alt="" decoding="async" />
			<div class="preview__picks">
				{#each a.picks.slice(0, 2) as p (p.title)}
					<span><b>{p.title}</b><i class="mono">{money(p.finalPrice)}</i></span>
				{/each}
			</div>
		</div>
	{/each}
</div>

<style>
	.pg {
		position: relative;
		padding-bottom: clamp(80px, 12vw, 160px);
	}
	.pg__hero {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.75rem;
		min-height: 88svh;
		justify-content: flex-end;
		padding-top: 140px;
		padding-bottom: clamp(3rem, 6vw, 5rem);
	}
	.pg__title {
		max-width: 7em;
		font-size: var(--text-hero);
		line-height: 0.88;
		letter-spacing: -0.055em;
	}
	.pg__lede {
		max-width: 40ch;
		font-size: clamp(1.05rem, 0.95rem + 0.4vw, 1.3rem);
		color: var(--ink-soft);
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.filters button {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.55rem 1rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		font-size: 0.92rem;
		color: var(--ink-soft);
		transition: background-color 300ms, color 300ms, border-color 300ms;
	}
	.filters button:hover {
		color: var(--ink);
		border-color: var(--ink-faint);
	}
	.filters button.on {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--canvas);
	}
	.filters .mono {
		opacity: 0.6;
	}

	.rows {
		border-top: 1px solid var(--line);
	}
	.row {
		border-bottom: 1px solid var(--line);
	}
	.row:global(.is-out) {
		display: none;
	}
	.row a {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 120px 100px 130px 44px;
		align-items: center;
		gap: 1.5rem;
		padding-block: clamp(1rem, 2vw, 1.6rem);
		isolation: isolate;
	}
	.row a::before {
		content: '';
		position: absolute;
		inset: 0 calc(var(--gutter) * -0.5);
		z-index: -1;
		border-radius: 14px;
		background: var(--panel);
		transform: scaleY(0);
		transition: transform 500ms var(--ease);
	}
	.row a:hover::before,
	.row a:focus-visible::before {
		transform: none;
	}
	.row__thumb {
		display: none;
	}
	.row__name {
		font-family: var(--font-display);
		font-size: clamp(1.9rem, 1rem + 3.4vw, 4.4rem);
		font-weight: 600;
		letter-spacing: -0.045em;
		line-height: 1;
		transition: transform 600ms var(--ease), color 400ms;
	}
	.row a:hover .row__name {
		transform: translateX(1.25rem);
		color: var(--accent);
	}
	.row__dept,
	.row__count {
		color: var(--ink-faint);
	}
	.row__price {
		color: var(--ink-soft);
	}
	.row__go {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--line);
		transition: background-color 400ms, color 400ms, transform 500ms var(--ease), border-color 400ms;
	}
	.row a:hover .row__go {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--accent-ink);
		transform: rotate(45deg);
	}

	.preview {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 50;
		width: 280px;
		height: 340px;
		margin: -170px 0 0 -140px;
		pointer-events: none;
		visibility: hidden;
		transform: scale(0);
	}
	.preview__card {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		padding: 1rem;
		border-radius: 22px;
		/* Opaque: it floats over the list's own words. */
		background: radial-gradient(circle at 35% 25%, var(--plinth-hi), var(--plinth) 75%) var(--canvas);
		color: var(--ink);
		opacity: 0;
		clip-path: inset(100% 0 0 0 round 22px);
		transition:
			opacity 300ms,
			clip-path 600ms var(--ease);
		box-shadow: 0 40px 80px -30px rgb(42 22 55 / 0.45);
	}
	.preview__card.on {
		opacity: 1;
		clip-path: inset(0 0 0 0 round 22px);
	}
	.preview__card img {
		flex: 1;
		min-height: 0;
		object-fit: contain;
		filter: drop-shadow(0 20px 18px rgb(42 22 55 / 0.25));
	}
	.preview__picks {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding-top: 0.75rem;
		border-top: 1px solid rgb(42 22 55 / 0.15);
		font-size: 0.78rem;
	}
	.preview__picks span {
		display: flex;
		justify-content: space-between;
		gap: 0.75rem;
	}
	.preview__picks b {
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		font-weight: 500;
	}
	.preview__picks i {
		font-style: normal;
	}

	@media (max-width: 860px) {
		.row a {
			grid-template-columns: 56px 1fr 40px;
			gap: 1rem;
		}
		.row__thumb {
			display: block;
			grid-row: 1 / span 2;
			width: 56px;
			height: 56px;
			border-radius: 14px;
			background: var(--plinth);
			object-fit: contain;
			padding: 3px;
		}
		.row__dept,
		.row__count {
			display: none;
		}
		.row__price {
			grid-column: 2;
			grid-row: 2;
			margin-top: -0.6rem;
		}
		.row__go {
			grid-column: 3;
			grid-row: 1 / span 2;
			width: 40px;
			height: 40px;
		}
		.preview {
			display: none;
		}
	}
</style>
