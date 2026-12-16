import type { Dict } from './en';

const nl: Dict = {
	meta: {
		homeTitle: 'Counter · Alles wat je wilt, in een baan om je heen',
		homeDesc: (n, a) =>
			`Counter is een warenhuis waar je mee kunt praten. ${n} producten in ${a} gangpaden, zoeken in gewone taal, een winkelassistent en privé-aanbevelingen.`
	},
	nav: {
		home: 'Home',
		aisles: 'Gangpaden',
		story: 'Verhaal',
		open: 'Open de winkel',
		menuOpen: 'Menu openen',
		menuClose: 'Menu sluiten',
		tagline: 'Een warenhuis waar je mee kunt praten.',
		brandHome: 'Counter, home',
		skip: 'Naar de inhoud'
	},
	cursor: { find: 'Zoek', try: 'Probeer', shop: 'Shop', drag: 'Sleep', view: 'Bekijk', open: 'Open' },
	preloader: { stocking: (n) => `${n} producten in de schappen` },
	footer: {
		open: 'Elke dag open, de hele dag',
		lead: (n, a, t) => `${n} producten in ${a} gangpaden. Gratis bezorging vanaf ${t}.`,
		inStore: 'In de winkel',
		onSite: 'Op deze site',
		shopAll: 'Alles bekijken',
		markdowns: 'Grootste prijsverlagingen',
		bestRated: 'Best beoordeeld',
		gift: 'Vraag om een cadeautip',
		copy: (y) => `© ${y} Counter. Catalogusgegevens van de DummyJSON-product-API.`,
		top: 'Terug naar boven'
	},
	prompts: ['cadeau voor mama onder $60', 'best beoordeelde laptops', 'hardloopschoenen voor heren', 'huidverzorging onder $20', 'parfum voor hem onder $80'],
	hero: {
		eyebrow: (n, a) => `Warenhuis · ${n} producten · ${a} gangpaden`,
		title: 'Alles wat je wilt, in een',
		accent: 'baan.',
		lede: 'Beschrijf wat je nodig hebt zoals je het hardop zou zeggen. Budget, voor wie, hoe goed. De toonbank doet het zoekwerk.',
		askLabel: 'Beschrijf wat je zoekt',
		find: 'Zoek',
		tryAsking: 'Vraag bijvoorbeeld',
		kbd: 'opent zoeken overal in de winkel',
		delivery: 'Gratis bezorging vanaf $75 · Betalen bij levering'
	},
	mani: {
		eyebrow: 'Wat Counter is',
		text: (n, a) =>
			`Counter is een klein warenhuis op internet. Van mascara tot motor, ${n} dingen in ${a} gangpaden, met duidelijke prijzen en de korting vooraan. Je hoeft niet te graven.`,
		em: 'Je praat ermee.',
		searching: 'Zoeken',
		searchingBody: 'Budget, beoordelingen en voor wie, direct uit één zin gehaald.',
		recommending: 'Aanraden',
		recommendingBody: 'Op je eigen apparaat berekend uit wat je bekijkt. Nooit ergens heen gestuurd.',
		paying: 'Betalen',
		payingBody: 'Betalen bij levering, met prijzen die op de server opnieuw worden gecontroleerd.'
	},
	story: {
		eyebrow: 'Zo werkt de toonbank',
		aria: 'Zo werkt Counter',
		chapters: [
			{ label: 'Vragen', title: 'Vraag het in gewone woorden.', body: 'Typ het zoals je het zou zeggen. De toonbank haalt er budget, ontvanger en niveau uit en laat precies zien wat hij begreep.' },
			{ label: 'Chat', title: 'Een winkelier die terugpraat.', body: 'Overleg het met de assistent. Die antwoordt met echte producten uit de schappen, die zonder de chat te verlaten in je mandje gaan.' },
			{ label: 'Privé', title: 'Voor jou gekozen, alleen voor jou.', body: 'Aanbevelingen komen uit wat je op dit apparaat bekijkt, en het nieuwste telt het zwaarst. Niets gaat naar de server.' },
			{ label: 'Vergelijken', title: 'Vier tegelijk op de toonbank.', body: 'Zet tot vier producten naast elkaar. Beste prijs, beoordeling en voorraad worden gemarkeerd, en de keuze maakt zichzelf.' },
			{ label: 'Installeren', title: 'De winkel in je broekzak.', body: 'Installeer Counter op je beginscherm. Pagina’s die je al bezocht blijven werken als de verbinding wegvalt.' }
		],
		sentence: [{ t: 'parfum', chip: 0 }, { t: ' ' }, { t: 'voor hem', chip: 1 }, { t: ' ' }, { t: 'onder $80', chip: 2 }, { t: ', ' }, { t: 'best beoordeeld', chip: 3 }],
		chips: ['Geuren', 'Voor hem', 'Onder $80', 'Best beoordeeld'],
		understood: 'Begrepen',
		dadAsk: 'Iets voor papa’s verjaardag, niet te duur.',
		reply: 'Een paar ideeën onder $100:',
		viewed: 'Onlangs bekeken, op dit apparaat',
		viewedNote: 'Recente bezoeken tellen zwaarder. Niets verlaat je browser.',
		bestPrice: 'Beste prijs',
		keys: 'vindt alles, vanaf elke plek in de winkel',
		installable: 'Te installeren op je beginscherm',
		offline: 'Offline: catalogus en bekeken afbeeldingen blijven beschikbaar',
		browseAll: (a) => `Bekijk alle ${a} gangpaden in de winkel`
	},
	tt: {
		aria: 'Alle gangpaden',
		eyebrow: 'Loop door de gangpaden',
		title: (a) => `${a} gangpaden op één`,
		accent: 'draaitafel.',
		note: 'Sleep om te draaien. Tik op een kaart om hem naar voren te halen.',
		items: (n) => `${n} artikelen`,
		from: (p) => `vanaf ${p}`,
		shop: (name) => `Shop ${name}`,
		prev: 'Vorig gangpad',
		next: 'Volgend gangpad'
	},
	deals: {
		aria: 'Grootste prijsverlagingen',
		eyebrow: 'Prijsverlagingen',
		title: (p) => `Tot ${p}% korting,`,
		accent: 'gewoon gezegd.',
		lede: 'De grootste prijsverlagingen in de winkel op dit moment. Oude prijs, nieuwe prijs en het verschil, niets verstopt in kleine letters.',
		all: 'Alle aanbiedingen',
		endLabel: 'Gesorteerd op korting',
		endTitle: 'Elke prijsverlaging in de winkel'
	},
	receipt: {
		aria: 'Prijzen en de kassabon',
		eyebrow: 'De kassabon',
		title: 'Duidelijke prijzen.',
		accent: 'De besparing bovenaan.',
		lede: 'Elk product toont zijn korting voordat je het opent. Je mandje leest als een kassabon: wat je betaalt, wat je bespaarde en hoe ver het nog is tot gratis bezorging.',
		freeAt: (p) => `Gratis bezorging vanaf ${p}`,
		unlocked: 'Gratis bezorging ontgrendeld',
		nothing: 'Geen bezorgkosten.',
		toGo: (left, flat) => `nog ${left} · anders ${flat} vast`,
		cta: 'Bekijk de grootste prijsverlagingen van vandaag',
		tagline: 'Een warenhuis op internet',
		items: (n) => `Artikelen (${n})`,
		was: (p, d) => `was ${p} · −${d}%`,
		saved: 'Bespaard',
		delivery: 'Bezorging',
		free: 'GRATIS',
		total: 'TOTAAL',
		paid: 'Betaald bij levering · contant',
		thanks: 'Bedankt. Tot snel.'
	},
	finale: {
		eyebrow: 'Kom binnen',
		title: 'De toonbank is',
		accent: 'open.',
		lede: (n, a) => `${n} producten in ${a} gangpaden, en iemand achter de toonbank die snapt wat je bedoelt.`,
		ask: '„Iets leuks onder $30”'
	},
	aisles: {
		metaTitle: 'Gangpaden · Counter',
		metaDesc: (a, n) => `Alle ${a} gangpaden bij Counter, van beauty en boodschappen tot laptops en motoren. ${n} producten met duidelijke prijzen.`,
		eyebrow: 'De plattegrond',
		title: 'Elk gangpad,',
		accent: 'op één verdieping.',
		lede: (n, a) => `${n} producten in ${a} gangpaden. Kies er een en de winkel opent bij dat schap, gesorteerd en klaar.`,
		filterLabel: 'Filter gangpaden op afdeling',
		everything: 'Alles'
	},
	depts: { tech: 'Tech', wear: 'Mode', care: 'Verzorging', home: 'Wonen', move: 'Onderweg' },
	about: {
		metaTitle: 'Verhaal · Counter',
		metaDesc: 'Zo werkt Counter: een warenhuis dat gewone taal begrijpt, je surfgedrag privé houdt en zijn prijzen duidelijk toont.',
		eyebrow: 'Over de winkel',
		title: 'Een winkel die praat als een',
		accent: 'winkelier.',
		lede: (n, a) =>
			`Counter is een klein warenhuis op internet. ${n} producten in ${a} gangpaden, van mascara tot motor, met duidelijke prijzen en de korting vooraan. Dit zijn de regels waarop hij is gebouwd.`,
		rulesEyebrow: 'Huisregels',
		rulesTitle: 'Zes dingen die de toonbank altijd doet.',
		principles: [
			{ title: 'Zeg het, filter niet.', body: 'Budget, beoordeling, voor wie en wat je wilt („goedkoopste”, „best beoordeeld”, „aanbiedingen”) worden uit één zin gehaald en als labels getoond, zodat je ziet wat begrepen is en het kunt aanpassen.' },
			{ title: 'Prijzen om op te vertrouwen.', body: 'Bij elke bestelling worden prijzen en voorraad op de server opnieuw berekend en wordt de voorraad in één stap gereserveerd. Wat op de bon staat, betaal je.' },
			{ title: 'Je surfgedrag is van jou.', body: '„Voor jou gekozen” en „Onlangs bekeken” ontstaan in je browser uit wat je bekijkt, oudere bezoeken tellen minder. Niets gaat naar de server.' },
			{ title: 'Elke weergave is een link.', body: 'Elk filter in de winkel staat in de adresbalk. Stuur een link en de ander ziet precies het schap waar jij naar keek.' },
			{ title: 'Werkt ook zonder bereik.', body: 'Installeer Counter op je beginscherm. De catalogus en afbeeldingen die je al zag blijven offline beschikbaar.' },
			{ title: 'Standaard rustig.', body: 'Donkere modus, zachte overgangen tussen producten en pagina’s, en een rustigere versie voor wie liever minder beweging ziet.' }
		],
		ttEyebrow: 'Van mascara tot motor',
		ttTitle: 'Elk gangpad binnen',
		ttAccent: 'handbereik.',
		ttNote: 'Geef hem een zwieper. Het gangpad dat naar je toe staat, opent meteen zijn schap in de winkel.',
		underEyebrow: 'Onder de toonbank',
		underTitle: 'Waar hij van gemaakt is.',
		spec: [
			['Winkel', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Server', 'Express en MongoDB'],
			['Accounts', 'Wachtwoorden gehasht met bcrypt, sessies in httpOnly-cookies'],
			['Zoeken', 'Een regelgebaseerde parser en assistent, geen betaalde AI-dienst'],
			['Catalogus', (n, a) => `${n} producten in ${a} categorieën, uit de DummyJSON-product-API`],
			['Betalen', 'Betalen bij levering'],
			['Deze site', 'SvelteKit, three.js, GSAP en Lenis']
		],
		nextEyebrow: 'Op de werkbank',
		next: [
			['Betalen met kaart', 'Stripe bij het afrekenen, naast betalen bij levering.'],
			['Orderbeheer', 'Statusupdates van bestellingen, vanuit het beheer.'],
			['Producten bewerken', 'Een echt bewerkscherm voor de winkelbeheerder.']
		],
		endTitle: 'Kom langs en vraag ergens om.'
	},
	error: {
		notFoundMeta: 'Niet gevonden',
		errorMeta: 'Er ging iets mis',
		notFound: 'Dat gangpad staat niet op de plattegrond.',
		error: 'Er viel iets van het schap.',
		notFoundLede: 'De pagina die je zocht is verplaatst of heeft nooit bestaan.',
		back: 'Terug naar de ingang',
		seeAisles: 'Bekijk alle gangpaden'
	},
	lang: { offer: 'Toon in het Nederlands', menu: 'Taal', choose: 'Kies een taal', detected: 'Op basis van je locatie' },
	aisleNames: {
		beauty: 'Beauty',
		fragrances: 'Geuren',
		furniture: 'Meubels',
		groceries: 'Boodschappen',
		'home-decoration': 'Woondecoratie',
		'kitchen-accessories': 'Keukenspullen',
		laptops: 'Laptops',
		'mens-shirts': 'Herenoverhemden',
		'mens-shoes': 'Herenschoenen',
		'mens-watches': 'Herenhorloges',
		'mobile-accessories': 'Telefoonaccessoires',
		motorcycle: 'Motoren',
		'skin-care': 'Huidverzorging',
		smartphones: 'Smartphones',
		'sports-accessories': 'Sportaccessoires',
		sunglasses: 'Zonnebrillen',
		tablets: 'Tablets',
		tops: 'Tops',
		vehicle: 'Voertuigen',
		'womens-bags': 'Damestassen',
		'womens-dresses': 'Jurken',
		'womens-jewellery': 'Sieraden',
		'womens-shoes': 'Damesschoenen',
		'womens-watches': 'Dameshorloges'
	}
};

export default nl;
