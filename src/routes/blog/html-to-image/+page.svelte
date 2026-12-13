<script>
	import Card from './Card.svelte';
	import source from './Card.svelte?raw';
	import Repl from '#lib/repl/index.svelte';
	import { component } from '#lib/examples/index.js';
</script>

<div class="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8">
	<h1 class="text-3xl font-semibold tracking-tight">Export a Svelte component as a PNG</h1>
	<p class="mt-4 max-w-[70ch] text-pretty leading-7">
		Edit the title and subtitle directly on the card. Generate a 1200 × 630 image for a link
		preview, then save it from your browser.
	</p>
	<div class="max-w-2xl"><Card /></div>
	<h2 class="mt-6 text-xl font-semibold">Try a different design</h2>
	<p class="my-4 max-w-[70ch] text-pretty leading-7">
		The <a class="underline" href="https://github.com/bubkoo/html-to-image">html-to-image</a> library
		draws the card on a canvas. Setting the canvas size and pixel ratio keeps the output dimensions consistent
		across devices. Change the gradient below and generate another version.
	</p>
	<div class="h-[65dvh] min-h-108 overflow-clip rounded-xl ring-1 ring-black/10">
		<Repl components={[component(source)]} />
	</div>
</div>
