<script lang="ts">
	import '../app.css';
	import { onMount, tick } from 'svelte';
	import { browser } from '$app/environment';
	import { beforeNavigate, onNavigate, afterNavigate, preloadCode } from '$app/navigation';
	import { bindThemes } from '$lib/theme';
	import { initScroll, scrollTo, gsap, ScrollTrigger, announceEnter, reducedMotion } from '$lib/motion/scroll';
	import { provideField, field } from '$lib/gl/store';
	import { provideCurtain, underCurtain } from '$lib/motion/curtain';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Cursor from '$lib/components/Cursor.svelte';
	import Preloader from '$lib/components/Preloader.svelte';
	import LangSwitch from '$lib/components/LangSwitch.svelte';
	import { i18n, t, applyLang, detectFromLocation, savedChoice, setSwitcher, type Lang } from '$lib/i18n/index.svelte';

	let { children } = $props();
	let canvas: HTMLCanvasElement;
	let curtain: HTMLDivElement;

	// Start smooth scrolling before child components mount, so the preloader can pause it.
	if (browser) initScroll();

	// ---------- the colour wipe ----------
	/** Settles once the screen is fully covered; null while the page is in view. */
	let covered: Promise<void> | null = null;

	function cover(k = 1) {
		if (covered) return covered;
		gsap.killTweensOf([curtain, '.curtain__mark']);
		field()?.scatter(1.4, 0.8);
		const tl = gsap
			.timeline()
			.set(curtain, { display: 'grid' })
			// Fast off the mark, so the click is answered at once.
			.fromTo(curtain, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: reducedMotion() ? 0.01 : 0.6 * k, ease: 'power3.out' })
			.fromTo('.curtain__mark', { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.4 * k }, '-=0.35');
		return (covered = new Promise<void>((resolve) => tl.eventCallback('onComplete', () => resolve())));
	}

	async function uncover(k = 1) {
		await covered;
		field()?.scatter(0, 1.4);
		gsap.timeline({ delay: 0.1 * k })
			.to('.curtain__mark', { yPercent: -60, autoAlpha: 0, duration: 0.35 * k, ease: 'expo.in' })
			.to(curtain, { clipPath: 'inset(0% 0% 100% 0%)', duration: reducedMotion() ? 0.01 : 0.8 * k, ease: 'expo.inOut' })
			.add(() => void (covered = null), '-=0.4')
			.add(announceEnter, '<')
			.set(curtain, { display: 'none' });
	}

	/** After the page re-renders in another language: re-measure pins and recolour sections. */
	async function settle() {
		await tick();
		ScrollTrigger.refresh();
		requestAnimationFrame(bindThemes);
	}

	onMount(() => {
		// Language: a choice made with the language button wins; otherwise the visitor's
		// location (time zone + browser language) picks it. The preloader hides the swap.
		i18n.detected = detectFromLocation();
		const want = savedChoice() ?? i18n.detected;
		if (want !== i18n.lang) {
			applyLang(want);
			settle();
		}

		provideCurtain(async (work, opts) => {
			if (covered) return;
			await cover(opts?.fast ? 0.7 : 1);
			await work();
			ScrollTrigger.update();
			uncover(opts?.fast ? 0.7 : 1);
		});

		// Fetch the other pages' code once this one has settled, so a click has nothing to wait for.
		setTimeout(() => ['/', '/aisles', '/story'].forEach((p) => preloadCode(p).catch(() => {})), 2500);

		// A script's font can arrive after the page was measured and change its height: measure again.
		let fontTimer = 0;
		document.fonts?.addEventListener('loadingdone', () => {
			clearTimeout(fontTimer);
			fontTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
		});

		// Switching language re-renders the page underneath the curtain, keeping your place.
		setSwitcher((lang: Lang) =>
			underCurtain(async () => {
				const y = scrollY;
				applyLang(lang);
				await settle();
				scrollTo(Math.min(y, ScrollTrigger.maxScroll(window)), true);
			})
		);
	});

	onMount(() => {
		let destroyed = false;
		let destroy = () => {};
		// three.js is split out of the first chunk; the preloader covers the download.
		import('$lib/gl/field')
			.then(({ ParticleField }) => {
				if (destroyed) return;
				const f = new ParticleField(canvas);
				provideField(f);
				f.warm();
				destroy = () => f.destroy();
			})
			.catch((err) => console.warn('WebGL unavailable, continuing without the particle field.', err));
		return () => {
			destroyed = true;
			destroy();
		};
	});

	// Runs once the new page has mounted (including the first load), so its pins exist.
	afterNavigate(() => requestAnimationFrame(bindThemes));

	// Starts on the click itself, before the next page's code has arrived; the curtain then waits for it.
	let trip = 0;
	beforeNavigate((nav) => {
		if (nav.willUnload || !nav.to?.route.id || nav.to.url.pathname === nav.from?.url.pathname) return;
		const mine = ++trip;
		cover();
		// Went wrong or was called off: show the page we are still on.
		nav.complete.catch(() => {
			if (mine === trip) uncover();
		});
	});

	onNavigate((nav) => {
		if (!covered) return;
		const mine = trip;
		nav.complete.then(
			() => {
				if (mine !== trip) return;
				scrollTo(0, true);
				ScrollTrigger.refresh();
				uncover();
			},
			() => {}
		);
		return covered;
	});
</script>

<svelte:head>
	<meta name="author" content="Counter" />
	<meta property="og:site_name" content="Counter" />
	<meta property="og:type" content="website" />
</svelte:head>

<a class="skip" href="#main">{t().nav.skip}</a>
<canvas class="gl" bind:this={canvas} aria-hidden="true"></canvas>
<div class="grain" aria-hidden="true"></div>

<Preloader />
<Cursor />
<Nav />

<div class="curtain" bind:this={curtain} aria-hidden="true">
	<svg class="curtain__mark" viewBox="0 0 64 64" width="64" height="64">
		<path d="M41.5 22.4A14 14 0 1 0 41.5 41.6" fill="none" stroke="var(--accent-ink)" stroke-width="7" stroke-linecap="round" />
		<rect class="curtain__dot" x="40" y="13" width="10" height="10" rx="2.5" fill="var(--accent-ink)" />
	</svg>
</div>

<main id="main">
	<!-- Pages read their words once when they mount, so a language change re-mounts the page. -->
	{#key i18n.lang}
		{@render children()}
	{/key}
</main>

<Footer />
<LangSwitch />

<style>
	.gl {
		position: fixed;
		inset: 0;
		z-index: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
	main {
		position: relative;
		z-index: 1;
	}
	.curtain {
		position: fixed;
		inset: 0;
		z-index: 120;
		display: none;
		place-items: center;
		background: var(--accent);
	}
	/* Keeps moving while a slow page loads, so the wait never looks frozen. */
	.curtain__dot {
		transform-box: fill-box;
		transform-origin: center;
		animation: curtain-dot 900ms ease-in-out infinite alternate;
	}
	@keyframes curtain-dot {
		from {
			transform: none;
		}
		to {
			transform: scale(0.45) rotate(90deg);
		}
	}
	.skip {
		position: fixed;
		top: 8px;
		left: 8px;
		z-index: 300;
		padding: 0.6rem 1rem;
		border-radius: 999px;
		background: var(--ink);
		color: var(--canvas);
		transform: translateY(-200%);
	}
	.skip:focus {
		transform: none;
	}
</style>
