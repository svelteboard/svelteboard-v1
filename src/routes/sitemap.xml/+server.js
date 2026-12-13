import { examples } from '#lib/examples/index.js';
import tutorials from '../blog/tutorials.json';
export const prerender = true;
export function GET() {
	const routes = [
		'/',
		'/repl',
		'/snippets',
		'/blog',
		...tutorials.map((t) => t.url),
		...examples.map((e) => '/examples/' + e.slug)
	];
	return new Response(
		'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
			routes
				.map((route) => '<url><loc>https://svelteboard.com' + route + '</loc></url>')
				.join('\n') +
			'</urlset>',
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
