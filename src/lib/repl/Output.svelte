<script lang="ts">
	import srcdoc from './srcdoc/index.html?raw';

	type Output = { jobId: number; code: string; tiptap: boolean; tailwind: boolean };
	let {
		output,
		error,
		busy,
		retry
	}: { output?: Output; error: string; busy: boolean; retry: () => void } = $props();
	let compiled = $state(false);
	let iframe = $state<HTMLIFrameElement>();
	let runtimeError = $state('');
	let ready = $state(false);
	let started = 0;

	async function start(frame: HTMLIFrameElement, run: Output) {
		// Ignore subsequent loads if the preview navigates to another page.
		if (started === run.jobId) return;
		started = run.jobId;
		ready = false;
		runtimeError = '';
		try {
			const [runtime, tiptap, tailwind] = await Promise.all([
				import('virtual:preview'),
				run.tiptap ? import('virtual:tiptap') : null,
				run.tailwind ? import('@tailwindcss/browser?raw') : null
			]);
			if (frame !== iframe || run !== output) return;
			frame.contentWindow?.postMessage(
				{
					type: 'run',
					code: run.code,
					modules: { ...runtime.default, ...tiptap?.default },
					tailwind: tailwind?.default
				},
				'*'
			);
		} catch {
			if (frame === iframe)
				runtimeError = 'The preview modules could not load. Check your connection and retry.';
		}
	}
	function receive(event: MessageEvent) {
		if (!iframe || event.source !== iframe.contentWindow) return;
		if (typeof event.data?.error === 'string') runtimeError = event.data.error;
		if (event.data?.ready) ready = true;
	}
</script>

<svelte:window onmessage={receive} />
<section class="flex h-full flex-col bg-white">
	<div
		class="flex h-12 shrink-0 items-center gap-2 overflow-auto border-b border-black/10 px-3 text-sm font-medium whitespace-nowrap text-slate-600"
	>
		<button type="button" aria-pressed={!compiled} onclick={() => (compiled = false)}>
			Result
		</button>
		<button type="button" aria-pressed={compiled} onclick={() => (compiled = true)}>
			Compiled JS
		</button>
		<div class="grow"></div>
		<span role="status" class="text-forest-700">
			{busy ? 'Compiling…' : error || runtimeError ? 'Error' : ready ? 'Ready' : 'Loading…'}
		</span>
	</div>
	{#if error || runtimeError}
		<div role="alert" class="max-h-1/2 overflow-auto bg-red-50 p-4 text-sm text-red-950">
			<strong>{error ? 'Compiler error' : 'Preview error'}</strong>
			<pre class="my-2 wrap-anywhere whitespace-pre-wrap">{error || runtimeError}</pre>
			<button type="button" class="underline" onclick={retry}>Retry</button>
		</div>
	{/if}
	{#if output}
		{@const run = output}
		{#key run.jobId}
			<iframe
				title="Rendered REPL"
				class="min-h-0 w-full grow"
				hidden={compiled || !!error}
				bind:this={iframe}
				{srcdoc}
				sandbox="allow-scripts"
				onload={(e) => start(e.currentTarget as HTMLIFrameElement, run)}
			></iframe>
		{/key}
		{#if compiled && !error}
			<pre
				class="min-h-0 grow overflow-auto bg-slate-950 p-4 text-sm/6 wrap-anywhere whitespace-pre-wrap text-slate-100">{run.code}</pre>
		{/if}
	{/if}
</section>

<style>
	button {
		padding: 0.35rem 0.6rem;
		border-radius: 0.35rem;
	}
	button:hover,
	button[aria-pressed='true'] {
		color: #073517;
		background: #f2f8f4;
	}
</style>
