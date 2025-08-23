import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('System User - Create, Edit and Delete', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
    console.log('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  // Navigate to User Management
  if (await page.getByLabel('User Management').getByText('User Management').isVisible()) {
    console.log('✅ User Management menu is visible');
    await page.getByLabel('User Management').click();
  } else {
    console.log('❌ User Management menu not visible');
  }

  // Add New System User
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New System Users' }).isVisible()) {
    console.log('✅ Add New System Users button is visible');
    await page.getByRole('button', { name: 'Add New System Users' }).click();
  } else {
    console.log('❌ Add New System Users button not found');
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('heading', { name: 'System Users' }).isVisible()) {
    console.log('✅ System Users form opened');
    await page.getByRole('textbox').first().fill('Test User');
    await page.getByRole('textbox').nth(1).fill('asprcmtesting11@twilightitsolutions.com');
    await page.getByRole('textbox').nth(2).fill('E-21');
    await page.getByRole('textbox').nth(3).fill('Testing');
  } else {
    console.log('❌ System Users form not loaded');
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
    console.log('💾 Saving new system user...');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Success')).toBeVisible();
    console.log('✅ User added successfully');
  } else {
    console.log('❌ Save button not visible');
  }

  // Edit System User
  await page.waitForTimeout(2000)
  if (await page.getByRole('row', { name: 'E-21 Test User' }).getByRole('button').first().isVisible()) {
    console.log('✏️ Editing created user...');
    await page.getByRole('row', { name: 'E-21 Test User' }).getByRole('button').first().click();
    await page.getByRole('textbox').nth(3).fill('Testing Supervisor');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Success')).toBeVisible();
    console.log('✅ User updated successfully');
  } else {
    console.log('❌ Could not find row for E-21 Test User');
  }

  // Delete System User
  await page.waitForTimeout(2000)
  if (await page.getByRole('row', { name: 'E-21 Test User' }).getByLabel('Delete undefined').isVisible()) {
    console.log('🗑️ Deleting user...');
    await page.getByRole('row', { name: 'E-21 Test User' }).getByLabel('Delete undefined').click();
    await expect(page.locator('div').filter({ hasText: /^Delete$/ })).toBeVisible();
    await page.getByRole('button', { name: 'Delete' }).click();
    await expect(page.getByText('System User deleted')).toBeVisible();
    console.log('✅ User deleted successfully');
  } else {
    console.log('❌ Delete button not found for E-21 Test User');
  }
});
