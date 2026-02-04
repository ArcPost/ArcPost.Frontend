<script lang="ts">
	import * as Empty from "$lib/components/ui/empty/index.js";
	import { Button } from '$lib/components/ui/button';
	import { SearchAlert, TriangleAlert } from 'lucide-svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<Empty.Root class="h-full">
	<Empty.Header>
			<TriangleAlert class="size-20" />
		<Empty.Title class="text-8xl">{page.status}</Empty.Title>
		<Empty.Description class="text-4xl">{page.error?.message}</Empty.Description>
		<Empty.Description>{JSON.stringify(page.error)}</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<Button href={resolve("/")}>Home</Button>
	</Empty.Content>
</Empty.Root>