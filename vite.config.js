import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { previewModules } from './preview-modules.js';

export default defineConfig({
	plugins: [
		tailwindcss(),
		previewModules(),
		sveltekit({ adapter: adapter({ pages: '.svelte-kit/cloudflare' }) })
	],
	optimizeDeps: { include: ['svelte/compiler'], exclude: ['@rollup/browser'] }
});
