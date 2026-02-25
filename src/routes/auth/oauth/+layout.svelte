<script lang="ts">
	import * as Card from '$lib/components/ui/card';

	let { children } = $props();
</script>

<div class="w-full h-full flex justify-center items-center">
		<Card.Root class="-my-4 w-full max-w-sm">
			{@render children()}
		</Card.Root>
</div>
