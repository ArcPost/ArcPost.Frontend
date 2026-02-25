<script lang="ts">

	import { isAuthenticated } from '$lib/auth';
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';

	$effect(() => {
		(async () => {
			console.log($isAuthenticated);
			if ($isAuthenticated) {
				await goto(resolve('/'));
			}
		})();
	});

	let { children } = $props();

</script>
{@render children()}