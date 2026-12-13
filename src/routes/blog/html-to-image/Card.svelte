<script>
	import { toPng } from 'html-to-image';

	let title = $state('Color experiment');
	let subtitle = $state('A guide to mixing colors');
	let card;
	let src = $state('');
	let error = $state('');

	async function generate() {
		error = '';
		try {
			src = await toPng(card, {
				canvasWidth: 1200,
				canvasHeight: 630,
				pixelRatio: 1,
				skipFonts: true
			});
		} catch {
			error = 'Export failed. Check browser support for SVG images in canvas.';
		}
	}
</script>

<div class="generator">
	<div class="card" bind:this={card}>
		<div
			contenteditable="true"
			role="textbox"
			aria-label="Card title"
			tabindex="0"
			bind:textContent={title}
		></div>
		<div
			contenteditable="true"
			role="textbox"
			aria-label="Subtitle"
			tabindex="0"
			bind:textContent={subtitle}
		></div>
	</div>
	<button type="button" onclick={generate}>Generate image</button>
	{#if error}<p role="alert">{error}</p>{/if}
	{#if src}
		<p>Save the PNG below or edit the text and generate another.</p>
		<img {src} alt={title} />
	{/if}
</div>

<style>
	.generator {
		container-type: inline-size;
		padding: 1rem;
		font-family: system-ui, sans-serif;
	}
	.card {
		display: grid;
		align-content: center;
		gap: 3cqw;
		aspect-ratio: 1200/630;
		box-sizing: border-box;
		overflow: hidden;
		padding: 6cqw;
		color: white;
		background: linear-gradient(135deg, #132439, #1b6146);
		font-size: 4cqw;
		overflow-wrap: anywhere;
	}
	.card div:first-child {
		font-size: 8cqw;
		font-weight: 600;
		line-height: 1.1;
	}
	button {
		cursor: pointer;
		background: #073517;
		color: white;
		padding: 0.5rem 0.75rem;
		border: 0;
		border-radius: 0.5rem;
		margin-block: 1rem;
	}
	button:hover {
		background: #2b4f36;
	}
	img {
		max-width: 100%;
	}
</style>
