<script lang="ts">
	import { cn } from '$lib/utils';
	import type { WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import {type Icon as IconType} from 'lucide-svelte';

	let {
		class: className,
		title,
		children,
		icon: Icon,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		children: Snippet;
		className?: string;
		icon: typeof IconType,
		title: string;
	} = $props();
</script>


<div class={cn("flex justify-between", className)} {...restProps}>
		<span class="text-2xl flex gap-2">
			<Icon class="size-7" />

			{title}
		</span>
	<span class="flex items-center justify-center">{@render children()}</span>
</div>