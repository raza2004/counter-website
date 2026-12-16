import { AISLES, BASKET, DEALS, SHOWCASE, aisle } from './catalog';

/**
 * Every product photo the site shows (about 8 KB each). The opening screen downloads them all, so
 * nothing is fetched while the visitor scrolls and later pages open with their pictures ready.
 */
const PHOTOS = [
	...new Set([
		...[aisle('fragrances').picks[0], aisle('sunglasses').picks[0], aisle('laptops').picks[1]].map((p) => p.thumbnail),
		...SHOWCASE.map((p) => p.thumbnail),
		...AISLES.map((a) => a.thumbnail),
		...DEALS.map((p) => p.thumbnail),
		...BASKET.map((p) => p.thumbnail)
	])
];

/** Held for the whole visit, so the browser keeps the decoded pictures. */
const kept: HTMLImageElement[] = [];
let done = 0;
let started: Promise<void> | null = null;

export const photoProgress = () => done / PHOTOS.length;

export function warmPhotos() {
	return (started ??= Promise.all(
		PHOTOS.map((src) => {
			const img = new Image();
			img.decoding = 'async';
			img.src = src;
			kept.push(img);
			// A photo that fails must not hold the page back.
			return img.decode().catch(() => {}).then(() => void done++);
		})
	).then(() => {}));
}
