<script>
	import { dev } from '$app/env';
	const origin =
		(dev && import.meta.env.VITE_STRIPE_PLAYGROUND) || 'https://stripeplayground.vercel.app';
</script>

<div class="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8">
	<h1 class="text-3xl font-semibold tracking-tight">Stripe Checkout Playground</h1>
	<p class="mt-4 max-w-[70ch] text-pretty text-slate-700">
		Switch between a one-time purchase, a subscription and saving a payment method. Compare the
		generated requests with the <a
			class="underline"
			href="https://docs.stripe.com/api/checkout/sessions/create"
		>
			Checkout Sessions API
		</a>.
	</p>
	<p class="my-4 flex flex-wrap gap-6 text-forest-800 underline">
		<a href={origin}>Open the standalone playground</a><a href="/blog/stripe">
			Try the Svelte redirect example
		</a>
	</p>
	<iframe
		class="h-[80dvh] w-full rounded-lg border border-black/10"
		src={origin + '/embed'}
		allow="clipboard-write"
		title="Stripe Playground"
	></iframe>
</div>
