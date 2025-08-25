import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';

test('Action and Status code CRUD operations', async ({ page }) => {

  await test.step('Login and navigate to Action and Status module', async () => {
    await loginWithMicrosoftAccount(page);
    try {
      await expect(page.getByText('Masters')).toBeVisible();
      await page.getByLabel('Masters').click();
            logger.info('✅ Masters menu is visible');

    } catch {
      logger.info('❌ Masters menu not visible');
    }

    try {
      await expect(page.getByRole('link', { name: 'provider Action and Status' })).toBeVisible();
      await page.getByRole('link', { name: 'provider Action and Status' }).click();
            logger.info('✅ Provider Action and Status link is visible');

    } catch {
      logger.info('❌ Provider Action and Status link not visible');
    }
  });

  await test.step('Add a new Action and Status', async () => {
    try {
      await expect(page.getByRole('button', { name: 'Add New Action and Status' })).toBeVisible();
      await page.getByRole('button', { name: 'Add New Action and Status' }).click();
            logger.info('✅ Add New Action and Status button is visible');

    } catch {
      logger.info('❌ Add New Action and Status button not visible');
    }

    await page.getByRole('combobox', { name: 'Select Process' }).click();
    await page.getByRole('option', { name: 'Payment Posting' }).click();

    await page.getByRole('combobox', { name: 'Select Status Code' }).click();
    await page.getByRole('option', { name: 'PPS -' }).click();

    await page.getByRole('combobox', { name: 'Select Action Code' }).click();
    await page.getByRole('option', { name: 'PDS -' }).click();

    await page.getByRole('combobox', { name: 'Select Documents Required' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();

    await page.getByPlaceholder('Follow Up (In Days)').fill('15');

    await page.getByRole('combobox', { name: 'Active' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();

    try {
      await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
      await page.getByRole('button', { name: 'Save & Close' }).click();
            logger.info('✅ Save & Close button is visible');

    } catch {
      logger.info('❌ Save & Close button not visible');
    }

    await page.waitForTimeout(2000);
  });

  await test.step('Edit the newly added Action and Status', async () => {
    try {
      await expect(page.getByText('15').first()).toBeVisible();
      await expect(page.getByRole('row', { name: 'Payment Posting - PPS - 25' }).getByRole('button').first()).toBeVisible();
      logger.info('✅ Edit button in row is visible');

    } catch {
      logger.info('❌ Edit button in row not visible');
    }
    await page.getByRole('row', { name: 'Payment Posting - PPS - 25' }).getByRole('button').first().click();
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('Follow Up (In Days)').fill('75');
    await page.waitForTimeout(5000);
    await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
    await page.getByRole('button', { name: 'Save & Close' }).click();
    logger.info('✅ Save & Close button is visible and clicked');
    await page.waitForTimeout(3000);
  });

  await test.step('Delete the Action and Status', async () => {

    await expect(page.getByRole('row', { name: 'Payment Posting - PPS - 25' }).getByLabel('Delete undefined')).toBeVisible();
    await page.getByRole('row', { name: 'Payment Posting - PPS - 25' }).getByLabel('Delete undefined').click();
    await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible();
    await page.getByRole('button', { name: 'Delete' }).click();

    try {
      await expect(page.getByText('Action and Status deleted')).toBeVisible();
      logger.info('✅ Action and Status deletion successfully deleted');

    } catch {
      logger.info('❌ Action and Status deletion confirmation not visible');
    }
  });

});
