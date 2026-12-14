# Svelteboard

[Svelteboard](https://svelteboard.com) is a collection of small, editable Svelte 5 examples. Try the ticket calculator, filter a list, or pass a rating between two components. The [REPL](https://svelteboard.com/repl) also runs as a standalone scratchpad.

## Develop

Use Node 22.23.3 or a newer supported LTS and the pnpm version in package.json. TypeScript stays on 6 until SvelteKit and svelte-check support a released 7.x version together.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

To preview a local Stripe playground in the Checkout tutorial, set `VITE_STRIPE_PLAYGROUND` to its origin without a trailing slash when starting the dev server. Production uses the public embed.

## How a preview works

- A dedicated module worker compiles the current files with Svelte and bundles them with Rollup's browser build. Keep the worker and its WebAssembly asset together. The browser must support module workers, WebAssembly, import maps and blob modules.
- Each job receives a complete snapshot. Only the latest reply can update the result. Retry restarts a failed worker. Leaving the editor terminates it.
- The compiler and preview runtime come from the same installed Svelte package. The Vite plugin in `preview-modules.js` bundles runtime entries together to share client state. The preview installs an import map inside a fresh sandboxed iframe. Keep the sandbox limited to `allow-scripts`.
- The shipped examples use local modules, including Tailwind, Tiptap and html-to-image. Additional bare imports can contact esm.sh. Remote packages need network access and may have incompatible peer dependencies. Embedded video and the separate Stripe playground also use outside services.
- Preview code runs in the browser. Avoid secrets and untrusted code. An infinite loop in a preview can still stall the tab. Edits live in memory until reset or navigation. Copy one file from the editor or select the project JSON on the scratchpad page.

## Add an exercise

Add a raw component under `src/lib/examples` and register it in `index.js`. The entry file must be App.svelte. Use distinct file names for child components. Include a task that changes the result. The home page, snippets, static exercise routes and sitemap use that collection. The tutorial index and article metadata use `src/routes/blog/tutorials.json`.

## Verify and deploy

```sh
pnpm lint
pnpm build
pnpm exec playwright install chromium firefox webkit
pnpm test:e2e
pnpm preview
```

The tests start a production preview on port 4281. They block outside HTTP requests, run the embedded examples, edit source, recover from errors, test file deletion, verify worker cleanup and check the sitemap. Every sitemap page is also checked at mobile width.

Use `pnpm build` on Cloudflare Pages and serve `.svelte-kit/cloudflare`. This is a static site. Pages handles the legacy redirects in `static/_redirects`. A server-side compiler or Cloudflare Worker is unnecessary. Serve the emitted .wasm file as `application/wasm`. After deploying, check /repl, /blog/svnotion, /sitemap.xml and a legacy /tutorials URL on the public origin.

Keep `static/404.html` at the root of the build. Without it, Pages serves the homepage with a successful status for missing pages and assets. Check that `curl -I https://svelteboard.com/missing-page-test` returns HTTP 404 after deploying.
