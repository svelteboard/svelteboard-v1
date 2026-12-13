<script>
	import Repl from './repl/index.svelte';
	import { component } from './examples/index.js';
	let { title, source, children } = $props();
</script>

<div class="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8">
	<h1 class="text-3xl font-semibold tracking-tight text-pretty">{title}</h1>
	<div
		class="my-5 max-w-[74ch] space-y-3 leading-7 text-slate-700 [&_a]:text-forest-800 [&_a]:underline"
	>
		{@render children()}
	</div>
	<div class="h-[60dvh] min-h-108 overflow-clip rounded-xl ring-1 ring-black/10">
		<Repl components={[component(source)]} />
	</div>
</div>
