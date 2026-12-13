<script>
	import Lesson from '#lib/Lesson.svelte';
	const source = `<script>
	import { onDestroy } from 'svelte';
	let text = $state('Good morning');
	let url = $state();

	function load(blob) {
		if (url) URL.revokeObjectURL(url);
		url = URL.createObjectURL(blob);
	}

	onDestroy(() => {
		if (url) URL.revokeObjectURL(url);
	});
<\/script>

<main class="grid gap-4 p-6">
	<label>Text
		<input class="block w-full rounded border p-2"
			bind:value={text} />
	</label>
	<button type="button" disabled={!text.trim()}
		class="rounded bg-green-800 p-2 text-white"
		onclick={() => {
			speechSynthesis.cancel();
			speechSynthesis.speak(new SpeechSynthesisUtterance(text));
		}}>Use browser voice</button>
	<label>Or preview an audio file
		<input class="block w-full" type="file" accept="audio/*"
			onchange={e => {
				const file = e.currentTarget.files[0];
				if (file) load(file);
			}} />
	</label>
	{#if url}<audio controls src={url}></audio>{/if}
</main>`;
</script>

<Lesson title="Preview text-to-speech audio in Svelte" {source}>
	<p>
		Try a device voice if your browser has one, or select an audio file to test the player locally.
		Select a second file and notice how the component releases the first URL.
	</p>
	<p>
		To use a hosted voice, call <a
			href="https://huggingface.co/docs/inference-providers/guides/text-to-speech"
		>
			Hugging Face text-to-speech
		</a>
		from your server with a private token. Return the audio bytes with their content type. After checking
		<code>response.ok</code>, call <code>load(await response.blob())</code> in the component.
	</p>
</Lesson>
