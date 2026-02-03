<script lang="ts">
	import { cn } from '$lib/utils';
	import { Ellipsis, Paintbrush, Settings, User, type Icon as IconType } from 'lucide-svelte';
	import * as Item from '$lib/components/ui/item/index.js';
	import * as Tabs from '$lib/components/ui/tabs/index.js';
	import SettingsTab from './SettingsTab.svelte';

	const blurClasses = 'bg-neutral-600/40 backdrop-blur-sm shadow-lg rounded-xl border border-neutral-300/20';

	interface ITabItem {
		title: string;
		tabName: string;
		icon: typeof IconType;
	}

	function createTabItem(title: string, icon: typeof IconType): ITabItem {
		return { title, tabName: title.toLowerCase(), icon };
	};
	const tabItems: ITabItem[] = [
		createTabItem('Accounts', User),
		createTabItem('Appearances', Paintbrush),
		createTabItem('Others', Ellipsis)
	];


	let tab = $state('');

	function changeTab(newTab: string): void {
		tab = newTab;
	}


</script>


<div class="flex flex-col items-center justify-center h-full">
	<div class={cn("w-full max-w-4xl h-full max-h-[60vh] flex p-5", blurClasses)}>
		<Tabs.Root value={tab} orientation="vertical">
			{#snippet child({ props })}
				<div {...props} class={cn(blurClasses, "max-w-1/3 w-fit p-5 gap-1 flex flex-col")} >
					<a href={null} onclick={() => changeTab("")}
						 class="text-3xl font-bold flex items-center gap-2 mb-5 cursor-pointer">
						<Settings size="32" />
						Settings
					</a>


					{#each tabItems as item (item.title)}
						{@const Icon = item.icon}
							<Item.Root size="sm" selected={tab === item.tabName}>
								{#snippet child({ props })}
									<a onclick={() => changeTab(item.tabName)} {...props}>
										<Item.Media>
											<Icon class="size-6" />
										</Item.Media>
										<Item.Content>
											<Item.Title class="text-xl">{item.title}</Item.Title>
										</Item.Content>
									</a>
								{/snippet}
							</Item.Root>
					{/each}
				</div>

				<Tabs.Content value=""><SettingsTab /></Tabs.Content>
				<Tabs.Content value="accounts">
					Make changes to your account here.
				</Tabs.Content>
			{/snippet}
		</Tabs.Root>


	</div>
</div>