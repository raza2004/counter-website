import type { Dict } from './en';

const sv: Dict = {
	meta: {
		homeTitle: 'Counter · Allt du vill ha, i omloppsbana',
		homeDesc: (n, a) =>
			`Counter är en lanthandel du kan prata med. ${n} produkter i ${a} gångar, sökning med vanliga ord, en shoppingassistent och privata rekommendationer.`
	},
	nav: {
		home: 'Hem',
		aisles: 'Gångar',
		story: 'Om oss',
		open: 'Öppna butiken',
		menuOpen: 'Öppna menyn',
		menuClose: 'Stäng menyn',
		tagline: 'En lanthandel du kan prata med.',
		brandHome: 'Counter, startsida',
		skip: 'Hoppa till innehållet'
	},
	cursor: { find: 'Hitta', try: 'Testa', shop: 'Handla', drag: 'Dra', view: 'Visa', open: 'Öppna' },
	preloader: { stocking: (n) => `Fyller på ${n} produkter` },
	footer: {
		open: 'Öppet varje dag, hela dagen',
		lead: (n, a, t) => `${n} produkter i ${a} gångar. Fri frakt på beställningar över ${t}.`,
		inStore: 'I butiken',
		onSite: 'På den här sidan',
		shopAll: 'Handla allt',
		markdowns: 'Största prissänkningarna',
		bestRated: 'Bäst betyg',
		gift: 'Be om ett presenttips',
		copy: (y) => `© ${y} Counter. Produktdata från DummyJSON:s produkt-API.`,
		top: 'Till toppen'
	},
	prompts: ['present till mamma under $60', 'bäst betygsatta laptops', 'löparskor för herr', 'hudvård under $20', 'parfym till honom under $80'],
	hero: {
		eyebrow: (n, a) => `Lanthandel · ${n} produkter · ${a} gångar`,
		title: 'Allt du vill ha, i',
		accent: 'omloppsbana.',
		lede: 'Beskriv vad du behöver som du skulle säga det högt. Budget, vem det är till, hur bra det ska vara. Disken sköter letandet.',
		askLabel: 'Beskriv vad du letar efter',
		find: 'Hitta det',
		tryAsking: 'Prova att fråga',
		kbd: 'öppnar sökningen var som helst i butiken',
		delivery: 'Fri frakt över $75 · Betala vid leverans'
	},
	mani: {
		eyebrow: 'Vad Counter är',
		text: (n, a) =>
			`Counter är en liten lanthandel på nätet. Från mascara till motorcyklar, ${n} saker i ${a} gångar, med tydliga priser och rabatten synlig direkt. Du behöver inte gräva.`,
		em: 'Du pratar med den.',
		searching: 'Sökning',
		searchingBody: 'Budget, betyg och vem det är till, läst direkt ur en mening.',
		recommending: 'Rekommendationer',
		recommendingBody: 'Räknas ut på din enhet utifrån vad du tittar på. Skickas aldrig någonstans.',
		paying: 'Betalning',
		payingBody: 'Betala vid leverans, med priserna kontrollerade igen på servern.'
	},
	story: {
		eyebrow: 'Så fungerar disken',
		aria: 'Så fungerar Counter',
		chapters: [
			{ label: 'Fråga', title: 'Fråga med vanliga ord.', body: 'Skriv som du skulle säga det. Disken läser av budget, vem det är till och hur bra det ska vara, och visar sedan exakt vad den förstod.' },
			{ label: 'Chatt', title: 'En handlare som svarar.', body: 'Prata igenom det med assistenten. Den svarar med riktiga produkter från hyllorna, och de hamnar i varukorgen utan att du lämnar chatten.' },
			{ label: 'Privat', title: 'Utvalt åt dig, bara för dig.', body: 'Rekommendationerna bygger på vad du tittar på i den här enheten, där det senaste väger tyngst. Inget av det skickas till servern.' },
			{ label: 'Jämför', title: 'Fyra på disken samtidigt.', body: 'Ställ upp till fyra produkter sida vid sida. Bästa pris, betyg och lagerstatus markeras åt dig, så valet gör sig självt.' },
			{ label: 'Installera', title: 'Ha butiken i fickan.', body: 'Installera Counter på hemskärmen. Sidor du har besökt fungerar även när uppkopplingen försvinner.' }
		],
		sentence: [{ t: 'parfym', chip: 0 }, { t: ' ' }, { t: 'till honom', chip: 1 }, { t: ' ' }, { t: 'under $80', chip: 2 }, { t: ', ' }, { t: 'bäst betyg', chip: 3 }],
		chips: ['Dofter', 'Till honom', 'Under $80', 'Bäst betyg'],
		understood: 'Förstod',
		dadAsk: 'Något till pappas födelsedag, inte för dyrt.',
		reply: 'Ett par idéer under $100:',
		viewed: 'Nyligen visat, på den här enheten',
		viewedNote: 'Nyare visningar väger tyngre. Inget lämnar din webbläsare.',
		bestPrice: 'Bästa pris',
		keys: 'hittar allt, var du än är i butiken',
		installable: 'Kan installeras på hemskärmen',
		offline: 'Offline: katalog och bilder du sett finns kvar',
		browseAll: (a) => `Bläddra bland alla ${a} gångar i butiken`
	},
	tt: {
		aria: 'Alla gångar',
		eyebrow: 'Gå genom gångarna',
		title: (a) => `${a} gångar på en`,
		accent: 'skivtallrik.',
		note: 'Dra för att snurra. Välj ett kort för att ta fram det.',
		items: (n) => `${n} varor`,
		from: (p) => `från ${p}`,
		shop: (name) => `Handla ${name}`,
		prev: 'Föregående gång',
		next: 'Nästa gång'
	},
	deals: {
		aria: 'Största prissänkningarna',
		eyebrow: 'Prissänkningar',
		title: (p) => `Upp till ${p}% rabatt,`,
		accent: 'helt enkelt.',
		lede: 'Butikens största prissänkningar just nu. Gamla priset, nya priset och skillnaden, inget gömt i det finstilta.',
		all: 'Alla erbjudanden',
		endLabel: 'Sorterat efter rabatt',
		endTitle: 'Alla prissänkningar i butiken'
	},
	receipt: {
		aria: 'Priser och kvittot',
		eyebrow: 'Kvittot',
		title: 'Tydliga priser.',
		accent: 'Besparingen tryckt överst.',
		lede: 'Varje produkt visar sin rabatt innan du öppnar den. Varukorgen läses som ett kassakvitto: vad du betalar, vad du sparat och hur långt det är kvar till fri frakt.',
		freeAt: (p) => `Fri frakt vid ${p}`,
		unlocked: 'Fri frakt upplåst',
		nothing: 'Ingen fraktkostnad.',
		toGo: (left, flat) => `${left} kvar · annars ${flat} fast pris`,
		cta: 'Se dagens största prissänkningar',
		tagline: 'En lanthandel på nätet',
		items: (n) => `Varor (${n})`,
		was: (p, d) => `förr ${p} · −${d}%`,
		saved: 'Du sparade',
		delivery: 'Frakt',
		free: 'GRATIS',
		total: 'TOTALT',
		paid: 'Betalas vid leverans · kontant',
		thanks: 'Tack. Välkommen åter.'
	},
	finale: {
		eyebrow: 'Kom in',
		title: 'Disken är',
		accent: 'öppen.',
		lede: (n, a) => `${n} produkter i ${a} gångar, och någon vid disken som förstår vad du menar.`,
		ask: '”Något fint under $30”'
	},
	aisles: {
		metaTitle: 'Gångar · Counter',
		metaDesc: (a, n) => `Alla ${a} gångar hos Counter, från skönhet och livsmedel till laptops och motorcyklar. ${n} produkter med tydliga priser.`,
		eyebrow: 'Planritningen',
		title: 'Varje gång,',
		accent: 'ett våningsplan.',
		lede: (n, a) => `${n} produkter i ${a} gångar. Välj en så öppnas butiken på den hyllan, sorterad och klar.`,
		filterLabel: 'Filtrera gångar efter avdelning',
		everything: 'Allt'
	},
	depts: { tech: 'Teknik', wear: 'Kläder', care: 'Skönhet', home: 'Hem', move: 'På språng' },
	about: {
		metaTitle: 'Om oss · Counter',
		metaDesc: 'Så fungerar Counter: en lanthandel som förstår vanliga ord, håller ditt surfande privat och skriver priserna tydligt.',
		eyebrow: 'Om butiken',
		title: 'En butik som pratar som en',
		accent: 'handlare.',
		lede: (n, a) =>
			`Counter är en liten lanthandel på nätet. ${n} produkter i ${a} gångar, från mascara till motorcyklar, med tydliga priser och rabatten synlig direkt. Det här är reglerna den bygger på.`,
		rulesEyebrow: 'Husets regler',
		rulesTitle: 'Sex saker disken alltid gör.',
		principles: [
			{ title: 'Säg det, filtrera inte.', body: 'Budget, betyg, vem det är till och vad du vill göra (”billigast”, ”bäst betyg”, ”erbjudanden”) läses ur en enda mening och visas som etiketter, så att du ser vad som förstods och kan ändra det.' },
			{ title: 'Priser du kan lita på.', body: 'När en beställning läggs räknas priser och lager om på servern, och lagret reserveras i ett enda steg. Det som står på kvittot är det du betalar.' },
			{ title: 'Ditt surfande är ditt.', body: '”Utvalt åt dig” och ”Nyligen visat” byggs i din webbläsare utifrån vad du tittar på, där äldre besök väger mindre. Inget av det skickas till servern.' },
			{ title: 'Varje vy är en länk.', body: 'Varje filter på butikssidan finns i adressfältet. Skicka en länk så ser mottagaren exakt den hylla du tittade på.' },
			{ title: 'Fungerar när täckningen inte gör det.', body: 'Installera Counter på hemskärmen. Katalogen och bilderna du redan sett finns kvar offline.' },
			{ title: 'Lugnt som standard.', body: 'Mörkt läge, mjuka övergångar mellan produkter och sidor, och en lugnare version för den som föredrar mindre rörelse.' }
		],
		ttEyebrow: 'Från mascara till motorcyklar',
		ttTitle: 'Varje gång, inom',
		ttAccent: 'räckhåll.',
		ttNote: 'Ge den en snurr. Gången som vetter mot dig öppnar rakt på sin hylla i butiken.',
		underEyebrow: 'Under disken',
		underTitle: 'Vad den är byggd av.',
		spec: [
			['Butiksfront', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Server', 'Express och MongoDB'],
			['Konton', 'Lösenord hashade med bcrypt, sessioner i httpOnly-cookies'],
			['Sökning', 'En regelbaserad tolk och assistent, ingen betald AI-tjänst'],
			['Katalog', (n, a) => `${n} produkter i ${a} kategorier, från DummyJSON:s produkt-API`],
			['Betalning', 'Betala vid leverans'],
			['Den här webbplatsen', 'SvelteKit, three.js, GSAP och Lenis']
		],
		nextEyebrow: 'På arbetsbänken',
		next: [
			['Kortbetalning', 'Stripe i kassan, bredvid betalning vid leverans.'],
			['Orderhantering', 'Statusuppdateringar för beställningar, från adminsidan.'],
			['Produktredigering', 'En riktig redigeringsvy för butikens admin.']
		],
		endTitle: 'Kom och fråga efter något.'
	},
	error: {
		notFoundMeta: 'Hittades inte',
		errorMeta: 'Något gick fel',
		notFound: 'Den här gången finns inte på planritningen.',
		error: 'Något föll från hyllan.',
		notFoundLede: 'Sidan du letade efter har flyttats eller har aldrig funnits.',
		back: 'Tillbaka till början',
		seeAisles: 'Se alla gångar'
	},
	lang: { offer: 'Visa på svenska', menu: 'Språk', choose: 'Välj ett språk', detected: 'Valt efter din plats' },
	aisleNames: {
		beauty: 'Skönhet',
		fragrances: 'Dofter',
		furniture: 'Möbler',
		groceries: 'Livsmedel',
		'home-decoration': 'Inredning',
		'kitchen-accessories': 'Köksredskap',
		laptops: 'Laptops',
		'mens-shirts': 'Herrskjortor',
		'mens-shoes': 'Herrskor',
		'mens-watches': 'Herrklockor',
		'mobile-accessories': 'Mobiltillbehör',
		motorcycle: 'Motorcyklar',
		'skin-care': 'Hudvård',
		smartphones: 'Smarta telefoner',
		'sports-accessories': 'Sporttillbehör',
		sunglasses: 'Solglasögon',
		tablets: 'Surfplattor',
		tops: 'Toppar',
		vehicle: 'Fordon',
		'womens-bags': 'Damväskor',
		'womens-dresses': 'Klänningar',
		'womens-jewellery': 'Smycken',
		'womens-shoes': 'Damskor',
		'womens-watches': 'Damklockor'
	}
};

export default sv;
