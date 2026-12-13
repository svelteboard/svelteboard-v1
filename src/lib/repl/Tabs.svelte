<script lang="ts">
	let {
		files,
		current = $bindable(),
		add,
		remove,
		reset
	}: {
		files: { name: string; type: string; source: string }[];
		current: number;
		add: () => void;
		remove: () => void;
		reset: () => void;
	} = $props();
	let copied = $state('');
	async function copy() {
		try {
			await navigator.clipboard.writeText(files[current].source);
			copied = 'Copied';
		} catch {
			copied = 'Copy failed';
		}
		setTimeout(() => (copied = ''), 1800);
	}
</script>

<div
	class="flex h-12 shrink-0 items-center gap-1 overflow-x-auto bg-slate-950 px-2 text-sm font-medium whitespace-nowrap text-slate-300"
>
	{#each files as file, i (file.name + '.' + file.type)}
		<button
			type="button"
			class="aria-pressed:bg-white/10 aria-pressed:text-white"
			aria-pressed={current === i}
			onclick={() => (current = i)}
		>
			{file.name}.{file.type}
		</button>
		{#if current === i && i > 0}
			<button type="button" aria-label={'Remove ' + file.name} onclick={remove}>×</button>
		{/if}
	{/each}
	<button type="button" aria-label="Add component" onclick={add}>+</button>
	<div class="grow"></div>
	<button type="button" aria-live="polite" onclick={copy}>{copied || 'Copy'}</button>
	<button type="button" onclick={reset}>Reset</button>
</div>

<style>
	button {
		padding: 0.35rem 0.6rem;
		border-radius: 0.35rem;
	}
	button:hover {
		background: #334155;
		color: white;
	}
</style>
