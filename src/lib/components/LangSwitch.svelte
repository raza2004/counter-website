<script lang="ts">
	/**
	 * The floating language button. It sits in a corner of the screen; drag or fling it and it
	 * springs to the nearest corner (remembered for next time). When the page has been shown in
	 * a language picked from the visitor's location, it offers "Switch to English"; when the page
	 * is in English but the location suggests another language, it offers that one instead.
	 */
	import { onMount, tick } from 'svelte';
	import { fly } from 'svelte/transition';
	import { expoOut } from 'svelte/easing';
	import { gsap, reducedMotion, pageEntered } from '$lib/motion/scroll';
	import { LANGS, i18n, t, switchLang, type Lang } from '$lib/i18n/index.svelte';
	import en from '$lib/i18n/en';

	type Corner = 'tl' | 'tr' | 'bl' | 'br';
	const CORNER_KEY = 'counter-lang-corner';
	const CODES = Object.keys(LANGS) as Lang[];

	let root: HTMLDivElement;
	let menu = $state<HTMLDivElement>();
	let open = $state(false);
	let corner = $state<Corner>('br');
	/** A corner the visitor dragged it to; otherwise it follows the text direction. */
	let userCorner: Corner | null = null;
	// Headings, chips and progress rails start where the text starts, so sit at the other end.
	const homeCorner = (): Corner => (LANGS[i18n.lang].dir === 'rtl' ? 'bl' : 'br');
	$effect(() => {
		const home = homeCorner();
		if (root && !userCorner && corner !== home) snap(home);
	});
	let shown = $state(false);

	const offer = $derived.by(() => {
		if (i18n.lang !== 'en') return { lang: 'en' as Lang, text: en.lang.offer };
		if (i18n.detected !== 'en') return { lang: i18n.detected, text: LANGS[i18n.detected].dict.lang.offer };
		return null;
	});

	// ---------- corners ----------
	function spot(c: Corner) {
		const m = innerWidth < 600 ? 12 : 20;
		const w = root.offsetWidth;
		const h = root.offsetHeight;
		return {
			x: c[1] === 'l' ? m : innerWidth - w - m,
			// Top corners stay clear of the navigation bar.
			y: c[0] === 't' ? (innerWidth < 860 ? 76 : 86) : innerHeight - h - m
		};
	}

	// ---------- staying out of the way ----------
	// Content marked data-dodge (bottom bars, pinned demos, the receipt) must never sit under
	// the button. A small overlap lifts the button just above it; a big one tucks it into a tab
	// at the screen edge until it is tapped.
	let tucked = $state(false);
	let holdUntil = 0;
	let lastKey = '';
	let clearSince = 0;

	function target() {
		const p = spot(corner);
		const w = root.offsetWidth;
		const h = root.offsetHeight;
		const bottom = corner[0] === 'b';
		const rects: DOMRect[] = [];
		for (const el of document.querySelectorAll<HTMLElement>('[data-dodge]')) {
			const r = el.getBoundingClientRect();
			if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight) continue;
			if (r.right < p.x - 8 || r.left > p.x + w + 8) continue;
			if (el.checkVisibility && !el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
			rects.push(r);
		}
		// Lift until the spot is clear: clearing one thing can land the button on the next.
		let shift = 0;
		for (let pass = 0; pass < 6; pass++) {
			const top = bottom ? p.y - shift : p.y + shift;
			let next = shift;
			for (const r of rects) {
				if (r.bottom < top - 8 || r.top > top + h + 8) continue;
				next = Math.max(next, bottom ? p.y + h - r.top + 12 : r.bottom - p.y + 12);
			}
			if (next === shift) break;
			shift = next;
		}
		const big = shift > 140;
		const now = performance.now();
		// Come back only once the spot has stayed clear, so scrolling past text doesn't make it flicker.
		if (big) clearSince = 0;
		else if (!clearSince) clearSince = now;
		const tuck = now > holdUntil && (big || (tucked && now - clearSince < 500));
		// The tab is never wider than the page gutter, so it can't reach any content.
		const tab = innerWidth < 600 ? 14 : 24;
		if (tuck) return { x: corner[1] === 'l' ? tab - w : innerWidth - tab, y: p.y, tuck };
		const lift = big ? 0 : shift;
		return { x: p.x, y: bottom ? p.y - lift : p.y + lift, tuck };
	}

	function place(duration = 0.6, ease = 'expo.out') {
		if (!root || root.classList.contains('is-dragging')) return;
		const tg = target();
		if (open && tg.tuck) return; // never hide an open menu
		tucked = tg.tuck;
		const key = `${Math.round(tg.x)},${Math.round(tg.y)}`;
		if (key === lastKey) return;
		lastKey = key;
		if (duration === 0 || reducedMotion()) gsap.set(root, { x: tg.x, y: tg.y });
		else gsap.to(root, { x: tg.x, y: tg.y, duration, ease, overwrite: 'auto' });
	}

	function snap(c: Corner, duration = 0.9) {
		corner = c;
		lastKey = '';
		place(duration, 'elastic.out(1, 0.78)');
	}

	function nearest(x: number, y: number): Corner {
		return `${y < innerHeight / 2 ? 't' : 'b'}${x < innerWidth / 2 ? 'l' : 'r'}` as Corner;
	}

	// ---------- dragging (an action, so the wrapper stays a plain element) ----------
	let dragged = false;
	function draggable(node: HTMLElement) {
		let active = false;
		let moved = 0;
		let sx = 0;
		let sy = 0;
		let ox = 0;
		let oy = 0;
		let vx = 0;
		let vy = 0;
		let lx = 0;
		let ly = 0;
		let lt = 0;

		const down = (e: PointerEvent) => {
			if (e.button !== 0 || open) return;
			active = true;
			moved = 0;
			sx = lx = e.clientX;
			sy = ly = e.clientY;
			lt = performance.now();
			ox = gsap.getProperty(node, 'x') as number;
			oy = gsap.getProperty(node, 'y') as number;
			vx = vy = 0;
			addEventListener('pointermove', move);
			addEventListener('pointerup', up);
			addEventListener('pointercancel', up);
		};
		const move = (e: PointerEvent) => {
			if (!active) return;
			moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy));
			if (moved < 6) return;
			node.classList.add('is-dragging');
			const now = performance.now();
			const dt = Math.max(1, now - lt);
			vx = (e.clientX - lx) / dt;
			vy = (e.clientY - ly) / dt;
			lx = e.clientX;
			ly = e.clientY;
			lt = now;
			gsap.set(node, { x: ox + e.clientX - sx, y: oy + e.clientY - sy, rotate: gsap.utils.clamp(-12, 12, vx * 8) });
		};
		const up = () => {
			if (!active) return;
			active = false;
			removeEventListener('pointermove', move);
			removeEventListener('pointerup', up);
			removeEventListener('pointercancel', up);
			node.classList.remove('is-dragging');
			if (moved < 6) return;
			// It was a drag: swallow the click that follows, then fling toward a corner.
			dragged = true;
			setTimeout(() => (dragged = false), 0);
			const r = node.getBoundingClientRect();
			const c = nearest(r.left + r.width / 2 + vx * 180, r.top + r.height / 2 + vy * 180);
			gsap.to(node, { rotate: 0, duration: 0.6, ease: 'power3.out' });
			userCorner = c;
			snap(c);
			try {
				localStorage.setItem(CORNER_KEY, c);
			} catch {
				/* private mode */
			}
		};

		node.addEventListener('pointerdown', down);
		return {
			destroy() {
				node.removeEventListener('pointerdown', down);
				removeEventListener('pointermove', move);
				removeEventListener('pointerup', up);
				removeEventListener('pointercancel', up);
			}
		};
	}

	// ---------- menu ----------
	async function toggle(next = !open) {
		if (dragged) return;
		if (tucked) {
			// First tap on the tab pulls the button out for a while.
			holdUntil = performance.now() + 6000;
			place(0.7, 'back.out(1.6)');
			return;
		}
		open = next;
		if (open) {
			await tick();
			menu?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
		}
	}

	function pick(lang: Lang) {
		open = false;
		switchLang(lang);
	}

	function onMenuKey(e: KeyboardEvent) {
		if (!menu) return;
		const items = [...menu.querySelectorAll<HTMLButtonElement>('button')];
		const i = items.indexOf(document.activeElement as HTMLButtonElement);
		if (e.key === 'ArrowDown') items[(i + 1) % items.length].focus();
		else if (e.key === 'ArrowUp') items[(i - 1 + items.length) % items.length].focus();
		else if (e.key === 'Home') items[0].focus();
		else if (e.key === 'End') items[items.length - 1].focus();
		else return;
		e.preventDefault();
	}

	onMount(() => {
		let saved: string | null = null;
		try {
			saved = localStorage.getItem(CORNER_KEY);
		} catch {
			/* private mode */
		}
		userCorner = (['tl', 'tr', 'bl', 'br'] as const).find((c) => c === saved) ?? null;
		snap(userCorner ?? homeCorner(), 0);

		// Keep it in its corner when the window or the button itself changes size (new label).
		const keep = () => {
			lastKey = '';
			place(0.5);
		};
		const ro = new ResizeObserver(keep);
		ro.observe(root);
		addEventListener('resize', keep);
		// Re-check what is underneath a few times a second (pinned sections move without scrolling the page).
		let frame = 0;
		const watch = () => {
			if (++frame % 12 === 0) place();
		};
		gsap.ticker.add(watch);

		const outside = (e: PointerEvent) => {
			if (open && !root.contains(e.target as Node)) open = false;
		};
		const esc = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && open) {
				open = false;
				root.querySelector<HTMLButtonElement>('.ls__globe')?.focus();
			}
		};
		addEventListener('pointerdown', outside);
		addEventListener('keydown', esc);

		// Arrive after the preloader, with a little bounce.
		pageEntered().then(() => {
			shown = true;
			if (!reducedMotion()) gsap.fromTo(root.firstElementChild, { scale: 0.3, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, ease: 'elastic.out(1, 0.6)', delay: 0.6 });
		});

		return () => {
			gsap.ticker.remove(watch);
			ro.disconnect();
			removeEventListener('resize', keep);
			removeEventListener('pointerdown', outside);
			removeEventListener('keydown', esc);
		};
	});
