import type { Dict } from './en';

const pt: Dict = {
	meta: {
		homeTitle: 'Counter · Tudo o que você quer, em órbita',
		homeDesc: (n, a) =>
			`Counter é uma loja de tudo com quem você pode conversar. ${n} produtos em ${a} corredores, busca em linguagem simples, um assistente de compras e recomendações privadas.`
	},
	nav: {
		home: 'Início',
		aisles: 'Corredores',
		story: 'História',
		open: 'Abrir a loja',
		menuOpen: 'Abrir menu',
		menuClose: 'Fechar menu',
		tagline: 'Uma loja de tudo com quem você pode conversar.',
		brandHome: 'Counter, início',
		skip: 'Pular para o conteúdo'
	},
	cursor: { find: 'Buscar', try: 'Testar', shop: 'Comprar', drag: 'Arrastar', view: 'Ver', open: 'Abrir' },
	preloader: { stocking: (n) => `Abastecendo ${n} produtos` },
	footer: {
		open: 'Aberta todos os dias, o dia todo',
		lead: (n, a, t) => `${n} produtos em ${a} corredores. Frete grátis a partir de ${t}.`,
		inStore: 'Na loja',
		onSite: 'Neste site',
		shopAll: 'Ver tudo',
		markdowns: 'Maiores descontos',
		bestRated: 'Mais bem avaliados',
		gift: 'Pedir uma ideia de presente',
		copy: (y) => `© ${y} Counter. Dados do catálogo da API de produtos DummyJSON.`,
		top: 'Voltar ao topo'
	},
	prompts: ['presente para a mãe até $60', 'notebooks mais bem avaliados', 'tênis de corrida masculino', 'cuidados com a pele até $20', 'perfume para ele até $80'],
	hero: {
		eyebrow: (n, a) => `Loja de tudo · ${n} produtos · ${a} corredores`,
		title: 'Tudo o que você quer, em',
		accent: 'órbita.',
		lede: 'Descreva o que precisa como diria em voz alta. Orçamento, para quem, qual qualidade. O balcão faz a busca.',
		askLabel: 'Descreva o que você procura',
		find: 'Buscar',
		tryAsking: 'Experimente pedir',
		kbd: 'abre a busca em qualquer lugar da loja',
		delivery: 'Frete grátis a partir de $75 · Pagamento na entrega'
	},
	mani: {
		eyebrow: 'O que é a Counter',
		text: (n, a) =>
			`A Counter é uma pequena loja de tudo na internet. Do rímel à moto, ${n} itens em ${a} corredores, com preços claros e o desconto logo à vista. Não precisa garimpar.`,
		em: 'Você conversa com ela.',
		searching: 'Buscar',
		searchingBody: 'Orçamento, avaliações e para quem, lidos direto de uma frase.',
		recommending: 'Recomendar',
		recommendingBody: 'Calculado no seu aparelho a partir do que você vê. Nunca é enviado a lugar nenhum.',
		paying: 'Pagar',
		payingBody: 'Pagamento na entrega, com preços conferidos de novo no servidor.'
	},
	story: {
		eyebrow: 'Como o balcão funciona',
		aria: 'Como a Counter funciona',
		chapters: [
			{ label: 'Pedir', title: 'Peça com suas palavras.', body: 'Escreva como você falaria. O balcão identifica orçamento, para quem é e o nível que você quer, e mostra exatamente o que entendeu.' },
			{ label: 'Chat', title: 'Um vendedor que responde.', body: 'Converse com o assistente. Ele responde com produtos reais das prateleiras, que vão para o carrinho sem sair do chat.' },
			{ label: 'Privado', title: 'Escolhido para você, só para você.', body: 'As recomendações vêm do que você vê neste aparelho, e o mais recente pesa mais. Nada é enviado ao servidor.' },
			{ label: 'Comparar', title: 'Quatro no balcão de uma vez.', body: 'Coloque até quatro produtos lado a lado. Melhor preço, avaliação e estoque ficam marcados, e a escolha se faz sozinha.' },
			{ label: 'Instalar', title: 'A loja no seu bolso.', body: 'Instale a Counter na tela inicial. As páginas que você já visitou continuam funcionando sem conexão.' }
		],
		sentence: [{ t: 'perfume', chip: 0 }, { t: ' ' }, { t: 'para ele', chip: 1 }, { t: ' ' }, { t: 'até $80', chip: 2 }, { t: ', ' }, { t: 'mais bem avaliado', chip: 3 }],
		chips: ['Perfumes', 'Para ele', 'Até $80', 'Mais avaliados'],
		understood: 'Entendido',
		dadAsk: 'Algo para o aniversário do meu pai, nada muito caro.',
		reply: 'Algumas ideias até $100:',
		viewed: 'Vistos recentemente, neste aparelho',
		viewedNote: 'O mais recente pesa mais. Nada sai do seu navegador.',
		bestPrice: 'Melhor preço',
		keys: 'encontra qualquer coisa, de qualquer lugar da loja',
		installable: 'Instalável na tela inicial',
		offline: 'Offline: catálogo e imagens já vistas continuam disponíveis',
		browseAll: (a) => `Ver os ${a} corredores na loja`
	},
	tt: {
		aria: 'Todos os corredores',
		eyebrow: 'Passeie pelos corredores',
		title: (a) => `${a} corredores num só`,
		accent: 'toca-discos.',
		note: 'Arraste para girar. Toque num cartão para trazê-lo à frente.',
		items: (n) => `${n} itens`,
		from: (p) => `a partir de ${p}`,
		shop: (name) => `Ver ${name}`,
		prev: 'Corredor anterior',
		next: 'Próximo corredor'
	},
	deals: {
		aria: 'Maiores descontos',
		eyebrow: 'Descontos',
		title: (p) => `Até ${p}% off,`,
		accent: 'sem rodeios.',
		lede: 'Os maiores descontos da loja agora. Preço antigo, preço novo e a diferença, nada escondido em letras miúdas.',
		all: 'Todas as ofertas',
		endLabel: 'Ordenadas por desconto',
		endTitle: 'Todos os descontos da loja'
	},
	receipt: {
		aria: 'Os preços e o cupom',
		eyebrow: 'O cupom',
		title: 'Preços claros.',
		accent: 'A economia logo no topo.',
		lede: 'Cada produto mostra o desconto antes de você abri-lo. Seu carrinho se lê como um cupom: o que você paga, o que economizou e quanto falta para o frete grátis.',
		freeAt: (p) => `Frete grátis a partir de ${p}`,
		unlocked: 'Frete grátis liberado',
		nothing: 'Sem custo de entrega.',
		toGo: (left, flat) => `faltam ${left} · senão, ${flat} fixo`,
		cta: 'Ver os maiores descontos de hoje',
		tagline: 'Uma loja de tudo na internet',
		items: (n) => `Itens (${n})`,
		was: (p, d) => `era ${p} · −${d}%`,
		saved: 'Economizado',
		delivery: 'Entrega',
		free: 'GRÁTIS',
		total: 'TOTAL',
		paid: 'Pago na entrega · dinheiro',
		thanks: 'Obrigado. Volte sempre.'
	},
	finale: {
		eyebrow: 'Entre',
		title: 'O balcão está',
		accent: 'aberto.',
		lede: (n, a) => `${n} produtos em ${a} corredores, e alguém no balcão que entende o que você quer dizer.`,
		ask: '“Algo bacana até $30”'
	},
	aisles: {
		metaTitle: 'Corredores · Counter',
		metaDesc: (a, n) => `Todos os ${a} corredores da Counter, de beleza e mercado a notebooks e motos. ${n} produtos com preços claros.`,
		eyebrow: 'A planta da loja',
		title: 'Cada corredor,',
		accent: 'num só andar.',
		lede: (n, a) => `${n} produtos em ${a} corredores. Escolha um e a loja abre naquela prateleira, organizada e pronta.`,
		filterLabel: 'Filtrar corredores por seção',
		everything: 'Tudo'
	},
	depts: { tech: 'Tecnologia', wear: 'Moda', care: 'Cuidados', home: 'Casa', move: 'Mobilidade' },
	about: {
		metaTitle: 'História · Counter',
		metaDesc: 'Como a Counter funciona: uma loja de tudo que entende linguagem simples, mantém sua navegação privada e mostra os preços com clareza.',
		eyebrow: 'Sobre a loja',
		title: 'Uma loja que fala como um',
		accent: 'lojista.',
		lede: (n, a) =>
			`A Counter é uma pequena loja de tudo na internet. ${n} produtos em ${a} corredores, do rímel à moto, com preços claros e o desconto logo à vista. Estas são as regras em que ela se apoia.`,
		rulesEyebrow: 'Regras da casa',
		rulesTitle: 'Seis coisas que o balcão sempre faz.',
		principles: [
			{ title: 'Diga, não filtre.', body: 'Orçamento, avaliação, para quem e o que você quer (“mais barato”, “mais bem avaliado”, “ofertas”) são lidos de uma frase e mostrados como etiquetas, para você ver o que foi entendido e mudar.' },
			{ title: 'Preços confiáveis.', body: 'A cada pedido, preços e estoque são recalculados no servidor e o estoque é reservado num único passo. O que está no cupom é o que você paga.' },
			{ title: 'Sua navegação é sua.', body: '“Escolhido para você” e “Vistos recentemente” são montados no seu navegador a partir do que você vê, com visitas antigas pesando menos. Nada é enviado ao servidor.' },
			{ title: 'Cada vista é um link.', body: 'Cada filtro da loja fica na barra de endereço. Mande um link e a outra pessoa vê exatamente a prateleira que você estava vendo.' },
			{ title: 'Funciona sem sinal.', body: 'Instale a Counter na tela inicial. O catálogo e as imagens que você já viu continuam disponíveis offline.' },
			{ title: 'Calma por padrão.', body: 'Modo escuro, transições suaves entre produtos e páginas, e uma versão mais calma para quem prefere menos movimento.' }
		],
		ttEyebrow: 'Do rímel à moto',
		ttTitle: 'Cada corredor ao',
		ttAccent: 'alcance.',
		ttNote: 'Dê um giro. O corredor virado para você abre direto a sua prateleira na loja.',
		underEyebrow: 'Debaixo do balcão',
		underTitle: 'Do que ela é feita.',
		spec: [
			['Loja', 'React 19, TypeScript, TanStack Query, Zustand'],
			['Servidor', 'Express e MongoDB'],
			['Contas', 'Senhas com hash bcrypt, sessões em cookies httpOnly'],
			['Busca', 'Um analisador e assistente baseados em regras, sem serviço de IA pago'],
			['Catálogo', (n, a) => `${n} produtos em ${a} categorias, da API de produtos DummyJSON`],
			['Pagamento', 'Pagamento na entrega'],
			['Este site', 'SvelteKit, three.js, GSAP e Lenis']
		],
		nextEyebrow: 'Na bancada',
		next: [
			['Pagamento com cartão', 'Stripe no checkout, ao lado do pagamento na entrega.'],
			['Gestão de pedidos', 'Atualizações de status dos pedidos, pelo painel de admin.'],
			['Edição de produtos', 'Uma tela de edição de verdade para o admin da loja.']
		],
		endTitle: 'Passe aqui e peça alguma coisa.'
	},
	error: {
		notFoundMeta: 'Não encontrado',
		errorMeta: 'Algo deu errado',
		notFound: 'Esse corredor não está na planta.',
		error: 'Algo caiu da prateleira.',
		notFoundLede: 'A página que você procurava mudou de lugar ou nunca existiu.',
		back: 'Voltar à entrada',
		seeAisles: 'Ver todos os corredores'
	},
	lang: { offer: 'Ver em português', menu: 'Idioma', choose: 'Escolha um idioma', detected: 'Com base na sua localização' },
	aisleNames: {
		beauty: 'Beleza',
		fragrances: 'Perfumes',
		furniture: 'Móveis',
		groceries: 'Mercado',
		'home-decoration': 'Decoração',
		'kitchen-accessories': 'Cozinha',
		laptops: 'Notebooks',
		'mens-shirts': 'Camisas masculinas',
		'mens-shoes': 'Calçados masculinos',
		'mens-watches': 'Relógios masculinos',
		'mobile-accessories': 'Acessórios para celular',
		motorcycle: 'Motos',
		'skin-care': 'Cuidados com a pele',
		smartphones: 'Smartphones',
		'sports-accessories': 'Acessórios esportivos',
		sunglasses: 'Óculos de sol',
		tablets: 'Tablets',
		tops: 'Blusas',
		vehicle: 'Veículos',
		'womens-bags': 'Bolsas',
		'womens-dresses': 'Vestidos',
		'womens-jewellery': 'Joias',
		'womens-shoes': 'Calçados femininos',
		'womens-watches': 'Relógios femininos'
	}
};

export default pt;
