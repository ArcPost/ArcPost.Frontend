<script lang="ts">
	import { page } from '$app/state';
	import { gql } from '$lib/gql';
	import { UserDataByUserName } from '$lib/api/queries';
	import type { IUserData } from '$lib/types';
	import { UserPlus, UserX } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import { cn } from '$lib/utils';
	import { blurClasses } from '$lib/storages';
	import * as Avatar from '$lib/components/ui/avatar';

	const userName = page.params.userId;

	let notFound = $state<boolean>(false);
	let userData: IUserData | null = $state<IUserData | null>(null);

	$effect(() => {

		gql.request_authed(UserDataByUserName, {
			userName
		}).then(res => {
			console.log(res);
			userData = res.userByName as IUserData;
		}).catch(err => {
			console.log(err);
			notFound = true;
		});
	});

</script>


<div class="w-full min-h-full flex justify-center overflow-auto">

	{#if notFound}
		<div class="flex flex-col h-screen justify-center items-center gap-6">
			<UserX class="size-32" />
			<span class="text-5xl">User Not Found.</span>
			<Button onclick={() => history.back()}>Back</Button>
		</div>

	{:else if userData}


		<div class="w-200 min-h-full mt-100">

			<div class={cn(blurClasses, "p-5 flex flex-col gap-5")}>

				<div class="flex gap-5">
					<Avatar.Root class="size-48 -mt-30 bg-[#242424]">
						<Avatar.Image src={userData.avatarUrl} />
						<Avatar.Fallback class="text-9xl">{(userData.nickName || userData.userName || "?")[0]}</Avatar.Fallback>
					</Avatar.Root>

					<div class="flex flex-col flex-1">

						{#if userData.nickName}
							<span class="text-4xl font-bold">{userData.nickName}</span>
							<span class="text-xl">{userData.userName}</span>
						{:else}
							<span class="text-4xl font-bold">{userData.userName}</span>
						{/if}
						<span class="text-neutral-600">{userData.id}</span>
					</div>

					<Button size="lg"><UserPlus /> Follow</Button>
				</div>

				<pre class="border-l-neutral-400/50 border-l-4 px-5 py-2">{userData.description}</pre>
			</div>

		</div>
	{:else}
		<div class="flex flex-col h-screen justify-center items-center gap-6">
			loading
		</div>
	{/if}

</div>