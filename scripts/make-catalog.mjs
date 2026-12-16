// Builds src/lib/catalog.json from the same DummyJSON catalog the Counter backend seeds from.
import { writeFileSync } from 'node:fs';

const out = process.argv[2];
const res = await fetch('https://dummyjson.com/products?limit=0&select=title,category,thumbnail,price,discountPercentage,rating,brand');
const { products, total } = await res.json();

const pretty = (slug) => slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ').replace('Mens ', "Men's ").replace('Womens ', "Women's ");
const finalPrice = (p) => Math.round(p.price * (1 - p.discountPercentage / 100) * 100) / 100;
// Same rule as the store backend (product.service.js), so links land on the real product page.
const slugify = (text) =>
  String(text).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_-]+/g, '-').slice(0, 80);
const slim = (p) => ({
  title: p.title,
  slug: `${slugify(p.title)}-${p.id}`,
  brand: p.brand || '',
  price: p.price,
  discount: Math.round(p.discountPercentage),
  finalPrice: finalPrice(p),
  rating: Math.round(p.rating * 10) / 10,
  thumbnail: p.thumbnail,
  category: p.category,
});

const groups = new Map();
for (const p of products) {
  if (!groups.has(p.category)) groups.set(p.category, []);
  groups.get(p.category).push(p);
}

const categories = [...groups.entries()].map(([slug, items]) => {
  const byRating = [...items].sort((a, b) => b.rating - a.rating);
  return {
    slug,
    name: pretty(slug),
    count: items.length,
    minPrice: Math.min(...items.map(finalPrice)),
    thumbnail: byRating[0].thumbnail,
    picks: byRating.slice(0, 4).map(slim),
  };
});

// A believable basket for the receipt: one product from each of eight different aisles.
const basketAisles = ['fragrances', 'mens-shoes', 'skin-care', 'groceries', 'kitchen-accessories', 'sunglasses', 'womens-bags', 'mobile-accessories'];
const basket = basketAisles.map((c) => slim([...groups.get(c)].sort((a, b) => b.discountPercentage - a.discountPercentage)[0]));

// Floating products for the hero / showcases: highest rated across the store.
const showcase = [...products].sort((a, b) => b.rating - a.rating).slice(0, 12).map(slim);

// The biggest markdowns, like the store's own "Price cuts" shelf.
const deals = [...products].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 12).map(slim);

writeFileSync(out, JSON.stringify({ total, categories, basket, showcase, deals }, null, '\t'));
console.log(`wrote ${categories.length} categories, ${total} products -> ${out}`);
