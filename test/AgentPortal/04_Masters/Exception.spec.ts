import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from 'utils/logger';

test('Exception', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  // Navigate to Masters → Exception
  await page.waitForTimeout(2000)
  if (await page.getByLabel('Masters').getByText('Masters').isVisible()) {
    logger.info('✅ Masters menu is visible');
    await page.getByLabel('Masters').click();
  } else {
    logger.info('❌ Masters menu not found');
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('link', { name: 'provider Exception' }).isVisible()) {
    logger.info('✅ Exception link is visible');
    await page.getByRole('link', { name: 'provider Exception' }).click();
  } else {
    logger.info('❌ Exception link not found');
  }

  // Add Exception
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New Exception' }).isVisible()) {
    logger.info('➕ Adding new Exception...');
    await page.getByRole('button', { name: 'Add New Exception' }).click();

    await page.getByRole('combobox', { name: 'select Select' }).click();
    await page.getByRole('option', { name: 'Payment Posting' }).click();

    await page.getByRole('textbox', { name: 'Exception' }).fill('Test Posting');

    await page.getByRole('combobox', { name: 'Select Document Required' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();

    await page.getByPlaceholder('Follow Up (In Days)').fill('25');

    await page.waitForTimeout(2000)

    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      await expect(page.getByText('Created successfully.')).toBeVisible();
      logger.info('✅ Exception created successfully');
    }
  } else {
    logger.info('❌ Add New Exception button not found');
  }

  // Edit Exception
  
  logger.info('✏️ Trying to edit Exception...');
  await page.waitForTimeout(2000)
  if (
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByRole('button')
      .first()
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByRole('button')
      .first()
      .click();

    await page.getByPlaceholder('Follow Up (In Days)').fill('45');
    
    await page.waitForTimeout(2000)
    
    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      await page.waitForTimeout(2000)
      await expect(page.getByText('Updated successfully.')).toBeVisible();
      logger.info('✅ Exception updated successfully');
    }
  } else {
    logger.info('❌ Edit button for Exception row not found');
  }

  // Delete Exception
  await page.waitForTimeout(2000)
  logger.info('🗑️ Trying to delete Exception...');
  if (
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByLabel('Delete undefined')
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByLabel('Delete undefined')
      .click();
    await page.waitForTimeout(2000)

    if (await page.locator('div').filter({ hasText: /^Delete$/ }).isVisible()) {
      await page.getByRole('button', { name: 'Delete' }).click();
      await expect(page.getByText('Exception Type deleted')).toBeVisible();
      await page.waitForTimeout(2000)
      logger.info('✅ Exception deleted successfully');
    }
  } else {
    logger.info('❌ Delete button for Exception row not found');
  }
});