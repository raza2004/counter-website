<script lang="ts">
	/** Text that rolls up to a copy of itself on hover. Wrap it in a link or button. */
	let { text }: { text: string } = $props();
</script>

<span class="roll" aria-label={text}>
	<span class="roll__in" aria-hidden="true">
		<span>{text}</span>
		<span>{text}</span>
	</span>
</span>

<style>
	.roll {
		display: inline-block;
		overflow: hidden;
		height: 1.25em;
		line-height: 1.25em;
		vertical-align: bottom;
	}
	:global(html:is(:lang(ar), :lang(ur), :lang(hi))) .roll {
		height: 1.7em;
		line-height: 1.7em;
	}
	.roll__in {
		display: flex;
		flex-direction: column;
		transition: transform 600ms var(--ease);
	}
	:global(a:hover) > .roll .roll__in,
	:global(button:hover) > .roll .roll__in,
	:global(a:focus-visible) > .roll .roll__in {
		transform: translateY(-50%);
	}
</style>
