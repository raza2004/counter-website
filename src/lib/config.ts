import { locale, isRtl } from '$lib/i18n/index.svelte';

/** Where the Counter store (the MERN web app) lives. Override with VITE_STORE_URL, e.g. for a local store. */
export const STORE_URL = (import.meta.env.VITE_STORE_URL || 'https://counter-fawn-xi.vercel.app').replace(/\/$/, '');

/** Builds a link into the store, e.g. store('/shop', { category: 'laptops' }). */
export function store(path = '/', params?: Record<string, string>) {
	const qs = params ? `?${new URLSearchParams(params)}` : '';
	return `${STORE_URL}${path}${qs}`;
}

/** A product's page in the store. */
export const productUrl = (slug: string) => store(`/product/${slug}`);

/** A natural-language search, exactly as the store's hero search sends it. */
export const ask = (q: string) => store('/shop', { q, smart: '1' });

/** Real rules from the store's order service. */
export const FREE_SHIPPING_THRESHOLD = 75;
export const FLAT_SHIPPING = 6.5;

/** Example prompts, the same ones the store suggests on its home page. */
export const PROMPTS = ['gift for my mom under $60', 'best rated laptops', 'running shoes for men', 'skin care under $20', 'perfume for him under $80'];

/** Labels come from the dictionary: t().nav[key]. */
export const NAV = [
	{ href: '/', key: 'home' },
	{ href: '/aisles', key: 'aisles' },
	{ href: '/story', key: 'story' }
] as const;

/**
 * Prices stay in US dollars (the store's currency); only the formatting follows the language.
 * On right-to-left pages the amount is isolated (LRI … PDI) so "$75.00" never flips to "75.00$".
 */
export const money = (n: number) => {
	const s = new Intl.NumberFormat(isRtl() ? 'en-US' : locale(), { style: 'currency', currency: 'USD', maximumFractionDigits: n >= 1000 ? 0 : 2 }).format(n);
	return isRtl() ? `\u2066${s}\u2069` : s;
};
