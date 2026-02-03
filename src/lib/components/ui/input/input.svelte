<script lang="ts">
	import type { HTMLInputAttributes, HTMLInputTypeAttribute } from 'svelte/elements';
	import { cn, type WithElementRef } from '$lib/utils.js';

	type InputType = Exclude<HTMLInputTypeAttribute, 'file'>;

	type Props = WithElementRef<
		Omit<HTMLInputAttributes, 'type'> &
		({ type: 'file'; files?: FileList, error?: string[] } | { type?: InputType; files?: undefined, error?: string[] })
	>;

	let {
		ref = $bindable(null),
		value = $bindable(),
		type,
		files = $bindable(),
		class: className,
		'data-slot': dataSlot = 'input',
		error = [],
		...restProps
	}: Props = $props();
</script>
<div>

	{#if type === "file"}
		<input
			bind:this={ref}
			data-slot={dataSlot}
			class={cn(
			"cursor-pointer transition-all hover:brightness-125 bg-neutral-200/10 backdrop-blur-sm border shadow-neutral-50/20 border-neutral-100/10 ",
			 "selection:bg-primary dark:bg-input/30 selection:text-primary-foreground border-input " +
			  "ring-offset-background placeholder:text-muted-foreground flex h-9 w-full min-w-0 rounded-md border px-3 pt-1.5 text-sm font-medium shadow-xs outline-none disabled:cursor-not-allowed disabled:opacity-50",
			// "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
			"aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
			className
		)}
			type="file"
			bind:files
			bind:value
			{...restProps}
		/>
	{:else}
		<input
			bind:this={ref}
			data-slot={dataSlot}
			class={cn(
			"bg-neutral-200/10 border-neutral-100/10 backdrop-blur-sm border shadow-neutral-50/20 ",
			 "dark:bg-input/30 ring-offset-background placeholder:text-muted-foreground flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
			//"focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
			"aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
			(error?.length > 0 && "border-red-400/20 shadow-red-400/20 bg-red-200/10"),
			className
		)}
			{type}
			bind:value
			{...restProps}
		/>
	{/if}
	{#if error}
		<small class="text-red-400">
			{error}
		</small>
	{/if}
</div>

<style>
    small {
        white-space: pre-wrap;
    }
</style>