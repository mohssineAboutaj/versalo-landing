import { expect, test, type Page } from '@playwright/test';

const submit = (page: Page) => page.locator('form').getByRole('button', { name: 'Translate my store' }).click();
const events = (page: Page) => page.evaluate(() => window.dataLayer);

const nameError = (page: Page) => page.locator('#signup-name-error');
const emailError = (page: Page) => page.locator('#signup-email-error');

test.beforeEach(async ({ page }) => {
	await page.goto('/');
});

test('shows the exact headline once', async ({ page }) => {
	await expect(page.locator('h1')).toHaveText(['Sell in 30 languages by Friday']);
});

test('has search and sharing tags that point to the live address', async ({ page, request }) => {
	const site = 'https://versalo-landing.netlify.app';
	const og = (name: string) => page.locator(`meta[property="og:${name}"]`);

	await expect(page).toHaveTitle(/Versalo/);
	await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /30 languages/);
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${site}/`);
	await expect(og('title')).toHaveAttribute('content', await page.title());
	await expect(og('description')).toHaveAttribute('content', /30 languages/);
	await expect(og('image')).toHaveAttribute('content', `${site}/og-image.png`);
	expect((await request.get('/og-image.png')).ok()).toBe(true);
});

test('has no sideways scrolling', async ({ page }) => {
	const { content, screen } = await page.evaluate(() => ({
		content: document.documentElement.scrollWidth,
		screen: document.documentElement.clientWidth,
	}));
	expect(content).toBeLessThanOrEqual(screen);
});

test('keeps the product card the same size in every language', async ({ page }) => {
	const card = page.locator('[data-product-card]');
	const before = await card.boundingBox();

	for (const button of await card.getByRole('button').all()) {
		await button.click();
		await expect(button).toHaveAttribute('aria-pressed', 'true');
		expect(await card.boundingBox()).toMatchObject({ width: before!.width, height: before!.height });
	}
});

test('every link to the form places the cursor in the name field', async ({ page }) => {
	const links = page.getByRole('link', { name: 'Translate my store' });
	await expect(links).toHaveCount(3);

	for (const link of await links.all()) {
		await link.click();
		await expect(page.getByLabel('Name')).toBeFocused();
		await expect(page.getByLabel('Name')).toBeInViewport();
		await page.getByLabel('Email').focus();
	}
});

test('shows an error next to each empty field and sends no event', async ({ page }) => {
	await submit(page);

	await expect(nameError(page)).toHaveText('Enter your name.');
	await expect(emailError(page)).toHaveText('Enter your email.');
	await expect(page.getByLabel('Name')).toBeFocused();
	expect(await events(page)).toEqual([]);
});

test('shows only the email error for an invalid email', async ({ page }) => {
	await page.getByLabel('Name').fill('Sara');
	await page.getByLabel('Email').fill('sara@');
	await submit(page);

	await expect(nameError(page)).toBeHidden();
	await expect(emailError(page)).toHaveText('Enter a valid email, like name@example.com.');
	expect(await events(page)).toEqual([]);
});

test('removes an error once the field is corrected', async ({ page }) => {
	await submit(page);
	await page.getByLabel('Name').fill('Sara');

	await expect(nameError(page)).toBeHidden();
	await expect(emailError(page)).toBeVisible();
});

test('a valid signup shows a message without a reload and sends one event', async ({ page }) => {
	let reloads = 0;
	page.on('framenavigated', () => reloads++);

	await page.getByLabel('Name').fill('Sara');
	await page.getByLabel('Email').fill('sara@example.com');
	await submit(page);

	await expect(page.getByRole('status')).toContainText("You're signed up, Sara.");
	await expect(page.locator('form')).toBeHidden();
	expect(await events(page)).toEqual([{ event: 'generate_lead', plan: 'starter' }]);
	expect(reloads).toBe(0);

	// The links still lead somewhere useful after signing up.
	await page.getByRole('link', { name: 'Translate my store' }).first().click();
	await expect(page.getByRole('status')).toBeInViewport();
	expect(await events(page)).toHaveLength(1);
});
