<script lang="ts">

	import { Spinner } from '$lib/components/ui/spinner/index';
	import axiosInstance from '$lib/axiosInstance';
	import { page } from '$app/state';
	import toaster from '$lib/utils/toaster';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Button } from '$lib/components/ui/button';
	import { auth } from '$lib/auth';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	type IRData = INewUserRD | ILoginRD;
	interface INewUserRD {
		name: string;
		email: string;
		picture: string;
		externalLoginToken: string;
	}
	interface ILoginRD {
		accessToken: string;
		accessTokenExpiry: string;
		refreshToken: string;
		refreshTokenExpiry: string;
	}
	type IMode = 'loading' | 'new' | 'select' | 'done'

	let mode: IMode = $state<IMode>('loading');
	let token = $state<string>();

	let username = $state<string>("");



	$effect(() => {
		(async () => {
			const res = await axiosInstance.get('/auth/google/callback' + page.url.search + "&isPersistent=true");
			console.log(res);
			if (res.status === 200) {
				const rData: IRData = res.data as IRData;
				if ("externalLoginToken" in rData) {
					if (rData.name) username = rData.name;
					token = rData.externalLoginToken;
					mode = "new";
				} else if ("accessToken" in rData) {
					const authed = await auth.loginWithToken(rData.accessToken, rData.accessTokenExpiry, rData.refreshToken, rData.refreshTokenExpiry);
					if (authed) {
						toaster.success("Login successfully!");
						await goto(resolve("/"));
					} else {
						toaster.error("Failed to login! Please try again!");
						await goto(resolve("/auth/login"));
					}
				}
			} else {
				toaster.error('Failed to login with google.');
			}
		})();
	});

	const createNewAccount = async () => {
		if ((username.length < 3)) return toaster.error("Invalid username, must be at least 3 characters.");
		if (!token) return toaster.error("No token, please try to login again.");

		const res = await axiosInstance.post('/auth/google/create', {
			externalLoginToken: token,
			userName: username,
			IsPersistent: true
		}).catch((err) => {
			console.log(err);
			return err
		})
		console.log(res);
		if (res.status === 200) {
			toaster.success("Successfully created account!");
			const tokens = res.data as ILoginRD;
			await auth.loginWithToken(tokens.accessToken, tokens.accessTokenExpiry, tokens.refreshToken, tokens.refreshTokenExpiry);
			// location.assign(location.origin);
		} else {
			if (res.data.errors) toaster.error(`Failed to create account: ${res.data.errors[0].description || res.data.errors[0].code}.`)
			else if (res.data.code === "DuplicateUserName") toaster.error("Username had been taken!")
			else toaster.error("Failed to create account!");
		}
	}

</script>


<div class="text-center flex flex-col items-center gap-4 px-8">
	{#if mode === "loading"}

		<Spinner class="size-12" />
		<span>Logging in...</span>

	{:else if mode === "new"}
		<span class="text-3xl font-bold">Create a new Account</span>
		<div class="grid gap-2 w-full">
			<div class="flex items-center">
				<Label for="username">Username</Label>
			</div>
			<Input name="username" bind:value={username} />
		</div>
		<Button class="w-full" onclick={createNewAccount}>Confirm</Button>
	{/if}
</div>