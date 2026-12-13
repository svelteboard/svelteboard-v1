<script>
	import Repl from '#lib/repl/index.svelte';
	import { examples } from '#lib/examples/index.js';
</script>

<svelte:head>
	<title>Svelte 5 examples and browser REPL | Svelteboard</title>
	<meta
		name="description"
		content="Edit real Svelte 5 components in your browser. Try a live ticket total, a searchable list and a reusable rating input, then copy the code."
	/>
	<meta property="og:title" content="Svelteboard | Interactive Svelte 5 examples" />
</svelte:head>
<section class="bg-forest-900 text-white">
	<div class="mx-auto max-w-7xl px-4 pt-8 pb-18 sm:px-8 sm:pt-12">
		<h1 class="max-w-[30ch] text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
			Svelte 5 by example
		</h1>
		<p class="mt-4 max-w-[56ch] text-pretty text-forest-200 sm:text-lg">
			Move the slider, edit the price and watch the total change. Copy the component into your own
			project.
		</p>
	</div>
</section>
<div class="mx-auto -mt-10 w-full max-w-7xl px-4 pb-12 sm:px-8">
	<div class="h-[clamp(27rem,57dvh,38rem)] overflow-clip rounded-xl bg-white ring-1 ring-black/10">
		<Repl components={examples[0].components} />
	</div>
	<h2 class="mt-10 text-2xl font-semibold tracking-tight text-forest-950">Try a coding exercise</h2>
	<div class="mt-4 grid gap-5 md:grid-cols-3">
		{#each examples as example (example.slug)}
			<a
				class="rounded-xl border border-forest-900/15 p-5 hover:bg-forest-50"
				href={'/examples/' + example.slug}
			>
				<h3 class="font-semibold text-forest-800">{example.title}</h3>
				<p class="mt-2 text-pretty text-slate-600">{example.description}</p>
			</a>
		{/each}
	</div>
</div>
