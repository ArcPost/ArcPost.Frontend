<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
import { blurClasses } from '$lib/storages';
	import type { HTMLAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';


let {
	class: className,
	children,
	...restProps
}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
	children: Snippet;
	className?: string;
} = $props();
</script>


<div class={cn(blurClasses, "flex flex-col p-5 gap-4", className)} {...restProps}>
	{@render children()}
</div>

