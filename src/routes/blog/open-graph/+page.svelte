<script>
	let title = 'Open Graph Tutorial';
	let name = 'Svelteboard';
	let subtitle = 'Using open graph with Svelte';
	let url = 'https://svelteboard.com/blog/open-graph';
	let image = '';
	let description = 'Using Open Graph to make your links more shareable.';
	let type = 'Article';
	function escape(value) {
		return value
			.replaceAll('&', '&amp;')
			.replaceAll('"', '&quot;')
			.replaceAll('<', '&lt;')
			.replaceAll('>', '&gt;')
			.replaceAll('{', '&#123;')
			.replaceAll('}', '&#125;');
	}
	$: snippet = [
		'<svelte:head>',
		'  <title>' + escape(title) + '</title>',
		...Object.entries({
			title,
			site_name: name,
			url,
			description,
			type: type.toLowerCase(),
			image: image || 'https://svelteboard.com/preview.png'
		}).map(
			([property, content]) =>
				'  <meta property="og:' + property + '" content="' + escape(content) + '" />'
		),
		'  <meta name="twitter:card" content="summary_large_image" />',
		'</svelte:head>'
	].join('\n');
</script>

<div class="max-w-4xl m-auto mt-4 md:mt-20 p-4 text-center">
	<h1 class="text-3xl tracking-tight font-extrabold text-slate-900">Open Graph Introduction</h1>
