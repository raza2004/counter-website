<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, coarsePointer, reducedMotion } from '$lib/motion/scroll';

	let dot: HTMLDivElement;
	let ring: HTMLDivElement;
	let label = $state('');
	let mode = $state<'idle' | 'link' | 'label'>('idle');
	let shown = $state(false);
	let enabled = $state(false);

	onMount(() => {
		if (coarsePointer() || reducedMotion()) return;
		enabled = true;
		document.documentElement.classList.add('has-cursor');
		const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
		const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
		const rx = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3.out' });
		const ry = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3.out' });

		const move = (e: PointerEvent) => {
			shown = true;
			dx(e.clientX);
			dy(e.clientY);
			rx(e.clientX);
			ry(e.clientY);
		};
		const over = (e: Event) => {
			const el = (e.target as Element).closest?.('[data-cursor], a, button, input, label');
			if (!el) {
				mode = 'idle';
				return;
			}
			const text = el.getAttribute('data-cursor');
			label = text ?? '';
			mode = text ? 'label' : 'link';
		};
		const leaveWindow = () => (shown = false);

		addEventListener('pointermove', move, { passive: true });
		addEventListener('pointerover', over, { passive: true });
		document.addEventListener('pointerleave', leaveWindow);
		return () => {
			removeEventListener('pointermove', move);
			removeEventListener('pointerover', over);
			document.removeEventListener('pointerleave', leaveWindow);
			document.documentElement.classList.remove('has-cursor');
		};
	});
</script>

<div class="cursor" class:shown={shown && enabled} aria-hidden="true">
	<div class="ring {mode}" bind:this={ring}>
		<span class="ring__shape"></span>
		<span class="ring__label">{label}</span>
	</div>
	<div class="dot" class:hide={mode === 'label'} bind:this={dot}></div>
</div>

<style>
	.cursor {
		position: fixed;
		inset: 0;
		z-index: 200;
		pointer-events: none;
		opacity: 0;
		transition: opacity 300ms;
	}
	.cursor.shown {
		opacity: 1;
	}
	.dot,
	.ring {
		position: fixed;
		top: 0;
		left: 0;
	}
	.dot {
		width: 6px;
		height: 6px;
		margin: -3px 0 0 -3px;
		border-radius: 50%;
		background: var(--ink);
		transition: opacity 200ms;
	}
	.dot.hide {
		opacity: 0;
	}
	.ring__shape {
		position: absolute;
		left: -20px;
		top: -20px;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		border: 1px solid rgb(42 22 55 / 0.3);
		transition:
			transform 500ms var(--ease),
			background-color 400ms var(--ease),
			border-color 400ms var(--ease);
	}
	.ring.link .ring__shape {
		transform: scale(1.5);
		border-color: var(--accent);
		background: rgb(46 59 255 / 0.08);
	}
	.ring.label .ring__shape {
		transform: scale(2.3);
		border-color: transparent;
		background: var(--accent);
	}
	.ring__label {
		position: absolute;
		/* Physical corner: without it, right-to-left pages hang the label off the other side. */
		left: 0;
		top: 0;
		transform: translate(-50%, -50%) scale(0.6);
		opacity: 0;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--accent-ink);
		white-space: nowrap;
		transition:
			opacity 300ms,
			transform 500ms var(--ease);
	}
	.ring.label .ring__label {
		opacity: 1;
		transform: translate(-50%, -50%) scale(1);
	}
	:global(html.has-cursor),
	:global(html.has-cursor *) {
		cursor: none !important;
	}
</style>
