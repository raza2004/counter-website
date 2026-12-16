<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { NAV, store } from '$lib/config';
	import { t } from '$lib/i18n/index.svelte';
	import { gsap, ScrollTrigger, stopScroll, startScroll } from '$lib/motion/scroll';
	import { magnetic } from '$lib/motion/actions';
	import Roll from './Roll.svelte';
	import Arrow from './Arrow.svelte';

	let bar: HTMLElement;
	let menu = $state<HTMLDivElement>();
	let open = $state(false);

	const isActive = (href: string) => (href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href));

	onMount(() => {
		const st = ScrollTrigger.create({
			start: 0,
			end: 'max',
			onUpdate: (self) => {
				const hide = self.direction === 1 && self.scroll() > 160;
				gsap.to(bar, { yPercent: hide && !open ? -120 : 0, duration: 0.6, ease: 'expo.out', overwrite: true });
				bar.classList.toggle('scrolled', self.scroll() > 40);
			}
		});
		return () => st.kill();
	});

	afterNavigate(() => {
		if (open) toggle(false);
	});

	function toggle(next = !open) {
		open = next;
		if (!menu) return;
		if (open) {
			stopScroll();
			gsap.timeline()
				.set(menu, { display: 'flex' })
				.fromTo(menu, { clipPath: 'circle(0% at calc(100% - 40px) 36px)' }, { clipPath: 'circle(150% at calc(100% - 40px) 36px)', duration: 0.9, ease: 'expo.inOut' })
				.from(menu.querySelectorAll('.menu__link'), { yPercent: 110, duration: 0.9, stagger: 0.06 }, '-=0.45')
				.from(menu.querySelectorAll('.menu__foot > *'), { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.06 }, '-=0.6');
		} else {
			startScroll();
			gsap.to(menu, { clipPath: 'circle(0% at calc(100% - 40px) 36px)', duration: 0.7, ease: 'expo.inOut', onComplete: () => menu && gsap.set(menu, { display: 'none' }) });
		}
	}
</script>

<header class="nav" bind:this={bar}>
	<div class="nav__inner">
		<a href="/" class="brand" aria-label={t().nav.brandHome}>
			<svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
				<path d="M41.5 22.4A14 14 0 1 0 41.5 41.6" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" />
				<rect x="40" y="13" width="10" height="10" rx="2.5" fill="var(--accent)" />
			</svg>
			<span>Counter</span>
		</a>

		<nav class="links" aria-label="Main">
			{#each NAV as link (link.href)}
				<a href={link.href} class:active={isActive(link.href)} aria-current={isActive(link.href) ? 'page' : undefined}>
					<Roll text={t().nav[link.key]} />
				</a>
			{/each}
		</nav>

		<div class="actions">
			<a class="btn btn--accent nav__cta" href={store('/')} use:magnetic={0.25}>
				<span data-magnetic-inner>{t().nav.open}</span>
				<Arrow />
			</a>
			<button class="burger" class:open onclick={() => toggle()} aria-expanded={open} aria-controls="site-menu">
				<span class="sr-only">{open ? t().nav.menuClose : t().nav.menuOpen}</span>
				<span class="burger__bar"></span>
				<span class="burger__bar"></span>
			</button>
		</div>
	</div>
</header>

<div class="menu" id="site-menu" bind:this={menu} inert={!open}>
	<nav aria-label="Mobile">
		{#each NAV as link (link.href)}
			<div class="menu__mask">
				<a class="menu__link" href={link.href} class:active={isActive(link.href)}>{t().nav[link.key]}</a>
			</div>
		{/each}
	</nav>
	<div class="menu__foot">
		<a class="btn btn--accent" href={store('/')}>{t().nav.open} <Arrow /></a>
		<p class="mono">{t().nav.tagline}</p>
	</div>
</div>

<style>
	.nav {
		position: fixed;
		inset: 0 0 auto;
		z-index: 100;
		padding-block: 14px;
		transition: background-color 500ms var(--ease);
	}
	.nav:global(.scrolled) {
		background: linear-gradient(to bottom, color-mix(in srgb, var(--canvas) 92%, transparent), transparent);
	}
	.nav__inner {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: 1rem;
		max-width: var(--max);
		margin-inline: auto;
		padding-inline: var(--gutter);
	}
	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		justify-self: start;
		font-family: var(--font-display);
		font-weight: 600;
		font-size: 1.2rem;
		letter-spacing: -0.03em;
	}
	.links {
		display: flex;
		gap: 0.25rem;
		padding: 0.3rem;
		border: 1px solid var(--line-soft);
		border-radius: 999px;
		background: var(--glass);
	}
	.links a {
		position: relative;
		padding: 0.45rem 1rem;
		border-radius: 999px;
		font-size: 0.92rem;
		color: var(--ink-soft);
		transition: color 300ms, background-color 300ms;
	}
	.links a:hover {
		color: var(--ink);
	}
	.links a.active {
		color: var(--canvas);
		background: var(--ink);
	}
	.actions {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 0.75rem;
	}
	.nav__cta {
		height: 2.75rem;
		padding-inline: 1.25rem;
		font-size: 0.92rem;
	}
	.burger {
		display: none;
		position: relative;
		z-index: 2;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--line);
		background: var(--glass);
	}
	.burger__bar {
		position: absolute;
		left: 13px;
		right: 13px;
		height: 1.5px;
		background: var(--ink);
		transition: transform 500ms var(--ease);
	}
	.burger__bar:first-of-type {
		top: 18px;
	}
	.burger__bar:last-of-type {
		top: 24px;
	}
	.burger.open .burger__bar:first-of-type {
		transform: translateY(3px) rotate(45deg);
	}
	.burger.open .burger__bar:last-of-type {
		transform: translateY(-3px) rotate(-45deg);
	}

	.menu {
		position: fixed;
		inset: 0;
		z-index: 99;
		display: none;
		flex-direction: column;
		justify-content: space-between;
		padding: 110px var(--gutter) var(--gutter);
		background: var(--panel);
	}
	.menu__mask {
		overflow: hidden;
	}
	.menu__link {
		display: block;
		font-family: var(--font-display);
		font-size: clamp(3.5rem, 16vw, 6rem);
		font-weight: 600;
		letter-spacing: -0.05em;
		line-height: 1.05;
	}
	.menu__link.active {
		color: var(--accent);
	}
	.menu__foot {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1rem;
		color: var(--ink-soft);
	}

	@media (max-width: 860px) {
		.nav__inner {
			grid-template-columns: 1fr auto;
		}
		.links,
		.nav__cta {
			display: none;
		}
		.burger {
			display: block;
		}
	}
</style>
