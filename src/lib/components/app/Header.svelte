<script lang="ts">
	import { user, isAuthenticated, auth } from '$lib/auth';
	import { Button } from '$lib/components/ui/button';
	import { LogIn, LogOut, Settings } from 'lucide-svelte';
	import { resolve } from '$app/paths';
	import { gql } from '$lib/gql';
	import { HeaderUserData } from '$lib/api/queries';
	import type { UserData } from '$lib/types';
	import * as Avatar from "$lib/components/ui/avatar/index.js";
	import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
	import { goto } from '$app/navigation';

	let userData = $state<UserData | null>(null);

	$effect(() => {
		let userId = $user?.id;

		if (userId) {
			console.log(userId);
			gql.request_authed(HeaderUserData).then((data) => {
				console.log(data.userById);
				userData = data.currentUser as UserData;
			});
		}
	})

</script>

<header class="bg-neutral-900/50 backdrop-blur-sm shadow-neutral-800/50 shadow-xl py-5 px-10 flex flex-row h-[5em] sticky top-0 z-90 items-center">
	<a class="flex items-baseline" href={resolve('/')}>
		<span class="text-2xl font-bold">ArcPost</span>
		<sub>α0.1</sub>
	</a>
	<div class="grow"></div>

	{#if $isAuthenticated && userData}
		<DropdownMenu.Root>
			<DropdownMenu.Trigger class="cursor-pointer">
				<Avatar.Root>
					<Avatar.Image src={userData.avatarUrl} alt="user avatar" />
					<Avatar.Fallback>{(userData.nickName || userData.userName)[0]}</Avatar.Fallback>
				</Avatar.Root>
			</DropdownMenu.Trigger>
			<DropdownMenu.Content class="z-100 mt-2" align="end">
				<DropdownMenu.Group>
					{#if userData.nickName}
						<DropdownMenu.Label class="text-2xl">{userData.nickName}</DropdownMenu.Label>
						<DropdownMenu.Label>{userData.userName}</DropdownMenu.Label>
					{:else}
						<DropdownMenu.Label class="text-2xl">{userData.userName}</DropdownMenu.Label>
					{/if}
					<DropdownMenu.Separator />
					<DropdownMenu.Item onclick={() => goto(resolve("/settings"))}><Settings/> Settings</DropdownMenu.Item>
					<DropdownMenu.Item class="text-red-500" onclick={() => {
						auth.logout();
						window.location.reload();
					}}>
						<LogOut /> Logout
					</DropdownMenu.Item>
				</DropdownMenu.Group>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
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