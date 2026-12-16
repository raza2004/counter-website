import data from './catalog.json';

/** Snapshot of the store catalog (regenerate with `npm run catalog`). */
export interface Product {
	title: string;
	/** The store's product slug: /product/:slug */
	slug: string;
	brand: string;
	price: number;
	discount: number;
	finalPrice: number;
	rating: number;
	thumbnail: string;
	category: string;
}

export interface Aisle {
	slug: string;
	name: string;
	count: number;
	minPrice: number;
	thumbnail: string;
	picks: Product[];
}

export const TOTAL: number = data.total;
export const AISLES: Aisle[] = data.categories;
export const BASKET: Product[] = data.basket;
export const SHOWCASE: Product[] = data.showcase;
/** Biggest discounts in the store. */
export const DEALS: Product[] = data.deals;

export const aisle = (slug: string) => AISLES.find((a) => a.slug === slug)!;

/** Loose departments used to filter the aisles page. */
export const DEPARTMENTS: { id: string; label: string; aisles: string[] }[] = [
	{ id: 'tech', label: 'Tech', aisles: ['laptops', 'smartphones', 'tablets', 'mobile-accessories'] },
	{
		id: 'wear',
		label: 'Wear',
		aisles: ['mens-shirts', 'mens-shoes', 'mens-watches', 'tops', 'womens-bags', 'womens-dresses', 'womens-jewellery', 'womens-shoes', 'womens-watches', 'sunglasses']
	},
	{ id: 'care', label: 'Care', aisles: ['beauty', 'fragrances', 'skin-care'] },
	{ id: 'home', label: 'Home', aisles: ['furniture', 'home-decoration', 'kitchen-accessories', 'groceries'] },
	{ id: 'move', label: 'On the move', aisles: ['motorcycle', 'vehicle', 'sports-accessories'] }
];

export const departmentOf = (slug: string) => DEPARTMENTS.find((d) => d.aisles.includes(slug))?.id ?? 'home';
