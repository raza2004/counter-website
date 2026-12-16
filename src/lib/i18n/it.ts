import type { Dict } from './en';

const it: Dict = {
	meta: {
		homeTitle: 'Counter · Tutto ciò che vuoi, in orbita',
		homeDesc: (n, a) =>
			`Counter è un emporio con cui puoi parlare. ${n} prodotti in ${a} corsie, ricerca in parole semplici, un assistente agli acquisti e consigli privati.`
	},
	nav: {
		home: 'Home',
		aisles: 'Corsie',
		story: 'Storia',
		open: 'Apri il negozio',
		menuOpen: 'Apri il menu',
		menuClose: 'Chiudi il menu',
		tagline: 'Un emporio con cui puoi parlare.',
		brandHome: 'Counter, home',
		skip: 'Vai al contenuto'
	},
	cursor: { find: 'Trova', try: 'Prova', shop: 'Compra', drag: 'Trascina', view: 'Vedi', open: 'Apri' },
	preloader: { stocking: (n) => `Riempiamo ${n} prodotti` },
	footer: {
		open: 'Aperto tutti i giorni, tutto il giorno',
		lead: (n, a, t) => `${n} prodotti in ${a} corsie. Spedizione gratuita da ${t}.`,
		inStore: 'In negozio',
		onSite: 'Su questo sito',
		shopAll: 'Vedi tutto',
		markdowns: 'Ribassi più grandi',
		bestRated: 'Più votati',
		gift: 'Chiedi un’idea regalo',
		copy: (y) => `© ${y} Counter. Dati del catalogo dall’API prodotti DummyJSON.`,
		top: 'Torna su'
	},
	prompts: ['regalo per la mamma sotto i $60', 'portatili più votati', 'scarpe da corsa uomo', 'skincare sotto i $20', 'profumo per lui sotto gli $80'],
	hero: {
		eyebrow: (n, a) => `Emporio · ${n} prodotti · ${a} corsie`,
		title: 'Tutto ciò che vuoi, in',
		accent: 'orbita.',
		lede: 'Descrivi ciò che ti serve come lo diresti a voce. Budget, per chi, che qualità. Al resto pensa il bancone.',
		askLabel: 'Descrivi cosa cerchi',
		find: 'Trova',
		tryAsking: 'Prova a chiedere',
		kbd: 'apre la ricerca ovunque nel negozio',
		delivery: 'Spedizione gratuita da $75 · Pagamento alla consegna'
	},
	mani: {
		eyebrow: 'Cos’è Counter',
		text: (n, a) =>
			`Counter è un piccolo emporio online. Dal mascara alla moto, ${n} articoli in ${a} corsie, con prezzi chiari e lo sconto in bella vista. Non serve rovistare.`,
		em: 'Gli parli.',
		searching: 'Cercare',
		searchingBody: 'Budget, voti e destinatario, letti direttamente da una frase.',
		recommending: 'Consigliare',
		recommendingBody: 'Calcolato sul tuo dispositivo da ciò che guardi. Mai inviato altrove.',
		paying: 'Pagare',
		payingBody: 'Pagamento alla consegna, con prezzi ricontrollati sul server.'
	},
	story: {
		eyebrow: 'Come funziona il bancone',
		aria: 'Come funziona Counter',
		chapters: [
			{ label: 'Chiedi', title: 'Chiedi con parole tue.', body: 'Scrivilo come lo diresti. Il bancone coglie budget, destinatario e livello che cerchi, e ti mostra esattamente cosa ha capito.' },
			{ label: 'Chat', title: 'Un commesso che risponde.', body: 'Parlane con l’assistente. Risponde con prodotti veri dagli scaffali, che finiscono nel carrello senza lasciare la chat.' },
			{ label: 'Privato', title: 'Scelto per te, solo per te.', body: 'I consigli nascono da ciò che guardi su questo dispositivo, e il più recente conta di più. Nulla viene inviato al server.' },
			{ label: 'Confronta', title: 'Quattro sul bancone insieme.', body: 'Metti fino a quattro prodotti fianco a fianco. Miglior prezzo, voto e disponibilità vengono evidenziati, e la scelta viene da sé.' },
			{ label: 'Installa', title: 'Il negozio in tasca.', body: 'Installa Counter nella schermata Home. Le pagine già visitate funzionano anche senza connessione.' }
		],
		sentence: [{ t: 'profumo', chip: 0 }, { t: ' ' }, { t: 'per lui', chip: 1 }, { t: ' ' }, { t: 'sotto gli $80', chip: 2 }, { t: ', ' }, { t: 'più votato', chip: 3 }],
		chips: ['Profumi', 'Per lui', 'Sotto $80', 'Più votati'],
		understood: 'Capito',
		dadAsk: 'Qualcosa per il compleanno di papà, non troppo caro.',
		reply: 'Qualche idea sotto i $100:',
		viewed: 'Visti di recente, su questo dispositivo',
		viewedNote: 'Le visite recenti contano di più. Nulla lascia il tuo browser.',
		bestPrice: 'Miglior prezzo',
		keys: 'trova qualsiasi cosa, da qualsiasi punto del negozio',
		installable: 'Installabile nella schermata Home',
		offline: 'Offline: catalogo e immagini già viste restano disponibili',
		browseAll: (a) => `Sfoglia tutte le ${a} corsie nel negozio`
	},
	tt: {
		aria: 'Tutte le corsie',
		eyebrow: 'Fai un giro tra le corsie',
		title: (a) => `${a} corsie su un solo`,
		accent: 'giradischi.',
		note: 'Trascina per girare. Tocca una carta per portarla davanti.',
		items: (n) => `${n} articoli`,
		from: (p) => `da ${p}`,
		shop: (name) => `Vedi ${name}`,
		prev: 'Corsia precedente',
		next: 'Corsia successiva'
	},
	deals: {
		aria: 'Ribassi più grandi',
		eyebrow: 'Ribassi',
		title: (p) => `Fino al ${p}% in meno,`,
		accent: 'detto chiaro.',
		lede: 'I ribassi più grandi del negozio in questo momento. Prezzo vecchio, prezzo nuovo e la differenza, niente nascosto in piccolo.',
		all: 'Tutte le offerte',
		endLabel: 'Ordinate per sconto',
		endTitle: 'Tutti i ribassi del negozio'
	},
	receipt: {
		aria: 'I prezzi e lo scontrino',
		eyebrow: 'Lo scontrino',
		title: 'Prezzi chiari.',
		accent: 'Il risparmio stampato in alto.',
		lede: 'Ogni prodotto mostra lo sconto prima ancora di aprirlo. Il carrello si legge come uno scontrino: cosa paghi, quanto hai risparmiato e quanto manca alla spedizione gratuita.',
		freeAt: (p) => `Spedizione gratuita da ${p}`,
		unlocked: 'Spedizione gratuita sbloccata',
		nothing: 'Nessun costo di spedizione.',
		toGo: (left, flat) => `mancano ${left} · altrimenti ${flat} fissi`,
		cta: 'Vedi i ribassi più grandi di oggi',
		tagline: 'Un emporio online',
		items: (n) => `Articoli (${n})`,
		was: (p, d) => `prima ${p} · −${d}%`,
		saved: 'Risparmiato',
		delivery: 'Spedizione',
		free: 'GRATIS',
		total: 'TOTALE',
		paid: 'Pagato alla consegna · contanti',
		thanks: 'Grazie. A presto.'
	},
	finale: {
		eyebrow: 'Entra pure',
		title: 'Il bancone è',
		accent: 'aperto.',
		lede: (n, a) => `${n} prodotti in ${a} corsie, e qualcuno al bancone che capisce cosa intendi.`,
		ask: '«Un pensierino sotto i $30»'
	},
	aisles: {
		metaTitle: 'Corsie · Counter',
		metaDesc: (a, n) => `Tutte le ${a} corsie di Counter, dalla bellezza e la spesa ai portatili e alle moto. ${n} prodotti con prezzi chiari.`,
		eyebrow: 'La pianta del negozio',
		title: 'Ogni corsia,',
		accent: 'su un solo piano.',
		lede: (n, a) => `${n} prodotti in ${a} corsie. Scegline una e il negozio si apre su quello scaffale, ordinato e pronto.`,
		filterLabel: 'Filtra le corsie per reparto',
		everything: 'Tutto'
	},
	depts: { tech: 'Tecnologia', wear: 'Moda', care: 'Cura', home: 'Casa', move: 'In movimento' },
	about: {
		metaTitle: 'Storia · Counter',
		metaDesc: 'Come funziona Counter: un emporio che capisce le parole semplici, tiene privata la tua navigazione e mostra i prezzi con chiarezza.',
		eyebrow: 'Sul negozio',
		title: 'Un negozio che parla come un',
		accent: 'bottegaio.',
		lede: (n, a) =>
			`Counter è un piccolo emporio online. ${n} prodotti in ${a} corsie, dal mascara alla moto, con prezzi chiari e lo sconto in bella vista. Queste sono le regole su cui si basa.`,
		rulesEyebrow: 'Regole della casa',
		rulesTitle: 'Sei cose che il bancone fa sempre.',
		principles: [
			{ title: 'Dillo, non filtrare.', body: 'Budget, voto, per chi e cosa vuoi («il più economico», «il più votato», «offerte») vengono letti da una sola frase e mostrati come etichette, così vedi cosa è stato capito e puoi cambiarlo.' },
			{ title: 'Prezzi affidabili.', body: 'A ogni ordine prezzi e disponibilità vengono ricalcolati sul server, e la merce viene riservata in un solo passaggio. Quello che c’è sullo scontrino è quello che paghi.' },
			{ title: 'La tua navigazione è tua.', body: '«Scelto per te» e «Visti di recente» nascono nel tuo browser da ciò che guardi, con le visite vecchie che contano meno. Nulla viene inviato al server.' },
			{ title: 'Ogni vista è un link.', body: 'Ogni filtro del negozio sta nella barra degli indirizzi. Manda un link e l’altra persona vedrà esattamente lo scaffale che stavi guardando.' },
			{ title: 'Funziona anche senza campo.', body: 'Installa Counter nella schermata Home. Il catalogo e le immagini già viste restano disponibili offline.' },
			{ title: 'Tranquillo di natura.', body: 'Modalità scura, transizioni morbide tra prodotti e pagine, e una versione più calma per chi preferisce meno movimento.' }
		],
		ttEyebrow: 'Dal mascara alla moto',
		ttTitle: 'Ogni corsia a',
		ttAccent: 'portata di mano.',
		ttNote: 'Fallo girare. La corsia rivolta verso di te apre direttamente il suo scaffale nel negozio.',
		underEyebrow: 'Sotto il bancone',
		underTitle: 'Di cosa è fatto.',
		spec: [
			['Negozio', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Server', 'Express e MongoDB'],
			['Account', 'Password cifrate con bcrypt, sessioni in cookie httpOnly'],
			['Ricerca', 'Un parser e un assistente basati su regole, senza servizi di IA a pagamento'],
			['Catalogo', (n, a) => `${n} prodotti in ${a} categorie, dall’API prodotti DummyJSON`],
			['Pagamento', 'Pagamento alla consegna'],
			['Questo sito', 'SvelteKit, three.js, GSAP e Lenis']
		],
		nextEyebrow: 'Sul banco di lavoro',
		next: [
			['Pagamento con carta', 'Stripe alla cassa, accanto al pagamento alla consegna.'],
			['Gestione ordini', 'Aggiornamenti di stato degli ordini, dal pannello admin.'],
			['Modifica prodotti', 'Una vera schermata di modifica per l’admin del negozio.']
		],
		endTitle: 'Passa e chiedi qualcosa.'
	},
	error: {
		notFoundMeta: 'Non trovato',
		errorMeta: 'Qualcosa è andato storto',
		notFound: 'Questa corsia non è nella pianta.',
		error: 'Qualcosa è caduto dallo scaffale.',
		notFoundLede: 'La pagina che cercavi è stata spostata o non è mai esistita.',
		back: 'Torna all’ingresso',
		seeAisles: 'Vedi tutte le corsie'
	},
	lang: { offer: 'Mostra in italiano', menu: 'Lingua', choose: 'Scegli una lingua', detected: 'In base alla tua posizione' },
	aisleNames: {
		beauty: 'Bellezza',
		fragrances: 'Profumi',
		furniture: 'Arredamento',
		groceries: 'Alimentari',
		'home-decoration': 'Decorazioni casa',
		'kitchen-accessories': 'Cucina',
		laptops: 'Portatili',
		'mens-shirts': 'Camicie uomo',
		'mens-shoes': 'Scarpe uomo',
		'mens-watches': 'Orologi uomo',
		'mobile-accessories': 'Accessori smartphone',
		motorcycle: 'Moto',
		'skin-care': 'Cura della pelle',
		smartphones: 'Smartphone',
		'sports-accessories': 'Accessori sportivi',
		sunglasses: 'Occhiali da sole',
		tablets: 'Tablet',
		tops: 'Top',
		vehicle: 'Veicoli',
		'womens-bags': 'Borse donna',
		'womens-dresses': 'Abiti donna',
		'womens-jewellery': 'Gioielli donna',
		'womens-shoes': 'Scarpe donna',
		'womens-watches': 'Orologi donna'
	}
};

export default it;
