<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import Tabs from './Tabs.svelte';
	import CodeMirror from './CodeMirror.svelte';
	import Output from './Output.svelte';

	type File = { name: string; type: string; source: string };
	let {
		components = [{ name: 'App', type: 'svelte', source: '<h1>Hello!</h1>' }],
		onchange
	}: { components?: File[]; onchange?: (files: File[]) => void } = $props();
	const initial = untrack(() =>
		components.map(({ name, type, source }) => ({ name, type, source }))
	);
	let files = $state(initial.map((file) => ({ ...file })));
	let current = $state(0);
	let serial = 0;
	let revision = $state(0);
	let preview = $state(false);
	let split = $state(50);
	let workshop: HTMLDivElement;
	let error = $state('');
	let busy = $state(true);
	let output = $state.raw<{ jobId: number; code: string; tiptap: boolean; tailwind: boolean }>();
	let worker: Worker | undefined;
	let jobId = 0;
	let timer: ReturnType<typeof setTimeout>;
	let timeout: ReturnType<typeof setTimeout>;

	function stop() {
		clearTimeout(timer);
		clearTimeout(timeout);
		worker?.terminate();
		worker = undefined;
	}
	function fail() {
		stop();
		error = 'The compiler worker stopped. Retry to restart it without losing your code.';
		busy = false;
	}
	function compile(delay = 150) {
		clearTimeout(timer);
		clearTimeout(timeout);
		const id = ++jobId;
		busy = true;
		error = '';
		timer = setTimeout(() => {
			try {
				if (!worker) {
					worker = new Worker(new URL('./worker.js', import.meta.url), {
						type: 'module',
						name: 'Svelte compiler'
					});
					worker.onerror = (event) => {
						event.preventDefault();
						fail();
					};
					worker.onmessageerror = fail;
					worker.onmessage = ({ data }) => {
						if (data.jobId !== jobId) return;
						clearTimeout(timeout);
						busy = false;
						if (data.error) error = data.error;
						else
							output = {
								...data,
								tailwind: files.some((file) => /\bclass\s*[:=]/.test(file.source))
							};
					};
				}
				worker.postMessage({ components: $state.snapshot(files), jobId: id });
				timeout = setTimeout(fail, 20000);
			} catch {
				fail();
			}
		}, delay);
	}
	onMount(() => {
		compile(0);
		return stop;
	});
	function changed() {
		onchange?.($state.snapshot(files));
		compile();
	}
	function add() {
		let name;
		do {
			name = 'Component' + ++serial;
		} while (files.some((file) => file.name === name));
		files.push({ name, type: 'svelte', source: '<p>' + name + '</p>' });
		current = files.length - 1;
		changed();
	}
	function remove() {
		if (!current) return;
		files.splice(current, 1);
		current = 0;
		changed();
	}
	function reset() {
		if (!confirm('Discard edits and restore the original files?')) return;
		files = initial.map((file) => ({ ...file }));
		current = 0;
		revision++;
		changed();
	}
</script>

<div bind:this={workshop} class="not-prose flex h-full min-h-0 flex-col bg-white">
	<div class="flex justify-center gap-4 border-b border-black/10 py-1 md:hidden">
		<button type="button" aria-pressed={!preview} onclick={() => (preview = false)}>Editor</button>
		<button type="button" aria-pressed={preview} onclick={() => (preview = true)}>Preview</button>
	</div>
	<div class="flex min-h-0 grow" style:--split={split + '%'}>
		<div
			class="flex min-w-0 w-full flex-col bg-gray-950 md:w-(--split) {preview
				? 'max-md:hidden'
				: ''}"
		>
			<Tabs {files} bind:current {add} {remove} {reset} />
			{#key revision + ':' + files[current].name}
				<CodeMirror
					file={files[current]}
					update={(source: string) => {
						files[current].source = source;
						changed();
					}}
				/>
			{/key}
		</div>
		<input
			name="split"
			type="range"
			aria-label="Editor width"
			min="25"
			max="75"
			bind:value={split}
			class="w-2 shrink-0 cursor-col-resize touch-none appearance-none bg-slate-700 hover:bg-forest-600 max-md:hidden"
			onpointerdown={(event) => {
				event.preventDefault();
				event.currentTarget.setPointerCapture(event.pointerId);
			}}
			onpointermove={(event) => {
				if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
				const { left, width } = workshop.getBoundingClientRect();
				split = Math.round(Math.min(75, Math.max(25, (100 * (event.clientX - left)) / width)));
			}}
		/>
		<div class="min-w-0 flex-1 {preview ? '' : 'max-md:hidden'}">
			<Output {output} {busy} {error} retry={() => compile(0)} />
		</div>
	</div>
	{#if error && !preview}<button
			type="button"
			class="bg-red-50 p-2 text-red-800 md:hidden"
			onclick={() => (preview = true)}
		>
			View compiler error
		</button>{/if}
</div>

<style>
	input::-webkit-slider-thumb {
		appearance: none;
	}
	input::-moz-range-thumb {
		opacity: 0;
	}
	button {
		padding: 0.4rem 0.75rem;
	}
	button[aria-pressed='true'] {
		color: #073517;
		background: #deede3;
		border-radius: 0.4rem;
	}
</style>
