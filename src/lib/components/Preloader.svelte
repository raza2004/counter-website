<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, reducedMotion, stopScroll, startScroll, announceEnter } from '$lib/motion/scroll';
	import { photoProgress, warmPhotos } from '$lib/warm';
	import { TOTAL } from '$lib/catalog';
	import { t } from '$lib/i18n/index.svelte';

	let root = $state<HTMLDivElement>();
	let count = $state(0);
	let done = $state(false);

	onMount(() => {
		stopScroll();
		const finish = () => {
			startScroll();
			done = true;
			announceEnter();
		};
		if (reducedMotion()) {
			count = 100;
			gsap.to(root!, { autoAlpha: 0, duration: 0.3, onComplete: finish });
			return;
		}

		const progress = { v: 0 };
		// Counts up as fast as the photos really arrive, and never holds a slow connection for long.
		const show = () => void (count = Math.round(Math.min(progress.v, 30 + photoProgress() * 70)));
		const photos = Promise.race([warmPhotos(), new Promise<void>((r) => setTimeout(r, 7000))]);
		gsap.ticker.add(show);
		let out: gsap.core.Timeline | undefined;
		const tl = gsap.timeline();
		tl.fromTo('.pre__c', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 0)
			.from('.pre__sq', { scale: 0, rotate: -90, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(2)' }, 0.9)
			.to(progress, { v: 100, duration: 1.5, ease: 'power2.inOut' }, 0);

		let gone = false;
		Promise.all([tl.then(), photos]).then(() => document.fonts?.ready).then(() => {
			if (gone) return;
			gsap.ticker.remove(show);
			count = 100;
			out = gsap.timeline()
				.to('.pre__line', { yPercent: -110, duration: 0.7, ease: 'expo.in', stagger: 0.05 }, '+=0.1')
				.to('.pre__mark', { scale: 0.6, autoAlpha: 0, duration: 0.6, ease: 'expo.in' }, '<')
				.to(root!, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.05, ease: 'expo.inOut' }, '-=0.2')
				.add(finish, '-=0.55');
		});
		return () => {
			gone = true;
			gsap.ticker.remove(show);
			tl.kill();
			out?.kill();
		};
	});
</script>

{#if !done}
	<div class="pre" bind:this={root} aria-hidden="true">
		<svg class="pre__mark" viewBox="0 0 64 64" width="88" height="88">
			<path class="pre__c" d="M41.5 22.4A14 14 0 1 0 41.5 41.6" pathLength="1" />
			<rect class="pre__sq" x="40" y="13" width="10" height="10" rx="2.5" />
		</svg>
		<div class="pre__foot">
			<p class="mono"><span class="pre__line">{t().preloader.stocking(TOTAL)}</span></p>
			<p class="pre__count"><span class="pre__line">{String(count).padStart(3, '0')}</span></p>
		</div>
	</div>
{/if}

<style>
	.pre {
		position: fixed;
		inset: 0;
		z-index: 150;
		display: grid;
		place-items: center;
		background: var(--canvas);
		clip-path: inset(0% 0% 0% 0%);
	}
	.pre__c {
		fill: none;
		stroke: var(--ink);
		stroke-width: 6.5;
		stroke-linecap: round;
		stroke-dasharray: 1;
	}
	.pre__sq {
		fill: var(--accent);
	}
	.pre__foot {
		position: absolute;
		inset: auto var(--gutter) var(--gutter);
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		color: var(--ink-soft);
	}
	.pre__foot p {
		overflow: hidden;
	}
	.pre__line {
		display: inline-block;
	}
	.pre__count {
		font-family: var(--font-display);
		font-size: clamp(4rem, 12vw, 11rem);
		font-weight: 300;
		line-height: 0.85;
		letter-spacing: -0.05em;
		color: var(--ink);
		font-variant-numeric: tabular-nums;
	}
</style>
