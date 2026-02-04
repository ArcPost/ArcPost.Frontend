<script lang="ts">
	import { cn } from '$lib/utils';
	import { blurClasses, userSettings, userData, backendUrl } from '$lib/storages';
	import { CircleUser, Contact, Icon } from 'lucide-svelte';
	import * as Avatar from '$lib/components/ui/avatar/index';
	import { Button } from '$lib/components/ui/button/index';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SettingsItem from '$lib/components/settings/SettingsItem.svelte';
	import SettingsItemHeader from '$lib/components/settings/SettingsItemHeader.svelte';
	import { gql } from '$lib/gql';
	import { UpdateUserMetadata, UploadUserAvatar } from '$lib/api/queries';
	import * as Dialog from '$lib/components/ui/dialog/index';
	import { Input } from '$lib/components/ui/input/index';
	import type { IUserData, IUserSettings } from '$lib/types';
	import toaster from '$lib/utils/toaster';
	import axios, { type AxiosResponse } from 'axios';
	import { auth } from '$lib/auth';
	import type { GraphQLResponse } from 'graphql-request';
	import { ShieldAlert, Sun, TextQuote } from '@lucide/svelte';
	import { Switch } from '$lib/components/ui/switch';


	// avatar
	let inputRef = $state(null);
	// nickname
	let openRenameDialog = $state(false);
	let newNickname = $state($userSettings?.nickName || $userData?.userName || '');
	// desc
	let newDesc = $state($userSettings?.description || '');
	let descEditing = $state(false);


	async function updateUserMetadata(obj: { [key: string]: string | string[] }) {

		const res = await gql.request_authed(UpdateUserMetadata, {
			updateInput: obj
		});
		console.log(res);
		const updatedData = res.updateUserData as { [key: string]: string };
		userSettings.set({ ...$userSettings, ...updatedData } as IUserSettings);
		toaster.success('Accounts infomation updated successfully.');

		openRenameDialog = false;
		return true;
	}

	async function uploadUserAvatar(change) {
		const files = change.target.files;

		if (files && files.length) {
			const file = files[0];

			if (file.size > (1024 * 1024 * 3)) return toaster.error('Image size is too large.');

			await toaster.promise(new Promise((resolve, reject) => {

				gql.request_uploadFile(UploadUserAvatar, file).then((res: GraphQLResponse) => {
					console.log(res);

					if (res.data?.errors) {

						switch (res.data?.errors[0]?.extensions?.code) {
							case 'InvalidAvatarRectSize^400':
								toaster.error('Image ratio must be 1:1');
								break;
							default:
								toaster.error(res.data?.errors[0]?.message);
								break;
						}

						return reject(res.data?.errors);
					}

					const newAvatarUrl = res.data?.data?.uploadUserAvatar?.avatarUrl as string;
					console.log(newAvatarUrl);
					if (!($userSettings && $userData)) return resolve(newAvatarUrl);
					$userData.avatarUrl = newAvatarUrl;
					$userSettings.avatarUrl = newAvatarUrl;
					userData.set({ ...$userData, avatarUrl: newAvatarUrl } as IUserData);
					userSettings.set({ ...$userSettings, avatarUrl: newAvatarUrl } as IUserSettings);
					resolve(newAvatarUrl);

				}).catch((err) => {
					console.error(err);
					reject(err);
				});
				return;
			}), {
				loading: 'Uploading avatar...',
				error: 'Fail to update avatar.',
				success: 'Avatar updated successfully!'
			});
			console.log(file);
		}
	}


</script>

<SettingsItem>
	<SettingsItemHeader icon={CircleUser} title="Avatar">
		<Button onclick={() => inputRef?.click()}>Upload New</Button>
		<Input class="hidden" accept=".png,.jpg,.jpeg,.webp" type="file" bind:ref={inputRef} onchange={uploadUserAvatar} />
	</SettingsItemHeader>

	<div class="flex items-center gap-5">
		<Avatar.Root class="size-48">
			<Avatar.Image src={$userSettings?.avatarUrl} />
			<Avatar.Fallback class="text-8xl">{($userData?.nickName || $userData?.userName || "?")[0]}</Avatar.Fallback>
		</Avatar.Root>

		<span>
			Your Avatar should: <br>
			- Equal or small than 3MB. <br>
			- In format of JPG/PNG/WEBP. <br>
			- In radio of 1:1 <br>
			- Follow the Community Policy.
		</span>
	</div>
</SettingsItem>


<SettingsItem>
	<SettingsItemHeader icon={Contact} title="NickName">
		<Button onclick={() => { openRenameDialog = true }}>Change</Button>
	</SettingsItemHeader>

	<span class="text-4xl underline text-center"> “ {$userSettings?.nickName} ” </span>
</SettingsItem>
<Dialog.Root bind:open={openRenameDialog}>
	<Dialog.Content>
		<Dialog.Header>
			<Dialog.Title>Rename nick name:</Dialog.Title>
		</Dialog.Header>
		<Input bind:value={newNickname} placeholder="User ABC" />
		<Dialog.Footer>
			<Button disabled={(newNickname.length < 2) || (newNickname === $userSettings?.nickName)}
							onclick={async () => await updateUserMetadata({ nickName: newNickname})}>Save
			</Button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>


<SettingsItem>
	<SettingsItemHeader icon={TextQuote} title="Description">

		{#if descEditing}
			<Button onclick={async () => {
				if ($userSettings?.description === newDesc) {
				descEditing = false;
					return
				}
				await updateUserMetadata({ description: newDesc }).then(success => {
				descEditing = false;
				}).catch(error => {
					console.error(error);
					toaster.error(error.message || "Failed to update description.");
				})
			}} colors="success">Save
			</Button>
		{:else}
			<Button onclick={() => { descEditing = true }}>Edit</Button>
		{/if}
	</SettingsItemHeader>

	<per class={cn("p-3 border-l-6  text-lg", descEditing ? "border-l-blue-400/50" : "border-l-neutral-400/50")}>
		{#if descEditing}
			<input bind:value={newDesc} type="text" class="bg-transparent border-0 ring-0 text-lg">
		{:else}
			{$userSettings?.description}
		{/if}
	</per>
</SettingsItem>

<SettingsItem>
	<SettingsItemHeader icon={ShieldAlert} title="Explicit Content Blocker">
		<Switch checked={$userSettings?.contentPreferences.includes("EXPLICIT")} onclick={async () => {
			const isEnable = !$userSettings?.contentPreferences.includes("EXPLICIT");
			await updateUserMetadata({
				contentPreferences: isEnable
					? [...($userSettings?.contentPreferences || []), "EXPLICIT"]
					: $userSettings?.contentPreferences.filter(i => i!=="EXPLICIT") || []
			})
		}} />
	</SettingsItemHeader>

	<span>
		Toggle this switch to filter out charts they may have explicit content.
	</span>
</SettingsItem>
<SettingsItem>
	<SettingsItemHeader icon={Sun} title="Photosensitive Content Blocker">
		<Switch checked={$userSettings?.contentPreferences.includes("PHOTOSENSITIVE")} onclick={async () => {
						const isEnable = !$userSettings?.contentPreferences.includes("PHOTOSENSITIVE");
			await updateUserMetadata({
				contentPreferences: isEnable
					? [...($userSettings?.contentPreferences || []), "PHOTOSENSITIVE"]
					: $userSettings?.contentPreferences.filter(i => i!=="PHOTOSENSITIVE") || []
			})
		}} />
	</SettingsItemHeader>

	<span>
		Toggle this switch to filter out charts they may have photosensitive triggers.
	</span>
</SettingsItem>