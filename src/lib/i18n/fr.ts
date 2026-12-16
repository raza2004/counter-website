import type { Dict } from './en';

const fr: Dict = {
	meta: {
		homeTitle: 'Counter · Tout ce que vous voulez, en orbite',
		homeDesc: (n, a) =>
			`Counter est une épicerie générale à qui l’on peut parler. ${n} produits dans ${a} rayons, une recherche en langage courant, un assistant d’achat et des recommandations privées.`
	},
	nav: {
		home: 'Accueil',
		aisles: 'Rayons',
		story: 'Histoire',
		open: 'Ouvrir la boutique',
		menuOpen: 'Ouvrir le menu',
		menuClose: 'Fermer le menu',
		tagline: 'Une épicerie générale à qui l’on peut parler.',
		brandHome: 'Counter, accueil',
		skip: 'Aller au contenu'
	},
	cursor: { find: 'Trouver', try: 'Essayer', shop: 'Acheter', drag: 'Glisser', view: 'Voir', open: 'Ouvrir' },
	preloader: { stocking: (n) => `On remplit ${n} produits` },
	footer: {
		open: 'Ouvert tous les jours, toute la journée',
		lead: (n, a, t) => `${n} produits dans ${a} rayons. Livraison offerte dès ${t}.`,
		inStore: 'En boutique',
		onSite: 'Sur ce site',
		shopAll: 'Tout voir',
		markdowns: 'Plus grosses baisses',
		bestRated: 'Les mieux notés',
		gift: 'Demander une idée cadeau',
		copy: (y) => `© ${y} Counter. Données du catalogue issues de l’API produits DummyJSON.`,
		top: 'Haut de page'
	},
	prompts: ['cadeau pour maman à moins de $60', 'ordinateurs portables les mieux notés', 'chaussures de course homme', 'soins de la peau à moins de $20', 'parfum pour lui à moins de $80'],
	hero: {
		eyebrow: (n, a) => `Épicerie générale · ${n} produits · ${a} rayons`,
		title: 'Tout ce que vous voulez, en',
		accent: 'orbite.',
		lede: 'Décrivez ce qu’il vous faut comme vous le diriez à voix haute. Budget, pour qui, quel niveau de qualité. Le comptoir s’occupe de chercher.',
		askLabel: 'Décrivez ce que vous cherchez',
		find: 'Trouver',
		tryAsking: 'Essayez de demander',
		kbd: 'ouvre la recherche partout dans la boutique',
		delivery: 'Livraison offerte dès $75 · Paiement à la livraison'
	},
	mani: {
		eyebrow: 'Ce qu’est Counter',
		text: (n, a) =>
			`Counter est une petite épicerie générale en ligne. Du mascara à la moto, ${n} articles dans ${a} rayons, avec des prix clairs et la remise affichée d’emblée. Inutile de fouiller.`,
		em: 'Vous lui parlez.',
		searching: 'Recherche',
		searchingBody: 'Budget, notes et destinataire, lus directement dans une phrase.',
		recommending: 'Recommandations',
		recommendingBody: 'Calculées sur votre appareil à partir de ce que vous consultez. Jamais envoyées ailleurs.',
		paying: 'Paiement',
		payingBody: 'Paiement à la livraison, avec des prix revérifiés sur le serveur.'
	},
	story: {
		eyebrow: 'Comment fonctionne le comptoir',
		aria: 'Comment fonctionne Counter',
		chapters: [
			{ label: 'Demander', title: 'Demandez avec vos mots.', body: 'Écrivez comme vous parlez. Le comptoir repère le budget, le destinataire et le niveau attendu, puis vous montre exactement ce qu’il a compris.' },
			{ label: 'Discuter', title: 'Un commerçant qui répond.', body: 'Discutez-en avec l’assistant. Il répond avec de vrais produits en rayon, qui vont dans votre panier sans quitter la conversation.' },
			{ label: 'Privé', title: 'Choisi pour vous, gardé pour vous.', body: 'Les recommandations viennent de ce que vous consultez sur cet appareil, les visites récentes comptant davantage. Rien n’est envoyé au serveur.' },
			{ label: 'Comparer', title: 'Quatre sur le comptoir à la fois.', body: 'Alignez jusqu’à quatre produits côte à côte. Le meilleur prix, la meilleure note et le stock sont signalés, le choix se fait tout seul.' },
			{ label: 'Installer', title: 'La boutique dans votre poche.', body: 'Installez Counter sur votre écran d’accueil. Les pages déjà visitées fonctionnent même sans connexion.' }
		],
		sentence: [{ t: 'parfum', chip: 0 }, { t: ' ' }, { t: 'pour lui', chip: 1 }, { t: ' ' }, { t: 'à moins de $80', chip: 2 }, { t: ', ' }, { t: 'mieux noté', chip: 3 }],
		chips: ['Parfums', 'Pour lui', 'Moins de $80', 'Mieux notés'],
		understood: 'Compris',
		dadAsk: 'Quelque chose pour l’anniversaire de papa, pas trop cher.',
		reply: 'Quelques idées à moins de $100 :',
		viewed: 'Vus récemment, sur cet appareil',
		viewedNote: 'Les vues récentes comptent davantage. Rien ne quitte votre navigateur.',
		bestPrice: 'Meilleur prix',
		keys: 'trouve tout, depuis n’importe où dans la boutique',
		installable: 'Installable sur l’écran d’accueil',
		offline: 'Hors ligne : le catalogue et les images déjà vus restent disponibles',
		browseAll: (a) => `Parcourir les ${a} rayons de la boutique`
	},
	tt: {
		aria: 'Tous les rayons',
		eyebrow: 'Parcourir les rayons',
		title: (a) => `${a} rayons sur une`,
		accent: 'platine.',
		note: 'Faites-la tourner en glissant. Touchez une carte pour l’amener devant.',
		items: (n) => `${n} articles`,
		from: (p) => `dès ${p}`,
		shop: (name) => `Voir ${name}`,
		prev: 'Rayon précédent',
		next: 'Rayon suivant'
	},
	deals: {
		aria: 'Plus grosses baisses',
		eyebrow: 'Baisses de prix',
		title: (p) => `Jusqu’à −${p} %,`,
		accent: 'tout simplement.',
		lede: 'Les plus grosses baisses de la boutique en ce moment. L’ancien prix, le nouveau et la différence, rien de caché en petits caractères.',
		all: 'Toutes les offres',
		endLabel: 'Triées par remise',
		endTitle: 'Toutes les baisses de la boutique'
	},
	receipt: {
		aria: 'Les prix et le ticket',
		eyebrow: 'Le ticket de caisse',
		title: 'Des prix clairs.',
		accent: 'L’économie imprimée en tête.',
		lede: 'Chaque produit affiche sa remise avant même de l’ouvrir. Votre panier se lit comme un ticket de caisse : ce que vous payez, ce que vous économisez et ce qu’il manque pour la livraison offerte.',
		freeAt: (p) => `Livraison offerte dès ${p}`,
		unlocked: 'Livraison offerte débloquée',
		nothing: 'Aucuns frais de livraison.',
		toGo: (left, flat) => `encore ${left} · sinon ${flat} forfaitaires`,
		cta: 'Voir les plus grosses baisses du jour',
		tagline: 'Une épicerie générale en ligne',
		items: (n) => `Articles (${n})`,
		was: (p, d) => `au lieu de ${p} · −${d}%`,
		saved: 'Économisé',
		delivery: 'Livraison',
		free: 'OFFERTE',
		total: 'TOTAL',
		paid: 'Payé à la livraison · espèces',
		thanks: 'Merci. À bientôt.'
	},
	finale: {
		eyebrow: 'Entrez',
		title: 'Le comptoir est',
		accent: 'ouvert.',
		lede: (n, a) => `${n} produits dans ${a} rayons, et quelqu’un au comptoir qui comprend ce que vous voulez dire.`,
		ask: '« Un petit plaisir à moins de $30 »'
	},
	aisles: {
		metaTitle: 'Rayons · Counter',
		metaDesc: (a, n) => `Les ${a} rayons de Counter, de la beauté et l’épicerie aux ordinateurs et aux motos. ${n} produits aux prix clairs.`,
		eyebrow: 'Le plan du magasin',
		title: 'Chaque rayon,',
		accent: 'un seul étage.',
		lede: (n, a) => `${n} produits dans ${a} rayons. Choisissez-en un et la boutique s’ouvre sur cette étagère, triée et prête.`,
		filterLabel: 'Filtrer les rayons par univers',
		everything: 'Tout'
	},
	depts: { tech: 'High-tech', wear: 'Mode', care: 'Soins', home: 'Maison', move: 'En route' },
	about: {
		metaTitle: 'Histoire · Counter',
		metaDesc: 'Comment fonctionne Counter : une épicerie générale qui comprend le langage courant, garde votre navigation privée et affiche ses prix clairement.',
		eyebrow: 'À propos de la boutique',
		title: 'Une boutique qui parle comme un',
		accent: 'commerçant.',
		lede: (n, a) =>
			`Counter est une petite épicerie générale en ligne. ${n} produits dans ${a} rayons, du mascara à la moto, avec des prix clairs et la remise affichée d’emblée. Voici les règles sur lesquelles elle repose.`,
		rulesEyebrow: 'Règles de la maison',
		rulesTitle: 'Six choses que le comptoir fait toujours.',
		principles: [
			{ title: 'Dites-le, ne filtrez pas.', body: 'Budget, notes, destinataire et intention (« le moins cher », « le mieux noté », « promos ») sont lus dans une seule phrase et affichés sous forme d’étiquettes, pour voir ce qui a été compris et le modifier.' },
			{ title: 'Des prix fiables.', body: 'À chaque commande, prix et stock sont recalculés sur le serveur, et le stock est réservé en une seule étape. Ce qui figure sur le ticket est ce que vous payez.' },
			{ title: 'Votre navigation vous appartient.', body: '« Choisi pour vous » et « Vus récemment » sont construits dans votre navigateur à partir de ce que vous consultez, les anciennes visites comptant moins. Rien n’est envoyé au serveur.' },
			{ title: 'Chaque vue est un lien.', body: 'Chaque filtre de la boutique vit dans la barre d’adresse. Envoyez un lien et l’autre personne voit exactement l’étagère que vous regardiez.' },
			{ title: 'Fonctionne même sans réseau.', body: 'Installez Counter sur votre écran d’accueil. Le catalogue et les images déjà vus restent disponibles hors ligne.' },
			{ title: 'Calme par défaut.', body: 'Mode sombre, transitions douces entre produits et pages, et une version plus calme pour qui préfère moins d’animations.' }
		],
		ttEyebrow: 'Du mascara à la moto',
		ttTitle: 'Chaque rayon, à',
		ttAccent: 'portée de main.',
		ttNote: 'Faites-la tourner. Le rayon face à vous s’ouvre directement sur son étagère en boutique.',
		underEyebrow: 'Sous le comptoir',
		underTitle: 'De quoi elle est faite.',
		spec: [
			['Vitrine', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Serveur', 'Express et MongoDB'],
			['Comptes', 'Mots de passe hachés avec bcrypt, sessions dans des cookies httpOnly'],
			['Recherche', 'Un analyseur et un assistant à base de règles, sans service d’IA payant'],
			['Catalogue', (n, a) => `${n} produits dans ${a} catégories, via l’API produits DummyJSON`],
			['Paiement', 'Paiement à la livraison'],
			['Ce site', 'SvelteKit, three.js, GSAP et Lenis']
		],
		nextEyebrow: 'Sur l’établi',
		next: [
			['Paiement par carte', 'Stripe au moment de payer, à côté du paiement à la livraison.'],
			['Gestion des commandes', 'Suivi du statut des commandes, côté administration.'],
			['Édition des produits', 'Un vrai écran d’édition pour l’administrateur.']
		],
		endTitle: 'Passez demander quelque chose.'
	},
	error: {
		notFoundMeta: 'Introuvable',
		errorMeta: 'Un problème est survenu',
		notFound: 'Ce rayon ne figure pas sur le plan.',
		error: 'Quelque chose est tombé de l’étagère.',
		notFoundLede: 'La page que vous cherchiez a été déplacée ou n’a jamais existé.',
		back: 'Retour à l’entrée',
		seeAisles: 'Voir tous les rayons'
	},
	lang: { offer: 'Afficher en français', menu: 'Langue', choose: 'Choisir une langue', detected: 'Choisie selon votre position' },
	aisleNames: {
		beauty: 'Beauté',
		fragrances: 'Parfums',
		furniture: 'Mobilier',
		groceries: 'Épicerie',
		'home-decoration': 'Décoration',
		'kitchen-accessories': 'Cuisine',
		laptops: 'Ordinateurs portables',
		'mens-shirts': 'Chemises homme',
		'mens-shoes': 'Chaussures homme',
		'mens-watches': 'Montres homme',
		'mobile-accessories': 'Accessoires mobiles',
		motorcycle: 'Motos',
		'skin-care': 'Soins de la peau',
		smartphones: 'Smartphones',
		'sports-accessories': 'Accessoires de sport',
		sunglasses: 'Lunettes de soleil',
		tablets: 'Tablettes',
		tops: 'Hauts',
		vehicle: 'Véhicules',
		'womens-bags': 'Sacs femme',
		'womens-dresses': 'Robes',
		'womens-jewellery': 'Bijoux femme',
		'womens-shoes': 'Chaussures femme',
		'womens-watches': 'Montres femme'
	}
};

export default fr;
