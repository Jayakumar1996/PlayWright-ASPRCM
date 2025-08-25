import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from 'utils/logger';

test('Role Management Permission Update', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  // Navigate to User Management
  await page.waitForTimeout(2000)
  if (await page.getByText('User Management').isVisible()) {
    logger.info('✅ User Management menu is visible');
    await page.getByLabel('User Management').click();
  } else {
    logger.info('❌ User Management menu not found');
  }

  // Navigate to Roles Management
  await page.waitForTimeout(2000)
  if (await page.getByRole('link', { name: 'rolesManagementIcon Roles and' }).isVisible()) {
    logger.info('✅ Roles Management link is visible');
    await page.getByRole('link', { name: 'rolesManagementIcon Roles and' }).click();
  } else {
    logger.info('❌ Roles Management link not found');
  }
  await page.waitForTimeout(2000)
  if (await page.getByText('Roles', { exact: true }).isVisible()) {
    logger.info('✅ Roles page loaded');
  } else {
    logger.info('❌ Roles page not loaded');
  }

  await page.waitForTimeout(3000);

  // Edit role
  await page.waitForTimeout(2000)
  logger.info('✏️ Trying to click Edit role button...');
  if (await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").isVisible()) {
    await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").click();
    logger.info('✅ Edit button clicked');
  } else {
    logger.info('❌ Edit button not found');
  }

  await page.waitForTimeout(3000);

  // Uncheck Cpt Dictionary
  await page.waitForTimeout(2000)
  if (await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').isVisible()) {
    logger.info('✅ Cpt Dictionary checkbox is visible');
    await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').uncheck();
    logger.info('☑️ Unchecked Cpt Dictionary');
  } else {
    logger.info('❌ Cpt Dictionary checkbox not visible');
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Submit' }).isVisible()) {
    logger.info('💾 Submitting changes...');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Permissions Updated')).toBeVisible();
    logger.info('✅ Permissions updated (Unchecked)');
  } else {
    logger.info('❌ Submit button not visible');
  }

  // Again Edit
  await page.waitForTimeout(2000)
  logger.info('✏️ Editing role again...');
  if (await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").isVisible()) {
    await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[4]").click();
    logger.info('✅ Edit button clicked again');
  } else {
    logger.info('❌ Edit button not found');
  }
  await page.waitForTimeout(2000)
  if (await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').isVisible()) {
    logger.info('✅ Cpt Dictionary checkbox is visible');
    await page.locator('div').filter({ hasText: /^Cpt Dictonary$/ }).getByRole('checkbox').check();
    logger.info('☑️ Checked Cpt Dictionary again');
  } else {
    logger.info('❌ Cpt Dictionary checkbox not visible');
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Submit' }).isVisible()) {
    logger.info('💾 Submitting changes again...');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Permissions Updated')).toBeVisible();
    logger.info('✅ Permissions updated (Checked)');
  } else {
    logger.info('❌ Submit button not visible');
  }
});