</div>
<div class="2xl:flex">
	<div class="max-w-2xl w-full m-auto">
		<div class="mx-4 my-8">
			<div
				class="w-[506px] m-auto max-w-full h-[385px] border border-[#cfd9de] rounded-lg overflow-clip"
			>
				{#if !image}
					<div class="h-[264px] bg-slate-900 overflow-clip relative z-0">
						<div
							class="absolute bg-gradient-to-r from-slate-50/50 to-slate-900 w-full h-[1px] top-20"
						></div>
						<div
							class="absolute bg-gradient-to-r from-slate-50/40 to-slate-900 w-full h-[1px] bottom-20"
						></div>

						<div
							class="absolute bg-gradient-to-r from-slate-50/60 to-slate-900 w-[1px] h-full left-12"
						></div>
						<div
							class="absolute bg-gradient-to-r from-slate-50/80 to-slate-900 w-[1px] h-full right-16"
						></div>
						<div
							class="absolute bg-gradient-to-r from-slate-50/40 to-slate-900 w-[1px] h-full right-8"
						></div>
						<div
							class="absolute bg-gradient-to-r from-slate-50/30 to-slate-900 w-[1px] h-full left-8"
						></div>

						<div class="absolute bg-blue-500/70 w-full h-2 bottom-4 border-b border-blue-400"></div>
						<div class="absolute bg-blue-600/60 w-full h-8 blur-lg bottom-0"></div>
						<div class="absolute bg-blue-700/40 w-full h-12 blur-lg bottom-0"></div>

						<div class="flex flex-col justify-center items-center h-full z-10">
							<div
								class="text-4xl tracking-tight font-extrabold text-white outline-none z-10"
								contenteditable="true"
								bind:textContent={title}
							>
								{title}
							</div>
							<h4
								class="text-xl text-slate-100 outline-none z-10"
								contenteditable="true"
								bind:textContent={subtitle}
							>
								{subtitle}
							</h4>
						</div>
					</div>
				{:else}
					<div style="background-image:url({image})" class="h-[264px] bg-cover"></div>
				{/if}

				<div class="p-[12px]">
					<div class="text-[#536471]">
						{url.match(/^(?:https?:\/\/)?([^@\/\n]+@)?(?<site>(?:www\.)?([^:\/?\n]+))/)?.[2] ?? ''}
					</div>
					<div
						class="text-[#0F1419] outline-none text-ellipsis max-w-full w-[504px] overflow-hidden whitespace-nowrap"
						contenteditable="true"
						bind:textContent={title}
					></div>
					<div
						class="text-[#536471] outline-none"
						contenteditable="true"
						bind:textContent={description}
					></div>
				</div>
			</div>
		</div>
	</div>

	<div class="grow max-w-3xl m-auto">
		<div class="mx-4 space-y-6 bg-slate-50 border px-10 py-6">
			<div class="2xl:grid 2xl:grid-cols-5 2xl:gap-4 2xl:items-start 2xl:pt-5">
				<label for="title" class="block text-sm font-medium text-slate-700 sm:mt-px sm:pt-2">
					Title
				</label>
				<div class="mt-1 sm:mt-0 2xl:col-span-4">
					<input
						type="text"
						id="title"
						name="title"
						placeholder="Enter Title"
						bind:value={title}
						class="max-w-2xl block w-full shadow-sm focus:ring-blue-500 focus:border-blue-500 2xl:max-w-sm 2xl:text-sm border-slate-300 rounded-md"
					/>
				</div>
			</div>
			<div
				class="2xl:grid 2xl:grid-cols-5 2xl:gap-4 2xl:items-start sm:border-t sm:border-slate-200 sm:pt-5"
			>
				<label for="name" class="block text-sm font-medium text-slate-700 sm:mt-px sm:pt-2">
					Site Name
				</label>
				<div class="mt-1 sm:mt-0 2xl:col-span-4">
					<input
						type="text"
						id="name"
						name="name"
						placeholder="Site name"
						bind:value={name}
						class="max-w-2xl block w-full shadow-sm focus:ring-blue-500 focus:border-blue-500 2xl:max-w-sm 2xl:text-sm border-slate-300 rounded-md"
					/>
				</div>
			</div>
			<div
				class="2xl:grid 2xl:grid-cols-5 2xl:gap-4 2xl:items-start sm:border-t sm:border-slate-200 sm:pt-5"
			>
				<label for="url" class="block text-sm font-medium text-slate-700 sm:mt-px sm:pt-2">
					URL
				</label>
				<div class="mt-1 sm:mt-0 2xl:col-span-4">
					<input
						type="text"
						id="url"
						name="url"
						placeholder="https://example.com"
						bind:value={url}
						class="max-w-2xl block w-full shadow-sm focus:ring-blue-500 focus:border-blue-500 2xl:max-w-sm 2xl:text-sm border-slate-300 rounded-md"
					/>
				</div>
			</div>
			<div
				class="2xl:grid 2xl:grid-cols-5 2xl:gap-4 2xl:items-start sm:border-t sm:border-slate-200 sm:pt-5"
			>
				<label for="description" class="block text-sm font-medium text-slate-700 sm:mt-px sm:pt-2">
					Description
				</label>
				<div class="mt-1 sm:mt-0 2xl:col-span-4">
					<textarea
						id="description"
						name="description"
						bind:value={description}
						placeholder="Enter Description"
						class="max-w-2xl block w-full shadow-sm focus:ring-blue-500 focus:border-blue-500 2xl:max-w-sm 2xl:text-sm border-slate-300 rounded-md"
					></textarea>
				</div>
			</div>
			<div
				class="2xl:grid 2xl:grid-cols-5 2xl:gap-4 2xl:items-start sm:border-t sm:border-slate-200 sm:pt-5"
			>
				<label for="image" class="block text-sm font-medium text-slate-700 sm:mt-px sm:pt-2">
					Image
				</label>
				<div class="mt-1 sm:mt-0 2xl:col-span-4">
					<input
						type="text"
						id="image"
						name="image"
						bind:value={image}
						placeholder="Image URL"
						class="max-w-2xl block w-full shadow-sm focus:ring-blue-500 focus:border-blue-500 2xl:max-w-sm 2xl:text-sm border-slate-300 rounded-md"
					/>
				</div>
			</div>

			<div
				class="2xl:grid 2xl:grid-cols-5 2xl:gap-4 2xl:items-start sm:border-t sm:border-slate-200 sm:pt-5 pb-4"
			>
				<label for="type" class="block text-sm font-medium text-slate-700 sm:mt-px sm:pt-2">
					Type
				</label>
				<div class="mt-1 sm:mt-0 2xl:col-span-4">
					<select
						bind:value={type}
						id="type"
						name="type"
						class="max-w-lg block focus:ring-blue-500 focus:border-blue-500 w-full shadow-sm sm:max-w-xs sm:text-sm border-slate-300 rounded-md"
					>
						<option>Website</option>
						<option>Article</option>
						<option>Video</option>
					</select>
				</div>
			</div>
		</div>
	</div>
</div>
<section class="mx-auto w-full max-w-4xl px-4 py-8">
	<h2 class="text-2xl font-semibold tracking-tight">Svelte metadata</h2>
	<p class="mt-2">
		Paste this block into your page and replace the sample image URL with a public image. You can <a
			href="/blog/html-to-image"
			class="underline"
		>
			create a 1200 × 630 PNG
		</a> here.
	</p>
	<pre
		class="mt-4 overflow-auto rounded-lg bg-slate-950 p-4 text-sm/6 wrap-anywhere whitespace-pre-wrap text-white">{snippet}</pre>
	<p class="mt-5">
		Check the <a class="underline" href="https://ogp.me/">Open Graph protocol</a> and
		<a class="underline" href="https://svelte.dev/docs/kit/seo">SvelteKit SEO guidance</a>, then
		test your published URL in <a class="underline" href="https://metatags.io/">Meta Tags</a>.
	</p>
</section>
