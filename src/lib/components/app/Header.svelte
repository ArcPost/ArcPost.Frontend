<script lang="ts">
	import { user, isAuthenticated, auth } from '$lib/auth';
	import { Button } from '$lib/components/ui/button';
	import { ChevronDown, DiscAlbum, LogIn, LogOut, Settings, Upload, User } from 'lucide-svelte';
	import { resolve } from '$app/paths';
	import { gql } from '$lib/gql';
	import type { IUserData } from '$lib/types';
	import * as Avatar from "$lib/components/ui/avatar/index.js";
	import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
	import { goto } from '$app/navigation';
	import { userData } from '$lib/storages';


</script>

<header class="bg-neutral-900/50 broder-b-2 border-neutral-400/25 backdrop-blur-sm shadow-neutral-800/50 shadow-xl py-5 px-30 flex flex-row h-[5em] sticky top-0 z-50 items-center gap-5">
	<a class="flex items-baseline" href={resolve('/')}>
		<span class="text-2xl font-bold">ArcPost</span>
		<sub>α0.1</sub>
	</a>
	<div class="grow flex items-center mx-5">

		{#each ["Charts"] as item (item)}
		<a
			class="px-3 py-2 hover:bg-neutral-400/25 cursor-pointer rounded text-lg transition-colors"
			href={resolve(`/${item.toLowerCase()}`)}
		>
			{item}
		</a>
		{/each}

	</div>











	{#if $isAuthenticated && $userData}
		<DropdownMenu.Root>
			<DropdownMenu.Trigger class="cursor-pointer">
				<Button><Upload /> Upload <ChevronDown /></Button>
			</DropdownMenu.Trigger>
			<DropdownMenu.Content class="z-100 mt-2" align="end">
				<DropdownMenu.Group>

					<DropdownMenu.Item onclick={() => goto(resolve(`/uploads/charts`))}><DiscAlbum/> Charts</DropdownMenu.Item>

				</DropdownMenu.Group>
			</DropdownMenu.Content>
		</DropdownMenu.Root>


		<DropdownMenu.Root>
			<DropdownMenu.Trigger class="cursor-pointer">
				<Avatar.Root>
					<Avatar.Image src={$userData.avatarUrl} alt="user avatar" />
					<Avatar.Fallback>{($userData.nickName || $userData.userName)[0]}</Avatar.Fallback>
				</Avatar.Root>
			</DropdownMenu.Trigger>
			<DropdownMenu.Content class="z-100 mt-2" align="end">
				<DropdownMenu.Group>
					{#if $userData.nickName}
						<DropdownMenu.Label class="text-2xl pb-0">{$userData.nickName}</DropdownMenu.Label>
						<DropdownMenu.Label class="text-lg pt-0">{$userData.userName}</DropdownMenu.Label>
					{:else}
						<DropdownMenu.Label class="text-2xl">{$userData.userName}</DropdownMenu.Label>
					{/if}
					<DropdownMenu.Separator />

					<DropdownMenu.Item onclick={() => goto(resolve(`/user/${$userData?.userName}`))}><User/> Profile</DropdownMenu.Item>
					<DropdownMenu.Item onclick={() => goto(resolve("/settings"))}><Settings/> Settings</DropdownMenu.Item>

					<DropdownMenu.Item class="text-red-400" onclick={() => {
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