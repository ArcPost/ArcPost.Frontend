<script lang="ts">
	import './layout.css';
	import './../themes.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/app/Header.svelte';
	import Footer from '$lib/components/app/Footer.svelte';
	import toast, { Toaster } from 'svelte-french-toast';
	import { gql } from '$lib/gql';
	import { UserData } from '$lib/api/queries';
	import type { IUserData } from '$lib/types';
	import { user } from '$lib/auth';
	import { userData } from '$lib/storages';
	import Logger from 'js-logger';

	let { children } = $props();


	$effect(() => {
		let userId = $user?.id;

		if (userId) {
			console.log(userId);
			gql.request_authed(UserData).then((data) => {
				console.log(data.userById);
				userData.set(data.currentUser as IUserData);
			});
		}
	});

	Logger.useDefaults()
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>ArcPost</title>
</svelte:head>


	<Header />

	<div class="body min-h-full">
		{@render children()}

		<Footer />
	</div>

	<Toaster
		toastOptions={{
    style: "padding: 0.5rem 1rem; color: white; border-radius: 0.25rem; border-width: 1px; border-color: rgb(245,245,245,0.1); background-color: rgb(229,229,229,0.1); box-shadow: 0 0 #0000, 0 0 #0000, 0 4px 6px -1px rgb(0,0,0,0.1), 0 2px 4px -2px rgb(0,0,0,0.1); backdrop-filter: blur(4px);",
    position: "bottom-right"
  }}
	/>

<style>
    .body {
        height: calc(100vh - 5em);
    }
</style>