const { test, expect } = require('@playwright/test');

test.describe('Playwright Assignment', () => {

  test('Login with valid credentials', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/login');

    // Verify page
    await expect(page).toHaveTitle(/Test Login Page/i);
    await expect(page).toHaveURL(/login/);

    // By Label
    await page.getByLabel('Username').fill('practice');
    await page.getByLabel('Password').fill('SuperSecretPassword!');

    // Hover action
    await page.getByRole('button', { name: 'Login' }).hover();

    // By Role
    await page.getByRole('button', { name: 'Login' }).click();

    // By Text
    await expect(
      page.getByText('You logged into a secure area!')
    ).toBeVisible();

  });

  test('Select an option from dropdown', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/dropdown');

    await expect(page).toHaveURL(/dropdown/);

    // CSS Selector
    const dropdown = page.locator('#dropdown');

    // Select action
    await dropdown.selectOption('2');

    await expect(dropdown).toHaveValue('2');

  });

  test('Checkbox interaction', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/checkboxes');

    await expect(page).toHaveURL(/checkboxes/);

    // CSS Selector
    const checkbox = page.locator('#checkbox1');

    // Click action
    await checkbox.click();

await expect(checkbox).toBeChecked();

  });

  test('Hover over profile image', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/hovers');

    // Hover action
    await page.locator('.figure').first().hover();

    // Verify caption appears
    await expect(
      page.getByText('name: user1')
    ).toBeVisible();

  });

});