import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('Role Management Permission Update', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
    console.log('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  // Navigate to User Management
  await page.waitForTimeout(2000)
  if (await page.getByText('User Management').isVisible()) {
    console.log('✅ User Management menu is visible');
    await page.getByLabel('User Management').click();
  } else {
    console.log('❌ User Management menu not found');
  }

  // Navigate to Roles Management
  await page.waitForTimeout(2000)
  if (await page.getByRole('link', { name: 'rolesManagementIcon Roles and' }).isVisible()) {
    console.log('✅ Roles Management link is visible');
    await page.getByRole('link', { name: 'rolesManagementIcon Roles and' }).click();
  } else {
    console.log('❌ Roles Management link not found');
  }
  await page.waitForTimeout(2000)
  if (await page.getByText('Roles', { exact: true }).isVisible()) {
    console.log('✅ Roles page loaded');
  } else {
    console.log('❌ Roles page not loaded');
  }

  await page.waitForTimeout(3000);

  // Edit role
  await page.waitForTimeout(2000)
  console.log('✏️ Trying to click Edit role button...');
  if (await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").isVisible()) {
    await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").click();
    console.log('✅ Edit button clicked');
  } else {
    console.log('❌ Edit button not found');
  }

  await page.waitForTimeout(3000);

  // Uncheck Cpt Dictionary
  await page.waitForTimeout(2000)
  if (await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').isVisible()) {
    console.log('✅ Cpt Dictionary checkbox is visible');
    await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').uncheck();
    console.log('☑️ Unchecked Cpt Dictionary');
  } else {
    console.log('❌ Cpt Dictionary checkbox not visible');
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Submit' }).isVisible()) {
    console.log('💾 Submitting changes...');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Permissions Updated')).toBeVisible();
    console.log('✅ Permissions updated (Unchecked)');
  } else {
    console.log('❌ Submit button not visible');
  }

  // Again Edit
  await page.waitForTimeout(2000)
  console.log('✏️ Editing role again...');
  if (await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").isVisible()) {
    await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").click();
    console.log('✅ Edit button clicked again');
  } else {
    console.log('❌ Edit button not found');
  }
  await page.waitForTimeout(2000)
  if (await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').isVisible()) {
    console.log('✅ Cpt Dictionary checkbox is visible');
    await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').check();
    console.log('☑️ Checked Cpt Dictionary again');
  } else {
    console.log('❌ Cpt Dictionary checkbox not visible');
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Submit' }).isVisible()) {
    console.log('💾 Submitting changes again...');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Permissions Updated')).toBeVisible();
    console.log('✅ Permissions updated (Checked)');
  } else {
    console.log('❌ Submit button not visible');
  }
});
