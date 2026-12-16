/**
 * The full-screen colour wipe the layout owns. Anything that would otherwise show the page
 * half-built (a language change, a jump from the footer back to the top past every pinned
 * section) runs its work underneath it.
 */
type Runner = (work: () => void | Promise<void>, opts?: { fast?: boolean }) => Promise<void>;

let runner: Runner | null = null;
export const provideCurtain = (fn: Runner) => (runner = fn);

export function underCurtain(work: () => void | Promise<void>, opts?: { fast?: boolean }) {
	if (runner) return runner(work, opts);
	return Promise.resolve(work());
}
