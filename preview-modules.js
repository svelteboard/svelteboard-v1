import { build } from 'esbuild';
import { basename } from 'node:path';

// Build separate entries together so mount() and compiler internals share one runtime.
const groups = {
	'virtual:preview': [
		'svelte',
		'svelte/internal/client',
		'svelte/internal/init-operations',
		'svelte/internal/disclose-version',
		'svelte/internal/flags/legacy',
		'svelte/internal/flags/async',
		'svelte/internal/flags/tracing',
		'svelte/animate',
		'svelte/attachments',
		'svelte/easing',
		'svelte/events',
		'svelte/legacy',
		'svelte/motion',
		'svelte/reactivity',
		'svelte/reactivity/window',
		'svelte/store',
		'svelte/transition',
		'html-to-image'
	],
	'virtual:tiptap': ['@tiptap/core', '@tiptap/starter-kit', '@tiptap/suggestion']
};

export function previewModules() {
	return {
		name: 'preview-modules',
		resolveId(id) {
			if (Object.hasOwn(groups, id)) return '\0' + id;
		},
		async load(id) {
			const entries = groups[id.slice(1)];
			if (!entries) return;
			const { outputFiles } = await build({
				entryPoints: Object.fromEntries(entries.map((name, i) => ['entry' + i, name])),
				outdir: 'preview',
				bundle: true,
				splitting: true,
				write: false,
				minify: true,
				format: 'esm',
				platform: 'browser',
				conditions: ['browser', 'development'],
				// Import map keys resolved by the preview frame.
				publicPath: 'repl:/'
			});
			const modules = {};
			for (const file of outputFiles) {
				const name = basename(file.path);
				const match = /^entry(\d+)\.js$/.exec(name);
				modules[match ? entries[Number(match[1])] : 'repl:/' + name] = file.text;
			}
			return 'export default ' + JSON.stringify(modules);
		}
	};
}
