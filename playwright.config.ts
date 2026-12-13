import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4281';
export default defineConfig({
	testDir: 'tests',
	testMatch: '**/*.spec.ts',
	use: { baseURL },
	workers: 3,
	projects: [
		{ name: 'chromium', use: { browserName: 'chromium' } },
		{ name: 'firefox', use: { browserName: 'firefox' } },
		{ name: 'webkit', use: { browserName: 'webkit' } }
	],
	webServer: { command: 'pnpm preview --host 127.0.0.1 --port 4281 --strictPort', url: baseURL }
});
