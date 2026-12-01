import { test, expect } from '@playwright/test'

test('renders the home page', async ({ page }) =>
{
	await page.goto('/')
	await expect(page).toHaveTitle('Welcome | Matiboux Guides')
	await expect(
		page.getByText('Welcome to the site for sharing my guides and IT documentation.', { exact: true }).first(),
	).toBeVisible()
});

// TODO: Re-enable once French content exists
// test('renders the French home page', async ({ page }) =>
// {
// 	await page.goto('/fr/')
// 	await expect(page).toHaveTitle('Bienvenue | Matiboux Guides')
// 	await expect(
// 		page.getByText('Bienvenue sur mon site web de documentation.', { exact: true }).first(),
// 	).toBeVisible()
// });

test('switches locale from the language select', async ({ page }) =>
{
	await page.goto('/')
	await page.locator('starlight-lang-select select').first().selectOption({ label: 'Français' })
	await expect(page).toHaveURL(/\/fr\/$/)
	// await expect(page).toHaveTitle('Bienvenue | Matiboux Guides')
});

test('shows the 404 page for unknown routes', async ({ page }) =>
{
	const response = await page.goto('/does-not-exist')
	expect(response?.status()).toBe(404)
});
