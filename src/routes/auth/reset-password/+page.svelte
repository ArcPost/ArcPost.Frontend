<script lang="ts">
	import { page } from '$app/state';
	import { GlobeX } from 'lucide-svelte';
	import * as Card from '$lib/components/ui/card';
	import { Label } from '$lib/components/ui/label';
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';
	import axios from 'axios';
	import { backendUrl, passwordRegex } from '$lib/storages';
	import toaster from '$lib/utils/toaster';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let email = page.url.searchParams.get('email');
	let resetCode = page.url.searchParams.get('resetCode') || page.url.searchParams.get('amp;resetCode');

	console.log(page.url.searchParams);

	let new_password = $state('');
	let confirm_new_password = $state('');


	async function resetPassword() {
		await axios.post(backendUrl + '/api/auth/reset-password', {
			email,
			resetCode,
			newPassword: new_password
		}).then((response) => {
			if (response.status === 200) {
				toaster.success('Password Reset Successfully!');
				goto(resolve('/auth/login'));
			}
		}).catch((error) => {
			if (error.status === 401) {
				toaster.error('Invalid url.');
			} else if (error.status === 400) {
				toaster.error('Url might expired.');
			} else {
				toaster.error(error.message || 'Failed to reset your password!');
			}
		});
	}
</script>

<div class="w-full h-screen flex justify-center items-center">

	{#if [email, resetCode].includes(null)}
		<div class="flex flex-col items-center gap-5">
			<GlobeX size="128" />
			<span class="text-2xl text-center">
				Failed to read you links, <br>please make sure you copy the entire link.
			</span>
		</div>
	{:else}

		<Card.Root class="-my-4 w-full max-w-sm">
			<Card.Header>
				<Card.Title>
        <span class="text-2xl text-center">
          Resetting you password
        </span>
				</Card.Title>
				<Card.Description>

				</Card.Description>
			</Card.Header>
			<Card.Content class="gap-5 flex flex-col">

				<div class="grid gap-2">
					<Label for="new-password">New Password</Label>
					<Input
						required
						type="password"
						name="new-password"
						bind:value={new_password}
						error={(!passwordRegex.test(new_password) && new_password.length > 0) ? [
            "Password must: \n" +
             "- More than 8 characters.\n" +
              "- At lease 1 Upper and Lower Case alphabetic characters.\n" +
              "- At lease 1 number characters."
            ] : []}
					/>
				</div>

				<div class="grid gap-2">
					<Label for="confirm-new-password"> Confirm New Password</Label>
					<Input
						required
						type="password"
						name="confirm-new-password"
						bind:value={confirm_new_password}
						error={(new_password !== confirm_new_password && confirm_new_password.length > 0) ? ["Password didn't match"] : []}
					/>
				</div>
			</Card.Content>

			<Card.Footer>
				<Button class="w-full" colors="success" onclick={resetPassword}>
					Submit
				</Button>
			</Card.Footer>

		</Card.Root>

	{/if}
</div>
