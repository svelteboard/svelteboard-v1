import { examples } from '#lib/examples/index.js';
import { error } from '@sveltejs/kit';
export function entries() {
	return examples.map(({ slug }) => ({ slug }));
}
export function load({ params }) {
	const example = examples.find((e) => e.slug === params.slug);
	if (!example) error(404, 'Unknown example');
	return { example };
}
