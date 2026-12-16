import { gsap, jump, reducedMotion } from './scroll';

/**
 * When the visitor pauses part-way through a section, the page slowly plays the rest of that
 * section and stops at its end; it never carries on into the next one. Any scroll, touch, click or
 * key hands control straight back.
 */
interface Section {
	/** Scroll position from which this section counts as the one being viewed. */
	from: () => number;
	/** Scroll positions where the section looks complete, in order. The last one is its end. */
	stops: () => number[];
	/** Pixels per second. */
	speed: number;
	/** Time to read at each stop before moving to the next, in ms. */
	hold: number;
	/** After scrolling up, ease back to the previous complete view instead of staying mid-change. */
	settle: boolean;
}

const IDLE = 1100;
const sections = new Set<Section>();
let tween: gsap.core.Tween | null = null;
let lastY = 0;
let direction = 1;
let waitUntil = 0;
let pressed = false;
let mouse = { x: 0, y: 0 };
let running = false;

const busy = () => pressed || document.hidden || !!document.querySelector('.ls.open, #site-menu:not([inert]), .pre') || document.activeElement instanceof HTMLInputElement;

function release() {
	tween?.kill();
	tween = null;
	waitUntil = performance.now() + IDLE;
}

function glideTo(y: number, s: Section) {
	const state = { y: scrollY };
	const distance = Math.abs(y - state.y);
	tween = gsap.to(state, {
		y,
		duration: Math.max(0.6, distance / s.speed),
		ease: 'sine.inOut',
		onUpdate: () => jump(state.y),
		onComplete: () => {
			tween = null;
			waitUntil = performance.now() + s.hold;
		}
	});
}

function watch() {
	const now = performance.now();
	if (tween) {
		lastY = scrollY;
		if (busy()) release();
		return;
	}
	const y = scrollY;
	if (Math.abs(y - lastY) > 0.5) {
		direction = Math.sign(y - lastY);
		lastY = y;
		waitUntil = Math.max(waitUntil, now + IDLE);
		return;
	}
	if (now < waitUntil) return;
	for (const s of sections) {
		const stops = s.stops();
		if (y < s.from() || y >= stops[stops.length - 1] - 4) continue;
		if (busy()) return;
		if (direction > 0) {
			const next = stops.find((p) => p > y + 4);
			if (next !== undefined) glideTo(next, s);
		} else if (s.settle && !stops.some((p) => Math.abs(p - y) <= 4)) {
			const previous = stops.findLast((p) => p < y);
			if (previous !== undefined) glideTo(previous, s);
		}
		return;
	}
}

function start() {
	if (running) return;
	running = true;
	lastY = scrollY;
	const input = { passive: true, capture: true } as const;
	for (const type of ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown']) addEventListener(type, release, input);
	addEventListener('pointerdown', () => (pressed = true), input);
	for (const type of ['pointerup', 'pointercancel', 'touchend']) addEventListener(type, () => (pressed = false), input);
	// Never slide a link away from a mouse that is on its way to click it. (Browsers also report a
	// "move" when the page scrolls under a still mouse; the coordinates tell the two apart.)
	addEventListener(
		'pointermove',
		(e) => {
			const moved = e.clientX !== mouse.x || e.clientY !== mouse.y;
			mouse = { x: e.clientX, y: e.clientY };
			if (moved && e.pointerType === 'mouse' && (e.target as Element).closest?.('a, button, input')) release();
		},
		input
	);
	gsap.ticker.add(watch);
}

export function autoplay(from: () => number, stops: () => number[], opts: Partial<Pick<Section, 'speed' | 'hold' | 'settle'>> = {}) {
	if (reducedMotion()) return () => {};
	const s: Section = { from, stops, speed: 240, hold: 0, settle: false, ...opts };
	sections.add(s);
	start();
	return () => {
		sections.delete(s);
		tween?.kill();
		tween = null;
	};
}

/** Document position of an element's top edge, counting the space held by a pin. */
export const topOf = (el: Element) => (el.closest('.pin-spacer') ?? el).getBoundingClientRect().top + scrollY;
