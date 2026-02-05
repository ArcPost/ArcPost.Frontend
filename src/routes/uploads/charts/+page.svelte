<script lang="ts">
	import { cn } from '$lib/utils';
	import { blurClasses, classes, genres } from '$lib/storages';
	import { Separator } from '$lib/components/ui/separator';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import toaster from '$lib/utils/toaster';
	import Logger from 'js-logger';
	import { BlobReader, type Entry, TextWriter, ZipReader } from '@zip.js/zip.js';
	import yaml from 'yaml';
	import type { IChartMetadata, IIndex, IIndexFile, IProjectMetadata, ISettingsFile, IUploadChart } from '$lib/types';
	import * as Tabs from '$lib/components/ui/tabs/index.js';
	import * as Select from '$lib/components/ui/select/index.js';
	import { Label } from '$lib/components/ui/label';
	import { Switch } from '$lib/components/ui/switch';
	import { Sparkles } from 'lucide-svelte';
	import { gql } from '$lib/gql';
	import { UploadChart } from '$lib/api/queries';
	import { Spinner } from '$lib/components/ui/spinner';

	let step = $state<number>(1);
	const next = () => {
		step++;
	};

	const rules = [
		'The uploaded chart was created by you or in collaboration, or the original author has consented to its upload.',
		'The uploaded chart will be public and can be download by everyone.',
		'The publication of this score does not infringe upon the rights of any third party. This website assumes no responsibility for any consequences resulting from this.',
		'I had read and accept ArcPost\'s ToS and Privacy Policy'
	];


	let uploadedCharts = $state<{ [key: string]: IUploadChart }>({});
	const handleChartUpload = async (change) => {

		const logger = Logger.get('uploads.charts.arcpkg_reader');

		logger.info(`Receives ${change.target.files.length} files.`);
		if (change.target.files.length < 1) return toaster.error('Please select a file to upload.');
		for (const file of change.target.files) {
			if (!file.name.endsWith('.arcpkg')) return toaster.error(`File ${file.name} is not arcpkg.`);

			logger.info(`Trying to read ${file.name}`);

			// init metadata
			const projectMetaData: IProjectMetadata = {
				genre: 'OTHERS',
				chartShowIndex: -1,
				searchTags: '',
				source: '',
				title: ''
			};
			const chartsMetadata: IChartMetadata[] = [];
			let jacket;

			// read arcpkg

			const zipFileReader = new BlobReader(file);
			const zipReader = new ZipReader(zipFileReader);
			const entries = await zipReader.getEntries();

			logger.info(`Found ${entries.length} entries`);

			// read index.yml
			const indexFileEntry = entries.find(e => e.filename === 'index.yml');
			if (!indexFileEntry || indexFileEntry.directory) return toaster.error(`Cannot find index.yml for ${file.name}`);
			const indexFileWriter = new TextWriter();
			const indexFileString = await indexFileEntry.getData(indexFileWriter);
			const indexYml = yaml.parse(indexFileString) as IIndexFile;
			if (indexYml.length < 1) return toaster.error(`Invalid index.yml format in ${file.name}.`);
			const indexData: IIndex = indexYml[0];
			if (indexData.type !== 'level') return toaster.error(`${file.name} is not a level.`);
			if (Object.keys(uploadedCharts).includes(indexData.identifier)) return toaster.error(`Duplicate identifier.`);
			const identifier = indexData.identifier;


			// read settings file
			const settingFileEntry = entries.find(e => e.filename === `${indexData.directory}/${indexData.settingsFile}`);
			if (!settingFileEntry || settingFileEntry.directory) return toaster.error(`Cannot find settings file for ${file.name}`);
			const settingFileWriter = new TextWriter();
			const settingFileString = await settingFileEntry.getData(settingFileWriter);
			const settingYml = yaml.parse(settingFileString) as ISettingsFile;
			if (settingYml.charts.length < 1) return toaster.error(`Cannot find any chart for ${file.name}`);


			// verify files appear (must: audio, chart)
			let index = 0;
			for (const chart of settingYml.charts) {
				const audioFileEntry = entries.find(e => e.filename === `${indexData.directory}/${chart.audioPath}`);
				if (!audioFileEntry || audioFileEntry.directory) return toaster.error(`Cannot find audio for chart ${chart.title} in ${file.name}`);
				const chartFileEntry = entries.find(e => e.filename === `${indexData.directory}/${chart.audioPath}`);
				if (!chartFileEntry || chartFileEntry.directory) return toaster.error(`Cannot find chartdata for chart ${chart.title} in ${file.name}`);

				// check if have jacket art
				if (chart.jacketPath) {
					const jacketEntry = entries.find(e => e.filename === `${indexData.directory}/${chart.jacketPath}`);
					if (jacketEntry && !jacketEntry.directory) {
						jacket = jacketEntry;
					}
				}

				// init metadata
				chartsMetadata.push({
					index: index,
					chartMetadata: {
						classifier: 'NORMAL',
						previewUrl: '',
						isHidden: false
					}
				});
				settingYml.charts[index].index = index;

				if (chart.title) projectMetaData.title = chart.title;

				index++;
			}

			if (chartsMetadata.length === 1) {
				projectMetaData.chartShowIndex = 0;
			}

			// close
			uploadedCharts[identifier] = {
				orgFile: file,
				indexFile: indexData,
				settingsFile: settingYml,
				metaData: projectMetaData,
				chartsMetadata: chartsMetadata
			};
			if (jacket) uploadedCharts[identifier].jacket = jacket;
			await zipReader.close();
		}

		// finish
		next();
	};

	let currentIdentifier = $state<string>();

	let loading = $state<boolean>(false);
	let progress = $state<number>(0);
	let submitCharts = async () => {
		loading = true;

		for (const [identifier, chartData] of Object.entries(uploadedCharts)) {

			const res = await gql.request_with_file(UploadChart, {
				projectSettingsInput: {
					projectMetadata: chartData.metaData,
					chartMetadataEntries: chartData.chartsMetadata
				},
				file: null
			}, chartData.orgFile).catch(e => {
				toaster.error(`Failed to submit chart ${identifier}: ${e.message}`);
			});

			console.log(res);
			if (res.data.errors) {
				toaster.error(`Failed to submit chart ${identifier}: ${res.data.errors[0].extensions.code}`);
			} else {
				progress++;

			}
		}

		loading = false;
	};
