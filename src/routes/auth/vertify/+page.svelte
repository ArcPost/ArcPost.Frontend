<script lang="ts">

	import { page } from '$app/state';
  import { CircleCheck, CircleX, GlobeX } from "lucide-svelte";
	import { Spinner } from '$lib/components/ui/spinner';
	import axios from 'axios';
	import { backendUrl } from '$lib/storages';
	import { Button } from '$lib/components/ui/button';
	import { resolve } from '$app/paths';

	let userId = page.url.searchParams.get('userId');
	let code = page.url.searchParams.get('code') || page.url.searchParams.get('amp;code');;

	let success = $state<boolean | null>(null);

	console.log(page.url.search);

	$effect(() => {
		axios.get(backendUrl + '/api/auth/confirm-email' + page.url.search.replace("amp;", "")).then((res) => {
			if (res.status === 200) {
				success = true;
			}
		}).catch((err) => {
			console.error(err);
			success = false;
		});
	});



</script>
<div class="w-full h-screen flex justify-center items-center">

	{#if [userId, code].includes(null)}
		<div class="flex flex-col items-center gap-5">
			<GlobeX size="128" />
			<span class="text-2xl text-center">
				Failed to read you links, <br>please make sure you copy the entire link.
			</span>
		</div>
	{:else if success === null}
		<div class="flex flex-col items-center gap-5">
			<Spinner class="size-16" />
			<span class="text-2xl text-center">
				Verifying your email...
			</span>
		</div>
	{:else if success}
		<div class="flex flex-col items-center gap-5">
			<CircleCheck size="128" />
			<span class="text-2xl text-center">
				Email Verified.
			</span>
			<Button href={resolve("/auth/login")}>Back to Login</Button>
		</div>
	{:else}
    <div class="flex flex-col items-center gap-5">
      <CircleX size="128" />
      <span class="text-2xl text-center">
        Verification Failed.
			</span>
    </div>
	{/if}
</div>