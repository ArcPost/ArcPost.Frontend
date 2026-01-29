<script lang="ts">
	import { isAuthenticated } from '$lib/auth';
	import { Button } from '$lib/components/ui/button';
	import { LogIn } from 'lucide-svelte';
	import { resolve } from '$app/paths';
	import { Avatar } from 'bits-ui';
</script>

<header class="bg-neutral-900/50 backdrop-blur-sm shadow-neutral-800/50 shadow-xl py-5 px-10 flex flex-row">
	<a class="grow flex items-baseline" href={resolve('/')}>
		<span class="text-2xl font-bold">ArcPost</span>
		<sub>α0.1</sub>
	</a>


	{#if $isAuthenticated}
		Logged in
	{:else}
		<div class="flex items-center justify-between gap-1">
			<Button variant="link" href={resolve("/auth/register")}>
				Register
			</Button>
			<Button href={resolve("/auth/login")}>
				<LogIn />
				Login
			</Button>
		</div>
	{/if}
</header>