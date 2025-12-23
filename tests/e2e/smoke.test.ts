/**
 * E2E smoke tests for Mentormatic
 * Tests basic page loading and landmark structure
 */

import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('loads and has main landmarks', async ({ page }) => {
    await page.goto('/');

    // Check page title
    await expect(page).toHaveTitle(/Mentormatic/);

    // Check main landmarks exist
    const header = page.locator('header');
    await expect(header).toBeVisible();

    const main = page.locator('main#main-content');
    await expect(main).toBeVisible();

    const footer = page.locator('footer');
    await expect(footer).toBeVisible();

    // Check navigation
    const nav = page.locator('nav[aria-label="Main navigation"]');
    await expect(nav).toBeVisible();

    // Check skip link exists
    const skipLink = page.locator('a.skip-to-content');
    await expect(skipLink).toBeAttached();

    // Check H1 exists
    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
    await expect(h1).toContainText('Building the Interface for Innovation');
  });

  test('navigation links work', async ({ page }) => {
    await page.goto('/');

    // Click on Mentors link
    await page.click('nav >> text=Mentors');
    await expect(page).toHaveURL(/\/mentors/);

    // Go back and click on Pricing
    await page.goto('/');
    await page.click('nav >> text=Pricing');
    await expect(page).toHaveURL(/\/pricing/);

    // Go back and click on About
    await page.goto('/');
    await page.click('nav >> text=About');
    await expect(page).toHaveURL(/\/about/);
  });

  test('has proper meta tags', async ({ page }) => {
    await page.goto('/');

    // Check meta description
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute('content', /.+/);

    // Check canonical link
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', /mentormatic\.io/);

    // Check OG tags
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute('content', /.+/);

    const ogDescription = page.locator('meta[property="og:description"]');
    await expect(ogDescription).toHaveAttribute('content', /.+/);
  });
});

test.describe('Mentors Page', () => {
  test('filter works correctly', async ({ page }) => {
    await page.goto('/mentors');

    // Wait for page to load
    await expect(page.locator('h1')).toContainText('Find Your Perfect Mentor');

    // Check that mentors are displayed
    const mentorCards = page.locator('article.card');
    const initialCount = await mentorCards.count();
    expect(initialCount).toBeGreaterThan(0);

    // Search for a specific mentor
    const searchInput = page.locator('input[type="search"]');
    await searchInput.fill('Sarah');

    // Wait for filtering to occur (debounced)
    await page.waitForTimeout(400);

    // Check that results are filtered
    const filteredCards = page.locator('article.card');
    const filteredCount = await filteredCards.count();
    
    // Should have fewer or equal results
    expect(filteredCount).toBeLessThanOrEqual(initialCount);

    // Clear search and verify results return
    await searchInput.fill('');
    await page.waitForTimeout(400);
    
    const restoredCount = await mentorCards.count();
    expect(restoredCount).toBe(initialCount);
  });

  test('filter by industry works', async ({ page }) => {
    await page.goto('/mentors');

    // Wait for page to load
    await expect(page.locator('h1')).toContainText('Find Your Perfect Mentor');

    // Get initial count
    const initialCount = await page.locator('article.card').count();

    // Filter by Healthcare industry
    const industrySelect = page.locator('#filter-industry');
    await industrySelect.selectOption('Healthcare');

    // Wait for filter to apply
    await page.waitForTimeout(100);

    // Check filtered results
    const filteredCount = await page.locator('article.card').count();
    expect(filteredCount).toBeLessThanOrEqual(initialCount);
    expect(filteredCount).toBeGreaterThan(0);
  });

  test('empty state shows when no results', async ({ page }) => {
    await page.goto('/mentors');

    // Search for something that won't match
    const searchInput = page.locator('input[type="search"]');
    await searchInput.fill('xyznonexistentmentor123');

    // Wait for filtering
    await page.waitForTimeout(400);

    // Check empty state is visible
    const emptyState = page.locator('text=No mentors found');
    await expect(emptyState).toBeVisible();
  });
});

test.describe('Accessibility', () => {
  test('skip link works', async ({ page }) => {
    await page.goto('/');

    // Focus the skip link
    await page.keyboard.press('Tab');
    
    const skipLink = page.locator('a.skip-to-content');
    await expect(skipLink).toBeFocused();

    // Activate the skip link
    await page.keyboard.press('Enter');

    // Check that focus moved to main content
    const main = page.locator('main#main-content');
    await expect(main).toBeFocused();
  });

  test('keyboard navigation works in header', async ({ page }) => {
    await page.goto('/');

    // Tab through navigation
    await page.keyboard.press('Tab'); // Skip link
    await page.keyboard.press('Tab'); // Logo
    await page.keyboard.press('Tab'); // First nav link

    // Check a nav link is focused
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});
