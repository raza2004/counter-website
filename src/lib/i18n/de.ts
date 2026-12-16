import type { Dict } from './en';

const de: Dict = {
	meta: {
		homeTitle: 'Counter · Alles, was du willst, im Orbit',
		homeDesc: (n, a) =>
			`Counter ist ein Gemischtwarenladen, mit dem du reden kannst. ${n} Produkte in ${a} Gängen, Suche in ganz normalen Worten, ein Einkaufsassistent und private Empfehlungen.`
	},
	nav: {
		home: 'Start',
		aisles: 'Gänge',
		story: 'Über uns',
		open: 'Zum Laden',
		menuOpen: 'Menü öffnen',
		menuClose: 'Menü schließen',
		tagline: 'Ein Gemischtwarenladen, mit dem du reden kannst.',
		brandHome: 'Counter, Startseite',
		skip: 'Zum Inhalt springen'
	},
	cursor: { find: 'Finden', try: 'Testen', shop: 'Kaufen', drag: 'Ziehen', view: 'Ansehen', open: 'Öffnen' },
	preloader: { stocking: (n) => `Fülle ${n} Produkte auf` },
	footer: {
		open: 'Jeden Tag geöffnet, den ganzen Tag',
		lead: (n, a, t) => `${n} Produkte in ${a} Gängen. Kostenloser Versand ab ${t}.`,
		inStore: 'Im Laden',
		onSite: 'Auf dieser Seite',
		shopAll: 'Alles ansehen',
		markdowns: 'Größte Preissenkungen',
		bestRated: 'Bestbewertet',
		gift: 'Nach einem Geschenk fragen',
		copy: (y) => `© ${y} Counter. Katalogdaten von der DummyJSON-Produkt-API.`,
		top: 'Nach oben'
	},
	prompts: ['Geschenk für Mama unter $60', 'bestbewertete Laptops', 'Laufschuhe für Herren', 'Hautpflege unter $20', 'Parfüm für ihn unter $80'],
	hero: {
		eyebrow: (n, a) => `Gemischtwaren · ${n} Produkte · ${a} Gänge`,
		title: 'Alles, was du willst, im',
		accent: 'Orbit.',
		lede: 'Beschreib, was du brauchst, so wie du es sagen würdest. Budget, für wen, wie gut es sein soll. Die Theke übernimmt das Suchen.',
		askLabel: 'Beschreib, wonach du suchst',
		find: 'Finden',
		tryAsking: 'Frag zum Beispiel',
		kbd: 'öffnet die Suche überall im Laden',
		delivery: 'Kostenloser Versand ab $75 · Zahlung bei Lieferung'
	},
	mani: {
		eyebrow: 'Was Counter ist',
		text: (n, a) =>
			`Counter ist ein kleiner Gemischtwarenladen im Netz. Von Mascara bis Motorrad, ${n} Dinge in ${a} Gängen, mit klaren Preisen und dem Rabatt gleich vorne. Du musst nicht wühlen.`,
		em: 'Du redest mit ihm.',
		searching: 'Suchen',
		searchingBody: 'Budget, Bewertungen und für wen, direkt aus einem Satz gelesen.',
		recommending: 'Empfehlen',
		recommendingBody: 'Auf deinem Gerät aus dem berechnet, was du dir ansiehst. Wird nirgendwohin gesendet.',
		paying: 'Bezahlen',
		payingBody: 'Zahlung bei Lieferung, die Preise werden auf dem Server noch einmal geprüft.'
	},
	story: {
		eyebrow: 'So funktioniert die Theke',
		aria: 'So funktioniert Counter',
		chapters: [
			{ label: 'Fragen', title: 'Frag in ganz normalen Worten.', body: 'Schreib es so, wie du es sagen würdest. Die Theke liest Budget, Empfänger und Anspruch heraus und zeigt dir genau, was sie verstanden hat.' },
			{ label: 'Chat', title: 'Ein Verkäufer, der antwortet.', body: 'Sprich es mit dem Assistenten durch. Er antwortet mit echten Produkten aus den Regalen, und die landen im Warenkorb, ohne dass du den Chat verlässt.' },
			{ label: 'Privat', title: 'Für dich ausgesucht, nur für dich.', body: 'Empfehlungen entstehen aus dem, was du auf diesem Gerät ansiehst, das Neueste zählt am meisten. Nichts davon geht an den Server.' },
			{ label: 'Vergleichen', title: 'Vier auf einmal auf der Theke.', body: 'Stell bis zu vier Produkte nebeneinander. Bester Preis, Bewertung und Bestand werden markiert, die Wahl ergibt sich von selbst.' },
			{ label: 'Installieren', title: 'Der Laden in deiner Tasche.', body: 'Installiere Counter auf deinem Startbildschirm. Besuchte Seiten funktionieren weiter, wenn die Verbindung abreißt.' }
		],
		sentence: [{ t: 'Parfüm', chip: 0 }, { t: ' ' }, { t: 'für ihn', chip: 1 }, { t: ' ' }, { t: 'unter $80', chip: 2 }, { t: ', ' }, { t: 'bestbewertet', chip: 3 }],
		chips: ['Düfte', 'Für ihn', 'Unter $80', 'Bestbewertet'],
		understood: 'Verstanden',
		dadAsk: 'Etwas zu Papas Geburtstag, nicht zu teuer.',
		reply: 'Ein paar Ideen unter $100:',
		viewed: 'Zuletzt angesehen, auf diesem Gerät',
		viewedNote: 'Neuere Aufrufe zählen mehr. Nichts verlässt deinen Browser.',
		bestPrice: 'Bester Preis',
		keys: 'findet alles, von überall im Laden',
		installable: 'Auf dem Startbildschirm installierbar',
		offline: 'Offline: Katalog und gesehene Bilder bleiben verfügbar',
		browseAll: (a) => `Alle ${a} Gänge im Laden ansehen`
	},
	tt: {
		aria: 'Alle Gänge',
		eyebrow: 'Durch die Gänge',
		title: (a) => `${a} Gänge auf einem`,
		accent: 'Plattenteller.',
		note: 'Zum Drehen ziehen. Tipp eine Karte an, um sie nach vorne zu holen.',
		items: (n) => `${n} Artikel`,
		from: (p) => `ab ${p}`,
		shop: (name) => `${name} ansehen`,
		prev: 'Vorheriger Gang',
		next: 'Nächster Gang'
	},
	deals: {
		aria: 'Größte Preissenkungen',
		eyebrow: 'Preissenkungen',
		title: (p) => `Bis zu ${p} % günstiger,`,
		accent: 'klar gesagt.',
		lede: 'Die größten Preissenkungen im Laden gerade. Alter Preis, neuer Preis und die Differenz, nichts versteckt im Kleingedruckten.',
		all: 'Alle Angebote',
		endLabel: 'Nach Rabatt sortiert',
		endTitle: 'Jede Preissenkung im Laden'
	},
	receipt: {
		aria: 'Preise und der Kassenbon',
		eyebrow: 'Der Kassenbon',
		title: 'Klare Preise.',
		accent: 'Die Ersparnis gleich vorne.',
		lede: 'Jedes Produkt zeigt seinen Rabatt, bevor du es öffnest. Dein Warenkorb liest sich wie ein Kassenbon: was du zahlst, was du gespart hast und wie weit es bis zum Gratisversand ist.',
		freeAt: (p) => `Gratisversand ab ${p}`,
		unlocked: 'Gratisversand freigeschaltet',
		nothing: 'Keine Versandkosten.',
		toGo: (left, flat) => `noch ${left} · sonst pauschal ${flat}`,
		cta: 'Die größten Preissenkungen von heute',
		tagline: 'Ein Gemischtwarenladen im Netz',
		items: (n) => `Artikel (${n})`,
		was: (p, d) => `statt ${p} · −${d}%`,
		saved: 'Gespart',
		delivery: 'Versand',
		free: 'GRATIS',
		total: 'SUMME',
		paid: 'Zahlung bei Lieferung · bar',
		thanks: 'Danke. Bis bald.'
	},
	finale: {
		eyebrow: 'Komm rein',
		title: 'Die Theke ist',
		accent: 'offen.',
		lede: (n, a) => `${n} Produkte in ${a} Gängen, und jemand an der Theke, der versteht, was du meinst.`,
		ask: '„Etwas Schönes unter $30“'
	},
	aisles: {
		metaTitle: 'Gänge · Counter',
		metaDesc: (a, n) => `Alle ${a} Gänge bei Counter, von Beauty und Lebensmitteln bis Laptops und Motorrädern. ${n} Produkte mit klaren Preisen.`,
		eyebrow: 'Der Grundriss',
		title: 'Jeder Gang,',
		accent: 'eine Etage.',
		lede: (n, a) => `${n} Produkte in ${a} Gängen. Wähl einen, und der Laden öffnet sich an diesem Regal, sortiert und bereit.`,
		filterLabel: 'Gänge nach Abteilung filtern',
		everything: 'Alles'
	},
	depts: { tech: 'Technik', wear: 'Mode', care: 'Pflege', home: 'Zuhause', move: 'Unterwegs' },
	about: {
		metaTitle: 'Über uns · Counter',
		metaDesc: 'So funktioniert Counter: ein Gemischtwarenladen, der normale Worte versteht, dein Surfen privat hält und seine Preise klar ausweist.',
		eyebrow: 'Über den Laden',
		title: 'Ein Laden, der redet wie ein',
		accent: 'Ladenbesitzer.',
		lede: (n, a) =>
			`Counter ist ein kleiner Gemischtwarenladen im Netz. ${n} Produkte in ${a} Gängen, von Mascara bis Motorrad, mit klaren Preisen und dem Rabatt gleich vorne. Das sind die Regeln, auf denen er aufbaut.`,
		rulesEyebrow: 'Hausregeln',
		rulesTitle: 'Sechs Dinge, die die Theke immer tut.',
		principles: [
			{ title: 'Sag es, statt zu filtern.', body: 'Budget, Bewertung, für wen und was du willst („am günstigsten“, „bestbewertet“, „Angebote“) werden aus einem Satz gelesen und als Chips angezeigt, damit du siehst, was verstanden wurde, und es ändern kannst.' },
			{ title: 'Preise, denen du trauen kannst.', body: 'Bei jeder Bestellung werden Preise und Bestand auf dem Server neu berechnet und der Bestand in einem Schritt reserviert. Was auf dem Bon steht, zahlst du.' },
			{ title: 'Dein Surfen gehört dir.', body: '„Für dich ausgesucht“ und „Zuletzt angesehen“ entstehen in deinem Browser aus dem, was du ansiehst, ältere Besuche zählen weniger. Nichts davon geht an den Server.' },
			{ title: 'Jede Ansicht ist ein Link.', body: 'Jeder Filter auf der Shopseite steht in der Adresszeile. Schick einen Link, und die andere Person sieht genau das Regal, das du angesehen hast.' },
			{ title: 'Funktioniert auch ohne Empfang.', body: 'Installiere Counter auf deinem Startbildschirm. Katalog und Bilder, die du schon gesehen hast, bleiben offline verfügbar.' },
			{ title: 'Ruhig von Haus aus.', body: 'Dunkelmodus, sanfte Übergänge zwischen Produkten und Seiten und eine ruhigere Version für alle, die weniger Bewegung mögen.' }
		],
		ttEyebrow: 'Von Mascara bis Motorrad',
		ttTitle: 'Jeder Gang in',
		ttAccent: 'Reichweite.',
		ttNote: 'Dreh mal. Der Gang, der dir zugewandt ist, öffnet direkt sein Regal im Laden.',
		underEyebrow: 'Unter der Theke',
		underTitle: 'Woraus er gebaut ist.',
		spec: [
			['Shop', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Server', 'Express und MongoDB'],
			['Konten', 'Passwörter mit bcrypt gehasht, Sitzungen in httpOnly-Cookies'],
			['Suche', 'Ein regelbasierter Parser und Assistent, kein bezahlter KI-Dienst'],
			['Katalog', (n, a) => `${n} Produkte in ${a} Kategorien, von der DummyJSON-Produkt-API`],
			['Bezahlung', 'Zahlung bei Lieferung'],
			['Diese Website', 'SvelteKit, three.js, GSAP und Lenis']
		],
		nextEyebrow: 'Auf der Werkbank',
		next: [
			['Kartenzahlung', 'Stripe an der Kasse, neben Zahlung bei Lieferung.'],
			['Bestellverwaltung', 'Statusupdates für Bestellungen, aus dem Adminbereich.'],
			['Produktbearbeitung', 'Eine richtige Bearbeitungsansicht für den Shop-Admin.']
		],
		endTitle: 'Komm vorbei und frag nach etwas.'
	},
	error: {
		notFoundMeta: 'Nicht gefunden',
		errorMeta: 'Etwas ist schiefgelaufen',
		notFound: 'Diesen Gang gibt es im Grundriss nicht.',
		error: 'Etwas ist aus dem Regal gefallen.',
		notFoundLede: 'Die gesuchte Seite wurde verschoben oder hat nie existiert.',
		back: 'Zurück zum Anfang',
		seeAisles: 'Alle Gänge ansehen'
	},
	lang: { offer: 'Auf Deutsch anzeigen', menu: 'Sprache', choose: 'Sprache wählen', detected: 'Passend zu deinem Standort' },
	aisleNames: {
		beauty: 'Beauty',
		fragrances: 'Düfte',
		furniture: 'Möbel',
		groceries: 'Lebensmittel',
		'home-decoration': 'Wohndeko',
		'kitchen-accessories': 'Küchenzubehör',
		laptops: 'Laptops',
		'mens-shirts': 'Herrenhemden',
		'mens-shoes': 'Herrenschuhe',
		'mens-watches': 'Herrenuhren',
		'mobile-accessories': 'Handyzubehör',
		motorcycle: 'Motorräder',
		'skin-care': 'Hautpflege',
		smartphones: 'Smartphones',
		'sports-accessories': 'Sportzubehör',
		sunglasses: 'Sonnenbrillen',
		tablets: 'Tablets',
		tops: 'Oberteile',
		vehicle: 'Fahrzeuge',
		'womens-bags': 'Damentaschen',
		'womens-dresses': 'Damenkleider',
		'womens-jewellery': 'Damenschmuck',
		'womens-shoes': 'Damenschuhe',
		'womens-watches': 'Damenuhren'
	}
};

export default de;
