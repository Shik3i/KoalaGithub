/// <reference types="vitest" />
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const appVersion =
	process.env.PUBLIC_APP_VERSION?.trim() || process.env.npm_package_version || 'dev';

export default defineConfig({
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			// kit 3 removed the implicit $lib alias; keep the existing imports working.
			alias: { $lib: 'src/lib' },
			adapter: adapter({
				pages: 'www',
				assets: 'www',
				fallback: '404.html',
				precompress: true,
				strict: true
			})
		})
	],
	define: {
		__APP_VERSION__: JSON.stringify(appVersion)
	},
	// @ts-expect-error vitest config block
	test: {
		include: ['src/**/*.test.ts', 'tests/**/*.test.ts']
	}
});
