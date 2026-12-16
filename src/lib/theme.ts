import { gsap, ScrollTrigger } from '$lib/motion/scroll';

/**
 * Section colour worlds. A section opts in with data-theme="lilac" and the whole page fades
 * to that colour while the section holds the middle of the screen.
 */
export const THEMES = {
	pistachio: '#cde0a4',
	lilac: '#cbbef0',
	butter: '#f3dd80',
	peach: '#f7b896',
	rose: '#f2a9c8'
} as const;

export type ThemeName = keyof typeof THEMES;

let triggers: ScrollTrigger[] = [];
let current = '';

function paint(name: string, duration = 1) {
	const colour = THEMES[name as ThemeName];
	if (!colour || name === current) return;
	current = name;
	gsap.to(document.documentElement, { '--canvas': colour, duration, ease: 'power2.inOut', overwrite: true });
	document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colour);
}

/** Wires every [data-theme] section on the current page. Call after each page mounts. */
export function bindThemes() {
	triggers.forEach((t) => t.kill());
	triggers = [];
	const sections = [...document.querySelectorAll<HTMLElement>('[data-theme]')];
	sections.forEach((el, i) => {
		// A pinned section is wrapped in a spacer; measure the spacer so the colour holds while pinned.
		const host = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;
		const st = ScrollTrigger.create({
			trigger: host,
			start: 'top 50%',
			end: 'bottom 50%',
			onToggle: (self) => self.isActive && paint(el.dataset.theme!)
		});
		triggers.push(st);
		if (i === 0 && !st.isActive && scrollY < innerHeight * 0.5) paint(el.dataset.theme!, 0);
		else if (st.isActive) paint(el.dataset.theme!, 0);
	});
}
