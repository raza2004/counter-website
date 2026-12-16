/**
 * Shrinks a block until it fits the height it has. Pinned sections are exactly one screen tall, and
 * a scaled-up laptop display can leave barely 500px, less than the content needs.
 */
export function fitHeight(el: HTMLElement, available: number) {
	el.style.zoom = '';
	// Absolutely positioned blocks stretch to their container; let go of the bottom edge to measure.
	const { bottom } = el.style;
	if (getComputedStyle(el).position === 'absolute') el.style.bottom = 'auto';
	const natural = el.offsetHeight;
	el.style.bottom = bottom;
	if (natural > available && available > 0) el.style.zoom = String(Math.max(0.45, Math.floor((available / natural) * 100) / 100));
}
