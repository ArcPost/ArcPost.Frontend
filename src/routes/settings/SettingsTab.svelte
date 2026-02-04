<script>
import { Settings } from 'lucide-svelte';
import { cn } from '$lib/utils';
import { blurClasses } from '$lib/storages';
</script>

<div class="flex h-full justify-center items-center flex-col">
	<Settings class="size-20" />
	<span class="text-4xl">Settings</span>
	<span class="text-xl text-neutral-400">Welcome to settings page.</span>

	<div class="flex w-4/5 justify-center items-center flex-wrap gap-3 mt-5">
		<div class={cn(blurClasses, "p-5 w-2/5")}>
			test
		</div>
		<div class={cn(blurClasses, "p-5 w-2/5")}>
			test
		</div>
		<div class={cn(blurClasses, "p-5 w-2/5")}>
			test
		</div>
		<div class={cn(blurClasses, "p-5 w-2/5")}>
			test
		</div>
	</div>
</div>