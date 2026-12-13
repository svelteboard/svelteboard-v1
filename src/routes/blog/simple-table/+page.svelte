<script>
	import Lesson from '#lib/Lesson.svelte';
	const source = `<script>
	let rows = $state([
		{ id: 1, name: 'Tea', quantity: 3 },
		{ id: 2, name: 'Coffee', quantity: 5 }
	]);

	let total = $derived(rows.reduce(
		(sum, row) => sum + (row.quantity ?? 0), 0
	));
<\/script>

<table class="m-6 text-left">
	<caption>Order summary</caption>
	<thead>
		<tr><th>Product</th><th>Quantity</th></tr>
	</thead>
	<tbody>
		{#each rows as row (row.id)}
			<tr>
				<th class="pr-6" scope="row">{row.name}</th>
				<td>
					<input type="number" min="0" aria-label={row.name}
						class="w-24 rounded border p-2"
						bind:value={row.quantity} />
				</td>
			</tr>
		{/each}
	</tbody>
	<tfoot><tr><th>Total</th><td>{total}</td></tr></tfoot>
</table>`;
</script>

<Lesson title="Build an editable table in Svelte 5" {source}>
	<p>
		Bind each quantity to its row and let <code>$derived</code> add up the order. Clear one input to see
		why the calculation treats an empty quantity as zero.
	</p>
	<p>
		Try adding a third product with a unique ID. The keyed loop uses that ID to keep each input
		associated with its product when you reorder the rows.
	</p>
</Lesson>
