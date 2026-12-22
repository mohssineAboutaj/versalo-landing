import { defineConfig, devices } from '@playwright/test';

const port = 4330;

export default defineConfig({
	testDir: 'tests/e2e',
	fullyParallel: true,
	reporter: 'list',
	use: { baseURL: `http://localhost:${port}` },
	projects: [
		{ name: 'desktop', use: { ...devices['Desktop Chrome'] } },
		{ name: 'phone', use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 } } },
	],
	// The tests run against the production build, the same files that go online.
	webServer: {
		// --ignore-lock lets the tests run while another preview is open.
		command: `npm run build && npm run preview -- --port ${port} --ignore-lock`,
		url: `http://localhost:${port}`,
	},
});
