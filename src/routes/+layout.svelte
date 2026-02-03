<script lang="ts">
	import './layout.css';
	import './../themes.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/app/Header.svelte';
	import Footer from '$lib/components/app/Footer.svelte';
	import toast, { Toaster } from 'svelte-french-toast';
	import { auth } from '$lib/auth';
	import { logger } from '@sentry/sveltekit';

	let { children } = $props();

	logger.info('Test log');
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>ArcPost</title>
</svelte:head>

<Header />

<div class="mt-[-2.5em] body h-full">
	{@render children()}
</div>

<Footer />

<Toaster
	toastOptions={{
    style: "padding: 0.5rem 1rem; color: white; border-radius: 0.25rem; border-width: 1px; border-color: rgb(245,245,245,0.1); background-color: rgb(229,229,229,0.1); box-shadow: 0 0 #0000, 0 0 #0000, 0 4px 6px -1px rgb(0,0,0,0.1), 0 2px 4px -2px rgb(0,0,0,0.1); backdrop-filter: blur(4px);",
    position: "bottom-right"
  }}
/>

<style>
	.body {
			height: calc(100vh - 2.5em);
	}
</style>