<script>
	import Lesson from '#lib/Lesson.svelte';
	const source = `<script>
	let quantity = $state(1);
	let pending = $state(false);
	let message = $state('');

	// Replace this local demo with a POST to your server.
	async function createSession(quantity) {
		await new Promise(resolve => setTimeout(resolve, 400));
		if (quantity > 4) throw new Error('Only four tickets left.');
		return { url: '#demo' };
	}

	async function checkout() {
		pending = true;
		message = '';
		try {
			const session = await createSession(quantity);
			// In your app, use window.location.assign(session.url).
			message = 'Ready to redirect to ' + session.url;
		} catch (error) {
			message = error.message;
		} finally {
			pending = false;
		}
	}
<\/script>

<main class="grid gap-4 p-6">
	<label>Tickets · {quantity}
		<input type="range" min="1" max="5" disabled={pending}
			bind:value={quantity} />
	</label>
	<button type="button" disabled={pending} onclick={checkout}
		class="rounded bg-green-800 p-2 text-white">
		{pending ? 'Preparing…' : 'Try checkout'}
	</button>
	<p role="status">{message}</p>
</main>`;
</script>

<Lesson title="Handle a Stripe Checkout redirect in Svelte" {source}>
	<p>
		This local simulation makes no payment requests. Try five tickets to see the error state, then
		lower the quantity and retry.
	</p>
	<p>
		In an app, validate the quantity and look up the price on your server. <a
			href="https://docs.stripe.com/api/checkout/sessions/create"
		>
			Create a Checkout Session
		</a>
		there, return its URL and navigate with <code>window.location.assign(session.url)</code>. Keep
		API keys on the server and
		<a href="https://docs.stripe.com/checkout/fulfillment">confirm payment with webhooks</a>.
	</p>
	<p><a href="/blog/stripe/checkout">Build the server request in the Checkout Playground</a></p>
</Lesson>
