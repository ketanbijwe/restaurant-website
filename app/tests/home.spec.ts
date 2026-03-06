import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the main heading', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Savor Restaurant');
  });

  test('should display all menu categories', async ({ page }) => {
    const categories = ['Starters', 'Mains', 'Desserts', 'Drinks'];
    const h3s = page.locator('h3');
    for (const category of categories) {
      await expect(h3s.filter({ hasText: category })).toBeVisible();
    }
  });

  test('should display the About Us section', async ({ page }) => {
    const aboutSection = page.locator('section').filter({ hasText: 'About Us' });
    await expect(aboutSection.getByRole('heading', { name: 'About Us' })).toBeVisible();
    await expect(aboutSection).toContainText('family-owned gem');
  });

  test('should display correct contact information', async ({ page }) => {
    const contactSection = page.locator('section').filter({ hasText: 'Contact' });
    await expect(contactSection.getByRole('heading', { name: 'Contact' })).toBeVisible();
    await expect(contactSection).toContainText('123 Main Street, Food City');
    await expect(contactSection).toContainText('(123) 456-7890');
    await expect(contactSection).toContainText('info@savorrestaurant.com');
  });

  test('View Menu button should link to menu section', async ({ page }) => {
    const viewMenuButton = page.getByRole('link', { name: 'View Menu' });
    await expect(viewMenuButton).toBeVisible();
    await expect(viewMenuButton).toHaveAttribute('href', '#menu');
  });
});
