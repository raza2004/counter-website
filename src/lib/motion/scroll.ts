import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'expo.out', duration: 1.1 });

export { gsap, ScrollTrigger, SplitText };

export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const coarsePointer = () => typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;

let lenis: Lenis | null = null;
/** Smoothed scroll velocity, read by the WebGL field to spin with the page. */
export const scrollState = { velocity: 0, progress: 0 };

/** One Lenis instance drives ScrollTrigger from GSAP's ticker, so everything shares one clock. */
export function initScroll() {
	if (lenis || reducedMotion()) return;
	lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, touchMultiplier: 1.4 });
	lenis.on('scroll', (l: Lenis) => {
		scrollState.velocity = l.velocity;
		scrollState.progress = l.progress;
		ScrollTrigger.update();
	});
	gsap.ticker.add((t) => lenis?.raf(t * 1000));
	gsap.ticker.lagSmoothing(0);
}

export function scrollTo(target: number | string | HTMLElement, immediate = false) {
	if (lenis) lenis.scrollTo(target, { immediate, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
	else if (typeof target === 'number') window.scrollTo(0, target);
	else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView();
}

/** Puts the page at an exact position, for motion that is already eased by its caller. */
export const jump = (y: number) => (lenis ? lenis.scrollTo(y, { immediate: true }) : window.scrollTo(0, y));

export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

/**
 * Page intros wait for the screen to be uncovered (preloader on first visit, curtain after a
 * route change), so they play in view instead of behind a cover.
 */
let waiters: (() => void)[] = [];
let firstEntered = false;
export function pageEntered() {
	return new Promise<void>((resolve) => {
		waiters.push(resolve);
		// Safety net: never leave a page waiting forever.
		setTimeout(resolve, firstEntered ? 1600 : 12000);
	});
}
export function announceEnter() {
	firstEntered = true;
	const w = waiters;
	waiters = [];
	w.forEach((fn) => fn());
}

/**
 * Splits text into masked lines and words. Returns the SplitText instance; reverting the
 * surrounding gsap.context() restores the original markup.
 */
export function splitLines(el: Element, type: 'lines' | 'words,lines' | 'chars,lines' = 'words,lines') {
	return SplitText.create(el, { type, mask: 'lines', linesClass: 'split-line', autoSplit: false });
}
