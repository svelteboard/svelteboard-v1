<script>
	import Repl from '#lib/repl/index.svelte';
	import { examples } from '#lib/examples/index.js';
	let files = $state(examples[2].components);
</script>

<div class="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8">
	<h1 class="text-3xl font-semibold tracking-tight">REPL scratchpad</h1>
	<p class="my-5">
		Edit either file or add a component. The JSON below the editor includes every file in the
		project.
	</p>
	<div class="h-[60dvh] min-h-104 overflow-clip rounded-xl ring-1 ring-black/10">
		<Repl components={examples[2].components} onchange={(updated) => (files = updated)} />
	</div>
	<h2 class="mt-6 text-xl font-semibold">Project JSON</h2>
	<textarea
		aria-label="Project JSON"
		name="project"
		class="mt-2 h-52 w-full rounded-lg font-mono"
		readonly
		value={JSON.stringify(files, null, 2)}
		onfocus={(event) => event.currentTarget.select()}></textarea>
</div>
