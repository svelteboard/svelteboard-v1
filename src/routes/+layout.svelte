<script>
	import { page } from '$app/state';
	import '../app.css';
	import tutorials from './blog/tutorials.json';
	let { children } = $props();
	let open = $state(false);
	const links = [
		['/blog', 'Tutorials'],
		['/snippets', 'Snippets'],
		['/repl', 'REPL'],
		['https://github.com/svelteboard/svelteboard-v1', 'GitHub']
	];
	let canonical = $derived('https://svelteboard.com' + page.url.pathname);
	let article = $derived(tutorials.find((t) => t.url === page.url.pathname));
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta property="og:image" content="https://svelteboard.com/preview.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<link rel="canonical" href={canonical} />
	<meta property="og:url" content={canonical} />
	<meta property="og:site_name" content="Svelteboard" />
	{#if article}
		<title>{article.title} | Svelteboard</title>
		<meta name="description" content={article.preview} />
		<meta property="og:title" content={article.title} />
		<meta property="og:description" content={article.preview} />
		<meta property="og:type" content="article" />
	{/if}
</svelte:head>

{#snippet nav()}
	{#each links as [href, label] (href)}
		<a
			{href}
			aria-current={page.url.pathname === href ? 'page' : undefined}
			onclick={() => (open = false)}
			class="py-2 hover:underline aria-current:underline underline-offset-4"
		>
			{label}
		</a>
	{/each}
{/snippet}

<div class="isolate flex min-h-dvh flex-col antialiased">
	<header class="bg-forest-900 text-white">
		<div
			class="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between px-4 sm:px-8"
		>
			<div class="text-xl font-semibold tracking-tight">
				<a href="/" aria-label="Homepage" onclick={() => (open = false)}>Svelteboard</a>
			</div>
			<nav class="flex items-center gap-7 font-medium text-forest-100 max-lg:hidden">
				{@render nav()}
			</nav>
			<button
				type="button"
				aria-expanded={open}
				class="rounded-md px-3 py-2 hover:bg-white/10 lg:hidden"
				onclick={() => (open = !open)}
			>
				{open ? 'Close' : 'Menu'}
			</button>
			{#if open}<nav class="flex w-full flex-col pb-4 lg:hidden">{@render nav()}</nav>{/if}
		</div>
	</header>
	<main class="flex min-w-0 grow flex-col">{@render children()}</main>
	{#if page.url.pathname !== '/repl'}
		<footer class="border-t border-forest-950/10">
			<nav
				aria-label="Footer"
				class="mx-auto flex max-w-7xl flex-wrap gap-6 px-4 py-6 text-forest-800 sm:px-8 sm:text-sm"
			>
				{@render nav()}
			</nav>
		</footer>
	{/if}
</div>
