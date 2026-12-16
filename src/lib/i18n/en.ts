/**
 * English: the source dictionary. Every other language must provide exactly these keys
 * (enforced by the `Dict` type), so a missing translation is a type error, not a blank.
 * Product titles and brands stay as the store names them; everything else is translated.
 */
const en = {
	meta: {
		homeTitle: 'Counter · Everything you want, in orbit',
		homeDesc: (n: number, a: number) =>
			`Counter is a general store you can talk to. ${n} products in ${a} aisles, natural-language search, a shopping assistant and private recommendations.`
	},
	nav: {
		home: 'Home',
		aisles: 'Aisles',
		story: 'Story',
		open: 'Open the store',
		menuOpen: 'Open menu',
		menuClose: 'Close menu',
		tagline: 'A general store you can talk to.',
		brandHome: 'Counter, home',
		skip: 'Skip to content'
	},
	cursor: { find: 'Find', try: 'Try it', shop: 'Shop', drag: 'Drag', view: 'View', open: 'Open' },
	preloader: { stocking: (n: number) => `Stocking ${n} products` },
	footer: {
		open: 'Open every day, all day',
		lead: (n: number, a: number, t: string) => `${n} products in ${a} aisles. Free delivery on orders over ${t}.`,
		inStore: 'In the store',
		onSite: 'On this site',
		shopAll: 'Shop everything',
		markdowns: 'Biggest markdowns',
		bestRated: 'Best rated',
		gift: 'Ask for a gift',
		copy: (y: number) => `© ${y} Counter. Catalog data from the DummyJSON product API.`,
		top: 'Back to top'
	},
	/** Shown to visitors; the store is always queried with the English originals in config.PROMPTS. */
	prompts: ['gift for my mom under $60', 'best rated laptops', 'running shoes for men', 'skin care under $20', 'perfume for him under $80'],
	hero: {
		eyebrow: (n: number, a: number) => `General store · ${n} products · ${a} aisles`,
		title: 'Everything you want, in',
		accent: 'orbit.',
		lede: 'Describe what you need the way you’d say it out loud. Budget, who it’s for, how good it should be. The counter does the searching.',
		askLabel: 'Describe what you’re looking for',
		find: 'Find it',
		tryAsking: 'Try asking',
		kbd: 'opens search anywhere in the store',
		delivery: 'Free delivery over $75 · Cash on delivery'
	},
	mani: {
		eyebrow: 'What Counter is',
		text: (n: number, a: number) =>
			`Counter is a small general store on the web. From mascara to motorbikes, ${n} things across ${a} aisles, priced plainly with the discount shown up front. You don’t dig through it.`,
		em: 'You talk to it.',
		searching: 'Searching',
		searchingBody: 'Budgets, ratings and who it’s for, read straight from a sentence.',
		recommending: 'Recommending',
		recommendingBody: 'Worked out on your device from what you browse. Never sent anywhere.',
		paying: 'Paying',
		payingBody: 'Cash on delivery, with prices checked again on the server.'
	},
	story: {
		eyebrow: 'How the counter works',
		aria: 'How Counter works',
		chapters: [
			{
				label: 'Ask',
				title: 'Ask in plain words.',
				body: 'Type it the way you’d say it. The counter reads the budget, who it’s for and how good it should be, then shows you exactly what it understood.'
			},
			{
				label: 'Chat',
				title: 'A shopkeeper that answers back.',
				body: 'Talk it through with the assistant. It answers with real products from the shelves, and they go in your cart without leaving the chat.'
			},
			{
				label: 'Private',
				title: 'Picked for you, kept to you.',
				body: 'Recommendations come from what you browse on this device, weighted toward what you looked at last. None of it is sent to the server.'
			},
			{
				label: 'Compare',
				title: 'Four on the counter at once.',
				body: 'Line up to four products side by side. The best price, rating and stock are marked for you, so the choice makes itself.'
			},
			{
				label: 'Install',
				title: 'Keep the shop in your pocket.',
				body: 'Install Counter to your home screen. Pages you’ve visited keep working when the connection drops.'
			}
		],
		/** The demo request, split so each part lines up with the chip it becomes. */
		sentence: [{ t: 'perfume', chip: 0 }, { t: ' ' }, { t: 'for him', chip: 1 }, { t: ' ' }, { t: 'under $80', chip: 2 }, { t: ', ' }, { t: 'best rated', chip: 3 }] as {
			t: string;
			chip?: number;
		}[],
		chips: ['Fragrances', 'For him', 'Under $80', 'Best rated'],
		understood: 'Understood',
		dadAsk: 'Something for dad’s birthday, not too pricey.',
		reply: 'A couple of ideas under $100:',
		viewed: 'Recently viewed, on this device',
		viewedNote: 'Newer views count for more. Nothing leaves your browser.',
		bestPrice: 'Best price',
		keys: 'finds anything, from anywhere in the store',
		installable: 'Installable to your home screen',
		offline: 'Offline: catalog and images you’ve seen stay available',
		browseAll: (a: number) => `Browse all ${a} aisles in the store`
	},
	tt: {
		aria: 'All aisles',
		eyebrow: 'Walk the aisles',
		title: (a: number) => `${a} aisles on one`,
		accent: 'turntable.',
		note: 'Drag to turn it. Pick a card to bring it to the front.',
		items: (n: number) => `${n} items`,
		from: (p: string) => `from ${p}`,
		shop: (name: string) => `Shop ${name}`,
		prev: 'Previous aisle',
		next: 'Next aisle'
	},
	deals: {
		aria: 'Biggest markdowns',
		eyebrow: 'Price cuts',
		title: (p: number) => `Up to ${p}% off,`,
		accent: 'said plainly.',
		lede: 'The biggest markdowns in the store right now. The old price, the new price and the difference, nothing hidden in the small print.',
		all: 'All deals',
		endLabel: 'Sorted by discount',
		endTitle: 'Every markdown in the store'
	},
	receipt: {
		aria: 'Prices and the receipt',
		eyebrow: 'The receipt',
		title: 'Plain prices.',
		accent: 'The saving printed up front.',
		lede: 'Every product shows its discount before you open it. Your cart reads like a till receipt: what you’re paying, what you saved, and how far you are from free delivery.',
		freeAt: (p: string) => `Free delivery at ${p}`,
		unlocked: 'Free delivery unlocked',
		nothing: 'Nothing to pay for delivery.',
		toGo: (left: string, flat: string) => `${left} to go · otherwise ${flat} flat`,
		cta: 'See today’s biggest markdowns',
		tagline: 'A general store on the web',
		items: (n: number) => `Items (${n})`,
		was: (p: string, d: number) => `was ${p} · −${d}%`,
		saved: 'You saved',
		delivery: 'Delivery',
		free: 'FREE',
		total: 'TOTAL',
		paid: 'Paid on delivery · cash',
		thanks: 'Thank you. Come back soon.'
	},
	finale: {
		eyebrow: 'Walk in',
		title: 'The counter’s',
		accent: 'open.',
		lede: (n: number, a: number) => `${n} products in ${a} aisles, and someone at the counter who understands what you mean.`,
		ask: '“Something nice under $30”'
	},
	aisles: {
		metaTitle: 'Aisles · Counter',
		metaDesc: (a: number, n: number) => `All ${a} aisles at Counter, from beauty and groceries to laptops and motorcycles. ${n} products, priced plainly.`,
		eyebrow: 'The floor plan',
		title: 'Every aisle,',
		accent: 'one floor.',
		lede: (n: number, a: number) => `${n} products across ${a} aisles. Pick one and the store opens on that shelf, sorted and ready.`,
		filterLabel: 'Filter aisles by department',
		everything: 'Everything'
	},
	depts: { tech: 'Tech', wear: 'Wear', care: 'Care', home: 'Home', move: 'On the move' },
	about: {
		metaTitle: 'Story · Counter',
		metaDesc: 'How Counter works: a general store that understands plain words, keeps your browsing private and prints its prices plainly.',
		eyebrow: 'About the store',
		title: 'A shop that talks like a',
		accent: 'shopkeeper.',
		lede: (n: number, a: number) =>
			`Counter is a small general store on the web. ${n} products across ${a} aisles, from mascara to motorbikes, priced plainly with the discount shown up front. These are the rules it’s built on.`,
		rulesEyebrow: 'House rules',
		rulesTitle: 'Six things the counter always does.',
		principles: [
			{
				title: 'Say it, don’t filter it.',
				body: 'Budgets, ratings, who it’s for and what you want to do (“cheapest”, “best rated”, “deals”) are read from one sentence and shown back as chips, so you can see what was understood and change it.'
			},
			{
				title: 'Prices you can trust.',
				body: 'When an order is placed, prices and stock are worked out again on the server, and stock is reserved in one step. What the receipt says is what you pay.'
			},
			{
				title: 'Your browsing is yours.',
				body: '“Picked for you” and “Recently viewed” are built in your browser from what you look at, with older visits counting for less. None of it is sent to the server.'
			},
			{
				title: 'Every view is a link.',
				body: 'Every filter on the shop page lives in the address bar. Send a link and the other person sees exactly the shelf you were looking at.'
			},
			{
				title: 'Works when the signal doesn’t.',
				body: 'Install Counter to your home screen. The catalog and images you’ve already seen stay available offline.'
			},
			{
				title: 'Calm by default.',
				body: 'Dark mode, smooth transitions between products and pages, and a quiet version for anyone who prefers reduced motion.'
			}
		],
		ttEyebrow: 'From mascara to motorbikes',
		ttTitle: 'Every aisle, within',
		ttAccent: 'arm’s reach.',
		ttNote: 'Give it a spin. The aisle facing you opens straight onto its shelf in the store.',
		underEyebrow: 'Under the counter',
		underTitle: 'What it’s made of.',
		spec: [
			['Storefront', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Server', 'Express and MongoDB'],
			['Accounts', 'Passwords hashed with bcrypt, sessions in httpOnly cookies'],
			['Search', 'A rule-based parser and assistant, no paid AI service'],
			['Catalog', (n: number, a: number) => `${n} products in ${a} categories, from the DummyJSON product API`],
			['Payment', 'Cash on delivery'],
			['This website', 'SvelteKit, three.js, GSAP and Lenis']
		] as [string, string | ((n: number, a: number) => string)][],
		nextEyebrow: 'On the workbench',
		next: [
			['Card payments', 'Stripe at checkout, next to cash on delivery.'],
			['Order management', 'Status updates for orders, from the admin side.'],
			['Product editing', 'A proper editing screen for the store admin.']
		] as [string, string][],
		endTitle: 'Come and ask for something.'
	},
	error: {
		notFoundMeta: 'Not found',
		errorMeta: 'Something went wrong',
		notFound: 'This aisle isn’t on the floor plan.',
		error: 'Something slipped off the shelf.',
		notFoundLede: 'The page you were after has moved or never existed.',
		back: 'Back to the front',
		seeAisles: 'See every aisle'
	},
	lang: {
		/** In this language's own words: "Show in Swedish", offered when the visitor is reading English. */
		offer: 'Switch to English',
		menu: 'Language',
		choose: 'Choose a language',
		detected: 'Picked for your location'
	},
	aisleNames: {
		beauty: 'Beauty',
		fragrances: 'Fragrances',
		furniture: 'Furniture',
		groceries: 'Groceries',
		'home-decoration': 'Home Decoration',
		'kitchen-accessories': 'Kitchen Accessories',
		laptops: 'Laptops',
		'mens-shirts': "Men's Shirts",
		'mens-shoes': "Men's Shoes",
		'mens-watches': "Men's Watches",
		'mobile-accessories': 'Mobile Accessories',
		motorcycle: 'Motorcycle',
		'skin-care': 'Skin Care',
		smartphones: 'Smartphones',
		'sports-accessories': 'Sports Accessories',
		sunglasses: 'Sunglasses',
		tablets: 'Tablets',
		tops: 'Tops',
		vehicle: 'Vehicle',
		'womens-bags': "Women's Bags",
		'womens-dresses': "Women's Dresses",
		'womens-jewellery': "Women's Jewellery",
		'womens-shoes': "Women's Shoes",
		'womens-watches': "Women's Watches"
	} as Record<string, string>
};

export default en;
export type Dict = typeof en;
