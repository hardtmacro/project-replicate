import { test, expect } from '@playwright/test';

test.describe('project-replicate', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('hero section and core headers are visible', async ({ page }) => {
    // Assert Logo and Hero text from REFERENCE STRINGS
    await expect(page.getByText('MAXROOM').first()).toBeVisible();
    await expect(page.getByText('The Future of Storytelling').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Idea to Video' })).toBeVisible();
    
    // Assert Hero buttons from REFERENCE STRINGS
    await expect(page.getByRole('button', { name: 'Start Building' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'View Showcase' }).first()).toBeVisible();
  });

  test('video generation simulation flow', async ({ page }) => {
    const promptInput = page.getByPlaceholder('Describe your vision...');
    
    // Interact with the prompt input
    await promptInput.fill('A cinematic journey through a neon cyberpunk city at dawn...');
    
    // Use structural locator to find the "Create Video" button next to the input
    const generateBtn = page.locator('div').filter({ has: promptInput }).getByRole('button');
    await generateBtn.click();

    // Verify loading state appears from REFERENCE STRINGS
    await expect(page.getByText('Synthesizing frames...').first()).toBeVisible();

    // The simulation takes 3 seconds (setTimeout in code). 
    // Wait for the button to be re-enabled and the loading text to disappear.
    await expect(generateBtn).toBeEnabled({ timeout: 10000 });
    await expect(page.getByText('Synthesizing frames...').first()).not.toBeVisible();
  });

  test('features and principles sections display literal headers', async ({ page }) => {
    // Assert section headings from REFERENCE STRINGS
    await expect(page.getByRole('heading', { name: 'Simplify & Isolate' })).toBeVisible();
    await expect(page.getByText('For Maximum Impact').first()).toBeVisible();
    
    // Assert philosophical principles section
    await expect(page.getByRole('heading', { name: 'Built on Foundation' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Release only when excellence is achieved.' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Experience Mastery Now' })).toBeVisible();
  });

  test('footer and newsletter elements are functional', async ({ page }) => {
    // Assert footer headings from REFERENCE STRINGS
    await expect(page.getByRole('heading', { name: 'Platform' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Company' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Newsletter' })).toBeVisible();

    // Assert specific footer link strings
    await expect(page.getByText('AI Engine').first()).toBeVisible();
    await expect(page.getByText('Style Guide').first()).toBeVisible();
    await expect(page.getByText('Ethics').first()).toBeVisible();
    
    // Assert newsletter interaction
    const emailPlaceholder = page.getByPlaceholder('Your email');
    await expect(emailPlaceholder).toBeVisible();
    await emailPlaceholder.fill('test@example.com');
    
    // Assert bottom strings
    await expect(page.getByRole('heading', { name: 'Ready to draw' })).toBeVisible();
    await expect(page.getByText('Privacy').first()).toBeVisible();
  });

  test('mobile navigation menu functionality', async ({ page }) => {
    // Set viewport to mobile
    await page.setViewportSize({ width: 375, height: 812 });
    
    // Open the mobile menu using the toggle button in the navbar
    const nav = page.locator('nav');
    const menuToggle = nav.getByRole('button').last();
    await menuToggle.click();
    
    // Assert mobile menu button from REFERENCE STRINGS
    const getStartedBtn = page.getByRole('button', { name: 'Get Started' });
    await expect(getStartedBtn).toBeVisible();
    
    // Close the menu
    await menuToggle.click();
    await expect(getStartedBtn).not.toBeVisible();
  });

  test('navbar provides persistent access to creator tools', async ({ page }) => {
    // Desktop view "Start Creating" button
    await expect(page.getByRole('button', { name: 'Start Creating' }).first()).toBeVisible();
    
    // Scroll and check if navbar sticky class or text is still present
    await page.evaluate(() => window.scrollTo(0, 500));
    await expect(page.getByText('MAXROOM').first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Start Creating' }).first()).toBeVisible();
  });
});