<script>
	import { examples } from '#lib/examples/index.js';
	const commands = { npm: 'npx', pnpm: 'pnpm dlx', bun: 'bunx', yarn: 'yarn dlx' };
	let manager = $state('npm');
	let command = $derived(
		commands[manager] +
			' sv create my-app\ncd my-app\n' +
			manager +
			' install\n' +
			manager +
			' run dev'
	);
	let status = $state('Copy');
	async function copy() {
		try {
			await navigator.clipboard.writeText(command);
			status = 'Copied';
		} catch {
			status = 'Select the commands to copy';
		}
		setTimeout(() => (status = 'Copy'), 1800);
	}
</script>

<svelte:head>
	<title>SvelteKit setup commands and Svelte 5 snippets | Svelteboard</title>
	<meta
		name="description"
		content="Start a SvelteKit project with npm, pnpm, Bun or Yarn and try editable Svelte 5 components."
	/>
</svelte:head>
<div class="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8">
	<h1 class="text-3xl font-semibold tracking-tight">Start a SvelteKit project</h1>
	<p class="mt-4">
		Choose a package manager and follow the prompts from the <a
			class="underline"
			href="https://svelte.dev/docs/cli/sv-create"
		>
			Svelte CLI
		</a>.
	</p>
	<div class="mt-6 flex flex-wrap gap-2">
		{#each Object.keys(commands) as name (name)}
			<button
				type="button"
				class="rounded-md px-3 py-2 hover:bg-forest-50 aria-pressed:bg-forest-100"
				aria-pressed={name === manager}
				onclick={() => (manager = name)}
			>
				{name}
			</button>
		{/each}
	</div>
	<div class="mt-3 max-w-2xl rounded-xl bg-slate-950 p-5 text-white">
		<button
			type="button"
			class="float-right rounded-md bg-white/10 px-3 py-1 hover:bg-white/20"
			onclick={copy}
		>
			{status}
		</button>
		<pre class="whitespace-pre-wrap">{command}</pre>
	</div>
	<h2 class="mt-10 text-xl font-semibold">Copy a component</h2>
	{#each examples as example (example.slug)}
		<p class="mt-3 text-forest-800 underline">
			<a href={'/examples/' + example.slug}>{example.title}</a>
		</p>
	{/each}
</div>