</script>

<div class="ls" class:shown class:tucked class:top={corner[0] === 't'} class:right={corner[1] === 'r'} class:open bind:this={root} use:draggable>
	<div class="ls__inner" data-cursor={t().cursor.drag}>
		<button
			class="ls__globe"
			aria-label={t().lang.choose}
			aria-haspopup="menu"
			aria-expanded={open}
			aria-controls="lang-menu"
			onclick={() => toggle()}
		>
			<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
				<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6" />
				<ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="currentColor" stroke-width="1.6" />
				<path d="M3.5 9h17M3.5 15h17" fill="none" stroke="currentColor" stroke-width="1.6" />
			</svg>
			<span class="ls__now mono">{i18n.lang.toUpperCase()}</span>
		</button>
		{#if offer && !tucked}
			<button class="ls__offer" lang={offer.lang} dir={LANGS[offer.lang].dir} onclick={() => !dragged && pick(offer.lang)}>
				{offer.text}
			</button>
		{/if}
	</div>

	{#if open}
		<div
			class="ls__menu"
			id="lang-menu"
			role="menu"
			tabindex="-1"
			aria-label={t().lang.choose}
			bind:this={menu}
			onkeydown={onMenuKey}
			transition:fly={{ y: corner[0] === 't' ? -12 : 12, duration: 350, easing: expoOut }}
		>
			<p class="mono ls__head">{t().lang.menu}</p>
			{#each CODES as c (c)}
				<button role="menuitemradio" aria-checked={c === i18n.lang} lang={c} dir={LANGS[c].dir} onclick={() => pick(c)}>
					<span class="ls__name">{LANGS[c].name}</span>
					{#if c === i18n.detected && c !== 'en'}<span class="ls__hint">{LANGS[c].dict.lang.detected}</span>{/if}
					<span class="mono ls__code">{c}</span>
				</button>
			{/each}
		</div>
	{/if}
</div>

<style>
	.ls {
		position: fixed;
		left: 0;
		top: 0;
		right: auto;
		z-index: 110;
		visibility: hidden;
		touch-action: none;
		user-select: none;
	}
	.ls.shown {
		visibility: visible;
	}
	/* Out of the way while the full-screen mobile menu is open (it is inert when closed). */
	:global(html:has(#site-menu:not([inert]))) .ls {
		visibility: hidden;
	}
	.ls__inner {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.3rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: color-mix(in srgb, var(--canvas) 45%, #ffffff);
		box-shadow: 0 18px 40px -22px rgb(42 22 55 / 0.55);
		cursor: grab;
		/* Globe on the outer edge of whichever corner it lives in. */
		direction: ltr;
		animation: ls-bob 4.5s ease-in-out infinite;
	}
	/* A wider, invisible touch area around the tab. */
	.ls.tucked .ls__globe::before {
		content: '';
		position: absolute;
		inset: -6px -14px;
	}
	.ls.right .ls__inner {
		flex-direction: row-reverse;
	}
	:global(.ls.is-dragging) .ls__inner {
		cursor: grabbing;
		animation-play-state: paused;
		box-shadow: 0 30px 60px -24px rgb(42 22 55 / 0.6);
	}
	.ls__globe {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		height: 2.5rem;
		padding-inline: 0.65rem 0.8rem;
		border-radius: 999px;
		background: var(--ink);
		color: var(--canvas);
		transition: background-color 300ms;
	}
	.ls__globe:hover,
	.ls.open .ls__globe {
		background: var(--accent);
		color: var(--accent-ink);
	}
	.ls__globe svg {
		transition: transform 700ms var(--ease);
	}
	.ls__globe:hover svg {
		transform: rotate(180deg);
	}
	.ls__now {
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.06em;
	}
	.ls__offer {
		height: 2.5rem;
		padding-inline: 0.95rem;
		border-radius: 999px;
		font-size: 0.88rem;
		font-weight: 500;
		color: var(--ink);
		white-space: nowrap;
		transition: background-color 300ms, color 300ms;
	}
	.ls__offer:hover {
		background: var(--accent-soft);
		color: var(--accent);
	}

	.ls__menu {
		position: absolute;
		left: 0;
		bottom: calc(100% + 0.6rem);
		width: 17rem;
		max-height: min(70svh, 30rem);
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 0.4rem;
		border: 1px solid var(--line);
		border-radius: 20px;
		background: color-mix(in srgb, var(--canvas) 35%, #fff);
		box-shadow: 0 30px 60px -28px rgb(42 22 55 / 0.55);
		touch-action: pan-y;
	}
	.ls.top .ls__menu {
		bottom: auto;
		top: calc(100% + 0.6rem);
	}
	.ls.right .ls__menu {
		left: auto;
		right: 0;
	}
	.ls__head {
		padding: 0.5rem 0.75rem 0.4rem;
		color: var(--ink-faint);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-size: 0.7rem;
	}
	.ls__menu button {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		width: 100%;
		padding: 0.6rem 0.75rem;
		border-radius: 12px;
		text-align: start;
		color: var(--ink-soft);
		transition: background-color 200ms, color 200ms;
	}
	.ls__menu button:hover,
	.ls__menu button:focus-visible {
		background: var(--sunken);
		color: var(--ink);
		outline: none;
	}
	.ls__menu button[aria-checked='true'] {
		background: var(--ink);
		color: var(--canvas);
	}
	.ls__name {
		font-weight: 500;
	}
	.ls__hint {
		padding: 0.1rem 0.45rem;
		border-radius: 999px;
		background: var(--accent-soft);
		color: var(--accent);
		font-size: 0.68rem;
		white-space: nowrap;
	}
	.ls__code {
		margin-inline-start: auto;
		font-size: 0.7rem;
		text-transform: uppercase;
		opacity: 0.6;
	}

	@keyframes ls-bob {
		0%,
		100% {
			translate: 0 0;
		}
		50% {
			translate: 0 -4px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ls__inner {
			animation: none;
		}
	}
</style>
