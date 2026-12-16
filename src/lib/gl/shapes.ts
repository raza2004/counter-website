/**
 * Procedural point clouds. Every shape fills the same number of points so the field can morph
 * between any two of them. `acc` marks points drawn in the accent colour (0..1).
 */
export type ShapeName = 'orbit' | 'bubble' | 'knot' | 'lock' | 'bars' | 'phone' | 'shelves' | 'monogram' | 'scatter' | 'ring';

export interface Shape {
	pos: Float32Array;
	acc: Float32Array;
}

type Emit = (x: number, y: number, z: number, accent?: number) => void;

/** Small deterministic PRNG so shapes look the same on every visit. */
function prng(seed: number) {
	return () => {
		seed |= 0;
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const TAU = Math.PI * 2;

function build(n: number, seed: number, draw: (emit: Emit, r: () => number, budget: (share: number) => number) => void): Shape {
	const pos = new Float32Array(n * 3);
	const acc = new Float32Array(n);
	const r = prng(seed);
	let i = 0;
	const emit: Emit = (x, y, z, a = 0) => {
		if (i >= n) return;
		pos[i * 3] = x;
		pos[i * 3 + 1] = y;
		pos[i * 3 + 2] = z;
		acc[i] = a;
		i++;
	};
	draw(emit, r, (share) => Math.floor(n * share));
	// Anything left over becomes faint dust around the shape, so no point sits at the origin.
	while (i < n) {
		const t = r() * TAU;
		const p = Math.acos(2 * r() - 1);
		const rad = 2.6 + r() * 2.4;
		emit(Math.sin(p) * Math.cos(t) * rad, Math.sin(p) * Math.sin(t) * rad * 0.7, Math.cos(p) * rad * 0.6);
	}
	return { pos, acc };
}

/** Uniform point on a sphere. */
function onSphere(r: () => number, radius: number): [number, number, number] {
	const t = r() * TAU;
	const z = 2 * r() - 1;
	const s = Math.sqrt(1 - z * z);
	return [s * Math.cos(t) * radius, s * Math.sin(t) * radius, z * radius];
}

/** Point on the surface of an axis-aligned box, area-weighted. */
function onBox(r: () => number, w: number, h: number, d: number): [number, number, number] {
	const areas = [w * h, w * h, w * d, w * d, h * d, h * d];
	const total = areas.reduce((a, b) => a + b, 0);
	let pick = r() * total;
	let face = 0;
	while (pick > areas[face]) pick -= areas[face++];
	const u = r() - 0.5;
	const v = r() - 0.5;
	switch (face) {
		case 0: return [u * w, v * h, d / 2];
		case 1: return [u * w, v * h, -d / 2];
		case 2: return [u * w, h / 2, v * d];
		case 3: return [u * w, -h / 2, v * d];
		case 4: return [w / 2, u * h, v * d];
		default: return [-w / 2, u * h, v * d];
	}
}

/** Point on the outline of a rounded rectangle (perimeter-uniform). */
function onRoundRect(r: () => number, w: number, h: number, rad: number): [number, number] {
	const sw = w - 2 * rad;
	const sh = h - 2 * rad;
	const arc = (Math.PI / 2) * rad;
	const total = 2 * sw + 2 * sh + 4 * arc;
	let d = r() * total;
	if (d < sw) return [-sw / 2 + d, h / 2];
	d -= sw;
	if (d < sw) return [-sw / 2 + d, -h / 2];
	d -= sw;
	if (d < sh) return [w / 2, -sh / 2 + d];
	d -= sh;
	if (d < sh) return [-w / 2, -sh / 2 + d];
	d -= sh;
	const corner = Math.floor(d / arc);
	const a = ((d % arc) / arc) * (Math.PI / 2) + corner * (Math.PI / 2);
	const cx = corner === 0 || corner === 3 ? sw / 2 : -sw / 2;
	const cy = corner < 2 ? sh / 2 : -sh / 2;
	return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
}

const jitter = (r: () => number, s: number) => (r() - 0.5) * s;

const builders: Record<ShapeName, (n: number) => Shape> = {
	/** The store's "everything in orbit": a dense planet with two tilted rings. */
	orbit: (n) =>
		build(n, 11, (emit, r, budget) => {
			for (let k = 0; k < budget(0.5); k++) {
				const [x, y, z] = onSphere(r, 1.15 + jitter(r, 0.05));
				emit(x, y, z);
			}
			for (let k = 0; k < budget(0.06); k++) {
				const [x, y, z] = onSphere(r, Math.cbrt(r()) * 1.1);
				emit(x, y, z);
			}
			const ring = (count: number, radius: number, tiltX: number, tiltZ: number, accentEvery: number) => {
				for (let k = 0; k < count; k++) {
					const a = r() * TAU;
					const rr = radius + jitter(r, 0.22);
					let x = Math.cos(a) * rr;
					let y = jitter(r, 0.04);
					let z = Math.sin(a) * rr;
					// tilt around X then Z
					[y, z] = [y * Math.cos(tiltX) - z * Math.sin(tiltX), y * Math.sin(tiltX) + z * Math.cos(tiltX)];
					[x, y] = [x * Math.cos(tiltZ) - y * Math.sin(tiltZ), x * Math.sin(tiltZ) + y * Math.cos(tiltZ)];
					emit(x, y, z, r() < accentEvery ? 1 : 0);
				}
			};
			ring(budget(0.22), 1.95, 1.25, 0.35, 0.18);
			ring(budget(0.18), 2.55, 1.05, -0.45, 0.05);
		}),

	/** A speech bubble with the three "typing" dots lit in the accent. */
	bubble: (n) =>
		build(n, 23, (emit, r, budget) => {
			const W = 3.4, H = 2.2;
			for (let k = 0; k < budget(0.5); k++) {
				const [x, y] = onRoundRect(r, W + jitter(r, 0.08), H + jitter(r, 0.08), 0.7);
				emit(x, y + 0.25, jitter(r, 0.3));
			}
			// faint fill
			for (let k = 0; k < budget(0.14); k++) emit(jitter(r, W - 0.4), jitter(r, H - 0.4) + 0.25, jitter(r, 0.12));
			// tail
			for (let k = 0; k < budget(0.08); k++) {
				const t = r();
				const side = r() < 0.5;
				const x0 = side ? -0.95 : -0.2;
				emit(x0 + (-1.25 - x0) * t + jitter(r, 0.05), -0.85 + (-1.55 + 0.85) * t, jitter(r, 0.25));
			}
			for (const dx of [-0.8, 0, 0.8]) {
				for (let k = 0; k < budget(0.075); k++) {
					const [x, y, z] = onSphere(r, 0.24 * Math.cbrt(r()));
					emit(x + dx, y + 0.25, z, 1);
				}
			}
		}),

	/** Torus knot: the assistant thinking it through. */
	knot: (n) =>
		build(n, 37, (emit, r, budget) => {
			const P = 2, Q = 3;
			for (let k = 0; k < budget(0.96); k++) {
				const t = r() * TAU;
				const rad = 1.25 + 0.5 * Math.cos(Q * t);
				const cx = rad * Math.cos(P * t);
				const cy = rad * Math.sin(P * t);
				const cz = 0.5 * Math.sin(Q * t);
				const a = r() * TAU;
				const tube = 0.26 * Math.sqrt(r());
				emit(cx + Math.cos(a) * tube, cy + Math.sin(a) * tube, cz + Math.sin(a + 1) * tube, Math.sin(t * 6) > 0.92 ? 1 : 0);
			}
		}),

	/** A padlock with an accent keyhole: recommendations that stay on your device. */
	lock: (n) =>
		build(n, 41, (emit, r, budget) => {
			for (let k = 0; k < budget(0.55); k++) {
				const [x, y, z] = onBox(r, 2.3, 1.8, 0.65);
				emit(x, y - 0.65, z);
			}
			for (let k = 0; k < budget(0.25); k++) {
				const a = r() * Math.PI;
				const tube = 0.13 * Math.sqrt(r());
				const b = r() * TAU;
				const R = 0.72;
				const x = Math.cos(a) * (R + Math.cos(b) * tube);
				const y = Math.sin(a) * (R + Math.cos(b) * tube) + 0.55;
				emit(x, y, Math.sin(b) * tube);
				// legs down into the body
				if (r() < 0.3) emit((r() < 0.5 ? -R : R) + jitter(r, 0.2), 0.55 - r() * 0.35, jitter(r, 0.2));
			}
			for (let k = 0; k < budget(0.08); k++) {
				if (r() < 0.6) {
					const a = r() * TAU;
					const rr = 0.22 * Math.sqrt(r());
					emit(Math.cos(a) * rr, Math.sin(a) * rr - 0.5, 0.34, 1);
				} else emit(jitter(r, 0.14), -0.6 - r() * 0.45, 0.34, 1);
			}
		}),

	/** Four columns; the best one lit. */
	bars: (n) =>
		build(n, 53, (emit, r, budget) => {
			const heights = [1.5, 2.25, 3.1, 1.95];
			const total = heights.reduce((a, b) => a + b, 0);
			heights.forEach((h, idx) => {
				const count = budget((0.92 * h) / total);
				const x0 = (idx - 1.5) * 1.05;
				for (let k = 0; k < count; k++) {
					const [x, y, z] = onBox(r, 0.68, h, 0.68);
					emit(x + x0, y - 1.55 + h / 2, z, idx === 2 ? 1 : 0);
				}
			});
		}),

	/** A phone: the store installs like an app. */
	phone: (n) =>
		build(n, 67, (emit, r, budget) => {
			const W = 1.75, H = 3.4;
			for (let k = 0; k < budget(0.45); k++) {
				const [x, y] = onRoundRect(r, W, H, 0.32);
				emit(x + jitter(r, 0.03), y + jitter(r, 0.03), jitter(r, 0.22));
			}
			// app tiles: 3 x 4 grid of small rounded squares
			for (let row = 0; row < 4; row++) {
				for (let col = 0; col < 3; col++) {
					const cx = (col - 1) * 0.46;
					const cy = 0.95 - row * 0.5;
					const lit = (row === 1 && col === 1) || (row === 3 && col === 0);
					for (let k = 0; k < budget(0.034); k++) emit(cx + jitter(r, 0.3), cy + jitter(r, 0.3), jitter(r, 0.06), lit ? 1 : 0);
				}
			}
			// home indicator
			for (let k = 0; k < budget(0.03); k++) emit(jitter(r, 0.55), -1.45 + jitter(r, 0.04), 0);
		}),

	/** Shop shelves stocked with little product clusters, for the aisles page. */
	shelves: (n) =>
		build(n, 79, (emit, r, budget) => {
			const rows = [1.3, 0.1, -1.1];
			for (const y of rows) {
				for (let k = 0; k < budget(0.09); k++) emit(jitter(r, 4.6), y + jitter(r, 0.05), jitter(r, 0.9));
				for (let item = 0; item < 6; item++) {
					const x = -2 + item * 0.8 + jitter(r, 0.1);
					const kind = (item + rows.indexOf(y)) % 3;
					const lit = (item === 2 && y === 0.1) || (item === 4 && y === 1.3);
					for (let k = 0; k < budget(0.04); k++) {
						let p: [number, number, number];
						if (kind === 0) p = onBox(r, 0.42, 0.6, 0.42);
						else if (kind === 1) p = onSphere(r, 0.26);
						else p = onBox(r, 0.3, 0.8, 0.3);
						const lift = kind === 0 ? 0.3 : kind === 1 ? 0.26 : 0.4;
						emit(p[0] + x, p[1] + y + lift + 0.03, p[2], lit ? 1 : 0);
					}
				}
			}
		}),

	/** The Counter monogram: an open C with the accent square from the logo. */
	monogram: (n) =>
		build(n, 97, (emit, r, budget) => {
			for (let k = 0; k < budget(0.82); k++) {
				const a = 0.28 * Math.PI + r() * 1.44 * Math.PI;
				const tube = 0.36 * Math.sqrt(r());
				const b = r() * TAU;
				const R = 1.45;
				emit(Math.cos(a) * (R + Math.cos(b) * tube), Math.sin(a) * (R + Math.cos(b) * tube), Math.sin(b) * tube);
			}
			for (let k = 0; k < budget(0.16); k++) emit(1.45 + jitter(r, 0.62), 1.45 + jitter(r, 0.62), jitter(r, 0.62), 1);
		}),

	/** A wide flat ring, used behind long reading sections. */
	ring: (n) =>
		build(n, 113, (emit, r, budget) => {
			for (let k = 0; k < budget(0.97); k++) {
				const a = r() * TAU;
				const rr = 2 + Math.pow(r(), 2) * 1.6;
				emit(Math.cos(a) * rr, jitter(r, 0.12) + Math.sin(a * 3) * 0.08, Math.sin(a) * rr, r() < 0.06 ? 1 : 0);
			}
		}),

	/** Everything scattered: used for transitions and the 404. */
	scatter: (n) =>
		build(n, 131, (emit, r) => {
			for (let k = 0; k < n; k++) {
				const [x, y, z] = onSphere(r, 1.5 + Math.pow(r(), 0.6) * 4.5);
				emit(x * 1.3, y * 0.8, z * 0.7, r() < 0.04 ? 1 : 0);
			}
		})
};

const cache = new Map<string, Shape>();
export function shape(name: ShapeName, n: number): Shape {
	const key = `${name}:${n}`;
	if (!cache.has(key)) cache.set(key, builders[name](n));
	return cache.get(key)!;
}
