<script>
	import Repl from '#lib/repl/index.svelte';
	let components = [
		{
			id: 0,
			name: `App`,
			type: 'svelte',
			source: `<script>
	let count = $state(0);

	function increment() {
		count += 1;
	}
<\/script>

<button class="m-4 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50" onclick={increment}>
	clicks: {count}
</button>`
		}
	];
</script>

<svelte:head>
	<title>Svelte 5 REPL | Svelteboard</title>
	<meta
		name="description"
		content="Compile and preview Svelte components in a browser worker. Edit multiple files, inspect JavaScript and copy your code."
	/>
	<meta
		name="keywords"
		content="svelte, svelteboard, svelte tutorials, svelte resources, svelte tools, svelte repl"
	/>
	<meta name="author" content="Svelteboard" />
	<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
</svelte:head>

<h1 class="sr-only">Svelte 5 REPL</h1>
<div class="h-[calc(100dvh-4rem)] min-h-96"><Repl {components} /></div>
