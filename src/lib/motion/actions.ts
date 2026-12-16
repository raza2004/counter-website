import { gsap, reducedMotion, coarsePointer } from './scroll';

/** Pulls an element toward the cursor while hovered, its label a little further than its body. */
export function magnetic(node: HTMLElement, strength = 0.35) {
	if (coarsePointer() || reducedMotion()) return;
	const inner = node.querySelector<HTMLElement>('[data-magnetic-inner]');
	const move = (e: PointerEvent) => {
		const r = node.getBoundingClientRect();
		const x = e.clientX - (r.left + r.width / 2);
		const y = e.clientY - (r.top + r.height / 2);
		gsap.to(node, { x: x * strength, y: y * strength, duration: 0.6, ease: 'power3.out' });
		if (inner) gsap.to(inner, { x: x * strength * 0.5, y: y * strength * 0.5, duration: 0.6, ease: 'power3.out' });
	};
	const leave = () => {
		gsap.to(node, { x: 0, y: 0, duration: 1.1, ease: 'elastic.out(1, 0.35)' });
		if (inner) gsap.to(inner, { x: 0, y: 0, duration: 1.1, ease: 'elastic.out(1, 0.35)' });
	};
	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', leave);
	return {
		destroy() {
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', leave);
		}
	};
}

/** Tilts a card in 3D toward the cursor and moves a glare highlight with it. */
export function tilt(node: HTMLElement, max = 10) {
	if (coarsePointer() || reducedMotion()) return;
	gsap.set(node, { transformPerspective: 900 });
	const move = (e: PointerEvent) => {
		const r = node.getBoundingClientRect();
		const px = (e.clientX - r.left) / r.width;
		const py = (e.clientY - r.top) / r.height;
		node.style.setProperty('--gx', `${px * 100}%`);
		node.style.setProperty('--gy', `${py * 100}%`);
		gsap.to(node, { rotateY: (px - 0.5) * max, rotateX: -(py - 0.5) * max, duration: 0.7, ease: 'power3.out' });
	};
	const leave = () => gsap.to(node, { rotateY: 0, rotateX: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)' });
	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', leave);
	return {
		destroy() {
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', leave);
		}
	};
}
