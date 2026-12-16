import type { Dict } from './en';

const pl: Dict = {
	meta: {
		homeTitle: 'Counter · Wszystko, czego chcesz, na orbicie',
		homeDesc: (n, a) =>
			`Counter to sklep ze wszystkim, z którym można porozmawiać. ${n} produktów w ${a} alejkach, wyszukiwanie zwykłymi słowami, asystent zakupów i prywatne rekomendacje.`
	},
	nav: {
		home: 'Start',
		aisles: 'Alejki',
		story: 'O nas',
		open: 'Otwórz sklep',
		menuOpen: 'Otwórz menu',
		menuClose: 'Zamknij menu',
		tagline: 'Sklep ze wszystkim, z którym można porozmawiać.',
		brandHome: 'Counter, strona główna',
		skip: 'Przejdź do treści'
	},
	cursor: { find: 'Szukaj', try: 'Wypróbuj', shop: 'Kup', drag: 'Przeciągnij', view: 'Zobacz', open: 'Otwórz' },
	preloader: { stocking: (n) => `Układamy ${n} produktów` },
	footer: {
		open: 'Otwarte codziennie, cały dzień',
		lead: (n, a, t) => `${n} produktów w ${a} alejkach. Darmowa dostawa od ${t}.`,
		inStore: 'W sklepie',
		onSite: 'Na tej stronie',
		shopAll: 'Zobacz wszystko',
		markdowns: 'Największe obniżki',
		bestRated: 'Najlepiej oceniane',
		gift: 'Zapytaj o pomysł na prezent',
		copy: (y) => `© ${y} Counter. Dane katalogu z API produktów DummyJSON.`,
		top: 'Do góry'
	},
	prompts: ['prezent dla mamy do $60', 'najlepiej oceniane laptopy', 'męskie buty do biegania', 'pielęgnacja skóry do $20', 'perfumy dla niego do $80'],
	hero: {
		eyebrow: (n, a) => `Sklep ze wszystkim · ${n} produktów · ${a} alejki`,
		title: 'Wszystko, czego chcesz, na',
		accent: 'orbicie.',
		lede: 'Opisz, czego potrzebujesz, tak jak powiedziałbyś to na głos. Budżet, dla kogo, jaka jakość. Szukaniem zajmie się lada.',
		askLabel: 'Opisz, czego szukasz',
		find: 'Szukaj',
		tryAsking: 'Zapytaj na przykład',
		kbd: 'otwiera wyszukiwanie w dowolnym miejscu sklepu',
		delivery: 'Darmowa dostawa od $75 · Płatność przy odbiorze'
	},
	mani: {
		eyebrow: 'Czym jest Counter',
		text: (n, a) =>
			`Counter to mały sklep ze wszystkim w sieci. Od tuszu do rzęs po motocykl, ${n} rzeczy w ${a} alejkach, z jasnymi cenami i rabatem na wierzchu. Nie trzeba przekopywać półek.`,
		em: 'Po prostu z nim rozmawiasz.',
		searching: 'Szukanie',
		searchingBody: 'Budżet, oceny i dla kogo, odczytane prosto z jednego zdania.',
		recommending: 'Polecanie',
		recommendingBody: 'Liczone na twoim urządzeniu z tego, co oglądasz. Nigdzie nie wysyłane.',
		paying: 'Płacenie',
		payingBody: 'Płatność przy odbiorze, a ceny są ponownie sprawdzane na serwerze.'
	},
	story: {
		eyebrow: 'Jak działa lada',
		aria: 'Jak działa Counter',
		chapters: [
			{ label: 'Zapytaj', title: 'Pytaj zwykłymi słowami.', body: 'Napisz to tak, jak byś powiedział. Lada wyłapie budżet, odbiorcę i oczekiwany poziom, a potem pokaże dokładnie, co zrozumiała.' },
			{ label: 'Czat', title: 'Sprzedawca, który odpowiada.', body: 'Omów to z asystentem. Odpowiada prawdziwymi produktami z półek, które trafiają do koszyka bez wychodzenia z czatu.' },
			{ label: 'Prywatnie', title: 'Wybrane dla ciebie, tylko dla ciebie.', body: 'Rekomendacje powstają z tego, co oglądasz na tym urządzeniu, a najnowsze liczy się najbardziej. Nic nie trafia na serwer.' },
			{ label: 'Porównaj', title: 'Cztery na ladzie naraz.', body: 'Ustaw do czterech produktów obok siebie. Najlepsza cena, ocena i stan magazynu są zaznaczone, a wybór robi się sam.' },
			{ label: 'Zainstaluj', title: 'Sklep w kieszeni.', body: 'Zainstaluj Counter na ekranie głównym. Odwiedzone strony działają dalej, gdy zniknie zasięg.' }
		],
		sentence: [{ t: 'perfumy', chip: 0 }, { t: ' ' }, { t: 'dla niego', chip: 1 }, { t: ' ' }, { t: 'do $80', chip: 2 }, { t: ', ' }, { t: 'najlepiej oceniane', chip: 3 }],
		chips: ['Perfumy', 'Dla niego', 'Do $80', 'Najlepiej oceniane'],
		understood: 'Zrozumiano',
		dadAsk: 'Coś na urodziny taty, nie za drogo.',
		reply: 'Kilka pomysłów do $100:',
		viewed: 'Ostatnio oglądane, na tym urządzeniu',
		viewedNote: 'Nowsze wizyty liczą się bardziej. Nic nie opuszcza przeglądarki.',
		bestPrice: 'Najlepsza cena',
		keys: 'znajduje wszystko, z każdego miejsca sklepu',
		installable: 'Do zainstalowania na ekranie głównym',
		offline: 'Offline: katalog i obejrzane zdjęcia zostają dostępne',
		browseAll: (a) => `Przeglądaj wszystkie ${a} alejki w sklepie`
	},
	tt: {
		aria: 'Wszystkie alejki',
		eyebrow: 'Przejdź się alejkami',
		title: (a) => `${a} alejki na jednym`,
		accent: 'gramofonie.',
		note: 'Przeciągnij, aby obrócić. Dotknij karty, aby wysunąć ją do przodu.',
		items: (n) => `${n} produktów`,
		from: (p) => `od ${p}`,
		shop: (name) => `Zobacz: ${name}`,
		prev: 'Poprzednia alejka',
		next: 'Następna alejka'
	},
	deals: {
		aria: 'Największe obniżki',
		eyebrow: 'Obniżki',
		title: (p) => `Do ${p}% taniej,`,
		accent: 'bez owijania.',
		lede: 'Największe obniżki w sklepie w tej chwili. Stara cena, nowa cena i różnica, nic ukrytego drobnym drukiem.',
		all: 'Wszystkie okazje',
		endLabel: 'Według rabatu',
		endTitle: 'Każda obniżka w sklepie'
	},
	receipt: {
		aria: 'Ceny i paragon',
		eyebrow: 'Paragon',
		title: 'Jasne ceny.',
		accent: 'Oszczędność na samej górze.',
		lede: 'Każdy produkt pokazuje rabat, zanim go otworzysz. Koszyk czyta się jak paragon: ile płacisz, ile oszczędziłeś i ile brakuje do darmowej dostawy.',
		freeAt: (p) => `Darmowa dostawa od ${p}`,
		unlocked: 'Darmowa dostawa odblokowana',
		nothing: 'Bez opłaty za dostawę.',
		toGo: (left, flat) => `brakuje ${left} · inaczej ${flat} ryczałtem`,
		cta: 'Zobacz dzisiejsze największe obniżki',
		tagline: 'Sklep ze wszystkim w sieci',
		items: (n) => `Produkty (${n})`,
		was: (p, d) => `było ${p} · −${d}%`,
		saved: 'Zaoszczędzone',
		delivery: 'Dostawa',
		free: 'GRATIS',
		total: 'RAZEM',
		paid: 'Płatność przy odbiorze · gotówka',
		thanks: 'Dziękujemy. Do zobaczenia.'
	},
	finale: {
		eyebrow: 'Wejdź',
		title: 'Lada jest',
		accent: 'otwarta.',
		lede: (n, a) => `${n} produktów w ${a} alejkach i ktoś za ladą, kto rozumie, o co ci chodzi.`,
		ask: '„Coś miłego do $30”'
	},
	aisles: {
		metaTitle: 'Alejki · Counter',
		metaDesc: (a, n) => `Wszystkie ${a} alejki w Counter, od kosmetyków i spożywki po laptopy i motocykle. ${n} produktów z jasnymi cenami.`,
		eyebrow: 'Plan sklepu',
		title: 'Każda alejka,',
		accent: 'na jednym piętrze.',
		lede: (n, a) => `${n} produktów w ${a} alejkach. Wybierz jedną, a sklep otworzy się przy tej półce, posortowany i gotowy.`,
		filterLabel: 'Filtruj alejki według działu',
		everything: 'Wszystko'
	},
	depts: { tech: 'Technika', wear: 'Moda', care: 'Pielęgnacja', home: 'Dom', move: 'W drodze' },
	about: {
		metaTitle: 'O nas · Counter',
		metaDesc: 'Jak działa Counter: sklep ze wszystkim, który rozumie zwykły język, chroni prywatność przeglądania i jasno pokazuje ceny.',
		eyebrow: 'O sklepie',
		title: 'Sklep, który mówi jak',
		accent: 'sklepikarz.',
		lede: (n, a) =>
			`Counter to mały sklep ze wszystkim w sieci. ${n} produktów w ${a} alejkach, od tuszu do rzęs po motocykl, z jasnymi cenami i rabatem na wierzchu. Oto zasady, na których stoi.`,
		rulesEyebrow: 'Zasady domu',
		rulesTitle: 'Sześć rzeczy, które lada robi zawsze.',
		principles: [
			{ title: 'Powiedz, nie filtruj.', body: 'Budżet, ocena, dla kogo i czego chcesz („najtańsze”, „najlepiej oceniane”, „promocje”) są odczytywane z jednego zdania i pokazywane jako etykiety, żebyś widział, co zrozumiano, i mógł to zmienić.' },
			{ title: 'Ceny, którym można ufać.', body: 'Przy każdym zamówieniu ceny i stany są przeliczane na serwerze, a towar rezerwowany w jednym kroku. Co jest na paragonie, za to płacisz.' },
			{ title: 'Twoje przeglądanie jest twoje.', body: '„Wybrane dla ciebie” i „Ostatnio oglądane” powstają w przeglądarce z tego, co oglądasz, a starsze wizyty liczą się mniej. Nic nie trafia na serwer.' },
			{ title: 'Każdy widok to link.', body: 'Każdy filtr w sklepie jest w pasku adresu. Wyślij link, a druga osoba zobaczy dokładnie tę półkę, którą oglądałeś.' },
			{ title: 'Działa bez zasięgu.', body: 'Zainstaluj Counter na ekranie głównym. Katalog i zdjęcia, które już widziałeś, zostają dostępne offline.' },
			{ title: 'Spokojny z założenia.', body: 'Tryb ciemny, łagodne przejścia między produktami i stronami oraz spokojniejsza wersja dla tych, którzy wolą mniej ruchu.' }
		],
		ttEyebrow: 'Od tuszu do rzęs po motocykl',
		ttTitle: 'Każda alejka w',
		ttAccent: 'zasięgu ręki.',
		ttNote: 'Zakręć. Alejka zwrócona do ciebie otwiera swoją półkę prosto w sklepie.',
		underEyebrow: 'Pod ladą',
		underTitle: 'Z czego jest zbudowany.',
		spec: [
			['Sklep', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Serwer', 'Express i MongoDB'],
			['Konta', 'Hasła hashowane bcrypt, sesje w ciasteczkach httpOnly'],
			['Wyszukiwanie', 'Parser i asystent oparte na regułach, bez płatnej usługi AI'],
			['Katalog', (n, a) => `${n} produktów w ${a} kategoriach, z API produktów DummyJSON`],
			['Płatność', 'Płatność przy odbiorze'],
			['Ta strona', 'SvelteKit, three.js, GSAP i Lenis']
		],
		nextEyebrow: 'Na warsztacie',
		next: [
			['Płatność kartą', 'Stripe przy kasie, obok płatności przy odbiorze.'],
			['Obsługa zamówień', 'Aktualizacje statusu zamówień z panelu administratora.'],
			['Edycja produktów', 'Prawdziwy ekran edycji dla administratora sklepu.']
		],
		endTitle: 'Wpadnij i o coś zapytaj.'
	},
	error: {
		notFoundMeta: 'Nie znaleziono',
		errorMeta: 'Coś poszło nie tak',
		notFound: 'Tej alejki nie ma na planie.',
		error: 'Coś spadło z półki.',
		notFoundLede: 'Strona, której szukasz, została przeniesiona albo nigdy nie istniała.',
		back: 'Wróć do wejścia',
		seeAisles: 'Zobacz wszystkie alejki'
	},
	lang: { offer: 'Pokaż po polsku', menu: 'Język', choose: 'Wybierz język', detected: 'Na podstawie twojej lokalizacji' },
	aisleNames: {
		beauty: 'Uroda',
		fragrances: 'Perfumy',
		furniture: 'Meble',
		groceries: 'Spożywcze',
		'home-decoration': 'Dekoracje',
		'kitchen-accessories': 'Kuchnia',
		laptops: 'Laptopy',
		'mens-shirts': 'Koszule męskie',
		'mens-shoes': 'Buty męskie',
		'mens-watches': 'Zegarki męskie',
		'mobile-accessories': 'Akcesoria do telefonów',
		motorcycle: 'Motocykle',
		'skin-care': 'Pielęgnacja skóry',
		smartphones: 'Smartfony',
		'sports-accessories': 'Akcesoria sportowe',
		sunglasses: 'Okulary przeciwsłoneczne',
		tablets: 'Tablety',
		tops: 'Topy',
		vehicle: 'Pojazdy',
		'womens-bags': 'Torebki',
		'womens-dresses': 'Sukienki',
		'womens-jewellery': 'Biżuteria',
		'womens-shoes': 'Buty damskie',
		'womens-watches': 'Zegarki damskie'
	}
};

export default pl;
