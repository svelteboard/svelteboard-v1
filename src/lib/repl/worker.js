import { rollup } from '@rollup/browser';
import { compile, compileModule } from 'svelte/compiler';

// Each edit has its own file map. A removed file must never resolve from an older job.
async function bundleFiles(components) {
	const files = new Map(
		components.map(({ name, type, source }) => ['./' + name + '.' + type, source])
	);
	files.set(
		'entry',
		"export { mount } from 'svelte'; export { default as App } from './App.svelte';"
	);
	const bundle = await rollup({
		input: 'entry',
		plugins: [
			{
				name: 'playground',
				resolveId(id) {
					if (files.has(id)) return id;
					if (id.startsWith('.')) {
						const path = '.' + new URL(id, 'https://local.invalid/').pathname;
						for (const suffix of ['', '.js', '.svelte', '.json'])
							if (files.has(path + suffix)) return path + suffix;
						this.error('File not found: ' + id);
					}
					if (/^(svelte(\/|$)|@tiptap\/|html-to-image$|https?:)/.test(id))
						return { id, external: true };
					return { id: 'https://esm.sh/' + id, external: true };
				},
				load(id) {
					return files.get(id);
				},
				transform(source, filename) {
					const options = { filename, dev: true, generate: /** @type {const} */ ('client') };
					if (filename.endsWith('.svelte'))
						return compile(source, { ...options, css: 'injected' }).js.code;
					if (filename.endsWith('.svelte.js')) return compileModule(source, options).js.code;
					if (filename.endsWith('.json'))
						return 'export default ' + JSON.stringify(JSON.parse(source));
				}
			}
		]
	});
	try {
		const {
			output: [chunk]
		} = await bundle.generate({ format: 'es', inlineDynamicImports: true });
		return { code: chunk.code, tiptap: chunk.imports.some((id) => id.startsWith('@tiptap/')) };
	} finally {
		await bundle.close();
	}
}

self.onmessage = async ({ data: { components, jobId } }) => {
	try {
		self.postMessage({ jobId, ...(await bundleFiles(components)) });
	} catch (error) {
		const { id, message, frame, loc } = /** @type {import('@rollup/browser').RollupError} */ (
			error
		);
		self.postMessage({
			jobId,
			error: [id && id + (loc ? ':' + loc.line + ':' + loc.column : ''), message, frame]
				.filter(Boolean)
				.join('\n')
		});
	}
};
