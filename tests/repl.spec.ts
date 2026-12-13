import { test, expect, type Page, type Locator } from '@playwright/test';
// Exercise keyboard activation on WebKit and pointer activation on Chromium and Firefox.
async function activate(control: Locator) {
	if (test.info().project.name === 'webkit') await control.press('Enter');
	else await control.click();
}

test.beforeEach(async ({ page }) => {
	await page.route(/^https?:\/\//, (route) =>
		new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort()
	);
});
const frame = (page: Page) => page.frameLocator('iframe[title="Rendered REPL"]');
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
async function edit(page: Page, source: string) {
	const editor = page.locator('.cm-content');
	await editor.focus();
	await editor.press('ControlOrMeta+a');
	await page.keyboard.insertText(source);
}
test('worker, sandbox, interactivity, compilation, errors and recovery', async ({ page }) => {
	const worker = page.waitForEvent('worker');
	await page.goto('/repl');
	expect((await worker).url()).toContain('worker');
	await expect(page.locator('iframe')).toHaveAttribute('sandbox', 'allow-scripts');
	const result = frame(page).locator('body');
	await activate(result.getByRole('button'));
	await expect(result).toHaveText('clicks: 1');
	await activate(button(page, 'Compiled JS'));
	await expect(page.locator('pre')).toContainText('svelte/internal/client');
	await activate(button(page, 'Result'));
	await edit(page, '<div>');
	await expect(page.getByRole('alert')).toContainText('Compiler error');
	await edit(page, '<script>throw new Error("example crash")</script>');
	await expect(page.getByRole('alert')).toContainText('example crash');
	await edit(page, '<p>first</p>');
	await edit(page, '<p>final</p><style>p {color: red}</style>');
	await expect(result.locator('p')).toHaveCSS('color', 'rgb(255, 0, 0)');
	await expect(result).toHaveText('final');
	await edit(page, '<p>clean</p>');
	await expect(result).toHaveText('clean');
	await expect(result.locator('p')).not.toHaveCSS('color', 'rgb(255, 0, 0)');
});
test('local imports, deletion, and restoring original files', async ({ page }) => {
	await page.goto('/repl');
	await expect(frame(page).locator('button')).toBeVisible();
	await activate(button(page, 'Add component'));
	await edit(page, '<p>nested</p>');
	await activate(button(page, 'App.svelte'));
	await edit(page, '<script>import Child from "./Component1.svelte";</script><Child/>');
	await expect(frame(page).locator('body')).toHaveText('nested');
	await activate(button(page, 'Component1.svelte'));
	await activate(button(page, 'Remove Component1'));
	await expect(page.getByRole('alert')).toContainText('File not found');
	page.once('dialog', (dialog) => dialog.accept());
	await activate(button(page, 'Reset'));
	await expect(frame(page).locator('button')).toHaveText('clicks: 0');
});
test('small screen preview and live ticket total', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 800 });
	await page.goto('/');
	await expect(page.locator('.cm-content')).toBeVisible();
	await activate(button(page, 'Preview'));
	const slider = frame(page).getByRole('slider');
	await slider.press('ArrowRight');
	await expect(frame(page).locator('strong')).toHaveText('$72');
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
	await activate(button(page, 'Editor'));
	await expect(page.locator('.cm-content')).toBeVisible();
});
for (const [path, expected] of Object.entries({
	'/examples/ticket-total': 'Jazz in the garden',
	'/examples/filter-list': 'Kindred',
	'/examples/rating-input': '3 out of 5',
	'/blog/html-to-image': 'Generate image',
	'/blog/svnotion': 'Hello world',
	'/blog/simple-table': 'Order summary',
	'/blog/repl': 'Rate this recipe',
	'/blog/stripe': 'Try checkout',
	'/blog/huggingface': 'Run sample',
	'/blog/huggingface/text-to-speech': 'Use browser voice'
})) {
	test('self-contained preview ' + path, async ({ page }) => {
		await page.goto(path);
		await expect(frame(page).locator('body')).toContainText(expected);
		await expect(page.getByRole('alert')).toHaveCount(0);
		if (path === '/blog/svnotion') {
			const editor = frame(page).locator('.tiptap');
			await editor.press('Home');
			await page.keyboard.insertText('/');
			await expect(frame(page).locator('body')).toContainText('Heading 1');
		}
	});
}
test('the sitemap points to rendered content with unique metadata', async ({ request, page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	const xml = await (await request.get('/sitemap.xml')).text();
	const paths = Array.from(
		xml.matchAll(/<loc>https:\/\/svelteboard\.com([^<]+)/g),
		(match) => match[1]
	);
	expect(paths.length).toBeGreaterThanOrEqual(19);
	const titles = new Set();
	for (const path of paths) {
		const response = await request.get(path);
		expect(response.status(), path).toBe(200);
		const html = await response.text();
		expect(html, path).toContain('rel="canonical" href="https://svelteboard.com' + path + '"');
		expect(html, path).toContain('name="description"');
		const title = html.match(/<title[^>]*>([^<]+)/)?.[1];
		expect(title, path).toBeTruthy();
		expect(titles.has(title), path).toBeFalsy();
		titles.add(title);
		await page.goto(path, { waitUntil: 'domcontentloaded' });
		await expect(page.locator('h1'), path).toHaveCount(1);
		expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(375);
	}
});

test('a failed worker starts again on retry without losing the source', async ({ page }) => {
	await page.addInitScript(() => {
		const Native = window.Worker;
		let first = true;
		window.Worker = class extends Native {
			constructor(url: string | URL, options?: WorkerOptions) {
				if (first) {
					first = false;
					throw new Error('Simulated worker startup failure');
				}
				super(url, options);
			}
		};
	});
	await page.goto('/repl');
	await expect(page.getByRole('alert')).toContainText('compiler worker stopped');
	await activate(button(page, 'Retry'));
	await expect(frame(page).locator('button')).toHaveText('clicks: 0');
});

test('navigation terminates the compiler and the gallery reopens the correct project', async ({
	page
}) => {
	await page.goto('/');
	await expect(frame(page).locator('strong')).toHaveText('$48');
	await activate(page.getByRole('link', { name: /Build a reusable rating/ }));
	await expect(frame(page).locator('body')).toContainText('3 out of 5');
	await activate(frame(page).getByRole('button', { name: '5' }));
	await expect(frame(page).locator('body')).toContainText('5 out of 5');
	await activate(page.getByRole('link', { name: /Filter a list/ }));
	await frame(page).getByRole('searchbox').fill('DUNE');
	await expect(frame(page).locator('li')).toHaveText('Dune');
	await activate(page.getByRole('link', { name: 'Snippets' }).first());
	await expect.poll(() => page.workers().length).toBe(0);
});

test('image export uses the requested canvas size', async ({ page }) => {
	await page.goto('/blog/html-to-image');
	await activate(button(page, 'Generate image'));
	const image = page.locator('main img');
	await expect(image).toBeVisible();
	expect(
		await image.evaluate((el) => [
			(el as HTMLImageElement).naturalWidth,
			(el as HTMLImageElement).naturalHeight
		])
	).toEqual([1200, 630]);
});

test('a delayed worker reply cannot replace the latest project', async ({ page }) => {
	await page.addInitScript(() => {
		const Native = window.Worker;
		window.Worker = class extends Native {
			constructor(url: string | URL, options?: WorkerOptions) {
				super(url, options);
				this.addEventListener(
					'message',
					(event) => {
						if (event.data.jobId !== 1) return;
						const stale = event.data;
						const replay = () => {
							this.removeEventListener('message', replay);
							this.dispatchEvent(new MessageEvent('message', { data: stale }));
						};
						this.addEventListener('message', replay);
					},
					{ once: true }
				);
			}
		};
	});
	await page.goto('/repl');
	await expect(frame(page).locator('button')).toBeVisible();
	await edit(page, '<p>Current project</p>');
	await expect(frame(page).locator('body')).toHaveText('Current project');
});
