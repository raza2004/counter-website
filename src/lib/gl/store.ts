import type { ParticleField } from './field';

/**
 * The layout owns the one persistent WebGL canvas; pages describe what it should show.
 * Child components mount before the layout, so pages register through a promise.
 */
let current: ParticleField | null = null;
let resolve: (f: ParticleField) => void;
const ready = new Promise<ParticleField>((r) => (resolve = r));

export function provideField(f: ParticleField) {
	current = f;
	resolve(f);
}

/** Runs `fn` with the field once it exists. WebGL may be unavailable, in which case it never runs. */
export function withField(fn: (f: ParticleField) => void) {
	if (current) fn(current);
	else ready.then(fn);
}

export const field = () => current;
