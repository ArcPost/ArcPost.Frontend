<script lang="ts">
	import { page } from '$app/state';
	import { gql } from '$lib/gql';
	import { UpdateFollowState, UserDataByUserName } from '$lib/api/queries';
	import type { FollowUserResponse, IUserData, IUserDataDetails } from '$lib/types';
	import { Check, UserPlus, UserX } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import { cn } from '$lib/utils';
	import { blurClasses } from '$lib/storages';
	import { userData } from '$lib/storages';
	import * as Avatar from '$lib/components/ui/avatar';
	import { Separator } from '$lib/components/ui/separator';

	const userName = page.params.userId;

	let notFound = $state<boolean>(false);
	let userDetails: IUserDataDetails | null = $state<IUserDataDetails | null>(null);

	$effect(() => {
		gql.request_authed(UserDataByUserName, {
			userName,
			userId: $userData?.id || ""
		}).then(res => {
			console.log(res);
			userDetails = res.userByName as IUserDataDetails;
		}).catch(err => {
			console.log(err);
			notFound = true;
		});
	});


	async function toggleFollow () {
		if (!userDetails) return;
		const res = await gql.request_authed(UpdateFollowState, {
			targetId: userDetails.id,
			action: (userDetails.followers.includes($userData?.id || "")) ? "UNFOLLOW" : "FOLLOW"
		})

		console.log(res.updateFollowState);
		const result = res.updateFollowState as FollowUserResponse;
		if (result.isSuccess) {
			userDetails.followers = (userDetails.followers.includes($userData?.id || ""))
			? userDetails.followers.filter(uid => uid !== $userData?.id)
			: [...userDetails.followers, $userData?.id || ""];
		}
	}

</script>


<div class="w-full min-h-full flex justify-center overflow-auto">

	{#if notFound}
		<div class="flex flex-col h-screen justify-center items-center gap-6">
			<UserX class="size-32" />
			<span class="text-5xl">User Not Found.</span>
			<Button onclick={() => history.back()}>Back</Button>
		</div>

	{:else if userDetails}


		<div class="w-200 min-h-full mt-100 gap-10 flex flex-col">

			<div class={cn(blurClasses, "p-5 flex flex-col gap-5")}>
				<div class="flex gap-5">
					<Avatar.Root class="size-48 -mt-30 bg-[#242424]">
						<Avatar.Image src={userDetails.avatarUrl} />
						<Avatar.Fallback
							class="text-9xl">{(userDetails.nickName || userDetails.userName || "?")[0]}</Avatar.Fallback>
					</Avatar.Root>

					<div class="flex flex-col flex-1">
						{#if userDetails.nickName}
							<span class="text-4xl font-bold">{userDetails.nickName}</span>
							<span class="text-xl">{userDetails.userName}</span>
						{:else}
							<span class="text-4xl font-bold">{userDetails.userName}</span>
						{/if}
						<span class="text-neutral-600">{userDetails.id}</span>
					</div>

					{#if userDetails.followers.includes($userData?.id || "")}
						<Button size="lg" onclick={toggleFollow} colors="success">
							<Check />
							Followed
						</Button>
					{:else}
						<Button size="lg" onclick={toggleFollow}>
							<UserPlus />
							Follow
						</Button>
					{/if}
				</div>

				<pre class="border-l-neutral-400/50 border-l-4 px-5 py-2">{userDetails.description}</pre>
			</div>

			<div class={cn(blurClasses, "p-5 flex flex-col gap-5")}>
				<span>Status</span>
				<div class="flex justify-around text-center">
					<div class="flex flex-col">
						<span class="text-4xl">{userDetails.followers.length}</span>
						<span>Followers</span>
					</div>
					<div class="flex flex-col">
						<span class="text-4xl">{userDetails.following.length}</span>
						<span>Following</span>
					</div>
				</div>
			</div>

		</div>
	{:else}
		<div class="flex flex-col h-screen justify-center items-center gap-6">
			loading
		</div>
	{/if}

</div>