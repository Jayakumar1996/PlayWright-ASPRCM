import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('test', async ({ page }) => {
    await test.step('Login and navigate to organizations', async () => {
        await loginWithMicrosoftAccount(page);
      });
  await expect(page.getByText('User Management')).toBeVisible();
  await page.getByLabel('User Management').click();
  await expect(page.getByRole('link', { name: 'rolesManagementIcon Roles and' })).toBeVisible();
  await page.getByRole('link', { name: 'rolesManagementIcon Roles and' }).click();
  await expect(page.getByText('Roles', { exact: true })).toBeVisible();
  await page.waitForTimeout(10000);
  // await page.getByRole('row', { name: 'QC Agent Audit 10-08-2025 13-' }).getByRole('button').click();
      await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").click();
  await page.waitForTimeout(10000);
  
  await expect(page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox')).toBeVisible();
  await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').uncheck();
  await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Permissions Updated')).toBeVisible();


// Again Edit
      await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").click();
  await expect(page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox')).toBeVisible();
  await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').check();
  await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Permissions Updated')).toBeVisible();
});
