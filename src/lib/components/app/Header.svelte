<script lang="ts">
	import { user, isAuthenticated } from '$lib/auth';
	import { Button } from '$lib/components/ui/button';
	import { LogIn } from 'lucide-svelte';
	import { resolve } from '$app/paths';
	import { gql } from '$lib/gql';
	import { HeaderUserData } from '$lib/api/querys';


	let userData = $state(null);

	$effect(() => {
		let userId = $user?.id;

		if (userId) {
			console.log(userId);
			gql.request(HeaderUserData, { userId }).then((data) => {

				console.log(data.userById);
				userData = data.userById;
			});
		}
	})

</script>

<header
	class="bg-neutral-900/50 backdrop-blur-sm shadow-neutral-800/50 shadow-xl py-5 px-10 flex flex-row h-[5em] sticky top-0 z-90">
	<a class="grow flex items-baseline" href={resolve('/')}>
		<span class="text-2xl font-bold">ArcPost</span>
		<sub>α0.1</sub>
	</a>


	{#if $isAuthenticated}
		{userData}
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