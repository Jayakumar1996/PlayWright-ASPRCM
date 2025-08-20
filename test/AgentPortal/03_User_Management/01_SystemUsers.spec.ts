import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('test', async ({ page }) => {
    await test.step('Login and navigate to organizations', async () => {
        await loginWithMicrosoftAccount(page);
      });
  await expect(page.getByLabel('User Management').getByText('User Management')).toBeVisible();
  await page.getByLabel('User Management').click();

  //Add
  
  await expect(page.getByRole('button', { name: 'Add New System Users' })).toBeVisible();
  await page.getByRole('button', { name: 'Add New System Users' }).click();
  await expect(page.getByRole('heading', { name: 'System Users' })).toBeVisible();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').first().fill('Test User');
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('asprcmtesting11@twilightitsolutions.com');
  await page.getByRole('textbox').nth(2).click();
  await page.getByRole('textbox').nth(2).fill('E-21');
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('Testing');
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Success')).toBeVisible();



  //Edit

  await expect(page.getByRole('row', { name: 'E-21 Test User' }).getByRole('button').first()).toBeVisible();
  await page.getByRole('row', { name: 'E-21 Test User' }).getByRole('button').first().click();
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('Testing Supervisor');
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Success')).toBeVisible();
  await expect(page.getByText('Testing Supervisor')).toBeVisible();



  //Delete

  await expect(page.getByRole('row', { name: 'E-21 Test User' }).getByLabel('Delete undefined')).toBeVisible();
  await page.getByRole('row', { name: 'E-21 Test User' }).getByLabel('Delete undefined').click();
  await expect(page.locator('div').filter({ hasText: /^Delete$/ })).toBeVisible();
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.getByText('System User deleted')).toBeVisible();

  
});