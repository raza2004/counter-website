import type { Dict } from './en';

const es: Dict = {
	meta: {
		homeTitle: 'Counter · Todo lo que quieres, en órbita',
		homeDesc: (n, a) =>
			`Counter es una tienda de todo con la que puedes hablar. ${n} productos en ${a} pasillos, búsqueda en lenguaje normal, un asistente de compras y recomendaciones privadas.`
	},
	nav: {
		home: 'Inicio',
		aisles: 'Pasillos',
		story: 'Historia',
		open: 'Abrir la tienda',
		menuOpen: 'Abrir menú',
		menuClose: 'Cerrar menú',
		tagline: 'Una tienda de todo con la que puedes hablar.',
		brandHome: 'Counter, inicio',
		skip: 'Saltar al contenido'
	},
	cursor: { find: 'Buscar', try: 'Probar', shop: 'Comprar', drag: 'Arrastrar', view: 'Ver', open: 'Abrir' },
	preloader: { stocking: (n) => `Reponiendo ${n} productos` },
	footer: {
		open: 'Abierto todos los días, todo el día',
		lead: (n, a, t) => `${n} productos en ${a} pasillos. Envío gratis desde ${t}.`,
		inStore: 'En la tienda',
		onSite: 'En esta web',
		shopAll: 'Ver todo',
		markdowns: 'Mayores rebajas',
		bestRated: 'Mejor valorados',
		gift: 'Pedir ideas de regalo',
		copy: (y) => `© ${y} Counter. Datos del catálogo de la API de productos DummyJSON.`,
		top: 'Volver arriba'
	},
	prompts: ['regalo para mamá por menos de $60', 'portátiles mejor valorados', 'zapatillas de running de hombre', 'cuidado de la piel por menos de $20', 'perfume para él por menos de $80'],
	hero: {
		eyebrow: (n, a) => `Tienda de todo · ${n} productos · ${a} pasillos`,
		title: 'Todo lo que quieres, en',
		accent: 'órbita.',
		lede: 'Describe lo que necesitas como lo dirías en voz alta. Presupuesto, para quién, qué calidad. El mostrador se encarga de buscar.',
		askLabel: 'Describe lo que buscas',
		find: 'Buscar',
		tryAsking: 'Prueba a pedir',
		kbd: 'abre la búsqueda en cualquier parte de la tienda',
		delivery: 'Envío gratis desde $75 · Pago contra reembolso'
	},
	mani: {
		eyebrow: 'Qué es Counter',
		text: (n, a) =>
			`Counter es una pequeña tienda de todo en internet. Del rímel a la moto, ${n} cosas en ${a} pasillos, con precios claros y el descuento a la vista. No tienes que rebuscar.`,
		em: 'Le hablas.',
		searching: 'Buscar',
		searchingBody: 'Presupuesto, valoraciones y destinatario, leídos directamente de una frase.',
		recommending: 'Recomendar',
		recommendingBody: 'Calculado en tu dispositivo a partir de lo que miras. Nunca se envía a ningún sitio.',
		paying: 'Pagar',
		payingBody: 'Pago contra reembolso, con los precios revisados de nuevo en el servidor.'
	},
	story: {
		eyebrow: 'Cómo funciona el mostrador',
		aria: 'Cómo funciona Counter',
		chapters: [
			{ label: 'Pedir', title: 'Pide con tus palabras.', body: 'Escríbelo como lo dirías. El mostrador detecta el presupuesto, para quién es y el nivel que buscas, y te muestra exactamente lo que ha entendido.' },
			{ label: 'Chat', title: 'Un dependiente que responde.', body: 'Coméntalo con el asistente. Responde con productos reales de las estanterías, que van a tu carrito sin salir del chat.' },
			{ label: 'Privado', title: 'Elegido para ti, solo para ti.', body: 'Las recomendaciones salen de lo que miras en este dispositivo, y lo más reciente cuenta más. Nada se envía al servidor.' },
			{ label: 'Comparar', title: 'Cuatro en el mostrador a la vez.', body: 'Pon hasta cuatro productos uno al lado del otro. Se marcan el mejor precio, la valoración y el stock, y la elección se hace sola.' },
			{ label: 'Instalar', title: 'La tienda en tu bolsillo.', body: 'Instala Counter en tu pantalla de inicio. Las páginas que ya visitaste siguen funcionando sin conexión.' }
		],
		sentence: [{ t: 'perfume', chip: 0 }, { t: ' ' }, { t: 'para él', chip: 1 }, { t: ' ' }, { t: 'por menos de $80', chip: 2 }, { t: ', ' }, { t: 'mejor valorado', chip: 3 }],
		chips: ['Perfumes', 'Para él', 'Menos de $80', 'Mejor valorados'],
		understood: 'Entendido',
		dadAsk: 'Algo para el cumpleaños de papá, que no sea muy caro.',
		reply: 'Algunas ideas por menos de $100:',
		viewed: 'Vistos recientemente, en este dispositivo',
		viewedNote: 'Lo más reciente cuenta más. Nada sale de tu navegador.',
		bestPrice: 'Mejor precio',
		keys: 'encuentra lo que sea, desde cualquier parte de la tienda',
		installable: 'Se instala en la pantalla de inicio',
		offline: 'Sin conexión: el catálogo y las imágenes vistas siguen disponibles',
		browseAll: (a) => `Ver los ${a} pasillos en la tienda`
	},
	tt: {
		aria: 'Todos los pasillos',
		eyebrow: 'Recorre los pasillos',
		title: (a) => `${a} pasillos en un`,
		accent: 'tocadiscos.',
		note: 'Arrastra para girar. Toca una tarjeta para traerla al frente.',
		items: (n) => `${n} artículos`,
		from: (p) => `desde ${p}`,
		shop: (name) => `Ver ${name}`,
		prev: 'Pasillo anterior',
		next: 'Pasillo siguiente'
	},
	deals: {
		aria: 'Mayores rebajas',
		eyebrow: 'Rebajas',
		title: (p) => `Hasta un ${p} % menos,`,
		accent: 'sin rodeos.',
		lede: 'Las mayores rebajas de la tienda ahora mismo. Precio anterior, precio nuevo y la diferencia, sin letra pequeña.',
		all: 'Todas las ofertas',
		endLabel: 'Ordenadas por descuento',
		endTitle: 'Todas las rebajas de la tienda'
	},
	receipt: {
		aria: 'Precios y el ticket',
		eyebrow: 'El ticket',
		title: 'Precios claros.',
		accent: 'El ahorro, bien a la vista.',
		lede: 'Cada producto muestra su descuento antes de abrirlo. Tu carrito se lee como un ticket: lo que pagas, lo que ahorraste y cuánto falta para el envío gratis.',
		freeAt: (p) => `Envío gratis desde ${p}`,
		unlocked: 'Envío gratis conseguido',
		nothing: 'Sin gastos de envío.',
		toGo: (left, flat) => `faltan ${left} · si no, ${flat} fijos`,
		cta: 'Ver las mayores rebajas de hoy',
		tagline: 'Una tienda de todo en internet',
		items: (n) => `Artículos (${n})`,
		was: (p, d) => `antes ${p} · −${d}%`,
		saved: 'Ahorrado',
		delivery: 'Envío',
		free: 'GRATIS',
		total: 'TOTAL',
		paid: 'Pago contra reembolso · efectivo',
		thanks: 'Gracias. Vuelve pronto.'
	},
	finale: {
		eyebrow: 'Pasa',
		title: 'El mostrador está',
		accent: 'abierto.',
		lede: (n, a) => `${n} productos en ${a} pasillos, y alguien en el mostrador que entiende lo que quieres decir.`,
		ask: '«Un capricho por menos de $30»'
	},
	aisles: {
		metaTitle: 'Pasillos · Counter',
		metaDesc: (a, n) => `Los ${a} pasillos de Counter, de belleza y alimentación a portátiles y motos. ${n} productos con precios claros.`,
		eyebrow: 'El plano de la tienda',
		title: 'Cada pasillo,',
		accent: 'en una planta.',
		lede: (n, a) => `${n} productos en ${a} pasillos. Elige uno y la tienda se abre en esa estantería, ordenada y lista.`,
		filterLabel: 'Filtrar pasillos por sección',
		everything: 'Todo'
	},
	depts: { tech: 'Tecnología', wear: 'Moda', care: 'Cuidado', home: 'Hogar', move: 'Movilidad' },
	about: {
		metaTitle: 'Historia · Counter',
		metaDesc: 'Cómo funciona Counter: una tienda de todo que entiende el lenguaje normal, mantiene tu navegación privada y muestra sus precios con claridad.',
		eyebrow: 'Sobre la tienda',
		title: 'Una tienda que habla como un',
		accent: 'tendero.',
		lede: (n, a) =>
			`Counter es una pequeña tienda de todo en internet. ${n} productos en ${a} pasillos, del rímel a la moto, con precios claros y el descuento a la vista. Estas son las reglas sobre las que se construye.`,
		rulesEyebrow: 'Normas de la casa',
		rulesTitle: 'Seis cosas que el mostrador siempre hace.',
		principles: [
			{ title: 'Dilo, no filtres.', body: 'Presupuesto, valoración, para quién y qué buscas («lo más barato», «mejor valorado», «ofertas») se leen de una sola frase y se muestran como etiquetas, para que veas lo que se entendió y lo cambies.' },
			{ title: 'Precios de fiar.', body: 'En cada pedido, precios y stock se recalculan en el servidor y el stock se reserva en un solo paso. Lo que pone el ticket es lo que pagas.' },
			{ title: 'Tu navegación es tuya.', body: '«Elegido para ti» y «Vistos recientemente» se crean en tu navegador a partir de lo que miras, y las visitas antiguas cuentan menos. Nada se envía al servidor.' },
			{ title: 'Cada vista es un enlace.', body: 'Cada filtro de la tienda vive en la barra de direcciones. Envía un enlace y la otra persona verá exactamente la estantería que mirabas.' },
			{ title: 'Funciona sin cobertura.', body: 'Instala Counter en tu pantalla de inicio. El catálogo y las imágenes que ya viste siguen disponibles sin conexión.' },
			{ title: 'Tranquila por defecto.', body: 'Modo oscuro, transiciones suaves entre productos y páginas, y una versión más tranquila para quien prefiere menos movimiento.' }
		],
		ttEyebrow: 'Del rímel a la moto',
		ttTitle: 'Cada pasillo, al',
		ttAccent: 'alcance.',
		ttNote: 'Dale una vuelta. El pasillo que tienes delante abre directamente su estantería en la tienda.',
		underEyebrow: 'Bajo el mostrador',
		underTitle: 'De qué está hecha.',
		spec: [
			['Tienda', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Servidor', 'Express y MongoDB'],
			['Cuentas', 'Contraseñas cifradas con bcrypt, sesiones en cookies httpOnly'],
			['Búsqueda', 'Un analizador y un asistente basados en reglas, sin servicio de IA de pago'],
			['Catálogo', (n, a) => `${n} productos en ${a} categorías, de la API de productos DummyJSON`],
			['Pago', 'Pago contra reembolso'],
			['Esta web', 'SvelteKit, three.js, GSAP y Lenis']
		],
		nextEyebrow: 'En el taller',
		next: [
			['Pago con tarjeta', 'Stripe al pagar, junto al pago contra reembolso.'],
			['Gestión de pedidos', 'Actualizaciones de estado de pedidos desde el panel de administración.'],
			['Edición de productos', 'Una pantalla de edición de verdad para el administrador.']
		],
		endTitle: 'Pásate y pregunta por algo.'
	},
	error: {
		notFoundMeta: 'No encontrado',
		errorMeta: 'Algo salió mal',
		notFound: 'Ese pasillo no está en el plano.',
		error: 'Algo se ha caído de la estantería.',
		notFoundLede: 'La página que buscabas se ha movido o nunca existió.',
		back: 'Volver a la entrada',
		seeAisles: 'Ver todos los pasillos'
	},
	lang: { offer: 'Ver en español', menu: 'Idioma', choose: 'Elige un idioma', detected: 'Según tu ubicación' },
	aisleNames: {
		beauty: 'Belleza',
		fragrances: 'Perfumes',
		furniture: 'Muebles',
		groceries: 'Alimentación',
		'home-decoration': 'Decoración',
		'kitchen-accessories': 'Cocina',
		laptops: 'Portátiles',
		'mens-shirts': 'Camisas de hombre',
		'mens-shoes': 'Zapatos de hombre',
		'mens-watches': 'Relojes de hombre',
		'mobile-accessories': 'Accesorios móviles',
		motorcycle: 'Motos',
		'skin-care': 'Cuidado de la piel',
		smartphones: 'Smartphones',
		'sports-accessories': 'Accesorios deportivos',
		sunglasses: 'Gafas de sol',
		tablets: 'Tabletas',
		tops: 'Tops',
		vehicle: 'Vehículos',
		'womens-bags': 'Bolsos',
		'womens-dresses': 'Vestidos',
		'womens-jewellery': 'Joyería',
		'womens-shoes': 'Zapatos de mujer',
		'womens-watches': 'Relojes de mujer'
	}
};

export default es;
