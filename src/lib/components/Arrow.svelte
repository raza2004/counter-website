<script lang="ts">
	let { dir = 'up-right', size = 16 }: { dir?: 'up-right' | 'right' | 'up' | 'down'; size?: number } = $props();
	const rotate = $derived({ 'up-right': 0, right: 45, up: -45, down: 135 }[dir]);
</script>

<svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" style:rotate="{rotate}deg">
	<path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
</svg>
