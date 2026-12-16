import { ScrollTrigger } from './scroll';
import { withField } from '$lib/gl/store';
import type { ParticleField } from '$lib/gl/field';

export const isMobile = () => matchMedia('(max-width: 860px)').matches;

/**
 * While `trigger` is the active section, it owns the particle field: `apply` runs on entry
 * from either direction. Sections are contiguous, so exactly one owns the field at a time.
 */
export function fieldScene(
	trigger: Element,
	apply: (f: ParticleField, mobile: boolean) => void,
	opts: { start?: ScrollTrigger.Vars['start']; end?: ScrollTrigger.Vars['end']; onUpdate?: (self: ScrollTrigger) => void } = {}
) {
	const st = ScrollTrigger.create({
		trigger,
		start: opts.start ?? 'top 55%',
		end: opts.end ?? 'bottom 55%',
		onToggle: (self) => {
			if (self.isActive) withField((f) => apply(f, isMobile()));
		},
		onUpdate: opts.onUpdate
	});
	// A section that is already active when created (e.g. the top of a page) claims the field now.
	if (st.isActive) withField((f) => apply(f, isMobile()));
	return st;
}
