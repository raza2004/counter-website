// Downloads the product photos named in catalog.json into static/photos and points the catalog at
// them. DummyJSON serves its photos with "no-store", so browsers would fetch them again every time.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const file = 'src/lib/catalog.json';
mkdirSync('static/photos', { recursive: true });
let json = readFileSync(file, 'utf8');
const urls = [...new Set(json.match(/https:\/\/cdn\.dummyjson\.com\/[^"]+/g) ?? [])];

for (const url of urls) {
	const parts = new URL(url).pathname.split('/').filter(Boolean); // product-images/<aisle>/<product>/thumbnail.webp
	const name = `${parts.slice(1, -1).join('-')}.${parts.at(-1).split('.').pop()}`.replace(/[^\w.-]/g, '-');
	const path = `static/photos/${name}`;
	if (!existsSync(path)) {
		const res = await fetch(url);
		if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) throw new Error(`${res.status} ${url}`);
		writeFileSync(path, Buffer.from(await res.arrayBuffer()));
	}
	json = json.replaceAll(`"${url}"`, `"/photos/${name}"`);
}
writeFileSync(file, json);
console.log(`${urls.length} photos in static/photos`);
