<script>
	import Lesson from '#lib/Lesson.svelte';
	const source = `<script>
	let prompt = $state('Name a planet');
	let request = $state();

	async function complete(text) {
		// Local fixture with the chat completion response shape.
		await new Promise(resolve => setTimeout(resolve, 600));
		if (!text.trim()) throw new Error('Enter a prompt.');
		return { choices: [{ message: { content: 'Saturn' } }] };
	}
<\/script>

<main class="grid gap-4 p-6">
	<label>Prompt
		<input class="block w-full rounded border p-2"
			bind:value={prompt} />
	</label>
	<button type="button" class="rounded bg-green-800 p-2 text-white"
		onclick={() => request = complete(prompt)}>Run sample</button>

	{#if request}
		{#await request}
			<p>Waiting for a reply…</p>
		{:then response}
			<p>{response.choices[0].message.content}</p>
		{:catch error}
			<p role="alert">{error.message}</p>
		{/await}
	{/if}
</main>`;
</script>

<Lesson title="Render a Hugging Face chat response in Svelte" {source}>
	<p>
		Run the sample, then clear the prompt and run it again. The await block shows the pending,
		success and error states. This fixture always returns Saturn for nonempty input.
	</p>
	<p>
		For real responses, replace <code>complete</code> with a call to your own endpoint. Keep your
		Hugging Face token on the server and pass the prompt as a user message to the
		<a href="https://huggingface.co/docs/inference-providers/tasks/chat-completion">
			chat completion API
		</a>. Return the non-streaming JSON response to the component.
	</p>
</Lesson>
