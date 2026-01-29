<script>
	import { Check, LogIn, Save } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Dialog from '$lib/components/ui/dialog/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { Label } from '$lib/components/ui/label/index.js';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import toast from 'svelte-french-toast';
	import toaster from '$lib/utils/toaster.ts';


	let saved = $state(false);
</script>

<div class="h-screen flex justify-center flex-col gap-5 min-w-[50vw] px-50">

	<span class="text-3xl">ArcPost.Frontend Component Designs</span>
	<Separator />

	<span class="text-2xl">Buttons</span>
	<div class="flex flex-wrap items-center gap-2 md:flex-row">
		<Button>Button</Button>
		<Button colors="success">Success</Button>
		<Button colors="warning">Warning</Button>
		<Button colors="error">Error</Button>
		<Button variant="link">links</Button>
		<Button size="icon" aria-label="Submit">
			<Check />
		</Button>
	</div>

	<Separator />
	<span class="text-2xl">Inputs</span>

	<div class="grid w-full max-w-sm items-center gap-1.5">

		<Label for="email">Email</Label>
		<div class="flex items-center gap-2 md:flex-row">
			<Input type="email" id="email" placeholder="Email" class="max-w-xs " />

			<Button size="icon" aria-label="Submit" colors={saved ? "success" : "default"} onclick={() => {
			saved = true;
			setTimeout(() => saved = false, 2000);
		}}>
				{#if saved}
					<Check />
				{:else}
					<Save />
				{/if}
			</Button>

		</div>
	</div>

	<div class="grid w-full max-w-sm items-center gap-1.5">
		<Label for="file">Picture</Label>
		<Input id="file" type="file" />
	</div>

	<Separator />
	<span class="text-2xl">Dialogs</span>

	<Dialog.Root>
		<form>
			<Dialog.Trigger>
				<Button>Dialog</Button>
			</Dialog.Trigger>
			<Dialog.Content class="sm:max-w-[425px]">
				<Dialog.Header>
					<Dialog.Title>Edit profile</Dialog.Title>
					<Dialog.Description>
						Make changes to your profile here. Click save when you&apos;re done.
					</Dialog.Description>
				</Dialog.Header>
				<div class="grid gap-4">
					<div class="grid gap-3">
						<Label for="name-1">Name</Label>
						<Input id="name-1" name="name" defaultValue="Pedro Duarte" />
					</div>
					<div class="grid gap-3">
						<Label for="username-1">Username</Label>
						<Input id="username-1" name="username" defaultValue="@peduarte" />
					</div>
				</div>
				<Dialog.Footer>
					<Button type="submit">Save changes</Button>
				</Dialog.Footer>
			</Dialog.Content>
		</form>
	</Dialog.Root>


	<Separator />
	<span class="text-2xl">Toast</span>
	<div class="flex flex-wrap items-center gap-2 md:flex-row">
		<Button onclick={() => toaster.toast("Test")}>Button</Button>
		<Button onclick={() => toaster.success("Success")} colors="success">Success</Button>
		<Button onclick={() => toaster.warning("Warning")} colors="warning">Warning</Button>
		<Button onclick={() => toaster.error("Error")} colors="error">Error</Button>
		<Button onclick={() => toaster.promise(new Promise((resolve, reject) => setTimeout(() => Math.random() > 0.5 ? resolve(null) : reject(), 1000)), {
		loading: 'Loading...',
		success: 'Success!',
		error: 'Error.',
	})}>
			Promise
		</Button>
	</div>
</div>