</script>


<div class="w-full min-h-full flex justify-center">
	<div class="w-150 min-h-full my-100 gap-10 flex flex-col">

		<div class={cn(blurClasses, "flex flex-col gap-4 p-5")}>
			<span class="text-3xl">0. Rules you must know.</span>
			<Separator />
			<div class="flex flex-col">
				{#each rules as rule (rule)}
					<span>- {rule}</span>
				{/each}
			</div>
			<Separator />
			<Button onclick={next} disabled={step !== 0}>Accept and Continue</Button>
		</div>

		{#if step > 0}
			<div class={cn(blurClasses, "flex flex-col gap-4 p-5")}>
				<span class="text-3xl">1. Upload arcpkg(s).</span>
				<Separator />

				<Input multiple type="file" accept=".arcpkg" onchange={handleChartUpload} disabled={step !== 1} />
			</div>
		{/if}

		{#if step > 1}
			<div class={cn(blurClasses, "flex flex-col gap-4 p-5")}>
				<span class="text-3xl">2. Fill in data</span>

				<Separator />

				<div class="grid w-full items-center gap-1.5">
					<Label for="currentIdentifier">Identifier</Label>
					<Select.Root name="currentIdentifier" type="single" bind:value={currentIdentifier}>
						<Select.Trigger class="w-full overflow-hidden">{currentIdentifier}</Select.Trigger>
						<Select.Content>

							{#each Object.entries(uploadedCharts) as [identifier, data] (identifier)}
								<Select.Item class={cn(data.metaData.chartShowIndex === -1 && "text-red-500") }
														 value={identifier}>{identifier}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</div>

				{#if currentIdentifier && uploadedCharts[currentIdentifier]}

					<div class="flex w-full justify-around">
						<div class="flex flex-col w-full max-w-4/9 gap-2">
							<div class="grid w-full items-center gap-1.5">
								<Label for="title">Title</Label>
								<Input name="title" type="text" required
											 bind:value={uploadedCharts[currentIdentifier].metaData.title} />
							</div>
							<div class="grid w-full items-center gap-1.5">
								<Label for="sources">Sources</Label>
								<Input name="sources" type="text" bind:value={uploadedCharts[currentIdentifier].metaData.source} />
							</div>
						</div>

						<div class="flex flex-col w-full max-w-4/9 gap-2">

							<div class="grid w-full items-center gap-1.5">
								<Label for="SearchTags">SearchTags</Label>
								<Input name="SearchTags" type="text"
											 bind:value={uploadedCharts[currentIdentifier].metaData.searchTags} />
							</div>
							<div class="grid w-full items-center gap-1.5">
								<Label for="genres">Genres</Label>
								<Select.Root name="genres" type="single" bind:value={uploadedCharts[currentIdentifier].metaData.genre}>
									<Select.Trigger
										class="w-full overflow-hidden">{uploadedCharts[currentIdentifier].metaData.genre}</Select.Trigger>
									<Select.Content>
										{#each genres as genre (genre)}
											<Select.Item value={genre}>{genre}</Select.Item>
										{/each}
									</Select.Content>
								</Select.Root>
							</div>
						</div>
					</div>

					{@const currentChart = uploadedCharts[currentIdentifier].metaData.chartShowIndex}
					<div class="flex gap-3">
						{#each uploadedCharts[currentIdentifier].settingsFile.charts as chart (chart.difficulty)}
							<a
								class={cn(
									"py-2 px-6 border rounded-lg text-center cursor-pointer shadow-xl transition-all",
									currentChart === chart.index && "brightness-300"
									)}
								style={`background-color: color-mix(in srgb, ${chart.difficultyColor || "#A1A1A1"} 25%, transparent);`}
								href={null} onclick={() => {
									if (!currentIdentifier) return
									uploadedCharts[currentIdentifier].metaData.chartShowIndex = chart.index;
								}}
							>
								<span class="font-bold">{chart.difficulty}</span>
								<br>
								<span>{chart.charter}</span>
							</a>
						{/each}
					</div>

					{#if uploadedCharts[currentIdentifier].chartsMetadata[currentChart]}
						{@const chartMetadata = uploadedCharts[currentIdentifier].chartsMetadata[currentChart].chartMetadata}
						<div class="flex flex-col w-full gap-4">
							<div class="flex gap-4 items-end">

								<div class="grid w-1/2 items-center gap-1.5">
									<Label for="class">Class</Label>
									<Select.Root name="class" type="single" bind:value={chartMetadata.classifier}>
										<Select.Trigger
											class="w-full overflow-hidden">{chartMetadata.classifier}</Select.Trigger>
										<Select.Content>
											{#each classes as c (c)}
												<Select.Item value={c}>{c}</Select.Item>
											{/each}
										</Select.Content>
									</Select.Root>
								</div>


								<div class="flex items-center space-x-2 py-3">
									<Switch name="hide-chart" bind:checked={chartMetadata.isHidden} />
									<Label for="hide-chart">Hide Chart</Label>
								</div>

							</div>

							<div class="grid w-full items-center gap-1.5">
								<Label for="previewUrl">Preview URL</Label>
								<Input name="previewUrl" type="url" bind:value={chartMetadata.previewUrl} />
							</div>

						</div>
					{/if}
				{/if}
				<Separator />
				<Button onclick={next}
								disabled={step !== 2 || !Object.values(uploadedCharts).every(c => c.metaData.chartShowIndex !== -1)}>
					Continue and Upload
				</Button>
			</div>

		{/if}

		{#if step > 2}
			<div class={cn(blurClasses, "flex flex-col gap-4 p-5")}>
				<span class="text-3xl">3. Submit Chart(s)</span>
				<Separator />

				<div class="flex justify-center">
					<span class="text-8xl">{progress}/{Object.keys(uploadedCharts).length}</span>
				</div>
				<Separator />
				{#if loading}
					<Button disabled={true}>
						<Spinner />
						Submitting
					</Button>
				{:else if progress === 0}
					<Button onclick={submitCharts} disabled={step !== 3}>Submit</Button>
				{:else}
					<Button colors="success">Done
						<Sparkles />
					</Button>
				{/if}
			</div>
		{/if}
	</div>
</div>