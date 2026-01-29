<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { Label } from '$lib/components/ui/label';
	import { Input } from '$lib/components/ui/input';
	import * as Card from '$lib/components/ui/card';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { Separator } from '$lib/components/ui/separator';
	import { Send } from 'lucide-svelte';
	import { superForm } from 'sveltekit-superforms';
	import toaster from '$lib/utils/toaster';
  import { goto } from "$app/navigation";

	type loginState = 'login' | 'register' | 'forgot' | 'oauth' | string;
	let pageState = $derived<loginState>(page.params.authParam || 'login');

	let sent = $state<boolean>(false);
  let loading = $state<boolean>(false);


	let { data } = $props();

	let { form, enhance, errors } = superForm(data.form, {
		onResult: ({ result }) => {
			console.log(result);
      loading = false;
			if (result.type === "error") {
				toaster.error(result.error.message);
			} else if (result.type === "failure") {
				toaster.warning(result?.data?.message || "Unknown error occurred.");
			}
		},
		onError: ({ result }) => {
			console.log(result);
		},
		onUpdate: ({ result, cancel }) => {
			if (result.status === 200 && ['register', 'forgot'].includes(pageState)) {
				sent = true;
			}
			if (result.status === 200) {
        console.log(result);
        if (result.data.form.message === "login_success") {
          toaster.success("Login Success!");
          goto(resolve("/"))
        }
			}

			console.log(result, cancel);
		}
	});
</script>

{JSON.stringify($errors)}

<form method="POST" use:enhance action="?/{pageState}">
	<div class="w-full h-screen flex justify-center items-center">
		<Card.Root class="-my-4 w-full max-w-sm">
			{#if pageState === 'register'}
				<Card.Header>
					<Card.Title>Register</Card.Title>
					<Card.Description>
						Hello there!
					</Card.Description>
					<Card.Action>
						or
						<Button variant="link" href={resolve("/auth/login")}>Login</Button>
					</Card.Action>
				</Card.Header>
			{:else if pageState === "login"}
				<Card.Header>
					<Card.Title>Login</Card.Title>
					<Card.Description>
						Welcome back!
					</Card.Description>
					<Card.Action>
						or
						<Button variant="link" href={resolve("/auth/register")}>Register</Button>
					</Card.Action>
				</Card.Header>
			{:else if pageState === "forgot"}
				<Card.Header>
					<Card.Title>Forgot Password?</Card.Title>
					<Card.Description>
						Get an link to reset your password!
					</Card.Description>
					<Card.Action>
						<Button variant="link" href={resolve("/auth/login")} onclick={() => {sent=false}}>Back</Button>
					</Card.Action>
				</Card.Header>
			{/if}


			{#if sent}
				<Card.Content class="flex flex-col items-center gap-8 py-4">
					<Send size="128" />
					<span class="text-center">Email sent! Please check your mailbox. Maybe it's in the "Spam" category.</span>
					<Button variant="link" href={resolve("/auth/login")} onclick={() => {sent=false}}>Back to login</Button>
				</Card.Content>
			{:else}

				<Card.Content>
					<div class="flex flex-col gap-6">
						<div class="grid gap-2">
							<Label for="email">Email</Label>
							<Input name="email" type="email" placeholder="m@example.com" required bind:value={$form.email}
										 error={$errors?.email} />
						</div>
						{#if pageState === "register"}
							<div class="grid gap-2">
								<div class="flex items-center">
									<Label for="password">Username</Label>
								</div>
								<Input name="username" type="text" required bind:value={$form.username} error={$errors?.username} />
							</div>
						{/if}

						{#if pageState !== "forgot"}
							<div class="grid gap-2">
								<div class="flex items-center">
									<Label for="password">Password</Label>
									{#if pageState === "login"}
										<a
											href={resolve("/auth/forgot")}
											class="ms-auto inline-block text-sm underline-offset-4 hover:underline"
										>
											Forgot your password?
										</a>
									{/if}
								</div>
								<Input name="password" type="password" required bind:value={$form.password} error={$errors?.password} />
							</div>
						{/if}
						{#if pageState === "register"}
							<div class="grid gap-2">
								<div class="flex items-center">
									<Label for="confirmPassword">Confirm Password</Label>
								</div>
								<Input name="confirmPassword" type="password" required bind:value={$form.confirmPassword}
											 error={$errors?.confirmPassword} />
							</div>
						{/if}
					</div>
				</Card.Content>
				<Card.Footer class="flex-col gap-5">
					<Button type="submit" name="action" formaction="?/{pageState}" class="w-full" colors="success" onclick={() => {
            loading = true;
					}} loading={loading}>
						{{
							login: "Login",
							register: "Register",
							forgot: "Send"
						}[pageState] || "?"}
					</Button>

					<Separator />

					<Button class="w-full" disabled>Continue with Google</Button>

          <Button class="text-neutral-400" variant="link">Have problems registering / logging in ?</Button>
				</Card.Footer>
			{/if}
		</Card.Root>
	</div>
</form>