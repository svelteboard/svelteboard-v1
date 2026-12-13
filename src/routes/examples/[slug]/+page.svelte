<script>
	import Repl from '#lib/repl/index.svelte';
	import { examples } from '#lib/examples/index.js';
	let { data } = $props();
	let example = $derived(data.example);
</script>

<svelte:head>
	<title>{example.title} in Svelte 5 | Svelteboard</title>
	<meta name="description" content={example.description} />
	<meta property="og:title" content={example.title + ' in Svelte 5'} />
</svelte:head>
<div class="mx-auto w-full max-w-7xl px-4 py-8 sm:px-8">
	<h1 class="text-3xl font-semibold tracking-tight text-pretty">{example.title}</h1>
	<p class="mt-3 text-slate-600">{example.description}</p>
	<p class="my-5 text-forest-800"><strong>Try it.</strong> {example.tryIt}</p>
	<div class="h-[60dvh] min-h-104 overflow-clip rounded-xl ring-1 ring-black/10">
		{#key example.slug}<Repl components={example.components} />{/key}
	</div>
	<details class="py-6">
		<summary class="font-semibold">Read the source</summary>
		{#each example.components as file (file.name)}
			<h2 class="mt-4">{file.name}.svelte</h2>
			<pre
				class="mt-2 overflow-auto rounded-lg bg-slate-950 p-4 text-sm text-white">{file.source}</pre>
		{/each}
	</details>
	<nav class="flex flex-wrap gap-6 text-forest-800 underline">
		{#each examples.filter((e) => e.slug !== example.slug) as other (other.slug)}<a
				href={'/examples/' + other.slug}
			>
				{other.title}
			</a>{/each}
	</nav>
</div>
