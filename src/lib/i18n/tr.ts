import type { Dict } from './en';

const tr: Dict = {
	meta: {
		homeTitle: 'Counter · İstediğin her şey, yörüngede',
		homeDesc: (n, a) =>
			`Counter, konuşabildiğin bir her şeyin mağazası. ${a} reyonda ${n} ürün, gündelik dille arama, bir alışveriş asistanı ve gizli öneriler.`
	},
	nav: {
		home: 'Ana sayfa',
		aisles: 'Reyonlar',
		story: 'Hikâye',
		open: 'Mağazayı aç',
		menuOpen: 'Menüyü aç',
		menuClose: 'Menüyü kapat',
		tagline: 'Konuşabildiğin bir mağaza.',
		brandHome: 'Counter, ana sayfa',
		skip: 'İçeriğe geç'
	},
	cursor: { find: 'Bul', try: 'Dene', shop: 'Alışveriş', drag: 'Sürükle', view: 'Gör', open: 'Aç' },
	preloader: { stocking: (n) => `${n} ürün raflara diziliyor` },
	footer: {
		open: 'Her gün açık, gün boyu',
		lead: (n, a, t) => `${a} reyonda ${n} ürün. ${t} üzeri ücretsiz teslimat.`,
		inStore: 'Mağazada',
		onSite: 'Bu sitede',
		shopAll: 'Tümüne göz at',
		markdowns: 'En büyük indirimler',
		bestRated: 'En çok beğenilenler',
		gift: 'Hediye fikri iste',
		copy: (y) => `© ${y} Counter. Katalog verileri DummyJSON ürün API’sinden.`,
		top: 'Başa dön'
	},
	prompts: ['annem için $60 altı hediye', 'en çok beğenilen dizüstüler', 'erkek koşu ayakkabısı', '$20 altı cilt bakımı', 'onun için $80 altı parfüm'],
	hero: {
		eyebrow: (n, a) => `Her şeyin mağazası · ${n} ürün · ${a} reyon`,
		title: 'İstediğin her şey,',
		accent: 'yörüngede.',
		lede: 'Neye ihtiyacın varsa sesli söyler gibi anlat. Bütçe, kimin için, ne kadar iyi. Aramayı tezgâh halleder.',
		askLabel: 'Ne aradığını anlat',
		find: 'Bul',
		tryAsking: 'Şunu sormayı dene',
		kbd: 'mağazanın her yerinde aramayı açar',
		delivery: '$75 üzeri ücretsiz teslimat · Kapıda ödeme'
	},
	mani: {
		eyebrow: 'Counter nedir',
		text: (n, a) =>
			`Counter, internette küçük bir her şeyin mağazası. Maskaradan motosiklete, ${a} reyonda ${n} ürün, net fiyatlar ve indirim en önde. Rafları karıştırmana gerek yok.`,
		em: 'Onunla konuşursun.',
		searching: 'Arama',
		searchingBody: 'Bütçe, puanlar ve kimin için, tek bir cümleden okunur.',
		recommending: 'Öneri',
		recommendingBody: 'Baktıklarından senin cihazında hesaplanır. Hiçbir yere gönderilmez.',
		paying: 'Ödeme',
		payingBody: 'Kapıda ödeme, fiyatlar sunucuda yeniden kontrol edilir.'
	},
	story: {
		eyebrow: 'Tezgâh nasıl çalışır',
		aria: 'Counter nasıl çalışır',
		chapters: [
			{ label: 'Sor', title: 'Kendi kelimelerinle sor.', body: 'Nasıl söylüyorsan öyle yaz. Tezgâh bütçeyi, kimin için olduğunu ve istediğin seviyeyi çıkarır, neyi anladığını sana tam olarak gösterir.' },
			{ label: 'Sohbet', title: 'Cevap veren bir satıcı.', body: 'Asistanla konuş. Raflardaki gerçek ürünlerle cevap verir, bunlar sohbetten çıkmadan sepetine girer.' },
			{ label: 'Gizli', title: 'Senin için seçildi, sadece sana.', body: 'Öneriler bu cihazda baktıklarından gelir, en yeniler daha çok sayılır. Hiçbiri sunucuya gitmez.' },
			{ label: 'Karşılaştır', title: 'Tezgâhta aynı anda dört ürün.', body: 'Dört ürüne kadar yan yana koy. En iyi fiyat, puan ve stok işaretlenir, seçim kendiliğinden belli olur.' },
			{ label: 'Yükle', title: 'Mağaza cebinde.', body: 'Counter’ı ana ekranına yükle. Daha önce açtığın sayfalar bağlantı kopsa da çalışmaya devam eder.' }
		],
		sentence: [{ t: 'onun için', chip: 1 }, { t: ' ' }, { t: '$80 altı', chip: 2 }, { t: ', ' }, { t: 'en beğenilen', chip: 3 }, { t: ' ' }, { t: 'parfüm', chip: 0 }],
		chips: ['Parfümler', 'Onun için', '$80 altı', 'En beğenilen'],
		understood: 'Anlaşıldı',
		dadAsk: 'Babamın doğum günü için bir şey, çok pahalı olmasın.',
		reply: '$100 altı birkaç fikir:',
		viewed: 'Son bakılanlar, bu cihazda',
		viewedNote: 'Yeni bakılanlar daha çok sayılır. Hiçbir şey tarayıcından çıkmaz.',
		bestPrice: 'En iyi fiyat',
		keys: 'mağazanın her yerinden her şeyi bulur',
		installable: 'Ana ekrana yüklenebilir',
		offline: 'Çevrimdışı: katalog ve görülen görseller açık kalır',
		browseAll: (a) => `Mağazadaki ${a} reyonun hepsine göz at`
	},
	tt: {
		aria: 'Tüm reyonlar',
		eyebrow: 'Reyonları gez',
		title: (a) => `${a} reyon tek bir`,
		accent: 'pikapta.',
		note: 'Döndürmek için sürükle. Öne getirmek için bir karta dokun.',
		items: (n) => `${n} ürün`,
		from: (p) => `${p} itibaren`,
		shop: (name) => `${name} reyonuna git`,
		prev: 'Önceki reyon',
		next: 'Sonraki reyon'
	},
	deals: {
		aria: 'En büyük indirimler',
		eyebrow: 'İndirimler',
		title: (p) => `%${p}’ye varan indirim,`,
		accent: 'açık açık.',
		lede: 'Şu an mağazadaki en büyük indirimler. Eski fiyat, yeni fiyat ve aradaki fark, küçük yazıda saklı hiçbir şey yok.',
		all: 'Tüm fırsatlar',
		endLabel: 'İndirime göre sıralı',
		endTitle: 'Mağazadaki tüm indirimler'
	},
	receipt: {
		aria: 'Fiyatlar ve fiş',
		eyebrow: 'Fiş',
		title: 'Net fiyatlar.',
		accent: 'Tasarruf en üstte.',
		lede: 'Her ürün, açmadan önce indirimini gösterir. Sepetin bir fiş gibi okunur: ne ödüyorsun, ne kadar kazandın ve ücretsiz teslimata ne kaldı.',
		freeAt: (p) => `${p} üzeri ücretsiz teslimat`,
		unlocked: 'Ücretsiz teslimat açıldı',
		nothing: 'Teslimat ücreti yok.',
		toGo: (left, flat) => `${left} kaldı · yoksa sabit ${flat}`,
		cta: 'Bugünün en büyük indirimleri',
		tagline: 'İnternette bir her şeyin mağazası',
		items: (n) => `Ürünler (${n})`,
		was: (p, d) => `önce ${p} · −%${d}`,
		saved: 'Kazancın',
		delivery: 'Teslimat',
		free: 'ÜCRETSİZ',
		total: 'TOPLAM',
		paid: 'Kapıda ödendi · nakit',
		thanks: 'Teşekkürler. Yine bekleriz.'
	},
	finale: {
		eyebrow: 'Buyur gel',
		title: 'Tezgâh',
		accent: 'açık.',
		lede: (n, a) => `${a} reyonda ${n} ürün ve tezgâhta ne demek istediğini anlayan biri.`,
		ask: '“$30 altı güzel bir şey”'
	},
	aisles: {
		metaTitle: 'Reyonlar · Counter',
		metaDesc: (a, n) => `Counter’daki ${a} reyonun hepsi, güzellik ve marketten dizüstülere ve motosikletlere. Net fiyatlı ${n} ürün.`,
		eyebrow: 'Mağaza planı',
		title: 'Her reyon,',
		accent: 'tek bir katta.',
		lede: (n, a) => `${a} reyonda ${n} ürün. Birini seç, mağaza o rafta sıralı ve hazır açılsın.`,
		filterLabel: 'Reyonları bölüme göre süz',
		everything: 'Hepsi'
	},
	depts: { tech: 'Teknoloji', wear: 'Giyim', care: 'Bakım', home: 'Ev', move: 'Yolda' },
	about: {
		metaTitle: 'Hikâye · Counter',
		metaDesc: 'Counter nasıl çalışır: gündelik dili anlayan, gezinmeni gizli tutan ve fiyatlarını açıkça gösteren bir her şeyin mağazası.',
		eyebrow: 'Mağaza hakkında',
		title: 'Bir esnaf gibi konuşan bir',
		accent: 'mağaza.',
		lede: (n, a) =>
			`Counter, internette küçük bir her şeyin mağazası. Maskaradan motosiklete, ${a} reyonda ${n} ürün, net fiyatlar ve indirim en önde. Üzerine kurulduğu kurallar bunlar.`,
		rulesEyebrow: 'Ev kuralları',
		rulesTitle: 'Tezgâhın her zaman yaptığı altı şey.',
		principles: [
			{ title: 'Filtreleme, söyle.', body: 'Bütçe, puan, kimin için ve ne istediğin (“en ucuz”, “en beğenilen”, “fırsatlar”) tek cümleden okunur ve etiket olarak gösterilir; neyin anlaşıldığını görür, değiştirebilirsin.' },
			{ title: 'Güvenilir fiyatlar.', body: 'Her siparişte fiyat ve stok sunucuda yeniden hesaplanır, stok tek adımda ayrılır. Fişte ne yazıyorsa onu ödersin.' },
			{ title: 'Gezinmen sana ait.', body: '“Senin için seçildi” ve “Son bakılanlar” baktıklarından tarayıcında oluşturulur, eski ziyaretler daha az sayılır. Hiçbiri sunucuya gitmez.' },
			{ title: 'Her görünüm bir bağlantı.', body: 'Mağazadaki her filtre adres çubuğunda durur. Bir bağlantı gönder, karşı taraf baktığın rafın aynısını görsün.' },
			{ title: 'Çekmeyen yerde de çalışır.', body: 'Counter’ı ana ekranına yükle. Daha önce gördüğün katalog ve görseller çevrimdışı da açık kalır.' },
			{ title: 'Varsayılan olarak sakin.', body: 'Karanlık mod, ürünler ve sayfalar arasında yumuşak geçişler ve daha az hareket isteyenler için daha sakin bir sürüm.' }
		],
		ttEyebrow: 'Maskaradan motosiklete',
		ttTitle: 'Her reyon',
		ttAccent: 'elinin altında.',
		ttNote: 'Bir çevir. Sana dönük reyon, mağazadaki rafını doğrudan açar.',
		underEyebrow: 'Tezgâhın altında',
		underTitle: 'Neyle yapıldı.',
		spec: [
			['Mağaza', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Sunucu', 'Express ve MongoDB'],
			['Hesaplar', 'bcrypt ile özetlenen şifreler, httpOnly çerezlerde oturumlar'],
			['Arama', 'Kural tabanlı bir ayrıştırıcı ve asistan, ücretli yapay zekâ hizmeti yok'],
			['Katalog', (n, a) => `${a} kategoride ${n} ürün, DummyJSON ürün API’sinden`],
			['Ödeme', 'Kapıda ödeme'],
			['Bu site', 'SvelteKit, three.js, GSAP ve Lenis']
		],
		nextEyebrow: 'Tezgâhta sırada',
		next: [
			['Kartla ödeme', 'Ödeme adımında Stripe, kapıda ödemenin yanında.'],
			['Sipariş yönetimi', 'Yönetim panelinden sipariş durumu güncellemeleri.'],
			['Ürün düzenleme', 'Mağaza yöneticisi için gerçek bir düzenleme ekranı.']
		],
		endTitle: 'Uğra ve bir şey sor.'
	},
	error: {
		notFoundMeta: 'Bulunamadı',
		errorMeta: 'Bir şeyler ters gitti',
		notFound: 'Bu reyon planda yok.',
		error: 'Raftan bir şey düştü.',
		notFoundLede: 'Aradığın sayfa taşınmış ya da hiç var olmamış.',
		back: 'Girişe dön',
		seeAisles: 'Tüm reyonları gör'
	},
	lang: { offer: 'Türkçe göster', menu: 'Dil', choose: 'Bir dil seç', detected: 'Konumuna göre seçildi' },
	aisleNames: {
		beauty: 'Güzellik',
		fragrances: 'Parfümler',
		furniture: 'Mobilya',
		groceries: 'Market',
		'home-decoration': 'Ev dekorasyonu',
		'kitchen-accessories': 'Mutfak',
		laptops: 'Dizüstü bilgisayarlar',
		'mens-shirts': 'Erkek gömlekleri',
		'mens-shoes': 'Erkek ayakkabıları',
		'mens-watches': 'Erkek saatleri',
		'mobile-accessories': 'Telefon aksesuarları',
		motorcycle: 'Motosikletler',
		'skin-care': 'Cilt bakımı',
		smartphones: 'Akıllı telefonlar',
		'sports-accessories': 'Spor aksesuarları',
		sunglasses: 'Güneş gözlükleri',
		tablets: 'Tabletler',
		tops: 'Üstler',
		vehicle: 'Araçlar',
		'womens-bags': 'Kadın çantaları',
		'womens-dresses': 'Elbiseler',
		'womens-jewellery': 'Takı',
		'womens-shoes': 'Kadın ayakkabıları',
		'womens-watches': 'Kadın saatleri'
	}
};

export default tr;
